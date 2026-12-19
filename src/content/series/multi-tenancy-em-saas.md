---
title: Multi-tenancy em SaaS
description: Silo, pool ou ponte, o vizinho barulhento, isolamento de dados do RLS ao banco por cliente, custo e cobrança por tenant, ciclo de vida, mudança de plano e conformidade, com casos reais de quando o isolamento falhou.
cover: ../../assets/series/multi-tenancy-em-saas.jpeg
draft: true
items:
  - title: 'Tenant não é usuário: o conceito que decide o resto'
    level: S+
    summary: 'O identificador de tenant no modelo desde o primeiro dia, plano de controle e plano de aplicação, e por que autenticar não é isolar.'
    slug: tenant-nao-e-usuario
  - title: 'Silo, pool ou ponte: isolamento é um espectro'
    level: Staff
    summary: Os modelos de tenancy como decisão técnica e comercial, o custo de cada um e o modelo misto que quase todo SaaS acaba tendo.
    slug: silo-pool-ou-ponte
  - title: 'Isolar dados, parte 1: uma tabela para todos e o RLS do Postgres'
    level: S+
    summary: 'Coluna de tenant, políticas de RLS, BYPASSRLS, dono da tabela, contexto que vaza pelo pool de conexões e o teste que prova o isolamento.'
    slug: isolar-dados-parte-1-rls
  - title: 'Isolar dados, parte 2: schema, banco ou cluster por tenant'
    level: Staff
    summary: 'Schema por tenant, banco por tenant e stamps: migração em mil bancos, limites de cada modelo e o restore de um cliente só.'
    slug: isolar-dados-parte-2-schema-banco-cluster
  - title: 'Além do banco: cache, fila, busca e arquivos'
    level: S+
    summary: 'Os vazamentos públicos analisados vieram de estado compartilhado, como cache e pool de conexões; chave com tenant, credencial com escopo e isolamento que não depende do desenvolvedor lembrar.'
    slug: alem-do-banco-cache-fila-busca-e-arquivos
  - title: 'O vizinho barulhento: cotas, filas justas e shuffle sharding'
    level: Staff
    summary: 'Um cliente derrubando os outros, limite que acompanha o custo da consulta, fila por cliente e o raio de impacto de cada desenho.'
    slug: vizinho-barulhento
  - title: 'Medir para cobrar: uso, cotas do plano e a fatura que não pode errar'
    level: S+
    summary: 'Eventos de uso idempotentes, cota exata contra limite aproximado, modelos de preço e a conta que surpreende o cliente.'
    slug: medir-para-cobrar
  - title: Quanto custa cada cliente
    level: Staff
    summary: 'Custo de servir por tenant no pool, aproximação que basta, o plano barato que custa mais caro e o sinal para mudar o preço ou o modelo.'
    slug: quanto-custa-cada-cliente
  - title: Observabilidade por tenant sem explodir as métricas
    level: S+
    summary: 'Tenant no trace e no log, cardinalidade nas métricas, SLO por cliente e como enxergar o vizinho barulhento antes do suporte.'
    slug: observabilidade-por-tenant
  - title: 'Entrar e sair: o ciclo de vida do tenant'
    level: Staff
    summary: 'Onboarding automático, suspensão, exclusão de verdade, backup com vários clientes dentro e a lição do apagão da Atlassian.'
    slug: entrar-e-sair-ciclo-de-vida-do-tenant
  - title: 'Mover um tenant: do pool ao silo, entre shards e entre regiões'
    level: Staff
    summary: 'Cópia, sincronização e corte com segundos de parada, e o que fazer quando a fronteira do tenant muda.'
    slug: mover-um-tenant
  - title: 'Isolamento por conformidade: o que a norma pede de verdade'
    level: Staff
    summary: 'LGPD, PCI, BACEN e residência de dados: o que exige separação, o que só exige controle e o que é pedido de contrato.'
    slug: isolamento-por-conformidade
  - title: 'Como o isolamento falha: postmortems entre clientes'
    level: Staff
    summary: 'Cinco tipos de coisa compartilhada que vazaram dados entre clientes, do ChatGPT ao ExtraReplica, a defesa que pega cada um e o único em que o silo ajuda.'
    slug: como-o-isolamento-falha
  - title: Como decidir a arquitetura multi-tenant
    level: Staff
    summary: 'As perguntas com número, a ordem de investimento e os sinais para revisar o modelo.'
    slug: como-decidir-a-arquitetura-multi-tenant
---

Quase todo SaaS nasce atendendo poucos clientes e um banco só, e a pergunta "como separo um cliente do outro?" fica para depois. Ela volta de três jeitos: um cliente grande deixa todos os outros lentos, um contrato pede dados num país ou numa infraestrutura dedicada, ou um dado de uma empresa aparece na tela de outra. Nos três, a resposta depende de decisões tomadas cedo e baratas de tomar cedo, como o identificador de tenant em cada linha, em cada chave de cache e em cada evento. Esta série percorre silo, pool e o meio-termo, o isolamento de dados do RLS ao banco por cliente, o vizinho barulhento, o custo e a cobrança por cliente, a entrada, a saída e a mudança de plano, e o que a conformidade pede de fato. Cada artigo mostra como o desenho falha em produção, com postmortems públicos, e qual sinal manda trocar de modelo.
