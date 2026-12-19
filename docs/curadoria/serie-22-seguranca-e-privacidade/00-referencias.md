# Série 22: mapa de referências

Série: **Segurança, Autorização e Privacidade na Arquitetura** (6 artigos, S+ e Staff). Aprovada na Onda 2 em 14/12/2026. Roteiro em `src/content/series/seguranca-autorizacao-e-privacidade.md`.

Tese da série: segurança e privacidade falham na arquitetura muito antes de falharem na criptografia. Os incidentes e vazamentos que machucam sistemas maduros quase nunca vêm de quebrar AES ou RSA; vêm de um token sem estado que ninguém consegue derrubar quando uma conta é invadida, de uma permissão revogada que continua valendo num cache distribuído (*new enemy problem*), de um agente de IA chamando ferramentas com uma credencial administrativa compartilhada em vez de delegação auditável, de chaves estáticas de longa duração vazadas em pipelines ou *crash dumps*, e de dados pessoais gravados em logs de eventos imutáveis, backups compartilhados e prompts externos onde "apagar uma linha" não existe. A série trata de identidade, permissão fina, delegação, confiança entre cargas de trabalho e ciclo de vida de dados pessoais com custo real, modos de falha em produção e sinais claros de troca.

Pesquisa realizada em **14 de dezembro de 2026**. Os textos integrais das RFCs da IETF (RFC 9700, RFC 10017, RFC 8693), do guia de sessões da OWASP, do padrão Phantom Token (Curity), do postmortem de sessão do GitHub (março de 2021), do resumo oficial do Google Zanzibar na USENIX ATC 19, da visão geral do SPIFFE, do guia Rapid Risk Assessment da Mozilla e das páginas oficiais de preços de Amazon Cognito, Auth0 e Clerk foram baixados e lidos diretamente nesta sessão. Demais fontes vieram por resumo técnico e trechos verificados de busca e levam o selo correspondente.

## Selos

- **Lido:** documento ou página oficial aberto e lido diretamente nesta sessão nas seções citadas.
- **Lido (série N):** fonte já lida e verificada no dossiê de outra série deste repositório (ex.: Lei 13.709/2018 e documentação de KMS na Série 18; preços de ElastiCache na Série 14).
- **Abstract:** apenas o resumo oficial do paper, notas de divulgação ou síntese de busca técnica foram lidos; números aparecem atribuídos ("segundo o artigo da equipe do Airbnb...") e exigem leitura integral do texto original antes de citação literal entre aspas nos artigos futuros (2 a 6).
- **Não lido:** obra clássica ou referência complementar citada para contexto, sem abertura do texto. Não usar como base única de afirmação factual.

Qualquer síntese arquitetural ou inferência operacional que não venha diretamente de fonte lida é marcada como **análise própria**.

## Fronteiras com outras séries (regra de não repetição)

- **Série 11 (APIs e Comunicação):** fica apenas com autenticação de parceiros externos na borda da API (*API keys*, webhooks assinados com HMAC e rotação de segredo com janela dupla).
- **Série 14 (Redis em Sistemas Distribuídos):** `redis-quando-cai` e `redis-postmortems-que-ensinam` já cobrem indisponibilidade, *failover* assíncrono, políticas de despejo (`eviction`) e ACLs do Redis; o Artigo 1 desta série referencia esses efeitos ao usar Redis como armazenamento de sessão ou *deny-list*.
- **Série 16 (System Design na Era da IA):** fica com *prompt injection* e filtragem de permissão em pipelines de RAG; o Artigo 3 desta série foca no protocolo de delegação de identidade, escopo curto por tarefa e trilha de auditoria (`sub` + `act`).
- **Série 18 (Multi-tenancy em SaaS):** fica com isolamento lógico e físico entre empresas (`tenant_id`, RLS do Postgres, *silo/pool/bridge* e exclusão de um *tenant* inteiro); a Série 22 trata da revogação de sessão de usuários, autorização fina (RBAC/ABAC/ReBAC) e exclusão de titular individual sob a LGPD.

## Estado do mundo em dezembro de 2026

| Tema | Estado verificado em 14/12/2026 | Fonte primária | Selo |
|---|---|---|---|
| Segurança em OAuth 2.0 | **RFC 9700** (*Best Current Practice for OAuth 2.0 Security*, BCP 240), publicada em **janeiro de 2025** (Lodderstedt, Bradley, Labunets, Fett). Atualiza RFC 6749/6750/6819, enterra *Implicit Grant* e ROPC, e exige na seção 4.14.2 que clientes públicos usem *refresh tokens* restritos ao remetente (DPoP/mTLS) ou **rotação com detecção de reuso** (revogando a família ativa ao detectar *replay*). | [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) | **Lido** |
| OAuth 2.0 no navegador (SPAs) | O antigo `draft-ietf-oauth-browser-based-apps` foi aprovado e publicado como **RFC 10017** (BCP 212, *OAuth 2.0 for Browser-Based Applications*, Parecki, De Ryck, Waite) em **agosto de 2026**. Hierarquiza três arquiteturas em ordem decrescente de segurança: **1. BFF** (cookie `HttpOnly`, `__Host-`, zero tokens no navegador), **2. Token-Mediating Backend**, **3. Browser-Based OAuth Client** (explicitamente *não recomendado* na seção 6.3.4.3 para aplicações de negócio, sensíveis ou com dados pessoais). | [RFC 10017](https://www.rfc-editor.org/rfc/rfc10017) | **Lido** |
| OAuth 2.1 | Continua como *Internet-Draft* ativo do grupo de trabalho (`draft-ietf-oauth-v2-1`), consolidando RFC 6749 + PKCE obrigatório + práticas da RFC 9700. Não citar como RFC finalizada. | [IETF Datatracker: oauth-v2-1](https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/) | **Abstract** |
| Revogação assíncrona entre sistemas | **OpenID Shared Signals Framework (SSF)** e **CAEP** (*Continuous Access Evaluation Profile*) padronizam *streams* de eventos assinados (`secevent+jwt`, como `session-revoked` e `credential-change`) do IdP para aplicações consumidoras, atacando a janela cega do token. | [OpenID SSF / CAEP](https://openid.net/wg/sse/) | **Abstract** |
| Delegação para agentes e MCP | A especificação de autorização do **Model Context Protocol (MCP)** adota OAuth 2.1 com PKCE na camada de transporte e desencoraja *token passthrough*; para chamadas *multi-hop* em nome do usuário, o padrão de mercado combina **RFC 8693** (*OAuth 2.0 Token Exchange*, claim `act`) com restrição de audiência (**RFC 8707**). | [RFC 8693](https://www.rfc-editor.org/rfc/rfc8693), [MCP Auth Spec](https://modelcontextprotocol.io/specification/draft/basic/authorization) | **Lido** (RFC 8693) / **Abstract** (MCP) |
| Prazo de comunicação de incidente à ANPD | **Resolução CD/ANPD nº 15/2024** (abril de 2024) fixa prazo de **3 dias úteis** contados da ciência de que o incidente afetou dados pessoais para comunicar à ANPD e aos titulares em caso de risco ou dano relevante. | [Resolução CD/ANPD nº 15/2024](https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024) | **Abstract** |
| Preços de IdPs gerenciados | **Cognito:** 3 planos desde nov/2024 (*Lite* US$ 0,0055/MAU após 10k grátis; *Essentials* padrão US$ 0,015/MAU após 10k grátis, com rotação de refresh token e passkeys; *Plus* US$ 0,020/MAU sem faixa grátis; federação SAML/OIDC: 50 grátis, depois US$ 0,015/MAU). **Auth0:** Free até 25k MAU; B2C Essentials a partir de US$ 35/mês (500 MAU); B2B Essentials a partir de US$ 150/mês; *OIDC Back-Channel Logout* e *Continuous Session Protection* restritos ao Enterprise. **Clerk:** cobra por **MRU** (usuário retido que volta ≥ 24h após cadastro); Hobby grátis até 50k MRU (sessão fixa de 7 dias); Pro US$ 25/mês mensal (US$ 20 anual) com 50k MRU inclusos + US$ 0,02/MRU extra + 1 conexão SSO (extras a US$ 75/mês). | [Cognito Pricing](https://aws.amazon.com/cognito/pricing/), [Auth0 Pricing](https://auth0.com/pricing), [Clerk Pricing](https://clerk.com/pricing) | **Lido** |

---

## Mapa por artigo

### 1. Sessão, token e o problema real de revogar acesso (S+)

**Pergunta central:** quanto custa, na hora de um incidente ou desligamento, a promessa de "autenticação sem estado para não bater no banco", e como desenhar sessões e tokens que escalam na leitura sem abrir mão de cortar um acesso imediatamente?

**Armadilhas prováveis:**
- Emitir JWTs longos (horas ou dias) direto para o navegador (pior ainda em `localStorage`) achando que economizou um Redis, e descobrir no primeiro incidente que não há botão de derrubar a sessão.
- Ligar rotação de *refresh token* com detecção estrita de reuso sem sincronizar concorrência no cliente (*single-flight*) nem configurar janela curta de sobreposição (*overlap/leeway*) no servidor: duas abas abertas ou uma queda no 4G disparam falso positivo de roubo e derrubam a família inteira (`invalid_grant`).
- Fazer *logout* limpando só o cookie no navegador sem invalidar o registro no servidor ou a família de *refresh tokens*.
- Guardar o identificador bruto da sessão no banco sem *hash* (expondo todas as sessões ativas num vazamento de leitura ou backup, alerta expresso do OWASP Session Management Cheat Sheet e da RFC 6819).
- Esquecer artefatos de diagnóstico e *crash dumps*: tokens de sessão vivos em arquivos HAR anexados a chamados (Okta, out/2023) ou chave privada de assinatura vazada em *dump* de memória permitindo forjar tokens válidos sem passar pelo login (Storm-0558 / Microsoft, 2021–2023).

**Números para "Do tamanho do seu problema":**
- Sessão opaca no Postgres que o time já opera (com índice em `token_hash` e cache curto ou leitura direta até alguns milhares de req/s) ou num Redis/Valkey pequeno (`cache.t4g.small` em `us-east-1`: ~US$ 23/mês com Redis OSS ou ~US$ 18–19/mês com Valkey, Série 14): custo marginal perto de zero.
- Comparação em 50.000 usuários ativos/retidos em dez/2026: Clerk Pro (US$ 25/mês, 50k MRU inclusos), Cognito Essentials (40k MAU cobráveis × US$ 0,015 = US$ 600/mês; no Lite, US$ 220/mês, mas o Lite **não** inclui suporte a rotação de *refresh token* na tabela oficial!), Auth0 B2C/B2B (sai da faixa gratuita de 25k MAU para faixas pagas de centenas a milhares de dólares/mês, e recursos como *Continuous Session Protection* ficam só no Enterprise).

| Tema | Fonte (link, autor, data) | O que sustenta | Selo |
|---|---|---|---|
| Proteção e rotação de refresh token | [RFC 9700 — Best Current Practice for OAuth 2.0 Security](https://www.rfc-editor.org/rfc/rfc9700), Lodderstedt et al., jan/2025 (seções 4.10 e 4.14) | *Sender-constrained tokens* (mTLS RFC 8705, DPoP RFC 9449) vs rotação de *refresh token* com invalidação da família inteira ao detectar reuso; limite do DPoP sob XSS. | **Lido** |
| Arquiteturas OAuth no navegador e BFF | [RFC 10017 — OAuth 2.0 for Browser-Based Applications](https://www.rfc-editor.org/rfc/rfc10017), Parecki, De Ryck e Waite, ago/2026 (seções 5, 6 e 8) | Três padrões (BFF, Token-Mediating Backend, Browser-Based Client); cookie `__Host-`, `Secure`, `HttpOnly`, `SameSite=Strict`; teto máximo de vida do *refresh token* herdado na rotação (exemplo de 8h com access token de 10 min); cliente OAuth puro no navegador desencorajado para dados sensíveis. | **Lido** |
| Padrão Phantom Token | [The Phantom Token Approach](https://curity.io/resources/learn/phantom-token-pattern/), Curity, mar/2020 | Token opaco (*by-reference*) fora da borda trocado no API Gateway/proxy por JWT interno (*by-value*), com cache até a expiração: zero PII/claims expostos ao cliente e validação local nos microsserviços. | **Lido** |
| Gestão e armazenamento seguro de sessão | [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), OWASP (versão dez/2026) | Entropia mínima (64 bits; recomendado ≥ 128/160 bits via CSPRNG), divisão *identifier + verifier* com SHA-256 no banco contra vazamento de leitura, proibição de `localStorage`, renovação de ID em mudança de privilégio, limites NIST SP 800-63B-4 (AAL2: 24h absoluto / 1h inatividade; AAL3: 12h / 15 min), revogação conjunta de IDs em período de graça no logout. | **Lido** |
| Rotação, detecção de reuso e corrida de abas | [Auth0 Docs: Refresh Token Rotation](https://auth0.com/docs/secure/tokens/refresh-tokens/refresh-token-rotation) e [Configure Refresh Token Rotation](https://auth0.com/docs/secure/tokens/refresh-tokens/configure-refresh-token-rotation) | Funcionamento da família de tokens, evento `ferrt`, problema de ITP em cookies de terceiros, `leeway` (*Rotation Overlap Period*, desligado por padrão, aceita apenas o penúltimo token `N-1` durante a janela em segundos e dispara revogação da família se o antepenúltimo `N-2` for usado), e validade que não se estende na rotação. | **Lido** |
| Corrida real de sessão no servidor | [How we found and fixed a rare race condition in our session handling](https://github.blog/2021-03-18-how-we-found-and-fixed-a-rare-race-condition-in-our-session-handling/), Dirkjan Bussink, GitHub, 18/03/2021 | Reuso do hash `env` do Rack no Unicorn + *thread* em background de *feature flags* + callback de exceção trocando o cookie de sessão entre usuários distintos; exigiu revogar **todas** as sessões ativas do GitHub.com em março de 2021 — prova prática de por que revogação global/por usuário precisa funcionar sob fogo. | **Lido** |
| Roubo de sessão em arquivo de suporte | Resumo público do incidente Okta Support System (out/2023) | Tokens e cookies de sessão capturados em texto puro dentro de arquivos HAR enviados ao suporte (134 organizações afetadas, <1% dos clientes). | **Abstract** |
| Roubo de chave de assinatura de tokens | Relatório CSRB / Microsoft sobre o incidente **Storm-0558** (2021–2023) | Chave privada MSA de 2016 vazada num *crash dump* de abril de 2021 permitiu forjar tokens aceitos no Exchange Online: quando a verificação é 100% criptográfica, vazar a chave de assinatura equivale a emitir qualquer identidade. | **Abstract** |
| Eventos assíncronos de revogação | [OpenID Shared Signals Framework (SSF) & CAEP](https://openid.net/wg/sse/) | *Push* de `session-revoked` e `credential-change` entre IdP e serviços consumidores para cortar a janela de vida do token. | **Abstract** |
| Preços comparados (dez/2026) | [Amazon Cognito Pricing](https://aws.amazon.com/cognito/pricing/), [Auth0 Pricing](https://auth0.com/pricing), [Clerk Pricing](https://clerk.com/pricing) | Tabelas oficiais de MAU/MRU, limites dos planos gratuitos e quais recursos de sessão/rotação/revogação exigem upgrade de tier. | **Lido** |

---

### 2. Autorização em sistemas distribuídos: RBAC, ABAC e ReBAC (Zanzibar) (S+)

**Pergunta central:** quando papéis fixos (RBAC) e regras por atributo (ABAC) param de caber no código, onde a decisão de permissão deve morar (no serviço, numa biblioteca/OPA ou num grafo centralizado estilo Zanzibar) e como evitar que uma permissão revogada continue valendo no cache?

**Armadilhas prováveis:**
- Empurrar a lista inteira de permissões ou grupos do usuário para dentro do JWT: o cabeçalho HTTP estoura o limite de 8 KB dos proxies e a permissão fica congelada até o token vencer.
- Montar um "Zanzibar caseiro" para um SaaS B2B que só tem `admin`, `editor` e `viewer` por organização (onde 3 linhas de SQL ou RLS + papel na sessão resolvem com latência zero).
- Ignorar o problema do **novo inimigo (*new enemy problem*)**: Alice remove Bob de uma pasta compartilhada e, um segundo depois, publica um documento confidencial nela; uma réplica ou cache de autorização atrasado ainda responde que Bob tem acesso ao documento novo.
- Esquecer a operação inversa (*ListObjects* / filtragem em listagens paginadas): checar `can(user, view, doc_123)` em 10 ms é fácil; listar "os 50 documentos mais recentes que Alice pode ver entre 10 milhões" quebra arquiteturas que separam totalmente o banco do produto do banco de autorização.

| Tema | Fonte (link, autor, data) | O que sustenta | Selo |
|---|---|---|---|
| Google Zanzibar | [Zanzibar: Google's Consistent, Global Authorization System](https://www.usenix.org/conference/atc19/presentation/pang), Ruoming Pang et al., USENIX ATC 2019 | Mais de **2 trilhões de ACLs** (tuplas de relação), milhões de consultas/s para centenas de serviços (Drive, YouTube, Cloud, Docs), latência **p95 < 10 ms**, disponibilidade **> 99,999%** em 3 anos, e consistência causal externa via token opaco (*zookie*) sobre Spanner para impedir o *new enemy problem*. | **Lido** (página/abstract oficial USENIX) / **Abstract** (detalhes internos de zookie e Leopard index) |
| Caso real: Airbnb Himeji | *Himeji: A Scalable Centralized System for Authorization at Airbnb*, Airbnb Engineering (2021) | Escala até **850 mil+ checagens/s** (pico perto de 1M RPS), latência p50 1,8 ms, p95 7 ms, p99 12 ms, 99,999% de disponibilidade, usando Aurora particionado + cache distribuído em memória (~98% hit rate) invalidado ativamente via CDC (*SpinalTap* → Kafka). | **Abstract** |
| Caso real e motor aberto: SpiceDB / Carta | [AuthZed / SpiceDB](https://github.com/authzed/spicedb) e relatos de migração em etapas (modelagem → *backfill* → *shadow mode* comparando divergências → *cutover* gradual) | Como implementar ReBAC sem ter o Google Spanner (usando Postgres/CockroachDB e `ZedTokens`) e como provar paridade em modo sombra antes de virar a chave. | **Abstract** |
| Políticas ABAC / Policy-as-Code | [AWS Cedar Language](https://www.cedarpolicy.com/) (Amazon Verified Permissions) e [Open Policy Agent (OPA)](https://www.openpolicyagent.org/) | Quando a decisão depende de atributos dinâmicos (horário, alçada de valor, status do recurso) avaliados localmente no *sidecar*/processo vs grafo de relacionamentos centralizado. | **Abstract** |

---

### 3. Quando um agente age pelo usuário: delegação, escopo curto e auditoria (Staff)

**Pergunta central:** quando um agente de IA chama ferramentas, bancos e APIs internas para cumprir um pedido humano, como garantir criptograficamente que ele nunca tenha mais poder que quem pediu, não misture identidades (*confused deputy*) e deixe um rastro irrefutável de quem autorizou cada ação?

**Armadilhas prováveis:**
- **Conta de serviço superpoderosa (*shared service account*):** o orquestrador do agente segura uma chave administrativa do sistema interno e tenta filtrar no prompt ou num `if` o que o usuário pode pedir. Um único desvio de instrução vira escalação total de privilégio.
- **Repasse bruto de token (*token passthrough*):** pegar o `access_token` de entrada do usuário (emitido para o frontend) e repassá-lo para cinco servidores MCP ou microsserviços diferentes, violando a restrição de audiência (`aud`) da RFC 9700 / RFC 8707 e entregando a uma ferramenta secundária um token capaz de agir em todas as outras.
- **Personificação (*impersonation*) em vez de delegação:** emitir um token onde o agente *é* o usuário, apagando dos logs de auditoria se a transferência ou exclusão foi clicada pela pessoa ou disparada autonomamente por um agente em loop.
- **Ações irreversíveis sem confirmação fora da banda do modelo:** deixar o próprio LLM decidir que o usuário "pareceu concordar" no texto, em vez de exigir aprovação determinística (*step-up authorization* / CIBA / confirmação na interface do controlador) para escopos destrutivos.

| Tema | Fonte (link, autor, data) | O que sustenta | Selo |
|---|---|---|---|
| Troca de token e delegação composta | [RFC 8693 — OAuth 2.0 Token Exchange](https://www.rfc-editor.org/rfc/rfc8693), Jones, Nadalin, Campbell, Bradley, Mortimore, jan/2020 (seções 1.1 e 4.1–4.4) | Diferença formal entre *impersonation* e *delegation*; troca de `subject_token` (usuário) + `actor_token` (agente) por um token composto com `sub` (usuário), `act` (cadeia aninhada de atores para auditoria) e `may_act`, restrito por `audience` e `scope`. | **Lido** |
| Autorização em servidores de ferramentas de IA (MCP) | [Model Context Protocol (MCP) Authorization Specification](https://modelcontextprotocol.io/specification/draft/basic/authorization) e RFC 9728 (*OAuth Protected Resource Metadata*) | Servidores MCP como *Resource Servers* OAuth 2.1, proibição de *token passthrough* e uso de Token Exchange em gateways/agregadores MCP. | **Abstract** |
| Escopos finos por transação | [RFC 9396 — OAuth 2.0 Rich Authorization Requests (RAR)](https://www.rfc-editor.org/rfc/rfc9396) | Quando strings estáticas de `scope` (`payments:write`) são largas demais para um agente e o token precisa carregar restrição estruturada (`authorization_details`: valor máximo, conta destino específica). | **Abstract** |
| Agência excessiva em LLMs | OWASP Top 10 for Large Language Model Applications (*LLM06: Excessive Agency*) | Princípio de menor privilégio na definição das ferramentas expostas ao agente, separação entre leitura e mutação e aprovação humana determinística fora do modelo. | **Abstract** |

---

### 4. Confiança zero entre serviços: identidade, segredos e cadeia de suprimentos (S+)

**Pergunta central:** como eliminar segredos estáticos de longa duração na comunicação interna e nos pipelines de deploy, e como impedir que uma dependência ou *GitHub Action* comprometida roube as credenciais da produção?

**Armadilhas prováveis:**
- "Rede interna confiável" (perímetro de VPC como única barreira): qualquer SSRF ou container comprometido navega livremente pelos serviços internos.
- Trocar senha fixa no `.env` por um cofre central (Vault / Secrets Manager), mas continuar injetando segredos estáticos que duram meses sem rotação automática e sem identidade da carga de trabalho (*bootstrap problem*).
- Confiar em tags mutáveis (`@v3`) de ações de CI/CD de terceiros em repositórios com permissão ampla de leitura de segredos ou *token* de deploy — exatamente o vetor do ataque ao `tj-actions/changed-files` (CVE-2025-30066), que alterou tags retroativamente para despejar segredos de runners nos logs de build.

| Tema | Fonte (link, autor, data) | O que sustenta | Selo |
|---|---|---|---|
| Identidade criptográfica de carga de trabalho | [SPIFFE Overview](https://spiffe.io/docs/latest/spiffe-about/overview/), projeto graduado da CNCF (lido em dez/2026) | Fim da confiança baseada em IP fixo; atestação de nó e de carga de trabalho via SPIRE para emitir documentos de identidade curtos e rotacionados automaticamente (**X.509-SVID** para mTLS direto e **JWT-SVID** / federação OIDC com nuvens), zero segredos estáticos no código. | **Lido** |
| Arquitetura Zero Trust entre microsserviços | Google *BeyondProd* whitepaper | Identidade de serviço desacoplada da topologia de rede, mTLS mútuo, proveniência verificada do binário que está rodando. | **Abstract** |
| Integridade de build e cadeia de suprimentos | [SLSA (Supply-chain Levels for Software Artifacts)](https://slsa.dev/) | Níveis progressivos de proveniência assinada e isolamento do ambiente de build contra adulteração entre o código-fonte e o artefato implantado. | **Abstract** |
| Casos reais de cadeia de suprimentos | **XZ Utils (`liblzma`, CVE-2024-3094, mar/2024)** e **`tj-actions/changed-files` (CVE-2025-30066, mar/2025)** | Engenharia social de longo prazo no pacote upstream vs sequestro de tag em pipeline de CI/CD para exfiltrar segredos em memória; defesas práticas: pinagem por hash SHA imutável, OIDC efêmero por job em vez de chaves AWS de longa duração no CI, e escopo mínimo do `GITHUB_TOKEN`. | **Abstract** |

---

### 5. LGPD na arquitetura real: o dado pessoal no evento, no log, no backup e no prompt (Staff)

**Pergunta central:** como honrar a eliminação, a minimização e a resposta a incidentes sob a LGPD quando a arquitetura moderna foi inteira desenhada em torno de logs de eventos imutáveis (Kafka / Event Sourcing), backups compartilhados, telemetria distribuída e chamadas a provedores de LLM?

**Armadilhas prováveis:**
- Espalhar CPF, nome, e-mail e endereço dentro do payload de dezenas de tópicos Kafka com retenção longa ou Event Sourcing: compactação por *tombstone* só limpa a última versão por chave, não apaga eventos intermediários cujo ID de negócio não é o `user_id`.
- Vender *crypto-shredding* (apagamento criptográfico por destruição de chave) como solução mágica sem fazer a conta de KMS: uma CMK do AWS KMS custa US$ 1/mês por chave ativa — inviável criar 2 milhões de CMKs para 2 milhões de usuários; exige *envelope encryption* (chaves de dados DEK por titular guardadas num banco mutável e cifradas por uma KEK mestre), além de cuidar do cache de DEKs em memória e da janela de espera de exclusão do KMS (7 a 30 dias).
- Restaurar um backup de banco relacional de 15 dias atrás para recuperar uma falha e, sem perceber, **ressuscitar** titulares que exerceram o direito de eliminação na semana anterior (exige *tombstone log* separado de exclusões reaplicado no pós-restore).
- Vazamento silencioso de dado pessoal em logs de erro, spans do OpenTelemetry e prompts enviados a APIs de modelos sem contrato de *Zero Data Retention* (ZDR).

| Tema | Fonte (link, autor, data) | O que sustenta | Selo |
|---|---|---|---|
| Base legal e direitos do titular no Brasil | [Lei nº 13.709/2018 (LGPD)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), Planalto | Art. 5º XIV (eliminação), art. 6º III (necessidade/minimização — a alavanca arquitetural mais barata!), arts. 15 e 16 (término do tratamento e exceções legais de retenção, como obrigação legal/regulatória), art. 18 VI (direito de eliminação dos dados tratados com consentimento), arts. 46 e 48 (segurança e comunicação de incidente). | **Lido (série 18)** |
| Prazo e rito de incidente de segurança | [Resolução CD/ANPD nº 15, de 24/04/2024](https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024) | Prazo de **3 dias úteis** a partir da ciência de que houve afetação de dados pessoais; implica que a arquitetura precisa saber responder *quais titulares* foram tocados em horas, não em semanas. | **Abstract** |
| Limites reais de apagar chaves no KMS | Documentação AWS KMS (*Deleting AWS KMS keys* / *Unusable KMS keys*) | Janela obrigatória de espera de 7 a 30 dias, chaves de dados (DEK) em cache que continuam decifrando até expirar o cache local, e cópias em backups de HSM. | **Lido (série 18)** |
| Sanitização e apagamento criptográfico | NIST SP 800-88 Rev. 1 / Rev. 2 (*Guidelines for Media Sanitization* — *Cryptographic Erase*) e padrão de *PII Side-Table / Pointer* vs *Envelope Crypto-Shredding* | Comparação arquitetural entre nunca pôr PII no evento (guardar só `subject_id` no Kafka e manter PII numa tabela mutável isolada) vs cifrar campos sensíveis do evento com DEK por titular. | **Abstract** |

---

### 6. Modelagem de ameaças em 45 minutos: achar o caminho do estrago antes do código (Staff)

**Pergunta central:** como encaixar uma revisão de ameaças rápida, reproduzível e de alto retorno dentro do ritmo normal de engenharia, sem depender de um especialista de segurança em cada sprint nem gerar planilhas de 200 linhas que ninguém lê?

**Armadilhas prováveis:**
- Gastar os primeiros 30 minutos da reunião debatendo controles ("já usamos TLS e WAF") ou probabilidades abstratas ("qual a chance disso acontecer?") antes de saber quais dados o serviço toca e qual o pior estrago possível.
- Convidar 12 pessoas para a sessão e tentar modelar o monólito inteiro de uma vez (a Mozilla recomenda estritamente fatiar serviços grandes e manter entre 2 e no máximo 4–5 participantes).
- Esquecer as fronteiras onde o sistema confia em entrada indireta: *webhooks*, filas assíncronas, arquivos importados, *prompts* alimentados com dados externos e ferramentas de suporte/administração interna.

| Tema | Fonte (link, autor, data) | O que sustenta | Selo |
|---|---|---|---|
| Roteiro cronometrado de 30–45 min centrado em dados e impacto | [Mozilla Rapid Risk Assessment (RRA)](https://infosec.mozilla.org/guidelines/risk/rapid_risk_assessment.html), Mozilla InfoSec | Sessão planejada para **30 minutos** (teto absoluto de 60 min; passar disso é tratado como falha de recorte): 1 min metadados/dono que pode desligar o serviço, 5 min notas e diagrama de fluxo, 5–10 min dicionário de dados, 5–10 min cenários de ameaça (CIA cruzado com reputação, produtividade e finanças), 5 min recomendações priorizadas. Regra de ouro: cortar discussões >1 min sobre controles antes de fechar o impacto. | **Lido** |
| As 4 perguntas estruturantes | [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/) e Adam Shostack (*Threat Modeling: Designing for Security*, Wiley, 2014) | 1. No que estamos trabalhando? 2. O que pode dar errado? (STRIDE nas fronteiras de confiança) 3. O que vamos fazer a respeito? 4. Fizemos um bom trabalho? | **Abstract** (Manifesto) / **Não lido** (livro do Shostack) |
| Guia prático para desenvolvedores | [OWASP Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) | Diagramas de fluxo de dados (DFD) com fronteiras de confiança explícitas e gatilhos de quando reabrir o modelo (nova fronteira externa, novo tipo de dado sensível, mudança de autenticação/autorização). | **Abstract** |

---

## Análise crítica das fontes da série

1. **Conflito de interesse estrutural na literatura de identidade e autorização:** grande parte do conteúdo técnico popular sobre tokens, BFF, *Phantom Token* e ReBAC é escrita por fornecedores comerciais (Auth0/Okta, Curity, Clerk, WorkOS, AuthZed). Embora vários autores dessas empresas também sejam editores das RFCs da IETF (como Parecki na RFC 10017 e Campbell na RFC 8693), os blogs corporativos tendem a subestimar a simplicidade e a robustez de uma **sessão opaca bem-feita no banco/Redis que o time já opera** para aplicações monolíticas ou com um único domínio (`app.exemplo.com` + `api.exemplo.com`). Até a própria **RFC 10017** admite na seção 1 e na seção 7.1 que muitas aplicações web com frontend e API no mesmo domínio **não precisam de OAuth 2.0 entre o navegador e o próprio backend** — podem usar OIDC apenas para login federado e manter uma sessão de aplicação comum por cookie. Essa nuance precisa aparecer com destaque no Artigo 1.
2. **Viés de escala planetária no caso Zanzibar:** o artigo do Google Zanzibar (2 trilhões de tuplas, milhões de RPS, Spanner com relógios atômicos TrueTime) resolve o problema do Google Drive/YouTube/Cloud. No Airbnb (*Himeji*), o volume de quase 1 milhão de RPS justificou um serviço dedicado com CDC e cache distribuído. Para 95% dos sistemas B2B com algumas dezenas de milhares de usuários e permissões organizadas por *workspace* ou projeto, copiar Zanzibar cedo demais cria um problema novo e caríssimo: **fatiar o estado entre o banco transacional do produto e o banco de permissões**, quebrando consultas simples de listagem filtrada (`WHERE`) e introduzindo inconsistência eventual onde antes havia uma transação ACID local.
3. **O ponto cego das RFCs de rotação de *refresh token* na vida real:** a RFC 9700 (seção 4.14.2) descreve de forma limpa a revogação da família inteira ao ver um *refresh token* já invalidado. Ela **não** trata da física das redes móveis nem de múltiplas abas do navegador: uma resposta HTTP `200` do endpoint `/token` que se perde no 4G depois de o servidor já ter girado a chave, ou duas abas acordando da hibernação no mesmo segundo, produzem exatamente a mesma assinatura de um *replay* malicioso. Quem implementa a RFC ao pé da letra sem trava *single-flight* no cliente e sem uma janela curta de tolerância (*grace/overlap period* idempotente) no servidor cria uma fábrica de *logouts* fantasmas em produção.
4. **Limites do *crypto-shredding* na LGPD:** postagens de arquitetura orientada a eventos costumam apresentar *crypto-shredding* como bala de prata jurídica e técnica. Na prática, há dois limites duros que o Artigo 5 precisa expor com honestidade: (a) a própria LGPD (art. 16, I) **autoriza e exige** a conservação para cumprimento de obrigação legal ou regulatória (ex.: registros fiscais, prevenção à lavagem de dinheiro, prontuário médico), então apagar a chave de um usuário inteiro sem separar dados de consentimento/execução opcional dos dados regulatórios quebra o sistema contábil; e (b) antes de criptografar CPF e nome num evento de domínio, a pergunta Staff é *por que o CPF estava no evento de pedido em vez de apenas o identificador interno opaco do cliente?*. Minimização na modelagem ganha de criptografia na complexidade operacional dez vezes em dez.
