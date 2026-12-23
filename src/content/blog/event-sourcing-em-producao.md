---
title: 'Event Sourcing em produção e quando ele vira armadilha'
description: 'Gravar toda a história como eventos imutáveis é poderoso em livros-razão financeiros e auditoria — mas cobra caro em evolução de esquema, exclusão pela LGPD e reconstrução de projeções.'
date: 2026-12-22
tags: ['Sistemas Distribuídos', 'Bancos de Dados', 'Engenharia Staff']
series: padroes-de-dados-distribuidos
---

Num sistema comum, quando o saldo de uma conta muda de R$ 100 para R$ 70, o banco sobrescreve o número e perde o caminho. No ***Event Sourcing*** (origem por eventos), o sistema **nunca sobrescreve o estado final**: ele grava apenas a sequência imutável de fatos (*Conta aberta*, *Depósito de 100*, *Saque de 30*), e o estado atual é calculado reproduzindo os eventos em ordem.

Para domínios onde a história exata *é* o produto — como um **livro-razão contábil/financeiro** ou trilha regulatória estrita — o padrão é brilhante. Para um cadastro comum de perfil, carrinho de compras ou catálogo de produtos, ele costuma transformar um projeto simples num pesadelo de manutenção.

**A tese que fecha esta série é honesta: adote Event Sourcing completo apenas quando precisar responder "como o sistema estava exatamente na terça às 14h22?" e não quando você só quer um log de auditoria simples.**

O conflito direto entre imutabilidade e exclusão de dados pessoais está aprofundado em [LGPD na arquitetura real, parte 1](/blog/lgpd-na-arquitetura-real-parte-1/).

## As quatro armadilhas que aparecem no segundo ano

| Armadilha | O que acontece na prática | Como mitigar (custo extra) |
| --- | --- | --- |
| **1. Evoluir eventos antigos** | Um evento gravado em 2024 tem formato diferente do código de 2027 — e você não pode simplesmente rodar um `UPDATE` na história | Conversores de versão na leitura (*upcasters*) que traduzem eventos antigos para o formato novo para sempre |
| **2. Exclusão pela LGPD** | O cliente exige apagar seus dados pessoais, mas o log de eventos é imutável por definição | Separar dados pessoais em cofre com criptografia por usuário (*crypto-shredding*) ou manter o dado fora do evento |
| **3. Reconstrução lenta** | Entidades antigas com centenas de milhares de eventos demoram segundos para recalcular o estado atual | Fotos periódicas (*snapshots*) do estado — o que adiciona lógica extra de invalidação |
| **4. Consultas sob demanda difíceis** | "Quantos clientes do Sul compraram ontem?" não se responde bem lendo um log sequencial | Exige projeções de leitura separadas ([CQRS](/blog/cqrs-sem-cerimonia/)) mantidas em paralelo em banco relacional |

## A alternativa mais barata (80% do valor, 20% da dor)

Antes de adotar Event Sourcing puro, pergunte se **estado atual + tabela separada de histórico imutável (auditoria)** na mesma transação não resolve exatamente o que o negócio precisa. Você mantém consultas simples, exclusão de dados viável e rastreabilidade completa sem pagar o custo perpétuo de *upcasters* e projeções.

## Do tamanho do seu problema

- **Maioria dos produtos SaaS e APIs de negócio:** use tabela de estado atual + tabela de auditoria simples (ou caixa de saída transacional, *outbox*, quando precisar publicar eventos). Reserve *Event Sourcing* completo apenas para o módulo contábil/financeiro onde cada centavo precisa ser reconstruído por fatos imutáveis.
- **Domínios realmente orientados à história:** invista desde o início em versionamento explícito de eventos, *snapshots* automáticos, separação estrita de dados pessoais e testes de compatibilidade reproduzindo eventos antigos.

## Como decidir (visão staff)

1. **O negócio realmente precisa reconstruir o passado em qualquer data**, ou só precisa saber *quem* mudou *o quê* ontem?
2. **Quantos engenheiros no time já operaram Event Sourcing em produção** (incluindo migração de esquema de eventos antigos)? Sem experiência prévia, o custo de aprendizado cobra caro.
3. **Como vamos apagar os dados pessoais de um usuário** se o titular exercer esse direito amanhã?

## Para aprofundar

- **Martin Fowler — *Event Sourcing*** ([martinfowler.com](https://martinfowler.com/)).
- **Na série:** [CQRS sem cerimônia](/blog/cqrs-sem-cerimonia/) e [Transações distribuídas (2PC) e reconciliação](/blog/transacoes-distribuidas-2pc-e-reconciliacao/).
- **Em séries vizinhas:** [LGPD na arquitetura real, parte 1](/blog/lgpd-na-arquitetura-real-parte-1/).
