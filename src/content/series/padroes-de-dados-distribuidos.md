---
title: 'Padrões de Dados Distribuídos'
description: 'O núcleo inédito de dados distribuídos sem repetir bancos, mensageria ou CAP: particionamento consistente com nós virtuais, 2PC e reconciliação, CQRS pragmático e Event Sourcing em produção.'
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
---

Esta série fecha a base de dados distribuídos cobrindo exatamente os quatro padrões que não se repetem nas séries de Bancos de Dados, Mensageria ou System Design: particionamento consistente, confirmação em duas fases versus reconciliação, CQRS pragmático e Event Sourcing em produção.
