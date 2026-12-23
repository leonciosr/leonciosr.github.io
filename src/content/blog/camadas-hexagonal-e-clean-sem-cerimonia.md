---
title: 'Camadas, Hexagonal e Clean Architecture: separar domínio sem cerimônia'
description: 'Como proteger a regra de negócio de acoplamento com banco, HTTP e bibliotecas externas sem criar sete camadas de mapeadores vazios para cada operação simples.'
date: 2026-12-22
tags: ['Arquitetura', 'Modelagem de Domínio', 'Engenharia Staff']
series: estilos-e-evolucao-de-arquitetura
---

Um serviço simples de cadastro de planos ganha "arquitetura limpa" por padrão: para retornar uma lista com nome e preço, a requisição atravessa controlador, mapeador de entrada, caso de uso, interface de serviço, implementação de serviço, interface de repositório, implementação de repositório, modelo de banco, entidade de domínio e mapeador de saída. Mudar um único campo novo exige editar oito arquivos idênticos que apenas repassam dados de um lado para o outro.

No extremo oposto, outro projeto mistura cálculo de multa, regra de permissão e consultas SQL direto dentro da rota HTTP: na hora de testar a regra de negócio ou reutilizar a mesma operação numa fila assíncrona, tudo precisa ser reescrito.

**A tese que abre esta série é prática: a única regra que realmente importa em camadas, Hexagonal e Clean Architecture é a direção da dependência — o núcleo de regras não deve depender de detalhes externos caros de trocar ou testar. Tudo além disso só entra quando a complexidade do domínio pagar o aluguel.**

Este texto conversa diretamente com [Padrões de projeto que ainda pagam aluguel em 2027](/blog/padroes-que-ainda-pagam-aluguel/).

## O que cada estilo realmente pede

| Abordagem | Ideia útil para manter | Excesso comum para cortar |
| --- | --- | --- |
| **Camadas simples** | Separar entrada (HTTP/fila), lógica de negócio e acesso a dados | Deixar a regra de negócio acoplada a tipos do framework web |
| **Hexagonal (Portas e Adaptadores)** | Isolar o núcleo atrás de fronteiras explícitas nas saídas caras ou instáveis (pagamento, IA, e-mail, relógio) | Criar interface artificial para **toda** função interna que nunca terá segunda implementação |
| **Clean Architecture** | Garantir que as dependências apontem sempre para dentro (do detalhe para a regra) | Quatro ou cinco cópias quase iguais do mesmo objeto traduzidas entre pastas a cada chamada |

## Quando a cerimônia mata a legibilidade

A chegada dos agentes de IA agravou esse vício: se você pede *"monte seguindo Clean Architecture"*, o agente gera dez arquivos de indireção sem pestanejar. O preço real aparece toda semana na manutenção — tanto para pessoas novas no time quanto para o próprio agente tentando descobrir onde a regra realmente acontece.

> **Regra de bolso pragmática:** para leitura simples de tela (listar e filtrar), vá direto da rota à consulta otimizada sem inventar entidade rica nem caso de uso intermediário. Reserve a blindagem Hexagonal para **regras que movem dinheiro, permissão, estado crítico ou falam com terceiros instáveis**.

## Do tamanho do seu problema

- **Operações básicas de cadastro (CRUD) e consultas diretas:** duas camadas bem claras (borda de entrada + acesso a dados) resolvem rápido e sem ruído.
- **Núcleo de negócio rico (cobrança, risco, motor de decisão):** isole as regras em funções/módulos puros testáveis sem subir servidor nem banco, e coloque adaptadores finos apenas nas fronteiras externas.

## Como decidir (visão staff)

1. **Se eu trocar o provedor de pagamento ou disparar esta regra por fila amanhã**, preciso reescrever a regra de negócio? Se sim, falhou a separação de dependência.
2. **Quantos arquivos eu abro apenas para adicionar um campo opcional?** Se forem mais de três em um fluxo simples, corte camadas de repasse vazio.
3. **Os testes das regras críticas rodam em milissegundos sem infraestrutura externa?** Esse é o verdadeiro teste de uma boa separação.

## Para aprofundar

- **Martin Fowler** ([martinfowler.com](https://martinfowler.com/)): ensaios pragmáticos sobre arquitetura em camadas, portas e adaptadores e evitar abstração prematura.
- **Na série:** [Monolito modular: fronteiras e testes](/blog/monolito-modular-fronteiras-e-testes/) e [Como escolher o estilo de arquitetura](/blog/como-escolher-o-estilo-de-arquitetura/).
- **Em séries vizinhas:** [Padrões de projeto que ainda pagam aluguel em 2027](/blog/padroes-que-ainda-pagam-aluguel/).
