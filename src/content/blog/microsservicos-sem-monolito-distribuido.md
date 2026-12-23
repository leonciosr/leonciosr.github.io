---
title: 'Microsserviços sem cair no monolito distribuído'
description: 'Dividir um sistema em quinze serviços só ajuda quando cada um tem autonomia real de deploy e de dados — caso contrário você paga toda a dor da rede mantendo o acoplamento do monolito.'
date: 2026-12-22
tags: ['Arquitetura', 'Sistemas Distribuídos', 'Engenharia Staff']
series: estilos-e-evolucao-de-arquitetura
---

Um time decide migrar seu monolito para microsserviços buscando "velocidade e autonomia". Um ano depois, tem doze serviços — mas toda funcionalidade nova ainda exige alterar quatro serviços, coordenar o deploy na mesma janela da madrugada e consultar o **mesmo banco de dados compartilhado**. Eles construíram o pior estilo arquitetural que existe: o **monolito distribuído** (toda a complexidade de rede, latência e observabilidade de serviços separados, com zero autonomia).

**A tese deste artigo é direta: microsserviço é uma decisão organizacional de autonomia e isolamento — nunca uma meta de engenharia por si só. Se dois serviços ainda precisam subir juntos ou dividir tabelas, eles são um serviço só fingindo ser dois.**

O desacoplamento prático de dados está em [Cortar o banco compartilhado](/blog/cortar-o-banco-compartilhado/), e o alinhamento com times em [Arquitetura sócio-técnica e carga cognitiva](/blog/arquitetura-socio-tecnica-e-carga-cognitiva/).

## Os quatro sinais de autonomia real vs. monolito distribuído

| Sinal | Microsserviços saudáveis | Monolito distribuído (antipadrão) |
| --- | --- | --- |
| **Deploy independente** | Um time coloca mudança no ar na terça sem avisar os outros | Mudança simples exige alinhar deploy de três ou quatro serviços |
| **Propriedade de dados** | Cada serviço é o único dono de escrita e leitura do próprio armazenamento | Vários serviços leem e gravam nas mesmas tabelas |
| **Falha parcial** | Se um serviço secundário cai, o restante degrada com elegância | Queda de um serviço trava metade da plataforma em cascata |
| **Tamanho alinhado a times** | Um time consegue operar e entender seus serviços sozinho | Três pessoas cuidam de dez serviços e vivem perdidas na depuração |

## Os preços reais que você aceita pagar ao distribuir

Mesmo quando bem feitos, microsserviços cobram uma fatura permanente:

- **Consistência mais difícil:** perde-se a transação local barata do banco único.
- **Latência e falhas parciais:** chamadas em rede falham, demoram e exigem prazos, retentativas seguras e rastreamento distribuído.
- **Custo operacional multiplicado:** mais pipelines, mais alertas, mais painéis, mais superfície de segurança.

## Do tamanho do seu problema

- **Até ~15–20 pessoas de engenharia:** na maioria dos cenários, um **monolito modular** entrega muito mais velocidade real. Extraia um único serviço apenas onde houver dor comprovada (ex.: processamento pesado de vídeo, isolamento regulatório estrito ou linguagem diferente inevitável).
- **Múltiplos times independentes escalando produto:** aí serviços autônomos pagam o preço de rede porque eliminam fila de coordenação e permitem que cada time evolua no próprio ritmo.

## Como decidir (visão staff)

1. **Qual dor real de hoje some ao separar este serviço** (e qual dor nova nasce)?
2. **Os dados deste novo serviço conseguem viver realmente isolados?** Se continuar compartilhando tabela, adie a separação.
3. **O time tem observabilidade distribuída, entrega segura e orçamento de plantão** para sustentar um novo processo independente?

## Para aprofundar

- **Martin Fowler** ([martinfowler.com](https://martinfowler.com/)): guias clássicos sobre *Microservices* e o pré-requisito *Monolith First*.
- **Em séries vizinhas:** [Cortar o banco compartilhado](/blog/cortar-o-banco-compartilhado/) e [Arquitetura sócio-técnica e carga cognitiva](/blog/arquitetura-socio-tecnica-e-carga-cognitiva/).
