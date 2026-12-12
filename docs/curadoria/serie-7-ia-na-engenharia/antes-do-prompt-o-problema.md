# Dossiê: Antes do prompt, o problema (série 7, item 2)

Artigo: `src/content/blog/antes-do-prompt-o-problema.mdx`. Parte da seção 14 do mapa (`00-referencias.md`). Fontes reabertas em 2026-12-11 para conferir cada número usado.

## Fontes usadas

| Fonte | O que o artigo usa | Selo | Limite |
|---|---|---|---|
| [Bain, From Pilots to Payoff](https://www.bain.com/insights/from-pilots-to-payoff-generative-ai-in-software-development-technology-report-2025/), 23 set. 2025 | Codar e testar = 25% a 35% do tempo da ideia ao lançamento; ganho de 10% a 15% com assistente; tempo poupado muitas vezes não redirecionado; 25% a 30% com mudança de ponta a ponta; economia "unremarkable" | **Lido** | Consultoria; base dos números de ganho não declarada |
| [Atlassian DevEx 2025](https://www.atlassian.com/blog/developer/developer-experience-report-2025), Andrew Boyagi, 9 jul. 2025 | 3.500 pessoas, seis países; 68% poupam mais de 10 h/semana; 50% perdem mais de 10 h; maiores perdas: achar informação, adaptar-se a tecnologia nova, trocar de ferramenta; colaboração com outros times crescendo; 16% do tempo codando (sem fonte declarada) | **Lido** | Fornecedor; autodeclarado; países não nomeados |
| [DORA AI Capabilities Model](https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model), Storer e DeBellis, 23 set. 2025 | Foco no usuário amplifica o efeito da IA; sem ele, a adoção pode ter efeito negativo no desempenho do time; "moving quickly in the wrong direction" | **Lido** (post; PDF não aberto para o tamanho do efeito) | ~5 mil respondentes, correlacional, Google vende IA |
| [HumanEvalComm](https://arxiv.org/html/2406.00215v3), Jie JW Wu e Fatemeh H Fard, 2024 | Mais de 60% das respostas geram código em vez de perguntar; ChatGPT 14,21% | **Lido** (trechos do resumo, RQ1 e tabela 3) | Modelos de 2023–2024 (gpt-3.5-turbo-0125, modelos abertos de 7B a 13B), problemas pequenos |
| [Yagni](https://martinfowler.com/bliki/Yagni.html), Martin Fowler, 26 mai. 2015 | Quatro custos (construir, atraso, carregar, consertar); YAGNI depende de código fácil de mudar | **Lido** | Anterior à IA; a leitura "a IA zera o custo de construir" é análise própria |
| [Hyrum's Law](https://www.hyrumslaw.com/), Hyrum Wright | Enunciado e origem (migrações em larga escala no Google; nome dado por Titus Winters) | **Lido** | Observação, não estudo |
| [Google SRE book, introdução](https://sre.google/sre-book/introduction/), 2016 | ~70% das quedas vêm de mudanças; entrega progressiva, detecção rápida, reversão segura | **Lido** | Número do Google, 2016 |
| [Pact docs](https://docs.pact.io/) e [How Pact works](https://docs.pact.io/getting_started/how_pact_works) | Contrato gerado pelos testes do consumidor; provedor verificado reenviando cada requisição; sem subir o sistema inteiro | **Lido** | Doc da ferramenta |
| [pact-js](https://github.com/pact-foundation/pact-js) | Licença MIT | **Lido** | Só a licença |
| [PactFlow, preços](https://pactflow.io/pricing/), consultado em 2026-12-11 | Starter gratuito (2 integrações); Team US$ 127/mês ou US$ 115,42/mês no anual (US$ 1.385/ano), 10 ou 25 usuários, 50 integrações; Enterprise sob consulta | **Lido** | Página sem data de tabela (só "©2025 SmartBear"); não diz se o preço é por usuário |

## O que ficou de fora e por quê

- **Impacto recebido de regulação e contratos com agentes de IA:** não há fonte pública localizada. O artigo usa dois cenários hipotéticos marcados (arquivo de conciliação com layout fixo; retenção obrigatória contra pedido de exclusão).
- **Estudos sobre excesso ou falta de abstração em código gerado** (Ghosh Paul; Zhu, Tsantalis e Rigby; Zhang, Wen e Tempero): todos com selo Abstract no mapa. Entram só como "a evidência é dividida", sem números, e ficam para o item "Menos código, menos padrão".
- **Atlassian 2026** (queda de 68% para 26% em quem poupa 10 h): é cobertura de terceiros e serve melhor ao item de foco e ritmo.

## Análise crítica

Bain e Atlassian são consultoria e fornecedor, autodeclarados; servem como sinal convergente, não como medida. O argumento de Amdahl é análise própria e está marcado assim. O achado do DORA é o mais forte para a tese (velocidade sem foco no usuário pode piorar o desempenho), mas o post não traz o tamanho do efeito; ler o PDF antes de citar números. HumanEvalComm envelhece rápido: vale como mecanismo ("o caminho de menor resistência é gerar"), não como taxa atual. A ficha de perguntas é proposta do artigo, sem medida de eficácia; o texto diz isso e separa o que vale em qualquer contexto (olhar o raio e o que não se desfaz) do que é escolha local (formato e rigor da ficha).
