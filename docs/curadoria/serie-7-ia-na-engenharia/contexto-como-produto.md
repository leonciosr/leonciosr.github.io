# Dossiê: Contexto como produto (série 7, item 3)

Artigo: `src/content/blog/contexto-como-produto.mdx`. Pesquisa conferida em 2026-12-12; parte das fontes vem do mapa `00-referencias.md` (seções 1, 2 e 3), relida para este artigo.

Tese: o arquivo de contexto é um produto com um usuário só, que paga cada linha em toda tarefa (atenção, passos, tokens); só compensa o que o agente não descobre sozinho e custa caro errar; o que a máquina confere vai para o build.

## Fontes

| Fonte | O que sustenta no artigo | Selo |
|---|---|---|
| [Evaluating AGENTS.md](https://arxiv.org/html/2602.11988v3), Gloaguen et al. (ETH/LogicStar), v3 | Gerado: −0,5% e −2% (p 0,87 e 0,37), custo +20% e +23%; humano: +2,4% (p 0,21), melhor que gerado (p 0,038), custo até +19%; sem docs: gerado +2,7%; `uv` 1,6 vs. menos de 0,01; frase literal da recomendação | Lido (últimos ~2,6 mil caracteres não lidos) |
| [Do Coding Agents Follow AGENTS.md?](https://arxiv.org/html/2611.04367v1), Tsuchida et al. | Tabela de conformidade por estilo (4 estilos, 4 combinações, 86 tarefas) | Lido |
| [Lulla et al.](https://arxiv.org/html/2601.20404) | Codex com gpt-5.2-codex; PRs de até 100 linhas e 5 arquivos; −28,64% tempo mediano (98,57 s → 70,34 s), −16,58% tokens de saída (2.925 → 2.440); "comparável" vem de checagem manual de 50 tarefas; não diz quem escreveu os arquivos | Lido (artigo completo, rodada 2) |
| [Khatri](https://arxiv.org/html/2607.27250v1) | Taxas por estratégia, p 1,00 e 0,66, poder baixo (30 p.p. detectado 57% das vezes) | Lido |
| [Agent READMEs](https://arxiv.org/abs/2511.12884), Chatlatanagulchai et al. | 2.303 arquivos, 1.925 repos; percentuais de conteúdo; evolução por acréscimo | Abstract |
| [GitHub, 2.500 arquivos](https://blog.github.com/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/), Matt Nigh | Seis áreas, limites em três níveis, "never commit secrets"; sem medida de resultado | Lido |
| [Harness engineering](https://openai.com/index/harness-engineering/), OpenAI | Arquivo grande falhou; mapa de ~100 linhas; mensagem de lint que ensina | Lido |
| [Stop Using /init](https://addyosmani.com/blog/agents-md/), Osmani | Só o não descobrível; corrigir a causa no código; começar quase vazio | Lido |
| [agents.md](https://agents.md/) | Formato, seções sugeridas, "closest wins", prompt explícito vence, 60k projetos (alegação), AAIF | Lido |
| [Claude Code: memória](https://code.claude.com/docs/en/memory) | Camadas, subpastas sob demanda, AGENTS.md desde v2.1.277, 200 linhas, conflito arbitrário, contexto não imposto, `/doctor prompt-audit` | Lido |
| [Codex: AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) | Ordem raiz→pasta, override, 32 KiB, "deixe lint para a CI" | Lido |
| [Grok Build (ex-Cursor): regras](https://docs.grok.com/build/agents-window/rules) | Quatro modos, AGENTS.md aninhado, 500 linhas, use linter, regra quando o erro se repete | Lido |
| [Copilot: instruções](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) | Tipos de arquivo, prioridade pessoal > repo > org mas tudo junto, revisão lê do branch do PR | Lido |
| [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) | Concatenação, `/memory show` | Lido (no mapa 00; não relido) |
| Rebatismo do Cursor | [Anúncio da SpaceXSI](https://grok.com/news/cursor-is-now-grok-build), 30/11/2026: Cursor vira o app de desktop do Grok Build; compra concluída em agosto | Lido |
| [Preços Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) | Sonnet 5.5: US$ 2/MTok entrada, US$ 0,10 cache | Lido (12/12/2026) |
| Anthropic context engineering, Chroma context rot, Böckeler, Stripe Minions 2, Pillar, Skills | Conceitos de apoio | Lido (no mapa 00; não relidos) |
| Lost in the Middle | Mecanismo, modelos de 2023 | Abstract |

## Análise crítica

- A evidência sobre correção é fraca nos dois sentidos: efeitos pequenos, sem significância, tarefas Python de issue. O que é robusto é o efeito sobre comportamento (menção de ferramenta) e sobre custo (mais passos). O artigo se apoia nisso e não em "arquivo melhora X%".
- O estudo do NAIST é o mais acionável (redação e troca de modelo), mas é uma política só. Usado como direção, não como número.
- O custo em dólar é desprezível; a conta está no artigo para desfazer essa intuição. A estimativa de 2 mil a 3 mil tokens para o AGENTS.md é minha (cerca de 6.500 bytes em pt-BR; o tokenizador novo da Anthropic gera ~30% mais tokens), não medida.
- Achados no caso real, ao escrever o artigo (12/12/2026), corrigidos pelo coordenador na mesma rodada: a linha de `npm run build` omitia os testes; a lista de primitivos não tinha `StepDiagram`; a linha de `src/components/` citava `ProjectCard` (apagado) e virou ponteiro para a pasta, citando `sim/`. "Sem cor de destaque" segue só em prosa (hoje todos os tokens de cor são cinza). O script não lê atributo `style=` nem SVG.

## Fora do artigo, e por quê

- Probe-and-Refine (Shepard e Albrecht): não lido; serve para "Contexto apodrece".
- Radware (credenciais em arquivos de instrução) e casos da trifeta letal: ficam para "O arquivo de contexto é código executável".
- Kiro steering e Spec Kit "constitution": já tratados em "Especificar antes de gerar".
