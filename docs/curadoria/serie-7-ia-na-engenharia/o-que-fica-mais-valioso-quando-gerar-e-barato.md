# Dossiê: O que fica mais valioso quando gerar é barato

Série 7, item 2 (S), artigo-mapa. Aprovado no plano em 2026-12-19 ("Habilidades na era da IA"). Rascunho em `src/content/blog/o-que-fica-mais-valioso-quando-gerar-e-barato.mdx`.

**Tese:** quando gerar é barato, a diferença no dia a dia está em decidir o quê e verificar, não no volume de técnicas de prompt. As sete habilidades são as que baixam o custo de detectar (especificar, verificar, ler, domínio) e de desfazer (simplificar, permissão) o erro; registrar a intenção serve aos dois.

## Fontes novas (lidas nesta pesquisa)

| Fonte | O que mede | Números conferidos | Selo | Limite |
|---|---|---|---|---|
| [Agentic coding and persistent returns to expertise](https://www.anthropic.com/research/claude-code-expertise), Hitzig, Massenkoff, Lyubich, Zhang, Heller e McCrory (Anthropic), 16 jun. 2026 | ~400 mil sessões interativas do Claude Code, ~235 mil pessoas, out. 2025 a abr. 2026 (CLI, Claude.ai, app desktop; sem IDE de terceiros, SDK nem modo `-p`) | Pessoas: ~70% das decisões de planejamento e ~20% das de execução. Sucesso verificado: iniciante 15%; intermediário ou mais 28% a 33%. Ao menos parcial: 77% contra 91% a 92%. Abandono em sessões com problema: 19% iniciante, 5% a 7% demais. Ações por prompt: ~5 (iniciante) contra ~12 (especialista). Correção de código quebrado caiu de 33% para 19% das sessões. Competência = domínio da tarefa, não programação (exemplo do contador em Python). | **Lido** (página completa) | **Conflito de interesse**: fornecedor analisando o próprio produto, dado não reprodutível. Competência e sucesso classificados por modelo (Sonnet 4.6) lendo a conversa; competência inferida por precisão do pedido, o que se pede para conferir e quem corrige quem: **circular** com "especificar e verificar". Não observa se o código ficou em produção. Autores: "preliminares". |
| [The Comprehension Gap in LLM-Assisted Software Development: An Experiment](https://arxiv.org/abs/2611.24216) ([HTML](https://arxiv.org/html/2611.24216v1)), Oertel, Klünder e Hebig, 18 nov. 2026 | Cruzado, 35 participantes (estudantes a profissionais), três tarefas de um método em Java, Qwen3-32B local via chat; depois procurar mutações no próprio código, no gerado e em código não visto | Programar: 14 min 31 s com LLM contra 24 min 41 s sem (p < 0,001). Tempo por mutação: código próprio 21,7% menor (32,5 s contra 41,6 s, p = 0,043). Mutações achadas: 88,5% próprio contra 80% gerado (sem teste de significância). Código gerado pela própria pessoa: 52,3% menos tempo por mutação que código não visto. Copiar do chat e copiar o enunciado para o prompt pioram a compreensão (análise exploratória). | **Lido** (HTML: método, resultados e ameaças à validade) | Pré-print, amostra de conveniência, tarefas mínimas, modelo aberto fraco; achar mutação pode medir memória. **A afirmação do resumo do plano ("acham menos defeitos e levam ~20% mais tempo") se confirma só em parte**: os ~20% são "código próprio 21,7% mais rápido" (equivalente a ~28% mais tempo no gerado); "menos defeitos" é 80% contra 88,5%, sem teste estatístico. |
| [Generative AI and the Redefinition of Entry-Level Software Work](https://www.iza.org/publications/dp/18723/generative-ai-and-the-redefinition-of-entry-level-software-work), Westby, Modestino e Cheng, IZA DP 18723, jun. 2026 | Anúncios de vaga dos EUA (Lightcast) antes e depois do ChatGPT | Queda relativa de 14% a 15% das vagas júnior frente às sênior em desenvolvimento de software; maior que em ocupações vizinhas, ausente em engenharia mecânica. Exigência de experiência subiu dentro do mesmo cargo. Vagas júnior restantes pedem mais resolução de problemas, comunicação e atenção a detalhe, **não** habilidades de IA. | **Abstract** (página do IZA; o PDF não pôde ser extraído) | Mede anúncios, não contratação; associação, não causa. Método de robustez não lido. O IZA está em liquidação e a página pode mudar de lugar. |
| [Introducing DORA's inaugural AI Capabilities Model](https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model), Storer e DeBellis (Google Cloud), 23 set. 2025 | Sete capacidades que ampliam o efeito da IA | Postura clara sobre IA, ecossistema de dados saudável, dados internos acessíveis à IA, controle de versão forte, lotes pequenos, foco no usuário, plataforma interna de qualidade. Sem foco no usuário, a adoção de IA pode ter efeito negativo no desempenho do time. | **Lido** | Correlacional, autodeclarado, fornecedor de IA; o post não traz tamanho de efeito. A [cobertura da InfoQ](https://infoq.com/news/2026/03/ai-dora-report/) nomeia as capacidades de outro jeito; usei os nomes do post. |

## Fontes reaproveitadas dos dossiês da série (não relidas nesta pesquisa)

| Fonte | Uso no artigo | Selo no dossiê |
|---|---|---|
| METR 2025 ([post](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)) | 19% mais lento, sensação de ~20% mais rápido | Lido (via `nao-existe-oraculo`) |
| Shen e Tamkin, Anthropic, jan. 2026 ([post](https://www.anthropic.com/research/AI-assistance-coding-skills)) | 52 engenheiros, 50% contra 67%, depuração; explicação retém mais | Lido (`00-referencias.md`, seção 13) |
| HumanEvalComm, Wu e Fard ([HTML](https://arxiv.org/html/2406.00215v3)) | Mais de 60% geram código em vez de perguntar | Abstract (página truncada) |
| Mathews e Nagappan, 2024 ([arXiv](https://arxiv.org/abs/2412.14137)) | Testes gerados que consagram o bug (59,6% e 68,1%) | Lido |
| He et al., CMU, MSR 2026 ([arXiv](https://arxiv.org/abs/2511.04427)) | +30% alertas, +42% complexidade no estimador principal, com as ressalvas de `nao-existe-oraculo` | Lido (via série) |
| Cotroneo, Improta e Liguori, ISSRE 2025 ([arXiv](https://arxiv.org/abs/2508.21634)) | Contraponto: código gerado mais simples e repetitivo | Abstract |
| Veracode, jul. 2025 ([comunicado](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/)) | 45% com OWASP Top 10; modelos maiores não melhores | Lido (comunicado) |
| Perry et al., CCS 2023 ([arXiv](https://arxiv.org/abs/2211.03622)) | Menos seguro e mais confiante; quem desconfiou e reformulou mais os pedidos errou menos. 47 participantes (33 com IA, 14 sem), cinco tarefas de segurança em Python, JavaScript e C, codex-davinci-002 (conferido no PDF em 19/12/2026) | Lido (`o-caminho-triste`; n e tarefas conferidos no PDF) |
| Gloaguen et al., ETH Zurich, 2026 ([arXiv](https://arxiv.org/abs/2602.11988)) | Arquivo gerado não ajuda e encarece ~20%; humano um pouco melhor | Lido (HTML v3) |
| ParallelPilot, set. 2026 ([arXiv](https://arxiv.org/abs/2609.33113)) | +63% tickets em tarefas curtas, 16 pessoas, sem qualidade | Abstract |
| Reconstrução da palestra de Lauren Tan ([poteto.fyi](https://poteto.fyi/en/interviews/all-code-is-slop-except-mine-lauren-tan-spacexsi/)) | 70% dos tokens em verificação (colega dela, autodeclarado) | Via `nao-existe-oraculo` |

## Fontes vistas e não usadas

- Burning Glass Institute e Girls Who Code, dez. 2026, via [Fortune](https://fortune.com/2026/12/08/young-workers-ai-entry-level-software-jobs-bar-going-up-burning-glass-girls-who-code/): participação de vagas de entrada em software caiu ~27% desde 2022. **Não lido** (só resultado de busca). Fica para o dossiê de "Formar quem chega".
- Resumos secundários do estudo da Anthropic (Substack, AlphaSignal, bestagent.dev): **Não lidos**; substituídos pela página original.

## Análise crítica

1. A tese resiste às fontes, mas não por prova direta. Nenhum estudo compara "técnica de prompt" contra "decidir e verificar". O estudo da Anthropic é o mais próximo e tem o problema da circularidade: a competência é inferida por sinais de especificar e verificar, e então se correlaciona com sucesso. O artigo diz isso no texto. A ausência de habilidades de IA nas vagas do IZA é indício, não prova.
2. O resumo do plano sobre o experimento de novembro estava impreciso: o artigo usa os números exatos (21,7% e 32,5 contra 41,6 s; 88,5% contra 80%, sem significância) e destaca o achado mais útil, que conduzir a geração ajuda a entender mais do que ler código nunca visto.
3. A habilidade 7 (registrar a intenção) tem a evidência mais fraca: só o estudo da ETH sobre arquivos de contexto, que mede resolução de tarefa e não preservação de intenção. O artigo apresenta como leitura própria apoiada nele, mais o caso do `AGENTS.md` deste site.
4. Decompor não tem evidência própria; o artigo apoia em "lotes pequenos" do DORA e diz que é leitura.
5. Fornecedores dominam a base (Anthropic duas vezes, Google, Veracode). Shen e Tamkin publica contra o interesse imediato da Anthropic, o que pesa a favor; o estudo de 400 mil sessões publica a favor.
6. Exemplo de regras de trabalho com IA: o artigo usa uma regra genérica ("teste novo visto falhando uma vez") e a avalia criticamente (falha pelo motivo errado), sem atribuir a ninguém.

## Conferência da rodada 1 de revisão (2026-12-19)

- **METR 2025** ([página](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)): **Lido**. A página traz o aviso "These results are out of date" e diz que os resultados históricos não refletem mais o impacto atual. **METR 2026** ([atualização](https://metr.org/blog/2026-02-24-uplift-update/)): **Lido**. A causa principal é a seleção: desenvolvedores que não quiseram trabalhar sem IA, e 30% a 50% que deixaram de submeter tarefas. A remuneração caiu de US$ 150 para US$ 50 por hora (efeito de seleção). A medida de tempo também não é confiável com vários agentes ao mesmo tempo. O post de 2026 não usa a palavra "desatualizado"; quem usa é a página de 2025.
- **ETH** (HTML v3): **Lido**.
  - Segundo o resumo, os dois tipos de arquivo encarecem o trabalho em "mais de 20% em média".
  - O texto diz que o arquivo humano custa "no máximo 19%", mas a tabela 2 mostra cerca de +42% com o GPT-5.2. Os números não batem, e por isso o artigo não cita nenhum dos dois.
  - Arquivo humano contra gerado: p = 0,038. O texto fala em "7% em média", que parece ser diferença relativa (~4 pontos pela tabela 5). **O revisor sugeriu "7 pontos"; rejeitado**, e o artigo diz "de poucos pontos".
- **Shen e Tamkin**: **Lido**. Numa nota de rodapé, os autores esperam efeito "more pronounced" com agentes. Os padrões de interação são qualitativos, com grupos de 2 a 7 pessoas, e a análise não faz ligação causal.

## Conferência da rodada 2 (2026-12-19)

- METR 2026 (**Lido**): a seleção é atribuída "primarily due to higher expectation of AI-driven uplift"; o pagamento menor "likely contributed"; os 30% a 50% vêm de pesquisa com os participantes ("When surveyed"). A METR diz que os dados são "only very weak evidence" do tamanho do ganho.
- ETH, apêndice B, figura 12 (**Lido**, legenda e texto): quando a documentação é retirada do repositório, os arquivos gerados melhoram em média 2,7% e superam os humanos.
- Shen e Tamkin: não existe padrão de "explicação antes do código" no estudo. Os padrões com nota alta são só perguntas conceituais (7 pessoas), código com explicação (3) e gerar e depois perguntar (2). O artigo agora diz "não terceirizar o entendimento", como hipótese.

## Ajustes vindos da revisão de `entender-o-que-voce-entrega` (2026-12-19)

- Oertel: tarefas "de um método a poucas classes" (a tarefa 3 abrange várias classes), não "de um método só".
- Oertel, experiência: no modelo misto, mais experiência profissional veio com desempenho levemente pior (β = 0,052, p = 0,006) e mais proficiência em programação com desempenho melhor (β = −0,467, p < 0,001). A linha "nada ali diz que isso poupa os experientes" foi reescrita com os dois lados.
- Perry et al.: "amostra pequena" saiu; entrou n = 47, cinco tarefas, modelo de 2022.
- Pendente, não alterado por estar fora do pedido: o mapa ainda diz "bem mais fraco que os de ponta" sobre o Qwen3-32B; a fonte não diz isso (diz que um modelo mais potente poderia reduzir a dívida).
