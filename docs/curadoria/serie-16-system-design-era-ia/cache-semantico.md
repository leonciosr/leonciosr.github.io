# Dossiê: Cache semântico: quando parecido não é igual

Série 16, item 6 (nível S+). Slug: `cache-semantico`. Pesquisa e conferência em 19/12/2026.

**Pergunta do artigo:** quando vale devolver a resposta de uma pergunta parecida em vez de gerar outra, e como escolher, provar e vigiar o ponto em que "parecido" passa a contar como "igual".

**Trade-off central:** taxa de acerto do cache contra falso positivo (a resposta certa para a pergunta errada, ou para a pessoa errada, ou para o dia errado).

**Tese:** o cache semântico não é um cache, é um classificador que responde no lugar do modelo; o limiar é uma decisão de produto sobre quantas respostas erradas por mil o negócio aceita, e não um parâmetro de infraestrutura. Duas classes de erro (escopo e tempo) nenhuma similaridade enxerga e precisam estar na chave. O que funcionou no único estudo público com números é um catálogo curado de respostas oficiais com vizinhos parecidos de propósito, ou seja, algo mais perto de classificação por intenção do que de cache automático. Por isso a ordem é: cache exato, catálogo por intenção, e só depois cache semântico livre, ligado em modo sombra e medido por faixa de limiar contra o ponto de equilíbrio entre economia e custo do erro.

**Fronteiras:**
- `o-sistema-composto.mdx` (irmão): três caches, posição no fluxo (guardrail de saída antes de gravar), regra "resposta que depende do estado da reserva ou do dia não vai para o cache", cachorro/gato, números da InfoQ em uma frase. Aqui: aprofundar mecânica, limiar, avaliação, medição, chave, invalidação e vazamento.
- `aplicacao-com-llm-em-producao.mdx` (série 13): três caches no produto de notas fiscais, exemplo CBS/IBS com e sem destaque. Só link.
- `orcamento-de-tokens.mdx` (irmão): cache de prompt (não muda a resposta) e conta de quando paga. Só link e a diferença.
- `alem-do-banco-cache-fila-busca-e-arquivos.mdx` (série multi-tenancy): chave com tenant, decorador que impõe o prefixo, geração por tenant para invalidar. Link para a técnica de geração.
- `postgres-para-quase-tudo.mdx`: pgvector. `redis-postmortems-que-ensinam.mdx`: estouro de manada quando o cache cai. Links.
- Irmão "Gateway e roteamento de modelos" ainda sem slug publicado: citar pelo título.
- Irmão "Evals como CI e portão de liberação": citar pelo título para a parte de juiz e conjunto rotulado.

## Fontes

| Fonte | Selo | O que sustenta no texto |
|---|---|---|
| [InfoQ, "Reducing False Positives in RAG Semantic Caching: a Banking Case Study"](https://www.infoq.com/articles/reducing-false-positives-retrieval-augmented-generation), Elakkiya Daivam, 14/11/2025 | Lido (via resumo da ferramenta; tabelas conferidas) | 1.000 perguntas (100 FAQs de banco, 10 domínios, 10 variações cada), cache pergunta-pergunta com FAISS numa T4. Exp. 1, cache vazio, limiar 0,7: FP de 19,3% (all-MiniLM-L6-v2, acerto de cache 60,8%) a 99% (e5-large-v2 e instructor-large, acerto 99,9%). Exp. 2, limiar por modelo: FP 13,4% a 27,2%, acerto 53% a 69,8%; "não é caminho viável". Exp. 3, cache pré-carregado com 100 respostas oficiais e 300 distratores (vizinhos de 0,6 a 0,95): FP 5,8% a 18,3%, acerto 68,4% a 84,9%. Exp. 4, mais filtro de qualidade (consultas curtas, com erro de digitação, vagas): todos menos um abaixo de 6% (instructor-large 3,8% com acerto 77,6% no limiar 0,93; e5-large-v2 9,2%); latência de consulta de 7 a 45 ms. Erros que sobram: granularidade (crédito × débito), intenção ("posso pular a parcela" × "o que acontece se eu atrasar"), qualificador perdido ("depois do pregão"). Exemplos do problema: "não quero mais esta conta PJ" indo para cancelamento de débito automático (84,9%). O artigo diz que abaixo de 2% seria margem melhor para orientação financeira crítica. FP não é definido formalmente (o texto sugere fração dos acertos de cache que vieram errados). Roteiro (reranqueador, modelos ajustados) sem resultado medido. |
| [Schroeder, Zaharia, Gonzalez e outros, "vCache: Verified Semantic Prompt Caching"](https://arxiv.org/abs/2502.03771), v5 de 21/02/2026, ICLR 2026 | Abstract | Limiar fixo não dá garantia de correção; vCache aprende um limiar por entrada do cache, online, para cumprir uma taxa de erro escolhida pelo usuário; até 12,5x mais acerto e até 26x menos erro que limiar fixo, segundo os autores. |
| [Chip Huyen, "Building A Generative AI Platform"](https://huyenchip.com/2024/07/25/genai-platform.html), 25/07/2024 | Lido | Passos (vetor, busca do vizinho, limiar); "semantic cache's value is more dubious because many of its components are prone to failure"; limiar exige muita tentativa e erro; consultas específicas do usuário e sensíveis ao tempo são más candidatas; vale avaliar eficiência, custo e risco antes. |
| [Eugene Yan, "Patterns for Building LLM-based Systems & Products"](https://eugeneyan.com/writing/llm-patterns/), 30/07/2023 | Lido (~100 mil de ~101 mil caracteres) | Exemplo Missão Impossível 2 × 3; cache por ID de item ou por entrada restrita (gênero, diretor) e pré-computação; "figuring out how to cache safely, instead of solely depending on semantic similarity". Marco de 2023, citado como tal. |
| [Microsoft Learn, política `llm-semantic-cache-lookup` do Azure API Management](https://learn.microsoft.com/en-us/azure/api-management/llm-semantic-cache-lookup-policy), atualizada em 19/08/2026 | Lido | `score-threshold` de 0 a 1 em que **valor menor exige mais semelhança**; começar em 0,05; acima de 0,2 pode trazer "cache mismatch"; `vary-by` com identificador de usuário ou grupo para controlar acesso entre usuários; aviso de que pode devolver resposta incorreta, desatualizada ou insegura; recomenda limite de taxa logo depois da consulta ao cache para o caso de o cache cair; `max-message-count` para pular conversas longas. |
| [Redis, referência da API de cache do RedisVL 0.26](https://redis.io/docs/latest/develop/ai/redisvl/0.26.0/api/cache/index.json) | Lido | `distance_threshold` em distância de cosseno do Redis, de 0 a 2, menor é mais estrito, padrão 0,1; TTL padrão nenhum; sem filtro, "the full cache will be searched". |
| Redis, página de conceitos do LangCache | Não lido (404 nas duas URLs) | A busca indicou similaridade padrão de 0,85, faixa de 0,8 a 0,9. Não entra como número no texto. |
| [LiteLLM, "Semantic caching"](https://docs.litellm.ai/docs/proxy/caching_semantic), consultado em 19/12/2026 | Lido | "Semantic caching is designed for single-shot prompts. On multi-turn or agentic traffic it will replay stale responses."; exemplo `similarity_threshold: 0.8`; por padrão, usuários atrás da mesma chave virtual dividem o balde e a resposta (inclusive chamadas de ferramenta) de um pode ser servida a outro; `semantic_cache_scope: end_user` isola. |
| [Cloudflare AI Gateway, Caching](https://developers.cloudflare.com/ai-gateway/features/caching/), consultado em 19/12/2026 | Lido | Só requisição idêntica ("exact match of the entire request"); semântico "no futuro"; chave padrão é hash de fornecedor, endpoint, modelo, cabeçalho de autenticação e corpo; TTL por requisição de 60 s a um mês. |
| [GPTCache (zilliztech)](https://github.com/zilliztech/GPTCache) | Abstract (README pela busca; metadados do repositório pela API do GitHub) | Biblioteca de cache semântico; avaliador de similaridade plugável; README cita falso positivo, falso negativo e latência como dimensões. Última versão publicada: 0.1.44, de 01/08/2024. |
| [Gu, Li, Kuditipudi, Liang e Hashimoto, "Auditing Prompt Caching in Language Model APIs"](https://arxiv.org/abs/2502.07776), ICML 2025 | Abstract (resumo da busca) | Cache de prompt detectado em 8 de 17 fornecedores; 7 deles com compartilhamento global entre usuários, detectável por tempo; text-embedding-3-small corrigido após divulgação. É cache de prompt, não semântico: sustenta só o canal de tempo. |
| [Song, Pang, Wang e outros, "The Early Bird Catches the Leak"](https://arxiv.org/abs/2409.20002), v5 de 21/10/2025, aceito na IEEE TIFS | Abstract | Canais de tempo em cache KV e cache semântico permitem inferir prompts de outros usuários; teste caixa-preta em serviços online. Números do corpo do paper não lidos: não entram. |
| [Hongliu Cao, "Semantic Adapter for Universal Text Embeddings: Diagnosing and Mitigating Negation Blindness"](https://arxiv.org/abs/2504.00584v2), ECAI 2025 | Abstract | Modelos de vetor universais tratam com frequência pares negados como semanticamente parecidos. |
| [OpenAI, modelo text-embedding-3-small](https://developers.openai.com/api/docs/models/text-embedding-3-small), consultado em 19/12/2026 | Abstract (resumo da busca da página do modelo) | US$ 0,02 por milhão de tokens de entrada. Ordem de grandeza do custo de vetorizar perguntas. |
| [Anthropic, Pricing](https://platform.claude.com/docs/en/about-claude/pricing), consultado em 19/12/2026 (via irmãos) | Lido (no dossiê de `orcamento-de-tokens`) | Custo por pergunta das pousadas: US$ 0,0042 no Sonnet 5.5 com cache de prompt, US$ 0,00022 no Haiku 5.5. Mantido igual aos irmãos. |
| [Pinecone, Pricing](https://www.pinecone.io/pricing/), consultado em 19/12/2026 | Lido | Starter grátis; Builder US$ 20/mês; Standard mínimo de US$ 50/mês; Enterprise mínimo de US$ 500/mês. Régua de preço de banco vetorial dedicado. |
| [pgvector](https://github.com/pgvector/pgvector), versão 1.0.0 | Lido | HNSW e IVFFlat; operador `<=>` de distância de cosseno; índice aproximado com `WHERE` pode devolver menos linhas; varredura iterativa ligada por padrão na 1.0. |

## Caso público pelas seis perguntas (InfoQ, banco)

1. **Limite que quebrou:** com limiar 0,7 e cache que se enchia sozinho, de 19,3% a 99% das respostas servidas pelo cache estavam erradas.
2. **Alternativa descartada:** só ajustar o limiar por modelo (FP 13,4% a 27,2%, acerto caindo para 53% a 69,8%).
3. **Preço aceito:** curar 100 respostas oficiais, fabricar 300 vizinhos parecidos e filtrar perguntas ruins; o cache deixou de ser automático. Mais 7 a 45 ms por consulta.
4. **Como provaram:** conjunto offline de 1.000 perguntas com 10 variações por FAQ; o artigo não traz números de produção.
5. **Anos depois:** caso de 2025; o roteiro (reranqueador, modelos ajustados) não tem resultado publicado.
6. **Time enxuto:** catálogo de respostas oficiais e cache exato antes de qualquer cache livre.

## Análise crítica

1. **Um estudo, um domínio, autoral.** O caso InfoQ é o único com números públicos e tabela por modelo; perguntas e distratores foram feitos pelos autores, e o FP não tem definição formal. Serve como ordem de grandeza e como relato de método, não como benchmark.
2. **O melhor resultado mudou a natureza do cache.** Pré-carregar respostas oficiais e vizinhos parecidos transforma o cache num catálogo curado consultado por similaridade. Isso apoia a tese (classificação por intenção antes de cache livre), mas é leitura minha do resultado, não conclusão do autor.
3. **Unidades incompatíveis.** O mesmo "limiar" é similaridade num produto (0,7; 0,8; 0,85) e distância em outro (0,05 no Azure, menor é mais estrito; 0,1 numa escala de 0 a 2 no RedisVL). Copiar um número entre ferramentas é erro de desenho, e nenhum número vale sem o modelo de vetor junto.
4. **Benefício declarado é de quem vende.** Redis, gateways e bibliotecas publicam taxas de acerto e economias; nenhum publica falso positivo medido em produção. As próprias documentações (Azure, LiteLLM) trazem os avisos mais duros.
5. **Vazamento por tempo:** os papers medem cache de prompt e cache KV; o semântico aparece como alvo no Early Bird, sem número lido. O texto afirma só o mecanismo.

## Perguntas ao autor

1. O exemplo das pousadas continua como fio da série (recomendo sim, para não abrir um cenário novo a cada artigo)?
2. O ponto de equilíbrio usa um custo hipotético de US$ 5 por resposta errada (um atendimento humano). Prefere outro número, ou uma faixa?
3. A proposta de simulador (slider de limiar com pares rotulados) entra na fila de interações da série?
4. Vale um artigo curto separado sobre envenenamento de cache e canal de tempo, ou isso fica para "Segurança por arquitetura"? Recomendo a segunda opção.

## Rodada 1 de revisão (2026-12-19), aplicada

Revisão crítica com nota 9 nominal (Fidelidade 1). Mudanças no artigo:

- **Diagrama (A1):** o par "com multa × sem multa" foi para 0,96 (`cx=585`), com seta e `aria-label` ajustados; passo 3 agora diz que tirar o último erro exige passar de 0,96 e deixa 2 dos 11 pares iguais; tracejados alinhados aos ticks (190 e 490) e ponto cheio de 0,9 movido para 0,907. Contagens 11/11, 7/10, 6/11 e 1/10 inalteradas.
- **Rodada 4 da InfoQ (A2):** o filtro de qualidade age antes de as perguntas entrarem no cache (exemplos de uma palavra, como "cancel?" e "loan?"); o artigo não diz para onde elas vão. Corrigida a afirmação de que "foram direto ao modelo".
- **Mundo fechado (A3):** toda pergunta de teste do estudo tinha a resposta certa no cache; a pergunta fora do catálogo não foi medida. O texto agora diz isso, pede saída "nenhuma" medida à parte e atenua a tese do catálogo ("aponta na mesma direção, com a ressalva").
- **Médias e baixas:** referência interna corrigida; Gu et al. com "ao menos cinco fornecedores mudaram algo" e a correção da API de vetores da OpenAI; "menos flexível, mais confiável" deixou de ser atribuído a Eugene Yan; tabela de faixas com o equilíbrio de 99,916% (nenhuma faixa passa a US$ 5 por erro; a US$ 0,05, 91,6% e passam as duas primeiras); regra dos três (*rule of three*) só para amostra aleatória; latência de 7 a 45 ms com ressalva de GPU local e rede; exemplos da InfoQ traduzidos sem aspas de literal (mais o 88,7% do cartão); Chip Huyen com os três componentes certos; Azure como "pontuação, menor exige mais semelhança"; LiteLLM como "similaridade"; frequências sem fonte trocadas; glosas para guardrail de saída, precisão, chave virtual, juiz automático e RAG.
- **Links:** `/blog/gateway-e-roteamento-de-modelos/` e `/blog/contexto-e-um-pipeline-de-dados/` passaram a link; link para `redis-postmortems-que-ensinam` mantido no limite de taxa.
- **Cortes:** fieira de links de "O que já está em outro artigo", "Como falha em produção" reduzida a como cada falha aparece mais duas falhas próprias, repetições de 3,8% × 2% e 99,9% × 99%, tese em negrito encurtada, e enxugamento geral. Arquivo de 7.934 para 7.341 palavras (`wc -w`, com SVG e frontmatter).

Correção ao registro da InfoQ acima: o filtro da rodada 4 é aplicado antes de a pergunta entrar no cache, e o estudo é de mundo fechado (toda pergunta tem a resposta no cache pré-carregado).
