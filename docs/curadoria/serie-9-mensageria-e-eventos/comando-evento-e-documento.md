# Comando, evento e documento: fontes do artigo

Complementa `00-referencias.md` (série 9) para o artigo `comando-evento-e-documento`. Pesquisa de dezembro de 2026. Selos conforme `docs/curadoria/README.md`.

| Fonte | O que sustenta no artigo | Selo |
|---|---|---|
| [Command Message](https://www.enterpriseintegrationpatterns.com/patterns/messaging/CommandMessage.html), Hohpe e Woolf, EIP, 2003 | Comando como forma confiável de invocar um procedimento em outra aplicação; é uma mensagem comum que carrega um comando. | **Lido** |
| [Event Message](https://www.enterpriseintegrationpatterns.com/patterns/messaging/EventMessage.html), Hohpe e Woolf, 2003 | Diferença para documento é de tempo e conteúdo; no evento o momento importa e o conteúdo costuma importar menos; muitos eventos são vazios. | **Lido** |
| [Document Message](https://www.enterpriseintegrationpatterns.com/patterns/messaging/DocumentMessage.html), Hohpe e Woolf, 2003 | Documento só passa dados e deixa o receptor decidir; conteúdo importa mais que o momento. | **Lido** |
| [Correlation Identifier](https://www.enterpriseintegrationpatterns.com/patterns/messaging/CorrelationIdentifier.html), Hohpe e Woolf, 2003 | Identificador na resposta que aponta para o pedido. | **Lido** |
| [Event-driven = Loosely coupled? Not so fast!](https://www.enterpriseintegrationpatterns.com/ramblings/eventdriven_coupling.html), Hohpe, jun. 2024 | Desacoplamento vem do canal pub-sub, não da semântica; formato e significado continuam acoplados; `OrderPlaced` vs `ProcessOrder`; talvez importe mais quem define o esquema; esquema do comando definido pelo receptor é "uso comum", não propriedade inerente. | **Lido** |
| [What do you mean by "Event-Driven"?](https://martinfowler.com/articles/201701-event-driven.html), Fowler, 2017 | Evento usado como comando passivo-agressivo; fluxo invisível no código, muitas vezes só visível monitorando o sistema. | **Lido** |
| [Passive-aggressive events](https://event-driven.io/en/passive_aggressive_events/), Dudycz, 13 abr. 2026 | Comando pode ser rejeitado; evento só ignorado; eventos cuja intenção é disparar ação; coordenadores mandam comandos no caminho crítico e publicam eventos para quem só quer saber. | **Lido** |
| [Domain events: design and implementation](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/domain-events-design-implementation), Microsoft (atualizado jan. 2024) | Nome no passado, imutável; comando processado uma vez, evento zero ou n vezes; mensageria real é exagero para eventos no mesmo processo. | **Lido** |
| *Implementing Domain-Driven Design*, Vaughn Vernon, 2013, cap. 8 | Evento de domínio como registro de ocorrência no domínio. | **Abstract** (só trecho de busca; o capítulo na O'Reilly deu 403) |
| [Entrevista Vernon / Wirfs-Brock](https://www.informit.com/articles/article.aspx?p=2023702), InformIT | Eventos carregam os fatos do que já aconteceu no modelo. | **Lido** |
| [Data Events vs Domain Events](https://rickvanlieshout.com/posts/2025/data-events-vs-domain-events/), Rick van Lieshout, dez. 2025 | `CustomerUpdated` serve para sincronizar estado; problema é usar eventos de dados para dirigir comportamento. | **Lido** |
| [CloudEvents spec](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md), CNCF (1.0.3-wip) | Obrigatórios `id`, `source`, `specversion`, `type`; `source`+`id` único; `type` com prefixo DNS invertido; mudança incompatível pede outra URI em `dataschema`; extensões com nomes minúsculos, até 20 caracteres. | **Lido** |
| [Extensões CloudEvents](https://github.com/cloudevents/spec/blob/main/cloudevents/extensions/README.md) | Lista de 13 extensões; nenhuma de correlação/causalidade. | **Lido** (só a lista) |
| [Binding Kafka](https://github.com/cloudevents/spec/blob/main/cloudevents/bindings/kafka-protocol-binding.md) | Modo binário com cabeçalhos `ce_`; modo estruturado. | **Lido** |
| [Graduação CloudEvents](https://www.cncf.io/announcements/2024/01/25/cloud-native-computing-foundation-announces-the-graduation-of-cloudevents/), CNCF, 25 jan. 2024 | Projeto graduado; adoção em Azure Event Grid, Google Eventarc, Knative. | **Lido** |
| [Correlation id and causation id](https://blog.arkency.com/correlation-id-and-causation-id-in-evented-systems/), Pankowecki (Arkency), mai. 2018 | Regra de Greg Young para correlação e causalidade. | **Lido** |
| [EventBridge pricing](https://aws.amazon.com/eventbridge/pricing/), AWS, consultada em dez. 2026 | Schema Registry gratuito; descoberta com 5 milhões de eventos/mês grátis; cada 8 KB conta como um evento. | **Lido** (a taxa acima da franquia não aparece no texto da página; os US$ 0,10/milhão vistos em busca não foram citados) |
| [Kafka 4.2 docs, Design](https://kafka.apache.org/42/design/design/), Apache Kafka | Tombstone (valor nulo) em tópico compactado; consumidor atrasado além de `delete.retention.ms` pode perder deleções. | **Lido** (via `00-referencias.md`; não reaberto nesta rodada) |

## Análise crítica

- A lacuna apontada no `00-referencias.md` (fonte primária para nome no passado) fica coberta pela Microsoft (lida) e, em parte, por Vernon (abstract). Antes de citar Vernon literalmente, ler o capítulo 8.
- Hohpe é o contrapeso necessário: o nome não desacopla. **Análise própria:** o artigo trata o nome como declaração de quem decide e de quem é dono do esquema, não como mecanismo de desacoplamento.
- "Esquema do comando é do receptor" é convenção, não lei (o próprio Hohpe ressalva). O artigo apresenta como "em geral".
- **Análise própria:** `PedidoCriado` versus `OrderPlaced` não são equivalentes ("criado" é vocabulário de banco). Vale mencionar ao autor, que usou os dois como sinônimos no pedido.
- CloudEvents não tem correlação nem causalidade no núcleo: quem precisa cria extensão.
