---
title: 'Fundamentos de System Design, Comunicação e Dados'
description: 'Do método de desenho técnico à escolha pragmática de Redis, bancos de dados, mensageria e casos clássicos de arquitetura.'
order: 1
cover: ../../assets/trilhas/fundamentos-system-design-e-dados.jpeg
steps:
  - title: 'System Design: o método'
    seriesId: system-design-metodo
    unlocks: 'Ensina a estruturar requisitos, fazer estimativas de ordem de grandeza, escolher onde aprofundar e defender trade-offs antes de desenhar caixas.'
  - title: 'APIs e Comunicação'
    seriesId: apis-e-comunicacao
    unlocks: 'Consolida contratos HTTP, gRPC e Webhooks, idempotência na borda, paginação, versionamento sem quebra e limites de taxa.'
  - title: 'Redis em Sistemas Distribuídos'
    seriesId: redis-sistemas-distribuidos
    unlocks: 'Domina atomicidade com um thread só, estruturas como primitivas de coordenação, filas rápidas, locks e os limites reais em falhas.'
  - title: 'Bancos de Dados para Quem Decide'
    seriesId: bancos-de-dados
    unlocks: 'Dá critério para escolher entre relacional, documento e chave-valor, ler planos de execução, evitar anomalias de isolamento e escalar sem modismo.'
  - title: 'Mensageria e Arquitetura Orientada a Eventos'
    seriesId: mensageria-e-eventos
    unlocks: 'Conecta publicação confiável com outbox e CDC, deduplicação, partições, falhas e escolha fria entre fila, tópico e log.'
  - title: 'Padrões de Dados Distribuídos'
    seriesId: padroes-de-dados-distribuidos
    unlocks: 'Fecha a base de dados com particionamento consistente, transações distribuídas, CQRS sem cerimônia e event sourcing na prática.'
  - title: 'System Design na Prática: Projetos Clássicos'
    seriesId: projetos-classicos
    unlocks: 'Aplica todo o repertório anterior em arquiteturas reais de ponta a ponta, da versão inicial simples ao desenho em larga escala.'
  - title: 'Engenharia de Pagamentos, Livros-Razão e Trilhos em Alta Escala'
    seriesId: pagamentos-livros-razao-e-trilhos-em-escala
    unlocks: 'Atravessa a porta do PSP para dominar contas quentes em livros-razão de soma zero, protocolos ISO 8583/ISO 20022, Stand-In, compensação multilateral e criptografia com HSM em milhares de TPS.'
---

Esta trilha reúne o núcleo estrutural de **System Design, comunicação e persistência**. Em vez de decorar nomes de produtos, a sequência constrói camada por camada: primeiro o método para pensar e estimar sob restrições; depois como os dados são guardados, indexados e coordenados entre memória, banco relacional e mensageria; e, por fim, como essas peças se encaixam em sistemas completos.
