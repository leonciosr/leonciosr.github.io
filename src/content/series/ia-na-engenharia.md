---
title: Trabalhando com IA na Engenharia
description: A IA escreve código; o time decide o que ela precisa saber, o que a máquina confere e o que um humano revisa. Contexto, especificação, verificação e política, com evidência e um caso real.
draft: true
items:
  - title: 'Contexto como produto: o que vai no AGENTS.md'
    level: S
    summary: Cada linha custa atenção em toda tarefa; só compensa o que o agente não descobre sozinho.
  - title: 'Da prosa à máquina: regras que se conferem sozinhas'
    level: S+
    summary: Da regra escrita ao lint, ao hook e à CI, com um caso real deste site.
  - title: Testes como rede de segurança e como sinal para o agente
    level: S+
    summary: Verificador rápido e determinístico, e quantas rodadas antes de chamar um humano.
  - title: 'Revisar código gerado: o gargalo mudou de lugar'
    level: S+
    summary: Velocidade de geração contra capacidade de revisão.
  - title: Especificar antes de gerar, sem virar cascata
    level: S+
    summary: Quando a especificação reduz retrabalho e quando ela fica maior que o código.
  - title: 'Contexto apodrece: manutenção, conflito e precedência'
    level: S+
    summary: Arquivo completo contra arquivo atual, e regras que brigam entre si.
  - title: O arquivo de contexto é código executável
    level: Staff
    summary: Segurança, segredos e a trifeta letal no dia a dia do agente.
  - title: Quando não usar IA
    level: S+
    summary: Velocidade percebida contra medida, e a tarefa em que verificar custa mais que fazer.
  - title: 'Política para times: contexto compartilhado como ativo'
    level: Staff
    summary: Padronizar regras e verificação sem matar a autonomia de cada time.
---

A IA produz código rápido. O que ela não sabe sozinha é como o seu time trabalha, o que importa no seu ecossistema e o que não pode quebrar. Esta série trata do contexto que a IA precisa receber, das regras que a máquina deve conferir em vez de a IA ter de lembrar e da revisão que continua sendo humana, com evidência de pesquisa e o caso real deste próprio site.
