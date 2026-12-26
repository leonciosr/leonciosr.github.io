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

## Onda E — Aprofundamento dos 5 artigos restantes (26/12/2026)

Calibrado no nível de entrevistas **L6+ / Staff da AWS e do Google**, destilando mecanismos concretos do **Google SRE Book** (capítulos 20, 21 e 22), da **Amazon Builders' Library** e da documentação oficial do Kubernetes.

| Tema | Fonte | O que sustenta na série | Selo |
| --- | --- | --- | --- |
| Sobrecarga e *client-side throttling* | Google SRE Book, Cap. 21 — [Handling Overload](https://sre.google/sre-book/handling-overload/) (Alejandro Forero Cuervo) | Rejeitar requisições ainda consome CPU do backend (em consultas baratas pode custar quase tanto quanto atender). Estrangulamento adaptativo no cliente (*adaptive throttling*): janela de 2 minutos com `requests` (tentadas) e `accepts` (aceitas); rejeição local antes de tocar na rede quando `requests > K × accepts`. | **Lido** |
| Falhas em cascata e retentativas | Google SRE Book, Cap. 22 — [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) (Mike Ulrich) | Feedback positivo: backend com limite de `10.000 QPS` recebendo `10.100 QPS` rejeita `100 QPS`; retentativas a cada `1.000 ms` empilham `100 → 200 → 300 QPS` até derrubar o nó e redirecionar carga aos sobreviventes. Regra: teto por requisição + espera exponencial com *jitter* + orçamento global de retentativas. | **Lido** |
| Balanceamento no datacenter | Google SRE Book, Cap. 20 — [Load Balancing in the Datacenter](https://sre.google/sre-book/load-balancing-datacenter/) | *Simple Round Robin* gera até **`2×` de diferença de consumo de CPU** entre a tarefa menos e a mais carregada por subconjuntos pequenos (*subsetting*), heterogeneidade e custo de consulta variando **`1.000×` ou mais** (exigindo teto funcional / paginação na API) + estado `lameduck` para drenagem. | **Lido** |
| *Load shedding* e curva de saturação | Amazon Builders' Library, [Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) (David Yanacek) | Ponto de inflexão da Lei Universal da Escalabilidade (derivada da Lei de Amdahl): sob sobrecarga, troca de contexto e contenção derrubam a vazão útil; quando a mediana de latência encosta no *timeout* do cliente, metade das respostas já é desperdiçada. | **Lido** |
| Prazos, retentativas e *jitter* | Amazon Builders' Library, [Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) (Marc Brooker) | Chamadas lentas seguram recursos finitos (memória, *threads*, conexões, portas efêmeras); combinar *timeout* explícito, *backoff* exponencial com *jitter* e orçamento de retentativas. | **Lido** |
| Checagem de saúde e *fail-open* | Amazon Builders' Library, [Implementing health checks](https://aws.amazon.com/builders-library/implementing-health-checks/) (David Yanacek) | Risco de *health checks* profundos acoplados a dependências compartilhadas transformarem oscilação breve em queda total; estratégia de *failing open* e automação com taxa limitada (*rate-limited*) para evitar ações em massa. | **Lido** |
| Sondas do Kubernetes | Kubernetes Documentation, [Liveness, Readiness, and Startup Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) (conferido em dez/2026) | `startup` protege inicialização lenta; `liveness` existe apenas para detectar falha local irrecuperável (como *deadlock*), reiniciando o contêiner; `readiness` controla o roteamento de tráfego sem matar o processo. | **Lido** |
| Malha sem *sidecar* (contexto) | Istio Ambient / ecossistema CNCF | *(Página direta deu timeout em 26/12/2026 — manter apenas contraste conceitual entre biblioteca fina, proxy por nó e proxy por pod, sem citar benchmarks.)* | **Não lido** (sem métricas) |
