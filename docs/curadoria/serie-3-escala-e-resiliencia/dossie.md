# Dossiê — Série 3: Escala e Resiliência

Criado em **2026-12-22** como base para os seis artigos da **Série 3** (`escala-e-resiliencia`), respeitando a cirurgia de fronteiras de [plano-editorial-onda-2-2027.md](../../plano-editorial-onda-2-2027.md):

1. `cache-cdn-e-cache-stampede` (`S+`)
2. `timeouts-retries-bulkhead-e-load-shedding` (`S+`)
3. `circuit-breaker-e-limites-adaptativos` (`S+`)
4. `load-balancing-service-discovery-e-health-checks` (`S+`)
5. `service-mesh-sidecar-e-ambassador` (`S+`)
6. `degradacao-graciosa-e-engenharia-de-resiliencia` (`Staff`)

## Fronteiras aplicadas (Onda 2)
- **Removidos daqui:** `API Gateway` (coberto em `api-gateway-quando-vale-a-pena`, Série 15) e `Semantic Caching` (coberto em `cache-semantico`, Série 16).
- **Caminho síncrono apenas:** retentativas e backpressure assíncrono em filas ficam na Série 9 (`falhas-retry-dlq-e-backpressure`).
- **Intra-região apenas:** queda regional, plano de controle global e células ficam na Série 19 (`multi-regiao-e-dr`).

## Fontes de referência (selo: Conhecimento clássico / Resumo de busca)
- **Amazon Builders' Library** (`aws.amazon.com/builders-library/`) — timeouts, retries, *jitter*, *load shedding*, *health checks*, estabilidade estática.
- **Netflix TechBlog** (`netflixtechblog.com/`) — limites adaptativos de concorrência (*concurrency limits*).
- **Cloudflare Blog** (`blog.cloudflare.com/`) — CDN, cache em borda, balanceamento de carga e lições de incidentes.
- **Google SRE Book** (`sre.google/sre-book/`) — proteção contra sobrecarga e degradação graciosa.

## Aprofundamento de `cache-cdn-e-cache-stampede.mdx` (25/12/2026)

Expansão focada nos incidentes diários de cache com Redis/Valkey, cache local e CDN: `noeviction` vs. `volatile-*` vs. `allkeys-*`, poluição de cache no `LRU` puro vs. `LFU`, `LRM` e proteção individual de chaves (`BLESS SET`), coalescência (`singleflight`) em Go com contexto desacoplado e o risco de *cache frio*.

| Tema | Fonte | O que sustenta no artigo | Selo |
|---|---|---|---|
| Políticas de despejo no Redis | Redis Documentation, [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) (documentação viva, conferida em dez/2026) | `maxmemory 0` é o padrão em sistemas 64-bit (sem limite). `mem_not_counted_for_evict` no `INFO memory` mede os buffers de replicação e AOF fora do limite, exigindo folga de RAM. `noeviction` retorna erro em comandos que gravam novos dados (leituras continuam). Políticas `volatile-*` se comportam como `noeviction` quando não há chaves com `TTL`. LRU é aproximado por amostragem (`maxmemory-samples`, padrão 5; 10 se aproxima do teórico). LFU existe desde o Redis 4.0 (`allkeys-lfu` / `volatile-lfu`); LRM (*Least Recently Modified*, apenas escritas) desde o Redis 8.6; `BLESS SET <key> NO-EVICT` desde o Redis 8.12 com tolerância de até `1,25× maxmemory`. | **Lido** |
| Coalescência em Go | Go Extended Stdlib, [`golang.org/x/sync/singleflight`](https://pkg.go.dev/golang.org/x/sync/singleflight) (documentação viva, conferida em dez/2026) | Supressão de chamadas duplicadas em processo para a mesma chave (`Group.Do`): vários chamadores simultâneos aguardam uma única execução compartilhada. | **Lido** |
| Contexto interno | `vizinho-barulhento.mdx` e `redis-quando-cai.mdx` | Caso concreto de um único tenant poluindo o cache compartilhado ao varrer o catálogo e janelas de perda/persistência no Redis. | **Lido** (acervo interno) |
