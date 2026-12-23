---
title: 'Versionar e paginar APIs sem quebrar quem consome'
description: 'Por que paginação por deslocamento pula itens sob escrita viva e fica lenta em páginas fundas — e como evoluir APIs de forma aditiva antes de criar uma nova versão inteira.'
date: 2026-12-22
tags: ['APIs e Comunicação', 'Bancos de Dados', 'Arquitetura']
series: apis-e-comunicacao
---

Dois defeitos silenciosos costumam aparecer só quando uma API cresce de verdade. O primeiro é a paginação por deslocamento (*offset*, "pule 10.000 registros e me dê 20"): além de obrigar o banco a varrer e descartar dez mil linhas, **quando um item novo é inserido enquanto o usuário passa da página 1 para a página 2, o mesmo item aparece duplicado ou um item desaparece**. O segundo é criar uma `/v2/` inteira toda vez que um campo muda, obrigando o time a manter três versões quase iguais por anos.

**A tese deste artigo é direta: pague o custo da paginação por cursor nas listas vivas desde cedo e prefira evolução compatível aditiva a multiplicar versões inteiras da API.**

A estratégia mais ampla de compatibilidade entre times e contratos está em [Contratos primeiro e evolução compatível](/blog/contratos-primeiro-e-evolucao-compativel/).

## Deslocamento (*offset*) × cursor (*keyset*)

| Critério | Paginação por deslocamento (*offset*) | Paginação por cursor (*keyset*) |
| --- | --- | --- |
| **Consistência com escritas vivas** | **Ruim:** pula ou duplica itens quando registros entram ou saem | **Excelente:** retoma exatamente após o último item visto |
| **Custo em páginas profundas** | Linear (fica cada vez mais lenta) | **Constante** com índice adequado (vai direto ao ponto) |
| **Pular direto para "página 42"** | Fácil | Não é feito para isso (feito para próximo/anterior) |
| **Onde usar** | Pequenos cadastros administrativos estáticos | Linhas do tempo (*feeds*), históricos de transação, logs, sincronização entre sistemas |

> **Dica prática:** use um desempate único na ordenação (por exemplo, data de criação + identificador único) dentro do cursor opaco para que dois registros criados no mesmo milissegundo nunca se percam.

## Versionamento sem multiplicar versões

1. **Mudança aditiva não precisa de nova versão:** adicionar campo opcional na resposta ou novo endpoint ao lado do antigo mantém clientes velhos funcionando intactos.
2. **Quando quebrar for inevitável**, escolha uma estratégia explícita (caminho `/v2/`, cabeçalho de versão ou data de versão no estilo usado pela Stripe) — e **mantenha o número de versões ativas pequeno**.
3. **Aposentadoria com dado, não só aviso:** anuncie a depreciação com prazo claro, acompanhe nos logs *quem* ainda chama a rota antiga e só desligue quando o uso zerar (ou após acordo direto com os últimos integradores).

## Do tamanho do seu problema

- **API interna pequena:** paginação por cursor nas listas que crescem sem limite e mudanças aditivas no contrato existente.
- **API pública com centenas de integradores:** cursor opaco com teto máximo de itens por página, versão explícita apenas para quebras reais e política pública de janela de depreciação.

## Como decidir (visão staff)

1. **Existe teto máximo de tamanho de página?** Sem limite, um cliente pode pedir um milhão de registros numa única chamada e derrubar a API.
2. **Um cliente precisa mesmo de "ir para página 50"?** Se não precisa, troque *offset* por cursor antes de a tabela passar de cem mil linhas.
3. **A nova versão que estamos propondo é uma quebra real** ou apenas preguiça de adicionar um campo novo preservando o antigo?

## Para aprofundar

- **Stripe Engineering** ([stripe.com/blog/engineering](https://stripe.com/blog/engineering)): modelo de evolução compatível e paginação por cursor em APIs públicas.
- **Em séries vizinhas:** [Contratos primeiro e evolução compatível](/blog/contratos-primeiro-e-evolucao-compativel/) e [Índices de verdade e o plano de execução](/blog/indices-e-o-plano-de-execucao/).
