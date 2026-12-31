---
title: 'Padrões de Agentes de IA'
description: 'Arquitetura prática de agentes em produção na régua de 2027: quando ficar no fluxo determinístico, desenho de ferramentas MCP, execução durável, memória e privacidade, organização de repositório e quando um agente único vence multiagente.'
cover: ../../assets/series/padroes-de-agentes-de-ia.jpeg
items:
  - title: 'Workflow determinístico ou loop autônomo?'
    level: S+
    summary: 'A escada de autonomia: por que código puro e fluxos fixos vencem loops abertos na maioria dos casos reais.'
    slug: workflow-deterministico-ou-loop-autonomo
  - title: 'MCP e desenho de ferramentas para agentes'
    level: S+
    summary: 'Regra anti-CRUD, risco do zoológico de ferramentas, retornos enxutos e mensagens de erro acionáveis.'
    slug: mcp-e-desenho-de-ferramentas-para-agentes
  - title: 'Execução durável e idempotência de efeitos colaterais em agentes'
    level: Staff
    summary: 'Checkpoints antes da ação, pausa humana durável e chaves determinísticas de idempotência para nunca agir duas vezes.'
    slug: execucao-duravel-e-idempotencia-em-agentes
  - title: 'Memória de agentes: sessão, episódica, compartilhada e privacidade'
    level: S+
    summary: 'As quatro camadas de memória e como evitar envenenamento, obsolescência silenciosa e vazamento entre clientes.'
    slug: memoria-de-agentes-e-privacidade
  - title: 'Anatomia de um repositório de agentes em produção (do tamanho do seu problema)'
    level: S+
    summary: 'As cinco separações obrigatórias desde o dia 1 e o que pode esperar escala sem copiar 15 pastas vazias.'
    slug: anatomia-de-repositorio-de-agentes
  - title: 'Quando um agente bem equipado vence multiagente'
    level: Staff
    summary: 'O imposto oculto de enxames e os três casos estruturais em que subagentes realmente pagam o custo.'
    slug: quando-um-agente-vence-multiagente
  - title: 'Fronteira de execução de agentes: sandbox real, segredos fora do modelo, proxy de saída e mensagens assinadas'
    level: Staff
    summary: 'Isolamento com Wasm, gVisor e Firecracker MicroVMs (ASI05), proxy de egresso sem segredos, pinning SHA-256 de ferramentas MCP (ASI04) e envelopes Ed25519 entre agentes (ASI07).'
    slug: fronteira-de-execucao-sandbox-segredos-e-mensagens-assinadas
  - title: 'Interoperabilidade de agentes: MCP vs. A2A, delegação e limites'
    level: Staff
    summary: 'Por que MCP é vertical (ferramentas) e A2A é horizontal (agentes opacos via Agent Card e Tasks assíncronas), delegação RFC 8693/8707 e como evitar o monolito distribuído de agentes.'
    slug: interoperabilidade-de-agentes-mcp-vs-a2a-e-delegacao
  - title: 'Como escolher e governar a arquitetura de agentes'
    level: Staff
    summary: 'Árvore de decisão prática, autonomia graduada por risco de dano, orçamento rígido e governança no pipeline.'
    slug: como-escolher-e-governar-arquitetura-de-agentes
---

Agentes de IA em demonstração parecem scripts simples. Agentes em produção são **sistemas distribuídos com um componente probabilístico no centro**: sofrem com quedas de rede, esperam aprovações humanas por horas, chamam ferramentas com efeitos colaterais reais, acumulam contexto ruidoso e multiplicam custos quando mal coordenados.

Esta série atualiza os padrões clássicos de agentes para a realidade de 2027, indo direto ao que evita incidentes e fatura fora de controle: escolher o menor grau de autonomia necessário, desenhar ferramentas MCP ergonômicas, separar integração vertical (`MCP`) de delegação horizontal (`A2A`), garantir execução durável com idempotência, separar camadas de memória com privacidade, organizar o repositório do tamanho do problema e usar multiagente apenas onde ele realmente compensa.
