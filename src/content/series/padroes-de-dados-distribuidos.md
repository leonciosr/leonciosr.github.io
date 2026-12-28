---
title: 'Padrões de Dados Distribuídos'
description: 'O núcleo prático de dados distribuídos e coordenação sem repetir bancos, mensageria ou CAP: particionamento consistente com nós virtuais, 2PC e reconciliação, CQRS pragmático, Event Sourcing em produção e o dilema diário entre fila, trava no banco e eleição de líder.'
cover: ../../assets/series/padroes-de-dados-distribuidos.jpeg
items:
  - title: 'Consistent Hashing e nós virtuais: distribuir sem remanejar tudo'
    level: S+
    summary: 'Como evitar apagão de cache quando um nó entra ou cai e equilibrar carga com nós virtuais.'
    slug: consistent-hashing-e-nos-virtuais
  - title: 'Transações distribuídas (2PC) e o papel da reconciliação'
    level: S+
    summary: 'Por que a confirmação em duas fases trava sob falha do coordenador e como a reconciliação protege sistemas reais.'
    slug: transacoes-distribuidas-2pc-e-reconciliacao
  - title: 'CQRS sem cerimônia: separar leitura e escrita só onde dói'
    level: S+
    summary: 'Os quatro degraus do CQRS pragmático sem duplicar bancos desnecessariamente.'
    slug: cqrs-sem-cerimonia
  - title: 'Event Sourcing em produção e quando ele vira armadilha'
    level: Staff
    summary: 'Onde a história imutável brilha e as quatro armadilhas que aparecem no segundo ano.'
    slug: event-sourcing-em-producao
  - title: 'Só um pod pode rodar isso: fila, trava no banco ou eleição de líder'
    level: Staff
    summary: 'Quando eliminar o líder com SKIP LOCKED, usar CronJob ou tabela de lease compatível com PgBouncer e quando um Lease do Kubernetes se paga.'
    slug: um-pod-so-fila-trava-ou-eleicao-de-lider
---

Esta série fecha a base de dados distribuídos e coordenação prática cobrindo os padrões que não se repetem nas séries de Bancos de Dados, Mensageria ou System Design: particionamento consistente, confirmação em duas fases versus reconciliação, CQRS pragmático, Event Sourcing em produção e o problema diário de garantir que apenas um pod execute uma rotina ou coordenação.
