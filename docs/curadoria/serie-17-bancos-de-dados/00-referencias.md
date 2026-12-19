# Série 17: mapa de referências

Série: **Bancos de Dados para Quem Decide** (17 artigos, S a Staff). Roteiro em `src/content/series/bancos-de-dados.md`.

Tese: a escolha de banco quase nunca é "SQL ou NoSQL". Ela sai do padrão de acesso, da consistência que o negócio exige, de quem vai operar e da fatura. Em 2026, o Postgres guarda documento com JSONB e índice, o MongoDB tem transação entre coleções e consultas com SQL, o DynamoDB é barato num padrão e caro no outro, e o "SQL distribuído" já é produto de prateleira. A série compara caminhos com números, mostra como cada um falha e qual sinal manda trocar.

Pesquisa feita em 11 de dezembro de 2026, com leitura delegada a agentes de busca (cinco frentes em paralelo: versões e licenças, preços, casos reais, fundamentos e documentação técnica). Versões, preços e limites valem para essa data e **precisam ser conferidos de novo na véspera de cada publicação**.

## Selos

- **Lido:** a página foi aberta por ferramenta que extrai o texto e lida nas partes relevantes; números e citações abaixo saíram dessa leitura. Antes de pôr entre aspas no artigo, conferir o trecho literal.
- **Abstract:** só resumo, página de anais, trechos de busca ou leitura parcial (página truncada, tabela dinâmica que não renderizou, site que recusou a ferramenta). Número com esse selo é "segundo a fonte" e precisa de leitura completa antes de virar afirmação.
- **Não lido:** citado, mas não aberto. Não usar como base de afirmação.
- **Lido (série 15):** fonte lida e registrada no dossiê `docs/curadoria/serie-15-tamanho-certo/00-referencias.md`; não reli nesta rodada.

Afirmação sem fonte lida é marcada como **análise própria**.

## Estado do mundo em dezembro de 2026 (o que muda o texto)

Leia isto antes de qualquer artigo. Muita fonte secundária de 2024 e 2025 está velha.

| Produto | Estado em 11/12/2026 | Fonte | Selo |
|---|---|---|---|
| PostgreSQL | **19.0 saiu em 19/11/2026**; minors atuais 19.0, 18.7, 17.12, 16.16, 15.20 (12/11/2026). O 18 (25/09/2025) trouxe I/O assíncrono (`io_method`), `uuidv7()`, colunas geradas virtuais por padrão, skip scan em B-tree multicoluna, OAuth, estatísticas preservadas no `pg_upgrade` e checksums ligados por padrão no `initdb`. O 19 traz `REPACK (CONCURRENTLY)` (substitui VACUUM FULL e CLUSTER), JIT desligado por padrão, `WAIT FOR LSN` (ler o que escreveu na réplica), `INSERT … ON CONFLICT DO SELECT`, autovacuum paralelo nos índices e replicação lógica de sequences. SQL/PGQ (grafo) teria saído do 19 antes do lançamento. | [PG 18 Released](https://www.postgresql.org/about/news/postgresql-18-released-3142/), [PG 19 Released](https://www.postgresql.org/about/news/postgresql-19-released-3449/), [home](https://www.postgresql.org/), [InfoQ sobre SQL/PGQ](https://infoq.com/news/2026/06/postgresql-19-graph-queries/) | Lido (SQL/PGQ: Abstract) |
| PostgreSQL, calendário | Notícia de 11/12/2026: "Changes to the PostgreSQL Minor Release Schedule". | [postgresql.org](https://www.postgresql.org/) | Não lido (só o título) |
| MongoDB | 8.0 (02/10/2024), 8.2 (set/2025, primeira minor também no Community), 8.3 (04/05/2026), **9.0 em 29/09/2026** (Queryable Encryption com prefixo, sufixo e substring; Atlas Infinite em preview só na AWS; o Atlas atual vira "Atlas Core"). **Search e Vector Search no Community em GA desde 30/06/2026** (binário `mongot`, SSPL). Licença **SSPL** desde 16/10/2018, sem sinal de mudança; não é OSI. | [9.0 press release](https://www.mongodb.com/company/newsroom/press-releases/mongodb-launches-mongodb-9-0-the-best-version-ever-built-and-atlas-infinite-for-ai-scale-demand), [Search no Community GA](https://www.mongodb.com/products/updates/now-ga-mongodb-search-and-vector-search-for-community-edition/), [SSPL FAQ](https://www.mongodb.com/legal/licensing/server-side-public-license/faq), [8.2](https://www.mongodb.com/products/updates/mongodb-8-2-is-now-available/), [8.3 notes](https://www.mongodb.com/docs/manual/release-notes/8.3/) | 9.0 e SSPL: Lido; 8.x e Search: Abstract |
| Apache Cassandra | 5.0 (05/09/2024: SAI, UCS, trie memtables/SSTables, vector search, JDK 17); última GA **5.0.9 (07/08/2026)**. 6.0 só em alpha (Accord, transações ACID), sem data de GA. Apache 2.0. | [Anúncio 5.0](https://cassandra.apache.org/_/blog/Apache-Cassandra-5.0-Announcement.html), [Downloads](https://cassandra.apache.org/_/download.html), [CEP-15](https://cwiki.apache.org/confluence/spaces/CASSANDRA/pages/188744725/CEP-15+General+Purpose+Transactions) | Lido (6.0/Accord: Abstract) |
| ScyllaDB | **Deixou de ser open source** (18/12/2024): uma linha só, source-available a partir do 2025.1; OSS 6.2 é a última AGPL. Free tier: até 50 vCPUs e 10 TB por organização, cumprimento "por confiança". Releases 2026.1 (LTS) e 2026.2 (29/06/2026). | [Blog "license"](https://www.scylladb.com/2024/12/18/license/), [FAQ](https://www.scylladb.com/source-available-faq), [2026.2](https://forum.scylladb.com/t/release-scylladb-2026-2/5426) | Lido |
| CockroachDB | Core eliminado em 18/11/2024; só licença Enterprise, **grátis para receita anual abaixo de US$ 10 mi**, renovação anual e telemetria obrigatória. Versão atual v26.4 (26/10/2026). | [Enterprise license update](https://www.cockroachlabs.com/enterprise-license-update/), [Releases](https://docs.cockroachlabs.com/docs/releases/) | Lido |
| Citus / Azure | Citus v14.4.1 (04/12/2026). **Azure Cosmos DB for PostgreSQL em retirada**: novos deploys bloqueados; sucessor é o Azure Database for PostgreSQL Elastic Clusters. Data de 31/03/2029 só em espelho não oficial. | [Citus releases](https://github.com/citusdata/citus/releases), [MS Learn](https://learn.microsoft.com/azure/cosmos-db/postgresql/migrate-postgresql-elastic-cluster), [AZ556085 (espelho)](https://mc.merill.net/message/AZ556085) | Lido (data: Abstract) |
| Vitess / PlanetScale | Vitess v24.0.6. PlanetScale tirou o plano grátis (Hobby) em 2024; **Postgres em GA em 22/09/2025** (com Metal, NVMe local); **Neki** (Postgres shardado) em platform preview desde 10/09/2026, "não use em produção", sem licença declarada. | [Vitess releases](https://github.com/vitessio/vitess/releases), [Hobby FAQ](https://planetscale.com/docs/plans/hobby-plan-deprecation-faq.md), [Postgres GA](https://planetscale.com/blog/planetscale-for-postgres-is-generally-available), [Introducing Neki](https://planetscale.com/blog/introducing-neki) | Lido (Hobby: Abstract) |
| Multigres | Supabase contratou Sugu Sougoumarane (co-criador do Vitess) em 10/06/2025 para fazer um "Vitess para Postgres", Apache 2.0. Estado atual incerto (relato de terceiros: alpha privada). | [Announcing Multigres](https://supabase.com/blog/multigres-vitess-for-postgres) | Lido |
| Spanner | Edições (GA 24/09/2024): Standard, Enterprise, Enterprise Plus (multi-região 99,999%). Interface PostgreSQL é um subconjunto. **Spanner Omni** (22/04/2026), para rodar fora do Google, em preview. | [Spanner editions](https://cloud.google.com/blog/products/databases/announcing-spanner-editions), [Spanner Omni](https://cloud.google.com/blog/products/databases/introducing-spanner-omni/), [interface PG](https://cloud.google.com/blog/products/databases/postgresql-interface-for-spanner-now-ga) | Lido (interface PG: Abstract) |
| Aurora DSQL | Preview 03/12/2024, GA 27/05/2025. **Mudou muito em 2026:** identity e sequences (13/02), CDC GA (08/07), JSONB (08/06), **foreign keys (26/08)**, índices parciais (15/09), PL/pgSQL (19/11), PITR (10/12), savepoints (16/12), clusters de três regiões e triggers (17/12; atualizado em 19/12/2026 pelo redator de Sharding parte 2). Também: até 1.000 schemas (16/12), métrica AuditDPU (17/12), PITR até 35 dias (10/12) e cluster de uma região em São Paulo desde 11/05/2026 (atualizado em 19/12/2026 pelo redator de Banco gerenciado). Continua: isolamento fixo em Repeatable Read, controle otimista com retry na aplicação, até 3.000 linhas por transação, uma DDL por transação, conexão de 1 h, sem tabelas temporárias, só collation C. | [Release notes](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/release-notes.html), [Unsupported features](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/working-with-postgresql-compatibility-unsupported-features.html), [FKs](https://aws.amazon.com/about-aws/whats-new/2026/08/aurora-dsql-foreign-key-constraints/) | Lido |
| Aurora Limitless | GA 31/10/2024; tabelas sharded, reference e standard; shard key não muda. | [What's New](https://aws.amazon.com/about-aws/whats-new/2024/10/amazon-aurora-postgresql-limitless-database-generally-available), [AWS News Blog](https://aws.amazon.com/blogs/aws/amazon-aurora-postgresql-limitless-database-is-now-generally-available) | Abstract |
| Neon / Supabase | Databricks anunciou a compra da Neon em 14/05/2025 (Lakebase sobre Neon). Supabase: Series F de US$ 500 mi a US$ 10,5 bi (jun/2026). | [Databricks e Neon](https://www.databricks.com/blog/databricks-neon), [Supabase Series F](https://supabase.com/blog/supabase-series-f) | Abstract |
| ClickHouse | Apache 2.0; 26.11 (24/11/2026), LTS 26.8. Comprou a PeerDB (CDC de Postgres) em 30/07/2024. | [GitHub](https://github.com/ClickHouse/ClickHouse), [changelog](https://clickhouse.com/docs/whats-new/changelog), [PeerDB](https://www.businesswire.com/news/home/20240730221289/en/ClickHouse-Acquires-PeerDB-to-Boost-Real-time-Analytics-with-Postgres-CDC-Integration) | Lido (PeerDB: Abstract) |
| DuckDB | **2.0.0 LTS em 21/10/2026** (protocolo cliente-servidor "Quack", tipo VARIANT, triggers); 2.0.1 corrigiu perda de linhas com NULL ao ler arquivos da 1.x; 1.4 LTS sem suporte desde 17/11/2026; versões anteriores não leem arquivos da 2.0. DuckLake 1.0 (13/04/2026, MIT). | [DuckDB 2.0.0](https://duckdb.org/2026/10/21/announcing-duckdb-200), [2.0.1](https://duckdb.org/2026/11/20/announcing-duckdb-201), [DuckLake 1.0](https://duckdb.org/2026/04/13/ducklake-10) | Abstract |
| TimescaleDB | Empresa virou **Tiger Data** (17/06/2025). Duas edições: Apache 2 e Community sob TSL; compressão colunar (Hypercore), continuous aggregates, retenção e jobs **só na TSL**, que proíbe vender como serviço. Versão 2.32.3 (10/12/2026). | [Editions](https://www.tigerdata.com/docs/about/latest/timescaledb-editions), [releases](https://github.com/timescale/timescaledb/releases), [renomeação](https://www.tigerdata.com/newsroom/timescale-becomes-tiger-data-defining-a-new-standard-as-the-fastest-postgresql-platform-for-modern-applications) | Lido (renomeação: Abstract) |
| pgvector | **1.0.0 em 08/12/2026**: iterative scan ligado por padrão no HNSW, async I/O nos índices. | [CHANGELOG](https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md) | Lido |
| Postgres com cara de Mongo | **DocumentDB** (extensão Postgres + gateway, MIT, Linux Foundation desde ago/2025); 1.0 GA em 14/11/2026, PG 15 a 18, compatibilidade com Mongo incompleta. Azure DocumentDB (GA 18/11/2025) é construído sobre ele. Amazon DocumentDB 8.0 (11/11/2025) é **outro motor**, proprietário. FerretDB 2.7.0 (10/11/2025) roda sobre DocumentDB, sem release em 2026. | [InfoQ DocumentDB 1.0](https://infoq.com/news/2026/11/mongodb-compatible-documentdb), [The Register](https://www.theregister.com/2025/08/25/linux_foundation_says_yes_to/), [Azure DocumentDB](https://devblogs.microsoft.com/cosmosdb/azure-documentdb-is-now-generally-available/), [Amazon DocumentDB 8.0](https://aws.amazon.com/about-aws/whats-new/2025/11/documentdb-8-o/), [FerretDB](https://github.com/FerretDB/FerretDB/releases) | InfoQ e FerretDB: Lido; demais: Abstract |
| DDIA 2ª edição | Kleppmann e Riccomini, O'Reilly, publicada (o autor diz março de 2026; o catálogo, fevereiro). ~670 páginas, ISBN 9781098119065. Mudanças segundo resenhas: object storage como camada, separação de planos, quase sem MapReduce. Sumário não confirmado (O'Reilly devolveu 403). | [Post do autor](https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html), [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/designing-data-intensive-applications) | Post: Lido; conteúdo: Abstract |
| Database Internals | Alex Petrov, O'Reilly, 2019. Só a 1ª edição. | [O'Reilly](https://www.oreilly.com/library/view/database-internals/9781492040330/) | Abstract |

## Tabela de preços (base para "Do tamanho do seu problema")

Lida em 11/12/2026. Os números da AWS saíram da **Price List API oficial** (`https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/<Serviço>/current/<região>/index.json`, publicação de 10 e 11/12/2026), porque as páginas humanas montam a tabela com JavaScript. Mesma base da calculadora. Valores em US$, sob demanda, sem impostos.

| Serviço | us-east-1 | São Paulo (sa-east-1) | Fonte | Selo |
|---|---|---|---|---|
| DynamoDB sob demanda | US$ 0,625 por milhão de escritas (WRU), US$ 0,125 por milhão de leituras (RRU). Standard-IA: 0,78 e 0,155. | 0,9375 e 0,1875 | [API us-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonDynamoDB/current/us-east-1/index.json), [API sa-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonDynamoDB/current/sa-east-1/index.json) | Lido |
| DynamoDB provisionado | WCU US$ 0,00065/h, RCU US$ 0,00013/h | 0,000975 e 0,000195 | idem | Lido |
| DynamoDB armazenamento e extras | US$ 0,25/GB-mês (IA 0,10); PITR 0,20/GB-mês; backup 0,10; restauração 0,15/GB; Streams 0,20 por milhão; escrita replicada (global tables) 0,625 por milhão. Free tier: 25 GB, 25 WCU e 25 RCU **só em provisionado**. | armazenamento 0,375; PITR 0,30 | idem; [corte de preço de 14/11/2024](https://aws.amazon.com/about-aws/whats-new/2024/11/amazon-dynamo-db-reduces-prices-on-demand-throughput-global-tables/) (−50% sob demanda, até −67% global tables) | Lido |
| RDS PostgreSQL | db.m7g.large US$ 0,168/h (Multi-AZ 0,337); **db.r7g.large 0,239/h (Multi-AZ 0,478)**; gp3 0,115/GB-mês (Multi-AZ 0,23); backup excedente 0,095/GB-mês. **Extended Support (PG 10 a 13): US$ 0,10/vCPU-h nos anos 1 e 2, 0,20 no ano 3.** | r7g.large 0,380/h (Multi-AZ 0,760); gp3 0,219 | [API RDS us-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonRDS/current/us-east-1/index.json), [API sa-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonRDS/current/sa-east-1/index.json), [página RDS PG](https://aws.amazon.com/rds/postgresql/pricing/) | Lido |
| RDS gp3 (desempenho incluso) | 20 a 399 GiB: 3.000 IOPS e 125 MiB/s, sem provisionar mais. A partir de 400 GiB: 12.000 IOPS e 500 MiB/s (4 volumes), provisionável até 64.000 IOPS. | — | [RDS storage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html) | Lido |
| Aurora PostgreSQL | Standard: 0,10/GB-mês + **0,20 por milhão de I/O**. I/O-Optimized: 0,225/GB-mês, I/O zero; r7g.large 0,276/h (I/O-Opt 0,359). Serverless v2: **0,12/ACU-h** (I/O-Opt 0,16), mínimo 0 ACU desde 20/11/2024. Limitless 0,16/ACU-h. | armazenamento 0,19; I/O 0,28/milhão; Serverless v2 0,25/ACU-h | API RDS; [página Aurora](https://aws.amazon.com/rds/aurora/pricing/); [escala a zero](https://aws.amazon.com/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/) | Lido (a página se contradiz: 0 vs 0,5 ACU mínimo; e 0,156 vs 0,16) |
| Aurora DSQL | US$ 8 por milhão de DPU; 0,33/GB-mês; free tier mensal 100 mil DPU e 1 GB | 10 por milhão; 0,45/GB-mês | [API DSQL](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AuroraDSQL/current/us-east-1/index.json), [página](https://aws.amazon.com/rds/aurora/dsql/pricing/) | Lido |
| Amazon Keyspaces | Mesmas tarifas do DynamoDB (0,625 e 0,125 por milhão; 0,25/GB-mês); exclusão por TTL 0,275 por milhão | 0,9375 e 0,1875 | [API Keyspaces](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonMCS/current/us-east-1/index.json) | Lido |
| MongoDB Atlas (AWS us-east-1) | Free M0: 512 MB, 100 ops/s. Flex: US$ 8 a 30/mês, até 5 GB. M10 0,08/h (~US$ 57/mês, 2 GB RAM); **M30 0,58/h** (8 GB, 2 vCPU; tabela de 18/12/2026, já com o reajuste de jan. a fev. de 2027; antes 0,54/h); M40 1,13/h (reajustado; antes 1,04/h). Atlas Infinite (preview): armazenamento 0,30/GB-mês. | — | [mongodb.com/pricing](https://www.mongodb.com/pricing.md) (atualizada em 18/12/2026, já com o reajuste de jan. a fev. de 2027) | Lido (atenção: o M30 a 0,51/h de alguns trechos é Azure) |
| Spanner (Iowa, regional) | Por nó-hora com 3 réplicas: Standard **0,90**, Enterprise 1,23, Enterprise Plus 1,71. 100 PU = 1/10 de nó (Standard 0,09/h). SSD ~0,30/GiB-mês. Multi-região só no Enterprise Plus. | não lido (seletor dinâmico) | [Spanner pricing](https://cloud.google.com/spanner/pricing?hl=en) | Lido (só Iowa) |
| CockroachDB Cloud | Página mostra Standard (0,092/vCPU-h na tabela, "from 0,057" no texto: conflito) e Mission Critical (0,162/vCPU-h). A documentação ainda fala em Basic, Standard e Advanced. Nova precificação desde 15/09/2026 só por busca. | — | [pricing](https://www.cockroachlabs.com/pricing/), [docs de custos](https://docs.cockroachlabs.com/docs/cockroachcloud/costs.md) | Lido, mas inconsistente |
| PlanetScale | Postgres nó único PS-5 US$ 5/mês; Postgres HA (3 nós) US$ 15; Metal M-10 US$ 50; Vitess HA PS-10 US$ 39. Sem plano grátis. | — | [planetscale.com/pricing](https://planetscale.com/pricing) | Lido |
| Neon | Free: 100 CU-h por projeto, 1 GB por projeto, desliga após 5 min. Launch: **0,106/CU-h**, 0,35/GB-mês, sem mínimo. Scale: 0,222/CU-h. | — | [neon.com/pricing](https://neon.com/pricing) | Lido |
| Supabase | Free: 500 MB, pausa após 1 semana parado. Pro: US$ 25/mês com US$ 10 de crédito de computação (Micro), 8 GB, excedente 0,125/GB. Computação Small 15, Medium 60, Large 110/mês. | — | [supabase.com/pricing](https://supabase.com/pricing) | Lido |
| ClickHouse Cloud | Unidade = 8 GiB e 2 vCPU: Basic 0,218/h, Scale 0,298/h, Enterprise 0,390/h; armazenamento US$ 25,30/TB-mês | — | [clickhouse.com/pricing](https://clickhouse.com/pricing) | Lido |
| MotherDuck | Lite a partir de US$ 0; Business US$ 250/mês + uso; Pulse 0,60/CU-h; armazenamento 0,04/GB-mês | — | [MotherDuck pricing](https://motherduck.com/product/pricing/) | Lido |
| Azure Cosmos DB (comparação) | Provisionado US$ 0,008/h por 100 RU/s; serverless 0,25 por milhão de RU; 0,25/GB-mês | — | [Azure Retail Prices API](https://prices.azure.com/api/retail/prices) | Lido |

**Conta de referência (us-east-1, 730 h/mês):** 100 escritas/s de 1 KB e 1.000 leituras/s de 4 KB, 50 GB.

- DynamoDB sob demanda: escritas 262,8 mi × 0,625 = US$ 164,25; leituras fortes 2.628 mi × 0,125 = US$ 328,50 (eventuais US$ 164,25); armazenamento US$ 6,25 (com franquia). **Total ~US$ 499 (forte) ou ~US$ 335 (eventual).**
- DynamoDB provisionado a 100% de ocupação: 100 WCU = US$ 47,45; 1.000 RCU = US$ 94,90. **~US$ 149 (forte).** Com autoscaling mirando 70%: ~US$ 210.
- Cada GSI que recebe todas as escritas: +US$ 164,25 (sob demanda) ou +US$ 47,45 (provisionado). PITR: +US$ 10.
- RDS PostgreSQL db.r7g.large Multi-AZ + 100 GB gp3: US$ 348,94 + 23,00 = **~US$ 372** (Single-AZ ~US$ 186), e esse valor **não cresce com o número de requisições**.
- Ponto de virada sob demanda × provisionado no DynamoDB: 1 WCU-hora custa US$ 0,00065; 3.600 escritas sob demanda custam US$ 0,00225, ou seja, **3,46×**. O sob demanda só sai mais barato com ocupação média abaixo de ~29% (tráfego em picos).
- Mesmo cenário em São Paulo: DynamoDB sob demanda forte ~US$ 749; provisionado ~US$ 223; RDS r7g.large Multi-AZ ~US$ 599.

Conferi a aritmética. **Análise própria:** a comparação se inverte com 10× a carga (o DynamoDB escala linear com requisição; o RDS escala em degraus de instância), e esse é o gancho do artigo 8 e do 15.

---

## 1. O que um banco promete de verdade (S)

**Pergunta central:** quando o banco responde "commit ok", o que exatamente sobrevive a uma queda de energia, a uma troca de primário e a um bug?

**Armadilhas prováveis:**
- Tratar "durável" como binário. Há janelas: commit assíncrono do Postgres, `innodb_flush_log_at_trx_commit` ≠ 1, fsync a cada ~2 min no NATS, `w:1` antigo do MongoDB.
- Achar que réplica é backup ("replication and redundancy are not recoverability", SRE Book).
- Confiar no padrão de fábrica sem ler: o padrão é a garantia que a maioria tem (Jepsen MongoDB 4.2.6: ~80% dos usuários hospedados no write concern padrão).
- Repetir o mito CP/AP.
- Repetir o que o artigo "Consistência por operação" já explica (ver sobreposição).

**Número para "Do tamanho do seu problema":** a janela de perda em transações. Commit assíncrono do Postgres perde até 3 × `wal_writer_delay` (padrão 200 ms, logo ~600 ms); a 500 escritas/s são ~300 transações confirmadas que podem sumir. MySQL com flush 0 ou 2: até 1 s ("not 100% guaranteed"). Comparar com o ganho de latência (análise própria; medir com `pg_test_fsync`).

**Sobreposição (linkar, não repetir):**
- `consistencia-por-operacao` (série 1, System Design): já cobre Jepsen PG 12.3, Jepsen MongoDB 4.2.6, write concern majority atual, consistência de leitura do DynamoDB, réplica eventualmente consistente, `remote_apply`, `replay_lag`. Este artigo foca **durabilidade** (WAL, fsync, flush, checksums) e o contrato de cada modelo; consistência entre réplicas fica com um link.
- `redis-quando-cai` (série 14): RDB, AOF e fsync no Redis; usar como contraste ("Redis com `everysec` perde até 1 s").

| Tema | Fonte (link, autor, data) | O que diz | Selo |
|---|---|---|---|
| WAL e confiabilidade | [Reliability and the WAL](https://www.postgresql.org/docs/18/wal-reliability.html), PGDG, PG 18 | Cache de escrita sem bateria perde dados; páginas de 8 KB podem ser gravadas pela metade (por isso `full_page_writes`); CRC-32C por registro de WAL; ferramentas `pg_test_fsync` e `diskchecker.pl`. "there is little it can do to make sure the data has arrived at a truly non-volatile storage area". | Lido |
| Commit assíncrono | [Asynchronous Commit](https://www.postgresql.org/docs/18/wal-async-commit.html), PG 18 | Perda de até 3× `wal_writer_delay`; "data loss, not data corruption"; ajustável por transação; não usar quando o cliente age fora do banco confiando no commit. `fsync=off` é outra coisa e corrompe. | Lido |
| Checksums por padrão | [Notas do PG 18.0](https://www.postgresql.org/docs/release/18.0/), 25/09/2025 | `initdb` liga checksums de dados por padrão. | Lido |
| MySQL | [`innodb_flush_log_at_trx_commit`](https://dev.mysql.com/doc/refman/8.4/en/innodb-parameters.html), MySQL 8.4 | Padrão 1, "required for full ACID compliance"; 0 ou 2 perdem "up to one second", e o flush por segundo "is not 100% guaranteed". | Lido |
| fsyncgate | [Wiki "Fsync Errors"](https://wiki.postgresql.org/wiki/Fsync_Errors) (2023) e [LWN, "PostgreSQL's fsync() surprise"](https://lwn.net/Articles/752063/), Jonathan Corbet, 18/04/2018 | No Linux antigo, um fsync repetido após erro "dava certo" mentindo; o PG passou a dar PANIC (PG 12, com backport para 9.4 a 11). | Lido |
| PANIC hoje | [`data_sync_retry`](https://www.postgresql.org/docs/18/runtime-config-error-handling.html), PG 18 | Padrão `off`: falha de escrita derruba o servidor. | Lido |
| Aplicações e fsync | [Rebello et al., "Can Applications Recover from fsync Failures?"](https://www.usenix.org/conference/atc20/presentation/rebello), USENIX ATC 2020 | ext4, XFS e Btrfs marcam páginas como limpas após falha; PostgreSQL, LMDB, LevelDB, SQLite e Redis: "none are sufficient". | Abstract |
| Sistemas de arquivos | [Pillai et al., "All File Systems Are Not Created Equal"](https://www.usenix.org/conference/osdi14/technical-sessions/presentation/pillai), OSDI 2014 | 60 vulnerabilidades de consistência após queda em 11 aplicações. | Abstract |
| Redundância ≠ tolerância | [Ganesan et al., "Redundancy Does Not Imply Fault Tolerance"](https://www.usenix.org/conference/fast17/technical-sessions/presentation/ganesan), FAST 2017 | Em 8 sistemas distribuídos, uma falha de sistema de arquivos pode causar perda ou corrupção; a redundância não é usada para recuperar. | Abstract |
| Promessa que falha (atual) | [Jepsen NATS JetStream 2.12.1](https://jepsen.io/analyses), 08/12/2025 | Por padrão grava em disco a cada ~2 min, mas confirma na hora: queda de energia apaga escritas confirmadas. O fornecedor documentou e manteve o padrão. | Lido |
| Promessa que falha (atual) | [Jepsen MariaDB Galera 12.1.2](https://jepsen.io/analyses), 16/03/2026 | Perde transações confirmadas, sobretudo com `innodb_flush_log_at_trx_commit=0` (configuração documentada) em quedas coordenadas; permite Lost Update mesmo saudável. | Lido |
| Promessa que falha (atual) | [Jepsen ParticleDB 1.1.4](https://jepsen.io/analyses), 31/10/2026 | "Full ACID" prematuro: 96 problemas, perda de escrita confirmada no modo padrão. | Lido (primeiros 100 mil caracteres) |
| MongoDB hoje | [Write Concern](https://www.mongodb.com/docs/manual/reference/write-concern/), [Read Concern](https://www.mongodb.com/docs/manual/reference/read-concern/), [Defaults](https://www.mongodb.com/docs/manual/reference/mongodb-defaults/) | Padrão implícito `w:"majority"` (exceto com árbitros); `j:true` sozinho não impede rollback; read padrão `local`, que pode ser revertido. Mudança na 5.0 confirmada só por página de compatibilidade vista em busca. | Lido (5.0: Abstract) |
| CP/AP | [Please stop calling databases CP or AP](https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html), Kleppmann, 2015 | No CAP, consistência = linearizabilidade; a maioria dos sistemas não é CP nem AP. | Lido |
| Restaurar é o que importa | [SRE Book, "Data Integrity"](https://sre.google/sre-book/data-integrity/), Google | "No one really wants to make backups; what people really want are restores." "replication and redundancy are not recoverability". | Lido |
| Livro-base | DDIA 2ª ed. (ver tabela de estado) | Capítulos de armazenamento, replicação e transações. | Abstract |

---

## 2. SQL ou NoSQL: a pergunta errada (S+)

**Pergunta central:** se quase todo NoSQL ganhou SQL e o SQL ganhou JSON, o que de fato distingue os bancos na hora de decidir?

**Armadilhas prováveis:**
- Usar "NoSQL" como categoria única (documento, chave-valor, wide-column e grafo têm contratos diferentes).
- "MongoDB é flexível, Postgres é rígido": JSONB e validação de esquema no MongoDB embaralham isso.
- "NoSQL escala, SQL não": Figma, Notion, GitHub e Shopify escalaram relacional; DynamoDB escala, mas cobra em modelagem.
- Usar ranking de popularidade como prova de qualidade (DB-Engines mede popularidade, não uso).
- Citar Stonebraker e Pavlo como neutros: têm posição declarada.

**Número para "Do tamanho do seu problema":** contar padrões de acesso e consultas ad hoc. Exemplo de método (análise própria): se a aplicação tem 5 padrões de acesso estáveis por chave, DynamoDB/Cassandra são viáveis; se tem 30 telas com filtros que o produto muda todo mês, o custo de reindexar e desnormalizar cresce com cada mudança. Somar ao custo de operação usando a tabela de preços (conta de referência acima).

**Sobreposição:** `consistencia-por-operacao` ("A pergunta errada": consistência por operação, não por banco; usar a mesma moldura); `primeiro-desenho-de-ponta-a-ponta` ("Depois os dados, pelos padrões de acesso"); `a-bazuca-e-o-carro-basico` (série 15: Pinterest com cinco bancos e três engenheiros; não recontar, linkar).

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Tese central | [Stonebraker e Pavlo, "What Goes Around Comes Around… And Around…"](https://db.cs.cmu.edu/papers/2024/whatgoesaround-sigmodrec2024.pdf), SIGMOD Record 53(2), jun. 2024 | O relacional segue dominante e o SQL absorveu as ideias dos rivais. Quase todo NoSQL ganhou SQL (PartiQL no DynamoDB, CQL no Cassandra, SQL no Atlas em 2021). "NoSQL" passou de "não use SQL" a "Not only SQL". Bancos de documentos estão "on a collision course with RDBMSs". Custos de desnormalizar: duplicação quando o join não é 1:N, pré-join nem sempre mais rápido, perda de independência de dados. SQL ganhou JSON em 2016. "Never underestimate the value of good marketing for bad products." | Lido |
| Original | Stonebraker e Hellerstein, "What Goes Around Comes Around", 2005 ([cópia UW](https://courses.cs.washington.edu/courses/cse444/25wi/papers/goes-around.pdf)) | 35 anos de modelos de dados em 9 eras; o relacional extensível venceu. | Abstract |
| Dynamo | [DeCandia et al., SOSP 2007](https://www.cs.princeton.edu/courses/archive/fall15/cos518/papers/dynamo.pdf) | "Always-on", sacrifica consistência em falhas, conflito resolvido pela aplicação, quóruns. | Abstract |
| DynamoDB | [Elhemali et al., USENIX ATC 2022](https://www.usenix.org/conference/atc22/presentation/elhemali) | Desempenho previsível em qualquer escala; Prime Day 2021 com pico de 89,2 mi req/s. **Não é o Dynamo de 2007.** | Abstract |
| Bigtable | [Chang et al., OSDI 2006](https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/) | "Sparse, distributed, persistent multi-dimensional sorted map". | Abstract |
| Isolamento padrão | [Bailis, "When is 'ACID' ACID? Rarely."](http://www.bailis.org/blog/when-is-acid-acid-rarely/), 22/01/2013 | Só 3 de 18 bancos usam serializable por padrão; o "serializable" do Oracle 11g é snapshot isolation. "ACID" também não é uma coisa só. | Lido |
| Popularidade 2025 | [Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/technology/) | Uso: PostgreSQL 55,6% (profissionais 58,2%), MySQL 40,5%, SQLite 37,5%, SQL Server 30,1%, Redis 28%, MongoDB 24%, DynamoDB 9,8%. 26.083 respostas. | Lido |
| Método do DB-Engines | [Ranking definition](https://db-engines.com/en/ranking_definition) | "does not measure the number of installations... or their use". | Abstract (certificado falhou) |
| Caso | Discord 2017 e 2023, Guardian 2018 (seção de casos) | Trocas motivadas por dor medida, não por rótulo. | ver casos |

---

## 3. Por dentro: B-tree, LSM e o preço de cada escrita (S+)

**Pergunta central:** quantas vezes o seu dado é escrito, lido e guardado para cada operação lógica, e como isso decide o banco certo para a carga?

**Armadilhas prováveis:**
- "LSM é para escrita, B-tree é para leitura" sem números nem compactação.
- Esquecer o MVCC do Postgres (nova versão de linha a cada UPDATE) e o HOT.
- Ignorar o efeito de chave aleatória (UUIDv4) na B-tree; `uuidv7()` nativo no PG 18 muda a recomendação.
- Tratar RUM como teorema (é conjectura).
- Usar benchmark de fornecedor como lei.

**Número para "Do tamanho do seu problema":** amplificação de escrita de um UPDATE. Tabela com 12 índices (o caso Uber) e update em coluna indexada: 1 tupla nova + 12 entradas de índice + WAL. Com HOT (nenhuma coluna indexada muda e há espaço na página): 1 tupla, índices intocados. Medir em `pg_stat_all_tables` (`n_tup_hot_upd / n_tup_upd`). Caso Adyen: fillfactor 85% levou HOT de 63,9% para 92,2% e o WAL de 3,15 para 2,80 TB/dia.

**Sobreposição:** nenhuma direta no blog. `redis-um-thread-so` só como contraste de modelo de execução.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| LSM original | [O'Neil et al., "The Log-Structured Merge-Tree"](https://dsf.berkeley.edu/cs286/papers/lsm-acta1996.pdf), Acta Informatica, 1996 | Adia e agrupa mudanças de índice, descendo da memória para disco como um merge sort. | Abstract |
| RUM | [Athanassoulis et al., "The RUM Conjecture"](https://stratos.seas.harvard.edu/publications/designing-access-methods-rum-conjecture), EDBT 2016 | Leitura, atualização e memória: otimizar duas piora a terceira. | Abstract |
| RocksDB × InnoDB | [Dong et al., "Optimizing Space Amplification in RocksDB"](https://cidrdb.org/cidr2017/papers/p82-dong-cidr17.pdf), CIDR 2017 | RocksDB usa "less than half the storage that InnoDB uses"; escreve 10% a 15% do que o InnoDB escreve no LinkBench; lê 10% a 20% a mais. B-tree com páginas 1/2 a 2/3 cheias: amplificação de espaço > 1,5; LSM nivelado: ~1,11. Autores do Facebook (análise própria: medido na carga deles). | Lido |
| Compactação nivelada | [RocksDB wiki, Leveled Compaction](https://github.com/facebook/rocksdb/wiki/Leveled-Compaction) | L0 com sobreposição; `level_compaction_dynamic_level_bytes` padrão desde 8.4 mantém "90% of data … in the last level". | Lido |
| B+tree e UUID | [Ben Dicken, "B-trees and database indexes"](https://planetscale.com/blog/btrees-and-database-indexes), PlanetScale, 09/09/2024 | InnoDB organiza a tabela pela PK; secundários apontam para a PK; UUIDv4 espalha inserts. Visualização interativa (referência de qualidade, não copiar). | Lido |
| HOT | [Heap-Only Tuples](https://www.postgresql.org/docs/18/storage-hot.html), PG 18 | Só sem mudança em coluna indexada e com espaço na página; `fillfactor` ajuda. | Lido |
| HOT em produção | [Adyen, "PostgreSQL HOT updates"](https://www.adyen.com/knowledge-hub/postgresql-hot-updates), 10/05/2022 | Fillfactor 85%: HOT 63,9% → 92,2%; dead rows ~70 mi → ~40 mi; tabela 30 → 24 GB; WAL 3,15 → 2,80 TB/dia. Comparação de dois meses, não experimento controlado. | Lido |
| Crítica ao Postgres | Uber 2016 (seção de casos) | Amplificação de escrita "into all 12 indexes". | Lido |
| Resposta | [Markus Winand, "On Uber's Choice of Databases"](https://use-the-index-luke.com/blog/2016-07-29/on-ubers-choice-of-databases), 29/07/2016 | HOT não ajuda quando o update muda coluna indexada; o InnoDB paga a "clustered index penalty" nas buscas por índice secundário. | Lido |
| Livro | Alex Petrov, *Database Internals*, O'Reilly, 2019 | B-trees, LSM, WAL, buffer pool. | Abstract |
| PG 18 | [Notas 18.0](https://www.postgresql.org/docs/release/18.0/) | `uuidv7()` ordenável no tempo; I/O assíncrono. | Lido |

---

## 4. Índices de verdade e o plano de execução (S+)

**Pergunta central:** como ler um plano e decidir o índice que resolve, sabendo que todo índice cobra na escrita?

**Armadilhas prováveis:**
- Um índice por coluna em vez de composto na ordem certa (igualdade antes de faixa).
- Índice parcial que o planner não usa por causa de parâmetro em prepared statement.
- `EXPLAIN ANALYZE` em DML fora de transação (ele executa de verdade).
- Tirar conclusão de tabela pequena.
- Índice novo em coluna muito atualizada que mata o HOT (o "índice que piora tudo").
- `INCLUDE` com colunas largas.

**Número para "Do tamanho do seu problema":** custo de um índice a mais. Cada índice soma uma escrita por INSERT e por UPDATE não-HOT; com 1.000 escritas/s, 5 índices = 5.000 escritas de índice/s mais WAL (análise própria; medir com `pg_stat_statements` e WAL gerado). Do lado da leitura: o caso depesz, 3 min de timeout lendo ~232 GB contra 0,03 ms com o índice parcial composto.

**Sobreposição:** nenhuma direta. `estimativa-de-guardanapo` para as contas de I/O.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Composto e skip scan | [Multicolumn Indexes](https://www.postgresql.org/docs/18/indexes-multicolumn.html), PG 18 | Igualdade nas colunas da esquerda mais a primeira desigualdade delimitam a varredura; skip scan (PG 18) só compensa com poucos valores distintos na primeira coluna; "more than three columns are unlikely to be helpful". | Lido |
| Parcial | [Partial Indexes](https://www.postgresql.org/docs/18/indexes-partial.html), PG 18 | Só usado se o WHERE implicar o predicado; não funciona com parâmetro de prepared statement; muitos parciais por categoria: "This is a bad idea!"; unicidade parcial `UNIQUE … WHERE`. | Lido |
| Cobertura | [Index-Only Scans and Covering Indexes](https://www.postgresql.org/docs/18/indexes-index-only-scans.html), PG 18 | Depende do visibility map; "be conservative about adding non-key payload columns". | Lido |
| EXPLAIN | [Using EXPLAIN](https://www.postgresql.org/docs/18/using-explain.html), PG 18 | Custo é unidade arbitrária; comparar linhas estimadas e reais primeiro; `ANALYZE` executa (usar `BEGIN … ROLLBACK`); BUFFERS por padrão no PG 18; não extrapolar de tabela pequena. | Lido |
| Plano errado em produção | [depesz, "Case study: optimization of weirdly picked bad plan"](https://www.depesz.com/?p=4277), 28/10/2024 | Na réplica, o planner varreu um índice por data de trás para frente e leu quase toda a tabela de ~232 GB (timeout de 3 min). Contorno: CTE `MATERIALIZED` (~5 ms). Correção: índice parcial composto (~0,03 ms). | Lido |
| Estatística em JSONB | Heap 2016 (artigo 6) | Seletividade fixa sem estatística por chave: estimou 1 linha, havia ~125 mil. | Lido |
| Didática | [Markus Winand, *Use The Index, Luke*](https://use-the-index-luke.com/) | Chaves concatenadas, "slow indexes", parcial, index-only. Neutro entre fabricantes. | Lido (índice do site) |
| O índice que piora | Doc do HOT + Adyen (artigo 3) | Índice em coluna muito atualizada tira esses updates do HOT. Não achei postmortem de empresa medindo exatamente isso. | Lido (regra) |
| MongoDB | Manual (índices, `explain`) | Não pesquisado nesta rodada. | Não lido |

---

## 5. Isolamento e anomalias: o que a transação não protege (S+)

**Pergunta central:** que anomalias o nível padrão do seu banco deixa passar, e qual a forma mais barata de fechar cada uma?

**Armadilhas prováveis:**
- Achar que "repeatable read" quer dizer a mesma coisa no Postgres e no MySQL. No Postgres é snapshot isolation (impede lost update, não write skew); no MySQL é mais fraco (não impede lost update: Jepsen 2023 achou 198 em 9.048 transações).
- Subir para SERIALIZABLE sem tratar o retry (SQLSTATE 40001).
- Achar que o problema está no banco quando está na delimitação da transação (ACIDRain: 17 de 22 ataques).
- Confiar no serviço gerenciado igual ao motor: Jepsen RDS PG 17.4 Multi-AZ cluster (Long Fork) e RDS MySQL serializable com `slave_preserve_commit_order=OFF`.
- Não usar restrição (UNIQUE, EXCLUDE) quando ela resolve sem mexer no nível.

**Número para "Do tamanho do seu problema":** taxa de retry sob disputa. Medir quantas transações abortam com 40001 por segundo e o custo de refazer (análise própria: em baixa disputa, SERIALIZABLE sai quase de graça, Ports e Grittner medem "only slightly below" o SI; em contador quente, o retry pode dominar). Comparar com `SELECT … FOR UPDATE` (bloqueia em vez de abortar) e com restrição.

**Sobreposição:**
- `consistencia-por-operacao`: já conta o bug do SERIALIZABLE no PG 12.3 e o uso de restrição de exclusão na reserva. Citar em uma frase e linkar.
- `redis-atomico-nao-e-transacional` ("Redis e um banco ACID, lado a lado"): linkar para a diferença atomicidade × isolamento.
- `redis-idempotencia-e-dinheiro` ("a chave no mesmo commit do débito") e `idempotencia-e-deduplicacao`: o índice único como defesa.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Crítica ao ANSI | [Berenson et al., "A Critique of ANSI SQL Isolation Levels"](https://arxiv.org/abs/cs/0701157), SIGMOD 1995 | Os fenômenos do ANSI-92 não caracterizam os níveis reais; define Snapshot Isolation. | Abstract |
| Teoria formal | Adya, tese MIT, 1999 ([DSpace](https://dspace.mit.edu/handle/1721.1/149899)) | G0, G1, G2: base do Jepsen e do Hermitage. | Abstract |
| SSI | [Cahill, Röhm e Fekete, SIGMOD 2008](https://courses.cs.washington.edu/courses/csep544/09sp/resources/fekete-sigmod2008.pdf) | Detecta e aborta estruturas que geram write skew; leitor não bloqueia escritor. | Abstract |
| SSI no Postgres | [Ports e Grittner, PVLDB 2012](https://arxiv.org/abs/1208.4179) | Primeira implementação de SSI em produção; desempenho "only slightly below" o SI. | Abstract |
| Doc PG | [Transaction Isolation](https://www.postgresql.org/docs/18/transaction-iso.html), PG 18 | Read Committed padrão; Repeatable Read falha com "could not serialize access"; Serializable com SIReadLocks e retry em 40001; preferir índice a seq scan (lock de predicado na tabela inteira); evitar "idle in transaction". | Lido |
| Locks explícitos | [Explicit Locking](https://www.postgresql.org/docs/18/explicit-locking.html), PG 18 | FOR UPDATE, NO KEY UPDATE, SHARE, KEY SHARE; advisory locks; ordem consistente contra deadlock. | Lido |
| Doc MySQL | [InnoDB Transaction Isolation Levels](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html), MySQL 8.4 | REPEATABLE READ padrão, leitura consistente pelo primeiro read; leituras com lock e UPDATE leem o dado atual, com gap/next-key locks; READ COMMITTED desliga gap lock. | Lido |
| Teste prático | [Hermitage](https://github.com/ept/hermitage), Kleppmann | PG "repeatable read" = SI (impede P4, não G2-item). MySQL "repeatable read" = monotonic atomic view (não impede P4 nem G2). | Lido |
| Jepsen MySQL | [MySQL 8.0.34](https://jepsen.io/analyses), Alvaro e Kingsbury, 19/12/2023 | RR permite lost update e write skew saudável (198 lost updates em 9.048 transações); "cannot safely read a value and then write it"; Serializable sem violações; RDS Serializable "routinely violate[s]". | Lido |
| Jepsen Postgres | [PostgreSQL 12.3](https://jepsen.io/analyses/postgresql-12.3), 12/06/2020 | G2-item em Serializable, nó único saudável; bug de 9.5 a 13, corrigido em 13/08/2020. | Lido |
| Jepsen RDS | [Amazon RDS for PostgreSQL 17.4](https://jepsen.io/analyses), 29/04/2025 | Multi-AZ cluster saudável permite Long Fork, violando o SI do "Repeatable Read", em 13.15 a 17.4; Postgres comum não. Causa: primário ordena visibilidade por lock em memória, réplicas pela ordem do WAL. | Lido |
| Ataques reais | [Warszawski e Bailis, "ACIDRain"](https://static.aminer.org/pdf/20170130/pdfs/sigmod/aw7mzkroxdfsqbiab0mhpkt4zoepg3cd.pdf), SIGMOD 2017 | 12 plataformas de e-commerce, >2 mi de sites, 22 ataques (estoque, vale-presente usado várias vezes); 5 do nível de isolamento, **17 de transação mal delimitada** pela aplicação ou ORM. Cita Flexcoin (2014). | Lido |
| HAT | [Bailis et al., VLDB 2014](https://arxiv.org/abs/1302.0309) | Quais garantias sobrevivem a partição. | Abstract |
| Idempotência com banco | [Brandur, "Implementing Stripe-like Idempotency Keys in Postgres"](https://brandur.org/idempotency-keys), 2017 | Fases atômicas, índice único. Já usado na série 14. | Abstract (série 14) |

---

## 6. Postgres com JSONB ou MongoDB, parte 1: o documento (S+)

**Pergunta central:** para guardar e consultar documentos, o que cada um faz bem, e onde o JSONB e o documento do MongoDB doem?

**Armadilhas prováveis:**
- Achar que o Postgres não indexa dentro do JSON (GIN `jsonb_ops` e `jsonb_path_ops`, índice de expressão).
- Pôr tudo no JSONB: sem estatística por chave, o planner erra (Heap: 584 s contra ~300 ms).
- Atualizar uma chave de um JSONB grande: TOAST acima de ~2 kB reescreve o valor inteiro e manda tudo para o WAL; o UPDATE trava a linha inteira.
- Achar que MongoDB é "sem esquema": tem `$jsonSchema`, e o esquema existe de qualquer jeito, no código.
- Ignorar o limite de 16 MiB e arrays sem limite.
- Benchmark pago (OnGres 2019, pago pela EDB) como prova.

**Número para "Do tamanho do seu problema":** custo de atualizar um campo. Documento de 20 kB TOASTado: cada mudança de uma chave grava ~20 kB de valor novo + WAL; a 200 updates/s são ~4 MB/s de escrita, ~340 GB/dia de WAL antes da compressão (análise própria, a medir; não achei benchmark com números). No MongoDB, update in-place de campo é a mesma ordem de grandeza? **Não confirmado** (WiredTiger também reescreve o documento: verificar na doc antes de afirmar).

**Sobreposição:** série 15, "Postgres para quase tudo" (ainda sem texto: combinar escopo para não repetir JSONB); `outbox-e-cdc` (JSONB como payload da outbox, Change Streams do MongoDB).

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| json × jsonb | [JSON Types](https://www.postgresql.org/docs/current/datatype-json.html), docs PG 19 | jsonb binário decomposto, processamento "significantly faster"; descarta espaço e ordem; "most applications should prefer jsonb". Contenção `@>` e existência `?` (só nível de cima). | Lido |
| GIN | mesma página | `jsonb_ops` (padrão: `? ?| ?& @> @? @@`) × `jsonb_path_ops` (só `@> @? @@`, "usually much smaller", não indexa `{"a":{}}`); índice de expressão menor e mais rápido. | Lido |
| Lock e tamanho | mesma página | "any update acquires a row-level lock on the whole row"; documento como "atomic datum" de tamanho manejável. | Lido |
| TOAST | [TOAST](https://www.postgresql.org/docs/current/storage-toast.html), PG 19 | Acima de ~2 kB comprime ou move; 1 GB por valor; UPDATE que não muda o valor TOAST não paga TOAST. | Lido |
| Reescrita do valor | [pganalyze, "JSONB and TOAST"](https://pganalyze.com/blog/5mins-postgres-jsonb-toast); [Tom Lane, pgsql-general 2017](https://www.postgresql.org/message-id/CAHyXU0zrGaMGRFSukDEDTuemerV4r1xkkN5EFoF3mt_vuMWZDg@mail.gmail.com) | Mudar uma chave de JSONB TOASTado duplica o valor e o WAL; jsonb grande com campos atualizados um a um "is never going to be great". | Abstract |
| Estatísticas | [Heap, "When To Avoid JSONB In A PostgreSQL Schema"](https://www.heap.io/blog/when-to-avoid-jsonb-in-a-postgresql-schema), Dan Robinson, 01/09/2016 | Seletividade fixa (0,1%); estimou 1 linha, havia ~125 mil; 584 s × ~300 ms; 164 MB × 79 MB; tirar 45 campos do JSONB economizou ~30% de disco. PG 9.x: a falta de estatística por chave continua. | Lido |
| SQL/JSON | [Notas do PG 17](https://www.postgresql.org/docs/17/release-17.html), 26/09/2024 | `JSON_TABLE()`, `JSON_EXISTS`, `JSON_QUERY`, `JSON_VALUE`. | Lido |
| Limites MongoDB | [MongoDB Limits](https://www.mongodb.com/docs/manual/reference/limits/), manual 9.0 | BSON até 16 MiB, 100 níveis; índice único entre shards só com a shard key como prefixo. | Lido |
| Modelagem | [Data Modeling](https://www.mongodb.com/docs/manual/data-modeling/) | "data that's accessed together should be stored together". Subpáginas sobre arrays sem limite não lidas. | Lido (parcial) |
| Validação | [Schema Validation](https://www.mongodb.com/docs/manual/core/schema-validation/) | Rejeita inválido por padrão; pode só avisar. `validationLevel`/`validationAction` não lidos. | Lido (visão geral) |
| Benchmark com viés | [OnGres 2019 via EDB](https://enterprisedb.com/blog/comparison-mongodb-vs-postgresql) | Postgres 4 a 15× mais rápido em transações; pago pela EDB; MongoDB chamou de "null and void". Usar como exemplo de benchmark com viés, não como prova. | Abstract |
| Mongo sobre Postgres | DocumentDB 1.0, FerretDB, Azure DocumentDB (tabela de estado) | O "modelo de documento" virou interface que roda sobre Postgres. Compatibilidade incompleta. | Lido/Abstract |
| Caso | Guardian 2018 (seção de casos) | Migrou do MongoDB para Postgres JSONB "with minimal changes to our data model". | Abstract |

---

## 7. Postgres com JSONB ou MongoDB, parte 2: escala, operação e custo (Staff)

**Pergunta central:** quando os dados não cabem numa máquina, ou o time não quer operar, qual caminho custa menos em dinheiro, gente e risco?

**Armadilhas prováveis:**
- Comparar MongoDB sharded nativo com "Postgres não shardeia": existem Citus, Aurora Limitless, sharding na aplicação (Notion, Figma) e PlanetScale Neki (preview).
- Esquecer que transação multidocumento no MongoDB tem limite de vida (padrão abaixo de 1 min) e custo; e que resharding dobra o espaço e tem mínimo de 5 min.
- Tratar SSPL como "não pode usar": uso interno não é afetado; a restrição é oferecer como serviço.
- Ler o Jepsen MongoDB 4.2.6 como estado atual (padrões mudaram na 5.0).
- Ignorar a fatura de suporte e de operação (motivo real do Guardian).

**Número para "Do tamanho do seu problema":** fatura mensal comparável, us-east-1: Atlas M30 (8 GB, 2 vCPU, réplica de 3 nós incluída) ~US$ 394/mês (0,54 × 730) × RDS PostgreSQL db.r7g.large Multi-AZ (16 GiB) + 100 GB gp3 ~US$ 372/mês × Aurora r7g.large Standard ~US$ 201 de instância + I/O. Na faixa pequena: Atlas Flex US$ 8 a 30, Supabase Pro US$ 25, Neon Launch por CU-hora, PlanetScale Postgres US$ 5 (sem HA) ou US$ 15 (HA). Conferir que as configurações são equivalentes (RAM, réplicas, backup) antes de publicar.

**Sobreposição:** artigo 10 e 11 desta série (sharding: não repetir, linkar); `redis-valkey-ou-outro-em-2026` (série 14: o padrão de análise de licença, "a licença quase nunca decide"; reutilizar a moldura para SSPL).

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Transações | [Production Considerations](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/) | Replica set FCV 4.0, sharded 4.2; duração padrão abaixo de 1 min (`transactionLifetimeLimitSeconds`); entradas de oplog até 16 MB cada. | Lido |
| Padrões | [MongoDB Defaults](https://www.mongodb.com/docs/manual/reference/mongodb-defaults/), [compatibilidade 5.0](https://www.mongodb.com/docs/v6.0/release-notes/5.0-compatibility/) | `w:"majority"` padrão (exceto com árbitros), read `local`. | Lido (5.0: Abstract) |
| Resharding | [Reshard a Collection](https://www.mongodb.com/docs/manual/core/sharding-reshard-a-collection/) | Desde a 5.0; bloqueio de escrita até 2 s; mínimo 5 min; espaço por shard ((dados + índices) × 2) / nº de shards; I/O < 50% e CPU < 80%. | Lido |
| moveCollection | [Move a collection](https://mongodb.com/docs/v8.0/tutorial/move-a-collection), 8.0 | Move coleção não shardeada; espaço × 2. | Abstract |
| SSPL | [SSPL FAQ](https://www.mongodb.com/legal/licensing/server-side-public-license/faq) | Não OSI; uso interno não afetado. | Lido |
| 9.0 e Atlas | [9.0 press release](https://www.mongodb.com/company/newsroom/press-releases/mongodb-launches-mongodb-9-0-the-best-version-ever-built-and-atlas-infinite-for-ai-scale-demand), 29/09/2026 | Números de desempenho são internos. | Lido |
| Preços | Tabela de preços acima | Atlas, RDS, Aurora, Neon, Supabase, PlanetScale. | Lido |
| Jepsen histórico | [MongoDB 4.2.6](https://jepsen.io/analyses/mongodb-4.2.6), 2020 | ~10% de ciclos sem falha injetada com `snapshot`+`majority`; bug corrigido na 4.2.8. Sem análise Jepsen de MongoDB mais nova. | Lido |
| Caso | Stripe DocDB 2024 (seção de casos) | MongoDB Community estendido: 5 mi+ queries/s, 2.000+ shards, plataforma própria de mover dados. | Lido |
| Caso | Guardian 2018 | Saiu por operação (OpsManager, suporte, quedas), não por modelo. | Abstract |
| Caso brasileiro | [Woovi, "Why does Woovi use MongoDB?"](https://dev.to/woovi/why-does-woovi-use-mongodb-m04) | Fintech de Pix que escolheu MongoDB. | Abstract (série 15) |

---

## 8. DynamoDB: modelar pelo padrão de acesso (S+)

**Pergunta central:** como modelar no DynamoDB para que a conta e a latência fiquem previsíveis, e quando o padrão de acesso que você ainda não conhece torna a escolha cara?

**Armadilhas prováveis:**
- Partição quente: 3.000 RCU e 1.000 WCU por partição; adaptive capacity ajuda, mas não faz milagre.
- GSI subprovisionado estrangula a escrita da tabela-base; GSI é sempre eventual.
- Transação custa o dobro (preparar e confirmar) e é cobrada mesmo cancelada; até 100 itens, 4 MB.
- Single-table design como dogma (o próprio DeBrie: não em app novo que muda rápido; a AWS hoje diz que multi-table é "often the recommended starting point").
- Usar sob demanda com tráfego constante (3,46× mais caro que provisionado cheio).
- Esquecer o item de 400 KB e o Scan para analytics.

**Número para "Do tamanho do seu problema":** a conta de referência (sob demanda ~US$ 335 a 499 × provisionado ~US$ 149 a 210 × RDS Multi-AZ ~US$ 372), mais o custo de cada GSI (+US$ 164 sob demanda) e o fator 2 da transação. Ponto de virada: ocupação média ~29%. Repetir a conta com 10× a carga.

**Sobreposição:** `consistencia-por-operacao` (leitura forte custa o dobro, GSI e streams só eventuais, global tables e o modo forte: linkar); `ordenacao-particoes-e-chave` (escolha de chave de partição em filas: a mesma intuição de chave quente); `falhas-retry-dlq-e-backpressure` e `sqs-sns-e-eventbridge` (DynamoDB citado como destino; checar se há conta de custo repetida).

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Chave de partição | [Partition key design](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html) | 3.000 leituras e 1.000 escritas/s por partição; item de 20 KB = 5 RCU. | Lido |
| Burst e adaptive | [Burst and adaptive capacity](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html) | Burst guarda até 300 s; adaptive "instant", isola item quente; não divide coleção com LSI. | Lido |
| Transações | [Transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html) | 100 ações, 4 MB; cada item lido/escrito 2×, cobrado mesmo cancelado; token idempotente 10 min; em global tables ACID só na região de origem; streams e GSI recebem sem atomicidade. | Lido |
| GSI | [GSI](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html) | Assíncrono, "fraction of a second"; GSI sem capacidade estrangula a tabela; até 20 GSI e 5 LSI; 100 bytes de overhead. | Lido |
| Cotas | [Service Quotas](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ServiceQuotas.html) | 40.000 RRU/WRU por tabela padrão; até 27 reduções de capacidade por dia. | Lido |
| Single-table | [DeBrie, "The What, Why, and When of Single-Table Design"](https://www.alexdebrie.com/posts/dynamodb-single-table/), 05/02/2020 | Pré-join por coleção de itens; contras: curva, inflexibilidade, analytics; não usar em app novo que muda rápido nem com GraphQL. | Lido |
| Posição da AWS | [Single-table vs. multi-table design](https://aws.amazon.com/blogs/database/single-table-vs-multi-table-design-in-amazon-dynamodb) | Single-table "dentro de um serviço"; outro post da AWS: multi-table "often the recommended starting point". | Abstract |
| Teto no sob demanda | [What's New 05/2024](https://aws.amazon.com/about-aws/whats-new/2024/05/dynamodb-configurable-maximum-throughput-on-demand-tables) | `OnDemandThroughput`, "best-effort". | Abstract |
| Warm throughput | [What's New 13/11/2024](https://aws.amazon.com/about-aws/whats-new/2024/11/amazon-dynamodb-warm-throughput-ondemand-provisioned-tables) | Pré-aquecer é pago. | Abstract |
| Forte entre regiões | [MRSC GA](https://aws.amazon.com/about-aws/whats-new/2025/06/amazon-dynamo-db-global-tables-multi-region-strong-consistency-generally-available), 30/06/2025 | RPO zero; modo fixo na criação; sem TTL nem transações. | Abstract |
| Preço | Tabela de preços; [corte de 14/11/2024](https://aws.amazon.com/about-aws/whats-new/2024/11/amazon-dynamo-db-reduces-prices-on-demand-throughput-global-tables/) | −50% sob demanda: muito texto de 2023 e 2024 superestima o sob demanda. | Lido |
| Paper | [Elhemali et al., ATC 2022](https://www.usenix.org/conference/atc22/presentation/elhemali) | Arquitetura e previsibilidade. | Abstract |
| Rick Houlihan | re:Invent (vários anos) | Não pesquisado. | Não lido |
| Casos | Prime Day, Segment, Canva (seção de casos) | Teto do modelo; custo da partição quente; MySQL → DynamoDB pelo motivo certo. | Abstract/Lido |

---

## 9. Cassandra e ScyllaDB: escrita em massa e o que se perde (S+)

**Pergunta central:** quando vale um banco wide-column sem joins nem transação geral, e o que custa operá-lo?

**Armadilhas prováveis:**
- Modelar como relacional (o Cassandra pede modelo por consulta e desnormalização "perfectly normal").
- Delete e TTL em massa: tombstones; consulta aborta em 100.000 (`tombstone_failure_threshold`); nó fora mais que `gc_grace_seconds` (10 dias) ressuscita dados.
- Achar que o nível de consistência muda quantas réplicas recebem a escrita (todas recebem; o nível muda quantas respostas esperar).
- Não rodar repair.
- Contar com transações ACID: Accord está no 6.0 alpha.
- Escolher ScyllaDB achando que é open source: deixou de ser em dez/2024.
- LWT no Scylla teve split-brain (Jepsen 2020, corrigido na 4.2).

**Número para "Do tamanho do seu problema":** nós e custo. Discord: 177 nós Cassandra → 72 nós ScyllaDB (9 TB cada). Para quem começa: Amazon Keyspaces cobra o mesmo que o DynamoDB por requisição (conta de referência vale). Limite do free tier do ScyllaDB: 50 vCPUs e 10 TB por organização. Repair a cada no máximo 10 dias.

**Sobreposição:** `consistencia-por-operacao` ("Quórum, e por que R + W > N não basta"): linkar, não reexplicar quórum; `ordenacao-particoes-e-chave` (chave quente).

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Consistência | [Cassandra "Dynamo"](https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html), 5.0 | Níveis; escrita vai a todas as réplicas; W+R > RF; repair necessário; hint e read repair "best-effort". | Lido |
| Tombstones | [Tombstones](https://cassandra.apache.org/doc/latest/cassandra/managing/operating/compaction/tombstones.html), 5.0 | `gc_grace_seconds` 864000 (10 dias); dado "zombie". | Lido |
| Na prática | [The Last Pickle, "About Deletes and Tombstones"](https://thelastpickle.com/blog/2016/07/27/about-deletes-and-tombstones.html), 27/07/2016 | Repair dentro de `gc_grace_seconds`; sobrescrever coleção gera range tombstones; diagnóstico. | Lido |
| Limiares | cassandra.yaml | `tombstone_warn_threshold` 1000, `tombstone_failure_threshold` 100000. | Abstract (conferir no yaml) |
| Compactação | [Compaction overview](https://cassandra.apache.org/doc/latest/cassandra/managing/operating/compaction/overview.html), 5.0 | STCS padrão; UCS "recommended for new workloads"; LCS leitura; TWCS série temporal com TTL. | Lido |
| Modelagem | [Data modeling](https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/data-modeling_rdbms.html) | Sem join; desnormalizar é normal; consulta de uma partição. | Lido |
| Accord | [CEP-15](https://cwiki.apache.org/confluence/spaces/CASSANDRA/pages/188744725/CEP-15+General+Purpose+Transactions), [Instaclustr](https://www.instaclustr.com/blog/apache-cassandra-6-accord-transactions-what-you-need-to-know/) | 6.0 alpha, sem GA. | Abstract |
| Scylla tablets | [Tablets](https://docs.scylladb.com/manual/stable/architecture/tablets), [blog 24/06/2025](https://www.scylladb.com/2025/06/24/scylladb-tablets-answering-your-top-questions/) | Padrão desde 2025.1; tamanho-alvo diverge entre fontes. | Abstract |
| Shard-per-core | [ScyllaDB blog](https://www.scylladb.com/2024/10/21/why-scylladbs-shard-per-core-architecture-matters/), 21/10/2024 | Um shard por núcleo, sem lock. Fornecedor. | Abstract |
| Jepsen | [Scylla 4.2-rc3](https://jepsen.io/analyses), 23/12/2020 | LWT com split-brain saudável (corrigido na 4.2); escritas sem LWT não isoladas. | Lido |
| Licença | ScyllaDB (tabela de estado) | Source-available desde 2025.1. | Lido |
| Casos | Discord 2017/2023, Instagram Rocksandra, Zalando (seção de casos) | | Lido/Abstract |

---

## 10. Escalar o relacional: réplicas, conexões e particionamento (S+)

**Pergunta central:** quanto dá para crescer numa máquina só (mais réplicas, pool, partição por tempo) antes de fatiar, e qual sinal diz que acabou?

**Armadilhas prováveis:**
- Subir `max_connections` em vez de usar pool (o problema não é memória, é `GetSnapshotData()`: Freund).
- PgBouncer em modo transaction quebrando recurso de sessão (SET, prepared statement SQL, temp table); RDS Proxy "pinning".
- Ler da réplica sem tratar atraso (PG 19 trouxe `WAIT FOR LSN`).
- `hot_standby_feedback` resolve o cancelamento na réplica e incha o primário.
- Particionar cedo demais ou com PK que não contém a chave.
- Ignorar o wraparound de XID e o VACUUM (Sentry, Mandrill, Notion).
- Ficar em versão velha: Extended Support do RDS cobra por vCPU-hora.

**Número para "Do tamanho do seu problema":** conexões = pods × pool por pod (ex.: 40 pods × 20 = 800); Freund mediu 1 conexão ativa caindo de 33.457 para 14.496 TPS com 10.000 ociosas (PG 12; o PG 14 melhorou, post seguinte não lido). Partição vale quando a tabela passa da RAM (regra da doc). Teto de máquina: Figma estava num r5.24xlarge. Idade de XID: alertar bem antes de 2 bilhões (Mandrill viu a metade em nov/2018 e caiu em fev/2019).

**Sobreposição:**
- **Série 2 (Replicação e Sharding, plano editorial):** a recomendação registrada no plano vale: a série 2 fica com o conceito, esta com a prática por banco; links cruzados.
- `consistencia-por-operacao` ("Na prática: a réplica atrasada", `replay_lag`, alerta cego de madrugada): linkar, não repetir.
- `outbox-e-cdc` (slot de replicação e failover de slot): linkar para slots; aqui só os slots de failover do PG 17.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Conexões | [Andres Freund, "Analyzing the Limits of Connection Scalability in Postgres"](https://techcommunity.microsoft.com/blog/adforpostgresql/analyzing-the-limits-of-connection-scalability-in-postgres/1757266), 08/10/2020 | Memória por conexão < 2 MiB com huge pages, "not the primary issue"; gargalo `GetSnapshotData()`; 33.457 → 14.496 TPS com 10.000 ociosas; 48 ativas: 1,03 mi → 521 mil. | Lido |
| PgBouncer | [Configuração](https://www.pgbouncer.org/config.html) | Modos session, transaction, statement; `max_prepared_statements` (padrão 200) rastreia só prepared de protocolo. | Lido |
| PgBouncer 1.21 | [Anúncio 1.21.0](https://pgbouncer.org/2023/10/pgbouncer-1-21-0), out/2023 | Prepared statements em transaction mode; relato de mais CPU. | Abstract |
| Particionamento | [Partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html), PG 19 | Vale quando a tabela passa da RAM; DROP/DETACH evita DELETE em massa; PK precisa da chave; "a few thousand partitions" com pruning. | Lido |
| Réplica | [Hot Standby](https://www.postgresql.org/docs/current/hot-standby.html) | Conflito de VACUUM; `hot_standby_feedback` gera "undesirable table bloat". | Lido |
| Slots e upgrade | [Notas do PG 17](https://www.postgresql.org/docs/17/release-17.html) | `sync_replication_slots`; `pg_upgrade` preserva slots lógicos; VACUUM sem teto de 1 GB. | Lido |
| Ler o que escreveu | [PG 19 Released](https://www.postgresql.org/about/news/postgresql-19-released-3449/) | `WAIT FOR LSN`. | Lido |
| RDS Proxy | [Pinning](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-pinning.html) | Comando > 16 KB e `SET` fixam a sessão. | Abstract |
| Extended Support | Tabela de preços | US$ 0,10/vCPU-h (anos 1 e 2), 0,20 (ano 3). r7g.large (2 vCPU): ~US$ 146/mês a mais por instância (análise própria; Multi-AZ não confirmado). | Lido |
| ProxySQL | — | Não pesquisado. | Não lido |
| Casos | Figma 2023, Notion 2023, Sentry 2015, Mandrill 2019, Uber 2016, GitHub 2021 (seção de casos) | | Lido |

---

## 11. Sharding e SQL distribuído: Citus, Vitess, Spanner e companhia (Staff)

**Pergunta central:** quando fatiar, com que chave, e quando pagar por um SQL distribuído que fatia por você?

**Armadilhas prováveis:**
- Escolher a chave tarde (lição número um de Notion e Shopify).
- Poucos shards físicos sem shards lógicos (Instagram e Notion: muitos lógicos, poucos físicos, reshard barato).
- Consultas entre shards e transação entre shards (Citus: join entre nós é caro; Vitess: vindex de lookup custa 10 a 20× e usa 2PC).
- Chave monotônica no Spanner (hotspot); UUID recomendado no DSQL.
- SQL distribuído = retry obrigatório (CockroachDB 40001; DSQL OCC).
- Comprar plataforma em retirada (Azure Cosmos DB for PostgreSQL) ou em preview (Neki, Spanner Omni, Multigres).
- Achar que DSQL "é Postgres": isolamento fixo, 3.000 linhas por transação.

**Número para "Do tamanho do seu problema":** custo mínimo de entrada. Spanner Standard 100 PU ~US$ 66/mês + armazenamento (nó inteiro ~US$ 657/mês); DSQL US$ 8 por milhão de DPU com 100 mil DPU grátis; Citus em VM própria = custo de N instâncias; PlanetScale Vitess US$ 39. O custo maior é de gente: Figma levou ~9 meses para a primeira tabela fragmentada; Shopify Shop app ~1 semana de resharding e ~25 bugs.

**Sobreposição:** série 2 (conceito de sharding e consistent hashing); `redis-cluster-na-pratica` (hash slots, chave quente, "o que se perde ao escalar": mesma tese, linkar); artigo 10.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Citus | [Data modeling](https://docs.citusdata.com/en/stable/sharding/data_modeling.html) | Coluna de distribuição "one of the most important"; co-location libera SQL e FK; reference tables. | Lido |
| Vitess | [Vindexes](https://vitess.io/docs/reference/features/vindexes/) | Vindex primário único e imutável; lookup custa 10 ou 20 contra 1; "too slow for resharding" como primário. | Lido |
| Spanner hotspots | [Schema design](https://docs.cloud.google.com/spanner/docs/schema-design) | Chave monotônica = hotspot; UUIDv4, bit-reversed, prefixo hash. | Lido |
| TrueTime | [TrueTime and external consistency](https://docs.cloud.google.com/spanner/docs/true-time-external-consistency) | Commit wait "typically takes a few milliseconds" (o "7 ms" não está na doc atual). | Lido |
| Spanner paper | [Corbett et al., OSDI 2012](https://www.usenix.org/conference/osdi12/technical-sessions/presentation/corbett) | Transações globais externamente consistentes. | Abstract |
| CockroachDB | [Transaction retry errors](https://docs.cockroachlabs.com/docs/stable/transaction-retry-error-reference), v26.4 | SERIALIZABLE padrão; 40001 exige retry; READ COMMITTED faz retry por statement. | Lido |
| Aurora DSQL | [Decision guide AWS](https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html) (24/11/2026) e release notes | OCC, RR fixo, 3.000 linhas, UUID como chave; FKs e sequences em 2026. | Lido |
| Aurora Limitless | [AWS News Blog](https://aws.amazon.com/blogs/aws/amazon-aurora-postgresql-limitless-database-is-now-generally-available), 31/10/2024 | Sharded, reference, standard; shard key imutável. | Abstract |
| Licenças | CockroachDB, ScyllaDB, Citus/Azure, Neki (tabela de estado) | | Lido |
| YugabyteDB, TiDB | — | Último Jepsen de 2019; não pesquisado agora. | Não lido |
| Casos | Instagram 2012, Notion 2021/2023, Figma 2023/2024, Shopify 2018/2021/2024, GitHub 2021, Uber Docstore 2021 | | Lido/Abstract |

---

## 12. Transacional ou analítico: quando o relatório sai do banco principal (S+)

**Pergunta central:** quando o relatório e o painel devem sair do banco transacional, e para onde (réplica, DuckDB, ClickHouse, warehouse)?

**Armadilhas prováveis:**
- Rodar analytics pesado no primário (ou na réplica com `hot_standby_feedback`, inchando o primário).
- Achar que ClickHouse é banco transacional: PK não garante unicidade, UPDATE é mutation.
- Usar ClickBench (feito pelo time do ClickHouse, sem joins) como veredito.
- Pular direto para warehouse quando DuckDB num arquivo Parquet resolve.
- Esquecer o pipeline de CDC como novo sistema a operar.
- DuckDB 2.0 quebrou compatibilidade de arquivo com a 1.x.

**Número para "Do tamanho do seu problema":** bytes lidos por consulta. Um agregado sobre 3 colunas de uma tabela de 50 colunas lê ~6% dos bytes num formato colunar (análise própria, antes da compressão). Escada de custo: réplica (preço de uma instância RDS), DuckDB (grátis, um processo), MotherDuck Lite (US$ 0), ClickHouse Cloud Basic (US$ 0,218 por unidade-h ≈ US$ 159/mês por unidade, + US$ 25,30/TB). Caso Cloudflare: 273,93 PiB → 18,52 PiB/ano (~US$ 28 mi → 1,9 mi).

**Sobreposição:** `outbox-e-cdc` (Debezium, slot, CDC: linkar para o pipeline); série 15 "Postgres para quase tudo".

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| ClickHouse índice | [Sparse primary indexes](https://clickhouse.com/docs/guides/best-practices/sparse-primary-indexes) | Um "mark" por 8.192 linhas; PK não garante unicidade; ordenar chave da menor para a maior cardinalidade (0,003 s × 0,026 s). | Lido |
| Mutations | [Mutations](https://clickhouse.com/docs/guides/developer/mutations) | UPDATE/DELETE são mutations; delete leve em MergeTree. | Lido |
| DuckDB | [Why DuckDB](https://duckdb.org/why_duckdb), [Concurrency 2.0](https://duckdb.org/docs/2.0/connect/concurrency.html) | Em processo, colunar, vetorizado; um processo escreve, vários leem. | Lido |
| ClickBench | [GitHub](https://github.com/ClickHouse/ClickBench) | ~100 mi linhas, uma tabela, 43 consultas, sem joins; mantido pelo ClickHouse. | Lido |
| Radar | [Thoughtworks Radar: ClickHouse](https://www.thoughtworks.com/radar/tools/clickhouse) | Adopt em nov/2025; DuckDB Trial em abr/2023. | Abstract |
| pg_duckdb | [MotherDuck](https://motherduck.com/blog/pg-duckdb-release/) | DuckDB dentro do Postgres. Data do 1.0 não confirmada. | Abstract |
| Zero-ETL | [Aurora PG → Redshift](https://aws.amazon.com/about-aws/whats-new/2024/10/amazon-aurora-postgresql-zero-etl-integration-redshift-generally-available), 15/10/2024 | GA a partir do Aurora PG 16.4. | Abstract |
| CDC para ClickHouse | PeerDB (tabela de estado) | | Abstract |
| Casos | Cloudflare 2018, Uber logs 2021, Canva 2024 (seção de casos) | | Lido |

---

## 13. Séries temporais, busca e grafo: os bancos de nicho (S+)

**Pergunta central:** quando um banco especializado paga a operação extra, e quando uma extensão do Postgres basta?

**Armadilhas prováveis:**
- Escolher TimescaleDB pelo recurso que só existe na licença TSL (compressão, continuous aggregates) e depois querer rodar em serviço gerenciado que só oferece a edição Apache.
- Elasticsearch para busca simples (e esquecer o pipeline de sincronização).
- Banco de vetores dedicado antes de testar pgvector (o guia da AWS recomenda avaliar pgvector primeiro para quem já opera Aurora PostgreSQL; é fornecedor que vende as alternativas).
- Banco de grafo para três saltos que uma CTE recursiva resolve; ou CTE recursiva para dez saltos.
- Benchmarks de fornecedor contraditórios (CTE × Neo4j).

**Número para "Do tamanho do seu problema":** o sinal de troca. Busca: o benchmark da Neon (série 15) mostra top-N ranqueado em 10 mi de linhas a 38.797 ms no nativo contra 81 ms com pg_search. Vetores: pgvector indexa até 2.000 dimensões (`vector`) e 4.000 (`halfvec`); HNSW precisa caber em memória. Séries temporais: compressão "90 a 98%" (fornecedor) muda o armazenamento por ordem de grandeza.

**Sobreposição forte:** série 15, "Postgres para quase tudo: busca, vetores e cache" cobre o lado "fique no Postgres". **Recomendação:** este artigo trata só do lado "quando sair" e linka o da série 15. Série 13 ("Busca e autocompletar", "Métricas e alertas") para os desenhos completos.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| TimescaleDB edições | [Editions](https://www.tigerdata.com/docs/about/latest/timescaledb-editions) | Recursos-chave só na TSL; TSL proíbe vender como serviço. | Lido |
| Compressão | [Tiger Data docs](https://www.tigerdata.com/docs/build/how-to/basic-compression) | "typically" 90 a 98% (fornecedor). | Abstract |
| InfluxDB 3 | [GA blog](https://www.influxdata.com/blog/influxdata-announces-influxdb-3-oss-ga/), [repo](https://github.com/influxdata/influxdb) | MIT/Apache, Rust sobre Arrow/DataFusion/Parquet. Limites do Core não confirmados. | Abstract |
| Elastic | ["Elasticsearch is open source again"](https://www.elastic.co/blog/elasticsearch-is-open-source-again), ~29/08/2024 | AGPL como terceira opção. | Abstract |
| pgvector | [README](https://github.com/pgvector/pgvector), v1.0.0 | HNSW × IVFFlat; 2.000/4.000 dimensões; iterative scan padrão na 1.0. | Lido |
| Busca no Postgres | [Instacart, "Modern Search Infrastructure on Postgres"](https://company.instacart.com/tech-innovation/how-instacart-built-a-modern-search-infrastructure-on-postgres), 29/05/2025 | Elasticsearch → Postgres shardeado; FAISS → pgvector; escrita 10× menor, busca ~2× mais rápida, −6% de buscas sem resultado (A/B). Contestado pela Firebolt quanto ao alcance. | Lido |
| Busca nativa × pg_search | [Neon](https://neon.com/blog/postgres-full-text-search-vs-elasticsearch), jun/2025 | 38.797 ms × 81 ms em 10 mi de linhas; fornecedor. | Lido (série 15) |
| Grafo | [Apache AGE](https://age.apache.org/overview/), [AGE no Azure GA](https://techcommunity.microsoft.com/blog/adforpostgresql/-/4413894), 19/05/2025 | openCypher dentro do Postgres. Números CTE × Neo4j só de fornecedores. SQL/PGQ revertido do PG 19 (ver atualização abaixo). | Abstract |
| Uber logs | Caso Uber 2021 | ELK → ClickHouse (busca de log como analytics). | Lido |

**Atualização de 19/12/2026 (dossiê próprio em `series-temporais-busca-e-grafo.md`):** SQL/PGQ foi **revertido** do PG 19 em 07/09/2026 (não "teria saído": saiu e não está nas notas do 19.0); AGE 1.7.0 para PG 18, quase foi para o attic em 2025 (atas do board); Neo4j 2026.11.0, Community GPLv3 sem cluster; AuraDB Professional US$ 0,09/GB-h; Neptune db.r5.large US$ 0,348/h; InfluxDB 3 Core com consulta limitada a ~72 h, 5 bancos e nó único (3.12); `timescaledb` fora do RDS (PG 16 a 19); Tiger Cloud a partir de US$ 30/mês; Prometheus 3.17, Mimir 3.2.7 (AGPL, ingest storage com Kafka desde a 3.0); AMP US$ 0,90 por 10 mi de amostras; Elasticsearch 9.6; ParadeDB como réplica lógica de RDS (PG 17+). Casos: Discord 2025 (Elasticsearch, Lido), Figma 2024 (OpenSearch, Lido), Ironclad 2026 (reindex, Lido), Capacities 2026 (Dgraph → Postgres, Lido), LinkedIn LIquid 2023 (Lido), Netflix grafo 2025–2026 (InfoQ Lido; original 403) e Cloudflare Prometheus 2023 (Lido).

---

## 14. Backup, PITR e o RPO que você promete (S+)

**Pergunta central:** quanto dado você perde e quanto tempo fica fora se o pior acontecer, e você já provou isso restaurando?

**Armadilhas prováveis:**
- Backup que nunca foi restaurado (GitLab 2017: ninguém era dono do teste de restore).
- Réplica como backup (apaga junto).
- `pg_dump` como estratégia de PITR (é lógico; não serve).
- Esquecer o RTO: restaurar 2 TB não é instantâneo (RDS carrega em background até 4 TiB/h; GitLab levou ~18 h para copiar).
- Retenção curta demais para notar corrupção lógica (Google Music: dados apagados antes de entrar no backup).
- Contar "5 métodos de backup falharam" (o postmortem não usa esse número).

**Número para "Do tamanho do seu problema":** RPO e RTO com número. RDS envia logs ao S3 a cada 5 min (RPO de PITR ~5 min); DynamoDB PITR configurável de 1 a 35 dias (US$ 0,20/GB-mês, o preço não cai ao encurtar). RTO: tamanho ÷ taxa de restauração + replay de WAL + validação. Custo: PITR do DynamoDB em 50 GB = US$ 10/mês; backup excedente do RDS US$ 0,095/GB-mês.

**Sobreposição:** `redis-quando-cai` (persistência do Redis, contraste); `outbox-e-cdc` (slot que segura WAL também afeta arquivamento); série 13 "Pagamentos" (RPO zero).

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| PITR | [Continuous Archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html) | Base backup + WAL; `archive_command` só retorna 0 em sucesso; testar antes; `pg_dump` não serve para PITR; `archive_timeout` limita perda; config fora do WAL. | Lido |
| Incremental | [Notas do PG 17](https://www.postgresql.org/docs/17/release-17.html) | `pg_basebackup --incremental`, `pg_combinebackup`. | Lido |
| pgBackRest | [pgbackrest.org](https://pgbackrest.org/), v2.60.1 | Full, diferencial, incremental por bloco, checksum verificado no restore, vários repositórios. | Lido |
| RDS PITR | [USER_PIT](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html), [Automated backups](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html) | Logs a cada 5 min; restore cria instância nova, até 4 TiB/h em background; backup grátis = 100% do provisionado. Faixa 0 a 35 dias não estava no texto lido. | Lido |
| Aurora Backtrack | [Backtrack](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html) | Até 72 h, só Aurora MySQL. | Abstract |
| DynamoDB PITR | [What's New 07/01/2025](https://aws.amazon.com/about-aws/whats-new/2025/01/amazon-dynamodb-configurable-point-in-time-recovery-periods) | 1 a 35 dias. | Abstract |
| Aurora DSQL PITR | Release notes | PITR em 10/12/2026. | Lido |
| SRE Book | [Data Integrity](https://sre.google/sre-book/data-integrity/) | "what people really want are restores"; Gmail 2011; Google Music 2012 (~7 dias, 436.223 faixas). | Lido |
| GitLab | Seção de casos | | Lido |
| Barman, WAL-G, backup do Atlas | — | Não pesquisados. | Não lido |

---

## 15. Banco gerenciado: RDS, Aurora, serverless e a conta (Staff)

**Pergunta central:** qual modelo de cobrança combina com a forma da sua carga, e onde fica o penhasco de custo de cada um?

**Armadilhas prováveis:**
- Aurora Standard com muito I/O (passou de 25% da fatura, o I/O-Optimized compensa; "até 40%", número da AWS).
- gp3 abaixo de 400 GiB preso a 3.000 IOPS; io2 provisionado cobrado mesmo sem uso.
- Serverless que nunca dorme (polling de worker mantém conexão; escala a zero pausa por conexões).
- Ficar numa major antiga e pagar Extended Support.
- Achar que o gerenciado é igual ao motor (Jepsen RDS PG 17.4 Multi-AZ cluster; RDS MySQL serializable).
- Tráfego entre AZs e egress fora da conta (não pesquisado).
- Escolher Neon ou Supabase sem ver o cold start (Neon não publica número).

**Número para "Do tamanho do seu problema":** carga constante de 2 ACU no Serverless v2 = 2 × 0,12 × 730 ≈ US$ 175/mês, contra Aurora r7g.large provisionada ≈ US$ 201 (0,276 × 730) mais armazenamento e I/O, contra RDS r7g.large Single-AZ ≈ US$ 186 com 100 GB. Ponto de virada do I/O-Optimized: I/O > 25% do gasto. Penhasco do Extended Support: ~US$ 146/mês por instância de 2 vCPU. Faixa pequena: Neon Launch US$ 0,106/CU-h, Supabase Pro US$ 25, PlanetScale US$ 5 a 15. São Paulo custa 1,3 a 2× mais que us-east-1 (r7g.large Multi-AZ: 0,760 × 0,478).

**Sobreposição:** série 15, "Gerenciado, autogerenciado ou serverless: a conta completa" (escrito em 11/12/2026, `gerenciado-autogerenciado-ou-serverless`). **Recomendação:** a série 15 trata a decisão geral (gerenciar ou não); este artigo, só a fatura do banco (I/O, IOPS, ACU, réplicas, suporte estendido). `a-bazuca-e-o-carro-basico` ("O custo que não aparece na tabela de preços").

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Armazenamento Aurora | [Aurora storage](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html) | Cópias em 3 AZs; até 256 TiB; encolhe ao dropar. | Lido |
| Quórum 4/6 | [Aurora under the hood: quorum](https://aws.amazon.com/blogs/database/amazon-aurora-under-the-hood-quorum-and-correlated-failure), Anurag Gupta, 2017; [paper SIGMOD 2017](https://www.cs.purdue.edu/homes/csjgwang/CS592DisaggregatedDB/AuroraSIGMOD17.pdf) | 6 cópias, escrita 4/6, leitura 3/6. A doc atual não repete. | Abstract |
| I/O-Optimized | [What's New 11/05/2023](https://aws.amazon.com/about-aws/whats-new/2023/05/amazon-aurora-i-o-optimized) e docs | 25% de I/O; "up to 40%"; troca para I/O-Optimized uma vez a cada 30 dias. | Lido (40%: Abstract) |
| gp3 e io2 | [RDS storage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html) | 3.000/12.000 IOPS; io2 até 256.000; passar de 1 para 4 volumes copia dados e pode levar horas. | Lido |
| Serverless v2 a zero | [What's New 20/11/2024](https://aws.amazon.com/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/) | 0 ACU com pausa; versões mínimas; v1 acabou em 31/03/2025. | Lido |
| Neon | [Architecture](https://neon.com/docs/introduction/architecture-overview) | Compute descartável, safekeepers Paxos, pageserver, branch copy-on-write; sem número de cold start. | Lido |
| Preços | Tabela de preços | | Lido |
| Jepsen RDS | RDS PG 17.4 (artigo 5) | O gerenciado pode ter garantia diferente do motor. | Lido |
| HEY saindo da nuvem | [DHH, "Why we're leaving the cloud"](https://world.hey.com/dhh/why-we-re-leaving-the-cloud-654b47e0), out/2022 | Mais de US$ 500 mil/ano em RDS e busca gerenciada; nuvem faz sentido no começo. | Lido (série 15) |
| Supabase arquitetura; tráfego entre AZs | dossiê próprio | Resolvido em 19/12/2026: Supabase (branch sem dados, Multigres em alfa privada) e transferência entre zonas (US$ 0,01/GB; linhas `xAZ` a US$ 0,00 não confirmadas). | Lido |
| Atualização de 19/12/2026 | [`banco-gerenciado-rds-aurora-serverless.md`](banco-gerenciado-rds-aurora-serverless.md) | Price List de 18/12/2026 (us-east-1 e São Paulo, reservas, Extended Support por vCPU e por ACU); Serverless v2 de 0 a 384 ACU; calendário RDS PG (PG 14 fim do padrão em 28/02/2027); Extended Support cobra espera e réplicas de leitura, e desligar a inscrição em versão vencida dispara upgrade imediato; limitações do blue/green (DDL, PITR); Cloud SQL, AlloyDB, Azure Flexible Server e HorizonDB; Neon, Supabase e PlanetScale Postgres com branches; CloudNativePG 1.30 e CNCF Incubating (02/11/2026); HorizonDB a 0,18266/vCore-h; casos Rewind 2023, Atlassian 2025, Stream 2026, Neon 2025. | Lido (detalhes e selos no dossiê) |

---

## 16. Persistência poliglota: quando dois bancos valem (Staff)

**Pergunta central:** quando um segundo banco paga o custo de sincronizar, reconciliar e operar, e qual deles vira a fonte da verdade?

**Armadilhas prováveis:**
- Escrita dupla na aplicação (o problema que a outbox resolve).
- Não ter dono da verdade: dois bancos discordam e ninguém sabe qual vale.
- Sem job de reconciliação: o índice de busca diverge em silêncio.
- Adicionar o segundo banco para um caso que uma extensão resolve (Instacart consolidou e cortou escrita em 10×).
- Contar só a fatura do segundo banco e esquecer o pipeline (Debezium, slot que enche disco, Kafka).

**Número para "Do tamanho do seu problema":** custo total do segundo banco = fatura do banco + pipeline (conector, broker, armazenamento) + horas de operação + custo de inconsistência (análise própria). Exemplo de piso: ClickHouse Cloud Basic com 1 unidade ~US$ 159/mês + o mesmo de novo em CDC gerenciado (a calcular).

**Sobreposição forte (não repetir):** `outbox-e-cdc` (dual write, outbox, CDC, Debezium, slot, failover: o mecanismo inteiro); `idempotencia-e-deduplicacao` e `semanticas-de-entrega` (consumidor idempotente, duplicatas do CDC); `esquemas-compatibilidade-e-schema-registry` (contrato do evento); `consistencia-por-operacao`. Este artigo é a **decisão** (quando vale dois) e o **custo**; o mecanismo é link.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Polyglot | [Fowler, "PolyglotPersistence"](https://martinfowler.com/bliki/PolyglotPersistence.html), 16/11/2011 | "the relational option might be the right one"; cada banco é uma interface a aprender; o "transactional single point of truth will no longer hold sway". | Lido |
| Escrita dupla | [Confluent, "The Dual-Write Problem"](https://www.confluent.io/blog/dual-write-problem/), Wade Waldron, 29/05/2024 | Retry durável também é escrita dupla; soluções: outbox, CDC, event sourcing, "listen to yourself". | Lido |
| Debezium | [PostgreSQL connector](https://debezium.io/documentation/reference/stable/connectors/postgresql.html), 3.7 | Snapshot e streaming; retoma do último LSN (duplicatas); heartbeat para slot parado. | Lido (parcial) |
| Consolidar | Instacart 2025 (artigo 13) | Dois sistemas de busca "led to inconsistencies". | Lido |
| Reconciliação | [Elastic, reconciliation](https://www.elastic.co/observability-labs/blog/from-tangled-to-streamlined-how-we-made-streams-robust-by-using-reconciliation) | Só o conceito. Lacuna: não achei post primário forte de job de reconciliação busca ↔ banco. | Abstract |
| Mongo Change Streams | [Woovi](https://dev.to/woovi/the-right-decisions-can-simplify-and-make-it-easier-to-scale-1mg9), ago/2023 | Eventos saindo do próprio MongoDB em vez de crons. | Lido (série 15) |
| Anti-exemplo | Pinterest 2012 (série 15) | Cinco bancos com três engenheiros. | Lido (série 15) |

**Atualização de 19/12/2026 (dossiê próprio em `persistencia-poliglota.md`):** o artigo separa três formas (dono dividido, cópia derivada, dois donos) e trata do ponto no tempo comum (slots fora do backup base do Postgres, snapshots horários do OpenSearch gerenciado). Casos novos: Datadog, CDC para busca (04/11/2025, Lido), Instacart sob o ângulo de dois sistemas que discordavam (Lido), 37signals Solid Cache 2023 e Rails 8 2024 (Lido). Fowler 2011 só como marco; Richardson "Database per service" (Lido). Preço do Atlas M30 relido em 19/12: **US$ 0,58/h** na AWS us-east-1 (página de 18/12/2026, já com reajustes de 2027), não 0,54.

---

## 17. Como escolher o banco (Staff)

**Pergunta central:** quais perguntas, com número, levam a uma escolha defensável, e que sinal manda revisá-la?

**Armadilhas prováveis:**
- Começar pelo nome do banco (o mesmo erro que `como-escolher-o-broker` desmonta).
- Copiar a arquitetura de quem tem 100× a escala.
- Ignorar quem vai operar e a licença (SSPL, TSL, BSL, CockroachDB Enterprise Free, ScyllaDB).
- Confiar em guia de fornecedor sem notar o incentivo (o guia da AWS defende "mix of best-fit databases" e, ao mesmo tempo, "starting with one database" para time pequeno).
- Não escrever o sinal de troca antes de precisar dele.

**Número para "Do tamanho do seu problema":** a "página de números" do sistema: escritas/s e leituras/s no pico, tamanho do conjunto quente vs RAM, crescimento em GB/mês, número de padrões de acesso, RPO/RTO, pessoas para operar, e a conta de referência em 1× e 10×. Sinais de troca com número vindos dos casos: índice não cabe na RAM (Discord 2015), VACUUM/wraparound não acompanha (Notion, Sentry, Mandrill), maior instância disponível (Figma, Shopify 2015), DDL de semanas (Canva, Shopify Shop), GC/latência de cauda (Discord 2022), custo de partição quente (Segment).

**Sobreposição:** `como-escolher-o-broker` (mesma estrutura: números antes do nome, anti-padrões com número, migrar depois; manter paralelismo de forma, sem repetir conteúdo); `a-bazuca-e-o-carro-basico` (a escada); `estimativa-de-guardanapo` (as contas).

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Guia AWS | [Choosing an AWS database service](https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html), 24/11/2026 | Critérios: migração, dados, operação, resiliência, desempenho, segurança; app novo: DSQL, Aurora PG ou DynamoDB; solo ou time pequeno: "starting with one database"; vetor: pgvector primeiro para quem já opera Aurora PostgreSQL. | Lido |
| Popularidade | Stack Overflow 2025 (artigo 2) | | Lido |
| Admired 2025 | resumos secundários | PostgreSQL 65,5% admired, 46,5% desired. | Abstract |
| Radar | Thoughtworks (artigo 12) | Não achei blip "Postgres for everything". | Abstract |
| Provocação | [Stephan Schmidt, "Just Use Postgres for Everything"](https://www.amazingcto.com/postgres-for-everything/), dez/2025 | Tese sem benchmark; usar como provocação. | Lido (série 15) |
| Google Cloud "Choose a database" | — | Não pesquisado. | Não lido |

---

## Casos reais verificados

Só entram casos com fonte primária. Selo da fonte primária.

| Caso | Fonte (link, autor, data) | Fatos e números | Selo | Artigos |
|---|---|---|---|---|
| **The Guardian: MongoDB → Postgres JSONB** | [Bye bye Mongo, Hello Postgres](https://www.theguardian.com/info/2018/nov/30/bye-bye-mongo-hello-postgres), equipe Digital, 30/11/2018; [resumo InfoQ](https://www.infoq.com/news/2019/01/guardian-mongodb-postgresql), jan/2019 | CMS saiu de MongoDB autogerido na AWS (OpsManager) para Postgres no RDS, pela API, "without any downtime"; jsonb permitiu migrar "with minimal changes to our data model"; motivos: operar o OpsManager, suporte caro e lento; trechos citam "flaky server" e uma queda de cerca de uma hora. | Abstract (site recusou a ferramenta; reler antes de citar números) | 6, 7, 15 |
| **Uber: Postgres → MySQL (2016)** | [Why Uber Engineering Switched from Postgres to MySQL](https://www.uber.com/blog/postgres-to-mysql-migration/), Evan Klitzke, 26/07/2016 | Amplificação de escrita "into all 12 indexes"; amplificação de replicação entre data centers; bug do 9.2 corrompendo réplicas; sem MVCC real na réplica; upgrades com horas de parada; conexões. Base: Postgres 9.2. | Lido | 3, 10 |
| Críticas à Uber | [Winand, 29/07/2016](https://use-the-index-luke.com/blog/2016-07-29/on-ubers-choice-of-databases); [Robert Haas (EDB)](https://www.enterprisedb.com/blog/ubers-move-away-postgresql), 2016; [Christophe Pettus, 28/04/2017](https://thebuild.com/blog/2017/04/28/a-postgresql-response-to-uber) e [slides](https://thebuild.com/presentations/uber-perconalive-2017.pdf) | Winand: a Uber queria key/value com SQL na frente; Schemaless sobre InnoDB substituiu o Postgres por um sistema próprio. Haas: faltava replicação lógica no core; `hot_standby_feedback`, compressão de WAL e pg_upgrade já existiam; admite a amplificação como a crítica mais séria. Pettus: comparação de replicação lógica (MySQL) com física (Postgres). | Winand, Haas, post de Pettus: Lido; slides: Abstract | 3, 10 |
| Uber depois | [Evolving Schemaless into a Distributed SQL Database (Docstore)](https://www.uber.com/blog/schemaless-sql-database/), 23/02/2021 | MySQL como motor, Raft por partição, "strict serializability" por partição; Cassandra rejeitada por maturidade operacional e consistência eventual; "tens of millions of QPS", "tens of Petabytes". | Lido | 9, 11 |
| **Discord: MongoDB → Cassandra** | [How Discord Stores Billions of Messages](https://discord.com/blog/how-discord-stores-billions-of-messages), Stanislav Vishnevskiy, 13/01/2017 | Nov/2015, 100 mi de mensagens: "the data and the index could no longer fit in RAM"; 12 nós, RF 3; buckets de ~10 dias abaixo de 100 MB. | Lido | 2, 9, 17 |
| **Discord: Cassandra → ScyllaDB** | [How Discord Stores Trillions of Messages](https://discord.com/blog/how-discord-stores-trillions-of-messages), Bo Ingram, 06/03/2023 | 177 nós Cassandra → 72 nós ScyllaDB (9 TB cada); migrador em Rust em 9 dias (contra 3 meses estimados), até 3,2 mi mensagens/s; p99 leitura 40–125 ms → 15 ms; inserção 5–70 ms → 5 ms; pausas de GC; data services em Rust coalescendo requisições. Hoje o ScyllaDB não é mais open source (análise própria: o caso ensina o motor, não a licença). | Lido | 3, 9, 17 |
| **Figma: Postgres vertical** | [The growing pains of database architecture](https://www.figma.com/blog/how-figma-scaled-to-multiple-databases/), Tim Liang, 04/04/2023 | ~3× de tráfego ao ano; 65% de CPU no pico; r5.12xlarge → r5.24xlarge; particionamento vertical com ~30 s de indisponibilidade parcial por operação; 50 tabelas na última leva. | Lido | 10, 11 |
| **Figma: Postgres horizontal** | [How Figma's databases team lived to tell the scale](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/), Sammy Steele, 14/03/2024 | ~100× desde 2020; avaliaram CockroachDB, TiDB, Spanner, Vitess e NoSQL e ficaram no RDS Postgres com sharding próprio (colos, DBProxy em Go); primeira tabela em set/2023 após ~9 meses. | Lido | 11 |
| **Notion: sharding** | [Herding elephants](https://www.notion.com/blog/sharding-postgres-at-notion), Garrett Fidalgo, 06/10/2021 | 480 shards lógicos em 32 bancos; motivos VACUUM e risco de wraparound; escrita dupla por log de auditoria, backfill de ~3 dias. | Lido | 10, 11 |
| **Notion: re-shard** | [The Great Re-shard](https://www.notion.com/blog/the-great-re-shard), 17/07/2023 | 32 → 96 máquinas sem parada; shards > 90% de CPU, limite de IOPS e PgBouncer; índices só depois da cópia (3 dias → 12 h). | Lido | 10, 11 |
| **Instagram: sharding e IDs** | [Sharding & IDs at Instagram](https://instagram-engineering.com/sharding-ids-at-instagram-1cf5a71e5a5c), 2012 | "several thousand 'logical' shards"; schema por shard; ID de 64 bits (41 tempo, 13 shard, 10 sequência) em PL/pgSQL. | Abstract (site recusou) | 11 |
| **GitHub: particionar MySQL** | [Partitioning GitHub's relational databases](https://github.blog/engineering/infrastructure/partitioning-githubs-relational-databases-scale/), Thomas Maurer, 27/09/2021 | `mysql1` com ~950 mil queries/s (2019); carga −50%; schema domains, linters; Vitess (VReplication) e cutover próprio com ProxySQL. | Lido | 10, 11 |
| **GitHub: MySQL 8.0** | [Upgrading GitHub.com to MySQL 8.0](https://github.blog/engineering/infrastructure/upgrading-github-com-to-mysql-8-0/), 07/12/2023 | 1.200+ hosts, 300+ TB, 5,5 mi queries/s, 50+ clusters; mais de um ano; rollback por replicação reversa. | Lido | 10, 15 |
| **GitHub: 21/10/2018** | [October 21 post-incident analysis](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/), Jason Warner, 30/10/2018 | 43 s sem rede; failover entre costas com escritas não replicadas; 24h11min de degradação; "prioritize data integrity". Já citado em `consistencia-por-operacao`. | Lido | 1, 10, 14 |
| **Shopify: pods** | [A Pods Architecture](https://shopify.engineering/a-pods-architecture-to-allow-shopify-to-scale), 02/03/2018; [Shard balancing](https://shopify.engineering/mysql-database-shard-balancing-terabyte-scale), 24/09/2021 | Em 2015 não havia servidor maior; pod isolado, nada atravessa pods; ~4× de desequilíbrio entre shards; Ghostferry. | Lido | 11 |
| **Shopify: Vitess no Shop app** | [Horizontally scaling … with Vitess](https://shopify.engineering/horizontally-scaling-the-rails-backend-of-shop-app-with-vitess), 17/01/2024 | Migrações de schema de semanas; pods não serviam (muitos usuários pequenos); chave `user_id`; resharding ~1 semana; "hours instead of weeks". | Lido | 11 |
| **Stripe DocDB** | [How Stripe's document databases supported 99.999% uptime](https://stripe.dev/blog/how-stripes-document-databases-supported-99.999-uptime-with-zero-downtime-data-migrations), 06/06/2024 | MongoDB Community estendido (escolhido em 2011); 5 mi+ queries/s, 2.000+ shards, 5.000+ coleções, petabytes; Data Movement Platform com troca de tráfego "under two seconds". | Lido | 7, 11 |
| **Segment: DynamoDB caro** | [The Million Dollar Engineering Problem](https://segment.com/blog/the-million-dollar-eng-problem), 2017 | Partições quentes custavam ~US$ 300 mil/ano (dobrar capacidade para isolar uma); >US$ 1 mi/ano economizado. **Pré-corte de preço de 2024 e pré-adaptive capacity moderna.** | Abstract (redireciona) | 8 |
| **Canva: MySQL → DynamoDB** | [From Zero to 50 Million Uploads per Day](https://www.canva.dev/blog/engineering/from-zero-to-50-million-uploads-per-day-scaling-media-at-canva/), 29/11/2022 | Migrações de até 6 semanas com gh-ost; RDS perto de 16 TB; 25 bi+ mídias; migração viva com leitura dupla. | Lido | 8, 17 |
| **Canva: contagem → OLAP** | [Scaling to Count Billions](https://www.canva.dev/blog/engineering/scaling-to-count-billions/), 12/04/2024 | MySQL dobrando a cada 8–10 meses; DynamoDB só para eventos brutos; Snowflake + DBT: pipeline >1 dia → <1 h; −50% dos dados guardados. | Lido | 12, 16 |
| **Instagram Rocksandra** | [Open-sourcing a 10x reduction in Cassandra tail latency](https://instagram-engineering.com/open-sourcing-a-10x-reduction-in-apache-cassandra-tail-latency-d64f86b43589), 2018 | Motor RocksDB no Cassandra; p99 60 → 20 ms. | Abstract | 3, 9 |
| **Prime Day / DynamoDB** | [2023](https://aws.amazon.com/blogs/aws/prime-day-2023-powered-by-aws-all-the-numbers/), [2024](https://aws.amazon.com/blogs/aws/how-aws-powered-prime-day-2024-for-record-breaking-sales/), [2025](https://aws.amazon.com/blogs/aws/aws-services-scale-to-new-heights-for-prime-day-2025-key-metrics-and-milestones/), [2026](https://aws.amazon.com/blogs/aws/all-the-numbers-amazon-prime-day-2026-powered-by-aws/), AWS News Blog | Pico: 126 mi req/s (2023), 146 mi (2024), 151 mi (2025); 2026: "over 59 trillion requests" no total (sem pico no trecho). 2021: 89,2 mi (paper ATC 2022). AWS medindo a si mesma. | Abstract (corpo não carregou) | 2, 8 |
| **Sentry: wraparound** | [Transaction ID Wraparound in Postgres](https://blog.sentry.io/transaction-id-wraparound-in-postgres/), David Cramer, 23/07/2015 | Fora "most of the US working day"; autovacuum não terminou; truncaram a tabela. | Lido | 10 |
| **Mandrill: wraparound** | [What We Learned from the Recent Mandrill Outage](https://mailchimp.com/what-we-learned-from-the-recent-mandrill-outage/), Eric Muntz, 26/03/2019 | Risco visto em nov/2018 e deixado no backlog; VACUUM estimado em até 40 dias; ~40,5 h até a resolução; reembolso de 6 semanas de compras. | Lido | 10, 17 |
| **GitLab: backup** | [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/), 10/02/2017 | Diretório do primário apagado (~300 GB); ~6 h de dados perdidos (≥5.000 projetos, 5.000 comentários, ~700 usuários); pg_dump 9.2 × PG 9.6, alerta barrado por DMARC; snapshot LVM de 6 h, ~18 h fora; ninguém era dono do teste de restore. | Lido | 14 |
| **Heap: JSONB** | Ver artigo 6 | 584 s × ~300 ms; −30% de disco. | Lido | 4, 6 |
| **Cloudflare: ClickHouse** | [HTTP Analytics for 6M requests per second using ClickHouse](https://blog.cloudflare.com/http-analytics-for-6m-requests-per-second-using-clickhouse/), 06/03/2018 | Aposentaram Postgres "RollupDB" e Citus de 12 nós; 36 nós ClickHouse; 273,93 PiB → 18,52 PiB/ano (~US$ 28 mi → 1,9 mi). | Lido | 12 |
| **Uber: logs em ClickHouse** | [Fast and Reliable Schema-Agnostic Log Analytics](https://www.uber.com/blog/logging/), 19/02/2021 | ELK → ClickHouse; >80% das consultas eram agregações; hardware "more than half" menor; ~10× de ingestão por nó. | Lido | 12, 13 |
| **Instacart: busca no Postgres** | Ver artigo 13 | Elasticsearch + FAISS → Postgres + pgvector; escrita 10× menor. | Lido | 13, 16 |
| **Nubank: Datomic** | [Datomic is available free of licensing fees](https://building.nu.com/datomic-is-available-free-of-licensing-fees/), 27/04/2023 | Datomic é o "primary transactional database" do Nubank desde 2014. Sem números de escala em fonte do Nubank. | Lido | 2 (caso brasileiro, limitado) |
| **Woovi: MongoDB** | Ver artigos 7 e 16 | Caso brasileiro de MongoDB com Change Streams. | Lido / Abstract (série 15) | 7, 16 |
| **Pinterest** | Ver série 15 | Cinco bancos com três engenheiros; voltaram a MySQL shardeado. | Lido (série 15, secundária) | 2, 16 |
| **ACIDRain / Flexcoin** | Ver artigo 5 | 22 ataques em e-commerce, 17 por transação mal delimitada. | Lido | 5 |

**Descartados:** casos de marketing do ScyllaDB (Comcast "962 para 78 nós", Kiwi.com) e posts "why teams are ditching DynamoDB" de fornecedores concorrentes. Zalando (Cassandra → DynamoDB, "2,5× o custo do Cassandra") fica fora até ler o corpo do post ([AWS Database Blog](https://aws.amazon.com/blogs/database/how-zalando-migrated-their-shopping-carts-to-amazon-dynamodb-from-apache-cassandra), Não lido).

## Jepsen 2019–2026 (bancos)

Lista lida em [jepsen.io/analyses](https://jepsen.io/analyses). Lacuna importante: **nenhuma análise nova de MongoDB (desde 4.2.6), CockroachDB, TiDB ou YugabyteDB no período**. Não usar Jepsen antigo para afirmar o estado atual desses bancos.

| Data | Sistema | Achado | Selo |
|---|---|---|---|
| 2026-10-31 | ParticleDB 1.1.4 | "Full ACID" prematuro; perda de escrita confirmada no padrão; Lost Update em serializable. | Lido (parcial) |
| 2026-03-16 | MariaDB Galera 12.1.2 | Perde transações confirmadas (flush 0); Lost Update saudável. | Lido |
| 2025-12-08 | NATS JetStream 2.12.1 | fsync a cada ~2 min com confirmação imediata. | Lido |
| 2025-06-06 | TigerBeetle 0.16.11 | Cumpriu strong serializability a partir da 0.16.30. Exemplo positivo. | Lido |
| 2025-04-29 | Amazon RDS for PostgreSQL 17.4 | Long Fork em Multi-AZ cluster (13.15 a 17.4). | Lido |
| 2024-05-15 | Datomic Pro 1.0.7075 | Operações dentro da transação em paralelo, não em série. | Lido |
| 2024-01-31 | RavenDB 6.0.2 | Lost update e leituras fraturadas em nó único saudável. | Lido |
| 2023-12-19 | MySQL 8.0.34 (+ MariaDB, RDS) | RR com lost update e write skew; RDS serializable viola. | Lido |
| 2020-12-23 | Scylla 4.2-rc3 | LWT com split-brain (corrigido na 4.2). | Lido |
| 2020-06-12 | PostgreSQL 12.3 | G2-item em Serializable (corrigido em 13/08/2020). | Lido |
| 2020-05-15 | MongoDB 4.2.6 | Sem SI com snapshot+majority; corrigido na 4.2.8. | Lido |
| 2020-01-30 | etcd 3.4.3 | KV correto; locks sem exclusão mútua. | Lido |
| 2019 | YugaByte DB 1.1.9 e 1.3.1, TiDB 2.1.7 | Só listados. | Não lido |

---

## Análise crítica: onde a sabedoria convencional está errada ou velha em 2026

- **"SQL ou NoSQL" envelheceu como pergunta.** Stonebraker e Pavlo (lido) documentam a convergência: NoSQL ganhou SQL (PartiQL, CQL, SQL no Atlas), SQL ganhou JSON, e em 2026 o "MongoDB" virou também uma interface que roda sobre Postgres (DocumentDB 1.0 na Linux Foundation, Azure DocumentDB, FerretDB). A diferença real está no motor de armazenamento, no modelo de distribuição, na consistência padrão e na operação. **Análise própria:** a série deve ensinar a perguntar "qual contrato e qual fatura", não "qual família".
- **"MongoDB não tem transação" e "MongoDB perde dados" são mitos velhos.** Transação multidocumento existe desde 4.0/4.2 e `w:majority` é padrão desde a 5.0. O Jepsen 4.2.6 (2020) é histórico. O que continua verdadeiro: transação com limite de vida, custo e não substitui modelagem; read padrão `local`. E falta Jepsen recente para afirmar que hoje está tudo certo.
- **"Postgres não serve para documento" está errado; "JSONB resolve tudo" também.** Heap (lido) e TOAST mostram o custo: sem estatística por chave, update de documento grande reescreve tudo. O meio-termo saudável: colunas para o que é consultado em quase toda linha, JSONB para atributos esparsos. Guardian (abstract) é o caso de que a troca funciona quando o modelo é de documento e o problema é operação.
- **"NoSQL escala, relacional não" é a mais desmentida pelos casos.** Figma, Notion, Instagram, GitHub (5,5 mi queries/s em MySQL) e Shopify escalaram relacional; quem saiu (Discord do MongoDB, Canva do MySQL) saiu por uma dor medida e específica. Mas o custo é real e de gente: Figma ~9 meses para a primeira tabela; Notion diz "faça o sharding mais cedo".
- **A história da Uber é contada pela metade.** O post de 2016 vira argumento "MySQL > Postgres", mas a Uber saiu de um Postgres 9.2 antigo, com updates em colunas indexadas, para um key/value próprio sobre InnoDB (Schemaless, depois Docstore com Raft). Winand e Haas (lidos) mostram isso. Replicação lógica nativa chegou no PG 10 e o HOT existe desde o 8.3 (**não verificado nesta rodada**: conferir notas de versão). O argumento de amplificação de escrita continua válido para essa carga.
- **"Sob demanda é o padrão seguro no DynamoDB" e as contas antigas.** O corte de 50% de nov/2024 mudou as contas da maioria dos posts. Mesmo assim, com tráfego constante o provisionado sai ~3,5× mais barato; o sob demanda só ganha abaixo de ~29% de ocupação média. E "single-table sempre" virou "multi-table para começar" na própria AWS.
- **"Open source" deixou de ser um rótulo seguro.** Em dois anos: ScyllaDB fechou (dez/2024), CockroachDB matou o Core (nov/2024), TimescaleDB guarda os recursos-chave na TSL, MongoDB segue SSPL, Elastic voltou com AGPL, Azure aposenta o Citus gerenciado. **Análise própria:** a série deve tratar licença como risco de saída (quem pode oferecer como serviço, quem pode fazer fork), não como questão moral; e repetir a tese da série 14: a licença quase nunca decide, mas às vezes fecha uma porta.
- **"SQL distribuído é exótico" envelheceu; "é Postgres" também está errado.** DSQL ganhou FK, sequences e PL/pgSQL em 2026, mas continua com isolamento fixo, OCC com retry e 3.000 linhas por transação. Spanner tem edição barata (100 PU ~US$ 66/mês). O custo escondido é retry na aplicação e chave sem hotspot.
- **"O serviço gerenciado garante o que o motor garante" é falso.** Jepsen 2025 achou Long Fork no RDS PostgreSQL Multi-AZ cluster que o Postgres comum não tem; o RDS MySQL serializable viola serializabilidade. Ler a análise do serviço, não só a do motor.
- **"Repeatable read" não é um nome confiável.** No Postgres é snapshot isolation; no MySQL é mais fraco que isso e deixa passar lost update (Jepsen 2023). E o ACIDRain mostra que a maioria dos bugs reais vem da transação mal delimitada, não do nível. Restrição no banco (UNIQUE, EXCLUDE) continua sendo a defesa mais barata.
- **"Réplica é backup" continua sendo o erro que mais custa.** GitLab 2017 e o SRE Book; e o risco operacional que mais tira Postgres do ar nos casos públicos não é falta de CPU, é o wraparound de XID (Sentry, Mandrill, Notion).
- **Fontes secundárias estão velhas no que importa.** PostgreSQL 19 saiu em 19/11/2026; MongoDB 9.0 em 29/09/2026; DuckDB 2.0 quebrou compatibilidade de arquivo; pgvector chegou à 1.0 em 08/12/2026. Artigo que diga "Postgres 17 é a versão atual" ou "DSQL não tem FK" nasce errado.
- **Casos brasileiros são escassos.** Nubank (Datomic, sem números) e Woovi (MongoDB) são o que há em fonte primária. **Análise própria:** usar casos do autor onde couber, sem dados de terceiros.
- **Limites desta curadoria:** a leitura foi feita por agentes com ferramenta de extração; papers clássicos (Berenson, Adya, Cahill, Dynamo, Spanner, Aurora) foram lidos só pelo resumo; Guardian, Instagram, Segment e Prime Day não abriram (Abstract); preços da AWS saíram da Price List API, não da página humana. Antes de cada artigo, reler as fontes Abstract que sustentam número.

## Pendências de leitura antes de escrever

1. Guardian 2018 no original (o site recusou a ferramenta): duração da queda, custo, tempo de migração.
2. Instagram 2012 (sharding e IDs) e Segment 2017 no original.
3. Notas de versão do PG 8.3 (HOT) e PG 10 (replicação lógica) para fechar a resposta à Uber.
4. MongoDB: subpáginas de validação (`validationLevel`, `validationAction`) e de padrões de modelagem (arrays sem limite); custo de update de campo no WiredTiger.
5. Cassandra: conferir `tombstone_failure_threshold` no cassandra.yaml.
6. RDS: faixa de retenção de backup (0 a 35 dias) e se o Extended Support cobra a standby do Multi-AZ. **Resolvida (19/12/2026):** cobra todas as instâncias do Multi-AZ e qualquer réplica de leitura numa versão vencida ([página de preços do RDS PostgreSQL](https://aws.amazon.com/rds/postgresql/pricing/); a doc [Extended Support charges](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/extended-support-charges.html) só cita a espera). Retenção de backup não conferida nesta rodada.
7. Rick Houlihan (re:Invent), ProxySQL, Barman e WAL-G, backup contínuo do Atlas, custo de tráfego entre AZs, Google Cloud "Choose a database", YugabyteDB.
8. Sumário da DDIA 2ª edição (capítulos de armazenamento, transações e particionamento) para citar capítulo certo.
9. A mudança do calendário de minor releases do PostgreSQL anunciada em 11/12/2026.
10. Preços de novo na véspera de cada publicação (CockroachDB está inconsistente entre página e documentação).
