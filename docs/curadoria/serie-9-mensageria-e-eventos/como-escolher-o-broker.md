# Dossiê: Como escolher o broker

Artigo: `src/content/blog/como-escolher-o-broker.mdx` (série 9, nível Staff). Pesquisa em 11 dez. 2026. Artigo de síntese: os números de custo, cotas e limites vêm dos rascunhos irmãos e dos dossiês deles (`fila-topico-e-log.md`, `sqs-sns-e-eventbridge.md`, `rabbitmq-exchanges-quorum-e-streams.md`, `kafka-parte-1-log-e-consumer-groups.md`, `kafka-parte-2-retencao-compactacao-e-share-groups.md`, `ordenacao-particoes-e-chave.md`, `semanticas-de-entrega.md`, `outbox-e-cdc.md`) e do artigo `redis-filas.mdx`. Abaixo, só as fontes novas ou conferidas de novo para este artigo. Selos conforme `docs/curadoria/README.md`.

## Fontes novas

| Fonte | O que diz | Selo |
|---|---|---|
| [Pub/Sub pricing](https://cloud.google.com/pubsub/pricing), Google Cloud (consultada em dez. 2026, página sem data) | US$ 40 por TiB de vazão em todas as regiões; vazão = bytes publicados + bytes lidos por assinatura; 10 GiB grátis por mês (SKU Message Delivery Basic); mínimo de 1 KB por requisição; armazenamento US$ 0,27/GiB-mês; não confirmadas sem custo de armazenamento no primeiro dia. Tabela de comparação confirma publicação + N leituras. | **Lido** (primeiros 100 mil de 112 mil caracteres) |
| [What is MSK Serverless?](https://docs.aws.amazon.com/msk/latest/developerguide/serverless.html), AWS | Lista de 14 regiões, sem São Paulo. **Desatualizada**: contradiz o anúncio e a lista de preços abaixo. Não usar como fonte de disponibilidade. | **Lido** (desatualizado) |
| [Amazon MSK Serverless now available in São Paulo](https://aws.amazon.com/about-aws/whats-new/2025/11/amazon-msk-serverless-south-america-sao-paulo-region), AWS What's New, 20 nov. 2025 | "You can now connect your Apache Kafka applications to Amazon MSK Serverless in the South America (São Paulo) AWS Regions." | **Lido** |
| [EventBridge feature availability](https://docs.aws.amazon.com/eventbridge/latest/userguide/feature-availability.html), AWS | Custom Event Bus (novo) marcado "No" em São Paulo; lista de preços sa-east-1 de 10 dez. 2026 sem SKUs `EventsV2` (conferido pela revisão). | **Abstract** (conferido pelo revisor, não por mim) |
| Listas oficiais de preço sa-east-1 (Kinesis, MSK), 7 a 10 dez. 2026 | Kinesis sob demanda 0,08/h, 0,16/GB gravado, 0,08/GB lido (o dobro de us-east-1); MSK disco 0,19/GB-mês (+90%); camadas 0,1057 (+76%); MSK Serverless 1,195/h de cluster, 0,0024/h de partição, 0,16/GB entrada, 0,08/GB saída, 0,19/GB-mês. SQS, SNS (publicação) e EventBridge clássico iguais a us-east-1. | **Lido** (m7g.large por mim; demais pela revisão, por script) |
| [Handling message failures](https://docs.cloud.google.com/pubsub/docs/handling-failures), Google Cloud | Tópico de mensagens mortas configurado por assinatura. | **Lido** (trecho) |
| [Lista de preços do MSK, sa-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonMSK/current/sa-east-1/index.json), publicada em 7 dez. 2026 | `kafka.m7g.large` a US$ 0,3253/h em São Paulo (contra US$ 0,204 em us-east-1, +59%). | **Lido** (extraído por script) |
| [DoorDash: using Kafka to replace RabbitMQ](https://www.slideshare.net/slideshow/doordash-using-kafka-to-replace-rabbitmq-and-eliminate-task-processing-outages/240237983), Saba Khalilnaji e Ashwin Kachhara (apresentação Confluent) | Problemas do Celery/RabbitMQ em 2019 (tarefas com ETA, picos, rotatividade de conexões, workers parados, limite vertical, pouca expertise); cinco opções avaliadas; Kafka escolhido também por "strong in-house Kafka expertise"; MVP em 2 semanas; interface `@task` preservada; rollout por tarefa com roteamento dinâmico; −80% de carga no RabbitMQ uma semana após o lançamento. | **Lido** (via ferramenta de extração) |
| [Eliminating Task Processing Outages by Replacing RabbitMQ with Apache Kafka Without Downtime](https://doordash.engineering/2020/09/03/eliminating-task-processing-outages-with-kafka/), Saba Khalilnaji (DoorDash), 3 set. 2020 | O post original da mesma migração. | **Abstract** (página devolveu 403; título, autor e data pelos resultados de busca) |
| [CloudEvents spec](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md), CNCF, v1.0.3-wip | Obrigatórios: `id`, `source`, `specversion`, `type`; "Producers MUST ensure that source + id is unique for each distinct event"; consumidores podem tratar o mesmo par como duplicata. | **Lido** (trechos) |

## Contas novas feitas para este artigo

- Kinesis sob demanda com 3 consumidores no cenário da série: US$ 41 + 29 + 3 × 21 ≈ US$ 133.
- MSK Serverless com 3 grupos: 547,5 + 13 + 52 + 78 + 12 ≈ US$ 700. Confluent Basic com 3 grupos: 26 + 78 + 10 ≈ US$ 115.
- Pub/Sub: (1 + 3) × 518,4 GB ≈ 2.074 GB ≈ 1,89 TiB, menos 10 GiB, × US$ 40 ≈ US$ 75.
- Empate Kinesis × SNS com 3 filas (2 KB, lote no consumo, faixas gratuitas incluídas): perto de 7 eventos/s.
- Perfil grande (100 MB/s, 30 dias): 778 TB locais com RF 3 ≈ US$ 78 mil/mês; com camadas (1 dia local + cópia única a US$ 0,06) ≈ US$ 18 mil. Brokers não dimensionados.
- São Paulo (revisão de 11 dez. 2026, refeita em script): Kinesis ≈ US$ 266; MSK provisionado ≈ 712 + 69 = US$ 781; MSK Serverless ≈ 872 + 21 + 83 + 124 + 23 = US$ 1.124 (contra 702); perfil grande ≈ US$ 148 mil local, ≈ 31 mil com camadas. Empates: Kinesis × SNS + 3 filas ≈ 16 ev/s; SNS + filas × MSK ≈ 126 (≈ 110 se a transferência do SNS seguir a tarifa de internet de São Paulo, não confirmada).
- Degrau do meio (us-east-1): Kinesis × MSK ≈ 620 ev/s; Confluent Basic × MSK ≈ 580; Pub/Sub × MSK ≈ 1.140. Em São Paulo, Kinesis × MSK ≈ 470.
- Mensagem de 60 KB (100 msg/s, 3 consumidores): EventBridge clássico + filas ≈ US$ 631; Kinesis ≈ 3.140; Pub/Sub ≈ 2.263; SNS + filas ≈ 4.691 (a inversão vale só para SQS e EventBridge clássico).

## Análise crítica

- **A fatura separa os desenhos por modelo de cobrança, não por produto.** Cobrança por requisição (SQS, SNS, EventBridge clássico) pune mensagem pequena com muitos consumidores; cobrança por byte (Kinesis, Pub/Sub, Confluent, EventBridge novo) favorece. **Análise própria:** a diferença compra semântica por mensagem (visibilidade, DLQ, redrive), e isso explica por que times pequenos pagam o fan-out por cópia com razão.
- **Operação pesa mais que fatura em quase todas as linhas.** Detectify e DoorDash, em direções opostas, decidiram pela expertise disponível. Betclic decidiu ficar pelo custo de migrar. Nenhum caso público achado compara custo de pessoas com número.
- **Reversibilidade vem do desenho, não do produto.** Contrato próprio (CloudEvents como base), outbox e consumidor idempotente tornam o broker substituível; a DoorDash preservou a interface e migrou tarefa por tarefa.
- **Lacunas:** não li o post original da DoorDash (403); não dimensionei brokers do MSK para 100 MB/s; não conferi preços de SNS, SQS e transferência em São Paulo além do SQS Standard (igual a us-east-1, conforme artigo síncrono ou assíncrono); tarifa de transferência do SNS em São Paulo (contas da região assumem US$ 0,09/GB); se as filas sobre o Kinesis têm DLQ; se o Confluent Basic está em sa-east-1.
