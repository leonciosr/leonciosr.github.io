---
title: Mensageria e Arquitetura Orientada a Eventos
description: Fila, tópico e log, comandos e eventos, garantias de entrega, Kafka, RabbitMQ, SQS e Redis, contratos e versionamento, do básico ao que um staff precisa decidir.
cover: ../../assets/series/mensageria-e-eventos.jpeg
draft: true
items:
  - title: 'Síncrono ou assíncrono: o que muda de verdade'
    level: S
    summary: Acoplamento no tempo, quem espera quem e o que você paga ao pôr uma fila no meio.
    slug: sincrono-ou-assincrono
  - title: Fila, tópico e log
    level: S
    summary: Três modelos que parecem iguais no diagrama e se comportam muito diferente em produção.
    slug: fila-topico-e-log
  - title: 'Comando, evento e documento: nomes, intenção e dono'
    level: S
    summary: Por que evento é fato no passado, comando é pedido e quem é dono de cada um.
    slug: comando-evento-e-documento
  - title: 'Os três sabores de evento'
    level: S+
    summary: Notificação, transferência de estado e event sourcing, e o acoplamento escondido em cada um.
    slug: tres-sabores-de-evento
  - title: Semânticas de entrega e o mito do "exatamente uma vez"
    level: S+
    summary: No máximo uma, pelo menos uma e o que os fornecedores querem dizer com "exactly-once".
    slug: semanticas-de-entrega
  - title: Idempotência e deduplicação
    level: S+
    summary: Chave de idempotência, tabela de processados e a janela que sempre sobra.
    slug: idempotencia-e-deduplicacao
  - title: Ordenação, partições e chave
    level: S+
    summary: Ordem só existe dentro de uma partição, e a escolha da chave decide quase tudo.
    slug: ordenacao-particoes-e-chave
  - title: 'Falhas: retry, backoff, DLQ e backpressure'
    level: S+
    summary: Mensagem venenosa, tempestade de retry e o que fazer com o que não dá para processar.
    slug: falhas-retry-dlq-e-backpressure
  - title: 'Publicar sem perder: dual write, Outbox e CDC'
    level: Staff
    summary: Gravar no banco e publicar na fila sem perder nem inventar eventos.
    slug: outbox-e-cdc
  - title: SQS, SNS e EventBridge
    level: S+
    summary: Os blocos da AWS, seus limites e as combinações que aparecem em produção.
    slug: sqs-sns-e-eventbridge
  - title: 'RabbitMQ: exchanges, quorum queues e streams'
    level: S+
    summary: Roteamento flexível, as filas replicadas modernas e quando ele vira log.
    slug: rabbitmq-exchanges-quorum-e-streams
  - title: 'Kafka, parte 1: o log e os consumer groups'
    level: S+
    summary: Partições, offsets, rebalanceamento e por que o Kafka não é uma fila.
    slug: kafka-parte-1-log-e-consumer-groups
  - title: 'Kafka, parte 2: retenção, compactação e share groups'
    level: S+
    summary: Guardar para reprocessar, tópicos compactados e o Kafka virando fila.
    slug: kafka-parte-2-retencao-compactacao-e-share-groups
  - title: Como escolher o broker
    level: Staff
    summary: Volume, retenção, ordem, operação e custo, e a opção mais barata que resolve.
    slug: como-escolher-o-broker
  - title: Esquemas, compatibilidade e schema registry
    level: S+
    summary: Compatibilidade para trás e para frente e quem quebra quem.
    slug: esquemas-compatibilidade-e-schema-registry
  - title: Versionar eventos e comandos
    level: Staff
    summary: Evolução de contrato sem parar consumidores, upcasting e o evento que não morre.
    slug: versionar-eventos-e-comandos
  - title: Coreografia ou orquestração
    level: S+
    summary: Quem coordena o fluxo e o que acontece quando um passo falha.
    slug: coreografia-ou-orquestracao
  - title: Consistência eventual na experiência do usuário
    level: S+
    summary: Ler o que acabou de escrever, estados intermediários e a tela que mente.
    slug: consistencia-eventual-na-experiencia-do-usuario
  - title: 'Observar sistemas assíncronos: lag, correlação e tracing'
    level: S+
    summary: Idade da mensagem, consumer lag e seguir uma requisição que atravessa filas.
    slug: observar-sistemas-assincronos
  - title: Quando não usar eventos
    level: Staff
    summary: O custo escondido da arquitetura orientada a eventos e os sinais de que ela não paga.
    slug: quando-nao-usar-eventos
---

Mensageria resolve problemas reais, como desacoplar serviços no tempo, absorver picos e permitir que vários sistemas reajam ao mesmo fato. Também cria outros: mensagens duplicadas, fora de ordem, perdidas, contratos que quebram consumidores e falhas que ninguém vê. Esta série vai do básico (fila, tópico e log) às decisões de staff (quando não usar eventos), com números, casos reais e a opção mais barata que resolve.
