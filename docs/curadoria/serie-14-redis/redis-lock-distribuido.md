# Dossiê: Lock distribuído (série 14)

Complementa a seção 3 de `00-referencias.md`. Pesquisa de dezembro de 2026. Selos como no mapa da série.

## Fontes

| Fonte | O que sustenta no artigo | Selo |
|---|---|---|
| [Distributed Locks with Redis](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/), documentação Redis | `SET NX PX`, valor aleatório de 20 bytes, `DELEX IFEQ` e script Lua, failover com réplica, passos do Redlock (5 a 50 ms de timeout para TTL de 10 s), fsync e reinício atrasado, atraso aleatório nas tentativas, ressalva sobre fencing e relógio não monotônico | Lido |
| [How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html), Kleppmann, 2016 | Eficiência × correção, pausas (GC, page fault, SIGSTOP, GitHub ~90 s), HBase, "checar antes de gravar não resolve", token 33/34, cenários A–E, "neither fish nor fowl", Curator/zxid | Abstract (trechos literais conferidos em segunda leitura) |
| [Is Redlock safe?](http://antirez.com/news/101), antirez, 2016 | "you already lost", armazenamento com token crescente já é linearizável, check-and-set com token aleatório, recursos não transacionais, atraso após o passo 3 comum a todo lock com prazo, concessão do relógio monotônico, convite ao Jepsen | Abstract (trechos literais conferidos) |
| [Jepsen: etcd 3.4.3](https://jepsen.io/analyses/etcd-3.4.3), Kingsbury, 2020-01-30 | Locks do etcd sem exclusão mútua; TTL 2 s, 5 processos, pausas a cada 5 s, ~18% de atualizações confirmadas perdidas; revisão como fencing token | Abstract |
| [DELEX](https://redis.io/docs/latest/commands/delex/), documentação Redis | Desde 8.4.0, IFEQ/IFNE/IFDEQ/IFDNE | Lido |
| [DELIFEQ](https://valkey.io/commands/delifeq/), Valkey | Desde 9.0.0 (via busca, várias fontes concordam) | Abstract |
| [Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html), PostgreSQL | Advisory locks de sessão e de transação, limite de memória compartilhada, FOR UPDATE liberado no fim da transação | Lido (trechos literais) |
| [PgBouncer features](https://www.pgbouncer.org/features.html) | Advisory lock de sessão "Never" em pooling de transação | Abstract |
| [Redisson: locks and synchronizers](https://redisson.pro/docs/data-and-services/locks-and-synchronizers/) | Watchdog padrão de 30 s, que prolonga o lock enquanto a instância do Redisson está viva; com `leaseTime` informado o lock é liberado ao fim do prazo; `RFencedLock` devolve token crescente que "should be checked if it's greater or equal" pelo serviço protegido. (Links antigos da wiki e do javadoc estavam quebrados.) | Abstract |
| [Lista de preços oficial da AWS, ElastiCache us-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonElastiCache/current/us-east-1/index.json), dez. 2026 | `cache.t4g.small`: US$ 0,032/h (Redis OSS), US$ 0,0256/h (Valkey), US East (N. Virginia); ~US$ 23/mês; Redlock 5 × 23,36 ≈ US$ 117/mês. EC2 `t4g.small` ~US$ 0,017/h em US East (N. Virginia), tratado como ordem de grandeza (valor do coordenador, via Vantage). | Abstract (valores conferidos pelo coordenador) |
| Blogs de "nosso lock do Redis expirou" (dev.to, Medium) | Mesmo mecanismo em relatos anônimos | Não lido como base; não usados |

## Análise crítica

- Não achei postmortem público de empresa identificada com dano causado por lock Redis expirado; os relatos são anônimos. Os casos verificáveis são o HBase (citado por Kleppmann), o atraso de 90 s no GitHub e o Jepsen do etcd. O artigo usa esses e marca o cenário de abertura como hipotético.
- O debate de 2016 foi absorvido pela documentação oficial (fencing e relógio monotônico na ressalva). O que permanece é a classificação eficiência × correção e o argumento de antirez de que um recurso que confere token já é o lugar da garantia.
- Análise própria (marcada no texto): token gerado por INCR num primário com réplica assíncrona pode repetir após failover; watchdog em thread separada pode renovar indefinidamente um trabalho travado; políticas `volatile-*` miram justamente chaves de lock.
- Lock no mesmo banco dos dados é forte porque compartilha o destino da transação, não por ser um lock melhor; a vantagem some quando o trabalho sob o lock escreve fora do banco.
