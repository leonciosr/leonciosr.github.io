---
title: 'Anatomia de um repositório de agentes em produção (do tamanho do seu problema)'
description: 'Infográficos de "15 pastas obrigatórias" ensinam quais preocupações existem em escala — mas viram burocracia se copiados no dia 1. O que realmente precisa existir desde o início e o que só se separa quando a operação cresce.'
date: 2026-12-22
tags: ['Agentes de IA', 'Arquitetura', 'Engenharia Staff']
series: padroes-de-agentes-de-ia
---

Um engenheiro começa um novo serviço de agente de IA na segunda-feira e, inspirado num infográfico de arquitetura "corporativa", passa os dois primeiros dias criando quinze pastas: orquestrador, especialistas, ferramentas e servidores MCP (*Model Context Protocol*), contexto e memória, grafo e estado, prompts versionados, travas de segurança, avaliações e relatórios, rastreamento, API, contêineres, testes e registros de decisão. Na sexta-feira, o projeto ainda tem apenas um único agente fazendo três consultas — mas já tem dezessete arquivos pequenos de repasse vazio para ler a cada alteração.

Por outro lado, o extremo oposto também cobra caro rápido: enfiar prompts de duzentas linhas, chamadas de ferramentas, validações de segurança e lógica de negócio tudo no mesmo arquivo gigante onde ninguém consegue versionar um prompt nem rodar uma avaliação sem disparar chamadas reais em produção.

**A tese deste artigo é equilibrada: use os mapas de referência de quinze pastas como *checklist* das preocupações que existem em produção — nunca como molde obrigatório para o primeiro dia.**

Este texto complementa [Arquitetura e código legíveis por agentes](/blog/arquitetura-legivel-por-agentes/) (organização geral de repositórios) e [A bazuca e o carro básico](/blog/a-bazuca-e-o-carro-basico/).

## As cinco peças que realmente importam desde o dia 1

Mesmo um agente pequeno em produção já precisa de separação clara em cinco responsabilidades — elas podem ser apenas cinco módulos ou pastas enxutas no mesmo projeto:

| Responsabilidade | Por que precisa estar separada desde o início |
| --- | --- |
| **1. Prompts e instruções versionadas** | Prompt é código de comportamento. Mantê-lo fora da lógica de serviço permite revisar mudanças, comparar versões e reverter sem caçar texto perdido no meio de funções |
| **2. Ferramentas e contratos explícitos** | Um único ponto que lista o que o agente pode chamar, com esquemas claros, limites e permissão declarada (leitura vs. escrita) |
| **3. Travas de entrada e saída (*guardrails*)** | Checagens determinísticas antes e depois do modelo (mascaramento de dado pessoal, validação de formato, bloqueio de ação proibida) — nunca misturadas com o prompt de sistema |
| **4. Rastro e custo por execução (*traces*)** | Sem registrar qual ferramenta foi chamada, quanto tempo levou e quantos tokens custou cada passo, qualquer bug ou pico de fatura vira adivinhação |
| **5. Avaliações mínimas (*evals*) e testes** | Um pequeno conjunto de casos reais (inclusive erros que já aconteceram) para provar que uma troca de prompt ou modelo não piorou o que já funcionava |

## O que pode — e deve — esperar a escala

Outras peças muito famosas nos diagramas corporativos só justificam diretório, módulo ou serviço próprio quando a dor real aparece:

- **Pasta separada de "orquestrador" e "especialistas":** só quando você de fato deixar de usar um único agente bem equipado (tema do próximo artigo).
- **Camada dedicada de memória e múltiplos recuperadores:** só quando houver busca híbrida em múltiplas fontes ou memória episódica de verdade.
- **Servidor MCP separado da API principal:** só quando mais de um cliente ou agente externo precisar consumir as mesmas ferramentas com ciclo de vida e permissão independentes.
- **Registros formais de decisão (ADR) em série:** uma nota curta no módulo basta no início; um catálogo dedicado paga o custo quando vários times compartilham a plataforma e precisam lembrar por que escolhas antigas existem.

> **Trade-off honesto:** começar enxuto exige disciplina para **fazer o corte quando o arquivo passar do ponto**. Se o time nunca revisa fronteiras, os cinco módulos viram uma única bola confusa. Mas cortar tarde com evidência real é quase sempre muito mais barato do que manter dez pastas vazias desde a primeira semana.

## Do tamanho do seu problema

- **Primeiro agente (1 time, 1 caso de uso):** um único repositório pequeno com as cinco áreas acima bem nomeadas, testes unitários determinísticos para ferramentas e travas, e uma pasta simples com dez a vinte casos de avaliação.
- **Plataforma de agentes corporativa (vários times):** aí sim o mapa completo de referência começa a fazer sentido — catálogo central de ferramentas/MCP com donos claros, repositório versionado de avaliações e relatórios, política unificada de observabilidade de tokens, travas compartilhadas de segurança e registros de decisão de arquitetura.

## Como decidir (visão staff)

Antes de criar uma nova pasta ou camada no repositório de agentes, pergunte:

1. **Essa separação isola uma mudança real de dono, de segurança ou de ritmo de deploy?** Se sim, separe. Se for só "para ficar igual ao desenho de referência", junte.
2. **Alguém consegue achar e revisar uma mudança de prompt em dez segundos** sem precisar entender o restante da infraestrutura?
3. **Se o agente errar hoje em produção**, consigo reproduzir a sequência exata de passos e transformar esse caso numa avaliação permanente no repositório?

## Para aprofundar

- **Na série:** [MCP e desenho de ferramentas para agentes](/blog/mcp-e-desenho-de-ferramentas-para-agentes/) e [Quando um agente bem equipado vence multiagente](/blog/quando-um-agente-vence-multiagente/).
- **Em séries vizinhas:** [Arquitetura e código legíveis por agentes](/blog/arquitetura-legivel-por-agentes/) e [A bazuca e o carro básico](/blog/a-bazuca-e-o-carro-basico/).
