---
title: 'Exemplo: como estudar System Design sem se perder'
description: 'Post de exemplo para validar o layout. Será substituído pelo primeiro post de verdade.'
date: 2026-12-01
tags: ['System Design', 'Estudos']
draft: true
---

Este é um **post de exemplo** para validar tipografia, código, citações e o índice lateral. Ele está marcado como `draft` e não aparece no site publicado.

## Comece pelas perguntas, não pelas ferramentas

Antes de pensar em Kafka ou Redis, responda: quantos usuários, que latência, que consistência? As respostas escolhem a arquitetura, e não o contrário.

> Todo sistema é uma coleção de trocas conscientes entre custo, complexidade e confiabilidade.

### Estimativa de capacidade

Um cálculo rápido costuma bastar para descartar opções:

```ts
const requestsPerDay = 10_000_000;
const averageRps = requestsPerDay / 86_400; // ≈ 116 req/s
const peakRps = averageRps * 5; // pico típico
console.log({ averageRps: Math.round(averageRps), peakRps: Math.round(peakRps) });
```

### Compare sempre duas alternativas

| Decisão | Opção A | Opção B |
| --- | --- | --- |
| Cache | Redis | Cache local |
| Fila | Kafka | SQS |

## Próximos passos

- Escolha um sistema conhecido (encurtador de URL, feed, chat).
- Desenhe, estime e critique em voz alta.
- Leia como [empresas reais](https://github.com/leonciosr) resolveram.
