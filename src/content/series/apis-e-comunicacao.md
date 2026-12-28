---
title: 'APIs e Comunicação'
description: 'Contratos claros na borda e entre serviços: REST/gRPC/GraphQL, tempo real sem exagero, idempotência HTTP, paginação e versionamento, limites de taxa, webhooks assinados e BFF.'
cover: ../../assets/series/apis-e-comunicacao.jpeg
items:
  - title: 'REST, gRPC e GraphQL: escolher pela fronteira, não pelo modismo'
    level: S
    summary: 'Onde cada estilo brilha de verdade, cache na borda e o risco de consultas abusivas.'
    slug: rest-grpc-e-graphql
  - title: 'WebSockets, SSE e long polling: tempo real sem exagero'
    level: S
    summary: 'Por que SSE vence WebSockets em fluxo unidirecional e streaming de IA, e como evitar tempestade de reconexão.'
    slug: websockets-sse-e-long-polling
  - title: 'Idempotência em APIs: o contrato HTTP da chave, conflito e requisição em voo'
    level: S+
    summary: 'Escopo da Idempotency-Key, chamadas simultâneas e rejeição de corpo distinto.'
    slug: idempotencia-em-apis
  - title: 'Versionar e paginar APIs sem quebrar quem consome'
    level: S+
    summary: 'Deslocamento vs. cursor em listas vivas e evolução aditiva antes de multiplicar versões.'
    slug: versionar-e-paginar-apis
  - title: 'Rate limiting no contrato da API: 429, Retry-After e cotas comerciais'
    level: S+
    summary: 'Educar integradores com cabeçalhos claros e separar proteção de infraestrutura de cota comercial.'
    slug: rate-limiting-no-contrato-da-api
  - title: 'Autenticação na borda e webhooks assinados com HMAC'
    level: S+
    summary: 'Chaves fáceis de rotacionar e proteção de webhooks contra falsificação e ataques de repetição.'
    slug: autenticacao-na-borda-e-webhooks-assinados
  - title: 'BFF (Backend for Frontend): quando ajuda e quando duplica regra de negócio'
    level: S+
    summary: 'Adaptador fino por experiência de cliente sem duplicar regras do domínio.'
    slug: bff-backend-for-frontend
---

A borda de uma API é o contrato mais visível que um sistema expõe — seja para parceiros externos, aplicativos móveis ou outros times internos. Esta série vai direto aos detalhes práticos que costumam quebrar em produção quando o volume sobe: escolher o protocolo certo, entregar tempo real sem complexidade desnecessária, lidar com retentativas simultâneas, paginar listas vivas, educar integradores sob limite de taxa e assinar webhooks corretamente.
