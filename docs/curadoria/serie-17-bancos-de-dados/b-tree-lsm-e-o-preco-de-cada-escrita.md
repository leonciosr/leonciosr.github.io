# Dossiê: Por dentro: B-tree, LSM e o preço de cada escrita (série 17, item 3, S+)

Base: `00-referencias.md` (seção 3 e casos). Fontes abaixo conferidas em 11/12/2026 para este artigo.

| Fonte | O que sustenta no texto | Selo |
|---|---|---|
| [Athanassoulis et al., "Designing Access Methods: The RUM Conjecture", EDBT 2016](https://stratos.seas.harvard.edu/publications/designing-access-methods-rum-conjecture) ([PDF OpenProceedings](https://openproceedings.org/2016/conf/edbt/paper-12.pdf)) | Definições de RO/UO/MO como amplificações; enunciado: teto em dois implica piso no terceiro; é conjectura; exemplos (log só de acréscimo; várias cópias). Mark Callaghan (Facebook) é coautor. | Lido (texto do PDF) |
| [Dong et al., "Optimizing Space Amplification in RocksDB", CIDR 2017](https://cidrdb.org/cidr2017/papers/p82-dong-cidr17.pdf) | Páginas de B-tree 1/2 a 2/3 cheias em produção, amplificação de espaço > 1,5; LSM por níveis ~1,111; revisão de instalações do Facebook: ~50% menos espaço que InnoDB comprimido, escreve 10%–15% do que o InnoDB escreve, lê 10%–20% mais; motivação: espaço como gargalo, CPU < 40%, SSD subutilizado em IOPS; multiplicador 10. | Lido (texto do PDF) |
| [Matsunobu, "MyRocks: A space- and write-optimized MySQL database", 31/08/2016](https://engineering.fb.com/2016/08/31/core-infra/myrocks-a-space-and-write-optimized-mysql-database/) | UDB: 50% menos armazenamento numa região; motivos (páginas comprimidas fixas, páginas gravadas duas vezes, desfragmentação, desgaste do flash); recursos faltantes; muitas camadas ficariam no InnoDB. | Lido |
| [RocksDB wiki, Tuning Guide](https://github.com/facebook/rocksdb/wiki/RocksDB-Tuning-Guide) | Definições das três amplificações e exemplos; exemplo de WA ~33; multiplicador padrão 10 "do not recommend changing"; Bloom 10 bits/chave ~1% de falso positivo. | Lido |
| [RocksDB wiki, Leveled Compaction](https://github.com/facebook/rocksdb/wiki/Leveled-Compaction) | Estrutura L0/L1+; WA "often larger than 10"; `level_compaction_dynamic_level_bytes` padrão desde 8.4, 90% no último nível. | Lido |
| [RocksDB wiki, Write Stalls](https://github.com/facebook/rocksdb/wiki/Write-Stalls) | Gatilhos (memtables, L0, bytes pendentes); desaceleração com ~1 ms por escrita; parada sem prazo; gatilho por família de colunas, freio no banco inteiro. | Lido |
| Código-fonte RocksDB `main`: [options.h](https://github.com/facebook/rocksdb/blob/main/include/rocksdb/options.h), [advanced_options.h](https://github.com/facebook/rocksdb/blob/main/include/rocksdb/advanced_options.h), [db.h](https://github.com/facebook/rocksdb/blob/main/include/rocksdb/db.h) | Padrões: memtable 64 MB, gatilho L0 = 4, L0 slowdown 20 / stop 36, pending 64 GB / 256 GB, `max_write_buffer_number` 2, `delayed_write_rate` 0 → 16 MB/s sem rate limiter, base de nível 256 MB; nomes das propriedades (`rocksdb.estimate-pending-compaction-bytes` etc.). | Lido (baixado em 11/12/2026) |
| [PG docs, Heap-Only Tuples](https://www.postgresql.org/docs/current/storage-hot.html) (PG 19) | Condições do HOT; benefício; `fillfactor`; monitoração por `pg_stat_all_tables`. | Lido |
| [PG docs, B-Tree Indexes](https://www.postgresql.org/docs/current/btree.html) | "Changing the value of only one column covered by one index… always necessitates a new set of index tuples — one for each and every index"; bottom-up deletion. | Lido |
| [PG docs, CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html) e [CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html) | `fillfactor` de tabela padrão 100; B-tree padrão 90 e inserção pela direita. | Lido |
| [PG docs, Routine Vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html) (PG 19) | VACUUM não devolve espaço salvo o fim do arquivo; VACUUM FULL com ACCESS EXCLUSIVE; `REPACK (CONCURRENTLY)` só bloqueia na troca; reescrita exige espaço extra. | Lido |
| [PG docs, Vacuuming config](https://www.postgresql.org/docs/current/runtime-config-vacuum.html) | Padrões do autovacuum: 50 + 0,2, teto 100 mi, 3 workers, naptime 1 min, cost delay 2 ms. | Lido |
| [PG docs, Monitoring stats](https://www.postgresql.org/docs/current/monitoring-stats.html) | Colunas de `pg_stat_wal` (inclui `wal_fpi_bytes`) e de `pg_stat_all_tables` (`n_tup_hot_upd`, `n_tup_newpage_upd`, `n_dead_tup`). | Lido |
| [PG 18 release notes](https://www.postgresql.org/docs/release/18.0/) | `uuidv7()`. | Lido (série, `00-referencias.md`) |
| [MySQL 8.4, InnoDB Multi-Versioning](https://dev.mysql.com/doc/refman/8.4/en/innodb-multi-versioning.html) | Undo, purge; índice secundário marcado e reinserido; purge que fica para trás; transação longa e undo crescendo. | Lido |
| [Ben Dicken, "B-trees and database indexes", PlanetScale, 09/09/2024](https://planetscale.com/blog/btrees-and-database-indexes) | Página InnoDB 16 KB; 682 pares por nó e >300 mi em três níveis; secundário guarda a PK; UUIDv4 espalha inserções; sequencial insere pela direita. | Lido |
| [Uber, 26/07/2016](https://www.uber.com/blog/postgres-to-mysql-migration/) | "all 12 indexes"; amplificação de replicação; InnoDB secundário aponta para PK. | Lido |
| [Adyen, 10/05/2022](https://www.adyen.com/knowledge-hub/postgresql-hot-updates) | Fillfactor 100 → 85; HOT 63,9% → 92,2%; mortas ~70 → ~40 mi; 30 → 24 GB; WAL 3,15 → 2,80 TB/dia; ~9 updates por insert; ressalvas. | Lido |
| [Discord, 06/03/2023](https://discord.com/blog/how-discord-stores-trillions-of-messages) | Compactação atrasada, "gossip dance", lápides travando o migrador, GC, p99 40–125 → 15 ms e 5–70 → 5 ms, 177 → 72 nós. | Lido |
| [Instagram, Rocksandra, 2018](https://instagram-engineering.com/open-sourcing-a-10x-reduction-in-apache-cassandra-tail-latency-d64f86b43589) | Cortado do artigo na revisão (rodada 1): original não lido. | Abstract (site recusou a ferramenta) |
| [Cassandra 5.0, Compaction overview](https://cassandra.apache.org/doc/latest/cassandra/managing/operating/compaction/overview.html) | STCS padrão; UCS recomendada para cargas novas (o texto não diz quando a UCS surgiu, e o artigo não afirma); LCS leitura e updates; TWCS TTL. | Lido |
| [Cassandra 4.1, Use nodetool](https://cassandra.apache.org/doc/4.1/cassandra/troubleshooting/use_nodetool.html) | `tablehistograms`: SSTables por leitura; número alto sugere estratégia errada; `compactionstats`. | Lido |
| [O'Neil et al., LSM-tree, 1996](https://dsf.berkeley.edu/cs286/papers/lsm-acta1996.pdf) | Origem do LSM. | Abstract |
| Preços: [RDS us-east-1 CSV](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonRDS/current/us-east-1/index.csv) (vigência 01/12/2026) | PostgreSQL Multi-AZ: `r7g.large` 0,478/h (16 GiB), `r7g.xlarge` 0,956/h (32 GiB), `r7g.2xlarge` 1,913/h (64 GiB); gp3 Multi-AZ 0,23/GB-mês. | Lido (xlarge lido nesta rodada; os outros na rodada do artigo 2) |
| [Keyspaces us-east-1 JSON](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonMCS/current/us-east-1/index.json) (publicação 14/09/2026) e [doc on-demand](https://docs.aws.amazon.com/keyspaces/latest/devguide/ReadWriteCapacityMode.OnDemand.html) | WRU 0,625/milhão; WCU 0,00065/h; armazenamento 0,25/GB-mês; 1 WRU = linha até 1 KB. | Lido |
| [EBS pricing](https://aws.amazon.com/ebs/pricing/) | gp3 com 3.000 IOPS e 125 MB/s de base. | Lido (preço por MB/s acima da base aparece só como exemplo genérico; não usado) |

## Contas conferidas

- RDS Multi-AZ + 100 GB gp3: 0,478 × 730 = 348,94 + 23 = ~372; 0,956 × 730 = 697,88 + 23 = ~721; 1,913 × 730 = 1.396,49 + 23 = ~1.420. Diferença large → xlarge: 348,94/mês, ~4.187/ano.
- Keyspaces 1.000 escritas/s: 1.000 × 3.600 × 730 = 2,628 bi; × 0,625/mi = 1.642,50. Provisionado a 70%: 1.428,6 WCU × 0,00065 × 730 = 677,86. 10.000/s: 16.425 e 6.778,57.
- Autovacuum: 10 mi linhas → 50 + 2 mi; 500 mi → min(100 mi, 100.000.050) = 100 mi.
- 16 KB / 100 B ≈ 164.

## Análise crítica

- O número do MyRocks é o mais citado e o mais mal usado. Ele vem de uma carga com dado muito maior que a memória, gargalo em espaço de flash e equipe dona do motor; o próprio artigo diz isso. O texto usa o número para mostrar a direção e o contexto, não para prever a fatura de ninguém.
- "LSM é para escrita" esconde que a amplificação de escrita em bytes do LSM por níveis (10 a 30) pode ser menor que a da B-tree em atualizações aleatórias sobre dado maior que a memória (página inteira por mudança). O que o LSM troca é quando e como paga, e o p99 depende da compactação acompanhar.
- Discord e Instagram mostram que a cauda de latência de um LSM depende também da implementação (GC da JVM). ScyllaDB também é LSM: o caso não é "LSM ruim", é "compactação e implementação importam".
- RUM é conjectura (os autores dizem). Útil como pergunta, não como lei.
- Análise própria (marcada no texto): sinais de troca com número, conta do conjunto quente de 12 GB, conta de guardanapo do disco físico.
- Lacunas: Instagram original não abriu (Abstract); não há medição pública de "bytes de WAL por UPDATE" com N índices para citar, por isso o texto ensina a medir em vez de dar número; preço da vazão extra do gp3 não confirmado para us-east-1.

## Rodada 2 (revisão, 12/12/2026)

- [PG 19, REPACK](https://www.postgresql.org/docs/current/sql-repack.html): sintaxe `REPACK (CONCURRENTLY)`; não vale para tabela particionada, `UNLOGGED`, sem chave primária nem identidade de réplica por índice, dentro de bloco de transação, sem slot disponível (`max_repack_replication_slots`); não é seguro para MVCC com snapshot anterior; falha acima de ~104 mi de linhas alteradas durante a execução. Lido.
- [PG 19, WAL config](https://www.postgresql.org/docs/current/runtime-config-wal.html): `wal_compression` padrão `off`, comprime imagens de página inteira; aumentar o intervalo de checkpoints reduz o custo de `full_page_writes`. Lido.
- `pg_stat_wal.wal_fpi_bytes` só no PG 19 (conferido pelo revisor nos docs 18 e 19); `n_tup_newpage_upd` a partir do PG 16 (revisor).
- RocksDB: `filter_policy` padrão `nullptr` (Bloom desligado por padrão; conferido pelo revisor em `table.h`). O 33 do guia: 1 = gravação no L0, sem WAL.
- RUM: o exemplo de leitura mínima é o arranjo esparso (valor = endereço), não várias cópias; compressão no canto do espaço, encarece escrita.
- Adyen: a queda do WAL vem de duas tabelas.
- Sentry ([2015](https://blog.sentry.io/transaction-id-wraparound-in-postgres/)) e Mandrill ([2019](https://mailchimp.com/what-we-learned-from-the-recent-mandrill-outage/)): Lido em `00-referencias.md`.
- Conjunto quente do exemplo ajustado para 8 GB (abaixo do corte de 70% de 16 GiB); bloat de 8 GB a US$ 0,23 = US$ 1,84/mês.
