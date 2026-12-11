# Dossiê: Kafka, parte 1: o log e os consumer groups

Artigo: `src/content/blog/kafka-parte-1-log-e-consumer-groups.mdx` (série 9, nível S+). Pesquisa em 11 dez. 2026. Selos conforme `docs/curadoria/README.md`. Complementa as linhas de Kafka do `00-referencias.md`. A leitura foi feita por ferramenta que extrai o texto e responde perguntas; antes de citar entre aspas, conferir o trecho literal.

## Versões (conferir na véspera de publicar)

| Fonte | O que diz | Selo |
|---|---|---|
| [Downloads](https://kafka.apache.org/community/downloads/), Apache Kafka | 4.4.0 em 22 out. 2026; 4.3.2 em 23 out. 2026; 4.2.2 em 29 set. 2026; 3.9.2 em 21 fev. 2026. | **Lido** (primeira metade da página) |
| [Anúncio do 4.0.0](https://kafka.apache.org/blog/2025/03/18/apache-kafka-4.0.0-release-announcement/), 18 mar. 2025 | Primeira versão "entirely without Apache ZooKeeper"; KIP-848 em GA, ligado no servidor, cliente opta com `group.protocol=consumer`; filas em acesso antecipado; clientes Java 11, broker Java 17; KIP-896 remove versões antigas de protocolo. | **Lido** |
| [Anúncio do 4.1.0](https://kafka.apache.org/blog/2025/09/04/apache-kafka-4.1.0-release-announcement/) | Filas (KIP-932) em preview; KIP-1101 deixa a atribuição ciente de rack mais econômica em memória. | **Lido** |
| [Anúncio do 4.4.0](https://kafka.apache.org/blog/2026/10/22/apache-kafka-4.4.0-release-announcement/), 22 out. 2026 | Share groups com DLQ (KIP-1191); KIP-1299 no `kafka-producer-perf-test`; ferramentas de controlador. | **Abstract** (via resultado de busca) |
| [Supported Kafka versions](https://docs.aws.amazon.com/msk/latest/developerguide/supported-kafka-versions.html), Amazon MSK | MSK chega à 4.2.x (15 jul. 2026), Standard e Express; KIP-932 ainda não nas Express; 3.9 última com ZooKeeper e KRaft, recomendada, suporte estendido de 2 anos; ELR ligado por padrão na 4.1; KIP-392 desde 2.4.1 (`client.rack` + `RackAwareReplicaSelector`). | **Lido** |

## Armazenamento e replicação

| Fonte | O que diz | Selo |
|---|---|---|
| [Design](https://kafka.apache.org/42/design/design/), Apache Kafka 4.2 | "Don't fear the filesystem"; escrita linear ~600 MB/s contra ~100 kB/s aleatória (JBOD RAID-5 de 6 discos, número antigo); page cache; escreve sem necessariamente dar flush; `sendfile` não vale com SSL; ISR e `replica.lag.time.max.ms`; commit = todas as réplicas do ISR; `min.insync.replicas` como piso; eleição não limpa desligada por padrão desde 0.11; f+1 contra 2f+1; compressão por lote, fica comprimida no log. | **Lido** (por ferramenta, seções pedidas) |
| [Broker configs 4.2](https://kafka.apache.org/42/configuration/broker-configs/) | `min.insync.replicas` 1; `unclean.leader.election.enable` false; `default.replication.factor` 1; `log.segment.bytes` 1 GiB; `log.index.interval.bytes` 4 KiB; `replica.lag.time.max.ms` 30 s; `offsets.topic.num.partitions` 50, RF 3; `log.flush.interval.messages` = máximo do long; `group.consumer.assignors` uniform,range; sessão 45 s, heartbeat 5 s. | **Lido** (primeiros 100 mil de 173 mil caracteres) |
| [Eligible Leader Replicas](https://kafka.apache.org/44/operations/eligible-leader-replicas/), 4.4 | ELR desde 4.0; ligado por padrão em clusters novos desde 4.1; "strict min ISR": high watermark não avança com ISR menor que o mínimo; `min.insync.replicas` no nível do broker é removido. | **Lido** |
| [KIP-966](https://cwiki.apache.org/confluence/display/KAFKA/KIP-966%3A+Eligible+Leader+Replicas) | Problema da "última réplica de pé" que volta de desligamento sujo sem dados. | **Lido** |
| [Call me maybe: Kafka](https://aphyr.com/posts/293-call-me-maybe-kafka), Kyle Kingsbury, 24 set. 2013 | ISR encolhido ao líder + partição de rede: 520 de 987 escritas confirmadas perdidas no teste (Kafka 0.8 em desenvolvimento). Recomendou ISR mínimo e bloquear em vez de perder. | **Lido** |
| [KRaft](https://kafka.apache.org/44/operations/kraft/), 4.4 | 3 ou 5 controladores, 2N+1; modo combinado só para desenvolvimento; quórum dinâmico (KIP-853) ou estático. | **Lido** |
| [KIP-392](https://cwiki.apache.org/confluence/display/KAFKA/KIP-392%3A+Allow+consumers+to+fetch+from+closest+replica) | Ler do seguidor mais próximo para cortar tráfego entre zonas; latência maior pela propagação do high watermark. | **Lido** |

## Produtor e consumidor

| Fonte | O que diz | Selo |
|---|---|---|
| [Producer configs 4.2](https://kafka.apache.org/42/configuration/producer-configs/) | `acks` all; `linger.ms` 5; `batch.size` 16384; `compression.type` none; níveis de zstd/lz4/gzip; sticky partitioner sem chave; particionamento adaptativo. | **Lido** |
| [KIP-1030](https://cwiki.apache.org/confluence/display/KAFKA/KIP-1030%3A+Change+constraints+and+default+values+for+various+configurations) | `linger.ms` de 0 para 5 na 4.0, por causa de enxurrada de pedidos pequenos. | **Lido** |
| [Consumer configs 4.2 e 4.4](https://kafka.apache.org/44/configuration/consumer-configs/) | `group.protocol` classic (inclusive na 4.4); estratégia padrão Range + CooperativeSticky, usa Range e permite migrar com um rolling bounce que tira o Range; auto commit 5 s; `max.poll.records` 500; `max.poll.interval.ms` 5 min; `group.instance.id`. | **Lido** |
| [Javadoc KafkaConsumer 4.4](https://kafka.apache.org/44/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html) | Posição x posição confirmada; auto commit só é pelo menos uma vez se tudo do `poll` for consumido antes do próximo; `commitAsync` não bloqueia, erros ao callback, ordem preservada; commit no `onPartitionsRevoked`; consumidor não é thread-safe. | **Lido** |
| [Consumer Rebalance Protocol](https://kafka.apache.org/44/operations/consumer-rebalance-protocol/), 4.4 | KIP-848 sem barreira global; assignors no servidor (uniform padrão, range); limites (sem assignor de cliente, rack-aware incompleto); upgrade online; cronograma KIP-1274: 5.0 padrão consumer, 6.0 só consumer no cliente (esperado). | **Lido** |
| [Introducing KIP-848](https://www.confluent.io/blog/kip-848-consumer-rebalance-protocol/), Jonathan Lacefield (Confluent), 3 jun. 2025 | Tabela eager x cooperativo x KIP-848 (fetch, commit, quem é afetado). Sem números de benchmark. | **Lido** (fornecedor) |
| [KIP-345](https://cwiki.apache.org/confluence/display/KAFKA/KIP-345%3A+Introduce+static+membership+protocol+to+reduce+consumer+rebalances) | Membro estático reinicia dentro da sessão e recebe a mesma atribuição sem rebalanceamento; "state persistence" acima de "liveness"; teto da sessão no broker 30 min. | **Lido** |
| [CooperativeStickyAssignor](https://kafka.apache.org/44/javadoc/org/apache/kafka/clients/consumer/CooperativeStickyAssignor.html) | Mesma lógica sticky com protocolo cooperativo; todos os membros precisam suportá-lo. | **Lido** |

## Dimensionamento

| Fonte | O que diz | Selo |
|---|---|---|
| [How to choose the number of topics/partitions](https://www.confluent.io/blog/how-choose-number-topics-partitions-kafka-cluster/), Jun Rao, 12 mar. 2015 | max(t/p, t/c); superparticionar para 1–2 anos por causa da ordem; custos: arquivos abertos, indisponibilidade, latência, memória do cliente. Números da era ZooKeeper. | **Lido** |
| [Apache Kafka Supports 200K Partitions Per Cluster](https://www.confluent.io/blog/apache-kafka-supports-200k-partitions-per-cluster/), Jun Rao, 8 nov. 2018 | 4.000 por broker e 200 mil por cluster (Kafka 1.1, ZooKeeper). | **Lido** |
| [KRaft overview](https://docs.confluent.io/platform/current/kafka-metadata/kraft.html), Confluent | Experimento de laboratório com 2 milhões de partições; failover de controlador quase instantâneo. | **Abstract** (trechos de busca) |
| [MSK best practices](https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html) | 1.000 partições (com réplicas) por `kafka.m7g.large`; RF 3, minISR ≤ RF−1 (2), RF 2 pode perder dados; CPU abaixo de 60%; grupos vazios pesam nas métricas; share groups usam 1,5× a 2× CPU. | **Lido** |

## Monitoração e erros

| Fonte | O que diz | Selo |
|---|---|---|
| [Monitoring](https://kafka.apache.org/44/operations/monitoring/), 4.4 | `UnderReplicatedPartitions`, `UnderMinIsrPartitionCount` e `IsrShrinksPerSec` (ReplicaManager), valor normal 0 (encolhimento esperado só em queda de broker). | **Lido** |
| [CommitFailedException](https://kafka.apache.org/44/javadoc/org/apache/kafka/clients/consumer/CommitFailedException.html), Javadoc 4.4 | Erro irrecuperável de `commitSync`, tipicamente quando um rebalanceamento termina antes do commit. Não cita `max.poll.interval.ms`. | **Lido** |

## Casos públicos

| Fonte | O que diz | Selo |
|---|---|---|
| [How LinkedIn customizes Apache Kafka for 7 trillion messages per day](https://www.linkedin.com/blog/engineering/open-source/apache-kafka-trillion-messages), Jon Lee e Wesley Wu, 8 out. 2019 | >100 clusters, >4.000 brokers, >100 mil tópicos, 7 milhões de partições, 7 trilhões de mensagens/dia; controlador instável com >140 brokers e ~1 milhão de réplicas; modo de manutenção. | **Lido** |
| [Consumer Proxy](https://www.uber.com/blog/kafka-async-queuing-with-consumer-proxy/), Uber, 31 ago. 2021 | 1 para 12 milhões msg/s em cinco anos; >300 serviços; partição aguenta ~10 MB/s; tempestade de rebalanceamento em rolling restart antes do KIP-429. | **Lido** (já no 00) |
| [Intelligent, automatic restarts for unhealthy Kafka consumers](https://blog.cloudflare.com/intelligent-automatic-restarts-for-unhealthy-kafka-consumers/), Andrea Medda (Cloudflare), 24 jan. 2023 | Probe de vida por offset confirmado; consumidor que não confirma rebalanceamento espera para sempre partição que não é mais dele; na 1ª versão, a réplica que PERDEU a partição ficava com o offset dela parado no mapa em memória → reinício → rebalanceamento em cascata; correção: tirar a partição do mapa no sinal de rebalanceamento da Sarama. Sem números de resultado. | **Lido** |

## Preços (dez. 2026)

| Fonte | O que diz | Selo |
|---|---|---|
| [MSK pricing](https://aws.amazon.com/msk/pricing/) | `kafka.m7g.large` US$ 0,204/h, disco US$ 0,10/GB-mês (N. Virgínia); Serverless "US East": US$ 0,75/h por cluster, US$ 0,0015/h por partição, US$ 0,10/GB entrada, US$ 0,05/GB saída, US$ 0,10/GB-mês; Express `m7g.large` US$ 0,408/h + US$ 0,01/GB; replicação entre brokers não cobrada. | **Lido** |
| [Confluent Cloud pricing](https://www.confluent.io/confluent-cloud/pricing/) e [cluster types](https://docs.confluent.io/cloud/current/clusters/cluster-types.html) | Basic: 1º eCKU grátis, US$ 0,05/GB, US$ 0,08/GB-mês, 30 partições e 5 MBps de entrada por eCKU, SLA 99,5%; Standard ~US$ 385/mês, SLA 99,9%. Região não especificada ("varia"). | **Lido** |
| [WarpStream pricing](https://www.warpstream.com/pricing) | Taxa de cluster por tier (US$ 100, 500, 1.500/mês), escrita US$ 0,01/GiB, armazenamento US$ 0,01/GiB-mês (primeiras faixas); agentes sem estado sobre object storage, BYOC; latência ponta a ponta p50 ~500 ms no perfil padrão. | **Lido** |
| [Redpanda pricing](https://www.redpanda.com/pricing) | Sem preço público por unidade (estimador). | **Lido** |
| Confluent compra WarpStream ([TechCrunch](https://techcrunch.com/2024/09/09/confluent-acquires-streaming-data-startup-warpstream/), 9 set. 2024); IBM conclui compra da Confluent ([IBM](https://newsroom.ibm.com/2026-03-17-ibm-completes-acquisition-of-confluent,-making-real-time-data-the-engine-of-enterprise-ai-and-agents), 17 mar. 2026) | Contexto de mercado. | **Abstract** (resultados de busca) |
| AWS Price List API, `AWSDataTransfer` us-east-1 (publicação 10 dez. 2026) | US$ 0,010/GB "regional data transfer - in/out/between EC2 AZs". | **Lido** (JSON baixado) |
| Mapa público de preços do EC2, us-east-1, Linux (publicação 11 dez. 2026) | `m7g.large` US$ 0,0816/h. | **Lido** (JSON baixado) |

## Análise crítica

- **Os padrões do Kafka ainda escolhem o protocolo velho.** Mesmo na 4.4, o cliente Java usa `group.protocol=classic` e, dentro dele, o `RangeAssignor` (eager). Quem nunca mexeu nisso tem rebalanceamento que para o grupo inteiro. **Análise própria:** o primeiro ganho barato de quem opera Kafka é revisar essas duas linhas.
- **`acks=all` não basta: `min.insync.replicas` vem 1.** O caso Jepsen (2013) é a origem histórica do piso; a doc do MSK diz RF 3 e minISR 2. Com ELR (4.1+), a regra estrita de minISR muda o comportamento de `acks=1` também (high watermark não avança).
- **O limite de partições saiu do controlador, mas não sumiu.** KRaft tira o teto antigo de 200 mil (Confluent cita 2 milhões em laboratório), mas o MSK ainda recomenda 1.000 por `m7g.large` com réplicas. O custo passa a ser memória de cliente, arquivos, métricas e recuperação.
- **Custo escondido é tráfego entre zonas, não broker.** No MSK a replicação é grátis; autogerenciado, não. Fetch do seguidor (KIP-392) e brokers sobre object storage (WarpStream) atacam isso trocando latência.
- **Lacuna:** não achei benchmark público e independente de tempo de rebalanceamento KIP-848 contra cooperativo; o post da Confluent não traz números.
