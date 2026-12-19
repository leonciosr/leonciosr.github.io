# Série 23: mapa de referências

Série: **Observabilidade, Plataforma e Operação Moderna** (6 artigos, S+ a Staff; aprovada em 14/12/2026 na Onda 2, evoluindo e substituindo a antiga Série 4). Roteiro em `src/content/series/observabilidade-plataforma-e-operacao.md`.

Tese da série: quando times entregam dezenas de mudanças por dia, observar produção e construir plataforma interna deixam de ser disciplinas separadas. Métricas soltas e logs picotados custam caro e deixam o plantonista às cegas diante de falhas novas; comitês de arquitetura não acompanham a velocidade de entrega. O papel do staff engineer é pavimentar o caminho padrão para que cada serviço já nasça emitindo **eventos largos padronizados (OpenTelemetry)** com custo controlado na coleta, amarrados ao identificador de deploy e de feature flag, e governados por regras automáticas no pipeline em vez de burocracia.

Pesquisa feita em **14 de dezembro de 2026**.

## Selos de honestidade

- **Lido (série N):** fonte primária já lida integralmente e auditada em outro dossiê deste repositório (`serie-7`, `serie-9`, `serie-12`, `serie-16`, `serie-18`, `serie-19`).
- **Abstract:** síntese verificada via busca estruturada sobre a documentação oficial ou post primário; números e afirmações entram atribuídos explicitamente à fonte.
- **Não lido:** fonte mapeada para leitura integral antes da redação dos Artigos 2 a 6 (nenhum número de fonte "Não lido" entra em artigo).

## Fronteiras com outras séries

- **Série 9 (`observar-sistemas-assincronos`):** cobre propagação de `traceparent` por cabeçalhos de broker, *consumer lag* e idade da mensagem em filas. A Série 23 não repete filas; foca na instrumentação da requisição (eventos largos / *canonical log lines*), arquitetura do OpenTelemetry Collector, custo de telemetria, atribuição de deploy, sala de crise e engenharia de plataforma.
- **Série 18 (`Multi-tenancy em SaaS`):** cobre SLO por cliente e cardinalidade específica de `tenant_id` em SaaS. A Série 23 trata a economia global da fatura de observabilidade (métricas customizadas, ingestão vs indexação, *tail sampling*).
- **Série 7 (`revisao-de-pr-na-era-da-ia-parte-2` e `da-prosa-a-maquina`):** introduz *entrega atribuível* (*culprit finding*) e regras no CI no nível do repositório. Os Artigos 3, 5 e 6 da Série 23 expandem isso para o nível multi-time (plataforma interna, *golden paths* e FinOps).

---

## 1. OpenTelemetry e eventos largos: achar a agulha no palheiro sem adivinhar (S+)

| Tema | Fonte | O que sustenta | Selo |
|---|---|---|---|
| *Canonical Log Lines* (um evento largo no fim da requisição) | Brandur Leach, *Canonical Log Lines*, Stripe Engineering Blog (`stripe.com/blog/canonical-log-lines`, 2019) e notas complementares em `brandur.org` | Em vez de dezenas de linhas de texto espalhadas ao longo do código difíceis de juntar sob concorrência, emitir **uma única linha estruturada rica** no bloco `ensure`/`finally` ao encerrar a requisição, concentrando rota, usuário, contagens/tempos de banco, status HTTP, flags, cota de rate limit e erro. | **Abstract** |
| Eventos largos (*wide events*) e alta cardinalidade | Charity Majors, Liz Fong-Jones e George Miranda, *Observability Engineering* (O'Reilly, 2022) e ensaios técnicos de *wide events* | Crítica à dependência exclusiva de métricas pré-agregadas (que não permitem fatiar por combinações inéditas de atributos de alta cardinalidade como `user_id + build_sha + feature_flag + db_host` às 3h da manhã); convergência prática entre *wide event* estruturado e o *span* raiz enriquecido. | **Abstract** |
| OpenTelemetry SDK, propagação W3C e Collector | Documentação oficial do OpenTelemetry (`opentelemetry.io/docs/concepts/signals/`, `opentelemetry.io/docs/collector/`) | Separação entre API/SDK neutro no código (desacoplado de fornecedor), propagação de contexto (`AsyncLocalStorage` no Node.js, `context.Context` em Go) e o **OTel Collector** como camada intermediária para enriquecer, redigir PII, agrupar em lote e rotear/amostrar antes de pagar o fornecedor. | **Abstract** (conceitos W3C `traceparent` já **Lido na série 9**) |
| Preços públicos de referência (dez/2026) | Tabelas públicas Datadog e Grafana Cloud (conferidas via síntese de preços dez/2026) | **Datadog:** métricas customizadas excedentes a **US$ 5,00 por 100 séries ativas/mês**; logs divididos em ingestão (**US$ 0,10/GB**) + indexação (**~US$ 1,70 por milhão de eventos** para 15 dias de retenção em compromisso anual). **Grafana Cloud:** camada gratuita (10k séries, 50 GB logs, 50 GB traces); plano Pro base **US$ 19/mês**, métricas ~US$ 6,50 por 1.000 séries ativas. | **Abstract** |

---

## 2. Como não falir com a fatura de observabilidade: cardinalidade, amostragem e retenção (Staff)

| Tema | Fonte | O que sustenta | Selo |
|---|---|---|---|
| Explosão de fatura por cardinalidade (caso US$ 65 milhões/ano) | Gergely Orosz (*The Pragmatic Engineer*, caso amplamente atribuído à Coinbase no Datadog) | Como etiquetas sem teto em métricas customizadas e indexação integral de logs fazem a conta de monitoramento saltar para dezenas de milhões de dólares por ano. | **Abstract** (ler post original antes do Artigo 2) |
| *Head sampling* vs *Tail-based sampling* no OTel Collector | Documentação do `tail_sampling` processor (`opentelemetry-collector-contrib`) | Amostragem na cabeça perde erros raros; amostragem na cauda segura os spans na memória do Collector até o fim do trace para guardar **100% dos erros (`5xx`/exceções) e requisições lentas** e apenas uma fração pequena (ex.: 1% a 5%) dos `200 OK` rápidos — exigindo roteamento consistente por `trace_id` quando há múltiplos Collectors. | **Abstract** |
| Separar ingestão/arquivo frio (S3) de indexação quente | Arquitetura de *Logging without Limits* / ClickHouse / S3 + reidratação sob demanda | Gravar 100% em objeto barato para auditoria/conformidade e indexar na busca rápida apenas o que aciona diagnóstico imediato. | **Não lido** (ler antes do Artigo 2) |

---

## 3. Atribuir em minutos: amarrar deploy, feature flag e telemetria (S+)

| Tema | Fonte | O que sustenta | Selo |
|---|---|---|---|
| Entrega atribuível e *culprit finding* | Fontes já auditadas em `revisao-de-pr-na-era-da-ia-parte-2` (Série 7) e OpenTelemetry Semantic Conventions (`service.version`, `deployment.environment.name`, atributos de feature flags) | Reverter um PR leva um minuto; achar qual das 50 mudanças degradou o p99 leva horas se cada evento largo não carregar `service.version` (SHA do commit), identificador de canário e avaliação das feature flags ativas naquela requisição. | **Lido (série 7)** / **Abstract** (semântica OTel) |

---

## 4. Conduzir incidentes graves e escrever postmortems sem teatro (Staff)

| Tema | Fonte | O que sustenta | Selo |
|---|---|---|---|
| Comando de incidente (papéis claros) e cultura sem culpa | Google SRE Book, capítulos *Managing Incidents*, *Emergency Response* e *Postmortem Culture: Learning from Failure* (`sre.google/sre-book/`) | Separar comandante do incidente, comunicador e quem executa comandos no terminal; mitigar impacto antes de caçar causa raiz profunda; transformar item de ação de postmortem em trava automatizada em vez de "ter mais atenção na próxima". | **Lido (séries 12 e 19)** / **Não lido** (reler cap. 14 e 15 integrais antes do Artigo 4) |
| *Paved road* para incidentes (Dia 2) | Netflix TechBlog sobre automação de resposta a incidentes | Reduzir carga cognitiva às 3h da manhã pré-preenchendo catálogo de donos, últimos deploys e sala de crise automaticamente. | **Abstract** |

---

## 5 e 6. Engenharia de plataforma enxuta e Governança no pipeline (Staff)

| Tema | Fonte | O que sustenta | Selo |
|---|---|---|---|
| *Golden Paths* (Spotify) e *Paved Roads* (Netflix) | Spotify Engineering (*How We Use Golden Paths to Solve Fragmentation in Our Software Ecosystem*) e Netflix *Paved Road* | O caminho pavimentado é **opcional e adotado porque poupa trabalho** (já entrega CI, OTel, segredos e deploy prontos), não imposto por decreto; quem sai da estrada assume o ônus operacional por conta própria. | **Abstract** (ler original do Spotify antes do Artigo 5) |
| Arquitetura declarativa e governança na velocidade da IA | InfoQ, *Architectural Governance at AI Speed* (Kyle Howard et al., mar/2026) e Thoughtworks Technology Radar Vol. 35 (nov/2026) | "Governance that lives outside the delivery pipeline will be bypassed." Fitness functions arquiteturais, regras de lint/tokens (como `scripts/check-design-tokens.mjs` deste site) e políticas de custo verificadas automaticamente no CI. | **Lido (séries 7 e 16)** |

---

## Análise crítica das fontes

1. **Separar o princípio técnico de *wide events* do marketing de fornecedores:** boa parte da literatura recente contra métricas e a favor de eventos de alta cardinalidade vem de empresas que vendem bancos colunares de observabilidade cobrados por volume de eventos (como Honeycomb, Baselime, Axiom). O princípio de engenharia — **emitir um evento rico e estruturado por requisição no fim do ciclo de vida (a linha canônica da Stripe) em vez de 20 logs de texto soltos** — é genuinamente superior em qualquer stack, mesmo quando você guarda esses eventos em JSON no Postgres/ClickHouse ou nos logs estruturados básicos. Já "jogar fora todas as métricas" não é verdade universal: contadores e histogramas baratos de baixa cardinalidade continuam ótimos e econômicos para alertas rápidos de SLO e autoscaling.
2. **O OpenTelemetry Collector não é mágico nem grátis de operar:** colocar *tail sampling* exige manter estado em memória por segundos e garantir que todos os spans do mesmo `trace_id` caiam na mesma instância do Collector (balanceamento por trace ID). Para um time pequeno com pouco tráfego, um único Collector simples (ou exportação OTLP direta com amostragem básica e evento largo enxuto) evita criar um sistema distribuído novo só para monitorar o primeiro.
