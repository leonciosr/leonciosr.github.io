# Dossiê: Da curva ao chão (série 16, item 1)

Artigo: `src/content/blog/da-curva-ao-chao.md`. Nível S. Porta de entrada da série.
Pesquisa e conferência no original em 19/12/2026.

## Tese

O System Design clássico continua sendo a caixa de ferramentas inteira; o que quebra é um axioma que ele nunca precisou escrever: componente que respondeu no prazo fez o trabalho certo. Com um modelo no caminho do valor, o acerto deixa de ser propriedade do componente (testada uma vez) e vira taxa do sistema (medida sempre), com número, orçamento, dono e instrumento de medição, como a disponibilidade. Quem trata acerto como trata disponibilidade reaproveita quase todo o clássico.

## Fontes

| Fonte | Selo | O que sustenta no texto |
|---|---|---|
| [InfoQ, Architecture Trends 2023](https://www.infoq.com/articles/architecture-trends-2023/), 07/04/2023 | Lido | LLMs entram como inovadores ("new innovator trends"). |
| [InfoQ, Architecture Trends 2025](https://www.infoq.com/articles/architecture-trends-2025/), 28/04/2025 | Lido | LLMs "jumped from early adopter to late majority"; "sizable gap for companies to trust nondeterministic software to make important decisions"; agentic AI e SLMs em inovadores; RAG em primeiros adeptos. |
| [InfoQ, página do relatório de arquitetura 2026](https://www.infoq.com/articles/architecture-trends-2026/) | Lido (provisória) | Em 19/12/2026 ainda é "Placeholder until the content is finalized", com data marcada de 30/12/2026 e Key Takeaways "TBA". |
| [InfoQ, AI, ML and Data Engineering Trends 2026](https://www.infoq.com/articles/ai-ml-data-engineering-trends-2026/), 30/10/2026 | Lido | GenAI/LLMs e RAG na lista "ready to move to Early Majority"; o mesmo texto destaca RAG em Early Adopters; "year of AI Evaluations"; AI Gateways e Agent Security and Governance em inovadores; Inference Optimization and Model Routing de inovadores para primeiros adeptos; Dominguez: "from being something that we interact [with] to something that we delegate [to]". O texto não descreve método para posicionar itens ("we think"). |
| [Thoughtworks, Radar vol. 35 (release)](https://www.thoughtworks.com/about-us/news/2026/thoughtworks-technology-radar-highlights-stronger-controls), 04/11/2026 | Lido | Harness "becoming a product in its own right"; modelos de fronteira "no longer the obvious default for every task"; economia além do preço do modelo. |
| [Thoughtworks Radar, Techniques](https://www.thoughtworks.com/radar/techniques), vol. 35 | Lido | 45 técnicas; anéis Adopt, Trial, Assess, Caution; contagem própria: mais de 30 tratam de agentes, modelos ou do que fica em volta; Caution inclui blanket frontier model usage e human-in-the-loop theater. |
| [Radar, AI-friendly code design](https://www.thoughtworks.com/radar/techniques/ai-friendly-code-design), abr/2025 | Lido | "good software design for humans also benefits AI". |
| [Fowler e Subramaniam, Emerging Patterns in Building GenAI Products](https://martinfowler.com/articles/gen-ai-patterns/), 25/02/2025 | Lido | Sistema que "no longer behaves deterministically"; evals com limiares, não passa/falha binário. |
| [Horace He / Thinking Machines, Defeating Nondeterminism in LLM Inference](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), 10/09/2025 | Lido | 1.000 completações a temperatura 0 deram 80 distintas; divergência no token 103; causa principal: falta de invariância ao tamanho do lote, que depende da carga do servidor; correção mais lenta (26 s contra 42 s a 55 s num teste). |
| [Anthropic, Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), consultado 19/12/2026 | Lido | `temperature`, `top_p`, `top_k` removidos na versão `2026-10-21` (erro 400); 60 dias de aviso mínimo; modelo aposentado devolve 404. |
| [Anthropic, Pricing](https://platform.claude.com/docs/en/about-claude/pricing), consultado 19/12/2026 | Lido | Haiku 5.5 US$ 0,10/0,50; Sonnet 5.5 US$ 2/10; Opus 5.5 US$ 4/20 por milhão; tokenizador novo conta ~30% mais tokens. |
| [Middela, Gunjala e Vassal, Dependable Decisions from Probabilistic Components](https://www.infoq.com/articles/dependable-ai-sealed-decision-manifests/), InfoQ, 08/12/2026 | Lido (via ferramenta de leitura) | Garantia pontual contra garantia de distribuição; "acceptable" definido pelo dono do negócio; "same wrong answer a hundred times is perfectly repeatable and completely unreliable"; registro selado de decisão. Números da Tabela 1 são ilustrativos, não medidos. |
| [Mishra e Bagais, LLM Reliability Layers under Test](https://www.infoq.com/articles/llm-reliability-layers-limits-accuracy/), InfoQ, 10/11/2026 | Lido (via ferramenta de leitura, reconferido na rodada 1) | Projeto final de certificação. Camadas de verificação ordenaram, mas quase não corrigiram; rendimento (*yield*) contra acerto; votação: 411 mil a 432 mil tokens por rodada, ~27 códigos trocados, saldo −1 a +1, 2 a 5 certas destruídas, "did not help"; três rodadas a temperatura zero diferiram ~4 pontos de F1 (98 contra 87 menções certas). Experimentos principais no CADEC (desenvolvimento 3 × 40 documentos, validação 60, uma rodada); lições checadas em sete outros corpora e cinco famílias de modelos, quatro de cinco se repetiram. |
| [LinkedIn, Musings on building a Generative AI product](https://www.linkedin.com/blog/engineering/generative-ai/musings-on-building-a-generative-ai-product), 25/04/2024 | Lido | 80% no primeiro mês, mais quatro meses tentando passar de 95%; avaliação humana de até 500 conversas por dia. |
| [Nubank, Building AI agents for 131 million customers](https://building.nu.com/building-ai-agents-for-127-million-customers/), 23/03/2026 | Lido no mapa da série (não reconferido hoje) | Só paráfrase: se é determinístico, não dê ao modelo. |

## Análise crítica

1. As curvas da InfoQ são juízo editorial ("we think"), sem método publicado. O mesmo relatório de 2026 põe RAG em dois anéis; dois relatórios da mesma casa põem LLMs em maioria tardia (abr/2025) e maioria inicial (out/2026). O artigo mostra a discordância como dado sobre a régua, não sobre a tecnologia.
2. O sinal estável entre InfoQ e Radar não é a posição do modelo, e sim o que entra pela esquerda: gateway, segurança e governança de agentes, avaliação, roteamento, harness. Isso é leitura minha, compatível com as duas fontes.
3. Os dois artigos da série "Engineering on Shifting Ground" são projetos finais de certificação, revisados pela InfoQ; servem como argumento e método, não como benchmark. O de Mishra tem um corpus principal e checagem em outros sete; o 94→96% e 0,6→3,8% do artigo de I-9 é exemplo hipotético dos autores.
3b. A contagem "mais de 30 das 45" técnicas do Radar é minha, pelos títulos, com critério largo (cita agente, modelo, contexto, harness ou IA). Boa parte é de agentes que escrevem código (série 7), não do modelo dentro do produto. "AI-friendly code design" fala de código lido por assistentes, não de sistemas.
4. Não determinismo é o sintoma visível; a mudança de fundo é que o acerto é estatístico. Um modelo determinístico continuaria errando numa fração não enumerável das entradas.
5. Risco de sobreposição: as cinco propriedades do modelo já estão em `entrevista-na-era-da-ia-parte-2`, e o desenho de ponta a ponta em `aplicacao-com-llm-em-producao`. O artigo linka e trabalha outro eixo (o axioma e a migração do acerto para requisito não funcional).

## Perguntas ao autor

1. A tese "acerto vira requisito não funcional, como a disponibilidade" é o fio que você quer para a série inteira? Recomendo sim: ela dá a cada bloco uma pergunta (que garantia este bloco reconstrói).
2. O relatório de arquitetura InfoQ 2026 está marcado para 30/12/2026. Recomendo publicar o artigo depois dessa data e acrescentar um parágrafo com a posição nova; o texto atual já diz que a página era provisória em 19/12.
3. Simulador da curva (seletor de ano com os itens se movendo): vale o esforço agora ou fica para depois da série? Recomendo depois; a tabela já mostra a discordância.
4. Quer que a série adote um exemplo hipotético recorrente (o assistente interno de 500 perguntas por dia usado aqui) ou cada artigo escolhe o seu?

## Rodada 1 de revisão (2026-12-19), aplicada

Nota da revisão: 9/10 (Fidelidade 1). Relatório no scratchpad do coordenador. Aplicado no artigo:

- A1: Mishra e Bagais descrito como projeto final de certificação, com corpus principal (CADEC, 100 documentos) e checagem em sete outros corpora; "Estudo pequeno" saiu do Para aprofundar.
- A2: contagem do Radar marcada como própria, com critério, e separada entre agentes de código e modelo no produto; "modelo mais caro" virou "modelo mais capaz".
- A3: votação com o bruto (~27 códigos trocados, 2 a 5 certas destruídas) e a conclusão da fonte de que não ajudou; a generalização ficou restrita ao extrator.
- M1: "AI-friendly code design" apresentado como sobre código lido por assistentes, anel Avaliar.
- M2: Middela e outros como projeto final de certificação (verificação de documentos de admissão nos EUA); 94→96% e 0,6→3,8% como exemplo hipotético; série reunida por Hien Luu a partir de projetos finais.
- M3: hora de especialista declarada como hipótese (US$ 30, ~US$ 260/mês); "a linha mais cara" virou "uma das linhas mais caras"; custo da opção de escala (100 vezes o volume, uns US$ 14 mil/mês no Sonnet) e preço do Haiku acima de 100 mil tokens.
- M4: margem de ~7 pontos com 50 perguntas a 94%; exemplo do orçamento de acerto (550 respostas por mês, um ponto de piora gasta 110).
- Baixa: disjuntor, p95, CI, juiz, falhar fechado/aberto e *yield* explicados; rótulo "A tese:" removido; "o único lugar" corrigido; LinkedIn como experiência, não acerto, com "imagine"; inferência sobre tráfego de outros clientes marcada como suposição; Qwen3-235B nomeado; "em parte das APIs" restrito à Anthropic; três rodadas a temperatura zero acrescentadas; cenas de falha marcadas como exemplo; "costuma nascer" trocado; nota sobre RAG no relatório; "entre esses três" no 40 vezes; "avaliações automáticas" virou "avaliações"; ressalva sobre atraso de réplicas; saída 5 vezes mais cara por token; descrição do frontmatter corrigida; afirmação histórica "antigo segurar" cortada; frase da InfoQ 2025 sobre confiança em software não determinístico acrescentada (paráfrase).
- Extra: "O sistema composto" agora linka `/blog/o-sistema-composto/`.
