# Dossiê: Quando um agente age pelo usuário: delegação, escopo curto e auditoria

Série 22 (*Segurança, Autorização e Privacidade na Arquitetura*), Artigo 3. Nível: **Staff**.
Complementa a seção 3 de [00-referencias.md](./00-referencias.md) e dá continuidade direta ao Artigo 2 ([autorizacao-distribuida-rbac-abac-e-zanzibar.mdx](../../../src/content/blog/autorizacao-distribuida-rbac-abac-e-zanzibar.mdx)). Pesquisa atualizada em **15 de dezembro de 2026**.

---

## 1. Escopo

- **Pergunta que o artigo responde:** quando um agente de IA chama ferramentas, servidores MCP e APIs internas para cumprir um pedido humano, como garantir estruturalmente que ele nunca exerça mais poder do que o usuário solicitante (nem do que a tarefa exige), não caia no problema do substituto confundido (*confused deputy*), exija aprovação humana fora do modelo para ações irreversíveis e deixe um rastro irrefutável de quem pediu e qual agente executou?
- **O que fica de fora (Filtro Staff 2027):**
  - **Zero código-fonte:** nenhum bloco de código (`` ``` ``), JSON literal, SQL ou sintaxe de programação no artigo. A mecânica de troca de tokens, interseção de permissões, confirmação fora da banda e auditoria entra em prosa técnica, tabelas comparativas e `<StepDiagram>`.
  - **Zero básico 101:** nada de explicar o que é um *bearer token*, um fluxo básico de login OAuth ou o que faz um LLM chamar funções (*tool calling*).
  - **Zero invasão de outras séries:** o mecanismo de ataque por *prompt injection* e a "trifeta letal" (dados privados + conteúdo não confiável + saída externa) pertencem à Série 16 (*System Design na Era da IA*); autenticação de parceiros na borda (*API keys*/HMAC) fica na Série 11; identidade entre serviços comuns sem delegação humana (SPIFFE/mTLS) fica no Artigo 4 desta mesma Série 22. Aqui o foco é **identidade delegada de usuário para agente, atenuação de escopo por tarefa, aprovação *step-up* fora do modelo e auditoria dupla**.

---

## 2. Tese em uma frase (visão Staff)

**Dar uma credencial de serviço compartilhada ou repassar o token bruto do usuário para um agente de IA ressuscita o *confused deputy* de 1988 em escala autônoma — só que agora qualquer e-mail, repositório ou ticket contaminado opera as ferramentas da empresa; delegação segura exige interseção estrita (`usuário ∩ agente ∩ tarefa`) via troca explícita de token (`sub` + `act`), vida curta amarrada à tarefa, confirmação humana determinística fora da janela do modelo e trilha dupla de auditoria.**

---

## 3. Aplicação do protocolo das 6 perguntas (evidências 2024–2026 e marco histórico)

1. **Qual limite quebrou — e quais falhas reais de 2025–2026 provam o risco?**
   - **Marco fundador histórico (Norm Hardy, 1988):** no artigo *The Confused Deputy*, Hardy descreveu um compilador com privilégio de escrita no arquivo de cobrança `(SYSX)BILL` que aceitava o caminho de saída informado pelo usuário: ao misturar a autoridade própria do programa com a intenção de quem o chamava, um usuário sem permissão conseguia sobrescrever o arquivo protegido.
   - **No ecossistema agêntico de 2025–2026:** ao contrário de código determinístico, um LLM mistura instruções de sistema e dados não confiáveis na mesma janela de contexto. Em 2025, divulgações públicas como **CVE-2025-32711 ("EchoLeak")** no Microsoft 365 Copilot (injeção indireta *zero-click* via e-mail levando à exfiltração de contexto corporativo autorizado para o usuário) e **CVE-2025-53773** no GitHub Copilot / Visual Studio (injeção em arquivo/repositório alterando configuração local para liberar execução de comandos sem aprovação) mostraram na prática o que acontece quando um agente atua como deputado com agência ampla e separação fraca entre dados e autoridade.
   - **Classificação OWASP 2026 (corrigida em 19/12/2026):** o post de lançamento da OWASP (9/12/2025) cita o EchoLeak em **ASI01 (*Agent Goal Hijack*)**. Categorias usadas no artigo: **ASI02 (*Tool Misuse and Exploitation*)**, **ASI03 (*Identity and Privilege Abuse*, sem "Agent" no nome oficial; credenciais herdadas ou repassadas)** e **ASI09 (*Human-Agent Trust Exploitation*)** quando o próprio agente convence o humano a aprovar uma ação perigosa.
2. **Quais alternativas foram descartadas e por quê?**
   - **Conta de serviço superpoderosa (*god-mode service account*) filtrada por prompt ou `if` na aplicação:** um único desvio de contexto ou erro do orquestrador permite que o agente opere dados de outros usuários e apaga dos logs quem originou a ação.
   - **Repasse bruto do token do usuário (*token passthrough*):** pegar o `access_token` recebido pela aplicação e reencaminhá-lo sem troca a múltiplos servidores MCP ou APIs internas. A especificação de autorização do **Model Context Protocol (MCP)** proíbe explicitamente o *token passthrough*: ele quebra a validação de audiência (`aud`, RFC 8707), transforma um servidor de ferramenta comprometido em portador de acesso universal a todas as outras APIs do usuário e apaga o rastro de qual intermediário agiu.
   - **Personificação (*impersonation*) sem ator explícito:** emitir um token novo em que o agente *é* o usuário (`sub = usuária`, sem `act`). Para a API de destino e para a auditoria, uma exclusão disparada por alucinação ou loop do agente fica indistinguível de um clique humano intencional.
   - **Confirmação "no chat" gerada ou interpretada pelo próprio LLM:** perguntar "Posso apagar a base?" dentro da conversa e deixar o modelo interpretar "pode" ou simular a aprovação via prompt injection falha diante de **ASI09** e de desvios de fluxo dentro da mesma janela de contexto.
3. **Qual preço novo aceitaram pagar?**
   - **Latência e acoplamento ao servidor de autorização na troca de token:** cada salto relevante (*usuário → orquestrador → subagente/servidor MCP*) passa a exigir troca explícita (**RFC 8693**) ou emissão de credencial efêmera com escopo atenuado, exigindo cache cuidadoso apenas quando o escopo/audiência são idênticos e nunca entre usuários distintos.
   - **Fricção controlada nos fluxos assíncronos (*step-up*):** exigir aprovação determinística fora da banda (como **RFC 9470** + **OpenID CIBA** + **RAR / RFC 9396**) interrompe a autonomia contínua do agente quando uma tarefa toca ações destrutivas ou financeiras, exigindo projeto de estado pausável (*workflow* que aguarda aprovação e vence rápido).
   - **Evolução de contratos nas APIs internas:** servidores de recursos downstream precisam passar a validar `aud` estrita, respeitar restrições finas (escopos/RAR) e registrar tanto `sub` quanto `act` nos logs de auditoria.
4. **Como provar antes de apostar em produção?**
   - **Modo sombra de delegação e interseção:** antes de bloquear ferramentas, rodar um proxy ou gateway de ferramentas que computa a interseção `usuário ∩ agente ∩ tarefa` em paralelo à credencial legada e registra quais chamadas de ferramenta teriam sido negadas por excesso de escopo, audiência errada ou ausência de `act`.
   - **Simulação de injeção indireta e *red team* determinístico em homologação:** alimentar o agente com documentos, e-mails e tickets contendo instruções adversárias para provar que a camada determinística (Token Exchange + gateway MCP + trava de *step-up*) barra a execução mesmo quando o modelo "tenta" obedecer ao ataque.
   - **Teste de janela pós-revogação:** revogar a sessão do usuário ou desligar a tarefa no meio de um fluxo multi-etapas e verificar em quanto tempo o token de tarefa do agente deixa de funcionar nas APIs de destino.
5. **O que mudou entre 2024 e 2026?**
   - **Consolidação do ecossistema MCP (2025–2026):** a especificação de autorização do MCP (desde `2025-06-18`; revisão vigente `2026-07-28`, lida em 19/12/2026, que também depreciou o DCR e adicionou validação de `iss` pela RFC 9207) passou a tratar servidores MCP como *Resource Servers* OAuth 2.1 com descoberta via **RFC 9728 (*OAuth 2.0 Protected Resource Metadata*)**, vínculo estrito de recurso via **RFC 8707** e proibição formal de *token passthrough*.
   - **Movimento de padronização no IETF para agentes de IA:** embora a **RFC 8693 (2020)**, a **RFC 9396 (RAR, 2023)** e a **RFC 9470 (Step-Up, set/2023)** já existissem como padrões publicados, 2025 e 2026 trouxeram propostas específicas de perfil para agentes — como `draft-oauth-ai-agents-on-behalf-of-user` (`requested_actor`), `draft-mishra-oauth-agent-grants`, `draft-li-oauth-delegated-authorization` (atenuação estrita e `max_delegation_depth`) e protocolos corporativos como **Cross App Access (XAA / ID-JAG)** para governança centralizada pelo IdP. Importante registrar no texto: esses perfis específicos para IA ainda estão em estágio de *Internet-Draft* ou especificação emergente, apoiados nas RFCs já fechadas (8693, 8707, 9396, 9470, 9728).
   - **Atualização de 19/12/2026 (datatracker conferido):** `draft-oauth-ai-agents-on-behalf-of-user` está **expirado** (individual, última revisão -02 de 25/8/2025). `draft-li-oauth-delegated-authorization` está ativo na revisão -04 (2/11/2026, expira em 6/5/2027), individual, e define `max_delegation_depth` (seção 5.3.2). Na trilha do grupo de trabalho, `draft-ietf-oauth-identity-chaining` virou a **RFC 10092** (*OAuth Identity and Authorization Chaining Across Domains*, Proposed Standard, dezembro de 2026).
   - **Keycloak (documentação oficial lida em 19/12/2026):** Token Exchange V2 padrão é estável; delegação com `actor_token`/`act` é **preview**, desligada por padrão (`--features=token-exchange-delegation`, exige `parameterized-scopes`); o parâmetro `resource` (RFC 8707) **ainda não é suportado**; personificação consta como não implementada na V2.
   - **RFC 8693 (lida):** `actor_token` é OPTIONAL (seção 2.1); atores anteriores em `act` aninhado são só informativos e não entram em decisão de acesso (seção 4.1); a RFC não manda reduzir escopo, a política é do servidor de autorização.
   - **Publicação do OWASP Top 10 for Agentic Applications (2026):** formalizou `ASI02`, `ASI03` e `ASI09` como riscos distintos dos chatbots simples.
6. **Tradução "Do tamanho do seu problema":**
   - Um produto com **um assistente interno conectado a 1 backend monolítico** (sem subagentes em cadeia nem servidores MCP de terceiros) não precisa subir um servidor OAuth completo com RFC 8693 e CIBA no primeiro mês. Uma sessão autenticada do usuário no backend + lista fechada de ferramentas por perfil + **injeção determinística do `user_id` e restrição de escopo no servidor antes de chamar a ferramenta** (fora do alcance do prompt) + botão de confirmação transacional assinado na própria interface já elimina 90% da superfície de *confused deputy* com custo zero adicional de infraestrutura.

---

## 4. O que muda por nível

- **Sênior (S):** não coloca chave administrativa global no agente; passa a identidade do usuário até o backend e separa ferramentas de leitura de ferramentas de escrita.
- **Sênior Maduro (S+):** entende o risco de *token passthrough* entre servidores de ferramentas, aplica interseção `usuário ∩ agente ∩ tarefa` com escopos mínimos e audiência específica (`aud`), impõe TTL curto por tarefa e registra usuário e agente nos logs.
- **Staff:** projeta a cadeia inteira de confiança como fronteira determinística (nunca confiando em instrução de prompt como controle de segurança): escolhe entre delegação composta (`RFC 8693` com `sub` + cadeia `act`) e mediação em gateway MCP; amarra ações destrutivas a *step-up* fora do modelo (`RFC 9470` / CIBA + parâmetros explícitos via RAR para o humano conferir exatamente o que vai assinar); impede vazamento de contexto e credenciais em cache entre usuários; e define o caminho de prova em modo sombra + corte seguro conforme o porte real da organização.

---

## 5. Eixos técnicos centrais para o artigo

### A. Os quatro modelos de identidade para agentes (do pior ao defensável)
1. **Conta de serviço compartilhada ("modo deus"):** o agente segura uma credencial administrativa única e tenta filtrar no prompt ou num `if` local. Quebra no primeiro desvio de instrução ou erro de parâmetro -> *confused deputy* total.
2. **Repasse bruto de token (*token passthrough*):** o agente reenvia o token original do usuário para todos os servidores MCP/APIs. Quebra o princípio de audiência (`aud`), amplia o raio de explosão se uma ferramenta secundária for comprometida e viola a especificação de autorização do MCP.
3. **Personificação (*impersonation*):** troca o token por outro sem registrar o ator. O agente ganha escopo menor, mas a auditoria perde a distinção entre ação humana direta e ação autônoma do agente.
4. **Delegação composta atenuada (`sub` + `act`):** o token carrega quem pediu (`sub`), quem está agindo naquele salto (`act`, podendo aninhar saltos), para qual recurso específico vale (`aud`), o que pode fazer (interseção `usuário ∩ agente ∩ tarefa` + eventual `authorization_details` via RAR) e por quanto tempo (TTL curto da tarefa).

### B. A regra da interseção estrita: `usuário ∩ agente ∩ tarefa`
- **Poder do usuário (`usuário`):** tudo o que o sistema de autorização (Artigo 2) permite àquela pessoa hoje.
- **Poder do agente (`agente`):** teto estrutural daquela classe de agente ou ferramenta (ex.: um agente de triagem de suporte *nunca* pode ter permissão de reembolso ou exclusão de conta, mesmo que um diretor o invoque).
- **Necessidade da tarefa (`tarefa`):** apenas os recursos, operações e limites necessários para o pedido em curso (atenuação por `scope`, `aud` e restrições estruturadas de transação como valor máximo ou conta específica — **RFC 9396 / RAR**).
- **Propriedade invariável em múltiplos saltos:** cada delegação subsequente (*orquestrador → subagente → ferramenta*) só pode **reduzir ou manter** o escopo e reduzir o prazo de validade — nunca ampliar.

### C. OAuth 2.0 Token Exchange (RFC 8693), audiência (RFC 8707) e descoberta MCP (RFC 9728)
- Troca `subject_token` (identidade humana) + `actor_token` (identidade autenticada do agente/serviço) no endpoint do servidor de autorização.
- O servidor de autorização verifica se aquele agente tem permissão de agir em nome de usuários (`may_act` / política do IdP), aplica a interseção e emite um token composto curto com `sub`, `act` aninhado e `aud` restrita ao servidor de destino.
- No ecossistema MCP, o servidor de ferramentas expõe metadados de recurso protegido (**RFC 9728**), exige token emitido especificamente para a sua audiência (**RFC 8707**) e recusa tokens genéricos de frontend ou de outros servidores.

### D. TTL curto por tarefa e confirmação humana fora do modelo (*step-up*)
- **TTL curto e amarrado à tarefa:** em vez de reutilizar um token de sessão de horas, o token delegado dura o necessário para o passo ou tarefa (segundos a poucos minutos) — reduzindo a janela caso o token vaze num trace ou um humano tenha o acesso revogado no meio do fluxo.
- **Por que "confirmar no chat" é teatro:** o modelo pode ser enganado por injeção indireta ou resumir mal os efeitos colaterais (**ASI09**). A aprovação de ações destrutivas, financeiras ou de exportação em massa precisa acontecer **fora da janela do modelo**:
  - A API ou gateway detecta operação crítica e responde com desafio de elevação (**RFC 9470**, `insufficient_user_authentication` exigindo nível de garantia `acr` ou autenticação recente `max_age`).
  - Em fluxos síncronos no navegador, a própria interface do aplicativo exibe um modal determinístico preenchido com os parâmetros reais validados no backend (nunca texto livre escrito pelo LLM).
  - Em fluxos assíncronos ou em segundo plano, o controlador dispara **OpenID CIBA** (*Client-Initiated Backchannel Authentication*) com detalhes estruturados da ação (**RAR**): a notificação chega no dispositivo confiável da pessoa (passkey/biometria), que aprova exatamente *"Transferir R$ X para conta Y"* antes da emissão do token pontual de execução.

### E. Trilha dupla de auditoria (`sub` + `act`)
- Toda mutação e leitura sensível precisa responder às cinco perguntas de forense e conformidade (inclusive sob LGPD e resposta a incidentes): **1. Qual humano originou (`sub`)? 2. Qual cadeia de agentes executou (`act`)? 3. Sob qual tarefa/sessão e escopo atenuado? 4. Qual recurso exato foi tocado? 5. Houve aprovação explícita de *step-up* (`acr` / ID de aprovação) e em qual instante?**

---

## 6. Análise crítica das fontes (transparência editorial)

- **Diferença entre RFCs fechadas e *Internet-Drafts* de IA (2025–2026):** `RFC 8693` (2020), `RFC 8707` (2020), `RFC 9396` (2023), `RFC 9470` (2023) e `RFC 9728` (2025) são especificações publicadas pela IETF. Já propostas específicas como `draft-oauth-ai-agents-on-behalf-of-user`, `draft-mishra-oauth-agent-grants` e `draft-li-oauth-delegated-authorization` são *Internet-Drafts* individuais em evolução (alguns inclusive passam por expiração e revisão no grupo de trabalho OAuth/AAuth). O artigo não deve vender um *draft* individual como padrão final obrigatório — deve apoiar a arquitetura nas RFCs estáveis e citar os *drafts* apenas como direção de convergência do ecossistema.
- **Viés comercial dos fornecedores de identidade para IA:** fabricantes como Auth0/Okta (com *Token Vault*, *CIBA* e *Cross App Access*) e plataformas especializadas em autorização agêntica têm incentivo direto para apresentar qualquer agente simples como dependente de um hub comercial completo de identidade. Na prática, recursos avançados como **CIBA** no Auth0 ficam restritos ao plano **Enterprise** (e *Custom Token Exchange* começa no plano **Professional**), enquanto **Keycloak** (sem licença, mas com delegação `act` ainda em preview e sem `resource`; custo de engenharia) e **AWS STS** (`AssumeRole` com *session tags* para cargas dentro da AWS; "no additional charge" segundo o IAM User Guide, mas não carrega `sub` + `act` até um servidor MCP externo) resolvem parte dos casos sem licenciamento por usuário — e apps internos de um único backend resolvem com a sessão já existente sem precisar de RFC 8693 no dia 1.

---

## 7. Fontes do artigo e selos

| Fonte | Papel no artigo | Selo |
|---|---|---|
| [RFC 8693 — OAuth 2.0 Token Exchange](https://www.rfc-editor.org/rfc/rfc8693) (Jones, Nadalin, Campbell, Bradley, Mortimore, jan/2020) | Padrão base de delegação composta: diferença formal entre *delegation* e *impersonation*, `subject_token`, `actor_token`, claim `act` (incluindo aninhamento multi-hop) e `may_act`. | **Lido** (verificado em `00-referencias.md`) |
| [OWASP Top 10 for Agentic Applications for 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) (OWASP GenAI Security Project, publicada em 9/12/2025) | **ASI01** (*Agent Goal Hijack*, onde a OWASP cita o EchoLeak), **ASI02** (*Tool Misuse and Exploitation*), **ASI03** (*Identity and Privilege Abuse*) e **ASI09** (*Human-Agent Trust Exploitation*). | **Abstract** (resumo técnico verificado via busca em dez/2026) |
| [Model Context Protocol (MCP) Authorization Specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) (revisão vigente 2026-07-28) | Servidores MCP como *Resource Servers* OAuth 2.1, exigência de descoberta (**RFC 9728**), vínculo de audiência (**RFC 8707**) e "MUST NOT accept or transit any other tokens". | **Lido** (página principal, 19/12/2026; a subpágina de Security Considerations não foi lida) |
| [RFC 10092: OAuth Identity and Authorization Chaining Across Domains](https://www.rfc-editor.org/info/rfc10092) (dez/2026) | Encadeamento de Token Exchange entre domínios de confiança (agente chamando SaaS externo). | **Abstract** |
| [Keycloak Token Exchange](https://www.keycloak.org/securing-apps/token-exchange) | Estado real: delegação `act` em preview, sem `resource`. | **Lido** (19/12/2026) |
| [Auth0 Pricing](https://auth0.com/pricing) e [Auth0 CIBA](https://auth0.com/docs/get-started/authentication-and-authorization-flow/client-initiated-backchannel-authentication-flow) | Professional a partir de US$ 240/mês (B2C) e US$ 800/mês (B2B), 500 MAU; Enterprise sob consulta. CIBA: "Enterprise Plan or an appropriate add-on"; a doc põe Guardian push no Enterprise e e-mail como add-on, a página de preços diz que o add-on "Auth0 for AI Agents" (+50%) traz "All forms of CIBA". Divergência registrada no artigo. | **Lido** (19/12/2026) |
| [RFC 10092] escopo real | Combina RFC 8693 com a concessão JWT da RFC 7523; não menciona agentes de IA (aplicação a agentes é leitura do artigo). | **Abstract** |
| [IAM User Guide, Service cost information](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html) | STS "offered at no additional charge". | **Lido** (19/12/2026) |
| [RFC 8707 — Resource Indicators for OAuth 2.0](https://www.rfc-editor.org/rfc/rfc8707), [RFC 9396 — Rich Authorization Requests (RAR)](https://www.rfc-editor.org/rfc/rfc9396), [RFC 9470 — OAuth 2.0 Step-Up Authentication Challenge Protocol](https://www.rfc-editor.org/rfc/rfc9470) e [RFC 9728 — OAuth 2.0 Protected Resource Metadata](https://www.rfc-editor.org/rfc/rfc9728) | Restrição estrita de audiência, parâmetros estruturados de transação (`authorization_details`), desafio determinístico de elevação (`insufficient_user_authentication` / `acr_values` / `max_age`) e descoberta de servidores de autorização. | **Abstract** (resumos e parâmetros verificados via busca em dez/2026) |
| [OpenID Connect CIBA](https://openid.net/specs/openid-client-initiated-backchannel-authentication-core-1_0.html) e IETF *Internet-Drafts* de delegação para agentes (`draft-oauth-ai-agents-on-behalf-of-user`, `draft-li-oauth-delegated-authorization`) | Aprovação humana assíncrona fora da banda no dispositivo do usuário e propostas em evolução para `requested_actor` e atenuação estrita em cadeias multi-agente. | **Abstract** (verificado via busca em dez/2026) |
| Casos reais 2025: **CVE-2025-32711 ("EchoLeak")** e **CVE-2025-53773** | Provas reais de *confused deputy* via injeção indireta em assistentes e copilotos corporativos/IDE (zero-click exfiltration em e-mail e alteração de configuração para RCE). | **Abstract** (avisos e análises técnicas verificados via busca em dez/2026) |
| [Keycloak Token Exchange / CIBA](https://www.keycloak.org/), [Auth0 Pricing / CIBA](https://auth0.com/pricing) e [AWS STS `AssumeRole`](https://aws.amazon.com/iam/) | Referências práticas de custo e capacidade em dez/2026 (AWS STS gratuito por requisição; Keycloak open-source com Token Exchange V2 e CIBA; Auth0 com Custom Token Exchange a partir do Professional e CIBA restrito ao Enterprise). | **Abstract** (verificado via busca em dez/2026) |
| Norm Hardy, *The Confused Deputy (or why capabilities might have been invented)* (ACM SIGOPS Operating Systems Review, out/1988) | **Marco fundador histórico (1988):** definição original do problema do substituto confundido no caso do compilador Tymshare (`(SYSX)BILL`) e por que autoridade ambiente sem vínculo explícito à origem quebra o controle de acesso. | **Abstract** (contexto histórico verificado via busca em dez/2026) |

---

## 8. Ilustração interativa (`<StepDiagram>`)

Um `<StepDiagram>` em SVG preto e branco (estritamente classes `.dg*`, zero cores hex literais) em 5 passos mostrando **a jornada segura de uma delegação agêntica (`sub` + `act` + atenuação + *step-up* fora do modelo)**:
1. **Pedido da usuária:** Ana pede ao Agente Orquestrador para auditar faturas do mês e estornar cobrança duplicada; o agente *não* guarda credencial administrativa e *não* repassa o token original de entrada.
2. **Troca e atenuação (`RFC 8693`):** o orquestrador apresenta o `subject_token` de Ana + seu próprio `actor_token` ao servidor de autorização e recebe um token curto (TTL de minutos), preso à audiência do servidor de faturas (`aud`), com `sub = Ana`, `act = Agente-Triagem` e escopo reduzido pela interseção `Ana ∩ Agente ∩ Tarefa`.
3. **Execução com interseção e auditoria dupla:** o servidor MCP de faturas valida `aud`, confere que a leitura cabe na interseção e registra no log tanto quem originou (`sub: Ana`) quanto quem executou (`act: Agente-Triagem`).
4. **Barreira de alto impacto (*step-up* fora do modelo):** ao tentar disparar o estorno financeiro, a API rejeita com desafio `RFC 9470` (`insufficient_user_authentication`); o controlador pausa o agente e envia pedido **CIBA + RAR** direto para o autenticador de Ana fora da janela do LLM.
5. **Aprovação determinística e trilha final:** Ana confirma no aparelho os dados reais da operação (valor e destino); um token pontual de uso único libera o estorno, expira logo após a execução e fecha a trilha auditável completa (`sub` + `act` + comprovante humano).
