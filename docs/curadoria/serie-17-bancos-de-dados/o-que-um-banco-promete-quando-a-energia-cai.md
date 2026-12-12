# Dossiê: O que um banco promete quando a energia cai

Série 17, item 1 (S). Base: `00-referencias.md`, seção 1. Leitura complementar feita em 11/12/2026 para este artigo. Selos como no mapa da série (Lido, Abstract, Não lido).

## Fontes

| Tema | Fonte | O que sustenta no artigo | Selo |
|---|---|---|---|
| Parâmetros do WAL no Postgres | [WAL Configuration](https://www.postgresql.org/docs/current/runtime-config-wal.html) | `synchronous_commit` com cinco valores, `on` padrão; `off` com atraso máximo de 3 × `wal_writer_delay`; `wal_writer_delay` 200 ms; `fsync=off` pode causar corrupção irrecuperável; "High quality hardware alone is not a sufficient justification"; `full_page_writes` padrão `on` e por quê; `fdatasync` padrão no Linux; `SET LOCAL synchronous_commit TO OFF`. | Lido |
| Confiabilidade do WAL | [Reliability and the Write-Ahead Log](https://www.postgresql.org/docs/current/wal-reliability.html) | Três caches (SO, controladora, disco); BBU; SATA de consumo e muitos SSDs com cache volátil; SSDs que não honram flush por padrão; páginas de 8 KB parcialmente gravadas; CRC-32C por registro; checksums por padrão; `pg_test_fsync` e `diskchecker.pl`. | Lido |
| Commit assíncrono | [Asynchronous Commit](https://www.postgresql.org/docs/current/wal-async-commit.html) | Perda, não corrupção; exemplo do caixa eletrônico; registro de eventos como uso legítimo; modo por transação; diferença para `fsync=off`. | Lido |
| Replicação do Postgres | [Log-Shipping Standby Servers](https://www.postgresql.org/docs/current/warm-standby.html) | Assíncrona por padrão, perda proporcional ao atraso no failover; síncrona espera WAL em disco do standby; commits podem nunca terminar se o standby síncrono cair; `FIRST`/`ANY`. | Lido |
| pg_test_fsync | [pg_test_fsync](https://www.postgresql.org/docs/current/pgtestfsync.html) | Mede tempo médio de sync por método; 5 s por teste. | Lido |
| fsyncgate | [LWN, "PostgreSQL's fsync() surprise"](https://lwn.net/Articles/752063/), Jonathan Corbet, 18/04/2018 | Craig Ringer reportou no fim de março de 2018; páginas marcadas como limpas após erro; "silent corruption". | Lido |
| fsyncgate, correção | [Notas do PG 11.2](https://www.postgresql.org/docs/release/11.2/), 14/02/2019; [wiki Fsync Errors](https://wiki.postgresql.org/wiki/Fsync_Errors) | PANIC por padrão, `data_sync_retry`; backport até 9.4; InnoDB e WiredTiger fizeram mudanças parecidas (segundo o wiki). | Lido |
| fsync no Linux | [fsync(2)](https://man7.org/linux/man-pages/man2/fsync.2.html) | Inclui flush do cache do disco; não garante a entrada do diretório. | Lido |
| Aplicações e falha de fsync | [Rebello et al., ATC 2020](https://www.usenix.org/conference/atc20/presentation/rebello) | ext4, XFS, Btrfs marcam páginas limpas; PostgreSQL, LMDB, LevelDB, SQLite, Redis: nenhum protege totalmente. | Abstract |
| ALICE | [Pillai et al., OSDI 2014](https://www.usenix.org/conference/osdi14/technical-sessions/presentation/pillai) | 60 vulnerabilidades em 11 aplicações; BOB mostra propriedades de persistência variando entre 6 sistemas de arquivos Linux. | Abstract |
| MySQL | [InnoDB startup options](https://dev.mysql.com/doc/refman/8.4/en/innodb-parameters.html) | `innodb_flush_log_at_trx_commit` 0/1/2, "not 100% guaranteed", "up to one second"; SO e disco que "fool the flush-to-disk operation"; `innodb_doublewrite` padrão ON. | Lido |
| MySQL binlog | [Binary logging options](https://dev.mysql.com/doc/refman/8.4/en/replication-options-binary-log.html) | `sync_binlog` padrão 1; 0 e N podem perder transações do binlog em queda de energia. | Lido |
| MongoDB write concern | [Write Concern](https://www.mongodb.com/docs/manual/reference/write-concern/) | Padrão implícito `w: "majority"` (exceção com árbitros); `writeConcernMajorityJournalDefault` padrão true; `w: <número>` sem `j` = memória; `j: true` sozinho não impede rollback; `w: 1` pode ser revertido. | Lido |
| MongoDB journal | [Journaling](https://www.mongodb.com/docs/manual/core/journaling/) | Sync a cada 100 ms (`commitIntervalMs`); `j: true` força sync; journal sempre ligado desde 6.1. | Lido |
| RDS Multi-AZ instância | [Multi-AZ DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html) | Standby síncrono em outra AZ; não serve leitura; latência de commit maior. | Lido |
| RDS Multi-AZ cluster | [Multi-AZ DB cluster](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html) | Semissíncrono, confirmação de ao menos um leitor; failover para o leitor mais adiantado. | Lido |
| Aurora | [Aurora storage](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html); [FAQ de disponibilidade](https://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-faq-availability-and-durability.html) | Segmentos de 10 GiB replicados 6× em 3 AZs; perde 2 cópias sem perder escrita, 3 sem perder leitura; réplica promovida "without any data loss"; failover típico em até 30 s; instância única recriada numa AZ saudável "with no data loss" (melhor esforço), logo a réplica compra velocidade de failover, não durabilidade; Global Database com atraso típico abaixo de 1 s. | Lido |
| Aurora quórum 4/6 | [Aurora under the hood](https://aws.amazon.com/blogs/database/amazon-aurora-under-the-hood-quorum-and-correlated-failure/) | 4/6 escrita, 3/6 leitura. Corpo não carregou; só confirmado por busca. Não usado como número no artigo (usei a FAQ). | Abstract |
| Jepsen NATS | [NATS 2.12.1](https://jepsen.io/analyses/nats-2.12.1), 08/12/2025 | fsync a cada 2 min com ack imediato; ~30 s perdidos (131.418 de 930.005) em falta de energia simulada com LazyFS; risco documentado. | Lido |
| Jepsen Galera | [MariaDB Galera 12.1.2](https://jepsen.io/analyses/mariadb-galera-cluster-12.1.2), 16/03/2026 | Doc da MariaDB recomenda flush 0 com Galera; perda em queda coordenada; com 1, menos perda, não zero. | Lido |
| Preços RDS | Tabela de preços do `00-referencias.md` (Price List API, 11/12/2026) | r7g.large Single-AZ 0,239/h e Multi-AZ 0,478/h; gp3 0,115 e 0,23/GB-mês; Aurora r7g.large 0,276/h. | Lido |

## Análise crítica

- A literatura popular trata durabilidade como binária ("o banco é ACID"). As fontes mostram uma cadeia de caches, e cada elo tem um padrão de fábrica. O artigo deve medir a janela em transações, não em adjetivos.
- O argumento "a réplica cobre o disco" aparece em documentação de fornecedor (Galera recomenda flush 0; NATS confirma antes do fsync) e o Jepsen mostra onde ele cai: falha correlacionada (energia, kernel, várias quedas seguidas). É a tese central.
- fsyncgate e ALICE mostram que mesmo com tudo "certo" no banco o contrato depende do kernel e do sistema de arquivos. O nível do artigo é S: explicar a ideia e a consequência prática (PANIC é desejável, versão do kernel importa), sem detalhar errseq.
- Gerenciado: RDS Multi-AZ e Aurora mudam o elo do disco e da réplica, não os parâmetros do motor. Não verifiquei quais parâmetros de durabilidade o RDS deixa mudar no parameter group; o artigo fala em "conferir", sem afirmar.
- Lacuna: nenhum número público e confiável de latência de fsync por tipo de volume de nuvem; o artigo manda medir com `pg_test_fsync`.
