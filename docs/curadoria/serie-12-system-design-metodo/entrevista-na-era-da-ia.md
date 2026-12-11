# Entrevista na era da IA: fontes

Artigo: `src/content/blog/entrevista-na-era-da-ia.mdx` (série 12, item 10, S+). Complementa a seção 5 de `00-referencias.md`. Pesquisa em 11 de dezembro de 2026. Selos conforme `../README.md`; as páginas foram lidas por ferramenta que devolve texto resumido, então citações literais precisam ser conferidas na página antes de publicar.

## Políticas de IA em entrevistas

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Amazon proíbe | [ITPro, 14 mar. 2025](https://www.itpro.com/business/careers-and-training/amazon-bans-ai-tools-during-job-interviews), sobre documento interno visto pelo Business Insider | IA generativa proibida na entrevista salvo permissão explícita; "unfair advantage"; pode desclassificar. Orienta entrevistadores a notar quem digita enquanto ouve a pergunta, parece ler a resposta ou desvia o olhar. | **Lido** (secundária); Business Insider **Não lido** |
| Google, rodada presencial | [Entrepreneur, 18 ago. 2025](https://www.entrepreneur.com/business-news/google-mckinsey-reintroduce-in-person-interviews-due-to-ai/496041) | Pichai, no podcast de Lex Fridman (jun. 2025): ao menos uma rodada presencial, para garantir os fundamentos. McKinsey pede ao menos um encontro presencial antes da oferta (via WSJ). | **Lido** (secundária); podcast **Não lido** |
| Google, piloto com Gemini | [Entrepreneur, 8 mai. 2026](https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews) (base: Business Insider) | 2º semestre de 2026, times dos EUA, níveis iniciais e médios; rodada de compreensão de código com Gemini; avalia "AI fluency, including prompt engineering, output validation, and debugging skills". A rodada de Googleyness e liderança ganha conversa de design técnico sobre trabalho passado. Brian Ong (VP de recrutamento) confirma. | **Lido** (secundária) |
| Meta, código com IA | [interviewing.io](https://interviewing.io/blog/how-to-use-ai-in-meta-s-ai-assisted-coding-interview-with-real-prompts-and-examples); [404 Media](https://www.404media.co/meta-is-going-to-let-job-candidates-use-ai-during-coding-tests/) (2025) | Piloto, uma das duas rodadas de código do onsite vira rodada com assistente (CoderPad, vários modelos). Post interno citado pela 404 Media: mais perto do ambiente real e torna a cola com LLM menos eficaz. | interviewing.io **Lido**; 404 Media **Não lido** (via cobertura) |
| Anthropic | [Guidance on Candidates' AI Usage](https://www.anthropic.com/candidate-ai-guidance), atual. 10 jul. 2025 | Ao vivo: "This is all you–no AI assistance unless we indicate otherwise". | **Lido** |
| Datadog | [Interviewing at Datadog: AI Guidelines](https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/), atual. 13 mai. 2026 | Proíbe IA em entrevista ao vivo salvo aviso prévio; permite em take-home, mas o candidato precisa explicar ao vivo; algumas vagas têm rodada de código com IA anunciada. Não fala de design. | **Lido** |
| Canva | [Yes, You Can Use AI in Our Interviews](https://www.canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews/), Simon Newton, 11 jun. 2025 | Exige IA na rodada de código; problemas mais ambíguos, que não se resolvem com um prompt; avalia decomposição, decisão e correção do código gerado. Não fala de design. | **Lido** |
| Shopify | [Hello Interview, Shopify AI-enabled coding](https://www.hellointerview.com/blog/shopify-ai-enabled-coding) (relatos de candidatos, sem data); podcast Pragmatic Engineer com Farhan Thawar (jul. 2025) | Duas rodadas com IA, o candidato traz o próprio ambiente; o problema cresce e costuma virar pergunta de design. Thawar disse que permitem e incentivam copiloto. | Hello Interview **Lido**; podcast **Não lido** |
| Cola: Interview Coder / Cluely | [TechCrunch, 21 abr. 2025](https://techcrunch.com/2025/04/21/columbia-student-suspended-over-interview-cheating-tool-raises-5-3m-to-cheat-on-everything/) | Ferramenta para colar em entrevista de código; janela oculta que o entrevistador não vê; US$ 5,3 milhões de seed; a Amazon disse que candidatos concordam em não usar ferramentas não autorizadas. Rodada de US$ 15 milhões (a16z, jun. 2025) só por busca. | **Lido** (TechCrunch); série A **Não lido** |
| Experimento de cola | [interviewing.io](https://interviewing.io/blog/how-hard-is-it-to-cheat-with-chatgpt-in-technical-interviews) (sem data visível) | 32 entrevistas só de áudio: 73% de aprovação em LeetCode literal, 67% modificado, 25% em pergunta própria; controle 53%; nenhum entrevistador desconfiou. | **Lido** |
| Lacuna | Busca por política oficial de IA para a rodada de system design | Nenhuma fonte primária encontrada; agregadores divergem. | — |

| Meta, frase do post interno | [TechRadar, 30 jul. 2025](https://www.techradar.com/pro/meta-is-going-to-let-candidates-use-ai-in-job-interviews), sobre a 404 Media | Post: "more representative of the developer environment that our future employees will work in" e "makes LLM-based cheating less effective". | **Lido** (secundária) |
| Data do experimento de cola | [Business Today, 22 fev. 2024](https://www.businesstoday.in/technology/story/chatgpt-is-so-good-that-tech-interviewers-cant-tell-whether-candidates-use-it-to-write-coding-418583-2024-02-22) | Cobertura do experimento do interviewing.io; data a página original não mostra. | **Não lido** (só busca) |

Revisão de 11 dez. 2026: o artigo foi dividido em parte 1 (`entrevista-na-era-da-ia.mdx`, a IA na sala) e parte 2 (`entrevista-na-era-da-ia-parte-2.mdx`, o modelo dentro do desenho).

## O modelo como componente



| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Preços | [Claude API, Pricing](https://platform.claude.com/docs/en/about-claude/pricing), consultado em 11 dez. 2026 | Haiku 5.5: US$ 0,10/0,50 por milhão de tokens (prompt até 100 mil); Sonnet 5.5: US$ 2/10; Opus 5.5: US$ 4/20. Batch: 50% de desconto. Cache: escrita 1,25x, leitura 0,05x a 0,1x. Modelos 4.7+ usam tokenizador com cerca de 30% mais tokens. | **Lido** |
| Limites de taxa | [Claude API, Rate limits](https://platform.claude.com/docs/en/api/rate-limits) | RPM, tokens de entrada e de saída por minuto, por modelo e nível; balde de fichas; 429 com `retry-after`; limite de rampa após subida brusca; leitura de cache não conta no limite de entrada. | **Lido** |
| Erros | [Claude API, Errors](https://platform.claude.com/docs/en/api/errors) | 529 `overloaded_error` quando a API está sobrecarregada para todos; erro pode chegar depois do 200 no streaming. | **Lido** |
| Latência medida | [Artificial Analysis, metodologia](https://artificialanalysis.ai/methodology/performance-benchmarking) | Mede tempo até o primeiro token e velocidade de saída por fornecedor, com rede incluída. | **Abstract** (só a metodologia) |
| Queda de fornecedor | [OpenAI, write-up do incidente de 11 dez. 2024](https://status.openai.com/incidents/ctrsv3lwd797/write-up) | Serviço novo de telemetria sobrecarregou o plano de controle do Kubernetes; cerca de 4h22 de impacto; API com recuperação substancial às 17h36 e total às 19h38 (PST). | **Lido** |
| Erro com confiança | [Pinsent Masons sobre Moffatt v. Air Canada](https://www.pinsentmasons.com/en-gb/out-law/news/air-canada-chatbot-case-highlights-ai-liability-risks), fev. 2024 | Tribunal de pequenas causas da Colúmbia Britânica: a empresa responde pelo que o chatbot diz; tese de "entidade separada" rejeitada. Valor (cerca de CAD 812) só por busca. | **Lido** (secundária) |
| Injeção de prompt | [OWASP LLM01:2025](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) | Entrada que muda o comportamento do modelo, inclusive indireta; mitigação: validar saída com código, menor privilégio, aprovação humana para ação de risco. | **Lido** |
| Transferência internacional | [ANPD, International Data Transfer](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/international-affairs) | Resolução CD/ANPD nº 19/2024: adequação, cláusulas-padrão sem alteração, prazo de 12 meses; UE reconhecida como adequada pela Resolução nº 32/2026. | **Lido** |
| Retentativas | [Google SRE Book, Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) | "Always use randomized exponential backoff when scheduling retries"; limitar tentativas por requisição; orçamento de tentativas por servidor. | **Lido** |

## Análise crítica

- Nenhuma empresa publica regra de IA para a rodada de system design. Toda mudança documentada é na rodada de código; o mais próximo de design é o Google levando conversa de design sobre trabalho passado para a rodada de liderança, e os relatos de Shopify em que o problema de código vira design. **Análise própria:** o texto trata o efeito no design como leitura, não fato.
- Proibir e incorporar parecem opostos, mas as duas respostas fogem do mesmo alvo: recall que a máquina entrega. A presencial, a pergunta própria (25% contra 73% no experimento) e a conversa sobre trabalho passado medem o que a cola não alcança; a rodada com IA mede verificação da saída.
- Os sinais de detecção da Amazon (olhar desviado, digitar ao ouvir) têm falso positivo óbvio (quem pensa olhando para o lado). Conselho prático: narrar a pausa.
- Preços de modelo caem rápido (Opus 5.5 e Sonnet 5.5 mais baratos que os antecessores); toda conta do artigo leva data e ordem de grandeza, e a decisão de desenho não deve depender do preço exato.
- Fontes de mercado sobre "AI system design round" (cursos, agregadores) continuam fracas; não entram como fato.
