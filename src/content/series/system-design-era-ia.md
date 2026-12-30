---
title: System Design na Era da IA
description: Como desenhar sistemas com IA no caminho do valor com a mesma robustez do System Design clássico (custo, latência, avaliação, falha e governança) e a cultura de engenharia em volta, olhando para 2027.
cover: ../../assets/series/system-design-era-ia.jpeg
items:
  - title: 'Da curva ao chão: o que mudou e por que o clássico não basta'
    level: S
    summary: Componente probabilístico contra garantias determinísticas, e o que continua valendo.
    slug: da-curva-ao-chao
  - title: 'O sistema composto: mapa de uma aplicação com IA'
    level: S
    summary: Gateway, roteador, contexto, guardrails, modelo, cache e observabilidade no mesmo fluxo.
    slug: o-sistema-composto
  - title: Confiabilidade composta
    level: S+
    summary: Por que 95% por etapa vira 77% em cinco etapas, e quando trocar a etapa do modelo por código.
    slug: confiabilidade-composta
  - title: 'Orçamento de tokens: custo e latência como requisito'
    level: S+
    summary: Tempo até o primeiro token, custo por conversa e o preço do multiagente.
    slug: orcamento-de-tokens
  - title: Gateway e roteamento de modelos
    level: S+
    summary: Um ponto de controle para custo, dados pessoais e troca de fornecedor, e o gargalo que ele cria.
    slug: gateway-e-roteamento-de-modelos
  - title: 'Cache semântico: quando parecido não é igual'
    level: S+
    summary: Taxa de acerto contra a resposta certa para a pergunta errada.
    slug: cache-semantico
  - title: 'Contexto é um pipeline de dados: RAG, frescor e permissão'
    level: S+
    summary: Ingestão, chunking, recuperação e quem pode ver qual documento.
    slug: contexto-e-um-pipeline-de-dados
  - title: Evals como CI e portão de liberação
    level: S+
    summary: Análise de erro, juiz calibrado e o portão no pipeline.
    slug: evals-como-ci
  - title: O modelo é uma dependência versionada
    level: S+
    summary: Fixar versão, atualizar sempre e o modelo que vai ser aposentado.
    slug: o-modelo-e-uma-dependencia-versionada
  - title: 'Modelos abertos e locais vs. APIs de fronteira: economia real da inferência e soberania de dados'
    level: Staff
    summary: Por que modelo aberto não é grátis, roteamento econômico em camadas e quando a soberania de dados decide a arquitetura.
    slug: modelos-abertos-e-economia-da-inferencia
  - title: 'Nem toda IA é LLM: modelos clássicos em milissegundos, risco e dinheiro em jogo'
    level: Staff
    summary: Por que LLM síncrono quebra latência e margem no checkout, como o Stripe Radar decide em menos de 100 ms, a armadilha do rótulo atrasado e onde agentes entram fora do caminho quente.
    slug: nem-toda-ia-e-llm-modelos-classicos-e-risco
  - title: Degradação silenciosa e observabilidade
    level: S+
    summary: Quando o problema não aparece no painel, e o que medir em produção.
    slug: degradacao-silenciosa-e-observabilidade
  - title: 'Segurança por arquitetura: trifeta letal e autonomia por risco'
    level: Staff
    summary: Dados privados, conteúdo não confiável e saída para fora, e como cortar uma das pernas.
    slug: seguranca-por-arquitetura
  - title: 'Cultura e governança: o papel do staff'
    level: Staff
    summary: Cultura de avaliação, plataforma de IA e os sinais que pedem para rever cada decisão.
    slug: cultura-e-governanca-o-papel-do-staff
---

O System Design clássico continua necessário, mas não basta quando há um modelo no caminho do valor: o componente central passa a ser probabilístico, caro por chamada, lento no primeiro token e capaz de errar com confiança. Esta série trata de como desenhar esses sistemas com a mesma robustez e de como construir a cultura de engenharia em volta deles, usando os relatórios de tendências da InfoQ e o Technology Radar como bússola e casos de produção como evidência.
