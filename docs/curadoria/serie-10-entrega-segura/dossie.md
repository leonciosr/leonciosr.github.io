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

## Curadoria verificada (2026-12-26 — Onda D, aprofundamento L6+)

Fontes primárias consultadas e lidas diretamente para o aprofundamento dos cinco artigos desta série (norte editorial: preparação para atuação e entrevistas Senior/Staff em Big Techs):

- **Google SRE Workbook, Cap. 5 — *Alerting on SLOs*** ([sre.google/workbook/alerting-on-slos/](https://sre.google/workbook/alerting-on-slos/)) — **Lido**: alertas de múltiplas janelas e múltiplas taxas de queima (*Multi-Window, Multi-Burn-Rate Alerts*) sobre janela de 30 dias: `2%` do orçamento em `1h` (`burn rate = 14,4×`, janela curta de confirmação `5m`) → `Page`; `5%` em `6h` (`burn rate = 6×`, janela curta `30m`) → `Page`; `10%` em `3 dias` (`burn rate = 1×`, janela curta `6h`) → `Ticket`. A janela curta (`1/12` da janela longa) evita latência excessiva de encerramento do alarme (*reset latency*) após a mitigação.
- **Google SRE Workbook, Apêndice B — *Example Error Budget Policy*** ([sre.google/workbook/error-budget-policy/](https://sre.google/workbook/error-budget-policy/)) — **Lido**: política não punitiva acordada entre produto e engenharia; quando o serviço esgota o orçamento de erro na janela móvel de 4 semanas, congelam-se lançamentos de funcionalidades e mudanças não emergenciais (mantendo apenas correções `P0` e patches de segurança) até retornar ao SLO, priorizando ações corretivas de pós-incidente.
- **Google SRE Book — *Service Level Objectives* e *Managing Incidents / Emergency Response*** ([sre.google/sre-book/service-level-objectives/](https://sre.google/sre-book/service-level-objectives/) e [sre.google/sre-book/emergency-response/](https://sre.google/sre-book/emergency-response/)) — **Lido**: distinção entre SLI, SLO e SLA; foco em mitigar impacto ao usuário antes de buscar causa raiz perfeita durante incidentes.
- **Amazon Builders' Library — *Automating safe, hands-off deployments***, Clare Liguori ([aws.amazon.com/builders-library/automating-safe-hands-off-deployments/](https://aws.amazon.com/builders-library/automating-safe-hands-off-deployments/)) — **Lido**: entrega contínua automatizada sem intervenção manual em ondas progressivas (*one-box / canary* → ondas por zona de disponibilidade / região), *bake time* (tempo de maturação sob tráfego real + testes sintéticos contínuos) e reversão automática acionada por alarmes antes de ampliar o raio de explosão.
- **PostgreSQL 19 Documentation — *ALTER TABLE*** ([postgresql.org/docs/current/sql-altertable.html](https://www.postgresql.org/docs/current/sql-altertable.html)) — **Lido**: fila de travas `ACCESS EXCLUSIVE` (uma migração aguardando consulta longa bloqueia todas as leituras e escritas subsequentes atrás dela se não houver `lock_timeout` curto); `ADD CONSTRAINT ... NOT VALID` + `VALIDATE CONSTRAINT` em duas etapas, onde `VALIDATE CONSTRAINT` adquire apenas `SHARE UPDATE EXCLUSIVE` (não bloqueia leituras nem escritas concorrentes; em *foreign key*, adquire também `ROW SHARE` na tabela referenciada).
- **Martin Fowler / Pete Hodgson — *Feature Toggles (aka Feature Flags)*** ([martinfowler.com/articles/feature-toggles.html](https://martinfowler.com/articles/feature-toggles.html)) — **Lido**: classificação bidimensional por longevidade e dinamismo nas quatro categorias (*Release*, *Experiment*, *Ops*, *Permissioning*), desacoplamento entre ponto de decisão (*toggle router*) e lógica de domínio, preferência por configuração estática/avaliação local e controle explícito do custo de carregamento (*carrying cost*).
- **Martin Fowler — *BlueGreenDeployment*, *CanaryRelease* e *ParallelChange*** ([BlueGreenDeployment](https://martinfowler.com/bliki/BlueGreenDeployment.html), [CanaryRelease](https://martinfowler.com/bliki/CanaryRelease.html), [ParallelChange](https://martinfowler.com/bliki/ParallelChange.html)) — **Lido**: definições canônicas e trade-offs de coexistência de versões e evolução em fases (*expand/contract*).
