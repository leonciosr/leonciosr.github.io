# Dossiê: Redis, Valkey ou outro em 2026

Artigo: `src/content/blog/redis-valkey-ou-outro-em-2026.mdx`. Série 14 (Redis em Sistemas Distribuídos), item "Redis, Valkey ou outro em 2026" (Staff).

Pesquisa feita em 11 de dezembro de 2026. Selos como em `00-referencias.md` (Lido, Abstract, Não lido). Páginas lidas pela ferramenta de busca e devolvidas resumidas, com trechos literais conferidos, levam **Abstract**. Dados tirados direto da API do GitHub ou das listas de preço em JSON levam **Lido**.

## Licenças

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Página de licenças | [Licenses](https://redis.io/legal/licenses/), Redis | Tabela: até 7.2 BSD-3; 7.4 RSALv2 ou SSPLv1; 8.0+ RSALv2, SSPLv1 ou AGPLv3, à escolha do usuário. RediSearch, RedisJSON, RedisTimeSeries, RedisBloom passam a fazer parte do núcleo no 8, com o mesmo trilicenciamento. FAQ: quem migra do 7.4 ou usa o código sem modificar não é afetado; quem modifica e oferece como servidor de rede precisa dar o código aos usuários. Cita o CEO (2024): quem constrói solução que usa Redis sem competir com ele não é afetado. "No plans to change". Clientes oficiais (redis-py, Jedis, Lettuce, node-redis, ioredis) MIT; go-redis BSD-2; hiredis BSD-3. | Lido |
| RSALv2 | [RSALv2 Agreement](https://redis.io/legal/rsalv2-agreement/), Redis, atualizado 2023-12-30 | Limitação: não tornar a funcionalidade disponível a terceiros como serviço, nem oferecer produto cujo valor venha inteira ou principalmente do software. "Your Company" inclui entidades sob controle comum. | Lido |
| AGPLv3 | [GNU AGPL v3](https://www.gnu.org/licenses/agpl-3.0.en.html), FSF | Seção 13: se você **modificar** o programa, a versão modificada precisa oferecer o código-fonte a quem interage com ela pela rede. | Abstract (ferramenta só devolveu trecho curto e resumo) |
| Mudança de 2024 e FAQ | [Redis Adopts Dual Source-Available Licensing](https://redis.io/blog/redis-adopts-dual-source-available-licensing/), Redis, 2024-03-20 | FAQ 7: "competitive offering" inclui hospedar ou embutir o Redis numa solução vendida em concorrência com Redis Enterprise ou Redis Cloud. FAQ 20: "Hosting the products for the internal use of your organization is permitted. An organization includes its affiliates and subsidiaries." FAQ 13: admite que deixa de ser open source pela OSI. FAQ 14: "Redis OSS" é o nome das versões até 7.2. | Lido |
| AGPL no Redis 8 | [Redis is now available under the AGPLv3](https://redis.io/blog/agplv3/), Rowan Trollope, 2025-05-01 (atualizado 2026-12-02) | AGPL como opção adicional desde o 8; vector sets; Stack no núcleo; "up to 87% faster commands and 2x throughput"; diz que "AWS and Google now maintain their own fork". antirez voltou em nov/2024. | Lido |
| Valkey | [Linux Foundation Launches Valkey](https://linuxfoundation.org/press/linux-foundation-launches-open-source-valkey-community), 2024-03-28 | Fork do 7.2.4, BSD-3. | Abstract (ref. 00) |
| Dragonfly, licença atual | [LICENSE.md](https://github.com/dragonflydb/dragonfly/blob/main/LICENSE.md), DragonflyDB; commit "Switch license to Dragonfly Source Available License (DSAL) (#8739)" de 2026-11-03 | DSAL vale da versão 2.1 em diante. Uso em produção gratuito até 100 vCPUs somados em todas as instâncias (réplicas e standby contam). Acima disso, licença comercial. Pode embutir no próprio produto, mas não distribuir como banco, cache ou produto "standalone". Prevê "Usage Monitoring Tools". Lei de Israel. | Lido (via API do GitHub) |
| Dragonfly, licença anterior | Mesmo arquivo, versão anterior ao commit #8739 | BSL 1.1, data de troca 2030-11-01 para Apache 2.0; proibido oferecer como serviço ou como produto de armazenamento em memória. | Lido |

## Versões e recursos

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Datas de release | API do GitHub (`repos/redis/redis/releases`, `repos/valkey-io/valkey/releases`) | Redis 8.0 (2025-05-02), 8.2 (2025-08-04), 8.4 (2025-11-18), 8.6 (2026-02-10), 8.8 (2026-05-25), 8.10 (2026-07-29), 8.12 (2026-11-22); patch 8.12.2 em 2026-12-08. Valkey 8.0 (2024-09-15), 8.1 (2025-03-31), 9.0 (2025-10-21), 9.1 (2026-05-19), 9.2 (2026-11-19); patch 9.2.2 em 2026-12-09. | Lido |
| Novidades do Redis 8.x | [What's new?](https://redis.io/docs/latest/develop/whats-new/), Redis | 8.6: idempotência em Streams, despejo por LRM, detecção de chave quente. 8.8: tipo Array, `INCREX`. 8.10: compact hashes, backup incremental. 8.12: bitmaps comprimidos, `SEXPIRE`, `BLESS`. | Lido |
| `HGETDEL` e `MSETEX` no Redis | [MSETEX](https://redis.io/docs/latest/commands/msetex/) (`since: 8.4.0`); HGETDEL desde 8.0.0 (conferido pelo revisor) | Existem nos dois; no Valkey desde o 9.1. | Lido (MSETEX) / Abstract (HGETDEL) |
| Redis 8.4 | [Release notes 8.4](https://redis.io/docs/latest/operate/oss_and_stack/stack-with-enterprise/release-notes/redisce/redisos-8.4-release-notes/) | `CLUSTER MIGRATION`, `FT.HYBRID`, `DELEX`/`DIGEST`/extensões do `SET`. | Abstract |
| Valkey 9.0 | [Introducing Valkey 9](https://valkey.io/blog/introducing-valkey-9/), Kyle Davis, 2025-10-21 | Migração atômica de slots, expiração por campo de hash, bancos numerados no cluster, `DELIFEQ`. Números do projeto sem setup: 1 bilhão de req/s em cluster de 2.000 nós; até 40% com pipeline. | Abstract |
| Valkey 9.1 | [LF press release](https://www.linuxfoundation.org/press/valkey-enhances-efficiency-security-and-modular-performance-with-9.1-release-and-new-ecosystem-integrations), 2026-05-19 | Até 10% menos memória por chave, ACL por banco, `CLUSTERSCAN`, Valkey Search 1.2 (texto, numérico, tag, vetor), GLIDE 2.4 (C#, PHP). 17 empresas apoiadoras. | Abstract |
| Módulos Valkey | API do GitHub (`orgs/valkey-io/repos`) | Repositórios oficiais ativos: valkey-search, valkey-json, valkey-bloom, valkey-ldap, valkey-bundle (BSD-3); valkey-glide (Apache-2.0). Nenhum de séries temporais na organização. | Lido |
| Séries temporais no Valkey | busca: ccollie/valkey-timeseries | Módulo comunitário, Apache-2.0, fora da organização oficial. | Não lido |
| Comparação da Redis | [Redis vs. Valkey](https://redis.io/compare/valkey/), Redis (modificado 2026-12-11) | Compara com o **Valkey 8**: diz que falta HFE (o 9.0 tem), busca e time series; Bloom "only". Página de fornecedor e desatualizada. | Lido |
| ElastiCache versões | [Engine versions](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/supported-engine-versions.html), AWS | Valkey até 9.1 no ElastiCache; Redis OSS só até 7.1. 8.1: Bloom nativo, `SET IFEQ`. 8.2: vetor. 9.0: durabilidade, texto/híbrido, HFE, bancos no cluster. Tabela de suporte estendido: v4 e v5 fim do padrão 31/01/2026; v6 fim do padrão 31/01/2027, fim total 31/01/2030. | Lido |
| Troca de motor | [Cross-engine upgrade](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/VersionManagement.HowTo.cross-engine-upgrade.html), AWS | Valkey "drop-in replacement for Redis OSS 7"; troca no lugar, mesmo endpoint, failover de segundos (30 a 60 s se vier de versão anterior a 5.0.6). Volta só de Valkey 7.2 para Redis OSS 7.1. | Lido |
| Migração fora da AWS | [Migration from Redis to Valkey](https://valkey.io/topics/migration/), Valkey | RDB/AOF do Redis OSS até 7.2 compatíveis; "RDB files produced by Redis CE 7.4 and later are not compatible". Métodos: físico, replicação, chave a chave. Nada sobre Redis 8. | Abstract |
| Versão no INFO | [INFO](https://valkey.io/commands/info), Valkey; [issue GitLab 589642](https://gitlab.com/gitlab-org/gitlab/-/issues/589642) | `redis_version` traz a versão do Redis com que o Valkey é compatível (7.2.4); a real está em `valkey_version`; `server_name:valkey`. Cliente Ruby mostrou 7.2.4 num Valkey 7.2.11. | Abstract |

## Desempenho (todos com ressalva de quem rodou)

| Fonte | O que diz | Selo |
|---|---|---|
| [Valkey turns one](https://www.gomomento.com/blog/valkey-turns-one-how-the-community-fork-left-redis-in-the-dust), Khawaja Shams, Momento, 2025-05-07 | c8g.2xlarge (8 vCPU), valkey-benchmark, 6 I/O threads, IRQs fixadas, valores de 1 KB. Valkey 8.1.1: 999,8 mil SET/s; Redis 8.0: "729.4" (provável 729,4 mil). Diz +37% SET e +16% GET. A Momento vende serviço sobre Valkey; a linha de comando usa imagem 8.0.1. | Abstract |
| Anúncio do Redis 8 (acima) | "up to 87% faster commands", comparação com as versões anteriores do próprio Redis. | Lido |
| Busca: vídeo de Anton Putra, Redis 8.6 × Valkey 9.0 | Resumo de terceiros diz Redis à frente em vazão. | Não lido |
| [Dragonfly README](https://github.com/dragonflydb/dragonfly) | "25X more throughput"; "Fully compatible" e, mais abaixo, "~185 Redis commands (roughly equivalent to Redis 5.0 API)". memtier em c6gn.16xlarge. | Lido (via API do GitHub) |

## Serviços gerenciados e preços

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| ElastiCache preços | [Lista JSON us-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonElastiCache/current/us-east-1/index.json), publicada 2026-12-10 | t4g.small: Valkey 0,0256, Redis OSS 0,032 US$/h. r7g.large: 0,1752 × 0,219. r7g.xlarge: 0,3496 × 0,437. Serverless: dados 0,084 × 0,125 US$/GB-h; ECPU 0,0023 × 0,0034 US$/milhão. Suporte estendido Redis OSS r7g.large: +0,175 (anos 1-2), +0,35 (ano 3). Durabilidade síncrona r7g.large +0,0315. | Lido |
| MemoryDB preços | [Lista JSON us-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonMemoryDB/current/us-east-1/index.json), publicada 2026-09-11 | db.r7g.large: Valkey 0,2163, Redis OSS 0,309 US$/h. Dados escritos: Redis OSS 0,20 US$/GB; Valkey grátis até 10 TB/mês, depois 0,04. | Lido |
| Suporte estendido | [Extended Support charges](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/extended-support-charges.html), AWS | Cobrança adicional; prêmio do ano 1 = 80% do preço sob demanda; desconto de reserva não se aplica. | Lido |
| ElastiCache Valkey lançamento | [Announcing ElastiCache for Valkey](https://aws.amazon.com/about-aws/whats-new/2024/10/amazon-elasticache-valkey), 2024-10 | 20% menos em nós, 33% menos em serverless; mínimo serverless 100 MB (Redis OSS 1 GB); a partir de US$ 6/mês. | Abstract |
| Valkey 9.0 no ElastiCache | [What's new](https://aws.amazon.com/about-aws/whats-new/2026/05/valkey-amazon-elasticache/), 2026-05-05 | Busca de texto e híbrida, HFE, multi-DB; motor recomendado. | Abstract |
| Vetor no ElastiCache | [Announcing vector search](https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-elasticache-vector-search), 2025-10-13 | Valkey 8.2, nós, sem custo adicional. | Abstract |
| Azure | [What is Azure Managed Redis?](https://learn.microsoft.com/en-us/azure/redis/overview), atualizado 2026-11-17; [Retirement FAQ](https://learn.microsoft.com/azure/azure-cache-for-redis/retirement-faq), atualizado 2026-08-18 | Baseado no Redis Enterprise; Redis 7.4 padrão, 8.2 em preview (só instâncias novas). Azure Cache for Redis: Enterprise sai em 31/03/2027; Basic, Standard e Premium em 30/09/2028. Clusterizado por padrão. | Lido |
| Google | [Memorystore for Valkey pricing](https://cloud.google.com/memorystore/docs/valkey/pricing); [CUDs](https://docs.cloud.google.com/memorystore/docs/valkey/cuds); blog de GA do 9.0 (2026-03, versão japonesa) | Preço por nó e região; desconto por compromisso de 20% (1 ano) e 40% (3 anos); versões 7.2, 8.0, 9.0 e 9.1 em Preview (desde 27/07/2026, segundo o revisor). Google mantém também o Memorystore for Redis Cluster (Redis 7.2 e anteriores); não achei recomendação de Valkey do Google. | Não lido (página de preço não carregou; dados vieram do resumo da busca) |
| Redis Cloud | [Pricing](https://redis.io/pricing/), Redis | Free 30 MB; Essentials a partir de US$ 0,007/h (US$ 5/mês, 250 MB); Pro a partir de US$ 0,014/h com mínimo de US$ 200/mês. | Lido |

## Alternativas

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| KeyDB | API do GitHub (Snapchat/KeyDB) | Último release v6.3.4 em 2023-10-30; não arquivado; push em 2026-10. | Lido |
| Garnet | [README](https://github.com/microsoft/garnet), Microsoft; API do GitHub | MIT; RESP; cluster passivo (sem eleição de líder, precisa de plano de controle externo); releases frequentes (v2.2.15 em 2026-12-08). | Lido |
| Garnet gerenciado | [Azure Cosmos DB Garnet Cache](https://microsoft.github.io/garnet/docs/azure/overview) | Private preview ampliada; subconjunto de comandos; valor máximo 32 MB. | Abstract |
| GLIDE | [valkey-glide](https://github.com/valkey-io/valkey-glide) | Núcleo em Rust; Java, Python, Node, Go; C# e PHP no 2.4. | Abstract |

## Análise crítica

- **Correção da revisão (rodada 1):** `HGETDEL` e `MSETEX` não são exclusivos do Valkey; a afirmação sobre subsidiárias foi corrigida pela FAQ 20; a recomendação de Valkey vale com força para a AWS e só como inferência para o Google.
- **O mito mais comum é o da licença.** Para quem só usa (cache, fila, coordenação dentro do próprio produto), nenhuma das licenças do Redis 8 morde, e no serviço gerenciado a licença é problema do provedor. Quem decide de fato é o provedor de nuvem: a AWS parou no Redis OSS 7.1 e todo recurso novo do ElastiCache desde 2024 saiu só para Valkey; a Azure foi para o Redis Enterprise. Análise própria.
- **A divergência é o custo real e cresce a cada release.** Cada versão nova dos dois acrescenta comandos com nomes diferentes para a mesma ideia (`DELEX` × `DELIFEQ`, `CLUSTER MIGRATION` × `CLUSTER MIGRATESLOTS`), e o RDB já não é intercambiável desde o 7.4. A API do 7.2 é o contrato comum. Análise própria.
- **Benchmarks: nenhum independente e sério encontrado.** O da Momento tem conflito de interesse e um erro de unidade; o do Redis compara consigo mesmo. A conclusão honesta é que, para a maioria das cargas, a diferença entre os dois não é o gargalo.
- **A troca de licença do Dragonfly (novembro de 2026) é a lição mais nova** sobre software "disponível para ver o código": o fornecedor pode apertar os termos em versões futuras, e o limite de 100 vCPUs conta réplicas.
- **Não verificado:** compatibilidade de RDB do Redis 8 lendo arquivos do Valkey 8+/9; preços do Memorystore e do Azure Managed Redis; compatibilidade de consultas `FT.*` entre valkey-search e Redis Query Engine; se Valkey 9.2 trouxe recurso relevante (só a data foi confirmada).
