# Dossiê: O sistema composto: mapa de uma aplicação com IA

Série 16, item 2 (nível S). Slug: `o-sistema-composto`. Pesquisa e conferência em 19/12/2026.

**Pergunta do artigo:** quais peças ficam em volta do modelo numa aplicação com IA, o que cada uma faz, por que existe e o que custa, e o que entra no primeiro dia.

**Trade-off central:** um modelo grande com um prompt (menos saltos, menos pontos de falha, melhora sozinho quando o modelo melhora) contra várias peças pequenas (mais controle, cada decisão testável, mais latência somada e mais pontos de falha).

**Tese:** um componente em volta do modelo só se justifica quando tira do modelo uma decisão que ele não deveria tomar sozinho: a que tem resposta certa conhecida pelo código, a que não pode depender da boa vontade do modelo (permissão, ação que escreve), a que se repete em volume e custa dinheiro, e a que você precisa explicar depois. Componente é função, não caixa: no dia 1 quase todos são uma função no mesmo processo, e cada um vira serviço quando um número pede.

**Fronteiras:** o caso `aplicacao-com-llm-em-producao.mdx` (série 13) já conta o desenho completo de um assistente com conta de tokens, gateway, retentativa e disjuntor, três caches e degraus de fallback. Este artigo não reconta: ensina o mapa e o critério de entrada de cada peça, e linka o caso. Cada peça tem irmão próprio na série 16 (gateway e roteamento, cache semântico, contexto/RAG, evals, observabilidade, segurança, confiabilidade composta, orçamento de tokens, modelo versionado), citados pelo título, sem link.

## Fontes

| Fonte | Selo | O que sustenta no texto |
|---|---|---|
| [BAIR, "The Shift from Models to Compound AI Systems"](https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/), Zaharia, Khattab e outros, 18/02/2024 | Lido | Definição ("multiple interacting components"); motivos (desenho do sistema, sistemas dinâmicos, controle e confiança, metas de desempenho variadas); levantamento da Databricks (60% usam alguma forma de RAG, 30% cadeias de várias etapas); desafios (espaço de desenho, otimização conjunta, operação). Marco histórico de 2024. |
| [Chip Huyen, "Building A Generative AI Platform"](https://huyenchip.com/2024/07/25/genai-platform.html), 25/07/2024 | Lido | Ordem de adoção dos componentes (contexto, guardrails, roteador e gateway, cache, lógica complexa e ações de escrita); observabilidade integrada desde o começo; "A component can be skipped if your system works well without it"; guardrail: risco costuma custar mais que latência, retentativa dobra chamadas, streaming dificulta avaliar resposta parcial; cache semântico com valor "more dubious". |
| [InfoQ, "AI, ML and Data Engineering Trends Report 2026"](https://www.infoq.com/articles/ai-ml-data-engineering-trends-2026/), Penchikala, Huyen e outros, 30/10/2026 | Lido | AI Gateways em inovadores; Inference Optimization and Model Routing e Agent Observability em primeiros adeptos; Context Engineering em maioria inicial; guardrails citados junto de evals e harness. Curva é opinião editorial (ver 00-referencias). |
| [Thoughtworks Radar, "Blanket frontier model usage"](https://www.thoughtworks.com/radar/techniques/blanket-frontier-model-usage), 04/11/2026 | Lido | Caution: mandar tudo ao modelo mais capaz; tarefa rotineira vai bem em modelo menor; trocar em fronteiras naturais por causa do cache de cada modelo; modelo maior às vezes gasta menos tokens, medir antes. |
| [Anthropic, "Building effective agents"](https://www.anthropic.com/engineering/building-effective-agents), 19/12/2024 | Lido | "finding the simplest solution possible, and only increasing complexity when needed"; sistemas agênticos trocam latência e custo por desempenho; roteamento classifica a entrada; guardrail como instância paralela que filtra. Página avisa que parte da orientação de ferramentas mudou. |
| [Anthropic, "Effective context engineering for AI agents"](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), 29/09/2025 | Lido | Contexto como "finite resource with diminishing marginal returns"; *context rot*: recall cai com o número de tokens. |
| [Uber, "GenAI Gateway"](https://www.uber.com/blog/genai-gateway/), 11/07/2024 | Lido | Gateway em Go, interface da OpenAI, redator de PII (com custo de latência e qualidade, sem número), ~30 times, 16 milhões de consultas/mês, pico de 25 QPS. Caso de 2024. |
| [LinkedIn, "Musings on building a Generative AI product"](https://www.linkedin.com/blog/engineering/generative-ai/musings-on-building-a-generative-ai-product), 25/04/2024 | Lido | Roteamento "Pick the right agent"; 80% da experiência no primeiro mês e mais quatro meses tentando passar de 95%; ~10% de saída fora do esquema, parser defensivo a ~0,01%. |
| [Nubank, "Building AI agents for 131 million customers"](https://building.nu.com/building-ai-agents-for-127-million-customers/), 23/03/2026 | Lido | "If it's deterministic, don't make the LLM do the work"; ferramenta composta substituiu cadeia de três ferramentas que o modelo errava. Agente = prompt, ferramentas, dados. |
| [Shopify, "Building production-ready agentic systems"](https://shopify.engineering/building-production-ready-agentic-systems), Andrew McNamara, 26/08/2025 | Lido | Faixas de 0-20, 20-50 e 50+ ferramentas; "Death by a Thousand Instructions"; instruções sob demanda junto do dado da ferramenta. Sustenta o modo de falha do prompt único que cresce. |
| [Simon Willison, "The lethal trifecta"](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), 16/06/2025 | Lido | Desconfiança de produtos de guardrail; 95% de bloqueio é nota de reprovação em segurança web. |
| [InfoQ, "Reducing False Positives in RAG Semantic Caching"](https://www.infoq.com/articles/reducing-false-positives-retrieval-augmented-generation), Elakkiya Daivam, 14/11/2025 | Lido | Limiar 0,7, sete modelos de embedding: melhor com 19,3% de falso positivo, piores com 99%; depois do ajuste, todos menos um abaixo de 6%. Um estudo, um domínio. |
| [Anthropic, Pricing](https://platform.claude.com/docs/en/about-claude/pricing), consultado em 19/12/2026 | Lido | Sonnet 5.5: US$ 2 / US$ 10 por milhão (leitura de cache US$ 0,10); Haiku 5.5: US$ 0,10 / US$ 0,50 até 100 mil tokens de prompt. |
| [AWS, Amazon Bedrock pricing, aba Guardrails](https://aws.amazon.com/bedrock/pricing/), consultado em 19/12/2026 | Lido | Filtro de conteúdo e tópicos negados: US$ 0,15 por mil unidades de texto; filtro de dado sensível e checagem de fundamentação: US$ 0,10; unidade = até 1.000 caracteres. |
| [Cloudflare, AI Gateway pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/), consultado em 19/12/2026 | Lido | Núcleo gratuito em todos os planos (analytics, cache, rate limiting); guardrails cobrados como inferência; logs pelo Workers Logs para gateways novos. Fonte de fornecedor. |
| [Langfuse, Pricing](https://langfuse.com/pricing), consultado em 19/12/2026 | Lido | Hobby grátis com 50 mil unidades/mês; Core US$ 29 com 100 mil; excedente US$ 8 por 100 mil (até 1 milhão), US$ 7 (até 10 milhões), US$ 6,50 (até 50 milhões); unidade = cada trace, observação, score. Self-host gratuito. Fonte de fornecedor. |
| [OpenTelemetry, semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai) | Abstract | Convenções de IA generativa num repositório próprio, esquema com sufixo "dev"; páginas antigas em opentelemetry.io marcadas como movidas. Status "Development" confirmado só por fontes secundárias (busca). |

## Análise crítica

1. **"Sistema composto" é de 2024 e de quem vende plataforma.** O texto da BAIR vem de autores ligados à Databricks e ao DSPy, e o número de 60% com RAG é levantamento da própria Databricks entre clientes dela. Serve como marco do termo, não como medida do mercado.
2. **O mapa de Chip Huyen (2024) envelheceu bem na ordem, menos nos nomes.** A InfoQ de 2026 ainda põe AI gateways em inovadores, dois anos depois de a Uber descrever o dela. Leitura: o padrão existia, o nome e o produto chegaram depois.
3. **Contra a tese, a favor do monólito:** o Radar lembra que o modelo maior às vezes gasta menos tokens, e a Anthropic recomenda o mais simples possível. O artigo precisa dar razão ao "um modelo, um prompt" onde ela existe (protótipo, volume baixo, erro barato, nenhuma ação que escreve).
4. **Preços de fornecedor de guardrail e observabilidade** mostram uma coisa que o texto deve dizer: com modelo barato e volume alto, as peças em volta custam tanto quanto o modelo. É conta minha sobre lista de preços de 19/12/2026, não medição.
5. **Latência de cada componente:** nenhuma fonte lida dá número confiável de latência de gateway, guardrail ou roteador. O artigo fica na ordem de grandeza de "uma chamada a mais" e usa o exemplo do LinkedIn (passo oculto de 200 tokens) que o caso já cita.

## Perguntas ao autor

1. O exemplo hipotético é um assistente de uma plataforma de reservas de pousadas (políticas, status, cancelamento). Prefere um domínio que você conheça melhor?
2. O artigo distingue "porta de entrada" (API gateway clássico) de "porta de saída para modelos" (gateway de modelos). Concorda em manter essa distinção na série inteira?
3. A conta de escala usa uma divisão hipotética de tráfego (30% resolvido por código, 60% modelo pequeno, 10% modelo intermediário). Quer que o irmão de gateway e roteamento retome esse número ou use outro?
4. Simulador proposto (abaixo): vale o esforço para um artigo de nível S?

## Rodada 1 de revisão (2026-12-19), aplicada

Nota do revisor: 9/10 (Fidelidade 1). Mudanças:

- Diagrama: texto e legenda corrigidos para as três saídas reais (recusa, acerto de cache, consulta direta); as outras setas são busca de dado e troca de fornecedor.
- "Melhora sozinho" (duas vezes) trocado por "troca de versão sem redesenho, depois da avaliação", coerente com a versão fixada e com o irmão de versionamento.
- BAIR: o levantamento é de "colegas da Databricks (empresa de vários dos autores)", sem afirmar amostra de clientes.
- Frequências sem fonte viraram indício, número do caso (52%), leitura marcada (terceiro "na minha leitura") ou atribuição (Chip Huyen relata a partir de conversas com times).
- Tese, caso 4: a observabilidade não tira a decisão do modelo, ela a torna auditável ("precisa deixar rastro").
- Cache de resposta: resposta que depende do estado da reserva ou do dia não vai para o cache, ou entra com validade curta e versão da reserva na chave.
- Dia 1: custo além dos tokens é zero com tabela e código, uns US$ 47 com filtro gerenciado e ferramenta de traço, mais que a fatura do Haiku (padrão da escala já no dia 1).
- Glosas: prompt, tokens, guardrails, trifeta letal, agulha no palheiro, cauda de latência; "SaaS" virou "serviço hospedado".
- Baixas: premissas das contas (roteador 250/10 tokens, US$ 90; unidades de texto; registros por pergunta; cache sempre quente; limite de 100 mil tokens do Haiku), falhas marcadas como hipotéticas, metade dos rótulos "Por que existe/O que custa" virou prosa, frase sobre a curva reescrita para não repetir `da-curva-ao-chao`, paralelização ("fica escondida atrás da mais lenta"), streaming ("sem solução gratuita"), superlativo sobre Chip Huyen retirado, ressalva de data em "Building effective agents", link do preço da Anthropic na primeira menção.
- Irmãos com slug linkados: `/blog/da-curva-ao-chao/` e `/blog/confiabilidade-composta/`.
- Não aplicado: o caso do ChatGPT de 20/03/2023 (não conferido na fonte primária nesta rodada; além disso, foi falha de pool de conexão, não de chave de cache).

## Proposta de interação

Simulador "monte o seu sistema composto": o leitor liga e desliga cada componente (guardrail de entrada, cache, roteador, guardrail de saída) e mexe em volume diário e divisão de rotas; vê custo mensal por componente, latência somada no caminho e número de pontos de falha. Ensina que o custo em volta pode passar o do modelo e que cada peça soma latência.
