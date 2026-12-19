# Sharding, parte 1: fatiar o seu Postgres ou MySQL (dossiê)

Artigo 11 do roteiro da série 17 (nível Staff). Complementa a seção 11 de `00-referencias.md`; o que vem de lá sem nova leitura leva "(00-referencias)". Pesquisa de 19/12/2026.

**Pergunta central:** quando uma máquina não basta para a escrita, como fatiar um Postgres ou MySQL você mesmo (na aplicação, com Citus ou com Vitess/PlanetScale), com qual chave, e o que passa a ser problema seu?

**Fronteiras:**
- `escalar-o-relacional` já cobre a escada antes de fatiar (réplica, pooler, instância maior, partição, wraparound), o PgBouncer do Notion e os três sinais de fronteira. Aqui: só link.
- `jsonb-ou-mongodb-parte-2` já tem o StepDiagram "com e sem a chave" (scatter/gather), a apresentação do Citus (co-localização, tabelas de referência, limitações de SQL), do Aurora Limitless (chave imutável, sem serializable) e a tabela MongoDB × Citus × Limitless × aplicação. Aqui: link para o diagrama de fan-out; Citus entra só pelo rebalanceador, isolamento de tenant e o que ficou aberto.
- `escrita-dupla-trafego-espelhado-e-batimento` (série 10) já cobre leitura em sombra, escrita dupla e batimento como técnica geral. Aqui: a versão específica do resharding, com link.
- `como-sistemas-famosos-comecaram-pequenos` conta a escada do Instagram e do Figma em alto nível. Aqui: a mecânica (IDs, shards lógicos, DBProxy, colos).
- `b-tree-lsm-e-o-preco-de-cada-escrita` (UUIDv4 na B-tree, `uuidv7()`) e `redis-buffer-de-ids` (gerar IDs antes): link na seção de IDs.
- Série 18 (Multi-tenancy) fica com a fronteira do tenant e o "mover um cliente" como produto; aqui, o tenant aparece como chave de shard e o tenant baleia como problema de distribuição.
- Parte 2 (outro redator): SQL distribuído que fatia por você (Spanner, CockroachDB, Aurora DSQL, YugabyteDB, TiDB). A parte 1 termina com a pergunta que leva a ela.

## Fontes

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Figma horizontal | [How Figma's databases team lived to tell the scale](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/), Sammy Steele, 14/03/2024 | Tabelas de vários TB e bilhões de linhas, VACUUM; tabelas mais escritas a caminho do teto de IOPS do RDS. Descartaram CockroachDB, TiDB, Spanner, Vitess (migração entre dois bancos e perder a experiência em RDS Postgres, com meses de fôlego) e NoSQL. Colos por UserID, FileID, OrgID; roteamento por hash da chave (ID autoincremento ou Snowflake gerariam hotspot), custo: range scan menos eficiente. Fatiamento lógico por views, com feature flag e volta em segundos, menos de 10% de sobrecarga no pior caso; depois o físico. DBProxy em Go (parser, planejador lógico e físico), subconjunto de consultas que cobre ~90% das mais comuns; join só dentro do colo e pela chave. Teste: shadow planning, shadow reads, carga com corpus de consultas, replicação lógica. Projeto do fim de 2022; primeira tabela em set/2023, ~9 meses; failover físico com ~10 s de disponibilidade parcial nos primários. Sem transação atômica entre shards, sem join entre shards, sem FK nem índice único global; próximos passos: IDs globais, transação atômica entre shards, índice único distribuído, reshard automático; reavaliar NewSQL quando houver fôlego. ~20 nomes nos agradecimentos, time descrito como pequeno. | Lido |
| Figma em 2026 | [PGKeeper: Building the bouncer we needed for Postgres](https://www.figma.com/blog/pgkeeper-building-the-bouncer-we-needed-for-postgres/), Lihao He, Tim Goh, Mehant Baid, 04/05/2026 | Frota ainda fatiada horizontalmente; DBProxy com centenas de réplicas sem estado; PgBouncer trocado por PGKeeper (Go), pool típico de ~100 conexões por instância; ~20 mil QPS de média no pico por instância, picos de ~45 mil; SLO acima de 99,99%. Sem número de shards, sem menção a reshard. | Lido |
| Notion 2021 | [Herding elephants](https://www.notion.com/blog/sharding-postgres-at-notion), Garrett Fidalgo, 06/10/2021 | VACUUM travando, medo de wraparound ("existential threat"), picos de CPU. Chave: workspace ID (UUID). 480 shards lógicos em 32 bancos (15 por banco), 480 pelos divisores (32 → 40 → 48); metas: 500 GB por tabela, 10 TB por banco, 60 mil IOPS. Schema por shard lógico (`schema001.block`); partição nativa recusada (segunda camada de roteamento). Citus e Vitess recusados ("opaque", querem controle); DynamoDB arriscado. Escrita dupla via log de auditoria e script de catch-up (replicação lógica não acompanhou o snapshot do `block`); backfill de ~3 dias numa m5.24xlarge; verificação por amostra de UUIDs e dark reads, com pessoas diferentes escrevendo migração e verificação; troca com ~5 min de site fora. Lições: fatiar mais cedo (workspace ID não estava preenchido), mirar zero downtime, chave composta (id + space_id). Transação só dentro de um banco (exemplo: bloco apagado, comentário não). | Lido |
| Notion 2023 | [The Great Re-shard](https://www.notion.com/blog/the-great-re-shard), 17/07/2023 | Desde o fim de 2022: shards acima de 90% de CPU no pico, perto do teto de IOPS, PgBouncer no limite de conexões. 32 → 96 máquinas, 15 → 5 schemas por banco, instâncias novas menores. Replicação lógica nativa (3 publicações por banco, 5 schemas cada); índices só depois da cópia: 3 dias → 12 h. Dark reads em réplicas, só consultas de até 5 linhas, pausa de 1 s; quase 100% de equivalência (diferenças por `limit` e atraso). Cutover por banco: pausa, conferir replicação, trocar mapa, recarregar PgBouncer, revogar login antigo, replicação reversa, retomar. Sem downtime percebido; pior caso ~1 s de "salvando". CPU e IOPS de pico para ~20%. Espalhar a carga revelou espaços fora da curva. | Lido |
| Shopify pods | [A Pods Architecture To Allow Shopify To Scale](https://shopify.engineering/a-pods-architecture-to-allow-shopify-to-scale), Xavier Denis, 02/03/2018 | 2015: não dava mais para comprar servidor maior; fatiar reduziu resiliência (`Sharding.with_each_shard`: um shard fora derrubava a ação para todos). Pod = conjunto de lojas com datastores isolados; nada atravessa pods; Sorting Hat no balanceador; Pod Mover move um pod de datacenter em um minuto. O post não nomeia a chave. | Lido |
| Shopify balanceamento | [Shard Balancing: Moving Shops Confidently with Zero-Downtime at Terabyte-scale](https://shopify.engineering/mysql-database-shard-balancing-terabyte-scale), 24/09/2021 | `shop_id`; diferença de quase 4× entre o shard mais e o menos usado (simulação: ~2×); motivos: falha mais provável no sobrecarregado e desperdício no ocioso, isolar lojistas de alto tráfego (vendas-relâmpago sincronizadas). Ghostferry: cópia em lotes com `SELECT ... FOR UPDATE`, leitura do binlog, cutover com trava de escrita na aplicação (Redis), troca da tabela de roteamento (num banco não fatiado), limpeza depois; verificadores antes, durante e depois; especificação TLA+. Sem número de downtime por mudança. | Lido |
| Shopify Shop app | [Horizontally scaling the Rails backend of Shop app with Vitess](https://shopify.engineering/horizontally-scaling-the-rails-backend-of-shop-app-with-vitess), 17/01/2024 | Limite de um MySQL, disco de muitos TB, migrações de esquema de semanas. Ordem de grandeza mais usuários que lojistas, impacto de um usuário pequeno. Alternativas: chave-valor (perde índice e SQL), federação (era o estado inicial), serviço da nuvem (preferem operar o próprio). Chave `user_id`; só dados do usuário fatiados; keyspaces users, global, configuration, lookup. `consistent_lookup_unique` para unicidade global; sequences com cache 1000. Verificadores de consulta na aplicação (sem chave, transação entre shards, escrita entre shards), primeiro em dev/teste, depois só log em produção, relatório semanal; transações entre shards removidas. Vitessify sem downtime, MoveTables com VDiff e tabelas renomeadas `_old`, Reshard com VDiff e troca de leitura e depois escrita. ~25 bugs (Vitess, aplicação, infra); reshard em ~1 semana; erro de replicação reversa ~1 h depois da troca de escrita, aceito. Lições: escolher a chave antes do que parece, linter de chave não nula, praticar em staging. "Schema migrations take hours instead of weeks." | Lido |
| Instagram 2012 | [Sharding @ Instagram](https://media.postgresql.org/sfpug/instagram_sfpug.pdf), Mike Krieger, SFPUG, 23/04/2012 (slides, texto extraído com `pdftotext`) | "surely we'll have hired someone experienced before we actually need to shard... never true". Recusaram NoSQL, proxy do Skype, partição por data. Requisitos: pouca complexidade, expandir fácil, pouco impacto. Milhares de shards lógicos (schemas) mapeados para poucos físicos; `user_id % n` = shard lógico; `UNION ALL` quando vários shards no mesmo banco. IDs: requisitos ordenáveis por tempo sem consulta, 64 bits, pouca operação; recusaram ticket servers, UUID, Snowflake, IDs na aplicação; layout 41 bits de tempo em ms, 13 de shard, 10 de sequência (`nextval % 1024`), função PL/pgSQL por schema; contra: IDs grandes desde o início. Reshard: clonar réplica por streaming replication (repmgr), promover, mover metade dos shards lógicos; PgBouncer esconde a troca; ~30 s de manutenção para o novo mapa; ruim para range scan entre shards. | Lido |
| Instagram 2012 (post) | [Sharding & IDs at Instagram](https://instagram-engineering.com/sharding-ids-at-instagram-1cf5a71e5a5c) | Site recusou (timeout, 403 no Medium). Os slides acima cobrem o mesmo conteúdo. | Não lido |
| OpenAI 2026 (contraexemplo) | [Scaling PostgreSQL to power 800 million ChatGPT users](https://openai.com/index/scaling-postgresql/), Bohan Zhang, 22/01/2026 | Um primário Azure PostgreSQL flexible server, quase 50 réplicas em várias regiões, milhões de QPS, carga 10× em um ano. Não fatiaram porque mexeria em centenas de endpoints (meses ou anos). Cargas fatiáveis com muita escrita foram para sistemas fatiados (Azure Cosmos DB); **tabelas novas proibidas** no Postgres atual, cargas novas vão para sistemas fatiados. Incidente SEV-0: escrita 10× no lançamento do ImageGen. Não descartam fatiar o Postgres no futuro. | Lido |
| OpenAI (Microsoft) | [Supporting ChatGPT on PostgreSQL in Azure](https://techcommunity.microsoft.com/blog/adforpostgresql/supporting-chatgpt-on-postgresql-in-azure/4490247) | IOPS de um primário como limite; Elastic Clusters citados. Fornecedor. | Abstract |
| Vitess Reshard | [Reshard](https://vitess.io/docs/reference/vreplication/reshard/), docs v24.0 (stable) | Create, show/status (estimativa pode errar 50 a 60%), VDiff, SwitchTraffic (réplica, rdonly e primário em qualquer ordem), ReverseTraffic, Cancel (só antes de trocar tráfego), Complete (destrutivo). `--enable-reverse-replication` padrão true. Na troca de escrita, origem fica só leitura enquanto o destino alcança: escritas podem pausar ou falhar; `--max-replication-lag-allowed`; `--timeout` 30 s; VTGate pode segurar consultas na troca. Cópia pesa nos primários; `--on-ddl` IGNORE por padrão. | Lido |
| Vitess vindexes | [Vindexes](https://vitess.io/docs/reference/features/vindexes/) | Vindex primário único e imutável; custo Identity 0, Functional 1, Lookup Unique 10, NonUnique 20; consistent lookup sem 2PC, com ordem de commits e trava de linha; lookup como primário "too slow for resharding"; sem vindex útil, scatter. | Lido |
| Citus rebalanceador | [Cluster management](https://docs.citusdata.com/en/stable/admin_guide/cluster_management.html) | `citus_rebalance_start()` sem bloquear leitura e escrita no Community desde 11.0; replicação lógica; trava curta de escrita no fim; movimentos em sequência por padrão (`citus.max_background_task_executors_per_node`=1), co-localizados sempre em sequência; exige replica identity (PK); `isolate_tenant_to_new_shard` (com `CASCADE`), novo shard nasce no mesmo nó; distribuição de tenants costuma ser Zipf; recomenda mover tenants grandes para nós dedicados. | Lido |
| Citus shard_count | [Configuration reference](https://docs.citusdata.com/en/stable/develop/api_guc.html) e [UDF reference](https://docs.citusdata.com/en/stable/develop/api_udf.html) | `citus.shard_count` padrão 32; `alter_distributed_table` muda o shard count, a doc não diz o custo. A página de UDF se contradiz sobre a estratégia padrão (`by_shard_count` × `by_disk_size`). | Lido |
| Azure Elastic Clusters | [Concepts](https://learn.microsoft.com/en-us/azure/postgresql/elastic-clusters/concepts-elastic-clusters) (atualizada 10/07/2026) | Citus gerenciado; sharding por linha ou schema; nós de mesmo tier; rebalanceamento online; DDL só no coordenador (porta 5432). | Lido |
| Elastic Clusters GA | [AZ523583 (espelho do Message Center)](https://mc.merill.net/message/AZ523583) | GA em novembro de 2025. | Abstract |
| Preço Azure | [Azure Retail Prices API](https://prices.azure.com/api/retail/prices), consultada 19/12/2026, eastus | Flexible Server Memory Optimized Edsv5: 4 vCore US$ 0,50/h, 16 vCore US$ 2,00/h; General Purpose Ddsv5 4 vCore 0,356/h; armazenamento 0,115/GB-mês. Como a espera de alta disponibilidade é cobrada: não confirmado. | Lido |
| Preço PlanetScale | [planetscale.com/pricing](https://planetscale.com/pricing), gerada 19/12/2026, us-east-1 | Vitess HA (3 nós): PS-1280 US$ 2.799, PS-2560 5.599; "sharding configuration" como fator de custo, sem preço por shard. Neki: cada shard = um SKU de cluster HA, roteadores de US$ 6 a 5.260, três roteadores na base. | Lido |
| Tamanhos PlanetScale | [Cluster sizes](https://planetscale.com/docs/vitess/cluster-configuration/cluster-sizes) | PS-1280 = 16 vCPUs, 128 GB; PS-2560 = 32, 256 GB. | Lido |
| Neki | [Introducing Neki](https://planetscale.com/blog/introducing-neki) (00-referencias); busca de 19/12/2026 | Ainda em Platform Preview; código aberto prometido sem data. | Abstract (status por busca) |
| RDS | Preços de `escalar-o-relacional` (lista oficial, dez/2026) | r7g.4xlarge Multi-AZ ~US$ 2.815/mês; 16xlarge ~US$ 11.190. | Lido (série 17) |
| Multigres | (00-referencias) | Supabase, Apache 2.0, estado incerto. | Lido (anúncio) |

## Protocolo das 6 perguntas

### Figma (2022–2024, revisto com o post de 2026)
1. **Limite com número:** tabelas de vários TB e bilhões de linhas com VACUUM problemático; tabelas mais escritas a caminho do teto de IOPS do RDS (o post de 2023 tinha CPU a 65% no pico numa r5.24xlarge).
2. **Alternativas descartadas:** CockroachDB, TiDB, Spanner, Vitess (migração entre dois bancos, perder a experiência em RDS Postgres, poucos meses de fôlego); NoSQL (reescrever o backend).
3. **Preço aceito:** sem transação atômica entre shards, sem join entre shards, sem FK e sem índice único global; construir e manter o DBProxy; consultas limitadas a um subconjunto (~90% das comuns).
4. **Como provaram antes de 100%:** fatiamento lógico por views com feature flag e volta em segundos, shadow planning e shadow reads em tráfego real, carga com corpus sanitizado, replicação lógica completa antes do corte físico; ~10 s de disponibilidade parcial no failover.
5. **Anos depois:** em 2026 a frota segue fatiada na casa, com DBProxy em centenas de réplicas e um pooler próprio (PGKeeper) no lugar do PgBouncer. A reavaliação de NewSQL prometida em 2024 não aparece em post público.
6. **Time enxuto:** o que se copia é a sequência (lógico antes do físico, com volta em segundos) e o subconjunto de SQL suportado; o DBProxy em si é investimento de time de bancos.

### Notion (2021 e 2023)
1. **Limite:** VACUUM travando e risco de wraparound (2021); em 2023, shards acima de 90% de CPU no pico, perto do teto de IOPS e PgBouncer no limite de conexões.
2. **Descartadas:** Citus e Vitess (opacos, querem controle), DynamoDB (arriscado), NVMe próprio (operação), escalar vertical.
3. **Preço:** transação só dentro de um banco; roteamento na aplicação; carregar `space_id` em toda tabela; ~5 min fora em 2021.
4. **Prova:** escrita dupla por log de auditoria, backfill com comparação de versão, verificação por amostra com autores diferentes, dark reads; em 2023, dark reads só em consultas pequenas e réplica reversa para voltar.
5. **Anos depois:** a escolha de 480 shards lógicos pagou em 2023: triplicar máquinas foi mover schemas (15 → 5 por banco), sem mudar a chave; o resharding saiu de ~5 min fora para sem downtime percebido.
6. **Time enxuto:** a lição barata é "carregue a chave em toda tabela antes de precisar" e "escolha um número de shards lógicos com muitos divisores".

### Shopify (2015–2024)
1. **Limite:** em 2015, não havia servidor maior; no Shop app, migrações de semanas e disco de muitos TB.
2. **Descartadas:** no Shop app, chave-valor (perde índice e SQL), federação (era o estado), serviço de nuvem (preferem operar o próprio). Pods não serviam a um app de milhões de usuários pequenos.
3. **Preço:** nada atravessa pods; em 2021, desequilíbrio de ~4× exigiu Ghostferry e um balanceador; no Shop app, ~25 bugs e remover toda transação entre shards.
4. **Prova:** Ghostferry com verificadores e TLA+; no Shop app, verificadores de consulta em log por semanas, VDiff, ensaio em dois ambientes de staging, troca de leitura antes da escrita.
5. **Anos depois:** a mesma empresa usa duas formas: pods por loja (chave natural, tenant grande) e Vitess por usuário (muitos pequenos). A chave depende da forma da carga, não da empresa.
6. **Time enxuto:** os verificadores de consulta (log antes de bloquear) são a peça mais copiável e mais barata.

### Instagram (2012, marco histórico)
1. **Limite:** crescimento acima do que réplicas e máquina maior davam (contado em `como-sistemas-famosos-comecaram-pequenos`).
2. **Descartadas:** NoSQL, proxy do Skype, partição por data; para IDs, ticket servers, UUID, Snowflake, IDs na aplicação.
3. **Preço:** IDs de 64 bits grandes desde o início; range scan entre shards ruim; ~30 s de manutenção a cada novo mapa.
4. **Prova:** "hundreds of millions of IDs generated with this scheme, no issues" (slides). Pouca prova formal; é 2012.
5. **Anos depois:** o desenho de shard lógico por schema e ID com shard embutido virou referência (Notion repete a ideia em 2021).
6. **Time enxuto:** ID que carrega o shard elimina a consulta "onde mora este objeto" e custa uma função por schema.

### OpenAI (2026, contraexemplo)
1. **Limite:** IOPS e escrita de um primário; escrita 10× no lançamento do ImageGen causou o único SEV-0 do Postgres em 12 meses.
2. **Descartada:** fatiar o Postgres existente (centenas de endpoints, meses ou anos).
3. **Preço:** um ponto único de escrita, regra de "nenhuma tabela nova" no Postgres, cargas novas e fatiáveis em outro sistema.
4. **Prova:** não descrita em detalhe.
5. **Anos depois:** cedo demais para dizer.
6. **Time enxuto:** a regra de não deixar o monólito crescer em tabelas é a alavanca mais barata da lista.

## Análise crítica

- **A ferramenta pesa menos que a chave e que a camada de roteamento.** Figma, Notion e Instagram fatiaram sem Citus nem Vitess; Shopify usa as duas formas. O que todos tinham (ou construíram) antes de fatiar foi um ponto único de acesso a dados (biblioteca, proxy). Análise própria: a decisão de staff é investir nessa camada e na chave cedo; a ferramenta pode ser escolhida depois.
- **Shards lógicos são a decisão que barateia o futuro.** Instagram (milhares), Notion (480, pelos divisores) e o padrão de 32 do Citus contam a mesma história: mover um shard inteiro é barato, dividir um é caro. Quem começa com um shard lógico por máquina paga o resharding mais caro.
- **O "sem downtime" dos posts tem asterisco.** Notion 2021: ~5 min fora; Figma: ~10 s de disponibilidade parcial; Notion 2023: ~1 s de spinner; Vitess: escrita pode pausar ou falhar na troca. Zero downtime percebido é engenharia de cutover, não propriedade da ferramenta.
- **Unicidade global e transação entre shards seguem abertas no caminho "na mão".** O Figma lista as duas como trabalho futuro em 2024 e não volta ao tema em 2026; o Shopify removeu as transações em vez de resolvê-las. Análise própria: a resposta prática é desenhar para não precisar (chave que contém a operação de negócio) e tratar o resto como saga ou reconciliação.
- **Viés de sobrevivência.** Não há post de empresa que fatiou e se arrependeu; o OpenAI é o mais próximo de um contraponto (não fatiar e mover cargas novas). Custos de pessoas quase nunca aparecem (o Figma não publica headcount).
- **Preços:** a fatura de máquina de 4 shards fica perto da de uma instância 4× maior (RDS e PlanetScale na mesma ordem); o custo que muda é gente. Azure HA e preço por shard do Vitess no PlanetScale não confirmados.

## Pendências
- Confirmar como a Azure cobra a espera de HA em Elastic Clusters.
- Preço por shard do Vitess na PlanetScale (a página não publica).
- Status do Multigres e do Neki na véspera da publicação.

## Correções após a revisão crítica (19/12/2026)

Revisão de nota 8 (Fidelidade 1, Estrutura 1). Conferido de novo na fonte o que mudou nos casos (Shopify 2021 e 2024).

- **Custos:** a tabela passou a ser só de computação, com a hora de cada instância: r7g.4xlarge Multi-AZ US$ 3,825/h (~US$ 2.790/mês) e r7g.16xlarge US$ 15,30/h (~US$ 11.170). Os ~2.815 e ~11.190 de `escalar-o-relacional` incluem 100 GB de gp3. 4 × 2.790 ≈ 11.170, idêntico ao de uma instância, porque a lista é linear. O disco entra à parte: gp3 a 0,115/GB-mês, dobrado em Multi-AZ, ~US$ 700/mês para 3 TB. A Azure cobra os mesmos 0,115.
- **Escrita não escala linear com a instância:** acrescentado que o WAL continua num primário só e o volume tem teto de IOPS. Também entraram o dobro de máquinas durante o resharding e a frota do roteador.
- **OpenAI:** saiu de "os cinco casos". O texto agora diz "os quatro que fatiaram". A ligação entre os centenas de endpoints e a falta de um caminho único está marcada como leitura minha. O post não diz como os endpoints chegam ao banco.
- **Shopify 2024:**
  - Os ~25 bugs vieram de um hackathon de uma semana, num ambiente de teste, antes do reshard em produção. O post foi relido e confirma.
  - O linter de chave não nula é uma recomendação do post ("Ideally, you should set up linters in advance"), não algo que o time diz ter feito.
  - O keyspace de lookup fatiado foi criado depois do MoveTables (fase 3).
  - Saíram "quase uma década" e "ferramenta mais madura do mercado". Agora o texto diz "fatia MySQL desde 2015, pelo post dos pods".
- **Shopify 2021:** o exemplo das vendas-relâmpago usa lojistas fictícios. O post diz "we define a fictional scenario". O número de ~4× é real.
- **Chave dos pods:** a linha da tabela de chaves cita 2018 e 2021. O `shop_id` só é nomeado no post de 2021.
- **Notion 2023:** "sem indisponibilidade" virou "no pior caso, ~1 s de 'salvando'". **Figma 2023:** "respondeu" virou "planejou primeiro a subida para a maior instância".
- **Citus:** "até 32 nós e não mais" foi suavizado para "na prática, até uns 32 nós".
- **Jargão:** acrescentada a explicação de VACUUM, IOPS, DDL e binlog na primeira ocorrência. Saiu a frase "Vitess nasceu no YouTube", que não tinha fonte.
- **Estrutura:**
  - A seção dos casos ficou só com o que é novo, em tabela: "anos depois" e "para time enxuto" de Figma, Notion e Shopify. Instagram e OpenAI ficaram em prosa, porque não foram contados antes.
  - "Quando usar e quando evitar" e "Como falha" viraram tabelas. A indisponibilidade na troca virou tabela.
  - Os nove meses do Figma ficaram uma vez só, na conta de custo. Foram cortadas repetições em "Como decidir" e em várias seções.
  - Prosa sem o SVG: 9.610 → ~8.440 palavras.
- **Recusado:** nenhum ponto da revisão. Cortei menos que os 1.500 a 2.000 pedidos em termos líquidos, porque a correção de custo, a ressalva sobre escrita e as tabelas acrescentaram texto. O corte bruto ficou perto disso.
