# Dossiê: Modelagem de ameaças em 45 minutos: achar o caminho do estrago antes do código

Série 22, artigo 7 (Staff), fechamento da série. Slug: `modelagem-de-ameacas-em-45-minutos`. Pesquisa feita em 19/12/2026. Parte do mapa em `00-referencias.md` (seção 6) e acrescenta fontes de 2025 e 2026, os casos públicos e as ferramentas.

## Pergunta e tese

**Pergunta:** como encaixar uma revisão de ameaças curta, reproduzível e de alto retorno no ritmo normal de engenharia, sem depender de especialista em cada sprint e sem gerar planilhas que ninguém lê?

**Tese:** a modelagem de ameaças vale pelo caminho do estrago que ela desenha (do ponto de entrada ao ativo que importa), não pela lista de ameaças que ela produz. Quarenta e cinco minutos numa revisão de desenho, com diagrama de fluxo e fronteiras de confiança, STRIDE como checklist nas travessias de fronteira e uma decisão registrada sobre qual controle corta o caminho, acham as fronteiras furadas que os seis artigos anteriores da série descreveram. O resto (planilha de 200 linhas, nota numérica de risco, ferramenta que gera ameaças sozinha) é ritual.

## Fontes

| Tema | Fonte | O que sustenta | Selo |
|---|---|---|---|
| Quatro perguntas, valores, princípios, padrões e antipadrões | [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/) (lançado em novembro de 2020, segundo o blog de Shostack e a imprensa; a página não traz data) | As quatro perguntas; valores ("cultura de achar e corrigir problemas de desenho" acima de conformidade de checklist; pessoas e colaboração acima de processos e ferramentas; refinamento contínuo acima de entrega única); antipadrões Hero Threat Modeler, Admiration for the Problem, Tendency to Overfocus, Perfect Representation. | Lido (página); Abstract (data) |
| Quatro perguntas e leveza | [Shostack, Threat Modeling resources](https://shostack.org/resources/threat-modeling) | "Shostack's Four Question Framework"; modelagem pode ser tão simples quanto fazer as quatro perguntas; começar "fast and cheap" é sensato; STRIDE como forma de responder "o que pode dar errado". | Lido |
| Métodos leves | Shostack, [Fast, Cheap and Good: Lightweight Methods Are Undervalued](https://arxiv.org/abs/2301.03593) (arXiv, dez. 2022; IEEE S&P Magazine como "Nothing Is Good Enough") | Métodos rápidos e baratos são subvalorizados; critérios para avaliá-los. | Abstract |
| Livro | Adam Shostack, *Threat Modeling: Designing for Security* (Wiley, 2014) | Marco histórico das quatro perguntas e do STRIDE aplicado a DFD. | Não lido |
| Guia OWASP | [OWASP Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) | Quatro perguntas como quatro etapas; DFD com fronteiras de confiança, fluxos, armazenamentos, processos e entidades externas; STRIDE com a propriedade violada por letra; ranking idealmente por probabilidade × impacto, mas difícil de estimar e ignora esforço de correção; modelo mantido junto com o sistema; alternativas (LINDDUN, PASTA, árvores de ataque) e aviso contra técnica a mais só para parecer completo. Não define gatilhos específicos de atualização (o mapa da série dizia que sim; corrigido). | Lido |
| Roteiro cronometrado | [Mozilla Rapid Risk Assessment](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html) | ~30 min (reservar 60; passar de 60 é falha); 1 min metadados, 5 notas, 5 a 10 dicionário de dados, 5 a 10 cenários, 5 recomendações; 1 ou 2 pessoas técnicas, no máximo 4 ou 5, a maioria um a um; cortar discussão de controle que passe de 1 min; não avalia probabilidade ("muito difícil"); impacto LOW a MAXIMUM em reputação, produtividade e finanças; HIGH ou MAXIMUM pede modelo completo e teste de invasão. | Lido |
| Modelagem ágil | Jim Gumbley e Gayathri Mohan, [Threat Modeling Guide for Software Teams](https://martinfowler.com/articles/agile-threat-modelling.html), martinfowler.com, 20/5/2025 | Sessões rápidas de 15 a 30 min por funcionalidade; oficinas de plataforma de 90 min; diagrama preparado antes; não debater se a ideia é ameaça durante o levantamento; saída vira itens de backlog marcados como segurança; "little and often". | Lido |
| OWASP LLM 2025 | [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/) | LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM06 Excessive Agency, LLM07 System Prompt Leakage, LLM08 Vector and Embedding Weaknesses (lista completa conferida). | Lido |
| OWASP agentes 2026 | [OWASP Top 10 for Agentic Applications 2026](https://genai.owasp.org/top-10-for-agentic-applications-2026/) (publicado em 9/12/2025) | ASI01 Agent Goal Hijack a ASI10 Rogue Agents (lista completa conferida). | Lido |
| Midnight Blizzard | [Microsoft, guidance for responders](https://www.microsoft.com/en-us/security/blog/2024/01/25/midnight-blizzard-guidance-for-responders-on-nation-state-attack/), 25/1/2024 | Detecção em 12/1/2024; password spray contra conta de locatário de teste legado, não produtivo, sem MFA; aplicativo OAuth de teste legado com acesso elevado ao ambiente corporativo; novos aplicativos OAuth; papel `full_access_as_app` do Exchange Online; e-mails corporativos. | Lido |
| Microsoft depois | [SFI, progresso de setembro de 2024](https://www.microsoft.com/en-us/security/blog/2024/09/23/securing-our-future-september-2024-progress-update-on-microsofts-secure-future-initiative-sfi/) | 730 mil aplicativos sem uso eliminados; 5,75 milhões de locatários inativos eliminados; sistema novo para criar locatários de teste com padrões seguros e ciclo de vida imposto. Números autodeclarados. | Lido |
| Snowflake / UNC5537 | [Mandiant, UNC5537](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion), 10/6/2024 | ~165 organizações notificadas; credenciais de infostealers desde novembro de 2020; pelo menos 79,7% das contas usadas com exposição prévia; três fatores (sem MFA, credencial não girada por anos, sem lista de redes permitidas); notebooks de contratados usados para atividades pessoais; sem evidência de invasão do ambiente corporativo da Snowflake. | Lido |
| Snowflake depois | [Snowflake docs, deprecation of single-factor password sign-ins](https://docs.snowflake.com/en/user-guide/security-mfa-rollout) | Fase 1 (set. 2025 a jan. 2026) MFA no Snowsight; fase 2 (mai. a jul. 2026) novos usuários humanos; fase 3 (ago. a out. 2026) humanos sem senha sozinha e não humanos sem senha; datas por conta. | Lido |
| GitHub MCP | [Invariant Labs, GitHub MCP exploited](https://invariantlabs.ai/blog/mcp-github-vulnerability), 26/5/2025 | Issue maliciosa em repositório público; agente (Claude 4 Opus no Claude Desktop) lê, puxa dados de repositório privado e publica num PR público; autores: problema de arquitetura do sistema de agentes, não bug do código do servidor; confirmação por chamada existia, "Always Allow" a desliga; mitigação: um repositório por sessão. | Lido |
| GitHub depois | [GitHub changelog, 10/12/2025](https://github.blog/changelog/2025-12-10-the-github-mcp-server-adds-support-for-tool-specific-configuration-and-more/) | Modo lockdown: restringe conteúdo de quem não tem push em repositórios públicos; privados não afetados; leituras unitárias dão erro, listagens filtram. | Lido |
| Supabase MCP | [General Analysis, Supabase MCP](https://www.generalanalysis.com/blog/supabase-mcp-blog), demo de 8/7/2025, orientação revista em 21/10/2026 | Agente do Cursor com `service_role` (ignora RLS) lendo chamado com instruções escondidas; copia `integration_tokens` para o fio do chamado; dado de teste; mitigação: `project_ref`, `read_only`, `features`, revisão manual das chamadas; filtro de injeção não concede nem retira permissão. | Lido |
| Threat Dragon | [OWASP Threat Dragon](https://owasp.org/www-project-threat-dragon/) | Production Project; v2.6.2; desktop ou web auto-hospedado; STRIDE, LINDDUN, CIA, DIE, PLOT4ai; Apache 2.0; motor de regras que gera ameaças e mitigações. | Lido |
| Ferramentas Microsoft | [Microsoft threat modeling tools](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool) (atualizada em 24/11/2026) e [Getting started TMT](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-getting-started) | TMT: Windows, download gratuito, geração de ameaças STRIDE a partir do DFD; SecureDesignStudio: aberto (MIT), no navegador, Windows/macOS/Linux, segurança e privacidade na mesma revisão, sem versões etiquetadas. | Lido |

## Casos públicos (os seis pontos por caso)

### Midnight Blizzard (Microsoft, janeiro de 2024)
1. **Limite que quebrou:** uma conta de teste sem MFA e um aplicativo OAuth de teste legado com acesso elevado ao ambiente corporativo; nenhum número de volume publicado.
2. **Alternativas descartadas:** não públicas.
3. **Preço aceito depois:** ciclo de vida de aplicativos e locatários imposto (730 mil apps e 5,75 milhões de locatários eliminados, autodeclarado).
4. **Como provaram:** não público.
5. **O que mudou:** sistema novo para criar locatários de teste com padrões seguros e prazo de vida.
6. **Time enxuto:** inventário de integrações OAuth com acesso a produção (Workspace, GitHub, Slack), dono e validade; ambiente de teste sem aresta para produção.

### Snowflake / UNC5537 (2024)
1. **Limite:** ~165 organizações; ≥79,7% das contas com exposição prévia; credenciais desde 2020.
2. **Alternativas:** não se aplica (falha de configuração dos clientes, segundo a Mandiant).
3. **Preço aceito:** a Snowflake impôs MFA em fases até out. 2026; senha deixa de valer para contas não humanas.
4. **Como provaram:** fases por conta, com datas no hub de autenticação.
5. **O que mudou:** de opção do cliente a obrigação da plataforma em dois anos.
6. **Time enxuto:** o warehouse e a ferramenta de BI são ativos que costumam ficar fora do diagrama; o notebook do contratado é entidade externa.

### GitHub MCP (maio de 2025) e Supabase MCP (julho de 2025)
1. **Limite:** uma sessão de agente com leitura de conteúdo público e escrita pública ao mesmo tempo que acesso privado; `service_role` acima do RLS.
2. **Alternativas:** os pesquisadores descartam correção no código do servidor; o problema é de composição.
3. **Preço:** um repositório por sessão, modo somente leitura, revisão manual de chamadas.
4. **Como provaram:** demonstração com dado fictício (Supabase) e repositório de demonstração (GitHub).
5. **O que mudou:** GitHub lança modo lockdown em dez. 2025.
6. **Time enxuto:** desenhar a janela de contexto como fronteira; nenhuma sessão com as três pernas.

## Análise crítica

- **Fontes de modelagem são de praticantes que vendem treinamento ou ferramenta** (Shostack, IriusRisk, Thoughtworks). O Manifesto é deliberadamente agnóstico; o artigo usa o Manifesto e a OWASP como espinha e Mozilla como o roteiro mais concreto e mais antigo (sem data na página).
- **Ninguém mede o retorno da modelagem com dado público.** O artigo não promete redução de incidentes; usa os casos como "o caminho estava num diagrama possível", sem afirmar que as empresas não modelaram.
- **O mapa da série dizia que o cheat sheet da OWASP define gatilhos de atualização.** A página lida não define; os gatilhos do artigo são proposta própria.
- **Probabilidade × impacto:** a OWASP recomenda o produto e admite que ambos são difíceis de estimar; a Mozilla nem avalia probabilidade. O artigo propõe ordem qualitativa e uma regra de corte própria, marcada como tal.
- **Ferramentas que geram ameaças automaticamente** (TMT, Threat Dragon) produzem listas longas; a triagem vira o trabalho. O artigo trata como opção de degrau, não como ponto de partida.

## O que fica fora

- PASTA, OCTAVE, árvores de ataque em detalhe; LINDDUN só como lente de privacidade citada.
- Mecânica da injeção de prompt e da trifeta (Série 16 e `contexto-e-codigo-executavel`).
- Teste de invasão e red team.

## Correções após a rodada 1 (19/12/2026)

Aplicadas:
- **A1:** conta do checklist refeita: 10 a 15 s por pergunta, cerca de 1 min por travessia, 4 a 7 min no total, a primeira metade dos 15 min de "o que pode dar errado?".
- **A2:** cronograma da Snowflake descrito como estimado e sujeito a mudança, com data por conta e prorrogação; a ligação com a UNC5537 marcada como leitura própria (a página não a faz).
- **A3:** regra de leitura do diagrama de IA ganhou a perna "ferramenta que age com poder" (estornar, apagar, publicar), cobrindo o assistente da abertura; parágrafos finais de GitHub/Supabase ajustados ("uma das pernas", "agem com poder").
- **M1:** linha de autorização na tabela de abertura passa a ser uma seta (cache respondendo no lugar do motor), coerente com "nenhuma ameaça mora numa caixa".
- **M2:** oficina de 90 min de Gumbley e Mohan descrita como escopo entre times, focada em componentes críticos.
- **M3:** Mozilla: discussão de mais de 1 min sobre mitigação como sinal de alerta, controles depois dos impactos, facilitador assertivo.
- **M4:** a pergunta de privacidade pega restauração e log; o prompt em outra região fica na letra I.
- **M5:** custo estimado (marcado como meu) no degrau de escala; regra de corte com saída por aceite escrito e definição de impacto máximo pela escala da Mozilla; catálogo pode começar numa página do repositório.
- **M6:** diagrama pronto antes da sessão marcado como escolha minha (Gumbley e Mohan desenham na lousa nas sessões rápidas).
- **M7:** afirmações sobre warehouse fora da revisão marcadas como observação própria.
- **M8:** modo lockdown do GitHub descrito como opcional, ligado por configuração.
- **M9:** jargão explicado (locatário, OAuth, Exchange Online, WAF, OWASP, CI).
- **Baixas:** frase "o limite que quebrou não foi de volume" variada; nota de que a Invariant vende ferramentas; Supabase revista sem reexecutar a demonstração; LLM07 restrito ao vazamento do prompt de sistema; repúdio como responsabilização (*accounting*, termo da OWASP); nota do Manifesto sobre várias representações.

Recusadas:
- **Caixa sólida do passo 5 sobre a seta agente→estorno:** mantida de propósito (o controle fica em cima do caminho); conferir no `dev`.
- **Livro de Shostack:** sem mudança; já está marcado como marco e não lido.
