---
title: 'BFF (Backend for Frontend): quando ajuda e quando duplica regra de negócio'
description: 'Um adaptador por tipo de cliente reduz chamadas em redes móveis e desacopla entregas — mas vira dor de cabeça quando começa a absorver regras de negócio que pertencem ao domínio.'
date: 2026-12-22
tags: ['APIs e Comunicação', 'Arquitetura', 'Engenharia Staff']
series: apis-e-comunicacao
---

Um aplicativo móvel e um painel administrativo web usam a mesma API genérica. Para montar a tela inicial do celular, o app precisa fazer seis chamadas sequenciais, baixar dados gigantes que nunca exibe e lidar com diferenças de formato entre versões antigas do app ainda instaladas. Para resolver isso, surge o **BFF (*Backend for Frontend*)**: uma fina camada de adaptação dedicada a cada tipo de experiência de cliente (um BFF para o app móvel, outro para o painel web).

O padrão é ótimo — até o dia em que alguém começa a colocar cálculo de desconto, regra de permissão e validação de fraude dentro de **cada** BFF separado. Em seis meses, o app móvel e a web calculam preços diferentes.

**A tese que fecha esta série é simples: um BFF é um tradutor e agregador de tela, nunca um lar para regras de negócio.**

## Quando o BFF realmente paga o custo

| Situação | Compensa ter BFF? | Por quê |
| --- | --- | --- |
| **App móvel com versões antigas vivas** + web mudando todo dia | **Sim** | O BFF absorve compatibilidade de telas antigas e junta várias chamadas numa só resposta leve |
| **Apenas um único cliente web** falando com um monolito | **Não** | Só adiciona mais um salto de rede e um serviço para implantar sem ganho real |
| **Times distintos** cuidando de Web, Mobile e Plataforma | **Sim (com fronteira clara)** | Cada time de interface ajusta o formato da própria tela sem travar o time dos serviços centrais |
| **Regras de negócio duplicadas entre dois BFFs** | **Sinal de erro** | A regra precisa descer para o serviço de domínio imediatamente |

## A regra de higiene que mantém o BFF enxuto

Tudo que um BFF deveria fazer cabe em quatro verbos: **agregar** (chamar dois ou três serviços em paralelo), **filtrar** (devolver só os campos daquela tela), **formatar** (adaptar nomes e estruturas para o cliente) e **orquestrar resposta degradada** (esconder um bloco secundário se um serviço falhar).

Se você precisa testar um BFF pensando em regra financeira ou estado de pedido, a lógica está no andar errado.

## Do tamanho do seu problema

- **Um único produto web (ou web + app simples):** dispense BFF separado. Um módulo de rotas dedicadas no próprio servidor já agrega respostas sem custo extra de implantação nem de rede.
- **Vários canais com ritmos e restrições distintos (móvel, web, TV, parceiros):** aí um BFF por experiência dá velocidade real aos times de cliente — desde que seja dono apenas da camada de apresentação.

## Como decidir (visão staff)

1. **Quem é dono do BFF?** Ele deve pertencer ao **time daquele cliente** (ex.: time Mobile), nunca a um time central distante que vira fila de espera.
2. **Quantos cálculos de domínio vivem lá dentro hoje?** Audite a cada trimestre para puxar regras que escorregaram de volta ao núcleo.
3. **Se um serviço secundário demorar**, o BFF tem prazo curto para devolver o resto da tela sem travar? Essa é uma das melhores funções dele.

## Para aprofundar

- **Martin Fowler / Sam Newman — padrão *Backends For Frontends*** ([martinfowler.com](https://martinfowler.com/)).
- **Na série:** [REST, gRPC e GraphQL](/blog/rest-grpc-e-graphql/) e [Versionar e paginar APIs](/blog/versionar-e-paginar-apis/).
