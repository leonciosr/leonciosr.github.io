# Dossiê: Não existe oráculo: o seu contexto decide

Artigo: `src/content/blog/nao-existe-oraculo.mdx` (item 1 da série 7, nível S). Pesquisa e conferência em **11 de dezembro de 2026**. Complementa `00-referencias.md` (seções 4, 10 e 14) e `revisao-de-pr-na-era-da-ia.md` (caso Lauren Tan).

Tese: a receita de trabalho com IA não se transfere porque a segurança dela depende do custo de detectar e de desfazer um erro em cada contexto; os estudos divergem porque medem contextos diferentes; o que vale em qualquer lugar é a pergunta "quanto custa detectar e desfazer um erro aqui?".

## Fontes usadas

| Fonte | O que o artigo usa | Selo | Natureza e limite |
|---|---|---|---|
| [METR 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) | 16 devs, 246 tarefas, 19% mais lento, esperavam 24%, achavam ~20% | Lido (via 00) | Estudo randomizado; amostra pequena, ferramentas do início de 2025 |
| [METR, fev. 2026](https://metr.org/blog/2026-02-24-uplift-update/) | −18% de tempo (IC −38% a +9%) para retornantes, −4% para novos; recusas; 30–50% esconderam tarefas; "very weak evidence" | Lido (reaberto em 11/12) | Desenho quebrado pelos próprios autores |
| [Paradis et al., Google](https://arxiv.org/abs/2410.12944) | 96 engenheiros, ~21% menos tempo, IC largo, laboratório | Lido (resumo reaberto em 11/12; antes Abstract) | Randomizado; uma tarefa; ferramentas internas de 2024 |
| [Cui et al.](https://www.microsoft.com/en-us/research/?p=1148213) | 4.867 devs, três empresas, +26,08% de tarefas (EP 10,3%), menos experientes ganham mais | Abstract (resumo conferido em 11/12; artigo completo não aberto) | Randomizado de campo; mede volume; coautores da Microsoft |
| [He et al., CMU](https://arxiv.org/abs/2511.04427) ([HTML v3](https://arxiv.org/html/2511.04427v3)) | 806 vs. 1.380 repos; +281,3% linhas no mês 1, +48,4% no mês 2; alertas +30,26%; complexidade +41,64% (o texto cita 25% na discussão); adoção por `.cursorrules` | Lido (tabela e ameaças à validade; ~58% da página) | Diferenças em diferenças; projetos abertos; intensidade de uso desconhecida |
| [GitClear 2025](https://www.gitclear.com/ai_assistant_code_quality_2025_research) | 211 milhões de linhas, 2020–2024; movido 25% → <10%; copiado 8,3% → 12,3% | Abstract (página pública conferida; relatório atrás de formulário) | Observacional; fornecedor |
| [DORA 2024](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report) | −1,5% vazão, −7,2% estabilidade com mais adoção | Lido (via 00) | Correlacional, autodeclarado |
| [DORA 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) | ~5 mil respondentes; adoção + vazão, − estabilidade; IA como amplificador | Lido (via 00) | Correlacional; Google vende IA |
| [Faros AI 2025](https://www.faros.ai/blog/ai-productivity-paradox-report-2025) | +98% PRs, +91% tempo de revisão, PR +154%; sem ganho no nível da empresa | Lido (via 00) | Telemetria correlacional; fornecedor de métricas |
| [Shen e Tamkin, Anthropic](https://www.anthropic.com/research/AI-assistance-coding-skills) | 52 engenheiros, 50% vs. 67% no teste | Lido (via 00) | Randomizado pequeno; efeito imediato |
| [SRE do Google](https://sre.google/sre-book/introduction/) | ~70% das quedas vêm de mudanças | Lido (via 00) | Número de 2016 |
| [Atlassian DevEx 2026 (InfoQ)](https://infoq.com/news/2026/10/atlassian-devex-2026) | 41% usam mais IA que o necessário por expectativa; 60% dizem que uso vira sinal de produtividade | Lido (cobertura, via 00) | Fornecedor, autodeclarado |
| [Reconstrução da palestra de Lauren Tan](https://poteto.fyi/en/interviews/all-code-is-slop-except-mine-lauren-tan-spacexsi/) | Lauren (time do Grok Bot, SpaceXSI; palestra de 14/11/2026): ~3.000 PRs dela no mês anterior (0:42); ~70% dos tokens em verificação é da colega Cindy, que "bate com a experiência" de Lauren (12:05); 11.000 PRs do time e reversão relativa ~0,5% do time (13:39, 14:21); "automatizar loop que gera slop gera mais slop" (15:40) | Lido (reaberto em 11/12) | Compilação comunitária não oficial; números autodeclarados; vídeo não assistido |
| [GitHub Actions, preços](https://docs.github.com/en/billing/reference/actions-runner-pricing) e [cobrança](https://docs.github.com/en/billing/concepts/product-billing/github-actions) | Linux 2 núcleos US$ 0,006/min; executores padrão gratuitos em repo público | Lido (11/12) | Doc oficial; página sem data |

## O que ficou de fora e por quê

- **Lulla, ETH, Khatri (arquivos de contexto):** pertencem ao artigo "Contexto como produto".
- **CodeRabbit, Uplevel, Stack Overflow:** fornecedor com amostra fraca ou só cobertura; não acrescentavam ao argumento.
- **Bain (codar é 25–35% do tempo):** reservado para "Antes do prompt, o problema".
- **Quadrante do caso Lauren Tan:** nenhuma fonte diz onde o código dela cai; o artigo marca como leitura própria.
- **Ressalva da CMU:** estimador principal (Borusyak) dá +30,26% alertas e +41,64% complexidade; Callaway e Sant'Anna nos apêndices não acha efeito significativo; o artigo cita a cautela.

## Análise crítica

- Os estudos randomizados divergem em sinal (METR 2025 −19%, Google +21%, Cui +26% de tarefas), e os de qualidade são observacionais. A leitura "divergem porque medem contextos diferentes" é **análise própria**, apoiada no DORA (amplificador) e na CMU (mecanismo de dívida), não um achado de nenhum estudo.
- O quadro de dois eixos (custo de detectar × custo de desfazer) é a tese da série, não um modelo validado em pesquisa. O SRE do Google e o DORA (taxa de falha de mudança, tempo de recuperação) dão sustentação indireta.
- O exemplo do serviço de cobrança é hipotético e marcado como tal.
- A tabela "Do tamanho do seu problema" é juízo do redator; o único custo com fonte é o de minutos de CI, e o exemplo de 50 PRs/dia é hipotético (50 × 3 × 10 min × 22 dias × US$ 0,006 ≈ US$ 198).

## Não verificado

- Vídeo da palestra de Lauren Tan (só a reconstrução comunitária).
- Texto completo de Cui et al. (qualidade não medida, segundo cobertura).
- Relatório completo da Atlassian 2026 (só cobertura da InfoQ).
