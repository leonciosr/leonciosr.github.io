# Dossiê: Observabilidade por tenant sem explodir as métricas (série 18, artigo 9)

Pesquisa de 19/12/2026. Complementa a seção 9 do `00-referencias.md`. Selos: **Lido** (texto aberto e lido nas partes usadas), **Abstract** (só trecho de busca, resumo ou leitura parcial), **Não lido**.

**Pergunta central:** como responder "o cliente X está mal?" e "quantos clientes estão mal agora?" em minutos, sem pôr o identificador de cada tenant em cada métrica?

**Fronteira:** cardinalidade, amostragem, retenção e preço de observabilidade em geral ficam em `fatura-de-observabilidade-cardinalidade-e-amostragem`; evento largo e o que não entra nele em `opentelemetry-e-eventos-largos`; tracing por fila e idade da mensagem em `observar-sistemas-assincronos`; baggage como mecanismo e o processador de baggage em `atribuir-em-minutos-deploy-feature-flag-e-telemetria`; prazo de log e acesso a dado pessoal em `lgpd-na-arquitetura-real-parte-2`; baggage não serve para autorização em `alem-do-banco-cache-fila-busca-e-arquivos`. Aqui: o que muda quando a dimensão é o cliente.

## Casos

| Caso | Fonte | O que diz (só o que a fonte diz) | Selo |
|---|---|---|---|
| GitLab.com, 07 e 09/10/2025 | [Issue 20692](https://gitlab.com/gitlab-com/gl-infra/production/-/issues/20692) | Sintomas visíveis em toda a observabilidade e dificuldade de diagnosticar; "Observability needs to be designed to drive diagnosis in addition to detection." INC-4641 registrado 17:14 UTC, conta bloqueada 17:23, causa confirmada 17:46. Ações: limites (alto volume, por rota, em camadas), disjuntores, monitorar contenção de `LwLock`. Nenhuma ação de atribuição por usuário ou namespace (análise própria sobre a lista). | Lido |
| InfluxDB Cloud, 09/01/2024 | [Status InfluxData](https://status.influxdata.com/incidents/0nv242ckc5s4) | Diagnóstico lento: organização pequena demais para se destacar nas métricas; métricas dependiam de chamadas gRPC concluídas, que as consultas nunca concluíam; consultas com timeout seguiam no armazenamento. Prevenção: melhor perfil de uso por organização e visualizações para achar vizinhos. Não cita limites por organização nem cancelamento. | Lido |
| Google Cloud, "deemed SLIs" | [Using deemed SLIs to measure customer reliability](https://cloud.google.com/blog/products/management-tools/using-deemed-slis-to-measure-customer-reliability), Adrian Hilton, 15/01/2020 | "metrics aggregated across all customers will miss edge cases—and your top customers are very likely to depend on those edge cases"; exemplo FooCorp (10 mil VMs, uma leitura a cada 8,6 s, defeito em objetos grandes sem efeito visível no total); 3 pontos/min × 20 mil clientes = 60 mil pontos/min, por isso subconjunto (ex.: suporte pago); alertas de vários clientes indicam causa na plataforma. Fonte de 2020, citada como marco sem substituto encontrado. | Lido |
| Contraexemplo de SLA por cliente | [Amazon S3 SLA](https://aws.amazon.com/s3/sla/), atualizado 28/11/2023 | Taxa de erro por conta em intervalos de 5 min; crédito exige chamado com logs de requisição do cliente; sem eles, perde o direito. | Lido |

## Mecanismos e documentação

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Limite de cardinalidade | [OTel Metrics SDK](https://opentelemetry.io/docs/specs/otel/metrics/sdk/), estável | Padrão 2.000 por métrica por ciclo de coleta; excedente agregado em série com `otel.metric.overflow = true`; "MUST NOT be double-counted or dropped". | Lido |
| Exemplares | idem | Estáveis; filtro padrão `TraceBased`; amostragem de exemplares ligada por padrão; sem garantias estatísticas; reservatórios podem mudar em versão menor. | Lido |
| Exemplares no Prometheus | [Feature flags](https://prometheus.io/docs/prometheus/latest/feature_flags/) | `--enable-feature=exemplar-storage`; buffer circular em memória. | Lido |
| Baggage | [Baggage](https://opentelemetry.io/docs/concepts/signals/baggage/) | "Account Identification" como exemplo; não vira atributo sem copiar; pode seguir para APIs de terceiros; sem integridade; processador limitado às chaves esperadas; retirar na saída. | Lido |
| Propagadores padrão | [SDK configuration](https://opentelemetry.io/docs/languages/sdk-configuration/general/) | `OTEL_PROPAGATORS` padrão `tracecontext,baggage`. | Lido |
| Cardinalidade | [Prometheus naming](https://prometheus.io/docs/practices/naming/) | Já no dossiê geral. | Lido (00-referencias) |
| Operação SaaS | [SaaS Lens OPS 1](https://wa.aws.amazon.com/saas.question.OPS_1.en.html) | "Include a tenant identifier and, if possible, a user-friendly tenant name in log messages"; tenant como "first-class citizens"; alertas por estado de saúde de tenant. | Lido |
| Métricas de consumo | [SaaS Lens OPS 2](https://wa.aws.amazon.com/saas.question.OPS_2.en.html) | Métricas por tenant agregadas num repositório; analítica (Redshift, S3). | Lido |
| Vizinho, detecção | [Noisy Neighbor antipattern](https://learn.microsoft.com/en-us/azure/architecture/antipatterns/noisy-neighbor/noisy-neighbor), 02/07/2025 | "Look for failures that occur when a tenant isn't consuming a large share"; registrar consumo com o identificador do tenant para agregar por cliente. | Lido |
| Alertas de SLO | [Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) | Tabela 5-8: página 14,4 (1 h/5 min, 2%), página 6 (6 h/30 min, 5%), chamado 1 (3 d/6 h, 10%). Baixo tráfego: tráfego artificial, juntar serviços, SLO coerente com o impacto. | Lido |
| EMF | [Embedded metric format](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format_Specification.html) | Até 30 dimensões por conjunto; exemplo com `requestId` como campo solto; aviso de dimensão de alta cardinalidade criando uma métrica por valor. | Lido |
| Contributor Insights | [Visão geral](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights.html), [métricas](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights-GraphReportData.html), [relatórios](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContributorInsights-ViewReports.html) | Top-N em tempo real sobre logs; `UniqueContributors`, `MaxContributorValue`; alarme via `INSIGHT_RULE_METRIC`; tabela mostra top 10 por padrão. | Lido |
| Saúde por conta | [AWS Health concepts](https://docs.aws.amazon.com/health/latest/ug/aws-health-concepts-and-terms.html) | Eventos públicos contra específicos da conta, com recursos afetados. | Lido |
| Nome do MEI | [Contábeis, 04/01/2023](https://www.contabeis.com.br/noticias/54144/rfb-altera-padrao-de-nome-empresarial-para-mei/) | Nome empresarial = raiz do CNPJ + nome civil ou social do titular; MEIs anteriores a 12/12/2022 atualizados. Fonte secundária (portal contábil); a norma da Receita não foi lida. | Abstract |
| Per-customer SLO (blogs) | Nobl9, OneUptime e outros (busca) | Mesma tese da média que esconde o pequeno; fornecedores, sem caso verificável. Não usados no texto. | Abstract |

## Preços (conferidos em 19/12/2026)

| Item | Fonte | Valor | Selo |
|---|---|---|---|
| Datadog | [Lista](https://www.datadoghq.com/pricing/list/) | Métricas customizadas US$ 5/100/mês; ingestão de logs US$ 0,10/GB; 15 dias indexados US$ 1,70/M (anual). | Lido |
| Datadog, contagem | [Custom metrics billing](https://docs.datadoghq.com/account_management/billing/custom_metrics/) | Métrica = nome + valores de tags; distribuição gera 5 por combinação (+5 com percentis); histograma 5; count/gauge 1. | Lido |
| Grafana Cloud | [Pricing](https://grafana.com/pricing/) | Pro US$ 19/mês; 10 mil séries incluídas; US$ 6,50/mil séries; logs e traces 50 GB incluídos; ~US$ 0,55/GB (escrita, processamento, retenção). | Lido |
| CloudWatch | [Pricing](https://aws.amazon.com/cloudwatch/pricing/) | US$ 0,30 por métrica nas primeiras 10 mil; US$ 0,10 de 10.001 a 250.000 (dos exemplos da página; a tabela em si não foi extraída); cada combinação de dimensões é uma métrica; logs Standard US$ 0,50/GB; Contributor Insights US$ 0,50/regra e US$ 0,02/milhão casado, primeira regra e primeiro milhão grátis. | Lido (exemplos da página) |
| Logs Insights | Mesma página e busca | US$ 0,005/GB lido: confirmado só em trecho de busca e na página do CloudWatch Omni. | Abstract |

## Verificações próprias (impessoais, no artigo)

- **Transbordo do OpenTelemetry** (Node 24.15, `@opentelemetry/sdk-metrics` 3.2.0, `@opentelemetry/api` 1.10.0, script no rascunho da sessão): contador com 2.400 tenants (1 requisição cada; o último com 7). Coleta: 2.000 pontos, 1 de transbordo com valor 407 (400 tenants + 7), total 2.406 preservado, último tenant sem série própria. Com view de lista de atributos (`plan`, `route`): 2 pontos. Mutação: limite 3.000 na view faz as verificações falharem (2.400 pontos, último tenant com série).
- **Contas do texto:** 180/60.000 = 0,3%, consumo 3× do orçamento de 0,1%, abaixo de 14,4 e 6; 120 mil combinações (60 × 2.000); Datadog 600 mil × US$ 0,05 = US$ 30 mil; Grafana (2,04 M − 10 mil) × 6,5/1.000 ≈ US$ 13,2 mil; CloudWatch 3.000 + 11.000 = US$ 14 mil; 1.380 combinações: Datadog (6.900 − 1.200) × 0,05 ≈ US$ 285, Grafana (23.460 − 10.000) × 0,0065 + 19 ≈ US$ 107, CloudWatch US$ 414; Logs Insights 180 GB × 0,005 = US$ 0,90.

## Análise crítica

- **A fonte primária mais útil é velha e de fornecedor de nuvem.** O texto do Google sobre *deemed SLIs* é de 2020; não achei texto de engenharia de SaaS (Slack, Shopify, Stripe, Atlassian) com números de observabilidade por tenant. O artigo usa o texto como marco e assume que a tese (média esconde o pequeno) é estável.
- **A AWS manda pôr o nome do tenant no log; discordo para o Brasil.** Nome de MEI é nome de pessoa (fonte secundária). Identificador opaco no log, nome resolvido no console.
- **O limite de 2.000 do OpenTelemetry é bom e perigoso.** Protege a fatura e esconde clientes em silêncio; a especificação manda não perder medição, mas a série de transbordo raramente é plotada. Verificado no SDK de JavaScript; outras linguagens podem ter implementado em versões diferentes (não verificado).
- **Lista dinâmica de top-N é folclore caro.** Nenhuma fonte primária lida a recomenda; os blogs que a sugerem não falam de rotatividade nem de a série "outros" mudar de significado (análise própria).
- **SLA por cliente é medido pelo cliente na prática** (S3 SLA). Quem vende SLA precisa do número antes do cliente (análise própria).
- **Lacunas:** tabela de preços do CloudWatch e Logs Insights não extraída diretamente; nenhum caso brasileiro; o comportamento do transbordo em Java, Go e .NET não foi testado.

## Revisão (19/12/2026)

- **Lido:** [Portal do Empreendedor, perguntas frequentes (gov.br)](https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/perguntas-frequentes): o nome empresarial do MEI é formado pelos oito primeiros dígitos do CNPJ seguidos do nome civil (ou social) do titular, e o MEI não pode alterá-lo. Sustenta "o nome do cliente no log pode ser o nome de uma pessoa".
- **Lido:** [matriz de conformidade da especificação OpenTelemetry](https://github.com/open-telemetry/opentelemetry-specification/blob/main/spec-compliance-matrix.md): exemplares implementados em Go, Java, Python, .NET, Ruby e Erlang, não em JavaScript ("-"); limite de cardinalidade implementado em Go, Java, JS, C++ e .NET, não em Python. Exemplares estáveis na especificação; o SDK JS 3.2.0 não tem nenhum arquivo que mencione "exemplar" (grep no `dist`).
- **Especificação (Lido):** com temporalidade cumulativa, o SDK mantém os primeiros conjuntos de atributos vistos; com delta, pode escolher qualquer subconjunto a cada ciclo. O artigo restringe o "a padaria nunca ganha série" à temporalidade cumulativa.
- **Laboratório (SDK JS 3.2.0, Node 24):** processador próprio que troca `tenant_id` por `group` (id do cliente com contrato ou nome do plano) seguido de lista de permissão: 2.400 medições, 4 células, 2 clientes com contrato → 10 pontos, nenhum com `tenant_id` ou `plan`, soma 2.400. O processador roda por medição.
- **Volume alinhado** com [quanto custa cada cliente](/blog/quanto-custa-cada-cliente/): 60 milhões de requisições/mês, ~3 GB de eventos largos, fatura de nuvem ~US$ 1.840. Séries por cliente (120 mil) custariam de 45% a 100% da mensalidade e 7 a 16 vezes a fatura de nuvem; desenho com teto: 276 séries de contrato + 720 por plano e célula ≈ 996.
- **Não verificado:** limites do ambiente de homologação da SEFAZ; IN RFB 2.119/2022 (não lida); transbordo testado só no SDK JS.
