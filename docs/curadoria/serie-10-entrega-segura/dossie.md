# Dossiê — Série 10: Entrega Segura em Produção

Criado em **2026-12-22** como base para os cinco artigos da **Série 10** (`entrega-segura-em-producao`):

1. `feature-flags-e-a-divida-que-deixam` (`S`)
2. `rolling-blue-green-e-canary` (`S+`)
3. `migracao-de-banco-expand-contract` (`S+`)
4. `rollback-ou-roll-forward` (`S+`)
5. `slo-e-error-budget-na-liberacao` (`Staff`)

## Fronteiras aplicadas (Onda 2)
- **Mudança pontual vs. migração longa:** `expand/contract` aqui trata da evolução de esquema numa entrega pontual; desacoplar subsistemas e bancos compartilhados de vários anos fica na Série 21 (`modernizacao-e-migracoes-em-escala`).
- **Atribuição pós-deploy:** detalhada em `atribuir-em-minutos-deploy-feature-flag-e-telemetria` (Série 23).

## Fontes de referência (selo: Conhecimento clássico / Resumo de busca)
- **Google SRE Book / Workbook** (`sre.google/sre-book/`) — *SLI*, *SLO* e *error budget*.
- **Martin Fowler** (`martinfowler.com/`) — *Feature Toggles*, *Blue-Green*, *Canary* e *Parallel Change / Expand-Contract*.
- **DORA** — taxa de falha de mudança e tempo de recuperação como sinais reais de entrega segura.
