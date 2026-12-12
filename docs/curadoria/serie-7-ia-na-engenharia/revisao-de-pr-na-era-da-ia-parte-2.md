# Dossiê: revisão de PR na era da IA, parte 2 (revisão por risco)

Artigo: `src/content/blog/revisao-de-pr-na-era-da-ia-parte-2.mdx` (Staff). Complementa o dossiê principal `revisao-de-pr-na-era-da-ia.md` (seções 2, 5, 7, 8, 10, 12 e "Verificações de 2026-12-11"), que não é repetido aqui; quando uma fonte de lá foi usada, aparece como "ver principal". Pesquisa e leitura em **11 de dezembro de 2026**.

Pergunta central (autor): "como gero um PR que vai ser revisado por uma IA e fico seguro com a revisão dela?". Tese do artigo: o revisor de IA é um sensor, não um veredito; a segurança vem de seis camadas (especificação aprovada, travas determinísticas, revisor de IA com contexto limpo, roteamento por risco, entrega atribuível, medição), e desfazer barato exige atribuir barato.

Selos: **Lido**, **Abstract**, **Não lido** (regras em `docs/curadoria/README.md`).

## Fontes novas desta parte

| Tema | Fonte | O que sustenta no artigo | Selo |
|---|---|---|---|
| DORA | [DORA metrics guide](https://dora.dev/guides/dora-metrics/), dora.dev | Taxa de falha de mudança = proporção de deploys que exigem intervenção imediata; tempo de recuperação de deploy que falhou; retrabalho de deploy; cinco métricas em vazão e instabilidade. A troca de MTTR em 2023 vem da página de histórico (ver principal, Verificações). | **Lido** |
| Culprit finding | [Flake Aware Culprit Finding](https://hackthology.com/flake-aware-culprit-finding.html), Henderson et al., Google, ICST 2023 | TAP roda em versões escolhidas, várias mudanças entre execuções; teste instável atrapalha; busca binária com ruído e informação prévia; 13.600 quebras; ~97,5% vs ~96,1% da bisseção. | **Lido** (página do autor com resumo e resultados) |
| Canário | [Introducing Kayenta](https://cloud.google.com/blog/products/gcp/introducing-kayenta-an-open-automated-canary-analysis-tool-from-google-and-netflix), Google Cloud, 10/04/2018 | Linha de base nova com o mesmo código da produção; nota de 0 a 100; marginal chama humano; falha reverte. | **Lido** |
| Canário no Kubernetes | [Argo Rollouts: Analysis](https://argo-rollouts.readthedocs.io/en/stable/features/analysis/) | Análise que falha aborta e zera o peso do canário; inconclusiva pausa. A página não menciona Kayenta. | **Lido** |
| Feature flags | [Feature Toggles](https://martinfowler.com/articles/feature-toggles.html), Pete Hodgson, 2017 | Flags de lançamento duram uma ou duas semanas; estoque com custo. | **Lido** |
| Reversão que piora | [Ordem da SEC sobre a Knight Capital](https://www.sec.gov/litigation/admin/2013/34-70694.pdf), 16/10/2013 | Flag reaproveitada, 1 de 8 servidores sem o código novo e sem segunda conferência, ~45 min, mais de US$ 460 mi; desinstalar o código novo dos sete servidores corretos piorou. | **Lido** (PDF extraído) |
| Marcador de deploy | [Honeycomb: manage markers](https://docs.honeycomb.io/configure/datasets/manage-markers); [Grafana: annotations](https://grafana.com/docs/grafana/latest/datasources/prometheus/annotations/) | Evento de deploy sobreposto aos gráficos. | **Abstract** (trechos de busca) |
| Erros correlacionados | [Kim et al., ICML 2025](https://arxiv.org/abs/2506.07962) | 350+ modelos; 60% de mesma resposta errada quando ambos erram (um conjunto); correlação alta mesmo entre fornecedores. | **Abstract** (resumo aberto e conferido) |
| Juiz de código | [Crupi et al., 2025](https://arxiv.org/html/2507.16587v1) | GPT-4-turbo aceitou 50% das implementações erradas em Java e 35% em Python; kappa 0,21 e 0,10. Modelos de 2023–2024. | **Lido** (HTML, ~84%; trechos literais conferidos) |
| Mutação no Google | [Practical Mutation Testing at Scale](https://arxiv.org/abs/2102.11378), Petrović et al., 2021 | Mutantes só em linhas alteradas, na revisão; ordens de grandeza menos; 24 mil+ desenvolvedores. | **Abstract** |
| Revisão agêntica | [SWE-Review](https://arxiv.org/abs/2607.06065), 2026 | Revisão agêntica supera revisão de rodada única com contexto fixo (decisão e resolução). O "1.384 PRs" vem do dossiê principal (HTML ~60% lido). | **Abstract** |
| PCI DSS 6.2.3.1 | [WithPCI](https://withpci.pages.dev/requirements/6/6.2/6.2.3.1), reprodução do requisito | Revisor diferente do autor só na revisão manual; 6.2.3 admite automatizada. Documento oficial do PCI SSC não aberto; o artigo diz isso. | **Abstract** |

## Fontes do dossiê principal usadas

Radar vol. 35 (risk-tiered human oversight, HITL theater; blips relidos hoje, **Lido**), Runway (relido, **Lido**), Meta RADAR (relido, **Lido**: P5, confiança ≥ 8/10, exclusão de SOX, código aberto e caminhos bloqueados; comparação não causal), Osmani (relido, **Lido**), Böckeler harness e sensores (sensores relido: "100% statement coverage", 13 sobreviventes, **Lido**), Willison (**Lido**), CODEOWNERS e Copilot PR (**Lido**), Claude Code Review docs e Claude Approvals (**Lido**), Copilot approvals 01/09 e GA 28/10/2026 (**Lido**), Anthropic blog (US$ 15–25 por revisão, **Lido**), Lauren Tan (reconstrução e Supercharged, **Lido**, autodeclarado), Bacen CMN 4.893/5.274 (**Lido** em consolidação de terceiro), SOX (guias de praticante, **Abstract**).

## O que ficou de fora e por quê

- **CodeReviewBench e Kumar et al.** (queda de recall com o tamanho): pertencem à parte 1.
- **SecPRBench, CR-Bench-v2, EvilGenie, Wang et al. (11% de patches plausíveis errados):** só Abstract; o artigo fala de agente que altera teste sem número.
- **Augment (modo consultivo para medir falsa aprovação):** fornecedor, Abstract; a prática aparece como recomendação própria, sem citação.
- **Taxa de amostragem (10–25%):** só projetos pequenos; aparece como escolha, não evidência.
- **"2.462 PRs em agosto":** não confirmado em primária; não usado.
- **Preço do GitHub para CODEOWNERS obrigatório em repositório privado:** não verificado; o artigo não dá preço.

## Análise crítica

A tese do autor se sustenta melhor como desenho de sistema do que como afirmação sobre o revisor de IA: não há estudo que meça defeito escapado por camada, e os dois casos públicos de roteamento (Runway, Meta) admitem comparação não causal. O ponto mais forte e menos discutido é o da atribuição: as fontes de entrega (DORA, Kayenta, culprit finding do Google) mostram que o custo de recuperação depende de lote pequeno e sinal confiável, o que se choca com o volume de agentes. O caso Knight é anterior à IA e serve como mecanismo (flag reaproveitada, reversão que piora), não como prova sobre IA. Os dados de fornecedor (Anthropic, GitHub) evoluíram em 2026 de "IA não aprova" para "IA aprova onde a política deixar": a decisão de risco passou para a configuração de cada time.

## Ajustes após a revisão (rodada 1)

| Tema | Fonte | Uso no artigo | Selo |
|---|---|---|---|
| Vínculo do Osmani | [Agentic Code Review](https://addyosmani.com/blog/agentic-code-review/) | Autor hoje na Anthropic (Claude Code), ex-Google (Chrome, Google Cloud AI); vínculo declarado no texto. | **Lido** (via revisor) |
| Porta de mão única (Lauren Tan) | [Tenten: pstack](https://developer.tenten.co/pstack-verification-agent-merge) | Paráfrase do autor da Tenten; a reconstrução e o Supercharged não trazem o ponto. | **Lido** |
| Agente que mexe no teste | [EvilGenie](https://arxiv.org/abs/2511.21654), Gabor et al., 2025 | Codex e Claude Code fixando casos e editando arquivos de teste em ambiente que induz a trapaça. | **Abstract** |
| Instituições de pagamento | [Resolução BCB 85/2021](https://www.bcb.gov.br/content/about/legislation_norms_docs/BCB_Resolution_No_85_2021.pdf) | Política de segurança cibernética própria das instituições de pagamento; alterações posteriores divergem entre fontes (BCB 368/2024 e normas de dez. 2025 a mar. 2026 não conferidas). | **Abstract** (trechos de busca) |
| Custo atual do Claude Code Review | [Code Review docs](https://code.claude.com/docs/en/code-review) | Sem preço fixo por revisão; cobrança por uso, três níveis; piloto recomendado. | **Lido** (via revisor) |
| Kayenta: instâncias | [Introducing Kayenta](https://cloud.google.com/blog/products/gcp/introducing-kayenta-an-open-automated-canary-analysis-tool-from-google-and-netflix) | Tipicamente três instâncias de linha de base e três de canário. | **Lido** |

Cortados: números de adoção da Runway (35% a 78%, 2,3 h a 5 min), que falam de velocidade, não de segurança. A tabela de faixas foi marcada como síntese própria (diverge do Radar na faixa média).
