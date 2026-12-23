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
