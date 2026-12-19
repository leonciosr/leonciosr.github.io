# Dossiê: Cortar o banco compartilhado sem parar dez serviços

Série 21, **Modernização de Legado e Migrações sem Parar o Avião** (Artigo 4 de 6). Nível: **Staff**. Pesquisa em 19/12/2026. Base: seção 4 de [00-referencias.md](./00-referencias.md), completada com relatos 2023–2025 e documentação viva. Artigo: `src/content/blog/cortar-o-banco-compartilhado.mdx`.

## 1. Escopo e fronteiras

**Pergunta:** quando vários serviços leem e escrevem as mesmas tabelas há anos, como descobrir quem toca o quê, impedir novos cruzamentos, trocar leitura cruzada por contrato, lidar com chave estrangeira, transação e relatório entre domínios, e só então mover os dados sem janela longa?

**Fica fora (com link no artigo):**
- Auditoria de conexões com `pg_stat_activity` e o caso do *data warehouse* esquecido (Thoughtworks) → artigo 1 (`arqueologia-e-testes-de-caracterizacao`).
- Catraca contra o legado, agregador crítico e *Divert the Flow* → artigo 2 (`strangler-fig-na-trincheira-e-os-ultimos-10-por-cento`).
- Escrita dupla, espelhamento, batimento com janela de carência e ponte reversa em detalhe → artigo 3 (`escrita-dupla-trafego-espelhado-e-batimento`).
- Mecânica de outbox e CDC (`outbox-e-cdc`), versionamento de eventos (`versionar-eventos-e-comandos`), sagas (`coreografia-ou-orquestracao`), réplica e limites de uma máquina (`escalar-o-relacional`), ordem de extração num sistema novo (`monolito-primeiro`).
- Fatiamento horizontal de linhas (sharding) → Série 17.

## 2. Tese

Banco compartilhado se corta primeiro no código e nas permissões, por último nos bytes. O tempo do projeto mora em mapear, travar e trocar acessos por contrato; o risco mora na virada física, que vira operação de segundos quando o resto foi feito.

## 3. Fontes

| Fonte | O que entrega | Selo |
|---|---|---|
| [Datadog, Breaking up a monolith: How we're unwinding a shared database at scale](https://www.datadoghq.com/blog/engineering/unwinding-shared-database/) (Fabiana Scala e Tali Gutman, 17/06/2025) | Dores (atualização coordenada, esquema quebrando vizinhos, vizinho barulhento, ACL, esgotamento de conexões). Fase 1: domínios por agrupamento de amostras de consultas + 30 times, schema privado por domínio, usuários próprios, FKs entre domínios removidas, integridade por CDC ou replicação nativa; métrica: conexões pelo usuário compartilhado a zero. Fase 2: leituras cruzadas via serviço/PG Proxy, ACL até sobrar só o dono. Fase 3: replicar, ler do novo, revogar escrita, escrever no novo, replicar de volta, apagar; troca de escrita < 5 s. 326 → 257 tabelas (dez/2023 a abr/2025, legenda de gráfico sem escopo definido). Mais de 70 tabelas removidas. Migração por tabela exigiu ACL por tabela. Fases 2 e 3 até 2026. | **Lido** |
| [Figma, The growing pains of database architecture](https://www.figma.com/blog/how-figma-scaled-to-multiple-databases/) (Tim Liang, 04/04/2023) | Tráfego ~3x/ano, picos > 65% CPU após r5.12xlarge → r5.24xlarge. Alternativas descartadas (NoSQL/Vitess, NewSQL gerenciado, Postgres distribuído próprio, sharding horizontal). Critérios impacto e isolamento; amostra de `pg_stat_activity` a cada 10 ms; validadores em runtime enviando consultas e transações ao Snowflake (análise estática não bastava). PgBouncer separado antes do dado; pausa, cancelamento, LSN; ~30 s de impacto parcial, ~2% das requisições; replicação reversa; cópia inicial lenta resolvida derrubando índices. | **Lido** |
| [Figma, How Figma's databases team lived to tell the scale](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/) (Sammy Steele, 14/03/2024) | "Anos depois": uma dúzia de bancos partidos verticalmente até o fim de 2022; menor unidade é a tabela; tabelas com terabytes e bilhões de linhas; ~100x desde 2020; colos, sem transação entre shards, lógica tolera commit parcial. | **Lido** |
| [GitLab, Decomposing the GitLab backend database, parte 1](https://about.gitlab.com/blog/path-to-decomposing-gitlab-database-part1/) (04/08/2022) | Limite: VM de 96 vCPUs; CI = 35,69% do tamanho e 48,98% das escritas (1.909 escritas/s). Sharding por namespace descartado no curto prazo. PoC de ago/2021 nunca integrada; lista de violações + pipeline falhando em novas; detectores de cross-join e de transação entre bancos; analisador amostrando 1/10.000 no Prometheus; regra que proíbe `ActiveRecord::Base`. Loose FKs por gatilho + worker. Espelhos de `projects`/`namespaces` com checagem periódica. 7 fases, só a 7 com reversão não trivial; ≥193 tarefas; ~1 ano. | **Lido** |
| [GitLab, parte 2](https://about.gitlab.com/blog/path-to-decomposing-gitlab-database-part2/) (04/08/2022) | Planejado até 2 h, feito em 93 min; 7 ensaios com reversão em homologação; plano de reversão (leituras e escritas de volta ao principal, sequências incrementadas); saturação de vacuum ~80% (picos 100%) → ~15%. | **Lido** |
| [GitLab, parte 3](https://about.gitlab.com/blog/path-to-decomposing-gitlab-database-part3/) (Dylan Griffith, 04/08/2022) | Rotina agendada que escapou dos ensaios (homologação roda menos jobs; ensaios em dia útil, produção no fim de semana); sessão SSH longa; autovacuum bloqueando gatilhos; latência em cascata das réplicas (~3x). | **Lido** |
| [GitLab epic 13043](https://gitlab.com/groups/gitlab-org/-/epics/13043) e [epic 15236](https://gitlab.com/groups/gitlab-org/-/epics/15236) | Banco `sec`: domínio com 24% das atualizações do primário (métricas de 13/06/2024, pico 28%); mesmo roteiro de fases; fase 7 em produção concluída em 19/04/2025; replicação lógica reversa ligada para reversão. Página não informa downtime nem resultados. | **Lido** (página de epic, não post) |
| [GitLab docs, Loose foreign keys](https://docs.gitlab.com/development/database/loose_foreign_keys) | Worker a cada minuto (2 min por banco quando decomposto), até 1.000 linhas apagadas por execução, reagenda após 3 falhas para 10 min; não impede filho com pai inexistente (validação é da aplicação); janela com 404/500/jobs falhando; limpeza fora de transação. | **Lido** |
| [GitLab docs, CI mirrored tables](https://docs.gitlab.com/development/database/ci_mirrored_tables) | Gatilhos → eventos de sincronização → jobs → espelho; workers de consistência a cada poucos minutos; espelho eventualmente consistente e não deve ser entrada final de autorização. | **Lido** |
| [GitHub, Partitioning GitHub's relational databases to handle scale](https://github.blog/engineering/infrastructure/partitioning-githubs-relational-databases-scale/) (Thomas Maurer, 27/09/2021, atualizado 02/03/2022) | Marco: schema domains em YAML; linter de consultas em dev/teste com CI barrando novas; linter de transações em produção com amostragem; comentário de exceção; tabelas polimórficas (reactions); 130 tabelas movidas de uma vez, virada em dezenas de ms; 50% menos carga por host. URL nova localizada (pendência do 00-referencias resolvida). | **Lido** |
| [PostgreSQL, pg_stat_statements](https://www.postgresql.org/docs/current/pgstatstatements.html) | Chave: banco, usuário, queryid, toplevel; sem application_name nem endereço; texto normalizado; `max` padrão 5.000 com descarte das menos executadas, contador `dealloc`. | **Lido** |
| [pgAudit README](https://github.com/pgaudit/pgaudit/blob/main/README.md) | Auditoria por objeto via `pgaudit.role` e GRANTs; campos do log; usuário via `log_line_prefix`; aviso de impacto em latência. | **Lido** |
| [PostgreSQL, CREATE VIEW (Updatable Views)](https://www.postgresql.org/docs/current/sql-createview.html) | Views simples (uma tabela no FROM, sem agregação etc.) são automaticamente atualizáveis. | **Lido** |
| Shopify, A Packwerk Retrospective (2024) | Domínios por nome não refletem o código em execução (usado via link para `monolito-primeiro`). | **Lido (série 15)** |
| Sam Newman, *Monolith to Microservices* (2019), cap. 4 | Catálogo de padrões (Database View, Wrapping Service, etc.). Não citado no artigo. | **Não lido** |
| AWS RDS e DMS (preços) | `db.m7g.large` ~US$ 0,17/h (vantage, 19/12/2026) e `dms.t3.medium` US$ 0,075/h (tabela de 10/12/2026), mesmos valores conferidos nos artigos 1 a 3. | **Lido (artigos 1–3)** |

## 4. As 6 perguntas por caso

**GitLab (2022, repetido em 2025)**
1. Limite: VM de 96 vCPUs; CI com 49% das escritas.
2. Descartado: sharding por namespace (sem fronteira de cliente na aplicação).
3. Preço: loose FKs (órfãos temporários, validação na aplicação), espelhos com batimento, ~1 ano e ≥193 tarefas, 93 min de parada.
4. Prova: 7 ensaios com reversão; leituras do CI nas réplicas novas antes; 6 de 7 fases com reversão trivial.
5. Anos depois: banco `sec` em 2025 com o mesmo roteiro e replicação lógica reversa.
6. Time enxuto: lista de violações + CI barrando novas; espelho só quando refatorar o JOIN sai caro.

**Figma (2023 → 2024)**
1. Limite: tráfego 3x/ano, > 65% CPU no pico na r5.24xlarge.
2. Descartado: NoSQL/Vitess, NewSQL gerenciado, Postgres distribuído próprio, sharding horizontal (naquele momento).
3. Preço: perda de transação/FK/JOIN entre partições; serviço de roteamento de consultas depois.
4. Prova: PgBouncer separado antes do dado; LSN antes de redirecionar; replicação reversa.
5. Anos depois: dúzia de partições verticais não bastou; sharding horizontal em 2024.
6. Time enxuto: medir impacto e isolamento; separar roteamento antes do dado; replicação lógica nativa.

**Datadog (2025)**
1. Limite: de mudança, não de carga (sem número publicado).
2. Descartado: não discute alternativas; discute pureza (schema restrito pragmático).
3. Preço: fim das FKs entre domínios, proxy próprio no caminho, anos de fases sobrepostas.
4. Prova: ler antes de escrever, ACL reversível, automação total, domínio como incidente de baixa severidade.
5. Anos depois: em andamento até 2026.
6. Time enxuto: schema e usuário por domínio na mesma instância.

## 5. Análise crítica

- Os três casos são de empresas com times de banco dedicados; o que transfere é a ordem das etapas e as travas baratas (usuário por serviço, arquivo de donos, teste no CI), não o ferramental (analisador em produção, proxy próprio).
- Datadog não publica número de carga nem como validou cada virada; o relato é forte em processo e fraco em prova. A contagem 326 → 257 é legenda de gráfico sem escopo definido; o artigo a cita como tal.
- O GitLab de 2022 aceitou 93 minutos de parada total; não é "sem parar". O artigo usa o caso como prova de que o tempo mora antes da virada, e o de 2025 como evolução (ponte reversa). Downtime de 2025 não é publicado.
- Análise própria (marcada no texto): rampa de revogação com desligamentos curtos anunciados; não juntar mudança de posse com mudança de modelo; view de compatibilidade como ferramenta legítima com data para morrer; JOIN analítico migra para banco analítico.

## 6. O que ficou fora

Sam Newman (não lido), fatiamento horizontal (Série 17), Vitess/VReplication em detalhe (Slack, marco do 00-referencias), data mesh e contratos de dados formais (fora do recorte), `postgres_fdw` como ponte temporária para JOIN entre instâncias (não verificado nesta sessão).

## 7. Correções após a revisão crítica (19/12/2026)

Revisão rodada 1 (nota 8; Fidelidade 1, Estrutura 1). Conferido de novo na fonte antes de aplicar.

**Aplicado**
- "Sem parar" honesto: a introdução diz que o GitLab.com ficou 93 min fora do ar (janela planejada até 2 h) e define o "sem parar" do título (sem congelar times, janela curta, ensaiada e com volta). A tese virou "operação curta (de segundos a minutos)". Os 93 min entram na célula de preço aceito do GitLab, e o diagrama troca "virada em segundos" por "virada curta" / "segundos a minutos".
- GitLab 2025 tratado como indício, não prova: cita o epic 15236 e o [runbook de decomposição sem parada](https://runbooks.gitlab.com/patroni/zero-downtime-database-decomposition/) (**Lido**). O runbook se apresenta como virada sem parada para leitura e escrita: congela DDL, pausa os PgBouncers, sincroniza sequências, confere atraso zero, liga a replicação reversa e dá 4 h como exemplo de janela de reversão. Não traz número medido. O artigo diz que a comparação com 2022 é de método, não de resultado.
- Etapa 4: prosa nova com o que a replicação lógica não leva, conforme as [restrições](https://www.postgresql.org/docs/current/logical-replication-restrictions.html) e a [página de publicação](https://www.postgresql.org/docs/current/logical-replication-publication.html) (**Lido**): DDL, avanço de sequências, large objects, e identidade de réplica exigida para UPDATE/DELETE (sem ela a escrita falha na origem). O diagrama ganhou "congelar mudanças de esquema" e "acertar as sequências". Entrou também a falha 7, "A virada que esquece as sequências".
- Figma: o trabalho vertical foi até outubro de 2022 (a última operação moveu 50 tabelas) e o relato é de abril de 2023. A primeira tabela com fatiamento horizontal entrou em produção em setembro de 2023 (Steele, 2024).
- Datadog: lista de sinais refeita conforme "When is it time" (atualização coordenada vem da introdução; esgotamento de conexões, de "running out of connections"). "Automação de todas as fases" virou "meta de automatizar tudo", com a recomendação do próprio post de entregar parte da fase 2 aos times. O mapeamento fase 1/2/3 da Datadog para as etapas 2/3/4 do artigo está explícito, e o texto admite que a fase física também vai até 2026.
- "Prática minha" virou "recomendo, como proposta minha e não tirada de um caso publicado".
- Do tamanho: o preço do DMS foi retirado. A página da AWS não mostra a linha da instância, só US$ 0,075 por vCPU-hora de crédito T3, e o artigo recomenda a replicação nativa de qualquer forma. Entrou o custo da instância antiga ligada na janela de volta (perto de US$ 240/mês no pior caso). O sinal da Figma agora cita o crescimento de 3x ao ano.
- Chaves estrangeiras soltas: limite por consulta de limpeza (1.000 para apagar, 500 para anular), teto de 30 s e reagendamento após 3 tentativas.
- View de compatibilidade: tirado o "sem saber de nada". Agora diz que `TRUNCATE`, migradores e ferramentas que leem o catálogo enxergam uma view, e que a view roda com os privilégios do dono.
- Termos explicados na primeira ocorrência: BI, vizinho barulhento, Snowflake, Prometheus e a diferença esquema × *schema*. `pg_stat_statements` ganhou o aviso de que não diz as tabelas tocadas; pgAudit, o de que é carregado na inicialização do servidor.
- Vocabulário interno: a seção "Três casos, as mesmas seis perguntas" virou "Três casos lado a lado", sem citar o protocolo.
- Repetição cortada: a linha "Tradução para time enxuto" da tabela de casos (já coberta em "Do tamanho"), o GitLab 2022 repetido nas falhas 1 e 5 e em "Mover", o parágrafo do GitHub fundido ao fechamento dos casos, os parágrafos longos de catraca, contrato e chave estrangeira, e a lista "Para aprofundar". A frase sobre MySQL `performance_schema` (não verificada) foi removida. Arquivo: 8.159 palavras antes, 8.669 depois das correções, 7.707 depois dos cortes (contagem `wc -w`, com SVG).

**Recusado**
- B4, o "serviço de roteamento de consultas" da Figma: ficou, porque está no post de 2023 ("We've since introduced a new query routing service"). A tabela agora diz "depois".
- Dividir em duas partes: o texto segue numa peça só, como pedido.

**Não verificado**
- Se o espelho vantage é de us-east-1 em zona única (valor igual ao dos artigos 1 a 3).
- A duração da virada do `sec` em 2025, que não foi publicada.
