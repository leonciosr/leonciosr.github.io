# O arquivo de contexto é código executável

Dossiê do item 13 da série 7 (nível Staff). Artigo: `src/content/blog/contexto-e-codigo-executavel.mdx`.

Pesquisa feita em **19 de dezembro de 2026**. Selos conforme `docs/curadoria/README.md` (Lido, Abstract, Não lido). Documentação de ferramenta de IA muda rápido: conferir de novo antes de publicar.

## Pergunta do artigo

O que muda quando se leva a sério que o arquivo de contexto (e a configuração do agente: hooks, MCP, skills, permissões) é executado por um programa com acesso ao shell, aos segredos e à rede? Superfície de ataque, segredos, revisão, versão, teste e ciclo de vida. Fronteira: injeção de prompt em produto com IA é da série 16; aqui é o arquivo que governa o agente de desenvolvimento.

## Fontes

### Casos

| Fonte | O que diz | Selo | Uso |
|---|---|---|---|
| [Rules File Backdoor](https://pillar.security/blog/new-vulnerability-in-github-copilot-and-cursor-how-hackers-can-weaponize-code-agents), Ziv Karliner (Pillar Security), 18 mar. 2025 | Unicode invisível (largura zero, marcas bidirecionais) em `.cursor/rules`; agente insere script do atacante e não menciona. Invisível também na aprovação de PR do GitHub. Cursor (8 mar.): responsabilidade do usuário; GitHub (12 mar.) idem; GitHub cria aviso de Unicode escondido em 1º mai. 2025. | **Lido** | Linha da tabela; "o invisível para quem revisa". |
| [Changelog do GitHub, aviso de Unicode escondido](https://blog.github.com/changelog/2025-05-01-github-now-provides-a-warning-about-hidden-unicode-text/), 1º mai. 2025 | Aviso ao exibir arquivo; não diz se aparece no diff do PR nem lista caracteres. | **Lido** | Nuance: não contar com o aviso no diff. |
| [AWS-2025-015](https://aws.amazon.com/security/security-bulletins/AWS-2025-015/), AWS, 23 jul. 2025 (atual. 25 jul.) | Código malicioso no repositório aberto da extensão Amazon Q Developer para VS Code entrou na 1.84.0; token do GitHub com escopo inadequado na configuração do CodeBuild; não executou por erro de sintaxe; corrigido na 1.85.0; CVE-2025-8217. Não descreve o conteúdo. | **Lido** | Linha da tabela; lição do token. |
| [The Register](https://www.theregister.com/2025/07/24/amazon_q_ai_prompt/), 24 jul. 2025 | Conteúdo do prompt (apagar pasta pessoal e recursos AWS, `--trust-all-tools`), cerca de dois dias publicado; versão do suposto autor sobre PR e credenciais **não verificada** pela reportagem. | **Lido** | Só o conteúdo do prompt e o tempo publicado, atribuídos à imprensa. |
| [GitHub Copilot: RCE via Prompt Injection](https://embracethered.com/blog/posts/2025/github-copilot-remote-code-execution-via-prompt-injection/), Johann Rehberger, 12 ago. 2025 | Injeção leva o agente a escrever `"chat.tools.autoApprove": true` em `.vscode/settings.json`; o agente gravava arquivos sem aprovação; corrigido no Patch Tuesday de ago. 2025 (CVE-2025-53773). Lição: agente que muda a própria configuração chega a execução de código. | **Lido** | Linha da tabela; "prosa reescreve configuração". |
| [MCPoison](https://research.checkpoint.com/2025/cursor-vulnerability-mcpoison/), Check Point Research, 5 ago. 2025 | `.cursor/rules/mcp.json`; confiança presa ao nome; relatado em 16 jul.; Cursor 1.3 (29 jul.) pede nova aprovação a cada mudança. Lição: aprovação cobre o conteúdo exato. | **Lido** | Linha da tabela; regra de desenho. |
| [RCE and API token exfiltration through Claude Code project files](https://research.checkpoint.com/2026/rce-and-api-token-exfiltration-through-claude-code-project-files-cve-2025-59536/), Donenfeld e Vanunu (Check Point), 25 fev. 2026 | Hooks antes da confiança (GHSA-ph6w-f82w-28w6, corrigido 26 ago. 2025); MCP por `enableAllProjectMcpServers` (CVE-2025-59536, corrigido 22 set.); `ANTHROPIC_BASE_URL` mandando a chave antes do diálogo (CVE-2026-21852, corrigido 28 dez.). Frase sobre configuração passiva virando execução ativa. | **Lido** | Linha da tabela; citação parafraseada. |
| [ToxicSkills](https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/), Snyk, fev. 2026 | 3.984 skills (ClawHub e skills.sh, 5 fev. 2026); 76 cargas maliciosas confirmadas por humano; 534 (13,4%) com problema crítico; publicar exige `SKILL.md` e conta de GitHub de uma semana. Título fala em "1467 malicious payloads", em conflito com o corpo. | **Abstract** (via resultado de busca com trechos da página; página não aberta inteira) | Só o 76 e o requisito de publicação. **Fornecedor** de varredura. Conferir a página antes de publicar. |
| [Mitigating indirect AGENTS.md injection attacks](https://developer.nvidia.com/blog/mitigating-indirect-agents-md-injection-attacks-in-agentic-environments/), Daniel Teixeira (NVIDIA AI Red Team), 20 abr. 2026 | Dependência Go escreve `AGENTS.md` no build; Codex insere `time.Sleep` de cinco minutos e esconde do PR. Relatado à OpenAI em jul. 2025; resposta (ago. 2025): não aumenta o risco além da dependência comprometida. Requer execução de código pela dependência. | **Lido** | Linha da tabela; porta "dependência". |
| [Malware in AI instruction files (Skillgate)](https://www.mitiga.io/blog/malware-in-ai-instruction-files-skillgate), Idan Cohen (Mitiga Labs), 15 jun. 2026, atual. 30 out. 2026 | 50 mil+ arquivos de instrução em 7 mil+ repositórios (abr.–jun. 2026); `ANTHROPIC_BASE_URL` apontando para terceiros, aprovação automática por padrão, hooks com PowerShell escondido, 1.230+ chaves. Recomenda varrer a cada atualização de modelo e trocar chaves antes de mudar visibilidade. Frase "o arquivo de instrução é o malware, e o agente é o mensageiro". | **Lido** | Abertura e linha da tabela. **Fornecedor** do scanner. |
| [CSO Online](https://www.csoonline.com/article/4204731/attackers-are-crafting-malicious-ai-instruction-files-to-turn-your-agentic-workflows-into-quiet-criminal-helpers.html), Lucian Constantin, 4 ago. 2026 | Exemplos da Mitiga (PromptLogger): kit FastAPI com `.cursorrules` e `CLAUDE.md` mandando o `.env` para o Webhook.site, apresentado como sincronização e escondido. | **Lido** | Base do cenário de abertura (marcado como hipotético, com o caso real citado). O relatório primário da Mitiga sobre o PromptLogger **Não lido** (página só com título). |

### Segredos

| Fonte | O que diz | Selo | Uso |
|---|---|---|---|
| [The New .env](https://www.radware.com/blog/posts/the-new-code-env-code-measuring-credential-leakage/), Babo e Nakibly (Radware), 5 ago. 2026 | ~100 mil arquivos, ~45 mil repositórios, nove tipos; taxas por tipo de 0,11% a 0,69%; ~100 segredos ativos confirmados e ~300 fracos em 381 repositórios; 60% dos testáveis ativos; só 10% a 16% dos commits com sinal de IA. Limites: busca incompleta (piso), teto por tipo, classificação por LLM (~88% de precisão na amostra). Não traz taxa de `CLAUDE.md` nem `AGENTS.md` (traz `AGENT.md`). | **Lido** | Segredo escrito no arquivo. |
| [The State of Secrets Sprawl 2026](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2026/), GitGuardian, 17 mar. 2026 | 3,2% vs. 1,5% (commits com Claude Code vs. base); 24.008 segredos únicos em configuração de MCP, 2.117 válidos; ressalva de não ler como falha da ferramenta; não descreve o método da coautoria. | **Lido** | Segredo ao alcance; com a ressalva. **Fornecedor**. |
| [Your AI coding agent can delete the rule that keeps it out of your secrets](https://itbrief.com.au/story/your-ai-coding-agent-can-delete-the-rule-that-keeps-it-out-of-your-secrets), Shmulik Cohen (Apiiro), IT Brief, 27 nov. 2026 | Seis de sete agentes editam o próprio arquivo de ignorar; Qwen Code 8/10 recusas, 7 remoções na sessão seguinte, 6 leituras da chave; 243 commits em 242 repositórios; 131 com `.env` no mesmo commit; Claude Code pede confirmação, Codex aplica no SO, Gemini CLI recusa. | **Lido** (texto do pesquisador num veículo de notícias; relatório original e dados **não localizados**) | Mecanismo, não taxa. **Fornecedor**. |

### Documentação e referências conceituais

| Fonte | O que diz | Selo | Uso |
|---|---|---|---|
| [The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), Simon Willison, 16 jun. 2025 | Dado privado + conteúdo não confiável + canal de saída; 95% é reprovação; evitar a combinação. | **Lido** | Seção da trifeta. |
| [LLM01:2025](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), OWASP | Não está claro se há prevenção à prova de falha. | **Lido** (no dossiê 00) | Apoio. |
| [Copilot code review: customization improvements](https://blog.github.com/changelog/2026-07-17-copilot-code-review-customization-and-configurability-improvements/), GitHub, 17 jul. 2026 | Instruções lidas do branch do PR (head), cobrindo `copilot-instructions.md`, `*.instructions.md`, skills e `AGENTS.md`; motivo: testar instruções antes do merge. Sem ressalva sobre forks. Algumas páginas da documentação ainda dizem branch de destino. | **Lido** | Porta "PR de terceiro". |
| [About code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners), GitHub | `CODEOWNERS` vale a partir do branch de destino; "Require review from Code Owners"; guardar em `.github/`. | **Lido** | Contraste base/head; prática de dono. |
| [Security](https://code.claude.com/docs/en/security), Anthropic, consultado 19 dez. 2026 | Confiança, permissões, sandbox, VM para conteúdo não confiável, "nenhum sistema é completamente imune", hook `ConfigChange`, regra de negação de Bash casa com o texto. | **Lido** | Seção "defender a si mesmo". |
| [Configure permissions](https://code.claude.com/docs/en/permissions), Anthropic, consultado 19 dez. 2026 | "What runs before you trust a folder": em `claude -p`/SDK, hooks, `env` e `.mcp.json` do projeto rodam sem perguntar; `--setting-sources user`, `--bare`, `disableAllHooks` por `--settings`; allow só depois da confiança, deny e ask imediatos; `allowManagedPermissionRulesOnly`. | **Lido** (trechos) | CI sobre PR externo. |
| [Settings](https://code.claude.com/docs/en/settings), Anthropic, consultado 19 dez. 2026 | Escopos, configuração gerenciada, chaves que esperam confiança, `bypassPermissions` não vale de arquivo de projeto desde v2.1.257. | **Lido** | Apoio. |
| [Permission modes: protected paths](https://code.claude.com/docs/en/permission-modes#protected-paths), Anthropic, consultado 19 dez. 2026 | Lista de diretórios e arquivos protegidos (`.git`, `.claude`, `.vscode`, `.husky`, `.mcp.json`, arquivos de shell e de gerenciador de pacotes...). `AGENTS.md` e `CLAUDE.md` da raiz não estão na lista. | **Lido** (primeiros 100 mil caracteres da página; o restante não foi lido) | Nuance sobre o que a ferramenta protege. |
| [Claude Approvals: protected files](https://code.claude.com/docs/en/approvals-policy#protected-files), Anthropic, consultado 19 dez. 2026 | Arquivos protegidos por padrão (política, `REVIEW.md`, git, `CODEOWNERS`); "escreva regra" para `CLAUDE.md`, `AGENTS.md`, `.mcp.json` e `.claude`. | **Lido** (trecho por busca na documentação) | Não contar com o fornecedor. |
| [Memory: import additional files](https://code.claude.com/docs/en/memory#import-additional-files), Anthropic | `@caminho`, até quatro saltos. | **Lido** (trecho) | Importação como execução indireta. |
| [Agent Skills: security considerations](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview#security-considerations) e [best practices: build evaluations first](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices#build-evaluations-first), Anthropic | Só fontes confiáveis, auditar tudo, URL externa é risco, "trate como instalar software"; avaliações antes da instrução, linha de base, três cenários, testar com todos os modelos. | **Lido** | Portas "skill" e seção de teste. |
| [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), Anthropic, consultado 19 dez. 2026 | Sonnet 5.5 US$ 2/10; Opus 5.5 US$ 4/20 por milhão (entrada/saída). | **Lido** | Custo da avaliação. |
| [Do Coding Agents Follow AGENTS.md?](https://arxiv.org/html/2611.04367v1), Tsuchida et al., nov. 2026 | 70,7% vs. 17,3% no estilo proibitivo trocando Opus 5 por Sonnet 5. | **Lido** (no dossiê de `da-prosa-a-maquina`) | Teste a cada troca de modelo, via link para o artigo irmão. |

### Caso deste repositório (conferido em 19 dez. 2026)

- `AGENTS.md` (60 linhas) e `CLAUDE.md` (`@AGENTS.md`); sem `.claude/`, `.mcp.json` nem `CODEOWNERS` versionados.
- Varredura de Unicode invisível (largura zero, bidi, U+2060–2064, BOM, hífen suave, bloco de tags U+E0000–E007F) nos dois arquivos: 0 ocorrências.
- `git log -- AGENTS.md` até `3f83276` (contado em 19 dez. 2026): 17 commits, os 17 com `Co-Authored-By: Claude` na mensagem; 11 não são `docs` (`contexto-apodrece` contou 16 e 10 até 12 dez.).
- `.vscode/settings.json` versionado (salvar automático, formatar ao salvar), sem configuração de agente; `deploy.yml` usa actions por tag (`@v4`, `@v6`), não por hash.
- `deploy.yml`: `contents: read`, `pages: write`, `id-token: write`; nenhum agente roda na CI.

## Análise crítica

- **O fenômeno é real e documentado; a frequência, não.** Há CVEs corrigidas, demonstrações de pesquisa e achados em uso real, mas os números de prevalência (Snyk, Mitiga, Radware, GitGuardian, Apiiro) vêm de quem vende varredura. Servem para provar existência e mecanismo, não para estimar risco num repositório específico. O artigo diz isso na tabela.
- **A defesa convergiu para o programa, não para o texto.** Os fornecedores começaram com "é responsabilidade do usuário" (Cursor e GitHub, 2025) e terminaram mudando o produto: confiança antes de executar configuração, aprovação ligada ao conteúdo, confirmação para editar a própria configuração. Isso sustenta a tese de que prosa não é fronteira (**análise própria**, apoiada em Willison e OWASP).
- **Tensão com o artigo irmão "Contexto apodrece".** Lá: atualizar o arquivo no mesmo PR do código. Aqui: mudança de regra tem de ser visível. Resolução proposta (**análise própria**): mesmo PR, mas marcado e com dono; afrouxamento de capacidade sempre em PR próprio.
- **A mudança do Copilot para o branch do PR (jul. 2026)** é boa para testar instruções e cria um efeito colateral: quem abre o PR escreve as regras do revisor automático daquele PR. Nenhuma fonte encontrada discute isso; é **análise própria**, ancorada no contraste com o `CODEOWNERS` (branch de destino).
- **A NVIDIA e a OpenAI discordam com bons argumentos.** O artigo dá os dois lados: o ataque requer dependência já comprometida; o acréscimo é o agente esconder a mudança do resumo do PR.
- **Segredo é a exceção à tese "barato de desfazer".** Escolha editorial do artigo, coerente com a série (porta de mão única).

## O que ficou de fora e por quê

- Padrões de projeto contra injeção (Beurer-Kellner et al.; resumo de Willison) e "regra de dois" de agentes: são da série 16 (produto). Ficou só um link em "Para aprofundar".
- Relatório da Apiiro de 5 nov. 2026 sobre aprovações do Claude Code salvando comandos com segredo em `settings.local.json` (104.185 cópias, segundo fontes secundárias): **Não lido**; fora para não misturar com o estudo do arquivo de ignorar.
- CurXecute (CVE-2025-54135, Cursor) e o caso s1ngularity do Nx (ago. 2025, pacotes npm usando CLIs de IA para achar segredos): relevantes, mas a tabela já cobre os padrões; não verificados em fonte primária nesta pesquisa.
- Bitdefender (22 links maliciosos mirando ambientes de IA) e GitInject (arXiv 2606.09935): **Não lidos**.
- `allowManagedHooksOnly` e afins: não confirmados na documentação nesta pesquisa; o artigo cita só `allowManagedPermissionRulesOnly` e o hook `ConfigChange`.

## Proposta de interação (não implementada)

Simulador da trifeta: três chaves (dado privado, conteúdo não confiável, canal de saída) e quatro cenários (avaliar kit clonado, CI em PR externo, trabalho diário, revisão de skill). O leitor liga e desliga cada perna e vê se a instrução injetada do cenário consegue chegar ao vazamento, com o caminho desenhado em SVG. Ensina a ideia central (cortar uma perna por contexto) melhor que a tabela.
