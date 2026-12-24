---
title: 'System Design: o método'
description: Como desenhar sistemas com método, da entrevista numa big tech ao design doc do dia a dia, com números, trade-offs e o que cada nível precisa mostrar.
cover: ../../assets/series/system-design-metodo.jpeg
items:
  - title: O que a entrevista de System Design avalia
    level: S
    summary: Amplitude, profundidade e iniciativa, e o que muda do sênior para o staff.
    slug: o-que-a-entrevista-de-system-design-avalia
  - title: Do enunciado aos requisitos
    level: S
    summary: Funcionais, não funcionais com número e dono, e o escopo que cabe em 45 minutos.
    slug: do-enunciado-aos-requisitos
  - title: Estimativa de guardanapo
    level: S
    summary: Contas que decidem o desenho e a tabela de números de nuvem de 2026.
    slug: estimativa-de-guardanapo
  - title: Latência e vazão
    level: S
    summary: Latência como distribuição, a cauda, o fan-out e a Lei de Little.
    slug: latencia-e-vazao
  - title: O primeiro desenho que funciona de ponta a ponta
    level: S
    summary: API, dados e fluxo antes de qualquer otimização.
    slug: primeiro-desenho-de-ponta-a-ponta
  - title: Aprofundar sem esperar ser levado
    level: S+
    summary: Achar o gargalo, propor alternativas e escolher com argumento.
    slug: aprofundar-sem-esperar-ser-levado
  - title: Consistência por operação, não por banco
    level: S+
    summary: Modelos de consistência, o mito do CAP e consenso na intuição.
    slug: consistencia-por-operacao
  - title: Escolher e justificar o banco pelo conceito físico
    level: S+
    summary: De Postgres e JSONB a Cassandra, ClickHouse e Parquet no S3, e o protocolo de três frases para defender vantagens e desvantagens.
    slug: escolher-e-justificar-o-banco-pelo-conceito
  - title: Comunicar o desenho e pedir revisão
    level: S+
    summary: Quadro, narrativa e tempo, e por que pedir crítica da solução é força, não fraqueza.
    slug: comunicar-o-desenho-e-pedir-revisao
  - title: Os erros que reprovam
    level: S+
    summary: Os padrões que fazem um bom engenheiro sair com um "não".
    slug: os-erros-que-reprovam
  - title: 'Entrevista na era da IA, parte 1: a IA na sala'
    level: S+
    summary: Onde a IA é permitida ou proibida, a cola e o que muda no que a rodada avalia.
    slug: entrevista-na-era-da-ia
  - title: 'Entrevista na era da IA, parte 2: o modelo dentro do desenho'
    level: S+
    summary: Desenhar com um LLM como componente que erra, demora, custa e cai.
    slug: entrevista-na-era-da-ia-parte-2
  - title: Simulação comentada de ponta a ponta
    level: Staff
    summary: Uma entrevista inteira, com a restrição que muda no meio e as respostas de um sênior e de um staff.
    slug: simulacao-comentada
---

Esta série é para quem vai encarar a rodada de System Design numa empresa grande e para quem desenha sistemas no trabalho. O método é o mesmo: entender o problema, pôr número no que importa, desenhar algo que funciona de ponta a ponta e aprofundar onde o sistema vai doer.
