---
title: 'SLO e error budget como critério de liberação'
description: 'Como tirar o conflito eterno entre "entregar rápido" e "não cair" da briga de opinião — usando indicador, objetivo e orçamento de erro como contrato objetivo entre produto e engenharia.'
date: 2026-12-22
tags: ['Entrega Segura', 'Observabilidade', 'Engenharia Staff']
series: entrega-segura-em-producao
---

Em quase toda empresa existe a mesma tensão silenciosa: produto pressiona para lançar mais rápido toda semana; engenharia pede "um sprint para arrumar estabilidade" e ouve de volta que o negócio não pode parar. Como não existe critério combinado em tempo de paz, vence quem fala mais alto na reunião — ou o primeiro grande incidente que força o freio de mão na marra.

O modelo de **SLI, SLO e orçamento de erro (*error budget*)** — consolidado pelo livro de SRE do Google — transforma essa disputa política numa conversa objetiva com números.

**A tese que fecha esta série é prática: confiabilidade 100% é o alvo errado para quase todo produto; o papel do orçamento de erro é definir quanta falha é aceitável para continuar inovando rápido — e exatamente quando parar para pagar confiabilidade.**

## Os três termos sem jargão

| Termo | O que significa em português claro | Exemplo em API de checkout |
| --- | --- | --- |
| **SLI** (*Service Level Indicator*) | A **medição real** do que o usuário sente (não CPU do servidor) | Proporção de requisições válidas de checkout que respondem sem erro em menos de 500 ms |
| **SLO** (*Service Level Objective*) | A **meta interna** escolhida para esse indicador numa janela (ex.: 30 dias) | 99,9% das requisições dentro da meta nos últimos 30 dias |
| **Orçamento de erro** (*error budget*) | O **espaço de falha permitido** (`100% − SLO`) antes de acionar freio | 0,1% de falha ou lentidão (~43 minutos equivalentes por mês, em base temporal) |

> **Cuidado comum:** não confunda **SLO** (meta interna de engenharia e produto) com **SLA** (contrato jurídico com cliente que gera multa financeira se violado). O SLO deve sempre ser mais rigoroso que o SLA — para você agir *antes* de pagar multa.

## Como o orçamento de erro governa entregas na prática

A graça do modelo não é desenhar gráficos bonitos; é o **acordo prévio de ação**:

- **Orçamento positivo (sobrando):** o time está autorizado a correr riscos normais — lançar rápido, experimentar, migrar arquitetura sem fila de aprovação pesada.
- **Orçamento queimando rápido (alerta de queima):** sinal antecipado de regressão; investiga-se a mudança recente antes que o mês inteiro seja comprometido.
- **Orçamento esgotado:** sem discussão emocional, novas funcionalidades arriscadas pausam temporariamente e a capacidade do time vai para confiabilidade, testes, automação de rollback ou eliminação do gargalo que consumiu o orçamento.

## As três armadilhas que matam o uso de SLOs

1. **Medir a métrica errada:** acompanhar apenas se o processo respondeu HTTP 200 (mesmo devolvendo página vazia ou falhando na etapa seguinte) gera 99,99% no painel com o cliente reclamando no suporte.
2. **Criar vinte SLOs por serviço:** ninguém lembra nem age sobre vinte metas. Comece com **um ou dois indicadores** que traduzem diretamente a promessa principal do produto.
3. **Sem acordo assinado por produto e liderança:** um orçamento de erro que só existe na planilha da engenharia vira enfeite ignorado na primeira sexta-feira de pressão comercial.

## Do tamanho do seu problema

- **Time pequeno:** não compre plataforma cara de SLO. Escolha uma única métrica ligada ao usuário (disponibilidade e latência p99 — o tempo abaixo do qual ficam 99% das respostas — do fluxo principal), calcule o orçamento mensal simples e combine com produto o que fazer se uma semana ruim queimar metade dele.
- **Organização com vários serviços críticos:** padronize alertas baseados em **taxa de queima** (que gritam quando o orçamento vai acabar em horas, não por um pico inofensivo de trinta segundos) e integre o saldo do orçamento às revisões trimestrais de prioridade.

## Como decidir (visão staff)

1. **O nosso indicador mede o que o cliente realmente percebe** ou apenas a saúde interna de uma máquina?
2. **O produto topa a regra de frear entregas arriscadas** quando o orçamento acabar? Se não, negocie a meta (talvez 99,5% faça mais sentido do que 99,9% neste estágio) antes de escrever o número.
3. **Qual é a primeira mudança simples** (melhor rollback, canário automático, teste de carga) que devolve mais orçamento por semana de trabalho?

## Para aprofundar

- **Google SRE Book / Workbook** ([sre.google/sre-book/](https://sre.google/sre-book/)): capítulos clássicos sobre *Service Level Objectives* e *Embracing Risk*.
- **Na série:** [Feature flags e a dívida que deixam](/blog/feature-flags-e-a-divida-que-deixam/), [Rolling, blue-green e canary](/blog/rolling-blue-green-e-canary/) e [Rollback ou roll forward](/blog/rollback-ou-roll-forward/).
