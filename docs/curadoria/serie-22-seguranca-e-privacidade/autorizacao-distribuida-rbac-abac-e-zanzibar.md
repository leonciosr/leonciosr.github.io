# Dossiê: Autorização em sistemas distribuídos: RBAC, ABAC e ReBAC (Zanzibar)

Série 22 (*Segurança, Autorização e Privacidade na Arquitetura*), Artigo 2. Nível: **S+** (com camada de decisão **Staff**).
Complementa a seção 2 de [00-referencias.md](./00-referencias.md) e dá continuidade direta ao Artigo 1 ([sessao-token-e-revogacao-de-acesso.mdx](../../../src/content/blog/sessao-token-e-revogacao-de-acesso.mdx)). Pesquisa atualizada em **15 de dezembro de 2026**.

---

## 1. Escopo

- **Pergunta que o artigo responde:** quando papéis fixos (RBAC) e regras por atributos (ABAC) param de caber numa linha de código ou num único serviço, qual modelo de autorização resolve o problema sem criar um monstro operacional — onde deve morar a decisão (no código do serviço, em biblioteca/sidecar embutido ou num motor centralizado estilo Zanzibar) e como evitar que uma permissão recém-revogada continue valendo em cache ou réplica?
- **O que fica de fora (Filtro Staff 2027):**
  - **Zero código-fonte:** nenhum bloco de código (SQL, Rego, Cedar, YAML, `.zed`, Go ou TypeScript) nem sintaxe de programação. Schemas, tuplas e fluxos entram apenas em prosa clara, tabelas comparativas e `<StepDiagram>`.
  - **Zero básico 101:** nada de explicar a diferença escolar entre autenticação (`401`) e autorização (`403`), nem listar definições introdutórias de *Permission*, *Role* e *User* como quem nunca desenhou um sistema.
  - **Zero invasão de outras séries:** autenticação na borda (*API keys*, HMAC) fica na Série 11; isolamento multi-tenant no banco (`tenant_id`, RLS do Postgres) fica na Série 18; filtragem de autorização em pipelines de RAG fica na Série 16; delegação composta para agentes de IA (`RFC 8693`, `sub` + `act`, MCP) fica no Artigo 3 desta mesma Série 22.

---

## 2. Tese em uma frase (visão Staff)

**Autorização não quebra porque faltou um grafo distribuído; ela quebra quando o time mistura *quem* decide com *onde* está o dado para decidir — empurrando permissões para dentro do JWT até estourar o proxy, duplicando regras divergentes em dez serviços, ou fatiando o banco de permissões do banco do produto sem resolver consistência causal (*new enemy*) e listagem paginada (*ListObjects*).**

---

## 3. Aplicação do protocolo das 6 perguntas (casos reais e evolução da indústria)

Aplicado ao ciclo de evolução de autorização em sistemas distribuídos (do paper fundador do Google Zanzibar em 2019 às arquiteturas públicas de Airbnb Himeji e Carta AuthZ em 2021, até a consolidação de OpenFGA na CNCF em 2025, SpiceDB/AuthZed, OPA e AWS Cedar / Amazon Verified Permissions em 2025–2026):

1. **Qual limite quebrou, com número?**
   - **No Google Zanzibar (marco fundador, 2019):** necessidade de unificar permissões finas de Drive, Docs, YouTube, Calendar e Cloud IAM armazenando mais de **2 trilhões de tuplas/ACLs**, respondendo a **milhões de consultas por segundo** com latência **p95 menor que 10 ms** e disponibilidade acima de **99,999%** ao longo de três anos.
   - **No Airbnb Himeji (2021):** ao sair do monolito Ruby on Rails para arquitetura orientada a serviços (SOA), colocar checagens na camada de apresentação gerou duplicação de regras e *fan-out* lento na leitura. O serviço centralizado Himeji assumiu o tráfego de autorização até ultrapassar **850 mil checagens por segundo**, com **p99 de 12 ms**, **99,999% de disponibilidade** e cerca de **98% de taxa de acerto no cache** invalidado via CDC (*SpinalTap* sobre Kafka).
   - **Na Carta AuthZ (2021):** a empresa mantinha **cinco sistemas de permissão conflitantes**. Ao tentar primeiro distribuir permissões dentro de tokens JWT codificados entre serviços, usuários avançados (*power users*) com milhares de participações faziam a geração do token travar e o tamanho do token se aproximar de **1 MB** — quebrando cabeçalhos HTTP e latência. A migração para um motor inspirado no Zanzibar devolveu checagens abaixo de **10 ms**.
2. **Quais alternativas foram descartadas e por quê?**
   - **Lista de permissões dentro do JWT:** quebra assim que um usuário participa de dezenas ou centenas de recursos/organizações (estoura o limite de 8–16 KB de cabeçalhos em proxies ou encosta em 1 MB como na Carta) e congela permissões revogadas até a expiração do token.
   - **Checagens espalhadas nos serviços de apresentação (Airbnb pré-Himeji):** cada tela ou API BFF reimplementava regras diferentes para o mesmo recurso; uma brecha numa rota nova expunha dados que outra rota bloqueava.
   - **Cache simples com TTL sem token de consistência:** cria o *new enemy problem* — entre a revogação e a expiração do TTL (ou atraso da réplica), um usuário removido ainda lê documentos novos criados na mesma pasta.
3. **Qual preço novo aceitaram pagar?**
   - **Separar o banco de permissões do banco transacional do produto:** todo time que adota um PDP externo estilo Zanzibar (OpenFGA, SpiceDB, Himeji) descobre imediatamente a dor de sincronizar tuplas (escrita dupla ou CDC confiável) e a dor de **listagens paginadas e busca** (*"mostre os 50 documentos mais recentes contendo 'orçamento' que Alice pode ver"*), porque o filtro de texto/ordenação está no Postgres/Elasticsearch e a permissão está no grafo externo.
   - **Latência de rede vs frescor de política:** colocar o PDP como serviço centralizado adiciona salto de rede e exige SLA altíssimo (se o serviço de autorização cai, o produto inteiro trava); rodar o PDP como biblioteca embutida ou *sidecar* (OPA, Cedar) zera o salto de rede, mas exige distribuição de pacotes de políticas/dados e controle de divergência entre versões.
4. **Como provaram a solução antes de virar 100% do tráfego?**
   - O padrão consolidado de migração em motores ReBAC (documentado em guias de SpiceDB/AuthZed e OpenFGA e adotado em migrações reais como a da Carta) segue cinco etapas: modelagem declarativa do esquema → carga retroativa (*backfill*) idempotente das relações legadas + assinatura de eventos/CDC → **modo sombra (*shadow mode*)** avaliando tráfego real (começando por amostragem de 1% a 10% até 100%) enquanto a regra antiga ainda decide, registrando cada divergência `ALLOW`/`DENY` com o par sujeito-objeto-ação → corte gradual (*cutover*) só após janela sustentada de **zero divergências inexplicáveis** (por exemplo, 7 dias consecutivos) → remoção das tabelas e regras antigas.
5. **O que mudou anos depois?**
   - Entre 2023 e 2026 o ecossistema deixou de exigir que empresas normais construíssem um "Zanzibar em casa" do zero (como Airbnb e Carta precisaram fazer em 2021):
     - **OpenFGA** (nascido na Auth0/Okta) avançou para **CNCF Incubating em outubro de 2025**, documentando nativamente modos de consistência (`MINIMIZE_LATENCY` vs `HIGHER_CONSISTENCY`) e os três padrões explícitos de *Search with Permissions*.
     - **SpiceDB / AuthZed** popularizou `ZedTokens` (equivalente aberto dos *zookies* do Zanzibar) sobre bancos relacionais comuns (Postgres/CockroachDB), evitando a dependência exclusiva do Spanner.
     - **AWS Cedar** (e o serviço gerenciado **Amazon Verified Permissions**) trouxe verificação formal de políticas e reduziu o preço de requisições simples para **US$ 5,00 por milhão de checagens** (US$ 0,000005 por chamada), tornando ABAC/RBAC tipado acessível sem operar infraestrutura própria.
     - No **OWASP Top 10:2025**, **Broken Access Control (`A01:2025`)** manteve o **1º lugar** entre os riscos mais críticos (incorporando SSRF na edição de 2025), reforçando que falhas de autorização continuam sendo a principal causa de exposição de dados.
6. **Tradução "Do tamanho do seu problema":**
   - Um SaaS B2B com 5 mil a 50 mil usuários e papéis por organização (`admin`, `editor`, `viewer`), sem compartilhamento recursivo de pastas nem herança entre dezenas de microsserviços, **não precisa** operar um cluster SpiceDB/OpenFGA nem um pipeline de CDC. Tabelas relacionais bem indexadas no Postgres que o produto já usa (ou biblioteca embarcada/RLS quando cabe) resolvem tudo em uma única transação ACID, com latência de sub-milissegundo, consistência forte nativa e zero custo extra de rede ou infraestrutura.

---

## 4. O que muda por nível

- **Sênior (S):** conhece RBAC básico, aplica verificação de permissão no servidor (não só na interface) e evita IDOR checando pertencimento do recurso antes de responder.
- **Sênior Maduro (S+):** distingue claramente quando RBAC explode em papéis artificiais, quando ABAC (OPA/Cedar) resolve atributos dinâmicos melhor que um grafo e quando ReBAC (Zanzibar/OpenFGA/SpiceDB) se paga por causa de herança hierárquica; entende a separação entre **PEP** (ponto de aplicação) e **PDP** (motor de decisão) e sabe projetar a integração de busca e listagem paginada (*Search, then Check*, índice local via `/changes` ou *ListObjects*).
- **Staff:** dimensiona a arquitetura pelo custo total de consistência e acoplamento: exige resposta explícita para o **New Enemy Problem** (uso de *zookie*/`ZedToken` ou leitura forte após revogação), protege o sistema contra o estouro de listagens e sincronização dividida entre banco do produto e banco de permissões, decide entre biblioteca embutida, *sidecar*, serviço centralizado ou gerenciado com conta financeira real, e conduz a migração com *shadow mode* e taxa zero de divergência antes do *cutover*.

---

## 5. Eixos técnicos centrais para o artigo

### A. RBAC vs ABAC vs ReBAC (Zanzibar) — o eixo do que muda

| Dimensão | RBAC (baseado em papéis) | ABAC (baseado em atributos) | ReBAC / Zanzibar (baseado em relações) |
|---|---|---|---|
| **Pergunta que responde** | "Qual papel fixo esse usuário tem?" | "A combinação de atributos do sujeito, recurso e ambiente satisfaz a regra?" | "Existe um caminho válido no grafo entre o usuário e este objeto?" |
| **Exemplo real** | `admin` pode apagar usuários do tenant | Gerente aprova reembolso até R$ 10 mil no horário comercial | Alice é editora da pasta pai, logo herda leitura/edição no documento filho |
| **Onde brilha** | SaaS B2B com permissões por organização/projeto | Regras comerciais, conformidade, alçadas, horário, país, estado do recurso | Compartilhamento estilo Google Drive, equipes aninhadas, recursos com donos e hierarquias profundas |
| **Onde quebra** | **Explosão de papéis** (`editor_projeto_X_somente_leitura_fatura`) quando há exceção por objeto | Difícil auditar "quem tem acesso a este arquivo?" sem avaliar todas as combinações | Custo de operar grafo separado do banco transacional; listagens paginadas com filtros mistos |

### B. Onde mora a decisão: PEP vs PDP em quatro topologias

1. **No código do próprio serviço (monolito ou banco compartilhado):** PEP e PDP juntos na transação SQL. Latência mínima, consistência ACID automática, listagem paginada nativa (`JOIN` / `WHERE`). Quebra quando dezenas de serviços independentes precisam compartilhar as mesmas regras sem duplicação nem acesso direto ao mesmo banco.
2. **Biblioteca embutida no processo (ex.: SDK Cedar ou pacote de regras versionado):** PEP e PDP no mesmo processo em memória. Zero salto de rede, sub-milissegundo, mas exige mecanismo seguro de distribuição de políticas/dados e disciplina para manter versões sincronizadas entre serviços em linguagens diferentes.
3. **Sidecar local por pod/serviço (ex.: OPA com bundles ou proxy Envoy `ext_authz`):** PEP no gateway/app, PDP em `localhost`. Isola linguagens diferentes mantendo a chamada local, bom para ABAC com políticas e contexto enxuto; sofre quando o conjunto de fatos necessários para decidir passa de dezenas de megabytes por instância.
4. **PDP centralizado pela rede (ex.: OpenFGA, SpiceDB, Amazon Verified Permissions, Himeji):** PEP em cada serviço, PDP central com armazenamento próprio e cache distribuído. Único modelo que comporta grafos gigantes de relações entre objetos (ReBAC), mas introduz salto de rede, dependência crítica de disponibilidade, desafio de *ListObjects* + paginação e exigência de controle de consistência (*zookie* / `ZedToken`).

*(Observação prática importante de produção: na vida real, sistemas maduros frequentemente **combinam** modelos — por exemplo, ReBAC responde "Alice pertence ao grupo de revisores deste contrato?" e ABAC decide "e o valor do contrato está dentro da alçada dela hoje?").*

### C. O *New Enemy Problem* e consistência de permissões em cache

Duas formas complementares pelas quais o *New Enemy Problem* acontece:
1. **Caso clássico do paper Zanzibar (ordenamento causal entre revogação e criação):** Alice remove Bob da pasta confidencial em `T2`; um segundo depois, em `T3`, Alice faz upload de `Doc B` sigiloso nessa pasta. Se a checagem de Bob atingir uma réplica/cache parado em `T1`, o cache ainda acha que Bob tem acesso à pasta e vaza `Doc B` — um documento que nasceu *depois* da demissão/revogação de Bob.
2. **Vazamento direto pós-revogação e falha de *read-your-writes*:** um usuário perde o cargo de administrador ou tem um compartilhamento removido, mas continua operando por minutos porque o cache local ou réplica atrasada responde `ALLOW`; ou, no sentido oposto, um usuário cria um projeto e toma `403` na tela seguinte porque o cache ainda não recebeu a escrita.

Como os motores modernos resolvem isso:
- **Google Zanzibar (*zookie*) e SpiceDB (`ZedToken`):** toda escrita de permissão (e escrita de recurso protegido associado) devolve um token opaco de versão/instante. A aplicação guarda esse token junto ao recurso no banco de produto ou na sessão/requisição e o passa nas checagens com modo `at_least_as_fresh`: o cache só responde se já estiver naquele snapshot ou mais recente; se estiver atrasado, busca um nó/snapshot atualizado.
- **OpenFGA:** expõe modos explícitos por chamada (`MINIMIZE_LATENCY` usando cache para leitura comum vs `HIGHER_CONSISTENCY` furando o cache direto no banco para ações críticas ou logo após revogações).
- **Airbnb Himeji:** atacou a janela do cache usando invalidação ativa por **CDC (*SpinalTap* → Kafka)** para manter o cache em memória ~98% atualizado em milissegundos, aceitando o custo operacional de manter uma malha inteira de streaming e particionamento.

### D. O problema esquecido: *ListObjects* e busca paginada

Checar *"Alice pode editar o documento 123?"* é rápido. O que derruba arquiteturas novas de autorização é a tela inicial do produto: *"Liste os 20 documentos mais recentes contendo 'contrato' que Alice pode ver, ordenados por data de atualização"*.
Os três padrões documentados pelo OpenFGA (*Search with Permissions*) e suas armadilhas:
1. **Buscar no banco do produto e filtrar em lote depois (*Search, then Check*):** bom quando a busca já restringe a poucas dezenas de itens; quebra a paginação se a página de 20 itens retorna 18 proibidos (virando páginas sem fim ou vazando contagem total).
2. **Pedir a lista de IDs permitidos ao PDP primeiro (`ListObjects` / `LookupResources`) e filtrar no banco:** funciona enquanto o usuário tem acesso a centenas de objetos; explode em tamanho de cláusula e latência quando um administrador tem acesso a 200 mil documentos.
3. **Índice local materializado via stream de mudanças (`/changes` ou CDC):** devolve a velocidade de `JOIN`/`WHERE` no banco de busca, ao preço de consistência eventual que precisa de checagem pontual em resultados críticos.

---

## 6. Análise crítica das fontes (para transparência no texto)

- **Viés do paper do Google Zanzibar (2019):** é o marco fundador indiscutível do ReBAC moderno, mas descreve uma infraestrutura apoiada no **Google Spanner e TrueTime** (relógios atômicos sincronizados globalmente). Times fora do Google que copiam a promessa sem entender essa base precisam substituir o TrueTime por mecanismos de token/versão em bancos comuns (como faz o SpiceDB sobre Postgres/CockroachDB) e aceitar trade-offs diferentes de latência em escrita multi-região.
- **Viés de fornecedores de autorização:** empresas como AuthZed, Okta/OpenFGA e plataformas comerciais de autorização têm incentivo direto para retratar todo `if` de permissão no backend como "dívida técnica mortal que exige um serviço de grafo dedicado". Na prática, para a maioria dos produtos B2B com papéis bem comportados por organização, uma camada centralizada dentro do próprio monolito/banco relacional tem menor latência, zero inconsistência eventual e menor risco operacional do que um PDP externo.
- **Preços e esforço operacional (dezembro de 2026):** Amazon Verified Permissions baixou de forma agressiva o custo por requisição simples (**US$ 5,00 por milhão de checagens**), tornando modelos ABAC gerenciados baratos no início, enquanto AuthZed Cloud cobra por capacidade computacional (partindo na casa de **US$ 2/hora** por capacidade gerenciada, sem penalizar por quantidade de tuplas armazenadas). Em compensação, auto-hospedar OpenFGA ou SpiceDB é gratuito em licença (Apache-2.0), mas transfere 100% da conta de HA, backups, monitoramento de latência de grafo e pipeline de sincronização para o time de plataforma.

---

## 7. Fontes do artigo e selos

| Fonte | Papel no artigo | Selo |
|---|---|---|
| [OpenFGA Docs: Query Consistency Modes](https://openfga.dev/docs/interacting/consistency) e [Search with Permissions](https://openfga.dev/docs/interacting/search-with-permissions) | Documentação viva (CNCF Incubating desde out/2025) sustentando os modos `MINIMIZE_LATENCY` vs `HIGHER_CONSISTENCY` e os 3 padrões de busca com permissão. | **Abstract** (trechos oficiais verificados via busca em dez/2026) |
| [AuthZed / SpiceDB Docs: Consistency](https://authzed.com/docs/spicedb/concepts/consistency) e [AuthZed Pricing](https://authzed.com/pricing) | Documentação viva de `ZedTokens` (`minimize_latency`, `at_least_as_fresh`, `at_exact_snapshot`, `fully_consistent`), `LookupResources` e modelo de preço por vCPU/capacidade vs Apache-2.0 auto-hospedado. | **Abstract** (páginas e resumos verificados via busca em dez/2026) |
| [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) e [OWASP Top 10:2025 — A01 Broken Access Control](https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/) | Princípios vivos de *deny by default*, validação obrigatória no servidor, centralização da lógica e permanência de Broken Access Control no topo do ranking em 2025 (com SSRF incorporado). | **Abstract** (verificado via busca em dez/2026) |
| [Open Policy Agent (OPA)](https://www.openpolicyagent.org/) e [Cedar Policy](https://www.cedarpolicy.com/) / [Amazon Verified Permissions Pricing](https://aws.amazon.com/verified-permissions/pricing/) | Separação PEP/PDP, avaliação em biblioteca embutida vs *sidecar* (HTTP local / Envoy `ext_authz`), tipagem/verificação formal no Cedar e preço gerenciado de US$ 5,00 por milhão de chamadas simples. | **Abstract** (verificado via busca em dez/2026) |
| [Airbnb Engineering — Himeji: A Scalable Centralized System for Authorization at Airbnb](https://medium.com/airbnb-engineering/himeji-a-scalable-centralized-system-for-authorization-at-airbnb-341664924574) (Alan Yao, 2021) | Caso real em produção: saída da checagem nas camadas de apresentação, *fan-out* na escrita, >850 mil checagens/s, p99 de 12 ms, 99,999% de disponibilidade e ~98% de acerto no cache invalidado via CDC *SpinalTap* → Kafka. | **Abstract** |
| [Building Carta — AuthZ: Carta's highly scalable permissions system](https://medium.com/building-carta/authz-cartas-highly-scalable-permissions-system-782a7f2c840f) (Aaron Tainter, jun/2021) e [User authorization in less than 10 milliseconds](https://medium.com/building-carta/user-authorization-in-less-than-10-milliseconds-f20d277fec47) (set/2021) | Caso real de unificação de 5 sistemas conflitantes, falha prática de enfiar permissões em JWT (chegando perto de 1 MB para *power users*) e transição para modelo estilo Zanzibar com checagens sub-10 ms. | **Abstract** |
| [Zanzibar: Google's Consistent, Global Authorization System](https://www.usenix.org/conference/atc19/presentation/pang) (Ruoming Pang et al., USENIX ATC 2019) | **Marco fundador histórico (2019):** >2 trilhões de ACLs/tuplas, milhões de req/s, p95 < 10 ms, >99,999% em 3 anos, definição formal do *New Enemy Problem* e dos tokens opacos *zookie* sobre Spanner. | **Abstract** (página oficial USENIX ATC 19 e resumo técnico verificados) |

---

## 8. Ilustração interativa (`<StepDiagram>`)

Um `<StepDiagram>` em SVG preto e branco (estritamente classes `.dg*`, zero cores hex literais) em 5 passos demonstrando **o *New Enemy Problem* e como o *zookie* / `ZedToken` impede que uma permissão revogada vaze pelo cache**:
1. **Estado inicial em T1:** Bob tem permissão de leitura na Pasta Confidencial; tanto o Primário quanto o Cache/Réplica refletem `T1`.
2. **Revogação em T2:** Alice remove Bob da pasta; o Primário grava `T2` e devolve um token de consistência (`zookie = T2`). O Cache/Réplica continua atrasado em `T1`.
3. **Novo segredo criado em T3:** Alice sobe `Doc B` sigiloso na mesma pasta e associa a referência de frescor (`zookie = T2`) ao recurso/fluxo.
4. **Sem *zookie* (falha em cache atrasado):** Bob pede acesso a `Doc B`. A checagem cai no Cache/Réplica em `T1`, que ainda enxerga Bob na pasta e responde `ALLOW` — vazando um documento criado *depois* da revogação.
5. **Com *zookie* (`at_least_as_fresh ≥ T2`):** A checagem exige snapshot no mínimo `T2`. O Cache em `T1` reconhece que está atrasado, é ignorado e a consulta lê o estado `T2+`, respondendo `DENY`.

## Correções após a revisão crítica (19/12/2026)

- **Carta (rebaixado):** o post no Medium devolve 403 para leitura automatizada. Confirmado por busca: o primeiro experimento levava permissões num JWT codificado entre serviços (com OPA) e o AuthZ foi construído inspirado no Zanzibar. "Cinco sistemas conflitantes" não foi confirmado e saiu. "Perto de 1 MB" aparece num resumo de busca do post, mas não li o original: saiu do texto até o autor conferir. A ligação errada "o mesmo limite" (1 MB contra 8 a 16 KB de cabeçalho) foi removida. Carta descrita como plataforma de gestão de participações societárias. **Pendente para o autor:** abrir o post e, se o 1 MB estiver lá, ele pode voltar como "um token de cerca de 1 MB", sem amarrar ao limite de proxy. O item 3 acima e a tabela de fontes ainda citam os números antigos: valem como anotação não verificada.
- **Latências:** coluna da tabela de topologias marcada como estimativa do autor, em ordem de grandeza; "0,4 ms" virou "fração de milissegundo"; "queda de 40 s derruba 100%" virou cenário com "Imagine".
- **Himeji:** números datados (março de 2021) e 98% de acerto de cache apresentado como meta; link para o InfoQ (maio de 2021) somado ao Medium.
- **Duplicação com o artigo 1:** falha #1 reduzida a um parágrafo com link para o artigo 1; bullet repetido em "Evite" removido; "Evite" ficou com um único item (Zanzibar em SaaS pequeno).
- **Tabela RBAC/ABAC/ReBAC** reduzida a duas linhas (pergunta e onde quebra), com a observação "sistemas maduros combinam dois modelos" subida para o começo da seção.
- **New Enemy:** marcado como paper com nomes e arquivo imaginados; passo 3 do diagrama guarda o token devolvido pela escrita do próprio Doc B.
- **Termos explicados:** Outbox, CDC, IDOR, RLS, p99, BFF; "ACID" trocado por "transação forte"; "fan-out" reescrito.
- **Cenários hipotéticos:** falhas #2, #3 e #5 começam com "Imagine".
- **AuthZed Cloud:** US$ 2/h (Lido em authzed.com/pricing, cobrança por uso de recursos) convertido em ~US$ 1,4 mil/mês ligado o mês inteiro.
- **OpenFGA:** "promovido a Incubating em 28 de outubro de 2025" (não "graduado").
- **SpiceDB:** LookupResources com o número da doc (menos de ~10 mil recursos; acima, página do banco + checagem em lote ou Materialize); OpenFGA índice local com checagem dos resultados.
- "5 a 8 serviços" marcado como regra de bolso; tese quebrada em duas frases; uma frase de leitura própria sobre adoção do token de consistência; "próximo artigo" virou link para o artigo 3.
- 36 travessões removidos; `date` 2026-12-19; link "User authorization in less than 10 milliseconds" saiu do texto (não sustentava nada usado).
- **Não verificado:** latências da tabela de topologias (sem fonte pública, por isso marcadas); números originais do Himeji no Medium (conferidos pelo InfoQ).

## Correções após a rodada 2 (19/12/2026)

- **Diagrama, passo 3:** quem devolve o token é o motor de permissões ao registrar o Doc B na pasta (token posterior à revogação de T2); o banco do produto só o guarda.
- **OpenFGA, índice local:** a doc trata o `/check` sobre o resultado do índice como opcional ("You can then call /check..."); o texto diz "sugere, como passo opcional" e a recomendação de obrigatório nas telas sensíveis é minha.
- **Topologia 4:** ressalva de que "grafos enormes" vale para os motores de relações; o Verified Permissions avalia políticas Cedar.
- **Falha nº 1 trocada:** saiu o ponteiro para o artigo 1; entrou "Pacotes de políticas divergentes entre instâncias" (cenário marcado com "Imagine"). Fontes Lidas: [OPA Bundles](https://www.openpolicyagent.org/docs/management-bundles) (consulta periódica, exemplo de 10 a 20 s; com servidor replicado, uma instância pode receber e ativar revisão mais antiga; `superseded_etag_ttl_seconds` mitiga) e [OPA Status](https://www.openpolicyagent.org/docs/management-status) (`active_revision` por pacote). "Recusar sem revisão mínima" está marcado como opinião.
- **Himeji:** "850 mil entidades por segundo", como o InfoQ diz, sem converter para checagens.
- **Jargão:** CNCF, Cedar (linguagem de políticas da AWS), Envoy (proxy), "chamada remota (gRPC ou HTTP)".
- **Custo hospedado pelo próprio time:** estimativa marcada ("algumas centenas de dólares por mês" de infraestrutura; o caro é o tempo de quem opera). Não conferida em calculadora de nuvem.
- **Não verificado:** posts do Medium (403); nota do asterisco em "$2/hr*" do AuthZed; memória do OPA "dezenas de megabytes por instância".
