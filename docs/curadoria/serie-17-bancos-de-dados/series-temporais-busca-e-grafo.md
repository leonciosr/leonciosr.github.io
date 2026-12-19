# Séries temporais, busca e grafo: os bancos de nicho (série 17, artigo 14)

Dossiê de apoio ao artigo `src/content/blog/series-temporais-busca-e-grafo.mdx`. Complementa a seção 13 de `00-referencias.md`. Pesquisa em 19/12/2026, com leitura delegada a três agentes de busca (séries temporais, busca e vetores, grafo) e conferência direta dos posts do Discord e da Ironclad. Preços em US$, lista, sob demanda, us-east-1 quando a página indica região.

Selos: **Lido** (página aberta e lida nas partes usadas), **Abstract** (só resumo, trecho de busca, cópia secundária ou leitura parcial), **Não lido**, **Lido (série 15)** ou **Lido (dossiê vizinho)** (lido para outro artigo, não relido nesta rodada).

## Fronteira com os artigos vizinhos

- `postgres-para-quase-tudo` (série 15) fica com o lado de **ficar**: FTS em português, pg_trgm, pgvector com números da Percona, Instacart, cache. Este artigo trata **de quando sair** e só linka aqueles números.
- `outbox-e-cdc` (série 9) fica com o mecanismo da sincronia, inclusive a armadilha do "maior número já publicado"; aqui ela aparece só pelo caso Ironclad e com link.
- `transacional-ou-analitico` fica com ClickHouse como destino analítico; aqui entra só como armazenamento de série temporal e telemetria.
- `fatura-de-observabilidade-cardinalidade-e-amostragem` (série 23) fica com a fatura do fornecedor de observabilidade; aqui a cardinalidade aparece como modo de falha do banco de séries.

## Fontes

### Séries temporais

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| TimescaleDB, versão | [Releases](https://github.com/timescale/timescaledb/releases) | 2.32.3 de 10/12/2026 é a mais recente. | Lido |
| TimescaleDB, edições | [Editions](https://www.tigerdata.com/docs/about/latest/timescaledb-editions) | Apache 2 Edition × Community (TSL, hoje "Tiger Data License"). Só na TSL: columnstore/hypercore (compressão), continuous aggregates, `add_retention_policy`, jobs, SkipScan. TSL: "cannot sell TimescaleDB Community Edition as a service". | Lido |
| Timescale → Tiger Data | [Newsroom](https://www.tigerdata.com/newsroom/timescale-becomes-tiger-data-defining-a-new-standard-as-the-fastest-postgresql-platform-for-modern-applications) | 17/06/2025; nuvem vira Tiger Cloud; projeto segue TimescaleDB. | Abstract |
| TimescaleDB no RDS | [Extensões do RDS](https://docs.aws.amazon.com/AmazonRDS/latest/PostgreSQLReleaseNotes/postgresql-extensions.html) | `timescaledb` ausente nas tabelas do PG 16 ao 19 (página truncada antes do 15). Aurora não conferido. | Lido (parcial) |
| Tiger Cloud, preço | [Pricing](https://www.tigerdata.com/pricing), 19/12/2026 | Performance "compute starts at $30/month"; Fluid (prévia) a partir de US$ 39, armazenamento 0,16/GiB-mês; só teste de 30 dias, sem plano grátis permanente. | Lido |
| Compressão | [Basic compression](https://tigerdata.com/docs/build/how-to/basic-compression) | "typically" 90 a 98% (fornecedor; depende de ordem e `segmentby`). | Abstract |
| InfluxDB 3, GA | [Blog](https://www.influxdata.com/blog/influxdb-3-oss-ga), [BusinessWire](https://www.businesswire.com/news/home/20250415573560/en) | Core e Enterprise GA em 15/04/2025; Core MIT/Apache. | Abstract |
| InfluxDB 3 Core, limites | [Query](https://docs.influxdata.com/influxdb3/core/get-started/query/), [Databases](https://docs.influxdata.com/influxdb3/core/admin/databases/) | "limits query time ranges to approximately 72 hours"; até 5 bancos, 2.000 tabelas, 500 colunas por tabela; banner "InfluxDB 3.12 is now available". Limite real por arquivos Parquet (`query-file-limit`, padrão 432, segundo fórum e doc da AWS). | Lido (file limit: Abstract) |
| InfluxDB 3, cardinalidade | [Architecture overview](https://www.influxdata.com/learn/architecture-overview-of-influxdb-3/) | "no cardinality limits" no motor Arrow/DataFusion/Parquet (fornecedor). | Abstract |
| Flux | [Future of Flux](https://docs.influxdata.com/flux/v0/future-of-flux/) | Em manutenção, não suportado no InfluxDB 3. | Abstract |
| Prometheus | [Releases](https://github.com/prometheus/prometheus/releases), [Storage](https://prometheus.io/docs/prometheus/latest/storage/), [Naming](https://prometheus.io/docs/practices/naming/) | 3.17.0 (dez/2026). Armazenamento local "not clustered or replicated", retenção padrão `15d`. Cada combinação de rótulos é uma série; não usar IDs de usuário. | Lido |
| Mimir | [Releases](https://github.com/grafana/mimir/releases), [Mimir 3.0](https://grafana.com/blog/2025/11/03/grafana-mimir-3-0-release-all-the-latest-updates/), [ingest storage](https://grafana.com/docs/mimir/latest/get-started/about-grafana-mimir-architecture/about-ingest-storage-architecture/) | 3.2.7 (30/11/2026); 3.0 em 03/11/2025 com ingest storage (Kafka) como arquitetura preferida; AGPL-3.0. Limite de séries por tenant: erro "per-user series limit of 150000 exceeded" em [discussão](https://github.com/grafana/mimir/discussions/3130). | Lido (licença e 150 mil: Abstract) |
| AMP, preço | [Pricing](https://aws.amazon.com/prometheus/pricing/), 19/12/2026 | US$ 0,90 por 10 milhões de amostras (primeiros 2 bilhões); armazenamento 0,03/GB; consulta 0,10 por bilhão de amostras. Faixas seguintes não lidas. | Lido (parcial) |
| Caso Cloudflare | [How Cloudflare runs Prometheus at scale](https://blog.cloudflare.com/how-cloudflare-runs-prometheus-at-scale/), 03/03/2023 | 916 instâncias, ~4,9 bilhões de séries; `sample_limit` falha o scrape inteiro, patch para ignorar o excesso; teto global de séries no TSDB. | Lido |
| Caso Tesla | [ClickHouse blog](https://clickhouse.com/blog/how-tesla-built-quadrillion-scale-observability-platform-on-clickhouse), 09/07/2025 | Prometheus não escala horizontalmente; teste de 1 bilhão de linhas/s por 11 dias; suíte que compara PromQL no Prometheus e no Comet. Blog do fornecedor, sem custo. | Lido |
| Caso Netflix | [TimeSeries Abstraction](https://netflixtechblog.com/introducing-netflix-timeseries-data-abstraction-layer-31552f6326f8), 08/10/2024 | Cassandra + Elasticsearch; pico ~15 mi eventos/s; fatias de tempo por tabela; TTL por linha descartado por lápides; não é TSDB geral nem usado para métricas. Lido por cópia sindicada (original 403). | Abstract |

### Busca e vetores

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Elastic AGPL | [Elasticsearch is open source, again](https://www.elastic.co/blog/elasticsearch-is-open-source-again), 29/08/2024 | AGPL como terceira opção, ao lado de ELv2 e SSPL. | Lido |
| Elasticsearch, versão | [Release notes](https://www.elastic.co/docs/release-notes/elasticsearch) | 9.6.0 no topo, sem data. | Lido (sem data) |
| Quase tempo real | [Near real-time search](https://www.elastic.co/docs/manage-data/data-store/near-real-time-search) | Refresh a cada segundo, só em índices com busca nos últimos 30 s. | Lido |
| Mapeamento e reindex | [Update mappings](https://www.elastic.co/docs/manage-data/data-store/mapping/update-mappings-examples), [Aliases](https://www.elastic.co/docs/manage-data/data-store/aliases) | Não muda tipo de campo existente: novo índice e reindex; troca de alias atômica. | Lido |
| Quórum | [Quorums](https://www.elastic.co/docs/deploy-manage/distributed-architecture/discovery-cluster-formation/modules-discovery-quorums) | Maioria da configuração de voto; com 3 ou 4 elegíveis tolera 1 fora; com 2 ou menos, todos precisam estar de pé. | Lido |
| OpenSearch | [LF anuncia a fundação](https://linuxfoundation.org/press/linux-foundation-announces-opensearch-software-foundation-to-foster-open-collaboration-in-search-and-analytics), 16/09/2024; [AWS 3.5](https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-opensearch-service-version-3-5) | Fundação na Linux Foundation; AWS com 3.5 em 18/03/2026. Licença Apache 2.0 não relida. | Abstract |
| OpenSearch, preço | [Pricing](https://aws.amazon.com/opensearch-service/pricing/); tabela de 3 × r7g.large.search do artigo `postgres-para-quase-tudo` (Price List API, 11/12/2026) | Serverless US$ 0,24/OCU-h, mínimo 2 OCU ≈ US$ 350; produção 3 nós ≈ US$ 426. | Lido / Lido (série 15) |
| ParadeDB | [GitHub](https://github.com/paradedb/paradedb), [réplica lógica](https://www.paradedb.com/docs/operate/deploy/logical-replication/getting-started) | Community AGPL-3.0; roda ao lado de RDS, Aurora, Cloud SQL etc. como réplica lógica, exige PG 17+. Outra página indicaria que é recurso Enterprise (divergência). | Lido (Enterprise: Abstract) |
| pg_textsearch | [pgsql-announce](https://www.postgresql.org/about/news/pg_textsearch-v10-3264/) | BM25, licença PostgreSQL, 1.0 em abr/2026. | Lido (série 15) |
| pgvector 1.0 | [CHANGELOG](https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md) | 08/12/2026: busca iterativa ligada por padrão no HNSW, I/O assíncrono, sem PG 13 e 14. | Lido |
| pgvectorscale | [GitHub](https://github.com/timescale/pgvectorscale) | StreamingDiskANN e SBQ; licença PostgreSQL; números contra Pinecone são do fornecedor. | Lido |
| S3 Vectors | [GA](https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-s3-vectors-generally-available), 02/12/2025 | Até 2 bilhões de vetores por índice, consultas pouco frequentes abaixo de 1 s, custo até 90% menor (fornecedor). Preço por consulta e GB só em fontes secundárias. | Lido (preço: Abstract) |
| Mercado vetorial | The Information e Calcalist (ago–nov/2025) | Pinecone teria avaliado venda. Fora do texto: só manchete e paywall. | Abstract |
| Caso Discord | [How Discord Indexes Trillions of Messages](https://discord.com/blog/how-discord-indexes-trillions-of-messages), Vicki Niu, 24/04/2025 | Ver análise abaixo. | Lido |
| Caso Figma, latência | [The search for speed in Figma OpenSearch](https://www.figma.com/blog/the-search-for-speed-in-figma-opensearch/), 10/10/2024 | 8 ms era a média por shard; aplicação via ~150 ms e p99 perto de 1 s; shards 450 → 180; índice −50% e depois −90%; latência −60%, custo −50%+. | Lido |
| Caso Figma, IA | [The infrastructure behind AI search in Figma](https://www.figma.com/blog/the-infrastructure-behind-ai-search-in-figma/), 15/10/2024 | OpenSearch porque já existia; atualização parcial apagava o embedding fora do `_source`; bug de réplica de segmentos corrigido pela AWS; OpenSearch como segundo maior custo. | Lido |
| Caso GitHub | [The technology behind GitHub's new code search](https://github.blog/engineering/architecture-optimization/the-technology-behind-githubs-new-code-search/), 06/02/2023 | Elasticsearch levou meses para indexar ~8 mi de repositórios; motor próprio (Blackbird); 45 mi repositórios, 115 TB → 28 TB únicos; 120 mil docs/s; reindex completo ~18 h. | Lido |
| Caso Ironclad | [Four ways a zero-downtime reindex can betray you](https://ironcladapp.com/resources/articles/four-ways-a-zero-downtime-reindex-can-betray-you), Yuntao Zhao, 20/10/2026 | Postgres + Elasticsearch, observador por change-id; troca de alias não é transacional com o resto: ponteiro de geração numa linha do Postgres, promoção com `where generation = lida`; change-id atribuído antes do commit faz o observador pular linha; pior atraso 15 s → 4 s (poll 10 s → 3 s, refresh 5 s → 1 s). | Lido |

### Grafo

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Neo4j, versão | [Release notes](https://neo4j.com/release-notes/database/) | 2026.11.0 em 10/12/2026; LTS 5.26 com patches. | Lido |
| Neo4j, licença | [LICENSE](https://raw.githubusercontent.com/neo4j/neo4j/dev/LICENSE.txt), [Operations manual](https://neo4j.com/docs/operations-manual/current/introduction/) | Community GPLv3; Enterprise acrescenta cluster e backup online. | Lido |
| AuraDB, preço | [Pricing](https://neo4j.com/pricing/), 19/12/2026 | Professional a partir de US$ 0,09/GB-h (mínimo 1 GB); Business Critical 0,20/GB-h (mínimo 2 GB). | Lido |
| Neo4j, memória | [Memory configuration](https://neo4j.com/docs/operations-manual/current/performance/memory-configuration/) | `dbms.memory.transaction.total.max` e `db.memory.transaction.max`; transação que passa é terminada sem afetar o banco; caminho de tamanho variável é grande consumidor. | Lido |
| GQL | [IEC webstore](https://webstore.iec.ch/publication/94107) | ISO/IEC 39075:2024, abril de 2024. | Abstract |
| Neptune | [Intro](https://docs.aws.amazon.com/neptune/latest/userguide/intro.html), [Pricing](https://aws.amazon.com/neptune/pricing/) | Gremlin, openCypher e SPARQL; um primário que escreve e até 15 réplicas; db.r5.large US$ 0,348/h, armazenamento 0,10/GB-mês, I/O 0,20/milhão (Standard). r6g e Serverless não renderizaram. | Lido |
| CTE recursiva | [WITH queries](https://www.postgresql.org/docs/current/queries-with.html) | `SEARCH DEPTH/BREADTH FIRST` e `CYCLE`; aviso de laço infinito. Cláusulas desde o PG 14 (conhecimento de domínio, não reconferido). | Lido |
| Apache AGE | [Release notes](https://age.apache.org/release-notes), [atas do board](https://www.apache.org/foundation/board/minutes/AGE.html), [Azure GA](https://techcommunity.microsoft.com/blog/adforpostgresql/general-availability-of-graph-database-support-in-azure-database-for-postgresql/4413894) | 1.7.0 para PG 18 (jan/2026); nov/2024 "zero commits ... since September"; fev/2025 "unsustainable", hipótese do attic; 2026 "stable", novos committers devagar. GA no Azure em 19/05/2025; ausente no RDS. | Lido |
| SQL/PGQ | [Proposta de reversão](https://www.postgresql.org/message-id/CAAKRu_bEtjWYWhYxSo0o_t3DaZYRQd5PkC0abA0g9Mp4+ovH0w@mail.gmail.com), [commit de reversão](https://www.postgresql.org/message-id/E1x3f62-00000003sxF-0zQO@gemulon.postgresql.org), [notas do PG 19](https://www.postgresql.org/docs/current/release-19.html) | Commitado em mar/2026, revertido em 07/09/2026 no REL_19_STABLE; ausente do PG 19. A matéria da InfoQ de jun/2026 ficou velha. | Lido |
| CTE × Neo4j | [joelonsql/graph-query-benchmarks](https://github.com/joelonsql/graph-query-benchmarks) | PG 15.2 × Neo4j 5.8, Pokec (1,63 mi usuários, 30,6 mi amizades), M1 Max: 3 saltos 299 ms × 819 ms (528 com índice); a partir do supernó, PG 1.782 ms e Neo4j falhou. Medição individual, sem data, sem revisão. | Lido |
| Caso Netflix | [InfoQ, Graph Abstraction](https://infoq.com/news/2026/03/netflix-graph-abstraction), 23/03/2026; [ByteByteGo](https://blog.bytebytego.com/p/how-netflix-built-a-real-time-distributed), 21/01/2026 | Sobre a abstração chave-valor (Cassandra, EVCache); 1 salto em milissegundos de um dígito, 2 saltos abaixo de 50 ms no p90, ~650 TB; troca: profundidade limitada e nó inicial obrigatório. Neo4j e Neptune avaliados e descartados (só pelo resumo). Originais deram 403. | InfoQ: Lido; descartes: Abstract |
| Caso LinkedIn | [LIquid](https://www.linkedin.com/blog/engineering/graph-systems/how-liquid-connects-everything-so-our-members-can-do-anything), 02/05/2023 | 270 bilhões de arestas, 2 mi consultas/s; PYMK de 120 para 18.000 QPS e de >1 s para <50 ms em média. | Lido |
| Caso Capacities | [Migration to Postgres](https://capacities.io/blog/migration-to-postgres), 12/01/2026 | Dgraph → Postgres (RDS): CPU imprevisível com pouco dado; banco a 1/10 do custo, −70% de infraestrutura ao ano; escrita dupla, leituras comparadas, flag por módulo. | Lido |
| Caso Trendyol | Medium (abr/2026) | Neo4j Enterprise → AGE; caminho variável ignorava índice (3 a 5 s). Fora do texto: só resumo. | Abstract |

## Análise crítica

- **O padrão dos casos contradiz a intuição.** Netflix (grafo e séries temporais) e Discord (busca) resolveram dor de escala mudando a operação e o modelo, não adotando o banco de nicho mais famoso: Netflix construiu grafo e série temporal sobre Cassandra; Discord ficou no Elasticsearch e trocou a fila e o tamanho dos clusters. O que quebrou foi a cópia (fila de indexação, cluster gigante, limite por índice), não o motor.
- **Licença é risco de primeira ordem em três dos três nichos.** TimescaleDB guarda compressão e agregados contínuos na TSL e não está no RDS; Mimir e pg_search são AGPL; Neo4j Community é GPLv3 sem cluster. O AGE quase foi para o attic em 2025: dependência de extensão pouco mantida é risco de produto.
- **Números de fornecedor dominam.** Compressão 90 a 98% (Tiger), "no cardinality limits" (Influx), Tesla (blog da ClickHouse), pgvectorscale × Pinecone. No texto, todos entram com o viés dito.
- **Lacunas:** postmortem público de explosão de cardinalidade com empresa e número (só prevenção, na Cloudflare); preço oficial do Neptune r6g e Serverless; tabela completa de faixas do AMP; versão do ParadeDB e se a réplica lógica é Enterprise; originais da Netflix.

## Discord pelas seis perguntas (base do texto)

1. **Limite:** fila de indexação em Redis descartando mensagens sob carga; clusters com mais de 200 nós cada; com 100 nós e lotes de 50 mensagens, a queda de um nó fazia ~40% dos lotes falharem (estimativa do próprio post); guildas grandes batendo no limite do Lucene de ~2 bilhões de documentos por índice; atualizar exigia tirar a busca do ar (Log4Shell).
2. **Alternativas:** o post não compara motores; ficaram no Elasticsearch.
3. **Preço aceito:** 40 clusters com milhares de índices em Kubernetes (ECK), organizados em células, papéis dedicados (3 elegíveis a master, um por zona), célula própria para guildas gigantes.
4. **Como provaram:** reindexação de todas as mensagens na migração; para as guildas gigantes, escrita dupla nos dois índices, backfill do histórico e troca da consulta só depois de confiança no novo índice. Sem rollout percentual descrito.
5. **Depois:** mediana de 500 ms para menos de 100 ms, p99 de 1 s para menos de 500 ms, o dobro de vazão de indexação, atualizações sem parar a busca, busca em todas as DMs. Sem post de revisão posterior.
6. **Tradução (análise própria):** fila durável no caminho de indexação, clusters pequenos e iguais, um plano para o teto por índice, troca por alias com escrita dupla e backfill.

## Correções após a rodada 1 (19/12/2026)

Revisão com nota 8 (Fidelidade 1, Voz 1). Aplicado:

- **Compressão:** 35 a 170 GB é a faixa cheia da promessa (98% a 90%), não "um décimo"; cabe no disco, não na memória. Acrescentado o cenário de ganho menor (50% a 90%: 170 a 850 GB).
- **`master-eligible`:** traduzido como "elegíveis a mestre", com a diferença para o nó coordenador (quórum e Discord).
- **Voz:** "série 15" virou link para `postgres-para-quase-tudo`; "que encontrei" e "Não encontrei relato posterior" viraram limite da evidência ("o post não traz revisão posterior"; "a fonte é de março de 2026").
- **ParadeDB:** três cuidados: PG 17+, índice BM25 construído na réplica (não viaja pela replicação lógica), documentação inconsistente sobre a edição (réplica lógica Enterprise ou aberta); HA e réplicas de leitura são Enterprise. O cuidado do índice veio da revisão (não relido por mim).
- **OpenSearch Serverless:** tabela diz coleção clássica com mínimo de 2 OCUs, US$ 0,24 como valor dos exemplos da AWS, coleções novas sem mínimo; OCU, gp3, p90 e p95 explicados antes da tabela.
- **Mimir:** AGPL-3.0 confirmada no [LICENSE do repositório](https://raw.githubusercontent.com/grafana/mimir/main/LICENSE) (Lido); "arquitetura preferida" virou "componente central da nova arquitetura", com link para a doc de ingest storage; "a opção aberta mais usada" virou "uma das".
- **Tese:** a frase final limitada ao grafo (Netflix e Capacities); Discord e Figma ficaram no motor de busca famoso.
- **Netflix:** links do ByteByteGo e do post da TimeSeries Abstraction; "três ordens de grandeza" virou "muito acima da escala".
- **Termos:** *shards* no Discord, AMP, AGPL na primeira citação.
- **Capacities:** "economia de 70% ao ano na infraestrutura toda".
- **Falha nova, "O dado que chega tarde":** conversão para colunar disputa locks com escrita concorrente no mesmo pedaço; carga retroativa pede pausar a política ([setup-hypercore](https://www.tigerdata.com/docs/build/columnar-storage/setup-hypercore), Lido); resumo recalculado por janela deixa dado tardio fora (mecanismo da política de refresh, conhecimento de domínio, não relido).
- **Sobreposição:** degrau do meio e sinais de busca remetem a `postgres-para-quase-tudo` (o limiar de 300 ms é dito como "o mesmo"); cenário da frota declarado como dez vezes menor que o de `cassandra-e-scylladb-escrita-em-massa`, de propósito (lá a escrita era o problema, aqui não).
- **Detalhes:** AGE "conselho chegou a avaliar o arquivamento"; passo 4 do diagrama diz que no desenho a geração 1 já saiu; benchmark do grafo datado (2023, versões antigas); InfluxDB Enterprise "preço sob consulta"; Neptune r5 marcado como geração antiga.
- **00-referencias:** linha da seção 13 que dizia "SQL/PGQ teria saído do PG 19" corrigida.

Recusado:

- **Link para o CGNAT:** fato técnico amplamente conhecido, usado como exemplo de supernó, com "é comum"; um link não muda a decisão do leitor.
- **Trocar o cenário da frota:** mantido e declarado como variação deliberada do cenário de Cassandra, porque o contraste (escrita não é o gargalo) reforça a tese.
- **"r5 ... gerações novas custam parecido ou menos (não verifiquei)":** não pus estimativa não verificada; só marquei "geração antiga".

Não verificado: preço do InfluxDB 3 Enterprise; faixas do AMP acima de 2 bilhões; Neptune r6g/r7g/Serverless; versão atual do ParadeDB; recálculo do agregado contínuo fora da janela da política (mecanismo, não relido na doc).

## Correções após a rodada 2 (19/12/2026)

Revisão com nota bruta 9 (Fidelidade 1). Aplicado:

- **Capacities (fonte relida, Lido):** o Dgraph foi escolhido porque o grafo combinava com o modelo mental do usuário; com o modo offline completo, "Capacities was much less reliant on having a graph architecture on the backend"; o problema era CPU ("unpredictably high, even with modest datasets"). O post não diz que usavam Postgres antes: "voltou" virou "saiu do Dgraph para o Postgres"; "o modelo de dados era um grafo" virou "o grafo já não era necessário".
- **Tese com o limite certo:** regra vale "abaixo da escala de uma Netflix ou de um LinkedIn"; parágrafo dividido em regra (negrito) e casos: na busca o motor ficou e quebrou a cópia; no grafo o motor pesou (LinkedIn construiu o seu, Netflix construiu sobre o KV, Capacities saiu por CPU). "Como decidir": item renomeado "Abaixo da escala gigante, prefira estender o que já opera", com a exceção do LinkedIn; fechamento: "na escala da transportadora, o motor não é o risco; a cópia é".
- **Neo4j:** a doc diz que a estimativa de memória pode superestimar em caminho variável e que a consulta encerrada pode ser reexecutada com o limite desligado; não "grande consumidora". Texto corrigido, com "ajuste o limite com medição".
- **Termos:** cardinalidade (no InfluxDB), EVCache, Gremlin/openCypher/SPARQL, Log4Shell, feature flag.
- **"Ciclo inteiro do negócio":** dito como recomendação minha; Discord (guildas gigantes) e Capacities citados só pela técnica de escrita dupla e leitura comparada.
- **Benchmark do grafo:** "sem data na página (as versões usadas são de 2023)".
- **InfluxDB:** data pelo link da BusinessWire (15/04/2025, Abstract no dossiê); "em Rust" retirado (sem fonte lida).
- **Datas não confirmadas:** SQL/PGQ sem "março de 2026" ("incorporado durante o desenvolvimento", reversão em setembro de 2026 mantida, Lida); Elasticsearch 9.6 "a mais recente nas notas, consultadas em dezembro de 2026"; Neo4j 2026.11.0 já estava sem data no texto (release notes lida pelo agente na rodada inicial; a revisão recebeu 404).
- **Baixas:** "erro que vejo" virou "na minha leitura"; CGNAT com instrução de conferir na base; Prometheus "não aguenta, sozinho, a perda do disco ou do nó"; Single-AZ sem troca automática e Multi-AZ a US$ 372; disco extra corrigido para US$ 184 (1.600 GB além dos 100 incluídos).

Recusado:

- **Meia frase comparando 100 bytes com os 200 bytes do artigo de Cassandra:** não conferi o esquema daquele artigo; a estimativa aqui já está marcada como minha, com "meça a sua".

Não verificado: data do commit original do SQL/PGQ; Neo4j 2026.11.0 na página de release notes (404 para a revisão); se o Dgraph e o modelo de grafo voltariam a ser necessários sem o modo offline (o post não diz).
