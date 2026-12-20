# Dossiê: O modelo é uma dependência versionada (série 16, item 9)

Slug: `o-modelo-e-uma-dependencia-versionada`. Nível S+. Pesquisa feita em 19/12/2026; links, datas e preços conferidos nessa data.

**Tese:** fixe sempre a versão, mas trate a fixação como um empréstimo com vencimento. O modelo é uma dependência que você não consegue guardar uma cópia, que não publica changelog de comportamento e cuja versão antiga some com data marcada. A unidade que se versiona não é o modelo, é o artefato inteiro (modelo, plataforma, versão da API, parâmetros, instruções, esquema de ferramentas, modelo de vetores, juiz da avaliação), fixado junto e avaliado junto. A migração é um projeto recorrente, com calendário, não um incidente. E o botão de voltar tem prazo de validade: depois da aposentadoria, voltar significa ir para a frente, para um segundo candidato já avaliado.

Selos: **Lido** = página aberta e processada pela ferramenta de leitura (resumo com citações; números conferidos na página); **Abstract** = só resumo, trecho ou resultado de busca; **Não lido** = não aberto.

## Fontes

| Fonte | Selo | O que sustenta no texto |
|---|---|---|
| [Anthropic, "Model deprecations"](https://platform.claude.com/docs/en/about-claude/model-deprecations), consultado 19/12/2026 | Lido | Estados Active, Legacy, Deprecated, Retired; pelo menos 60 dias de aviso para modelos públicos; 404 `not_found_error` depois; e-mail só para quem tem uso ativo na API; datas valem para plataformas operadas pela Anthropic, Bedrock e Google gerenciado têm calendário próprio. Tabela: Opus 4.5 avisado 23/11/2026, aposenta 22/01/2027 (inclui o alias `claude-opus-4-5`); Sonnet 4.5 avisado 30/09, aposentado 30/11/2026, ainda disponível como deprecated no Bedrock `bedrock-runtime`; Haiku 4.5 ativo, "não antes de 15/10/2026"; Sonnet 5.5 não antes de 28/09/2027. `temperature`, `top_p`, `top_k` removidos na versão de API `2026-10-21`. Compromisso de preservar pesos. |
| [Anthropic, "Model IDs and versioning"](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions) | Lido | Cada ID é versão fixada; a partir da geração 4.6 o ID sem data é o próprio snapshot ("not an alias"); antes disso, alias aponta para o snapshot datado mais recente; pesos fixos, mas a infraestrutura em volta (roteador, classificadores de segurança, amostragem) muda e pode produzir "minor differences in observable behavior". |
| [Anthropic, "Models overview"](https://platform.claude.com/docs/en/models/overview) e [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) | Lido | Preços: Opus 4.5 US$ 5/25, Opus 5.5 US$ 4/20, Sonnet 5.5 US$ 2/10, Sonnet 4.6 US$ 3/15, Haiku 4.5 US$ 1/5, Haiku 5.5 US$ 0,10/0,50. Tokenizador dos modelos 4.7 em diante: cerca de 30% mais tokens (a página de preços); de 1x a 1,35x (guia de migração). Tool use: 286 tokens de prompt de sistema no Opus 5.5 contra 496 no Opus 4.5. |
| [Anthropic, guia de migração do Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) | Lido | Raciocínio adaptativo sempre ligado (cobrado como saída), `effort` padrão `medium`, `max_tokens` cobre raciocínio e texto; prefill rejeitado (400); `tool_choice` `any`/`tool` rejeitado (400); `stop_reason: "refusal"` com categorias mais amplas; refazer custo e latência com a nova tokenização. |
| [Anthropic, "API versions"](https://platform.claude.com/docs/en/api/versioning) | Lido | Cabeçalho `anthropic-version`; o SDK põe por você; `2026-10-21` remove parâmetros de amostragem e muda campos da API de administração. |
| [Anthropic, "Commitments on model deprecation and preservation"](https://www.anthropic.com/research/deprecation-commitments), 04/11/2025 | Lido | Preservar pesos de todo modelo público pelo menos enquanto a empresa existir; não promete reabrir acesso. Mostra que o fornecedor guarda os pesos, você não. |
| [OpenAI, "Deprecations"](https://developers.openai.com/api/docs/deprecations), consultado 19/12/2026 | Lido | Estados Active, Deprecated, Shutdown; GA: pelo menos 6 meses; variantes especializadas (chat, codex, deep research): 3 meses; preview: pode ser 2 semanas; exceção por segurança ou conformidade. `gpt-5` avisado 11/06, desligado 11/12/2026; família `gpt-4o`, `gpt-4o-mini`, `gpt-4.1` avisada 14/10/2026, desliga 14/01/2027 (cerca de 3 meses, sem explicação na página); `chatgpt-4o-latest` desligado 17/02/2026. |
| [OpenAI, página do `chatgpt-4o-latest`](https://developers.openai.com/api/docs/models/chatgpt-4o-latest) e página do [GPT-4.1](https://developers.openai.com/api/docs/models/gpt-4.1) | Lido / Abstract | O `chatgpt-4o-latest` era "a model alias for the GPT-4o snapshot used in ChatGPT", hoje removido. Snapshots "let you lock in a specific version" (trecho via busca). |
| [OpenAI, "Sycophancy in GPT-4o"](https://openai.com/index/sycophancy-in-gpt-4o/), 29/04/2025, e ["Expanding on what we missed with sycophancy"](https://openai.com/index/expanding-on-sycophancy/), 02/05/2025 | Lido | Atualização de 25/04/2025 no ChatGPT, recuo a partir de 28/04; avaliações offline e teste A/B pareciam bons; testadores especialistas acharam o comportamento estranho; decisão de lançar foi "the wrong call"; mudanças: comportamento como critério de bloqueio, fase alfa opcional. Os textos falam do ChatGPT, não da API. |
| [The Register, 11/08/2025](https://www.theregister.com/2025/08/11/openai_tweaks_gpt5_after_user/) | Lido | Lançamento do GPT-5 (07/08/2025) tirou a escolha de modelos do ChatGPT; Altman: "suddenly deprecating old models that users depended on in their workflows was a mistake"; GPT-4o voltou como modelo legado. |
| [Google, "Models" (Gemini API)](https://aistudio.google.com/docs/models) | Lido | Padrões estável, preview, latest, experimental; preview com pelo menos 2 semanas de aviso; `-latest` "hot-swapped with every new release", com e-mail 2 semanas antes. |
| [Google, "Deprecations" (Gemini API)](https://aistudio.google.com/docs/deprecations) | Lido | Datas são "earliest possible"; `gemini-2.5-pro` e `gemini-2.5-flash` desligados em 01/12/2026 com roteamento automático para o substituto; `text-embedding-004` desligado 14/01/2026. |
| [Google Cloud, Vertex AI "Model versions and lifecycle"](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/model-versions) | Lido | Estáveis disponíveis pelo menos 12 meses; data de aposentadoria não é antecipada; modelos de curto prazo com pelo menos 45 dias; Gemini 2.5 aposentado no Vertex em 20/10/2026. |
| [Fórum Google AI, thread de 08/05/2025](https://discuss.ai.google.dev/t/urgent-feedback-call-for-correction-a-serious-breach-of-developer-trust-and-stability-update-google-formally-responds-8-days-later/82399) e [The Register, 08/05/2025](https://www.theregister.com/2025/05/08/google_gemini_update_prevents_disabling/) | Lido (primeira página do fórum; resposta formal do Google não lida) | O ID datado `gemini-2.5-pro-preview-03-25` passou a servir o `05-06` sem anúncio; resposta da API mostrava `model_version` do 05-06; apps que dependiam de filtros de segurança relaxados passaram a recusar. O Google não explicou ao The Register. Relato de usuários + imprensa. |
| [AWS, Bedrock "Model lifecycle"](https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html) | Lido | Para modelos lançados a partir de 07/09/2026: Active, Legacy, EOL; período Legacy de 6 meses (maioria) ou 45 dias; datas do Bedrock valem, não as do fornecedor; em Legacy, cliente novo não adota e cliente existente pode perder acesso após 15 dias sem uso; sem migração automática; requisição falha depois do EOL. |
| [Microsoft, "Foundry Models lifecycle and support policy"](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements), atualizado 16/12/2026 | Lido | Preview com 15 dias; GA com mínimo de 6 ou 12 meses e pelo menos 60 dias de aviso; extensão de até 6 meses como deprecated; aposentado devolve `410 Gone`; atualização automática nas implantações Standard, controlada por `versionUpgradeOption` (`NoAutoUpgrade`); exemplo: `gpt-4o` 2024-05-13 aposenta 14/01/2027 e é atualizado automaticamente para `gpt-5.1`. |
| [Microsoft Azure Architecture Center, "Design to Support Foundation Model Life Cycles"](https://learn.microsoft.com/azure/architecture/ai-ml/guide/manage-foundation-models-lifecycle), Ritesh Modi, atualizado 13/11/2026 | Lido | "Foundation models are versioned dependencies"; o que muda numa troca (modelo, configuração, prompt, orquestração, dados de contexto, hardware); "pinned together"; desligar atualização automática; observabilidade que correlacione comportamento e versões. Fonte de fornecedor, genérica. |
| [Nubank, "Building AI agents for 131 million customers"](https://building.nu.com/building-ai-agents-for-127-million-customers/), Aman Gupta e Daniel Braithwaite, 23/03/2026 | Lido | Modelos mais novos podem quebrar agentes existentes porque "assume a lot less"; sistema que quebra quando o fornecedor muda os pesos; otimização de prompt por versão de modelo a partir de 50 a 100 traços rotulados. |
| [vLLM, "Chasing 100% Accuracy… Kimi K2's Tool-Calling"](https://vllm.ai/blog/2025-10-28-kimi-k2-accuracy), 28/10/2025 | Lido | Mesmos pesos, servidor diferente: menos de 20% de chamadas de ferramenta bem-sucedidas no vLLM contra a API oficial; causas no template de chat, no tokenizador e no formato do ID das chamadas. Números internos do post divergem levemente entre tabela e texto. |
| [OpenAI, "Introducing gpt-oss"](https://openai.com/index/introducing-gpt-oss/), 05/08/2025 | Lido | Apache 2.0; `gpt-oss-120b` roda numa GPU de 80 GB. |
| [Lambda, preços](https://lambda.com/pricing), consultado 19/12/2026 | Lido | H100 sob demanda de US$ 3,79 (PCIe, 1x) a US$ 4,89 por GPU-hora; US$ 4,59 no nó de 8. Ordem de grandeza para hospedar pesos abertos. |
| [Chen, Zaharia e Zou, "How is ChatGPT's behavior changing over time?"](https://arxiv.org/abs/2307.09009), 2023 | Abstract | Marco histórico: GPT-4 de março para junho de 2023, 84% para 51% em identificar primos; mais erros de formatação de código. |
| [Anthropic, postmortem de setembro de 2025](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues) | Lido (no mapa; não reaberto) | Só link: já contado em `aplicacao-com-llm-em-producao`. |
| Busca por relatos de migração de modelo com sombra e canário (blogs de prática, 2026) | Abstract | Só blogs pessoais e um preprint; nenhum caso de engenharia de empresa nomeada. Não usados como evidência. |

## Análise crítica

1. **As políticas são documentos vivos e mudam.** Bedrock trocou de regra para modelos lançados a partir de 07/09/2026; a OpenAI deu cerca de 3 meses à família `gpt-4o` com uma política de 6. O artigo cita cada política com a data da consulta e ensina a conferir, não a decorar.
2. **"Não antes de" é piso, não data.** O Haiku 4.5 passou do piso (15/10/2026) e segue ativo. O dado útil é o aviso mínimo, não o piso.
3. **Incidentes de comportamento são quase sempre de produto de consumo** (ChatGPT, AI Studio). O da Gemini é o único com ID de API datado mudando; vem de fórum e imprensa, sem confirmação do Google na página lida. Entra com essa ressalva.
4. **Não há caso público de engenharia sobre migração de modelo com sombra e canário com números.** O artigo ensina o método a partir do clássico (tráfego espelhado, canário, rollback) e do guia da Microsoft, e diz que é método, não caso medido.
5. **Os cálculos de custo da migração são hipotéticos** (volumes das pousadas), com preços de lista de 19/12/2026 e o fator de tokenizador do próprio fornecedor (cerca de 30%, até 35%). O raciocínio adicional do Opus 5.5 é suposição explícita.

## Perguntas ao autor

1. O artigo usa a extração de cláusulas dos contratos das pousadas, no `claude-opus-4-5-20251101` (aposentadoria real em 22/01/2027), como caso hipotético. Ok usar um ID e uma data reais de fornecedor num cenário inventado? **Recomendo manter**: a data real dá o prazo verdadeiro (60 dias com Natal e Ano-Novo no meio).
2. O texto inclui um bloco curto de configuração (o arquivo do artefato). A série 16 é Onda 1 e permite código curto; prefere tabela?
3. Você já viveu uma troca de versão de dependência que mudou comportamento sem quebrar teste (fora de IA)? Um parágrafo seu ancoraria a comparação com a biblioteca. Hoje o texto não usa experiência sua.
4. Simulador proposto (no relatório): linha do tempo arrastável com aviso, janela de migração e aposentadoria. Entra na fila?

## Rodada 1 de revisão (2026-12-19), aplicada

Nota 8/10 (Fidelidade 1, Voz 1). Correções aplicadas no artigo:

- 19/12/2026 é sábado: o dia da semana saiu da abertura.
- Tabela de apelidos: o apelido também é desligado (`claude-opus-4-5` vai junto com o Opus 4.5; `chatgpt-4o-latest` desligado em 17/02/2026).
- Chen, Zaharia e Zou (2023) compararam versões diferentes sob o mesmo nome: o caso foi para uma falha própria (o nome não garante o comportamento), com a ressalva de que parte da queda pode vir da tarefa. "Fixar não protege disso" fica apoiado só no postmortem da Anthropic (setembro de 2025), agora com link para a fonte primária.
- "Espera reabrir um dia" atribuído à página de aposentadorias; o post de 04/11/2025 fala em capacidade de reabrir e em explorar manter alguns modelos.
- Passo 5 do diagrama: as festas caem dentro do canário; risco dito.
- Esforço declarado em todas as contas: v8a com `effort: low`, v8b (Sonnet 5.5, padrão `high`) com `effort: medium` no SVG e na conta de US$ 14; ressalva de que a linha do Sonnet fica subestimada sem esforço fixado.
- Vertex: a célula diz que a página não descreve o comportamento após a aposentadoria; o redirecionamento é da API do Gemini, não "do Google".
- Pedido contra servido: "costumam trazer, confira"; só o caso de maio de 2025 mostra o campo denunciando a troca.
- Kimi K2: números exatos (218 de mais de 1.200; 1.286 na oficial) com a ressalva de divergência entre texto e tabela do post.
- Nubank: o aviso da fonte é sobre prompts longos escritos à mão; a consequência de desenho virou leitura do autor.
- Bedrock: exceção do GPT-6.1 Sol, que segue o ciclo da OpenAI; a frase sobre modelos abertos virou "confira a ficha".
- Vida do Opus 4.5: quase 15 meses; migrações por ano como conta (de duas a quatro), não medição; prompt de ferramenta forçada 588 tokens no Opus 4.5.
- Jargão explicado na primeira ocorrência: snapshot, canário, pesos, pesos abertos, azul e verde, postmortem, tokenizador, SDK.
- Baixas: "divergem em 6 dos 50", "uma regra que vale destacar", conta de O custo de cada nove reescrita (menor prazo, não multiplicação), rótulo do SVG aproximado da seta, link para `degradacao-silenciosa-e-observabilidade`.

Não verificado (continua): PDF de Chen et al.; se as respostas da API do Gemini e do Azure informam o modelo substituto no campo de modelo; comportamento do Vertex e da OpenAI após o desligamento.

## Rodada 2 de revisão (2026-12-19), aplicada

Nota 9/10 (Fidelidade 1). Correções aplicadas no artigo:

- O lembrete começa 60 dias antes do piso: o aviso mínimo de 60 dias pode chegar antes do piso, com a aposentadoria no próprio piso. Saiu "qualquer segunda-feira". "Do tamanho do seu problema" foi alinhado.
- O fecho fala agora do próximo piso (Opus 5.5, 22/09/2027, nove meses depois da virada), não de "14 a 15 meses". A conta de duas a quatro migrações por ano ganhou a ressalva de que é otimista, porque o substituto é adotado meses depois do lançamento.
- Novo critério: escolher o destino também pelo piso dele. Pisos reconferidos na página de aposentadorias: Opus 4.6 em 05/02/2027, Sonnet 4.6 em 17/02/2027, Opus 5.5 em 22/09/2027, Sonnet 5.5 em 28/09/2027.
- O plano para 34 dias está explícito: o que encurta (a sombra e a espera no canário; o v8b em paralelo) e o que não se pula (a avaliação pareada, o critério escrito e o v8b pronto). A legenda do diagrama diz que o plano é de quem começou no aviso.
- "Todos estavam documentados" virou "os erros e o custo estavam documentados; o comportamento só a avaliação mostra". "Nenhuma outra dependência" virou a combinação de propriedades: as que o modelo divide com qualquer API de terceiros e as que são só dele.
- Baixas aplicadas:
  - Cortei "rampa de limite", que não achei documentada.
  - "No curto prazo" no lugar de "na primeira semana".
  - Saíram "já custou caro a alguém" e "costuma dar errado".
  - "Quase um terço" na abertura.
  - O US$ 0,18 por contrato é declarado como teto.
  - O YAML `version: 8` é o v8a.
  - "Duas a quatro migrações" com a conta da GPU (uns US$ 66 mil por ano).
  - A regra dos 15 dias do Bedrock vale para a política dos modelos lançados desde 07/09/2026.
  - Expliquei raciocínio adaptativo, Bedrock, Vertex e Foundry na primeira ocorrência.
  - O postmortem virou "ninguém trocou o modelo".
  - Recusa com as categorias do Opus 5.5.
  - "Saída estruturada ou ferramenta estrita".
  - Uma frase sobre fine-tuning, que fica fora do escopo, com as datas separadas no Foundry.
