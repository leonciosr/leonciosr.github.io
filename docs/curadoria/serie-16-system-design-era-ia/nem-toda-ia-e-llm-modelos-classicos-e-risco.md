# Dossiê — Nem toda IA é LLM: modelos clássicos em milissegundos, risco e dinheiro em jogo

Artigo da série **System Design na Era da IA** (`system-design-era-ia`), posicionado logo após *Modelos abertos e locais vs. APIs de fronteira* (`modelos-abertos-e-economia-da-inferencia`).

## Pergunta central e tese

Em 2026–2027, o entusiasmo com modelos de linguagem (*LLMs — Large Language Models*) leva muitos times a tratá-los como martelo universal — propondo colocar um modelo generativo no meio do caminho síncrono de autorização de pagamento, análise de crédito ou detecção de abuso.

**Tese central:** colocar um LLM síncrono em decisões financeiras de alto volume e orçamento rígido de latência quebra física, margem e segurança. A engenharia de produção real — ilustrada pelo *Stripe Radar* — resolve o caminho quente (`< 100 ms`) com **regras determinísticas + modelos discriminativos rápidos (árvores ou redes tabulares paralelas) alimentados por plataformas de atributos consistentes e limiares de valor esperado**, enquanto **LLMs e agentes geram alavancagem enorme fora do caminho quente** (experimentação de ML, extração assíncrona de texto e dossiês para análise de disputas).

## Fronteiras editoriais (zero repetição com o acervo)

- **Com `da-curva-ao-chao.md` (Série 16):** trata a quebra do axioma determinístico em alto nível. Aqui descemos para a física concreta de latência `< 100 ms`, taxa base rara (`1` em `1.000`) e custo assimétrico de erro em dinheiro.
- **Com `modelos-abertos-e-economia-da-inferencia.mdx` (Série 16):** trata *prefill/decode*, *KV cache* e GPUs para LLMs. Aqui contrastamos LLMs com modelos discriminativos tabulares (árvores/DNNs compactas) e a arquitetura de duas velocidades.
- **Com `pagamentos.mdx` (Série 13):** trata o livro-razão, idempotência e liquidação. Aqui o foco é estritamente a camada de decisão de risco em tempo real acoplada ao checkout.
- **Com `degradacao-silenciosa-e-observabilidade.mdx` (Série 16):** trata observabilidade de LLMs. Aqui detalhamos a **armadilha do rótulo atrasado** (*delayed-label trap*) típica de fraude e crédito.

## Análise crítica das fontes e limites

| Fonte | O que foi verificado | Limite honesto | Selo |
|---|---|---|---|
| [Stripe Engineering — *How we built it: Stripe Radar*](https://stripe.com/blog/how-we-built-stripe-radar) | Detecção de fraude no checkout em **`< 100 ms`** avaliando **mais de 1.000 sinais** (*characteristics*) em escala de centenas de milhões de transações por dia; taxa base rara (~`1` fraude em cada `1.000` pagamentos), onde falsos positivos queimam receita legítima. Evolução de arquitetura *Wide & Deep* (XGBoost + DNN) para rede neural profunda pura (DNN) paralela em múltiplos ramos inspirada em *ResNeXt*, reduzindo o tempo de retreinamento em mais de `85%` (para `< 2 horas`). | Post de engenharia de fornecedor descrevendo infraestrutura em escala global da Stripe; times menores não precisam de DNN multi-ramo antes de saturar árvores tabulares bem alimentadas. | **Abstract** |
| [Ryan Drapeau & Sai Samant (Stripe Engineering) — *Scaling Radar: Fighting fraud with agent-assisted machine learning*](https://stripe.com/blog/scaling-stripe-radar-agent-assisted-machine-learning) | Escala de treino de ~`800 milhões` para **`11 bilhões` de transações** (tempo por época de `24h` para `4,8h`). Descoberta da **armadilha do rótulo atrasado** (*delayed-label trap*): contestações (*chargebacks*) levam semanas para chegar, então semanas recentes têm rótulos imaturos/errados que derrubam o desempenho em produção ao remover *downsampling*. Uso de **agentes de IA fora do caminho quente** para tocar `38` ideias de experimento (implementação, treino, depuração e avaliação), descobrindo *stochastic weight averaging* desde o início e elevando o *recall* de fraude em **`> 8%`** em comparações controladas. | Estudo de caso de fornecedor; o ganho de `> 8%` em *recall* depende da janela de maturação de rótulos e do volume histórico da Stripe. | **Abstract** |
| [Stripe Engineering — *Shepherd: How Stripe adapted Chronon to scale ML feature development*](https://stripe.com/blog/shepherd-how-stripe-adapted-chronon-to-scale-ml-feature-development) | Plataforma de engenharia de atributos (*feature store*) construída sobre o *Chronon* (Airbnb), unificando definições usadas no treino offline e na inferência online para eliminar *training-serving skew* (divergência entre treino e produção) sob baixa latência. | Arquitetura voltada para times com múltiplos modelos e agregações temporais pesadas; startups iniciais podem começar com consultas SQL materializadas e tabelas de resumo no banco existente. | **Abstract** |
