# Dossiê — Série 11: APIs e Comunicação

Criado em **2026-12-22** para os sete artigos da **Série 11** (`apis-e-comunicacao`), respeitando a cirurgia de fronteiras de [plano-editorial-onda-2-2027.md](../../plano-editorial-onda-2-2027.md):

1. `rest-grpc-e-graphql` (`S`)
2. `websockets-sse-e-long-polling` (`S`)
3. `idempotencia-em-apis` (`S+`)
4. `versionar-e-paginar-apis` (`S+`)
5. `rate-limiting-no-contrato-da-api` (`S+`)
6. `autenticacao-na-borda-e-webhooks-assinados` (`S+`)
7. `bff-backend-for-frontend` (`S+`)

## Fronteiras (Onda 2)
- `idempotencia-em-apis`: contrato HTTP/gRPC na borda (chaves, requisição simultânea em voo, conflito de carga útil). Deduplicação em filas fica na Série 9; dinheiro no Redis na Série 14.
- `rate-limiting-no-contrato-da-api`: contrato `429`, `Retry-After` e cotas comerciais. Algoritmos ficam em `rate-limiting-de-verdade` (Série 14).
- `autenticacao-na-borda-e-webhooks-assinados`: chaves externas e webhooks assinados com HMAC. Identidade entre serviços e RBAC/ReBAC ficam na Série 22.

## Curadoria verificada (2026-12-26 — Onda B, aprofundamento L6+)

- **IETF HTTPAPI — *The Idempotency-Key HTTP Header Field*** ([draft-ietf-httpapi-idempotency-key-header](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header)) — **Lido**: rascunho `09`; semântica de `Idempotency-Key`, impressão digital do corpo da requisição (*request fingerprint*), `400 Bad Request` quando obrigatória e ausente, `409 Conflict` para tentativa concorrente em voo e `422 Unprocessable Content` (`application/problem+json`) para reutilização da chave com corpo divergente.
- **IETF HTTPAPI — *RateLimit Header Fields for HTTP*** ([draft-ietf-httpapi-ratelimit-headers](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-ratelimit-headers)) — **Lido**: rascunho `12`; campos estruturados `RateLimit-Policy` e `RateLimit` para anunciar política e saldo antes do bloqueio, complementando `429 Too Many Requests` e `Retry-After`.
- **Stripe Engineering — *Designing robust and predictable APIs with idempotency*** ([stripe.com/blog/idempotency](https://stripe.com/blog/idempotency)) — **Lido**: fases de recuperação atômicas (*atomic phases*), janela de retenção de chaves (24h+) e proteção contra retentativas após queda de rede.
- **Stripe Engineering — *APIs as infrastructure: future-proofing Stripe with versioning*** ([stripe.com/blog/api-versioning](https://stripe.com/blog/api-versioning)) — **Lido**: versões datadas com transformadores de compatibilidade isolados do núcleo do domínio.
- **Stripe Docs — *Check the webhook signatures*** ([docs.stripe.com/webhooks/signatures](https://docs.stripe.com/webhooks/signatures)) — **Lido**: assinatura `HMAC-SHA256` sobre `<timestamp>.<raw_body>`, comparação em tempo constante, janela de tolerância contra *replay* e rotação com múltiplas assinaturas (`v1=...`).
- **Markus Winand — *Use The Index, Luke: No Offset (Keyset Pagination)*** ([use-the-index-luke.com/no-offset](https://use-the-index-luke.com/no-offset)) — **Lido**: degradação linear do `OFFSET` em árvores B-Tree e anomalia de linhas puladas/duplicadas sob escrita concorrente vs. busca em tempo constante por predicado de tupla `(created_at, id)`.
- **Sam Newman — *Pattern: Backends For Frontends*** ([samnewman.io/patterns/architectural/bff/](https://samnewman.io/patterns/architectural/bff/)) — **Lido**: um BFF por experiência de cliente alinhado à autonomia do time de interface, evitando API geral inchada e vazamento de regra de domínio.
