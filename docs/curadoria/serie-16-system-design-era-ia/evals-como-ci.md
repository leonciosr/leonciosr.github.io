# Dossiê: Evals como CI e portão de liberação (série 16, item 8)

Slug: `evals-como-ci`. Nível S+. Pesquisa feita em 19/12/2026; links e preços conferidos nessa data.

**Tese:** um eval é um instrumento de medida, e o portão de liberação só pode bloquear o que o instrumento mede com precisão suficiente. A ordem importa: análise de erro (ler traços e nomear as falhas) → critério binário por falha → juiz calibrado contra rótulo humano, por falha → portão no pipeline → amostragem da produção que realimenta o conjunto. Quem começa pela métrica constrói um portão que mede com rigor a coisa errada. Na prática: bloqueia o que é binário, crítico e medido com folga (casos de regressão conhecidos, verificações determinísticas, juiz com taxa de detecção conhecida); avisa sobre a média, com intervalo de confiança; e manda o resto para uma pessoa.

Selos: **Lido** = página aberta e processada pela ferramenta de leitura (resumo com citações conferidas); **Abstract** = só resumo ou trecho; **Não lido** = não aberto.

## Fontes

| Fonte | Selo | O que sustenta no texto |
|---|---|---|
| [Hamel Husain e Shreya Shankar, "AI Evals: Everything You Need to Know" (FAQ)](https://hamel.dev/blog/posts/evals-faq/), publicado 18/09/2026, atualizado 28/11/2026 | Lido (as duas metades da página, em duas leituras) | Análise de erro como "the most important activity in evals"; ler 20 a 50 saídas a cada mudança grande, 100 traços na primeira rodada; codificação aberta e axial; saturação teórica; binário em vez de escala de 1 a 5 (escala pede amostra maior e puxa para o meio); 100 a 200 exemplos rotulados por modo de falha para validar o juiz, com pelo menos 50 de cada classe, divisão treino/desenvolvimento/teste; TPR e TNR, sem alvo fixo (depende do custo de cada erro); "benevolent dictator" como dono; "60-80% of our development time"; CI: conjuntos pequenos (100+), preferir verificação determinística a juiz no CI, cada falha de produção vira exemplo no conjunto de CI; produção: amostrar traços e avaliar de forma assíncrona; "cheap checks on every trace and an expensive judge on a nightly sample"; ferramenta de anotação própria; sem fornecedor favorito. |
| [Anthropic, "Demystifying evals for AI agents"](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), Mikaela Grace, Jeremy Hadfield, Rodrigo Olivares, Jiri De Jonghe, 09/01/2026 | Lido | Definição de eval; avaliação de capacidade (começa com taxa baixa) contra avaliação de regressão (perto de 100%); a de capacidade "gradua" para a de regressão; começar com 20 a 50 tarefas tiradas de falhas reais (fila de suporte, bugs); três tipos de avaliador (código, modelo, humano), juiz calibrado contra especialistas; ler as transcrições para saber se o avaliador funciona; pass@k e pass^k; saturação; rodar no CI a cada mudança e troca de modelo; monitoramento de produção e teste A/B como complemento; time dedicado de evals dono da infraestrutura, times de produto contribuem tarefas; manter eval "as routine as maintaining unit tests". |
| [Anthropic, "A statistical approach to model evaluations"](https://www.anthropic.com/research/statistical-approach-to-model-evals), 19/11/2024, e o paper "Adding Error Bars to Evals" | Lido (post); paper Abstract | Erro padrão e intervalo de 95% em todo resultado; erro padrão agrupado; reamostrar a mesma pergunta; diferença pareada como redução de variância "grátis"; análise de poder para decidir quantas perguntas. Marco de 2024, ainda o texto de referência. |
| [Shopify, "Building production-ready agentic systems: Lessons from Shopify Sidekick"](https://shopify.engineering/building-production-ready-agentic-systems), Andrew McNamara, 26/08/2025 | Lido | Saída dos conjuntos "golden" curados para Ground Truth Sets amostrados de conversas reais; pelo menos três especialistas rotulando; concordância humana como teto; Kappa do juiz de 0,02 para 0,61 contra 0,69 entre humanos; teste de trocar o juiz por um humano ao acaso e ver se dá para perceber; simulador de lojista antes de liberar. Autorreportado. |
| [LinkedIn, "Musings on building a Generative AI product"](https://www.linkedin.com/blog/engineering/generative-ai/musings-on-building-a-generative-ai-product), Juan Pablo Bottaro e Karthik R., 25/04/2024 | Lido | Diretrizes de anotação como primeiro obstáculo e consistência entre anotadores; time de linguistas avaliando até 500 conversas por dia; avaliação automática "the holy grail, but still a work in progress"; métricas chegavam um dia depois. Caso de 2024, citado como marco. |
| [GitHub, "How we evaluate AI models and LLMs for GitHub Copilot"](https://github.blog/ai-and-ml/generative-ai/how-we-evaluate-models-for-github-copilot/), Connor Adams e Klint Finley, 17/01/2025 | Lido | Mais de 4.000 testes offline, a maioria no CI; mais de 1.000 perguntas técnicas; juiz LLM auditado "routinely", alinhar com humanos é "a challenge"; avaliação interna ao vivo como canário em toda mudança grande; sem limiar numérico de liberação, métricas pesadas juntas. |
| [Shankar e outros, "Who Validates the Validators?"](https://arxiv.org/abs/2404.12272), 2024 | Abstract | Deriva de critério: é preciso critério para avaliar, e avaliar saídas ajuda a definir o critério. Sustenta "análise de erro antes da métrica" e "o critério muda depois que você lê". |
| [Anthropic, "A postmortem of three recent issues"](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues), 17/09/2025 | Lido (no mapa da série; não reaberto) | Evals do fornecedor não pegaram degradação; correção com avaliação contínua em produção. Só link, já contado nos irmãos. |
| Zheng e outros (NeurIPS 2023), Wang e outros (2023), Panickssery e outros (2024): vieses de posição, verbosidade e autopreferência | Já conferidos no artigo irmão da série 7 | Não repetidos; link para [Revisor com contexto limpo](/blog/revisor-com-contexto-limpo/). |
| [Tabela de preços da Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), consultada em 19/12/2026 | Lido | Haiku 5.5 US$ 0,10/0,50; Sonnet 5.5 US$ 2/10; Opus 5.5 US$ 4/20 por milhão; lote com 50% de desconto. |
| Páginas de preço de [Langfuse](https://langfuse.com/pricing), [Braintrust](https://www.braintrust.dev/pricing) e [LangSmith](https://www.langchain.com/pricing), 19/12/2026 | Lido | Langfuse: grátis 50 mil unidades, Core US$ 29; código aberto e hospedável. Braintrust: Starter grátis, Pro US$ 249/mês. LangSmith: Developer grátis (5 mil traços), Plus US$ 39 por assento. Só como ordem de grandeza da categoria. |
| [OpenAI, "OpenAI to acquire Promptfoo"](https://openai.com/index/openai-to-acquire-promptfoo/), 09/03/2026 | Abstract (via busca) | Ferramenta de linha de comando de código aberto para evals e red teaming; anúncio de aquisição com promessa de manter o código aberto. Não confirmei o fechamento. |

## Análise crítica

1. **Os números de empresa são autorreportados e de avaliação interna** (Shopify 0,61; GitHub 4.000 testes; LinkedIn 500 conversas por dia). Valem como relato de método e ordem de grandeza, não como meta. O Kappa de 0,61 só tem sentido ao lado do teto humano (0,69) e da prevalência; Kappa sozinho não diz quanto o juiz erra em cada direção, e é por isso que o FAQ de Husain e Shankar prefere TPR e TNR.
2. **Husain e Shankar vendem curso sobre o tema.** O conteúdo é gratuito e coerente com Anthropic, GitHub e Shopify, que não vendem eval; a recomendação contra métricas genéricas também é contrária ao interesse dos fornecedores de plataforma. Peso alto, com o aviso.
3. **"Conjunto dourado" tem duas leituras opostas nas fontes.** A Anthropic e o FAQ mandam transformar falhas em casos fixos (regressão); a Shopify abandonou conjuntos curados em favor de amostras da produção. Não é contradição: um é o portão de regressão, o outro é a medida da distribuição real. O artigo precisa ter os dois e dizer para que serve cada um.
4. **Estatística é a parte que as fontes de prática mais esquecem.** Só o post da Anthropic de 2024 trata disso com rigor. As contas do artigo (intervalo normal, McNemar, correção pela sensibilidade do juiz) são matemática padrão feita por mim; conferidas duas vezes.
5. **Fornecedores de plataforma de eval** (Braintrust, Langfuse, LangSmith) tratados como categoria, com preço e data, sem ranking. O FAQ recomenda ferramenta própria de anotação: a planilha e o script são a opção simples, não um improviso.

## Perguntas ao autor

1. O artigo continua o cenário hipotético das pousadas (assistente do hóspede) dos irmãos. Ok manter, ou prefere um exemplo de outro domínio para variar? **Recomendo manter**: os números de volume e custo já estão fixados nos irmãos e o leitor da série reconhece.
2. Você roda ou já rodou algum conjunto de avaliação (mesmo para os agentes que escrevem este site)? Se sim, um parágrafo seu em primeira pessoa daria vida à seção da planilha. Hoje o texto não usa experiência sua.
3. O artigo recomenda que o dono do critério seja uma pessoa do produto (o "ditador benevolente" do FAQ). Você concorda com essa divisão (produto dono do critério e do limiar, plataforma dona do instrumento), ou na sua visão o staff deveria ser dono?
4. Proposta de simulador (no relatório): vale entrar na fila de interações?

## Rodada 1 de revisão (2026-12-19), aplicada

Nota da revisão: 9/10 (estrutura 1). Mudanças feitas:

- **A1:** "Contexto é um pipeline de dados" agora tem link, com âncora, nas duas menções (`#avaliar-a-recuperação-separada-da-resposta` e `#apagar-de-verdade`). A tabela do portão ganhou a linha do conjunto de recuperação: pergunta de vazamento com critério zero bloqueia, recall@k avisa. Também entrou a frase "sobe o recall e traz trecho de outra pousada não passa".
- **A2:** a conta da linha da falha grave entrou no texto. Para ver 2% → 4% com o juiz do exemplo (pega 60%, acusa 2%; observado 3,16% → 4,32%), são precisos ~4.200 casos por versão. Com um juiz perfeito, ~1.140. Parâmetros: 95% de confiança, 80% de poder, fórmula de duas proporções, refeita por mim. Conclusão no texto: com centenas de casos, essa linha só barra piora grosseira. Tese e tabela agora dizem as duas "taxa de detecção conhecida".
- **A3:** explicados na primeira ocorrência: PR, eval (antes da tese), intervalo de confiança (com 94% em 50 casos = 87% a 100%), canário, pass@k e pass^k, McNemar, Wilson.
- **M1:** juiz do mesmo modelo. O FAQ o considera "usually fine" se a calibração mostrar as duas taxas boas; os estudos de erros parecidos entre modelos apontam o risco oposto. A leitura do autor ficou: a calibração decide.
- **M2:** tabela de margens com "casos por versão" e a coluna nomeada "Queda visível entre duas versões medidas separadamente". Para ver 1 ponto: ~9 mil por versão (~18 mil no total).
- **M3:** a regra "2 de 3" agora mostra o custo em sensibilidade: um caso que cai de 99% para 90% reprova em menos de 3% das rodadas. A premissa "todos a 99%" está marcada como pessimista, e entrou a medida de rodar cada caso cerca de 10 vezes antes de ele entrar no conjunto que bloqueia.
- **M4:** a correção da taxa do juiz agora traz a incerteza de *d*. Com 50 falhas rotuladas, ±14 pontos, e a taxa real fica entre ~8% e ~13%. Entrou a menção ao estimador de Rogan e Gladen.
- **M5:** cortes de repetição em:
  - "O que estraga o conjunto" (virou ponte para "Como falha");
  - a frase repetida sobre mudar caso para passar;
  - "Como falha" (média, juiz, custo, dado pessoal);
  - "Quando usar" (de quatro para dois parágrafos);
  - "Para aprofundar";
  - "O que já está em outro artigo", "Quem é dono", "Depois do merge", GitHub, alavancas de custo e "Como decidir".
- **M6:** "sem nada a vender" virou "nenhuma das três vende curso ou plataforma de avaliação".
- **M7:** LangSmith Developer registrado como gratuito para novos usuários até 31/12.
- **M8:** referência cruzada corrigida para "O portão no pipeline".
- **Baixas:**
  - "caso mais citado" virou "caso com números";
  - Landis e Koch como convenção sem base empírica própria;
  - LinkedIn com redação mais fiel;
  - "em um mês" virou "o caminho previsível";
  - tirado o "ainda a referência";
  - US$ 0,26 marcado como piso;
  - lote: "a maioria em menos de 1 hora, prazo garantido de 24 horas";
  - tese em negrito só na primeira frase;
  - "que conheço" virou "uma definição enxuta".
- "O modelo é uma dependência versionada" e "Degradação silenciosa e observabilidade" continuam só pelo título (sem arquivo).
