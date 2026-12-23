---
title: 'CQRS sem cerimônia: separar leitura e escrita só onde dói'
description: 'CQRS não exige dois bancos diferentes nem Event Sourcing. Como começar com consultas otimizadas e réplicas de leitura — e o preço real do atraso entre escrever e enxergar.'
date: 2026-12-22
tags: ['Sistemas Distribuídos', 'Arquitetura', 'Bancos de Dados']
series: padroes-de-dados-distribuidos
---

Um relatório gerencial pesado que cruza cinco tabelas e agrega seis meses de vendas começa a travar o checkout toda segunda-feira de manhã. Em outro caso, uma equipe empolgada implementa **CQRS** (*Command Query Responsibility Segregation*, separação entre o modelo de escrita/comando e o modelo de leitura/consulta) completo para um cadastro simples de vinte usuários — duplicando tudo em Postgres, fila Kafka e Elasticsearch desde o primeiro mês.

**A tese deste artigo é direta: CQRS é um espectro — comece sempre no degrau mais barato que alivia a leitura sem introduzir dois bancos para sincronizar.**

O impacto do atraso de leitura na interface está detalhado em [Consistência eventual na experiência do usuário](/blog/consistencia-eventual-na-experiencia-do-usuario/).

## Os quatro degraus do CQRS pragmático

| Degrau | Como funciona | Custo e atraso |
| --- | --- | --- |
| **1. Mesma tabela, consultas separadas** | Escrita passa pelo modelo rico de domínio; leitura usa consultas SQL enxutas e índices dedicados (sem carregar objetos inteiros) | Zero infraestrutura extra, consistência imediata |
| **2. Visão materializada / tabela de resumo** | Uma tabela otimizada para leitura é atualizada em lote ou por evento dentro do mesmo banco | Baixo custo; atraso pequeno e previsível |
| **3. Réplica de leitura** | Escrita vai ao nó primário; relatórios e painéis leem de réplicas dedicadas | Custo moderado; atraso típico de milissegundos a segundos |
| **4. Banco especializado separado** | Postgres para transação + motor de busca ou analítico (ex.: OpenSearch / ClickHouse) alimentado por eventos ou captura de mudanças do banco (*CDC*) | Alto custo operacional; exige lidar com reprocessamento e consistência eventual |

## O risco que sempre aparece na prática

No instante em que o usuário salva um cadastro e a tela recarrega lendo de uma projeção atrasada, **o dado recém-salvo "desaparece" por dois segundos** e o usuário acha que o sistema perdeu a alteração. Se você subir para os degraus 3 ou 4, precisa planejar a experiência de *"ler a própria escrita"* (por exemplo, atualizar o estado local da tela ou ler do primário por poucos segundos após salvar).

## Do tamanho do seu problema

- **Maioria dos produtos:** fique nos degraus 1 e 2. Separe o código de leitura pesada do núcleo de escrita sem adicionar nenhum banco extra.
- **Sistemas com desproporção extrema de leitura ou busca textual/analítica pesada:** suba para réplica de leitura ou projeção dedicada apenas naquele fluxo específico — nunca no sistema inteiro por padrão.

## Como decidir (visão staff)

1. **A lentidão é realmente de concorrência entre leitura e escrita** ou apenas falta de índice bom? Sempre meça o plano de execução antes de duplicar dados.
2. **Qual atraso máximo o usuário tolera** entre gravar e ver na tela?
3. **Se a projeção de leitura corromper ou ficar para trás**, quanto tempo leva para reconstruir do zero a partir da fonte principal?

## Para aprofundar

- **Martin Fowler — *CQRS*** ([martinfowler.com](https://martinfowler.com/)): aviso clássico do próprio autor sobre aplicar o padrão apenas onde o benefício paga a complexidade.
- **Na série:** [Event Sourcing em produção e quando vira armadilha](/blog/event-sourcing-em-producao/).
- **Em séries vizinhas:** [Consistência eventual na experiência do usuário](/blog/consistencia-eventual-na-experiencia-do-usuario/).
