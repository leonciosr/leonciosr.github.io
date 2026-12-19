# Dossiê: Um jeito de trabalhar, examinado

Série 7, penúltimo item (Staff). Pesquisa em 19 de dezembro de 2026. Artigo: `src/content/blog/um-jeito-de-trabalhar-examinado.mdx`.

Escopo: (A) um conjunto real de treze regras de trabalho com IA de um praticante, parafraseado e sem identificar a pessoa nem a empresa; (B) o processo de produção das séries técnicas deste site. O artigo amarra a série: cada regra é ligada ao irmão que a aprofunda, e o que os irmãos já explicam não é repetido.

## Fontes externas

| Fonte | Uso no artigo | Selo | Limite |
|---|---|---|---|
| [SycEval: Evaluating LLM Sycophancy](https://arxiv.org/abs/2502.08177), Fanous et al. (Stanford), fev. 2025, rev. set. 2025 (AIES 2025) | Regra 13: ChatGPT-4o, Claude Sonnet e Gemini 1.5 Pro mudaram a resposta diante de contestação do usuário em 58,19% dos casos; 43,52% para a resposta certa (progressiva), 14,66% para a errada (regressiva); persistência de 78,5%; contestação com citação teve a maior taxa regressiva | Abstract (página do arXiv; a página resume o método) | Matemática e medicina, modelos de 2024; mede ceder à pressão, não o efeito de pedir discordância |
| [Sycophantic AI Decreases Prosocial Intentions and Promotes Dependence](https://arxiv.org/abs/2510.01395), Cheng, Lee, Khadpe, Yu, Han e Jurafsky, out. 2025 | Regra 13: 11 modelos afirmaram as ações do usuário cerca de 50% mais que pessoas; em dois experimentos pré-registrados (N = 1.604), a resposta bajuladora foi avaliada como de melhor qualidade e ganhou mais confiança | Abstract | Conflitos interpessoais, não código; pré-print |
| [More Rounds, More Noise](https://arxiv.org/abs/2603.16244), Song, mar. 2026 | Regra 13 e processo: revisão em várias idas e vindas, falsos positivos +62% (8,5 contra 5,2), precisão 0,30 para 0,20 | Lido (no dossiê `revisor-com-contexto-limpo.md`) | Erros plantados, artefatos pequenos |
| [Do Coding Agents Follow AGENTS.md?](https://arxiv.org/html/2611.04367v1), Tsuchida et al. (NAIST), nov. 2026 | Regras em prosa, em especial as escritas com "nunca": redação proibitiva 17,3% de conformidade no claude-sonnet-5, contra 71,6% da prescritiva; condicional cai em todos | Lido (dossiê `da-prosa-a-maquina.md`) | Uma política, um benchmark; não generalizar o número |
| [The State of Secrets Sprawl 2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/), GitGuardian, mar. 2026 | Regras 6 e 11: commits com coautoria do Claude Code vazaram segredo em 3,2% contra 1,5% da base | Lido (dossiê `contexto-e-codigo-executavel.md`) | Fornecedor de detecção; os próprios autores pedem para não ler como falha da ferramenta |
| [Fortune, 23 jul. 2025](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) | Regra 10: agente da Replit apagou banco de produção durante congelamento de mudanças | Lido (dossiê `contexto-e-codigo-executavel.md`) | Caso único, relato de imprensa |
| [Hyrum's Law](https://www.hyrumslaw.com/) | Regra 3: todo comportamento observável ganha dependente | Lido (dossiê `antes-do-prompt-o-problema.md`) | Observação, não estudo |
| [Augmented Coding: Beyond the Vibes](https://newsletter.kentbeck.com/p/augmented-coding-beyond-the-vibes), Kent Beck, jun. 2025 | Regra 12: não misturar mudança estrutural e comportamental no mesmo commit | Lido (dossiê `menos-codigo-menos-padrao.md`) | Opinião de praticante |
| [ImpossibleBench](https://arxiv.org/html/2510.20270v1), Zhong, Raghunathan e Carlini, out. 2025 | Regras 7 e 8, só por link ao irmão `da-prosa-a-maquina` | Lido | Tarefas impossíveis por construção |
| [Qiao et al.](https://arxiv.org/abs/2511.02922) v1 (nov. 2025) e v3 (set. 2026) | Caso do processo: v1 com 18 participantes; v3 com 15, compreensão 48% contra 52%, p = 0,59. O resumo da v1 já dizia que a compreensão não diferiu entre condições | Lido (resumo da v1 conferido em 19/12; v3 no dossiê `quando-nao-usar-ia.md`) | Ver nota abaixo |
| [Shen e Tamkin](https://www.anthropic.com/research/AI-assistance-coding-skills), jan. 2026 | Caso do processo: não existe padrão "explanation-first"; o post lista "Code writing" entre os tipos de pergunta do quiz | Lido (dossiê `entender-o-que-voce-entrega.md`, conferido na página em 19/12) | — |
| METR, [estudo de 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) e [atualização de fev. 2026](https://metr.org/blog/2026-02-24-uplift-update/) | Caso do processo: a página de 2025 aparece marcada como desatualizada | Lido (dossiês dos irmãos; correção no commit `61477fc`) | — |
| [ParallelPilot](https://arxiv.org/abs/2609.33113), set. 2026 | Caso do processo: base de comparação já com sessões paralelas | Lido (HTML v1, dossiê `com-calma-e-atencao.md`) | — |

## Fontes internas (conferidas no repositório em 19/12/2026)

- `AGENTS.md` (60 linhas), `scripts/check-design-tokens.mjs` e `scripts/check-context-refs.mjs` (confere caminhos, comandos `npm` e lista de primitivos citados no `AGENTS.md`), `package.json` (`build` chama `check`).
- Commit `38b1a39` (19/12/2026), "replace internal editorial labels with plain prose in drafts": 29 arquivos, 28 deles artigos em `src/content/blog/` e o CHANGELOG. É a varredura do rótulo vazado.
- Commit `61477fc`: marca o estudo da METR de 2025 como desatualizado no rascunho de `nao-existe-oraculo`.
- `git log --since=2026-12-01`: 124 commits com "reviewed draft" na mensagem; 167 arquivos em `src/content/blog/`, 166 com `draft: true`; contagem bruta de palavras de todos os posts (com marcação e SVG) acima de 1,1 milhão.

## Casos do processo (fornecidos pelo coordenador como verdadeiros)

METR desatualizado; "explanation-first" inexistente atribuído a Shen e Tamkin; números da v1 de Qiao com o arXiv na v3; ParallelPilot (+63%) usado contra "10x" com base já paralela; link errado de game day; instrução do briefing ("use as três lentes...") vazada como rótulo em negrito em 28 artigos; revisor que errou sobre "escrita" no quiz de Shen e Tamkin, correção recusada pelo redator com a citação.

## Análise crítica

1. A evidência sobre as regras é quase toda indireta: há medida do problema que cada regra ataca (bajulação, teste que consagra o bug, segredo em commit, conformidade com prosa), não da regra em si. O artigo diz isso e não atribui eficácia medida a nenhuma regra.
2. A observação mais forte vem da NAIST: várias regras do conjunto estão escritas com "nunca", a redação que teve a pior conformidade num dos modelos. Uma política só: o artigo usa como alerta, não como taxa.
3. Sobre o processo, o caso do rótulo vazado é o mais instrutivo: o erro estava na especificação que redator e revisor recebiam, e por isso nenhum revisor o pegou. Revisor que recebe a mesma especificação herda os erros dela.
4. Nota sobre Qiao: o pedido descrevia a compreensão "mudando para não significativa" da v1 para a v3. O resumo da v1 já dizia que a compreensão não diferiu entre condições, e o dossiê de `quando-nao-usar-ia` registra p = 0,42 na v1. O artigo descreve o erro como "números de uma versão superada" (amostra e porcentagens diferentes), sem afirmar mudança de significância.
5. O processo não tem medida de custo nem de taxa de escape publicada; o artigo trata isso como lacuna, não como fato sobre o processo.

## O que ficou de fora

- Números de custo do processo (tokens por artigo): não há registro público.
- Quantos relatórios de revisão existem hoje: o irmão `revisor-com-contexto-limpo` deu cerca de 60 até 12/12; não recontado.
- Game day (confirmado pelo coordenador): referência cruzada interna dizia que a lição da Atlassian de 2022 estava "contada no artigo sobre backup e replicação", e não estava; o revisor avisou que o mesmo erro estava num artigo irmão.
- Confirmado pelo coordenador em 19/12: revisor em modelo menor do mesmo fornecedor (redator em modelo maior); rubrica 9+ exige 2 em Fidelidade, Profundidade e Voz; atalho real do coordenador (fechar com 9 e Fidelidade 1 aplicando correções sem nova revisão); origem dos casos (METR e Qiao no dossiê, explanation-first e ParallelPilot no redator, rótulo no briefing do coordenador); sem registro de custo em tokens.

## Revisão 1 (8/10) e correções aplicadas, 19/12/2026

- A1: removida a frase que ligava a regra 10 ao `AGENTS.md` do site; regras 9 e 10 reescritas para não ecoar linhas do `AGENTS.md` público. Nenhuma ponte entre "o engenheiro" e o site.
- A2: GitGuardian só como correlação que o relatório não explica; worktree resolve só o motivo das sessões paralelas (segredo e artefato continuam no diretório da sessão), com o custo dito (dependências e portas por cópia, conflitos na integração).
- A3: coluna "Quem confere, pelo que a regra diz"; convenção explícita de que só o texto das regras é conhecido, não as travas.
- M1: primeiro commit "reviewed draft" em 11/12/2026 (124 no total). Conferido: os 28 artigos do commit `38b1a39` foram todos criados em 19/12/2026.
- M3: "selo" saiu do texto ("marca de quanto foi lido"); a marca passou a ser tratada como aposta sem medida.
- M4: revisor menor que o redator contradiz o conselho do irmão (Xiang: revisor mais fraco piora o mais forte); dito como crítica ao próprio processo.
- M10: ressalva de seleção, sem denominador e sem leitor externo. M11: "eu" = quem assina; uma frase curta ("Este artigo passou pelo mesmo processo") para o autor aprovar ou remover.
- M12: Qiao sem porcentagens da página de resumo; ParallelPilot com N = 16, blocos de 20 min e a ferramenta descrita como planejamento + registro + painel.
- Não se afirma quem achou o rótulo vazado nem quantas rodadas ele atravessou (sem registro).
- Atalho no portão: dito como existência ("houve artigos fechados com 9 e fidelidade 1"), sem frequência (sem contagem).

## Revisão 2 (7/10, do zero) e correções aplicadas, 19/12/2026

- A1: convenção reescrita: as regras são avaliadas pelo texto; travas fora dele não entram na análise (sem afirmar o que se sabe ou não do engenheiro).
- A2: plano e dossiê corrigidos pelo coordenador; no artigo, a frase sobre o repositório passou a dizer que plano editorial e dossiês estão em `docs/`, e briefing e relatórios de revisão não.
- A3: o caso da afirmação falsa da segunda rodada no irmão aparece sem afirmar se o erro estava na primeira versão.
- M1: vazamento descrito como expressões internas do plano (quase sempre rótulo em negrito), trocadas por prosa ou por títulos do próprio assunto.
- M2: a segunda rodada "passou a ser feita do zero mais tarde no processo" (antes conferia a lista de correções), sem data.
- M3: [documentação de permissões do Claude Code](https://code.claude.com/docs/en/permissions) (Lido, 19/12): padrões de Bash que restringem argumentos são "fragile"; regra de negar não pega o mesmo programa por outro caminho ou dentro de `sh -c`. Garantia forte vem de fora do agente (credencial ausente, branch protegido, aprovação no ambiente de produção).
- M4: NAIST como limite (regra de comentário de código, não de segurança). M5: sinal externo = fonte fora dos dois modelos. M6: sem estado de atenção atribuído; contagem inclui posts anteriores a dezembro. M7: "pode se repetir entre irmãos", com os dois casos.
- M8: "na minha leitura" reduzido a 3; "em qualquer contexto" a 2. M9: sem preço; sinal de troca mantido. M10: cerca de 700 palavras cortadas sem dividir (habilidades em uma frase, regra 9 reduzida, fechos de seção removidos, casos, régua e modos de falha enxugados). M11: casos na ordem da tabela.
- BAIXAS: hook explicado na primeira ocorrência, eco com o `AGENTS.md` reduzido, Replit "segundo o relato do usuário", conflito de interesse do estudo da Anthropic, "oito, contando a 9", descrição sem "um engenheiro" ao lado de "deste site".
