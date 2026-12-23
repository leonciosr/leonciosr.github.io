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
