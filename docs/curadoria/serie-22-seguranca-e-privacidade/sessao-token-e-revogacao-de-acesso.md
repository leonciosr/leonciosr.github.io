# Dossiê: Sessão, token e o problema real de revogar acesso

Série 22 (*Segurança, Autorização e Privacidade na Arquitetura*), Artigo 1. Nível: **S+** (com camada de decisão **Staff**).
Complementa a seção 1 de [00-referencias.md](./00-referencias.md). Pesquisa concluída em 14 de dezembro de 2026.

---

## 1. Escopo

- **Pergunta que o artigo responde:** quando um time troca sessões no servidor por tokens autossuficientes ("sem estado, para não bater no banco"), o que acontece no minuto em que uma conta sofre invasão, um funcionário é desligado ou um cliente rebaixa permissões — e como desenhar autenticação que aguenta leitura alta sem perder o botão de cortar o acesso agora?
- **O que fica de fora (Filtro Staff 2027):**
  - Zero básico 101: nada de ensinar que um JWT tem `header.payload.signature` em Base64URL, nem diferença escolar entre `401` e `403`, nem tutorial passo a passo de fluxo OAuth Authorization Code.
  - Zero repetição de outras séries: *API keys* para parceiros externos e *webhooks* assinados com HMAC pertencem à Série 11; modelagem de papéis/grafos de permissão (RBAC, ABAC, Zanzibar) é o Artigo 2 desta série; delegação *on-behalf-of* para agentes de IA (RFC 8693) é o Artigo 3; identidade máquina-a-máquina interna (SPIFFE/mTLS) é o Artigo 4.

---

## 2. Tese em uma frase (visão Staff)

**Token autossuficiente não elimina o estado da sessão — só transfere o custo dele da leitura cotidiana para a hora da revogação; a decisão arquitetural real não é "sessão ou JWT", é qual janela de exposição cada operação do negócio tolera e onde mora o freio de emergência quando uma conta precisa cair agora.**

---

## 3. Aplicação do protocolo das 6 perguntas (casos reais e evolução da indústria)

Aplicado ao movimento real da indústria web/OAuth (2015–2026: da moda de SPAs guardando JWTs longos no navegador até a consolidação da RFC 9700 em jan/2025, da RFC 10017 em ago/2026, do padrão Phantom Token e dos postmortems públicos de sessão de GitHub, Okta e Microsoft):

1. **Qual limite quebrou, com número?**
   - Dois limites opostos quebraram nas duas pontas:
     - **Ponta da escala interna:** em arquiteturas com dezenas de microsserviços em fan-out (ex.: 1 requisição externa virando 8 a 15 chamadas internas), consultar um banco central de sessão ou o endpoint `/introspect` do servidor de autorização a cada salto adiciona latência acumulada e transforma o banco de sessão em ponto único de saturação. Isso motivou a adoção de JWTs verificados localmente por chave pública.
     - **Ponta da segurança e revogação:** tokens autossuficientes com vida de horas ou dias criaram janelas cegas inaceitáveis. Os limites de referência atuais da **NIST SP 800-63B-4** (citados pelo OWASP Session Management Cheat Sheet) exigem no nível AAL2 reautenticação em no máximo **24h** e inatividade em **1h** (no AAL3: **12h** e **15 min**). Em incidentes reais, como a condição de corrida de cookies de sessão do **GitHub em março de 2021** (detectada em 2/mar, corrigida em 5–8/mar, exigindo **invalidar 100% das sessões ativas do GitHub.com** por precaução) ou o roubo de tokens de sessão em arquivos HAR no suporte da **Okta em outubro de 2023** (afetando **134 organizações**), a capacidade de invalidar sessões no servidor imediatamente foi a diferença entre conter o incidente e ficar refém do relógio (`exp`).
2. **Quais alternativas foram descartadas e por quê?**
   - *Implicit Grant* e tokens longos no navegador (`localStorage`/`sessionStorage`): descartados formalmente pela **RFC 9700** e pela **RFC 10017** porque qualquer execução única de JavaScript malicioso (XSS, dependência comprometida) exfiltra o token e permite uso fora do navegador da vítima.
   - Isolar tokens em *Web Worker* ou *Service Worker* ou usar apenas **DPoP (RFC 9449)** numa SPA pública como defesa única: a **RFC 10017 (seção 6.3.4)** demonstra que, mesmo com chave privada não exportável no `IndexedDB`, um XSS rodando na origem da aplicação ainda consegue iniciar silenciosamente um novo fluxo de autorização contra o servidor OAuth e amarrar um par novo de tokens a uma chave controlada pelo atacante (*Acquisition and Extraction of New Tokens*). Por isso a RFC 10017 crava na seção 6.3.4.3 que cliente OAuth puro no navegador **não é recomendado** para aplicações de negócio, sensíveis ou que tratam dados pessoais.
   - Rotação de *refresh token* estrita sem tolerância de rede: descartada na prática operacional (ex.: Auth0 adicionando `leeway` / *Rotation Overlap Period*) porque requisições paralelas de múltiplas abas ou perda de pacote TCP na resposta de renovação acionavam o detector de *replay* e deslogavam usuários legítimos em massa.
3. **Qual preço novo aceitaram pagar?**
   - Quem adota **BFF (RFC 10017 §6.1) / Phantom Token (Curity)**: aceita operar um componente de borda com estado (ou cache de introspecção), lidar com proteção rigorosa de CSRF (`SameSite=Strict`, cabeçalho customizado para forçar *preflight* CORS ou *anti-forgery token*, lista branca estrita de destinos no proxy) e concentrar tráfego de saída nos IPs do BFF (exigindo cuidado com *rate limiting* por IP nos serviços internos).
   - Quem adota **Access Token curto (5–15 min) + Refresh Token com rotação (RFC 9700 §4.14.2)**: aceita uma janela residual de até 5–15 minutos para chamadas comuns (ou manter uma *deny-list* / época de segurança para fechá-la) e a complexidade de escrita atômica da árvore/família de *refresh tokens* + coordenação *single-flight* entre abas e threads no cliente.
4. **Como provaram a solução antes de virar 100% do tráfego?**
   - Migração de tokens sem derrubar sessões ativas (padrão documentado na configuração de rotação do Auth0 e em migrações de BFF): aceitar o *refresh token* antigo não rotativo na próxima renovação natural do cliente, emitir o primeiro *refresh token* rotativo da nova família e apagar os não rotativos daquele `client_id` + usuário; para *deny-list* ou checagem de `security_stamp`, rodar primeiro em modo de auditoria (logando quantas requisições teriam sido barradas e medindo o p99 da consulta ao cache local/Redis) antes de bloquear com `401`.
5. **O que mudou anos depois?**
   - Três inflexões históricas importantes até 2026:
     1. O bloqueio de cookies de terceiros nos navegadores (*Intelligent Tracking Prevention* / Safari / Firefox) matou a "autenticação silenciosa via `iframe` oculto" que as SPAs usavam entre 2016 e 2020, empurrando a indústria primeiro para *refresh tokens* com rotação no cliente e, logo depois (com a **RFC 10017 de agosto de 2026**), de volta para cookies `HttpOnly` *first-party* mediados por um **BFF**.
     2. O incidente **Storm-0558 (Microsoft, 2021–2023)** provou o risco sistêmico do modelo puramente criptográfico: uma chave privada de assinatura vazada num *crash dump* permitiu forjar tokens aceitos sem nunca passar pelo login nem por MFA, empurrando chaves de assinatura para HSMs não exportáveis com rotação curta.
     3. Para sistemas distribuídos heterogêneos (SaaS consumindo IdP corporativo externo), esperar o token expirar deixou de bastar, dando origem ao **OpenID Shared Signals Framework (SSF) / CAEP** com eventos *push* de `session-revoked`.
6. **Tradução "Do tamanho do seu problema":**
   - Duas ordens de grandeza abaixo de Google, Netflix ou Airbnb (isto é: um monolito modular ou 2 a 5 serviços no mesmo domínio, até alguns milhares de requisições por segundo), **você não precisa de JWT no cliente, nem de Phantom Token no API Gateway, nem de CAEP**. Um cookie `__Host-id` (`Secure; HttpOnly; SameSite=Lax` ou `Strict`) apontando para uma tabela `sessions` no próprio Postgres (guardando apenas o `SHA-256` do verificador, `user_id`, `expires_at`, `idle_expires_at`, `revoked_at`) — opcionalmente com cache em memória de 30–60s ou Redis que já exista — dá revogação instantânea num `UPDATE`, zero corrida de rotação no navegador, zero superfície de XSS para exfiltração de token e custo adicional de infraestrutura **US$ 0**.

---

## 4. O que muda por nível

- **Sênior (S):** sabe configurar flags corretas de cookie (`Secure`, `HttpOnly`, `SameSite`, `__Host-`), não guarda tokens em `localStorage`, invalida a sessão no servidor ao fazer logout e entende por que um JWT puro não pode ser revogado antes do `exp` sem consultar estado.
- **Sênior Maduro (S+):** desenha rotação de *refresh token* com família e detecção de reuso (RFC 9700) sem criar *logouts* fantasmas sob concorrência (combina *single-flight* / `Navigator.locks` entre abas no cliente com `leeway` idempotente para `N-1` no servidor); protege o banco de sessões guardando *hash* SHA-256 em vez do token puro; e separa janela de revogação de leitura comum versus operações críticas.
- **Staff:** escolhe a arquitetura de sessão pela fronteira de confiança e pela economia operacional (sessão opaca simples vs BFF/Phantom Token vs IdP gerenciado); exige que todo serviço saiba responder "em quantos segundos derrubamos um usuário comprometido *e* como derrubamos todos os usuários se uma chave ou bug de sessão vazar às 3h da manhã?"; e desenha a migração de modelo de sessão sem deslogar a base inteira nem abrir buraco de segurança.

---

## 5. Trade-offs das quatro arquiteturas e mecanismos de revogação

### Comparativo estrutural

| Arquitetura | O que viaja fora da sua rede | Custo na leitura comum | Tempo até revogar acesso | Dor operacional principal |
|---|---|---|---|---|
| **1. Sessão opaca no servidor** (Postgres ou Redis + cookie `__Host-`) | Apenas cookie opaco `HttpOnly` | 1 leitura indexada por requisição (ou cache local de segundos) | **Imediato** (`DELETE`/`UPDATE` na linha ou chave) | Escalar ou replicar o armazenamento se houver dezenas de serviços ou multi-região; exige defesa de CSRF. |
| **2. JWT curto + Refresh Token com rotação** (RFC 9700, mobile / clientes públicos) | Access token (5–15 min) + Refresh token opaco/assinado | Zero I/O de banco nos serviços durante a vida do access token | **Até o TTL do access token** (5–15 min), salvo *deny-list* / versão | Corrida de renovação concorrente (abas, 4G instável) causando falso positivo de roubo e queda da sessão; tokens expostos no cliente se for navegador sem BFF. |
| **3. BFF / Phantom Token na borda** (RFC 10017 + Curity) | Cookie opaco `HttpOnly` (web) ou token opaco (mobile) até o gateway/BFF | 1 consulta no gateway/BFF (cacheada pelo TTL curto ou invalidada por evento); **zero** nos microsserviços internos (recebem JWT curto) | **Segundos a poucos minutos** (invalida no servidor/gateway) | Operar o BFF/gateway como peça crítica no caminho síncrono, regras rígidas de proxy/CORS/CSRF e invalidação do cache da borda. |
| **4. JWT curto + freio de emergência híbrido** (*deny-list* de `jti` / `security_stamp` / CAEP) | Depende do cliente (idealmente combinado com 2 ou 3) | Leitura em memória local sincronizada por pub/sub/stream, ou `GET` barato no Redis só para revogados | **Sub-segundo a poucos segundos** (ou imediato em rotas críticas que checam o banco) | Decidir *fail-open* vs *fail-closed* quando o Redis/canal de revogação atrasa ou cai. |

### Detalhes técnicos que precisam estar cristalinos no artigo

1. **Divisão `identifier.verifier` no banco de sessões (OWASP Session Management Cheat Sheet):**
   - Se a tabela `sessions` guarda o token bruto e alguém obtém leitura da réplica, de um *snapshot* ou de uma injeção SQL de leitura, o atacante sequestra qualquer sessão ativa.
   - Solução barata recomendada pelo OWASP (e RFC 6819 §4.3.2): o cookie entrega `<session_id>.<secret_verifier>` (verificador gerado por CSPRNG com pelo menos 128–160 bits de entropia independente). O banco guarda `id = session_id` (chave primária indexada) e `verifier_hash = sha256(secret_verifier)`. A aplicação busca por `id` e compara o SHA-256 em tempo constante (`timingSafeEqual`). Como o verificador tem alta entropia aleatória, SHA-256 rápido basta (não usar bcrypt/Argon2, que queimaria CPU a cada requisição HTTP!).
2. **A corrida real da rotação de *refresh token* (por que a RFC 9700 pura derruba usuário no 4G):**
   - Pela RFC 9700 §4.14.2, cada `refresh_token` pertence a uma `family_id` (o *grant* original). Ao trocar `RT_1`, o servidor invalida `RT_1` e emite `RT_2` na mesma `family_id`, respeitando o teto absoluto do `RT_1` (RFC 10017 §6.3.2: a rotação **não** pode estender o prazo máximo absoluto indefinidamente). Se alguém apresentar `RT_1` de novo, o servidor não sabe quem é o ladrão e quem é a vítima, então **revoga toda a `family_id`**.
   - **Onde quebra na vida real:**
     - *Caso A (duas abas ou dois componentes no boot):* o `access_token` venceu enquanto o notebook dormia. O usuário abre o navegador; a Aba 1 e a Aba 2 leem `RT_1` e disparam `POST /oauth/token` quase juntas. A Aba 1 chega primeiro, gira para `RT_2`. A Aba 2 chega 40 ms depois com `RT_1` → servidor acha que é *replay* de atacante e mata a sessão das duas abas!
     - *Caso B (resposta perdida no 4G):* o celular no elevador envia `RT_1`. O servidor processa, faz `COMMIT` invalidando `RT_1` e emitindo `RT_2`, mas a conexão TCP cai antes de o celular receber a resposta HTTP. O SDK do celular faz *retry* honesto com `RT_1` → servidor mata a família inteira!
   - **A engenharia completa da solução (cliente + servidor):**
     - *No cliente:* trava de voo único (*single-flight*): dentro da mesma aba, uma única `Promise` em voo para renovação; entre abas do navegador, [`Web Locks API` (`navigator.locks.request`)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API) + `BroadcastChannel` (ou leitura fresca do armazenamento compartilhado ao adquirir o lock) para que a segunda aba veja que a primeira já renovou e nem chame a rede.
     - *No servidor:* **janela curta de tolerância (`leeway` / *overlap period*) restrita à geração imediatamente anterior (`N-1`)**, de 5 a 10 segundos (ex.: parâmetro `leeway` do Auth0, desligado por padrão!). Se `RT_1` chegar de novo dentro de 5s da rotação para `RT_2` (e nenhum `RT_2` ainda tiver sido rotacionado para `RT_3`), não trate como roubo: devolva um novo access token (ou o resultado idempotente daquela transição) sem revogar a família. Se chegar fora da janela, **ou** se `RT_2` já virou `RT_3` e alguém apresentar o avô `RT_1` (`N-2`), aí sim: revogue toda a `family_id` na hora e dispare alerta de segurança (`ferrt`).
3. **Como revogar o access token que ainda tem 10 minutos de vida:**
   - **Por operação (duas velocidades):** leitura de catálogo/feed aceita o JWT válido por até 5–10 min; operações de mão única (transferir dinheiro, exportar base, mudar e-mail/senha, criar chave de API, excluir conta) conferem o estado vivo do usuário/sessão no banco (ou exigem reautenticação recente — `auth_time`).
   - **Deny-list cirúrgica por `jti` ou `sid`:** em vez de guardar *todos* os tokens válidos no Redis (o que recria a sessão completa), guarde no Redis **apenas os revogados**, com `TTL = exp - agora`. Se o access token dura 10 minutos e 50 sessões são revogadas por hora, o Redis tem 8 ou 10 chaves minúsculas em memória, não 500 mil! Melhor ainda: propagar essa minúscula lista para a memória local das instâncias via pub/sub ou stream a cada poucos segundos, mantendo validação local sem chamada de rede por requisição.
   - **Época de segurança por usuário (`security_stamp` / `token_version` / `tokens_valid_after`):** uma coluna inteira ou timestamp na tabela `users` incrementada quando o usuário troca senha, perde o celular, sofre rebaixamento de papel ou é desligado. Qualquer token cujo `ver < user.token_version` (ou `iat < user.tokens_valid_after`) morre de uma vez em todos os dispositivos.

---

## 6. Análise crítica das fontes (para transparência no texto)

- **RFC 9700 (jan/2025) e RFC 10017 (ago/2026)** são consensos maduros da IETF e formam a espinha dorsal normativa do artigo (**Lido**). Mesmo assim, ambas assumem que existe uma separação OAuth (Cliente / Authorization Server / Resource Server). A própria RFC 10017 (§1 e §7.1) ressalva que aplicações *single-domain* sem terceiros podem simplesmente usar cookies de sessão tradicionais sem OAuth entre frontend e API — ponto em que o artigo precisa proteger o leitor contra *overengineering*.
- **Curity (Phantom Token)** é documentação de fornecedor de API Gateway/Identity Server (**Lido**): o padrão arquitetural é excelente e neutro de fornecedor quando há dezenas de microsserviços internos, mas não vale o custo operacional de um gateway stateful para quem tem um monólito e dois workers.
- **Preços de dezembro de 2026 (Cognito, Auth0, Clerk — Lido):** cada fornecedor usa uma unidade de cobrança diferente (**MAU** bruto no Cognito e Auth0 versus **MRU** — usuário que retorna ≥ 24h após cadastro — no Clerk), o que distorce comparações ingênuas. Além disso, detalhes cruciais de segurança ficam escondidos nas letras miúdas das tabelas de planos: no Cognito, o plano *Lite* (US$ 0,0055/MAU) **não tem rotação de refresh token** (só a partir do *Essentials*, US$ 0,015/MAU); no Clerk Hobby gratuito, a duração da sessão é **fixa em 7 dias** (personalizar exige o Pro de US$ 25/mês); no Auth0, *OIDC Back-Channel Logout* e *Continuous Session Protection* aparecem restritos ao plano **Enterprise**. Mostrar esses três detalhes concretos entrega enorme valor prático de Staff.

---

## 7. Fontes do artigo e selos

| Fonte | Papel no artigo | Selo |
|---|---|---|
| [RFC 9700: Best Current Practice for OAuth 2.0 Security](https://www.rfc-editor.org/rfc/rfc9700) (jan/2025) | Seções 4.10 (DPoP/mTLS e restrição de audiência) e 4.14 (rotação de refresh token e revogação da família no reuso). | **Lido** |
| [RFC 10017: OAuth 2.0 for Browser-Based Applications](https://www.rfc-editor.org/rfc/rfc10017) (ago/2026) | Seções 1, 5, 6.1 (BFF e regras de cookie/CSRF/proxy) e 6.3 (teto fixo na rotação e por que cliente OAuth puro no browser não é recomendado para dados sensíveis). | **Lido** |
| [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) | Entropia CSPRNG ≥ 128/160 bits, padrão `identifier + verifier` com SHA-256 no banco, proibição de `localStorage`, limites NIST SP 800-63B-4, revogação de IDs em graça no logout e `Clear-Site-Data`. | **Lido** |
| [Curity: The Phantom Token Approach](https://curity.io/resources/learn/phantom-token-pattern/) | Tradução de token opaco externo em JWT interno na borda, com cache. | **Lido** |
| [Auth0 Docs: Refresh Token Rotation](https://auth0.com/docs/secure/tokens/refresh-tokens/refresh-token-rotation) e [Configure Refresh Token Rotation](https://auth0.com/docs/secure/tokens/refresh-tokens/configure-refresh-token-rotation) | Mecânica de família, `leeway` desligado por padrão, regra `N-1` aceito na janela vs `N-2` disparando revogação total. | **Lido** |
| [GitHub Blog: How we found and fixed a rare race condition in our session handling](https://github.blog/2021-03-18-how-we-found-and-fixed-a-rare-race-condition-in-our-session-handling/) (18/03/2021) | Caso real de vazamento cruzado de cookie de sessão no servidor e revogação global de todas as sessões do GitHub.com. | **Lido** |
| Incidente Okta HAR files (out/2023) e Incidente Microsoft Storm-0558 (2021–2023, relatório CSRB) | Exfiltração de sessões vivas via arquivos HAR de diagnóstico (134 organizações) e falsificação total de tokens via chave privada de assinatura vazada em *crash dump*. | **Abstract** |
| [OpenID Shared Signals Framework (SSF) / CAEP](https://openid.net/wg/sse/) | Eventos assíncronos `session-revoked` entre provedor de identidade e serviços consumidores. | **Abstract** |
| [Amazon Cognito Pricing](https://aws.amazon.com/cognito/pricing/), [Auth0 Pricing](https://auth0.com/pricing) e [Clerk Pricing](https://clerk.com/pricing) (dez/2026) | Conta real de custos e armadilhas de recursos de sessão/rotação por plano, comparada à sessão própria em Postgres/ElastiCache ([Série 14](/blog/redis-lock-distribuido/)). | **Lido** |

---

## 8. Ilustração interativa (`<StepDiagram>`)

Um `<StepDiagram>` em SVG preto e branco (usando estritamente `.dg`, `.dg-box`, `.dg-box--solid`, `.dg-box--ghost`, `.dg-line`, `.dg-line--dashed`, `.dg-line--thick`, `.dg-text`, `.dg-text--soft`, `.dg-text--on`, `.dg-text--mono`) com 6 passos mostrando **Rotação de família de *refresh token*, detecção de roubo e a corrida real de rede/abas**:
1. **Login e abertura da família (`fam_9a`):** servidor emite `AT_1` (curto, 10 min) e `RT_1` (geração 1 da família `fam_9a`, teto absoluto de 8h).
2. **A janela do access token:** enquanto `AT_1` não vence, a API valida assinatura localmente sem ir ao banco; é também a janela máxima de exposição se `AT_1` vazar sozinho.
3. **Renovação normal (geração 1 → 2):** `AT_1` expira; o cliente apresenta `RT_1`, o servidor grava atomicamente `RT_1` como usado e entrega `AT_2 + RT_2`.
4. **A armadilha da vida real (aba concorrente ou queda no 4G):** uma segunda aba (ou *retry* após pacote perdido) envia `RT_1` 120 ms depois. Sem proteção, o servidor confunde com atacante; com *single-flight* no cliente e janela `leeway` curta (5s, só para `N-1`), a corrida legítima passa sem derrubar o usuário.
5. **Roubo real detectado (reuso fora da janela ou de `N-2`):** um atacante que copiou `RT_1` tenta trocá-lo minutos depois (ou quando a família já está em `RT_3`). O servidor vê um ancestral inválido fora do `leeway`.
6. **Freio de emergência na família inteira:** como o servidor não tem como saber se quem usou primeiro foi o dono ou o invasor, ele **revoga toda a família `fam_9a`** (incluindo o `RT` ativo) e registra o alerta; o ataque para e o usuário legítimo é forçado a reautenticar.

---

## 9. Esqueleto do artigo (`src/content/blog/sessao-token-e-revogacao-de-acesso.mdx`)

1. **Abertura com cenário concreto e tese:** sexta-feira, 17h40, desligamento litigioso ou alerta de credencial vazada num arquivo HAR de suporte; o administrador clica em "Desativar usuário", recebe `200 OK`, e o invasor continua exportando relatórios por mais 23 horas porque o "token sem estado para não bater no banco" ainda não venceu. Tese Staff.
2. **O falso dilema do "sem estado":** estado não desaparece, só muda de endereço e de momento de cobrança. O que a RFC 10017 (ago/2026) lembra logo na largada sobre apps no mesmo domínio vs OAuth completo, e a tabela comparativa das 4 arquiteturas.
3. **Sessão opaca bem-feita (o ponto de partida subestimado):** cookie `__Host-`, `HttpOnly`, `Secure`, `SameSite`, os dois relógios (inatividade + teto absoluto, limites NIST SP 800-63B-4) e o detalhe que separa implementação amadora de madura: separar `session_id` e `verifier` guardando só `SHA-256` no Postgres/Redis para que um vazamento de leitura ou backup não entregue sessões vivas.
4. **JWT curto + Refresh Token com rotação (e a corrida que derruba cliente no 4G):** como a RFC 9700 (§4.14.2) transforma roubo passivo em detecção ativa por família de tokens, por que a rotação nunca deve estender o teto absoluto (RFC 10017 §6.3.2), o `<StepDiagram>` passo a passo, e a dupla obrigatória em produção: *single-flight* entre abas (`Web Locks API`) no cliente + janela `leeway` restrita a `N-1` em SQL atômico no servidor.
5. **BFF e Phantom Token: opaco para fora, estruturado para dentro:** por que a RFC 10017 desencoraja cliente OAuth puro no navegador para sistemas de negócio (mesmo com Web Worker ou DPoP), como o BFF e o *Phantom Token* (Curity) combinam o melhor dos dois mundos e qual o preço operacional novo na borda (CSRF, lista branca de destinos, concentração de IP).
6. **Como matar um token antes do `exp` (o freio de emergência):** duas velocidades por risco da rota, *deny-list* invertida por `jti`/`sid` com TTL residual (memória quase zero), versão/época por usuário (`token_version` / `security_stamp`) e sinais assíncronos (OpenID SSF / CAEP) quando o IdP é externo.
7. **`## Como falha em produção`:** 7 modos de falha concretos, ancorados em postmortems e documentações verificadas (corrida do GitHub mar/2021 e a necessidade de um botão de revogação global; roubo via arquivos HAR na Okta out/2023; roubo da chave privada de assinatura no Storm-0558; `leeway = 0` derrubando usuários móveis; logout só no navegador ou esquecendo o token em período de graça; sessão em Redis com política de despejo `allkeys-lru`; token inchado com permissões estourando 8 KB de header).
8. **`## Do tamanho do seu problema`:** conta honesta em dezembro de 2026 (sessão própria no Postgres/Redis existente vs Cognito Lite/Essentials/Plus vs Clerk Hobby/Pro vs Auth0 Free/Essentials/B2B/Enterprise, expondo as pegadinhas reais de cada tabela de preços) e sinais objetivos de troca.
9. **`## Quando usar e quando evitar`**
10. **`## Como decidir (visão staff)`:** as 4 perguntas de revisão de arquitetura, como migrar sem deslogar todo mundo e como provar antes de virar a chave.
11. **`## Para aprofundar`:** links primários comentados.

## Correções após a revisão crítica (19/12/2026)

- **Clerk (corrigido, Lido em clerk.com/pricing):** Hobby grátis até 50 mil MRUs com sessão fixa de 7 dias; Pro US$ 25/mês (US$ 20 no anual) com os mesmos 50 mil MRUs e US$ 0,02 por MRU de 50.001 a 100.000. Em 25 mil MRUs a conta é US$ 25/mês, não ~US$ 325. A frase "Clerk custa mais que o Cognito Essentials" deixou de existir.
- **Janela de tolerância (leeway):** o texto agora diz que 5 a 10 s cobrem só a corrida entre abas. A resposta perdida no 4G ganhou parágrafo próprio com as saídas: tolerância maior com custo explícito (Cognito aceita até 60 s), reentrega idempotente da resposta da rotação ao mesmo `RT_1`, ou aceitar e medir o novo login raro. Diagrama: passo 3 sem "4G"; passo 4 diz que a janela curta não distingue o ladrão do celular que perdeu a resposta. Auth0: desligado por padrão, em segundos, sem valor recomendado (exemplo da doc usa 3).
- **Okta (corrigido, Lido no post de 3/nov/2023):** 134 clientes tiveram arquivos acessados; sessões de 5 foram sequestradas. Link trocado de `sec.okta.com/harfiles` para o post de causa raiz.
- **Nginx:** 400 "Request Header Or Cookie Too Large" por padrão (buffers de 8 KB); 431 citado como resposta de outros servidores. ALB e CloudFront saíram (sem fonte).
- **RFC 9700:** "família" e `family_id` deixaram de ser atribuídos à RFC; a RFC manda revogar o token ativo ao detectar reuso; "família" ficou como vocabulário de provedores (Auth0).
- **Deny-list:** "uma dúzia de chaves" virou "algumas centenas, milhares no máximo", marcado como estimativa.
- **Abertura** marcada como hipotética ("Imagine"); frase quebrada consertada.
- **Siglas explicadas:** `jti`, `exp`, `kid`, `sid`, `sub`, `auth_time`, SSO, KMS/HSM, MAU/MRU, *game day*; "RTO de revogação" virou "prazo máximo de revogação"; "Multi-AZ" virou "réplica em outra zona".
- **101 cortado:** lista de flags do cookie reduzida ao `__Host-` e ao *cookie tossing*; NIST com os dois relógios (AAL2 24 h/1 h; AAL3 12 h/15 min).
- **OWASP no logout:** sem "5 segundos" atribuídos à OWASP.
- **Falha #5** mantida aqui como lugar canônico do token inchado (o artigo 2 linka para cá); "tema do Artigo 2" virou link.
- **GitHub 2021:** datas (2, 5 e 8 de março) e motivo da revogação global; tirado o exagero "consolidou na indústria".
- **Storm-0558:** data corrigida para 2023, link para o relatório do CSRB (2024) e ressalva de que não se determinou como a chave foi obtida (Abstract: página e cobertura de imprensa; PDF não lido).
- 25 travessões removidos; exclamação removida; `date` 2026-12-19; Auth0 e CSRB adicionados em "Para aprofundar".
- **Não verificado:** "Continuous Session Protection" restrito ao Enterprise (o texto agora cita só o Back-Channel Logout); preço do Auth0 Professional (500 ou 1.000 MAUs) a conferir no dia de publicar; 60 s do Cognito aceitos do relatório da revisão.

## Correções após a rodada 2 (19/12/2026)

- **BFF e Phantom Token separados:** o BFF é o que a RFC 10017 recomenda (6.1 e 6.1.4.3); o Phantom Token é padrão descrito pela Curity, fora da RFC. Tirado o "popularizado pela Curity" (sem fonte). Linha 3 da tabela: "BFF da RFC 10017 + tradução no gateway".
- **RFC 9700 §2.2.2 (Lido):** "Refresh tokens for public clients MUST be sender-constrained or use refresh token rotation". O texto agora apresenta as duas defesas e diz que o token amarrado ao remetente (DPoP ou mTLS) não tem a corrida, ao custo de gerir chave por aparelho e depender de suporte do provedor.
- **Storm-0558:** ressalva de que KMS/HSM reduz a chance de vazamento, mas não prova que teria evitado o caso, porque o CSRB não determinou como a chave foi obtida.
- **Janela de tolerância única:** "5 a 10 s" saiu; agora "poucos segundos (Auth0 usa 3 no exemplo; o diagrama usa 5)".
- **Auth0** com rótulo B2C/B2B (US$ 35/150 e US$ 240/800), coerente com o artigo 3.
- **Jargão:** XSS, níveis AAL2/AAL3 do NIST, CSRF na tabela; "múltiplos fatores" marcado como configuração do provedor (não é exigência da RFC).
- **Logout cosmético:** frase reescrita em duas; OWASP pede revogar todos os identificadores da mesma sessão lógica, inclusive em período de tolerância.
- **Não verificado:** limite e código do Nginx (400, buffers de 8 KB) não reconferido; PDF do CSRB não lido; preços B2B do Auth0 aceitos da revisão.
