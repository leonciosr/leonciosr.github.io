# Sharding, parte 2: o SQL distribuído que fatia por você (dossiê)

Artigo 12 do roteiro da série 17 (nível Staff). Complementa a seção 11 de `00-referencias.md`; o que vem de lá sem nova leitura leva "(00-referencias)". Pesquisa de 19/12/2026.

**Pergunta central:** quando o custo de fatiar na mão (resharding, transação entre shards, multi-região) passa a valer um banco que fatia sozinho, e o que esse banco cobra em troca?

**Fronteiras:** a parte 1 (`sharding-parte-1-fatiar-o-seu-banco`, escrita em paralelo) fica com chave de shard, Citus, Vitess/PlanetScale e os casos Instagram, Notion, Figma e Shopify contados pelo lado de quem fatiou. Aqui: Spanner, CockroachDB, Aurora DSQL, TiDB e YugabyteDB; o Figma aparece só pelo "não" ao SQL distribuído. `isolamento-e-anomalias` já explica 40001, SSI, write skew e o laço de retry no Postgres (aqui: o retry como rotina e o que cada produto faz). `dynamodb-modelar-pelo-padrao-de-acesso` e `cassandra-e-scylladb-escrita-em-massa` já explicam partição quente e "fatiar o contador" (aqui: o hotspot de faixa ordenada e a inversão do conselho de UUIDv7). `escalar-o-relacional` fica com os degraus antes de fatiar.

## Fontes

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| DSQL, compatibilidade | [Migrating from PostgreSQL to Aurora DSQL](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/working-with-postgresql-compatibility-unsupported-features.html) | Isolamento fixo em Repeatable Read; DDL e DML em transações separadas, 1 DDL por transação; até 3.000 linhas modificadas por transação, "regardless of the number of secondary indexes"; conexão expira em 1 h; um banco `postgres` por cluster; só collation `C`; sem tabelas temporárias; `DELETE` no lugar de `TRUNCATE`; triggers e PL/pgSQL suportados; "Use UUIDs or application-generated IDs for optimal distribution". | Lido |
| DSQL, limites | [Cluster quotas and database limits](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/CHAP_quotas.html) | 10 MiB de dados modificados por transação; 3.000 linhas; transação de no máximo 5 min (`transaction age limit of 300s exceeded`); conexão 60 min; 10.000 conexões; 100 conexões novas/s; PK e índice até 1 KiB e 8 colunas; 24 índices por tabela; 1.000 tabelas; armazenamento 10 TiB padrão, até 256 TiB. | Lido |
| DSQL, novidades | [Release notes](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/release-notes.html) | GA 27/05/2025. 2026: identity e sequences (13/02), São Paulo single-region (11/05), JSONB (08/06), CDC GA (08/07), FKs (26/08), `FOR UPDATE` ampliado (24/08), índices parciais (15/09), batched nested-loop join (11/09), PL/pgSQL e "até 50% mais vazão de escrita", com ganho maior em chave crescente (19/11), multi-região entre continentes (18/11), PITR até 35 dias (10/12), savepoints (16/12), **triggers e clusters de três regiões sem testemunha (17/12/2026)**. O `00-referencias` (11/12) dizia "sem triggers": envelheceu em 6 dias. | Lido |
| DSQL, concorrência | [Concurrency control](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/working-with-concurrency-control.html) | Snapshot no `BEGIN` (no Postgres RR, no primeiro comando); conflito avaliado no commit; SQLSTATE 40001 com OC000 (dado) ou OC001 (catálogo mudou: DDL, `GRANT`); "OCC requires your applications to exercise this logic more frequently"; `FOR UPDATE` adjudicado como escrita; recomenda chave primária aleatória. | Lido |
| DSQL, chave | [Primary keys](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/working-with-primary-keys.html) | PK imutável e organiza fisicamente a tabela; chave monotônica manda inserts para uma partição; "Aurora DSQL handles this pattern at high write rates, but well-distributed keys still perform better overall". | Lido |
| DSQL, cobrança | [How billing works](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/billing-metering.html) | Cobra trabalho de transações abortadas; WriteDPU = max(bytes, 1024) × 0,00004883; ReadDPU = max(bytes, 2048) × 0,00000183105; ComputeDPU = segundos de CPU; exemplos: lookup 0,00675 DPU (3 ms), insert de 1 linha 0,06175 DPU (8 ms); multi-região: WriteDPU × peers adicionais; métrica `OccConflicts`. | Lido |
| DSQL, desenho | [Marc Brooker, "Snapshot Isolation vs Serializability"](http://brooker.co.za/blog/2024/12/17/occ-and-isolation/), 17/12/2024 | SI com consistência forte como padrão; sob SI só conflito escrita-escrita aborta; serializável aborta pelo que leu; OCC evita coordenação durante a execução, o que pesa em multi-região. | Lido |
| DSQL, paper | [Brooker, "Aurora DSQL: Scalable, Multi-Region OLTP"](https://arxiv.org/abs/2607.13276), arXiv, jul/2026; [post](https://www.brooker.co.za/blog/2026/07/19/dsql-paper.html) | Arquitetura desagregada; MVCC para leitura, OCC na escrita, coordenação só no commit; OCC reduz cauda e risco de falha metaestável por trava. Sem números de latência no resumo. | Abstract |
| CockroachDB, retry | [Transaction retry error reference](https://docs.cockroachlabs.com/docs/stable/transaction-retry-error-reference), v26.4 | SERIALIZABLE padrão; todo erro de retry é 40001 com "restart transaction"; retry automático no servidor só quando a transação vai num lote único e o resultado cabe no buffer (`sql.defaults.results_buffer.size`); cliente deve repetir; READ COMMITTED repete por comando; `RETRY_COMMIT_DEADLINE_EXCEEDED`: encurtar a transação. | Lido |
| CockroachDB, compatibilidade | [PostgreSQL Compatibility](https://docs.cockroachlabs.com/docs/stable/postgresql-compatibility), v26.4 | Sem range types, FDW, funções XML, privilégios por coluna, advisory lock de sessão, `DROP` de uma partição; `pg_dump` só de esquema; `/` entre inteiros devolve `decimal`; overflow de float vira `+Inf`. | Lido |
| CockroachDB, hotspot | [Hash-sharded indexes](https://docs.cockroachlabs.com/docs/stable/hash-sharded-indexes) | `USING HASH` espalha chave sequencial; custo em varredura de faixa; mais buckets que nós rende pouco. | Lido |
| CockroachDB, multi-região | [Choosing a multi-region configuration](https://docs.cockroachlabs.com/docs/stable/choosing-a-multi-region-configuration) | `REGIONAL BY ROW`, `REGIONAL BY TABLE`, `GLOBAL`; sobreviver a região custa latência de escrita; sem números. | Lido |
| CockroachDB, licença | [Enterprise license update](https://www.cockroachlabs.com/enterprise-license-update/) | Core eliminado em 18/11/2024; Enterprise Free abaixo de US$ 10 mi de receita anual, renovação anual sujeita às regras vigentes, telemetria obrigatória (exceto clusters efêmeros de até 7 dias). Nenhuma mudança datada de 2025 ou 2026 na página. | Lido |
| CockroachDB Cloud, preço | [Pricing](https://www.cockroachlabs.com/pricing/) | Desde 15/09/2026 ("Cockroach Continuum"): Standard US$ 0,092/vCPU-h (exemplo ~US$ 203/mês com 2 vCPU e 100 GB; a mesma página diz "from 0,057" em outro trecho), Mission Critical 0,162/vCPU-h (exemplo ~US$ 1.528 com 12 vCPU); sem free tier permanente, teste de 30 dias com US$ 400. | Lido (conflito interno de preço) |
| Spanner, preço | [Spanner pricing](https://cloud.google.com/spanner/pricing) | Iowa, por nó-hora com 3 réplicas: Standard 0,90, Enterprise 1,23, Enterprise Plus 1,71; multi-região (Enterprise Plus) 3,705; SSD ~US$ 0,30/GiB-mês; teste grátis de 90 dias com 10 GiB. | Lido (primeiros 100 mil caracteres) |
| Spanner, capacidade | [Compute capacity](https://docs.cloud.google.com/spanner/docs/compute-capacity) | Múltiplos de 100 PU; 1.024 GiB por 100 PU abaixo de 1 nó; CPU abaixo de 65% (regional) e 45% (multi-região) ao reduzir. | Lido |
| Spanner, vazão | [Performance](https://docs.cloud.google.com/spanner/docs/performance) | Por nó a 100% de CPU, linha de 1 KB: regional 22.500 leituras/s e 3.500 escritas/s; multi-região 15.000 e 2.700; "estimates only", não servem para dimensionar custo. | Lido |
| Spanner, hotspot | [Schema design](https://docs.cloud.google.com/spanner/docs/schema-design) | Chave monotônica escreve sempre na mesma faixa; UUIDv4, sequência com bits invertidos, prefixo de hash; índice não intercalado em coluna monotônica recria o hotspot; intercalação segura quando um pai não gera milhares de eventos/s. | Lido |
| Spanner, TrueTime | [TrueTime and external consistency](https://docs.cloud.google.com/spanner/docs/true-time-external-consistency) | Incerteza limitada; commit wait "typically takes a few milliseconds" e costuma se sobrepor à comunicação entre réplicas. | Lido |
| Spanner, transações | [Transactions](https://docs.cloud.google.com/spanner/docs/transactions) | Travas de leitura viram exclusivas no commit; wound-wait; bibliotecas cliente repetem transações abortadas sozinhas; o Spanner pode executar as operações de uma transação várias vezes; transação ociosa por 10 s pode ser abortada. | Lido |
| Spanner, PG | [PostgreSQL interface overview](https://docs.cloud.google.com/spanner/docs/reference/postgresql/overview) | Subconjunto; sem triggers, `SERIAL`, `SAVEPOINT`, DDL transacional, índice parcial, extensões, FDW, tipos e funções definidos pelo usuário. | Lido |
| Spanner, isolamento | [Isolation levels](https://docs.cloud.google.com/spanner/docs/isolation-levels) | Padrão SERIALIZABLE com trava pessimista; Repeatable Read (snapshot) opcional. Status GA não confirmado. | Abstract |
| TiDB | [MySQL compatibility](https://docs.pingcap.com/tidb/stable/mysql-compatibility/), v8.5; [isolation](https://docs.pingcap.com/tidb/stable/transaction-isolation-levels/); [GitHub](https://github.com/pingcap/tidb) | Sem stored procedures, triggers, events, UDF; `AUTO_INCREMENT` único mas não sequencial entre servidores; `AUTO_RANDOM` contra hotspot; "REPEATABLE-READ" é snapshot isolation e "allows ... write skews"; pessimista por padrão desde 3.0.8; Apache 2.0. LTS 8.5 (8.5.8 em ago/2026 segundo Wikipedia). | Lido (versão: Abstract) |
| YugabyteDB | [GitHub](https://github.com/yugabyte/yugabyte-db); [isolation](https://docs.yugabyte.com/stable/architecture/transactions/isolation-levels/); [sharding](https://docs.yugabyte.com/stable/architecture/docdb-sharding/sharding/) | Núcleo Apache 2.0 (YugabyteDB Anywhere em Polyform); Serializable, Snapshot e Read Committed (RC ligado por padrão em universos novos da 2025.2); hash ou faixa por chave (`HASH`/`ASC`); faixa ordenada gera hotspot. Série 2026.1 (STS) e 2025.2 (LTS). | Lido (releases: Abstract) |
| Jepsen | [jepsen.io/analyses](https://jepsen.io/analyses) | Nenhuma análise de 2025 ou 2026 de DSQL, CockroachDB, TiDB ou YugabyteDB; as últimas de TiDB e YugaByte são de 2019. | Abstract (busca; lista lida no 00-referencias) |
| Spanner Omni, edições | (00-referencias) | Edições desde 24/09/2024; Omni em preview desde 22/04/2026. | Lido |

## Casos (protocolo das 6 perguntas)

### Uber, plataforma de *fulfillment* no Spanner (2021, marco histórico)

[Building Uber's Fulfillment Platform for Planet-Scale using Google Cloud Spanner](https://www.uber.com/en-US/blog/building-ubers-fulfillment-platform/), 29/09/2021. **Lido.**

1. **Limite com número:** sistema anterior NoSQL com sharding na aplicação (Ringpop) atendia "20 online drivers/couriers per core"; hotspots por entidade muito ativa (restaurante com vários pedidos, ônibus com 10+ viagens); sagas com ações compensatórias e intervenção manual.
2. **Descartadas:** CockroachDB, FoundationDB e MySQL fatiado, comparados por benchmark; o post não diz por que cada um perdeu, só que o Spanner atendia os requisitos funcionais, escalou no benchmark e era gerenciado.
3. **Preço aceito:** escrita multi-região com latência extra (vai à região líder); cliente próprio (o oficial não tinha I/O assíncrono), coalescedor de transações (juntar operações num RPC), integridade referencial na aplicação, planejador de consultas próprio, substituto próprio para CDC e TTL; multi-região "3-4x" mais cara que regional; nós ~80% do custo, rede ~20%.
4. **Como provaram:** benchmarks das opções e do caminho de failover; analisador de transações para conflitos. O post não descreve tráfego sombra nem corte gradual.
5. **Anos depois:** não achei post de acompanhamento de 2023 a 2026 (busca em 19/12/2026).
6. **Tradução:** o que se compra é transação entre entidades sem saga; o que se paga é engenharia de cliente e latência de escrita. Um time enxuto não constrói cliente próprio: ou o driver padrão basta, ou o produto não serve.

### Figma, o "não" ao SQL distribuído (2024)

[How Figma's databases team lived to tell the scale](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/), 14/03/2024. **Lido.**

1. **Limite:** ~100× de crescimento desde 2020; "only months of runway remaining" (00-referencias e leitura).
2. **Descartadas:** CockroachDB, TiDB, Spanner e Vitess, porque trocar exigiria "a complex data migration to ensure consistency and reliability across two different database stores" e "De-risking an entirely new storage layer ... would have been extremely risky on the necessary timeline"; NoSQL pelo modelo relacional complexo.
3. **Preço aceito:** sharding próprio sobre RDS Postgres (colos, DBProxy); ~9 meses até a primeira tabela.
4. **Como provaram:** contado na parte 1.
5. **Anos depois:** parte 1.
6. **Tradução:** o risco de trocar o motor de armazenamento sob prazo pesa mais que a elegância do destino; o SQL distribuído é decisão para tomar com folga, não em incêndio.

### Plaid, Aurora MySQL → TiDB (2025)

[Cutting over: Our journey from AWS Aurora MySQL to TiDB](https://plaid.com/blog/switching-to-tidb), Zander Hill, 12/02/2025 (redireciona para `engineering.plaid.com`, que devolveu 403). **Abstract** (resumos de busca); números de equipe e bancos vêm de páginas da PingCAP (fornecedor) e de agregador, **Abstract**.

1. **Limite:** limite de escrita do Aurora (primário único) e fim de vida do MySQL 5.7 com upgrade forçado; queda inesperada em 2022 (página de evento da PingCAP).
2. **Descartadas:** não confirmado.
3. **Preço aceito:** TiDB autogerido; problemas de desempenho de consulta e de ferramentas com chave primária binária e colunas de timestamp (PingCAP).
4. **Como provaram:** snapshot importado com TiDB Lightning; cluster MySQL de rollback restaurado do mesmo snapshot; replicação entre os três; corte atômico por feature flag num driver compartilhado; segundo o resumo, corte 5× mais rápido.
5. **Anos depois:** post recente; nada posterior encontrado.
6. **Tradução:** o padrão de corte (três bancos, rollback pronto, troca por flag no driver) vale para qualquer migração de banco; os números (234 bancos, 6 pessoas, ~100 serviços) são de fornecedor e não entram no texto como fato.

### Pinterest, HBase → TiDB (2024)

[InfoQ, "Pinterest deprecates HBase"](https://www.infoq.com/news/2024/06/pinterest-deprecates-hbase), 22/06/2024. **Lido.** Posts primários no Medium ([HBase Deprecation at Pinterest](https://medium.com/pinterest-engineering/hbase-deprecation-at-pinterest-8a99e6c8e6b7), [TiDB Adoption at Pinterest](https://medium.com/pinterest-engineering/tidb-adoption-at-pinterest-1130ab787a10)) devolveram 403: **Não lido**.

1. **Limite:** ~50 clusters, ~9.000 instâncias EC2, mais de 6 PB; custo de manutenção "prohibitively high"; falta de especialistas; sem transação distribuída (bugs e incidentes no serviço de grafo); versão cinco anos atrás.
2. **Descartadas:** não lido (está no post primário).
3. **Preço aceito:** não lido.
4. **Como provaram:** escrita dupla síncrona e job diário de reconciliação (resumo de busca do post de migração). **Abstract.**
5. **Anos depois:** sem post de 2025 encontrado.
6. **Tradução:** a dor que levou ao SQL distribuído foi a falta de transação e de gente que soubesse operar o sistema antigo, não vazão.

### Storj, CockroachDB (2020, marco histórico)

[Choosing Cockroach DB for Horizontal Scalability](https://www.storj.io/blog/choosing-cockroach-db-for-horizontal-scalability), 11/08/2020. **Lido.** Usado só pela lição de contenção: adaptar o SQL levou ~1 mês de dev; transações explícitas abortadas exigiram retry no driver; contenção "much higher than on Postgres"; correções na aplicação (menos conexões, upsert em lote, escrita cega). Antigo: compatibilidade melhorou muito desde então.

## Análise crítica

- **A promessa vendida é "escala sem sharding"; a entrega real é "sharding sem código de sharding".** As decisões de chave, disputa e distância continuam do time, agora em forma de chave primária, retry e localidade. **Análise própria.**
- **O retry é a mudança que mais quebra código existente.** No Postgres de um nó, 40001 só aparece se alguém subiu o isolamento; no CockroachDB e no DSQL, aparece no nível padrão, e o DSQL cobra o trabalho da tentativa abortada. Spanner esconde o retry na biblioteca e, com isso, repete efeitos colaterais se a função os tiver.
- **O conselho de chave se inverte.** No Postgres 18 de um nó, `uuidv7()` é o conselho moderno (localidade na B-tree); no Spanner, chave com tempo nos bits altos é exatamente o padrão desaconselhado (a doc cita UUID v1; a extensão para v7 é dedução minha). O DSQL relativizou isso em 19/11/2026. **Análise própria, a confirmar com teste.**
- **Dois desses bancos são snapshot isolation por padrão (DSQL fixo, TiDB), e snapshot permite write skew.** Quem migra de "serializável no papel" para DSQL precisa saber disso; Brooker defende SI como padrão certo, e é posição de quem desenhou o produto.
- **"Compatível com Postgres" envelhece rápido nos dois sentidos.** O DSQL ganhou FK, PL/pgSQL, savepoints e triggers em 2026; listas de "o que falta" de 2025 estão erradas. O que não muda: isolamento fixo, limites de transação, DDL separado.
- **Preço de nó publicado não é preço de carga.** O próprio Google avisa que os números por nó não servem para dimensionar custo. A comparação do artigo é ordem de grandeza; o número que decide sai de um teste com a carga real.
- **Lacunas:** nenhum Jepsen recente desses cinco; casos primários de 2023 a 2026 escassos e muitos no Medium (403) ou em blog de fornecedor (DoorDash e Plaid aparecem mais pela PingCAP e pela Cockroach Labs do que pelos próprios blogs). Preço do Aurora r7g.2xlarge derivado (4 × large), não lido na tabela.

## Correções após a revisão crítica (19/12/2026)

- **Spanner multi-região:** "começo pequeno multi-região" usava o preço regional Standard. Corrigido: multi-região só no Enterprise Plus (US$ 3,705/nó-h); 100 a 300 PU ≈ US$ 270 a 810/mês, se a configuração multi-região aceitar menos de um nó (não confirmado).
- **Abertura:** retoma a pergunta final da parte 1 (o que o banco cobra em latência, retry, pontos quentes e licença, e quando fica menor que fatiar você mesmo) e reaproveita a plataforma de cobrança da parte 1 (`empresa_id`, rede de franquias). Figma reduzido a critério e link para a parte 1.
- **Plaid:** motivos (limite de escrita do Aurora, fim do MySQL 5.7) atribuídos às páginas da PingCAP, não ao post; o corte segue atribuído aos resumos do post. **Pinterest:** reduzido ao que a InfoQ sustenta (motivo); retirada a escrita dupla e a reconciliação (só resumo de busca) e o "só TiDB" (a InfoQ diz "TiDB e outras tecnologias").
- **Latência:** 25 comandos × ~77 ms ≈ 1,9 s (antes: "algumas centenas de ms").
- **CockroachDB Cloud:** faixas recalculadas pelo preço de lista (US$ 0,092/vCPU-h + US$ 0,155/GiB-mês do exemplo da calculadora): ~US$ 140 a 280 e ~US$ 1.150 a 1.700; retirado o "US$ 203" como confirmação (não se reproduz com esses preços).
- **DSQL três regiões (17/12/2026):** custo da carga 10× ≈ US$ 6.100 (3.660 + 2 × 1.050 de escrita replicada + 2 × 165 de armazenamento). Fonte do preço do DSQL apontada para a página de preços (exemplos N. Virginia).
- **Aurora 10×:** premissa de cache explicitada (500 GB não cabem em 64 GiB; 10% de leituras ao disco ≈ +US$ 525/mês).
- **Transação entre faixas:** commit em duas fases entre grupos de Paxos (paper do Spanner, 2012, Abstract) e `ReadWithinUncertaintyIntervalError` no CockroachDB (referência de retry v26.4, Lido).
- **Licença CockroachDB:** acrescentada a conversão das versões BSL para Apache 2.0 após três anos (23.1 em 16/05/2026), pela [FAQ de licenças](https://www.cockroachlabs.com/docs/dev/licensing-faqs). **Abstract** (resumo de busca; página não aberta).
- **Termos:** DPU, PU, DDL/DML, CDC/TTL, collation `C` e tráfego espelhado explicados na primeira ocorrência; paper do DSQL atribuído a "Brooker e coautores"; ressalva do YugabyteDB (Read Committed padrão só em clusters criados pelas ferramentas oficiais); aspas de tradução removidas; frases de processo ("ferramenta", "não li", "conferi") removidas.

## Correções após a rodada 2 (19/12/2026)

- **Licença CockroachDB:** retirada a frase da conversão BSL → Apache 2.0 em três anos (e a 23.1 em maio de 2026). A afirmação veio de resumo de busca (Abstract) e a FAQ atual citada não a contém; sem fonte primária verificada, saiu. A linha correspondente na rodada 1, acima, fica sem efeito. A tabela nova do CockroachDB Cloud agora diz a quem se aplica (contas e implantações criadas desde 15/09/2026).
- **Vocabulário interno:** "Os casos, pelas seis perguntas" virou "Quatro casos públicos", com as perguntas ditas por extenso; "registrada no mapa da série" virou link para a lista oficial de preços do RDS; "Não achei post de acompanhamento" virou limite da evidência dito ao leitor.
- **Preços com link:** Spanner (0,90 e 3,705 por nó-hora), CockroachDB Cloud (0,092/vCPU-h e 0,155/GiB, com o aviso de que o exemplo de 2 vCPUs da própria página, ~US$ 203/mês, não bate com esses preços) e Aurora `r7g.large` (lista oficial). TiDB e YugabyteDB ficam fora da tabela, com frase explicando por quê; a descrição deixou de prometer custo de todos.
- **Uber:** "como provaram" agora diz benchmarks das opções e cenários normais e de failover para a ligação entre data centers e nuvem; CDC e TTL descritos como sistema próprio de tarefas pós-commit e rotina própria de expiração.
- **Plaid:** atribuição ao fornecedor também na frase-resumo. **Pinterest:** fechamento sem o "mais comum" sem fonte. **Brooker:** marcado que a conta de dez comandos é consequência do desenho, não frase dele.
- **Porta de saída do Spanner/DSQL:** o protocolo só é saída enquanto a aplicação fica na interface Postgres; intercalação e recursos próprios estreitam a porta. Troquei "localidade por linha" (sugestão do relatório) por "recursos próprios do DSQL", porque localidade por linha é do CockroachDB, não dos dois bancos daquele item.
- **Termos:** hotspot, Paxos/Raft, idempotente (passo 5 do diagrama) e p99 explicados; a frase da física agora diz a distância (~1.000 km, ida e volta na fibra acima de 10 ms).
- **Leitura obsoleta (B12):** acrescentado parágrafo no "primeiro preço" com stale reads do Spanner ([docs](https://docs.cloud.google.com/spanner/docs/reads), Lido: idade exata ou máxima, 15 s sugeridos) e follower reads do CockroachDB ([docs](https://docs.cockroachlabs.com/docs/stable/follower-reads), Lido: `follower_read_timestamp()`, ≥ ~4,2 s, só transações de leitura), com link para Consistência por operação.
