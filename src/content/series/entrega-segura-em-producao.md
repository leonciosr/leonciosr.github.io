---
title: 'Entrega Segura em Produção'
description: 'Como reduzir o risco de cada mudança que vai ao ar sem virar burocracia: feature flags com validade, rolling/blue-green/canary, migração expand/contract, rollback vs. roll forward e SLO com orçamento de erro.'
cover: ../../assets/series/entrega-segura-em-producao.jpeg
items:
  - title: 'Feature flags e a dívida que elas deixam'
    level: S
    summary: 'Separar deploy de liberação, tipos de bandeira e a disciplina de validade para evitar código morto.'
    slug: feature-flags-e-a-divida-que-deixam
  - title: 'Rolling, blue-green e canary: estratégias reais de liberação'
    level: S+
    summary: 'Trade-offs de custo, velocidade de reversão e coexistência de duas versões com o banco.'
    slug: rolling-blue-green-e-canary
  - title: 'Migração de banco sem parar: expand/contract'
    level: S+
    summary: 'Os quatro passos para evoluir esquema em produção viva sem janela de parada nem erro 500.'
    slug: migracao-de-banco-expand-contract
  - title: 'Rollback ou roll forward: como decidir sob pressão'
    level: S+
    summary: 'Quando reverter na hora e quando corrigir para frente é a única saída segura para dados e segurança.'
    slug: rollback-ou-roll-forward
  - title: 'SLO e error budget como critério de liberação'
    level: Staff
    summary: 'Usar indicador, objetivo e orçamento de erro como acordo prático entre produto e engenharia.'
    slug: slo-e-error-budget-na-liberacao
---

Entregar rápido só é sustentável quando cada erro é barato de detectar e barato de desfazer. Esta série cobre as cinco práticas essenciais para colocar mudanças em produção sem janela de manutenção nem medo de sexta-feira à tarde — fechando o elo operacional que também sustenta fluxos acelerados por IA e governança moderna.
