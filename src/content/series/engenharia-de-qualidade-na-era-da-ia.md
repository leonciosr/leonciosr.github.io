---
title: 'Engenharia de Qualidade e Verificação na Era da IA'
description: 'Quando construir software fica mais rápido do que planejar, qualidade deixa de ser fila manual no fim da esteira e vira arquitetura de verificação: oráculos isolados, mutação, propriedades, ambientes reais, simulação determinística e reconciliação ativa.'
cover: ../../assets/series/engenharia-de-qualidade-na-era-da-ia.jpeg
items:
  - title: 'Singularidade do software e a crise da verificação'
    level: S+
    summary: 'O que Boris Cherny chamou de singularidade do software, o postmortem da Anthropic, o novo papel de QA e como a IA também ajuda a cobrir cenários de cauda longa.'
    slug: singularidade-do-software-e-a-crise-da-verificacao
  - title: 'A armadilha da tautologia: oráculo isolado e teste de mutação'
    level: S+
    summary: 'Por que cobertura de linhas morreu com agentes de IA, como separar teste de implementação e como usar mutação (no estilo ACH da Meta) para auditar a própria suíte.'
    slug: armadilha-da-tautologia-oraculo-e-teste-de-mutacao
  - title: 'Invariantes e testes baseados em propriedades'
    level: S+
    summary: 'Sair de cinco exemplos fixos para leis invioláveis de domínio e máquinas de estado com redução automática de falhas (incluindo rapid em Go).'
    slug: invariantes-e-testes-baseados-em-propriedades
  - title: 'Menos mock, mais realidade: contratos e ambientes efêmeros'
    level: S+
    summary: 'Por que dublês internos gerados por IA mentem sobre banco e rede, como adotar contêineres reais descartáveis, contratos de fronteira e E2E enxuto.'
    slug: menos-mock-mais-realidade-contratos-e-ambientes-efemeros
  - title: 'Simulação determinística para sistemas concorrentes'
    level: Staff
    summary: 'O princípio de FoundationDB, TigerBeetle e Antithesis trazido para o dia a dia: relógio e falhas sob semente fixa e o pacote testing/synctest do Go 1.25+.'
    slug: simulacao-deterministica-para-sistemas-concorrentes
  - title: 'Qualidade depois do deploy: tráfego sombra, sintéticos e reconciliação'
    level: Staff
    summary: 'Nenhuma revisão pré-merge pega tudo: como usar shadow traffic isolado, jornadas sintéticas contínuas e auditores de invariantes para fechar o ciclo em produção.'
    slug: qualidade-depois-do-deploy-trafego-sombra-sinteticos-e-reconciliacao
---

Durante anos, qualidade de software foi tratada como uma etapa no fim da linha: um time de QA mapeava cenários ao lado de Produto, escrevia scripts de regressão e conferia se a entrega não quebrava o resto antes da publicação. Quando agentes de IA passaram a gerar código em minutos, esse modelo ruiu — tanto pela velocidade que nenhuma revisão manual acompanha quanto pela oportunidade inédita de cobrir cenários alternativos e de cauda longa que antes ficavam de fora por parecerem pequenos demais.

Esta série parte do ensaio *We are entering the software singularity* (dezembro de 2026), de Boris Cherny, criador do Claude Code, e percorre as seis camadas de verificação que reduzem de verdade a margem para defeitos quando olhamos cada vez menos para o código linha a linha.
