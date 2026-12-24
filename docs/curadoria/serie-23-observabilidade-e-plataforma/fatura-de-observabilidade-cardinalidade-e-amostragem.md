# Dossiê: Como não falir com a fatura de observabilidade: cardinalidade, amostragem e retenção (série 23)

Complementa a seção 2 de `00-referencias.md`. Pesquisa e verificação em **15 de dezembro de 2026**.

## 1. Escopo e pergunta central

Por que a conta de observabilidade frequentemente cresce até consumir **25% a 35% da fatura de nuvem** — e, em casos extremos, dezenas de milhões de dólares ao ano — e como um Staff Engineer desenha o pipeline de telemetria (cardinalidade controlada em métricas, amostragem na cauda no OpenTelemetry Collector, retenção em camadas e corte de telemetria não consultada) para reduzir a conta em 60% a 85% **sem perder o sinal do incidente raro**?

**Fronteiras com outros artigos:**
- O padrão de evento largo e a captura de contexto na aplicação → já cobertos no Artigo 1 ([OpenTelemetry e eventos largos](/blog/opentelemetry-e-eventos-largos/)).
- Cardinalidade específica de `tenant_id` e SLO por cliente em SaaS → Série 18 (*Multi-tenancy em SaaS*).
- Automação contínua dessas travas no pipeline de CI → Artigo 6 desta série (*Governança que roda no pipeline*).

## 2. Tese em uma frase (visão staff)

Faturas de observabilidade não explodem por excesso de cuidado técnico, e sim porque **multiplicadores silenciosos** (produto cartesiano de rótulos em métricas, indexação integral de sucesso repetitivo e retenção quente uniforme por 30+ dias) cobram preço de consulta em tempo real por dados que ninguém nunca lê; a saída sustentável é **separar alerta barato (métrica enxuta) de investigação rica (evento largo/trace amostrado na cauda) e separar arquivo frio barato (objeto) de índice quente curto**.

## 3. Fontes verificadas e selos

| Fonte | Data / Status | O que sustenta no artigo | Selo |
|---|---|---|---|
| Gergely Orosz, *The Pragmatic Engineer*: [Datadog's $65M/year customer mystery solved](https://newsletter.pragmaticengineer.com/p/datadog-65m-year-customer-mystery-solved) | Maio de 2023 (marco histórico recente) | Confirmação do caso Coinbase (~US$ 65M/ano em Datadog) e a mecânica de medidores compostos (hosts, ingestão, indexação de logs, APM e métricas customizadas com alta retenção) fazendo a observabilidade competir com a fatura de computação. | **Abstract** |
| Prometheus Documentation: [Metric and label naming](https://prometheus.io/docs/practices/naming/) | Documentação oficial viva | Alerta explícito contra rótulos de alta cardinalidade (`user_id`, e-mail, IP bruto, rotas dinâmicas não normalizadas): cada combinação única cria uma nova série temporal em RAM/índice e gera risco de OOM e *churn* de séries efêmeras. | **Abstract** |
| OpenTelemetry Documentation: [Sampling](https://opentelemetry.io/docs/concepts/sampling/) | Documentação oficial viva | Distinção formal entre *head sampling* (`ParentBased` + `TraceIdRatioBased`, barato na origem mas cego ao desfecho) e *tail sampling* (decisão após o fim do trace), além da combinação híbrida em alta vazão. | **Abstract** |
| OpenTelemetry Collector Contrib: [Tail Sampling Processor (`tailsamplingprocessor`)](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/processor/tailsamplingprocessor/README.md) e arquitetura [Two-Tier Collector](https://opentelemetry.io/docs/collector/) | Documentação oficial viva + guias 2024–2026 | Funcionamento de `decision_wait`, `num_traces`, `memory_limiter` antes do buffer, e a exigência de duas camadas com `loadbalancing` exporter por `traceID` (via DNS headless no Kubernetes) para não fragmentar traces entre réplicas. | **Abstract** |
| OpenTelemetry / Honeycomb / Elastic updates sobre *Consistent Probability Sampling* e `adaptive_tail_sampling` | 2024–2026 | Padronização via W3C `tracestate` (`ot=th`) para amostragem probabilística consistente e redução de uso de memória no buffer do Collector sem perder anomalias raras. | **Abstract** |
| Tabelas públicas de preço (Datadog *Logging without Limits* / *Flex Logs* / *Custom Metrics* e Grafana Cloud Pro) | Conferidas em dez/2026 | **Datadog:** US$ 5,00 por 100 métricas customizadas/mês fora da franquia; ingestão de log US$ 0,10/GB vs indexação padrão ~US$ 1,70–2,55 por milhão de eventos (15 dias) vs *Flex Logs* (~US$ 0,05/milhão armazenado/mês) e arquivamento em S3 sem custo extra de saída para bucket próprio. **Grafana Cloud:** Pro US$ 19/mês (10 mil séries incluídas) + ~US$ 6,50 por 1.000 séries ativas (percentil 95 em janelas de 20 min). | **Abstract** |
| ClickHouse & práticas de FinOps em observabilidade (2024–2026) | 2024–2026 | Auditoria de métricas e painéis sem consulta em 60–90 dias (corte típico de 10–15%), filtragem de `DEBUG` e `/healthz` na borda (~30% menos volume de log) e compressão colunar (~10× em armazenamento analítico próprio/BYOC). | **Abstract** |
| Nubank Engineering: [Como o Nubank Construiu sua Plataforma de Logs Interna](https://building.nu.com/pt-br/como-o-nubank-construiu-sua-plataforma-de-logs-interna/) | 02 set. 2025 | Caso completo de saída de fornecedor externo de logs por custo imprevisível, alto acoplamento e perda silenciosa na ingestão. Camada **Observability Stream** (Fluent Bit + buffer em *micro-batching* + filtro/processamento próprio com métricas) desacoplada da **Plataforma de Consulta e Log** (gerador próprio de arquivos **Apache Parquet** no **AWS S3**, **~95% de compactação média**, consultado via **Trino** particionado). Desde meados de 2024: **1 trilhão de logs/dia (1 PB/dia)**, retenção de **45 dias (45 PB pesquisáveis)**, quase **15 mil consultas/dia varrendo 150 PB/dia** e **50% menos custo** que soluções de mercado. | **Lido** |

## 4. Aplicação das 6 perguntas dos Engineering Blogs

### Caso âncora: A matemática dos medidores multiplicativos (Coinbase/Datadog + pipelines OTel modernos)
1. **Qual limite quebrou?** Em hiperescala (e mesmo em médias empresas após adotar microsserviços e auto-instrumentação padrão), a conta de observabilidade saltou para **25%–35% do gasto total de nuvem** (chegando a US$ 65 milhões/ano no caso público da Coinbase em 2023), puxada por três vazamentos simultâneos: rótulos ilimitados em métricas customizadas, ingestão e indexação de 100% dos logs e traces de `200 OK`, e retenção longa uniforme.
2. **Alternativas descartadas:** (a) cortar observabilidade às cegas reduzindo *head sampling* para 1% (perde justamente os incidentes raros que ocorrem em 0,2% dos clientes); (b) desligar métricas úteis de negócio em vez de atacar cardinalidade e ruído de framework.
3. **Preço aceito:** introduzir um estágio intermediário com estado (Collector em duas camadas para *tail sampling*) que exige dimensionamento de memória (`num_traces × tamanho médio do trace`), monitoramento do próprio Collector e disciplina de ciclo de vida para expirar painéis e métricas sem uso.
4. **Como provar antes de apostar:** medir em modo sombra/paralelo por 7 dias quantos incidentes ou alertas históricos teriam sido perdidos pelas novas políticas de amostragem na cauda; auditar logs de consulta da plataforma (últimos 60–90 dias) para listar métricas e painéis com zero leituras antes de removê-los.
5. **O que mudou de 2023 a 2026:** os fornecedores passaram a oferecer camadas dissociadas (*Flex Logs*, busca direta em S3 sem reindexar tudo), o OpenTelemetry padronizou a amostragem probabilística consistente via cabeçalho W3C (`ot=th`) e o mercado amadureceu arquiteturas híbridas (OTel Collector + S3 frio + ClickHouse ou SaaS focado apenas no subconjunto de alta utilidade).
6. **Tradução "Do tamanho do seu problema":** time pequeno não sobe cluster de Collectors em duas camadas nem ClickHouse próprio; usa **apenas 1 Collector simples** (ou filtros na origem), trava de cardinalidade (nunca `user_id`/`pod_id` em métrica), 3 a 7 dias de retenção quente e corte imediato de `DEBUG` e `/healthz`.

## 5. Modos de falha em produção a cobrir

1. **Fragmentação de traces no *tail sampling* horizontal:** escalar o Collector com `tail_sampling` atrás de um *load balancer* round-robin comum faz o *span* raiz cair no Pod A e o *span* de erro do banco cair no Pod B — nenhum dos dois enxerga o erro associado ou descarta o trace errado.
2. **Efeito *OOMKill* em cascata durante picos de incidente:** num pico de 5× de tráfego com erros, o buffer de `decision_wait` retém muito mais traces em memória; sem `memory_limiter` antes do `tail_sampling`, o Collector morre justamente quando a sala de crise precisa dele.
3. **Falsa economia de *head sampling* cego:** aplicar `0.01` (1%) no SDK da aplicação derruba a conta na hora, mas garante que uma falha intermitente que afeta 0,5% das vendas nunca gere um trace completo quando o cliente abrir chamado.
4. **Rotatividade (*churn*) de séries temporais efêmeras:** usar `pod_name`, `container_id` ou versões de deploy em métricas sem agregação/limpeza mantém séries fantasmas contadas no faturamento ou no índice RAM (no Grafana Cloud, contadas em janelas de 20 minutos ao longo do mês; no Datadog, pela média horária de combinações únicas).
5. **Frio caro na reidratação:** mandar tudo para S3 sem particionamento por data/serviço e depois reidratar uma janela ampla de volta para o índice quente dispara custos duplos de leitura e reindexação na emergência.

## 6. Ilustração (`<StepDiagram>`)

Diagrama SVG em 4 passos (100% classes `.dg-*` sem cores hex literais):
- **Passo 1 (`data-to="1"`):** Pipeline ingênuo sem controle — 100% dos traces, logs `DEBUG`/`/healthz` e métricas com `user_id`/`pod_id` vão direto para o índice quente, multiplicando séries e faturamento.
- **Passo 2 (`data-from="2"`):** Camada 1 do OTel Collector (sem estado) — corta ruído na borda (`healthz`, `DEBUG`), derruba rótulos de alta cardinalidade das métricas e usa `loadbalancing` por hash de `trace_id` rumo à Camada 2.
- **Passo 3 (`data-from="3"`):** Camada 2 do OTel Collector (com estado) — `memory_limiter` protege o buffer; `tail_sampling` segura a janela (`decision_wait`) e decide no fim: guarda **100% de erros e lentos** + **1–5% dos `200 OK`**.
- **Passo 4 (`data-from="4"`):** Retenção em camadas — só o subconjunto crítico (5%–10%) vai para o índice quente (7 dias); 100% compactado vai para arquivo frio barato (S3) para consulta ou reidratação pontual.

## Correções após a revisão crítica (19/12/2026)

- **Caso Coinbase recontado como a fonte conta** (link corrigido: https://blog.pragmaticengineer.com/datadog-65m-year-customer-mystery/, publicado em 11/05/2023, **Lido** em 19/12): conta de ~US$ 65 M referente a 2021, liquidada no 1º tri de 2022; identificação feita pelo autor com fontes internas (não confirmação oficial); causa atribuída ao período pós-IPO sem atenção a custo; equipe montada para migrar para Grafana, Prometheus e ClickHouse com escrita dupla; Datadog reestruturou o contrato e a migração não foi concluída. Sem ligação com cardinalidade nem com "25 a 35% da nuvem". O link antigo (`newsletter.pragmaticengineer.com/...-solved`) dava 404. A linha da tabela de fontes acima com esse link fica superada por esta.
- **Parcela da nuvem:** "25% a 35%" e "um terço da nuvem" retirados (sem fonte). Usada a regra da Honeycomb (Charity Majors, atualizado em 28/04/2025, **Lido**): 20% a 30% do gasto de infraestrutura, sem base científica, com casos fora da faixa. Ajustados `description`, diagrama (passo 1), "Quando usar" e o `summary` do item no roteiro da série.
- **Prometheus:** texto alinhado ao que a página diz (cada combinação é série nova; não usar rótulo para user ID, e-mail ou conjunto sem limite). IP e URL entram como "conjunto sem limite", raciocínio do artigo.
- **Cobrança de séries:** Datadog conta combinações distintas por hora; Grafana conta série ativa nos últimos 20 min e cobra pelo percentil 95. Exemplo do `pod_name` passou a "3 réplicas".
- **Números sem fonte viraram formulação qualitativa:** "mais de 90% das investigações olham 24 h a 7 dias", "10% a 30% na primeira semana", "80% do estouro", "compressão colunar de ~10×", "98% dos traces duram 80 ms".
- **Faixas de economia consistentes:** uma só conta de exemplo nos dois artigos (200 M eventos de ~2 KB; US$ 340 + 40 contra ~US$ 34 + 4) dá 80% a 90% na linha de logs indexados; "60% a 85%", "70% a 85%" e "5 a 10% no índice" substituídos. Indexação vs ingestão: "5 a 25 vezes, conforme o tamanho do evento" com a conta.
- **Collector:** `decision_wait` padrão 30 s e `num_traces` padrão 50.000 (README do `tailsamplingprocessor`, **Lido** 19/12); acima de `num_traces` o buffer expulsa os traces mais antigos e um trace expulso antes da janela é descartado sem decisão. `memory_limiter` primeiro no pipeline e "recusa dados" (README dele, conferido pelo revisor). "Literatura promocional" trocada pelo que a página de amostragem do OpenTelemetry diz ("can be difficult to operate", **Lido**).
- **Modo de falha 6 novo:** métricas derivadas de traces depois da amostragem inflam a taxa de erro (conta: 0,5% real vira ~20% com 100% dos erros e 2% dos sucessos). Fontes: README do conector `spanmetrics` (**Lido**, gera chamadas, erros e duração; não fala de posição no pipeline) e blog do Datadog *Control trace volume with OpenTelemetry tail-based sampling* (Bill Meyer e Eddie Cai, 21/08/2026, **Lido**: métricas de spans calculadas no volume total antes da amostragem).
- **Grafana:** conta do porte pequeno demonstrada (Pro US$ 19 + ~US$ 0,55/GB excedente; 100 GB de logs ≈ US$ 47), conforme valores conferidos pelo revisor em 19/12. Franquia do Datadog por host e taxa de contrato mencionadas. Flex Logs marcado como plano anual.
- **Forma:** travessões zerados; "culpados" e "as três lentes" retirados; "Artigo 6" virou texto sem número (artigo ainda não existe); link para "Atribuir em minutos" no fechamento; ordem do molde (Quando usar antes de Como falha); dito no texto que o único caso com número é o da Coinbase e que as faixas são conta do cenário (superado em 23/12 com a inclusão do caso Nubank).

## Correções após a rodada 2 (19/12/2026)

- **Economia de 80% a 90%:** atribuída a indexar só 10% dos eventos (filtro de logs no Collector, segunda e terceira alavancas), não à amostragem de traces.
- **Datadog:** cobrança = média mensal das contagens horárias de combinações distintas ([doc de custom metrics](https://docs.datadoghq.com/account_management/billing/custom_metrics/), **Lido** 19/12). Franquia 100 (Pro) / 200 (Enterprise) por host com link para a [página de franquias](https://www.datadoghq.com/pricing/allotments/) (**Lido**).
- **Grafana:** percentil 95 perdoa ~36 h por mês de 720 h ([doc da fatura de métricas](https://grafana.com/docs/grafana-cloud/cost-management-and-billing/understand-your-invoice/metrics-invoice/), **Lido**); falha 4 reescrita.
- **Ordem das alavancas:** auditoria do que ninguém consulta vai junto da trava de rótulos (primeira alavanca); "Como decidir" alinhado à mesma ordem.
- **`memory_limiter`:** tirado do que o README do tail sampling diz; limite *soft* recusa dados com erro temporário, *hard* força coleta de lixo (README do `memory_limiter`, **Lido**).
- **Buffer do tail sampling:** ordem de grandeza em bytes com números marcados como inventados (50.000 × 20 spans × 1 KB ≈ 1 GB).
- **Alta escala:** custo de lista a 2 bilhões de eventos (US$ 3.400 + 400/mês); preço do S3 omitido (não conferido).
- **Metrics without Limits / Adaptive Metrics:** citados como saída quando o código não é seu, sem preço (não conferido; leitor confere).
- **Outros:** base saudável padronizada em 1% a 5% (2% como exemplo na conta); SLO e ClickHouse explicados; dito que a reportagem não fala de alternativas descartadas; lacuna de porte 10 a 20 M explicada.
- **Recusado:** trocar "bem acima" da Honeycomb; o post cita empresas que passam de 50% (Lido na rodada 1). Mantido, agora com os números (10% e 50%).

## Atualização (23/12/2026): caso público do Nubank

- Adicionado o caso do Nubank ([building.nu.com](https://building.nu.com/pt-br/como-o-nubank-construiu-sua-plataforma-de-logs-interna/), 02/09/2025, **Lido**) como contraponto direto à Coinbase: enquanto a Coinbase renegociou com o fornecedor e interrompeu a migração, o Nubank concluiu a plataforma própria de logs em meados de 2024 (desacoplando ingestão em *micro-batching* de `S3 + Parquet + Trino`) para suportar 1 trilhão de logs/dia (1 PB/dia, 45 PB em 45 dias, ~15 mil consultas/dia escaneando 150 PB/dia) a metade do custo de mercado, com o aviso explícito de que o caminho só compensa quando o volume paga engenharia de plataforma dedicada.
