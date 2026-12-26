# Dossiê — Série 2: Padrões de Dados Distribuídos

Criado em **2026-12-22** (expandido em **2026-12-25**) para os cinco artigos da **Série 2** (`padroes-de-dados-distribuidos`), após a cirurgia de sobreposições de [plano-editorial-onda-2-2027.md](../../plano-editorial-onda-2-2027.md):

1. `consistent-hashing-e-nos-virtuais` (`S+`)
2. `transacoes-distribuidas-2pc-e-reconciliacao` (`S+`)
3. `cqrs-sem-cerimonia` (`S+`)
4. `event-sourcing-em-producao` (`Staff`)
5. `um-pod-so-fila-trava-ou-eleicao-de-lider` (`Staff`) — adicionado em **25/12/2026** com foco prático em produção ("só um pod pode rodar isso": fila/`SKIP LOCKED`, `CronJob`, `advisory locks`/tabela de `lease` no Postgres e `Lease` de eleição de líder no Kubernetes).

## Fronteiras (Onda 2)
- Removidos daqui por já existirem em profundidade em outras séries: `Replicação` e `Sharding` (Série 17), `Transactional Outbox` (Série 9), `CAP e além` básico (`consistencia-por-operacao`, Série 12) e `Saga` básica (`coreografia-ou-orquestracao`, Série 9).
- `um-pod-so-fila-trava-ou-eleicao-de-lider` não repete a linha do tempo de dois donos do `Redlock` (`redis-lock-distribuido.mdx`) nem o desenho interno completo de fila no Postgres (`fila-no-postgres.mdx`); ele une as duas peças numa escada decisória para o problema real de múltiplos pods.

## Fontes verificadas — `um-pod-so-fila-trava-ou-eleicao-de-lider.mdx` (25/12/2026)

| Tema | Fonte | O que sustenta no artigo | Selo |
|---|---|---|---|
| Travas consultivas no Postgres | PostgreSQL 19 Documentation, [13.3.5. Advisory Locks](https://www.postgresql.org/docs/current/explicit-locking.html#ADVISORY-LOCKS) (documentação viva, conferida em dez/2026) | Travas em memória compartilhada (sem *table bloat*); nível de **sessão** não obedece `ROLLBACK` e exige `unlock` explícito ou fim da sessão; nível de **transação** libera sozinha no fim da transação. Pool compartilhado limitado por `max_locks_per_transaction` × `max_connections`. | **Lido** |
| Incompatibilidade com PgBouncer | PgBouncer Documentation, [Features — SQL feature map for pooling modes](https://www.pgbouncer.org/features.html) (documentação viva, conferida em dez/2026) | *Session-level advisory locks*: compatível com *session pooling* (`Yes`), incompatível com *transaction pooling* (`Never`). | **Lido** |
| API `Lease` no Kubernetes | Kubernetes Documentation, [Leases](https://kubernetes.io/docs/concepts/architecture/leases/) (documentação viva, conferida em dez/2026) | Objetos `Lease` no grupo `coordination.k8s.io` usados para *heartbeats* de nós (`spec.renewTime`) e eleição de líder de componentes (ex.: `kube-controller-manager` e `kube-scheduler`). | **Lido** |
| Limite real do `leaderelection` em Go | Go Packages, [`k8s.io/client-go/tools/leaderelection`](https://pkg.go.dev/k8s.io/client-go/tools/leaderelection) (`v0.38.0`, 16 dez. 2026) | Aviso explícito de que **não garante *fencing*** (exclusão absoluta de um único líder ativo); avalia renovação observando mudanças com tempo local (`LeaseDuration`, `RenewDeadline`, `RetryPeriod`); tolerante a desvio estático de relógio, não a taxas arbitrárias de deriva; recomenda monitorar a taxa de transições de líder. | **Lido** |
| Limitações do `CronJob` | Kubernetes Documentation, [CronJob](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/) (atualizado em 31 out. 2026) | `concurrencyPolicy: Forbid` reduz sobreposição, mas a própria documentação alerta que **em certas circunstâncias um único `CronJob` pode criar múltiplos `Job`s concorrentes**. Regra dos 100 disparos perdidos (`TooManyMissedTimes`) e efeito de `startingDeadlineSeconds`. | **Lido** |

## Curadoria verificada (2026-12-26 — Onda C, aprofundamento L6+)

- **Envoy Proxy Documentation — *Supported load balancers (Ring Hash & Maglev)*** ([envoyproxy.io/docs/envoy/latest/.../load_balancers](https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/upstream/load_balancing/load_balancers)) — **Lido**: anel de hash consistente com nós virtuais vs. tabelas Maglev e uso de carga limitada (*bounded-load consistent hashing*) contra saturação de um único nó por chaves quentes.
- **PostgreSQL 19 Documentation — *PREPARE TRANSACTION*** ([postgresql.org/docs/current/sql-prepare-transaction.html](https://www.postgresql.org/docs/current/sql-prepare-transaction.html)) — **Lido**: `max_prepared_transactions` zerado por padrão para evitar transações preparadas órfãs; alerta explícito de que transações deixadas no estado preparado retêm travas indefinidamente, impedem o `VACUUM` de recuperar espaço e podem forçar o desligamento do banco para prevenir *transaction ID (XID) wraparound*.
- **Martin Fowler — *CQRS*** ([martinfowler.com/bliki/CQRS.html](https://martinfowler.com/bliki/CQRS.html)) — **Lido**: aplicar separação entre comando e consulta apenas em contextos delimitados com assimetria real, evitando complexidade desnecessária no sistema inteiro.
- **Martin Fowler — *Event Sourcing*** ([martinfowler.com/eaaDev/EventSourcing.html](https://martinfowler.com/eaaDev/EventSourcing.html)) — **Lido**: log imutável de eventos como fonte de verdade, reconstrução temporal, *snapshots*, cuidado para desabilitar efeitos colaterais externos durante *replay* e evolução de esquema.
