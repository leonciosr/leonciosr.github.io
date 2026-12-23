---
title: 'Serverless: modelo de execução, partida fria e limites reais'
description: 'O que realmente muda na arquitetura quando o servidor vira função efêmera: partida fria, perda de estado local, explosão de conexões no banco relacional e limite de duração.'
date: 2026-12-22
tags: ['Arquitetura', 'Infraestrutura', 'Performance']
series: estilos-e-evolucao-de-arquitetura
---

Um serviço recém-migrado para funções sem servidor (*serverless*) impressiona no primeiro mês: escala automático para mil execuções simultâneas durante uma campanha e custa quase zero de madrugada. Na primeira grande campanha real, porém, duas surpresas derrubam o fluxo: as primeiras chamadas demoram dois segundos extra por causa da **partida fria (*cold start*)**, e o súbito salto para quinhentas instâncias paralelas abre quinhentas conexões simultâneas no PostgreSQL — esgotando o limite do banco em dez segundos.

A comparação financeira completa entre servidor tradicional, gerenciado e serverless está em [Gerenciado, autogerenciado ou serverless](/blog/gerenciado-autogerenciado-ou-serverless/), e a gestão de conexões está em [Pools, keep-alive e esgotamento silencioso](/blog/pools-keep-alive-e-esgotamento-silencioso/). Aqui o foco é **o modelo de execução e onde ele muda o desenho do software**.

**A tese é simples: serverless não é apenas "rodar o mesmo servidor sem gerenciar máquina" — é um modelo efêmero e orientado a picos que exige repensar estado local, conexões com banco e tempo máximo de execução.**

## Os quatro limites do modelo efêmero

| Característica | Impacto prático no desenho | Como lidar |
| --- | --- | --- |
| **Partida fria (*cold start*)** | Primeira execução (ou pico súbito) paga inicialização do ambiente e das dependências | Pacotes pequenos, poucas dependências pesadas, evitar frameworks lentos no início ou manter mínima capacidade aquecida só em rotas críticas |
| **Sem estado persistente em memória/disco** | Memória pode desaparecer entre chamadas; cache local e arquivos temporários não são confiáveis | Guardar estado em armazenamento externo (banco, cache distribuído ou armazenamento de objetos) |
| **Explosão de conexões ao banco** | Cada execução paralela pode abrir sua própria conexão relacional | Usar agrupador de conexões (*pooler* / proxy gerenciado), APIs HTTP ou bancos desenhados para escala efêmera |
| **Duração limitada e cobrança por tempo de espera** | Funções esperando resposta de uma API externa lenta queimam cota e podem atingir o teto de tempo | Empurrar tarefas longas para fila assíncrona e definir prazos curtos |

## Onde o modelo brilha (e onde frustra)

- **Brilha:** processamento disparado por evento (redimensionar imagem, processar notificação HTTP/*webhook*, rotina agendada), tráfego extremamente irregular com longas janelas paradas e protótipos rápidos de baixo volume.
- **Frustra:** APIs com latência p99 (os 1% piores tempos de resposta) baixíssima e constante, tráfego alto e estável 24h (onde um contêiner contínuo costuma ser mais barato e previsível), conexões persistentes longas e fluxos que dependem de grande volume de memória ou GPUs contínuas.

## Do tamanho do seu problema

- **Cargas esparsas e orientadas a evento:** *serverless* remove quase toda dor de operação e cobra zero ocioso.
- **Núcleo de alto tráfego constante:** prefira contêineres gerenciados simples (menos surpresa de partida fria, conexões reaproveitadas e custo previsível), mantendo funções apenas para periferia e tarefas assíncronas curtas.

## Como decidir (visão staff)

1. **Quantas conexões simultâneas esta função pode abrir no banco** se escalar dez vezes agora?
2. **A tarefa leva mais de alguns segundos ou espera terceiros lentos?** Se sim, desacople com fila em vez de segurar a função viva.
3. **Nossa carga é realmente cheia de vales parados** ou constante o dia inteiro? A resposta costuma decidir entre efêmero e contêiner contínuo.

## Para aprofundar

- **Amazon Builders' Library** ([aws.amazon.com/builders-library/](https://aws.amazon.com/builders-library/)): práticas de execução em nuvem, picos e gerenciamento de conexões.
- **Em séries vizinhas:** [Gerenciado, autogerenciado ou serverless](/blog/gerenciado-autogerenciado-ou-serverless/) e [Pools, keep-alive e esgotamento silencioso](/blog/pools-keep-alive-e-esgotamento-silencioso/).
