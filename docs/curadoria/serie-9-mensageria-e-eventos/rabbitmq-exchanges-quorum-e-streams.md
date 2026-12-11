# Dossiê: RabbitMQ: exchanges, quorum queues e streams

Artigo: `src/content/blog/rabbitmq-exchanges-quorum-e-streams.mdx` (série 9, nível S+). Pesquisa em 11 dez. 2026. Selos conforme `docs/curadoria/README.md`. Complementa as linhas de RabbitMQ do `00-referencias.md`.

## Versões (conferir na véspera de publicar)

| Fonte | O que diz | Selo |
|---|---|---|
| [Release information](https://www.rabbitmq.com/release-information), RabbitMQ | Série mais nova 4.4 (4.4.1, 16 nov. 2026); 4.3.8 com suporte comunitário até 31 jan. 2027; 4.2 já fora do suporte comunitário (31 jul. 2026). Janelas comunitárias curtas; comercial (Broadcom) mais longo. | **Lido** |
| [Release notes 4.0.1](https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.0.1), set. 2024 | Espelhamento de classic queues removido "after three years of deprecation"; AMQP 1.0 no núcleo; Khepri "fully supported"; limite de entrega 20 nas quorum; mensagem máxima de 128 MiB para 16 MiB; upgrade só a partir da 3.13. | **Lido** (via ferramenta) |
| [Release notes 4.3.0](https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.3.0), 23 abr. 2026 | "Mnesia was removed completely"; Khepri único; cluster precisa de maioria online; configurações de partição aceitas e ignoradas; CQv1 removido (declarar `x-queue-mode` ou `x-queue-version=1` falha); filas transitórias não exclusivas desligadas por padrão; upgrade só a partir da 4.2. | **Lido** (via ferramenta; ano inferido pela tabela de releases) |
| [Release notes 4.2.0](https://github.com/rabbitmq/rabbitmq-server/releases/tag/v4.2.0) | "Khepri Enabled by Default for New Clusters"; cluster atualizado mantém Mnesia até habilitar `khepri_db`. | **Lido** (via `gh api`) |
| Release notes 4.3.0, seção de quorum queues | Prioridade estrita; *delayed retry* com espera `min(min_delay * delivery_count, max_delay)` por argumento ou policy (`x-delayed-retry-*`); consumer timeout configurável que devolve a mensagem à fila. | **Lido** (via `gh api`) |
| [RabbitMQ 4.4 Highlights](https://www.rabbitmq.com/blog/2026/10/20/rabbitmq-4.4-release), 20 out. 2026 | Quorum queues com mensagens atrasadas e adiadas, posicionamento de membros por zona de disponibilidade; TLS pós-quântico; STOMP nativo. | **Lido** |
| [Roadmap do Khepri](https://www.rabbitmq.com/blog/2025/09/01/6-khepri-default), set. 2025 | Khepri deveria virar padrão a partir da 4.2 e a flag obrigatória na 4.3 (o texto hesita; as notas da 4.2.0 confirmam o padrão para clusters novos). | **Lido** |
| [Upgrade](https://www.rabbitmq.com/docs/upgrade) | Rolling upgrade entre patches; 3.13/4.0/4.1 passam pela 4.2 antes de 4.3/4.4; blue-green "the safest option"; `rabbitmq-upgrade drain`, `check_if_node_is_quorum_critical`, `await_online_quorum_plus_one`; feature flags estáveis habilitadas antes. | **Lido** |

## Modelo e roteamento

| Fonte | O que diz | Selo |
|---|---|---|
| [AMQP 0-9-1 Model Explained](https://www.rabbitmq.com/tutorials/amqp-concepts) | direct, fanout, topic, headers; exchange padrão; bindings. | **Lido** (já no 00) |
| [Alternate Exchanges](https://www.rabbitmq.com/docs/ae) | Mensagem não roteada é republicada na AE; cadeia de AEs; configurar por policy é o recomendado; mensagem roteada pela AE conta como roteada para o `mandatory`. | **Lido** |
| [Consistent hash exchange](https://github.com/rabbitmq/rabbitmq-server/tree/main/deps/rabbitmq_consistent_hash_exchange) | Plugin que vem com o RabbitMQ; binding key é o peso; hash da routing key, de um header ou de propriedade; posição no anel pode mudar entre reinícios; poucas chaves distorcem a distribuição. | **Lido** |

## Tipos de fila

| Fonte | O que diz | Selo |
|---|---|---|
| [Quorum Queues](https://www.rabbitmq.com/docs/quorum-queues) | Raft; 3 membros padrão; tamanho ímpar; não mais que 7 nós; ≥ 32 bytes de memória por mensagem (1 MB a cada 30 mil); +16 bytes com TTL; WAL compartilhado de 512 MiB, nó com ≥ 3× essa memória; superdimensionar disco; sem exclusivas nem não duráveis; "trade latency for throughput"; vazão cai com o tamanho da mensagem; maioria perdida de vez = force delete. | **Lido** |
| [Streams](https://www.rabbitmq.com/docs/streams) | Log imutável em disco; 4 casos de uso (fan-out grande, replay, vazão, backlog grande); `max-age` e `max-length-bytes` avaliados por segmento (500 MB padrão); `x-stream-offset` (first, last, next, número, timestamp, intervalo); offset no servidor só pelo protocolo de stream; sem prioridade, DLX nem tratamento de mensagem venenosa; super streams desde 3.11, "add complexity". | **Lido** |
| [Stream filtering](https://www.rabbitmq.com/docs/stream-filtering) | Bloom filter por chunk (falso positivo possível, falso negativo não) + filtro no cliente; filtros AMQP por propriedade e SQL, por mensagem, sem falso positivo. A página não diz em que versão cada um entrou. | **Lido** |
| [Network partitions](https://www.rabbitmq.com/docs/partitions) | Desde 4.3, estratégias de partição removidas; lado minoritário: entregas de quorum queue param (passam pelo líder); consumidores de stream leem o já replicado de qualquer réplica alcançável; tabela 3→1, 5→2, 7→3; 2 nós não toleram falha. | **Lido** |

## Confirmações e recursos

| Fonte | O que diz | Selo |
|---|---|---|
| [Confirms](https://www.rabbitmq.com/docs/confirms) | Confirm = disco (clássica durável) ou maioria (quorum); com `mandatory`, `basic.return` antes do `basic.ack`; confirms fora de ordem; latência do ack "can reach a few hundred milliseconds" sob carga constante; processar de forma assíncrona. | **Lido** |
| [Alarms](https://www.rabbitmq.com/docs/alarms), [Memory](https://www.rabbitmq.com/docs/memory), [Disk alarms](https://www.rabbitmq.com/docs/disk-alarms) | Alarmes valem para o cluster todo; publicadores bloqueados (leitura do socket suspensa, heartbeat desligado); só-consumidores seguem; recomenda conexões separadas para publicar e consumir; marca d'água de memória padrão 0,6; disco livre padrão 50 MB, conservador = RAM. | **Lido** |
| [Prometheus](https://www.rabbitmq.com/docs/prometheus) | Plugin `rabbitmq_prometheus`, porta 15692; métricas agregadas por padrão; por objeto é caro com muitas entidades; painéis Grafana Overview e Raft. | **Lido** |

## Serviços gerenciados

| Fonte | O que diz | Selo |
|---|---|---|
| [Amazon MQ: RabbitMQ 4](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/rabbitmq-4.html) | 4.2 e 4.3 só em m7g; quorum padrão na 4.2; classic "not guaranteed to be durable in all cases"; sem métricas por fila no CloudWatch para RabbitMQ 4. | **Lido** |
| [Amazon MQ best practices](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/best-practices-rabbitmq.html) | "Currently, Amazon MQ does not support streams". | **Lido** |
| [Amazon MQ pricing](https://aws.amazon.com/amazon-mq/pricing/) e Price List API (us-east-1, publicação de 11 set. 2026, baixada em 11 dez. 2026) | Instância única: m7g.medium US$ 0,1367/h, m7g.large US$ 0,2734/h; cluster de 3: m7g.medium US$ 0,41/h, m7g.large US$ 0,8201/h; disco US$ 0,10/GB-mês. | **Lido** |
| [EC2 On-Demand](https://aws.amazon.com/ec2/pricing/on-demand/) (mapa de preços público, us-east-1, Linux, publicação de 11 dez. 2026) | `m7g.large` a US$ 0,0816/h; 3 nós ≈ US$ 179/mês antes de disco e tráfego. | **Lido** |
| [CloudAMQP plans](https://www.cloudamqp.com/plans.html) | Little Lemur grátis (1 M msgs/mês), Tough Tiger US$ 19; dedicados de 1 nó a partir de US$ 50 (500 msg/s); 3 nós: Big Bunny US$ 297, Happy Hare US$ 597 (8 k msg/s). | **Lido** |

## Casos públicos

| Fonte | O que diz | Selo |
|---|---|---|
| [Why we chose Kafka for the Trello socket architecture](https://www.atlassian.com/blog/atlassian-engineering/why-we-chose-kafka), Sebastian Mayr, 29 mar. 2018 | 15 instâncias de RabbitMQ; filas transitórias por assinatura; partições de rede (split-brain a falha total) e churn de bindings; 4 incidentes no mês anterior à troca; Kafka com filtragem local, custo ~5× menor. | **Lido** |
| [Migrating Critical Messaging from Self-Hosted RabbitMQ to Amazon MQ](https://blog.detectify.com/best-practices/migrating-critical-messaging-from-self-hosted-rabbitmq-to-amazon-mq/), Maurits Johansson (Detectify), 23 out. 2025 | RabbitMQ em EKS virou "accidental RabbitMQ experts"; quase tudo em quorum, exceto uma fila de "hundreds of messages per second" em que quorum deu problema de desempenho; shovels; consumidores antes dos produtores; conexões separadas. | **Lido** |

## Análise crítica

- O Trello de 2018 não cita Mnesia nem espelhamento; a ligação com essa era do produto é inferência minha, marcada no artigo. Ele descreve o RabbitMQ da era Mnesia e do espelhamento clássico. Na 4.3 os dois não existem: a regra passou a ser maioria Raft em tudo (metadados, quorum, streams). O argumento "RabbitMQ lida mal com partição" precisa ser datado; o risco novo é outro: perder a maioria para tudo.
- O limite real de uma quorum queue não é a vazão, é o backlog: memória por mensagem, WAL e disco triplicado. Quem usa o RabbitMQ como depósito paga ali. Para backlog longo e replay, a documentação aponta streams.
- Amazon MQ sem streams é uma restrição de arquitetura, não detalhe: quem planeja replay no RabbitMQ gerenciado da AWS precisa de outro lugar (CloudAMQP, autogerenciado, ou outro produto).
- O ciclo de suporte comunitário é curto (a 4.3 sai do suporte comunitário 9 meses depois de lançada): operar RabbitMQ próprio significa upgrade duas vezes por ano, sempre passando pela série anterior.
- Não achei postmortem público nomeado de alarme de memória ou disco bloqueando publicadores; o artigo trata o cenário como hipotético.
