# Dossiê: Atômico não é transacional

Artigo: `src/content/blog/redis-atomico-nao-e-transacional.mdx` (série 14, nível S+). Complementa a seção 1 do `00-referencias.md`. Pesquisa feita em dezembro de 2026.

## Fontes

| Fonte | O que sustenta | Selo |
|---|---|---|
| [Transactions](https://redis.io/docs/latest/develop/using-commands/transactions/), documentação Redis | Duas garantias do bloco; erro antes do `EXEC` aborta (desde 2.6.5, inclui OOM); erro depois executa o resto; frase sobre não ter rollback; `WATCH` aborta também por expiração e eviction (expiração só desde 6.0.9); AOF com `write(2)` único e `redis-check-aof`; `SET IFEQ` e `DELEX` no 8.4. | Lido |
| [Scripting with Lua](https://redis.io/docs/latest/develop/programmability/eval-intro/), documentação Redis | Atomicidade por bloqueio; chaves só via `KEYS`; cache volátil e `NOSCRIPT`; replicação verbatim até 3.2, efeitos padrão no 5.0, único modo no 7.0; efeitos embrulhados em `MULTI`/`EXEC`; comportamento sob `maxmemory`; flags com shebang. | Lido |
| [Redis programmability](https://redis.io/docs/latest/develop/programmability/), documentação Redis | 5 s de `busy-reply-threshold`; `BUSY`; `SCRIPT KILL` só sem escrita; senão `SHUTDOWN NOSAVE`; interromper deixaria mudanças pela metade. | Lido |
| [Redis Lua API](https://redis.io/docs/latest/develop/programmability/lua-api/), documentação Redis | `redis.call` devolve o erro ao cliente; `redis.pcall`; flags `allow-cross-slot-keys`, `no-writes`. | Lido |
| [Redis functions](https://redis.io/docs/latest/develop/programmability/functions-intro/), documentação Redis | Desde 7.0; persistidas no AOF e replicadas; mesmo bloqueio; carregar em todos os nós do cluster é tarefa do operador. | Lido |
| [SET](https://redis.io/docs/latest/commands/set/), documentação Redis; [SET](https://valkey.io/commands/set/), Valkey | `IFEQ`/`IFNE`/`IFDEQ`/`IFDNE` desde 8.4.0; Valkey `IFEQ` desde 8.1.0. | Lido |
| [Redis cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/) | Operações multi-chave só no mesmo slot; regras de hash tag; `TRYAGAIN` durante resharding. | Lido (seções citadas) |
| [Redis persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/) | `appendfsync everysec` padrão, perda de até 1 s; RDB perde minutos. | Lido |
| [PR #13108](https://github.com/redis/redis/pull/13108), redis/redis | 7.4: descarte dos scripts criados por `EVAL` usados há mais tempo (LRU) acima de 500; `evicted_scripts`; não afeta `SCRIPT LOAD`. | Abstract |
| [You Don't Need Transaction Rollbacks in Redis](https://redis.io/blog/you-dont-need-transaction-rollbacks-in-redis/), Redis, 2020 | Transação "de uma tacada"; isolamento serializável; argumento contra rollback. | Lido |
| [Bullet-Proofing Lua Scripts in RedisPy](https://redis.io/blog/bullet-proofing-lua-scripts-in-redispy/), Redis, 2020 | `pipeline()` do redis-py é transação por padrão; corrida entre `SCRIPT LOAD` e `MULTI`; usar `EVAL` dentro da transação. | Lido |
| [Pipelines and transactions (redis-py)](https://redis.io/docs/latest/develop/clients/redis-py/transpipe/) | `transaction=False`; laço com `WatchError` sem limite de tentativas. | Lido |
| [StackExchange.Redis Transactions](https://github.com/StackExchange/StackExchange.Redis/blob/main/docs/Transactions.md) | Multiplexador não permite `WATCH` solto; usa condições. | Abstract |
| [Why Lua Scripts Beat WATCH…](https://upstash.com/kb/redis-watch-vs-lua), Upstash (autor "Josh", sem data) | 100 clientes a ~1 ms: 984/1.000 perdidas sem proteção; `WATCH` com 364 comandos por atualização, p99 ~4,9 s; Lua p99 ~5,5 ms; a 116 ms, p99 do `WATCH` > 35 s com 25 clientes. | Abstract (fornecedor) |
| [Billing Incident Post-Mortem](https://www.twilio.com/en-us/blog/company/communications/billing-incident-post-mortem-breakdown-analysis-and-root-cause-html), Twilio, 2013-07-23 | Saldos em Redis; resync simultâneo; reinício com config errada sem dados e como réplica de si mesmo; recarga cobrando em dobro; 1,4% dos clientes; correções (não cobrar sem saldo, validar contra o banco). | Abstract |
| [GitLab infrastructure#834](https://gitlab.com/gitlab-com/gl-infra/infrastructure/issues/834), 2016 | Rajada de `BUSY`, suspeita de script Lua do Sidekiq; causa não confirmada. | Lido |
| [Bull: Redis Cluster](https://docs.bullmq.io/bull/patterns/redis-cluster) | Prefixo com hash tag porque operações atômicas tocam várias chaves. | Lido |
| [PostgreSQL: Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) | Read Committed como padrão; Serializable aborta em conflito. | Lido (conferido na revisão) |

## Análise crítica

- O texto do Redis contra rollback tem razão num ponto (rollback não protege de erro de programação) e força a mão em outro: num banco, o rollback também desfaz o efeito de falhas que não são bugs (timeout, restrição violada por concorrência). O artigo usa o argumento com essa ressalva.
- Não há frase explícita na documentação dizendo "escritas de um script que falhou ficam". A afirmação no artigo se apoia em: ausência de qualquer mecanismo de desfazer, recusa de `SCRIPT KILL` após escrita "para não deixar mudanças pela metade" e replicação por efeitos. Não consegui testar num Redis local (Docker parado). Vale um teste de 1 minuto antes de publicar. O artigo apresenta isso como dedução da documentação, não como frase literal; idem para a réplica herdar o estado pela metade.
- Os números de `WATCH` vêm de fornecedor e de um teste desenhado para o ponto; o artigo os apresenta assim. O mecanismo (voltas de rede como janela de conflito) é o argumento, não o número.
- Caso público direto de "MULTI sem rollback derrubou produção" não encontrei. Twilio é sobre durabilidade e fonte de verdade, não sobre transação; foi usado por esse ângulo.
