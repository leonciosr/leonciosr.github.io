---
title: Bancos de Dados para Quem Decide
description: SQL ou NoSQL sem moda. Postgres com JSONB ou MongoDB, DynamoDB, Cassandra, analítico e distribuído, com prós e contras reais, como cada um falha e quanto custa.
draft: true
items:
  - title: O que um banco promete de verdade
    level: S
    summary: Modelo de dados, durabilidade e consistência, e o que acontece quando a promessa falha.
  - title: 'SQL ou NoSQL: a pergunta errada'
    level: S+
    summary: Padrão de acesso, consistência e operação decidem; o rótulo não.
  - title: 'Por dentro: B-tree, LSM e o preço de cada escrita'
    level: S+
    summary: Amplificação de escrita, leitura e espaço, e por que isso decide o banco.
  - title: Índices de verdade e o plano de execução
    level: S+
    summary: Compostos, parciais e de cobertura, o EXPLAIN e o índice que piora tudo.
  - title: 'Isolamento e anomalias: o que a transação não protege'
    level: S+
    summary: Read committed, snapshot e serializable, lost update e write skew no Postgres e no MySQL.
  - title: 'Postgres com JSONB ou MongoDB, parte 1: o documento'
    level: S+
    summary: Modelagem, índices, validação de esquema e o custo de atualizar um documento.
  - title: 'Postgres com JSONB ou MongoDB, parte 2: escala, operação e custo'
    level: Staff
    summary: Réplicas, sharding, transações, licença e a fatura de cada caminho.
  - title: 'DynamoDB: modelar pelo padrão de acesso'
    level: S+
    summary: Chave de partição, tabela única, partição quente e a conta por requisição.
  - title: 'Cassandra e ScyllaDB: escrita em massa e o que se perde'
    level: S+
    summary: Wide-column, quórum, tombstones e quando a troca vale.
  - title: 'Escalar o relacional: réplicas, conexões e particionamento'
    level: S+
    summary: Pool de conexões, réplica atrasada, partição por tempo e o limite de uma máquina.
  - title: 'Sharding e SQL distribuído: Citus, Vitess, Spanner e companhia'
    level: Staff
    summary: Quando fatiar, a chave de shard e o que o SQL distribuído cobra.
  - title: 'Transacional ou analítico: quando o relatório sai do banco principal'
    level: S+
    summary: OLTP e OLAP, armazenamento colunar, ClickHouse, DuckDB e o data warehouse.
  - title: 'Séries temporais, busca e grafo: os bancos de nicho'
    level: S+
    summary: Quando um banco especializado paga a operação extra.
  - title: 'Backup, PITR e o RPO que você promete'
    level: S+
    summary: Restaurar de verdade, RPO e RTO e o teste que quase ninguém faz.
  - title: 'Banco gerenciado: RDS, Aurora, serverless e a conta'
    level: Staff
    summary: IOPS, armazenamento, réplicas, Neon e Supabase e o penhasco de custo.
  - title: 'Persistência poliglota: quando dois bancos valem'
    level: Staff
    summary: O custo de sincronizar, a consistência entre eles e o banco que sobra.
  - title: Como escolher o banco
    level: Staff
    summary: As perguntas com número e os sinais para revisar a escolha.
---

Muita gente escolhe o banco pela fama: MongoDB porque "é flexível", DynamoDB porque "escala", Postgres porque "todo mundo usa". Quase sempre a decisão certa existe, mas ela vem do padrão de acesso, da consistência que o negócio exige, de quem vai operar e da fatura, não do rótulo SQL ou NoSQL. O Postgres guarda documento com JSONB e índice; o MongoDB tem transação com várias coleções; o DynamoDB é barato num padrão e caro no outro. Esta série compara os caminhos com prós e contras reais, mostra como cada um falha em produção e quanto custa, para você escolher com segurança e saber o sinal de que chegou a hora de trocar.
