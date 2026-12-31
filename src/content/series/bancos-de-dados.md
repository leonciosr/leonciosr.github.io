---
title: Bancos de Dados para Quem Decide
description: SQL ou NoSQL sem moda. Postgres com JSONB ou MongoDB, DynamoDB, Cassandra, analítico e distribuído, com prós e contras reais, como cada um falha e quanto custa.
cover: ../../assets/series/bancos-de-dados.jpeg
items:
  - title: 'O que um banco promete quando a energia cai'
    level: S
    summary: 'WAL, fsync, flush e padrões de fábrica: o que se perde num desligamento e como testar.'
    slug: o-que-um-banco-promete-quando-a-energia-cai
  - title: 'SQL ou NoSQL: a pergunta errada'
    level: S+
    summary: Padrão de acesso, consistência e operação decidem; o rótulo não.
    slug: sql-ou-nosql-a-pergunta-errada
  - title: 'Por dentro: B-tree, LSM e o preço de cada escrita'
    level: S+
    summary: Amplificação de escrita, leitura e espaço, e por que isso decide o banco.
    slug: b-tree-lsm-e-o-preco-de-cada-escrita
  - title: Índices de verdade e o plano de execução
    level: S+
    summary: Compostos, parciais e de cobertura, o EXPLAIN e o índice que piora tudo.
    slug: indices-e-o-plano-de-execucao
  - title: 'Isolamento e anomalias: o que a transação não protege'
    level: S+
    summary: Read committed, snapshot e serializable, lost update e write skew no Postgres e no MySQL.
    slug: isolamento-e-anomalias
  - title: 'Escalar o relacional: réplicas, conexões e particionamento'
    level: S+
    summary: Pool de conexões, réplica atrasada, partição por tempo, o VACUUM que derruba e o limite de uma máquina.
    slug: escalar-o-relacional
  - title: 'Postgres com JSONB ou MongoDB, parte 1: o documento'
    level: S+
    summary: Modelagem, índices, validação de esquema e o custo de atualizar um documento.
    slug: jsonb-ou-mongodb-parte-1
  - title: 'Postgres com JSONB ou MongoDB, parte 2: escala, operação e custo'
    level: Staff
    summary: Réplicas, sharding, transações, licença e a fatura de cada caminho.
    slug: jsonb-ou-mongodb-parte-2
  - title: 'DynamoDB: modelar pelo padrão de acesso'
    level: S+
    summary: Chave de partição, tabela única, partição quente e a conta por requisição.
    slug: dynamodb-modelar-pelo-padrao-de-acesso
  - title: 'Cassandra e ScyllaDB: escrita em massa e o que se perde'
    level: S+
    summary: Wide-column, quórum, tombstones e quando a troca vale.
    slug: cassandra-e-scylladb-escrita-em-massa
  - title: 'Sharding, parte 1: fatiar o seu Postgres ou MySQL'
    level: Staff
    summary: A chave de shard, Citus e Vitess, e o que Instagram, Notion, Figma e Shopify fizeram.
    slug: sharding-parte-1-fatiar-o-seu-banco
  - title: 'Sharding, parte 2: o SQL distribuído que fatia por você'
    level: Staff
    summary: 'Spanner, CockroachDB e Aurora DSQL: o que resolvem e o que cobram em retry, hotspot e licença.'
    slug: sharding-parte-2-sql-distribuido
  - title: 'Transacional ou analítico: quando o relatório sai do banco principal'
    level: S+
    summary: OLTP e OLAP, armazenamento colunar, ClickHouse, DuckDB e o data warehouse.
    slug: transacional-ou-analitico
  - title: 'Contratos de dados, tabelas abertas e camada semântica: do banco analítico à IA sem envenenamento'
    level: Staff
    summary: Contratos semânticos (ODCS) com quarentena, Apache Iceberg (snapshots, time travel, compactação e LGPD) e camada semântica única para humanos e agentes.
    slug: contratos-de-dados-tabelas-abertas-e-camada-semantica
  - title: 'Séries temporais, busca e grafo: os bancos de nicho'
    level: S+
    summary: Quando um banco especializado paga a operação extra.
    slug: series-temporais-busca-e-grafo
  - title: 'Backup, PITR e o RPO que você promete'
    level: S+
    summary: Restaurar de verdade, RPO e RTO e o teste que quase ninguém faz.
    slug: backup-pitr-e-o-rpo-que-voce-promete
  - title: 'Banco gerenciado: RDS, Aurora, serverless e a conta'
    level: Staff
    summary: IOPS, armazenamento, réplicas, Neon e Supabase e o penhasco de custo.
    slug: banco-gerenciado-rds-aurora-serverless
  - title: 'Persistência poliglota: quando dois bancos valem'
    level: Staff
    summary: O custo de sincronizar, a consistência entre eles e o banco que sobra.
    slug: persistencia-poliglota
  - title: Como escolher o banco
    level: Staff
    summary: As perguntas com número e os sinais para revisar a escolha.
    slug: como-escolher-o-banco
---

Muita gente escolhe o banco pela fama: MongoDB porque "é flexível", DynamoDB porque "escala", Postgres porque "todo mundo usa". Quase sempre a decisão certa existe, mas ela vem do padrão de acesso, da consistência que o negócio exige, de quem vai operar e da fatura, não do rótulo SQL ou NoSQL. O Postgres guarda documento com JSONB e índice; o MongoDB tem transação com várias coleções; o DynamoDB é barato num padrão e caro no outro. Esta série compara os caminhos com prós e contras reais, mostra como cada um falha em produção e quanto custa, para você escolher com segurança e saber o sinal de que chegou a hora de trocar.
