# Série 18: mapa de referências

Série: **Multi-tenancy em SaaS** (14 artigos, S+ a Staff; nível da série: Staff). Aprovada pelo autor em 11/12/2026. Roteiro em `src/content/series/multi-tenancy-em-saas.md`.

Tese: isolar clientes não é escolher entre "um banco para todos" e "um banco por cliente". É um espectro, decidido por risco, custo e contrato, e quase todo SaaS maduro acaba no modelo misto. Os vazamentos públicos entre clientes aconteceram mais no cache, no pool de conexões e no plano de controle do que na tabela com `tenant_id`; o vizinho barulhento aparece mesmo quando cada cliente usa pouco; e a norma quase nunca exige infraestrutura dedicada, quem exige é o contrato. A série mostra cada caminho com número, como ele falha e o sinal de troca.

Pesquisa feita em 11 de dezembro de 2026, com leitura delegada a agentes de busca em quatro frentes paralelas: guias oficiais e documentação, posts de engenharia, incidentes, e custo/cobrança/ciclo de vida/conformidade. Alguns posts do blog da AWS vieram vazios pela ferramenta de leitura e foram baixados direto do site oficial e extraídos localmente (não houve espelho, cache nem arquivo). Versões, preços, limites e datas de páginas valem para essa data e **precisam ser conferidos de novo na véspera de cada publicação**.

## Selos

- **Lido:** a página foi aberta por ferramenta que extrai o texto e lida nas partes relevantes; números e citações abaixo saíram dessa leitura. Antes de pôr entre aspas no artigo, conferir o trecho literal na página.
- **Abstract:** só trecho de busca, resumo ou leitura parcial (corpo que não carregou, PDF que não extraiu). Número com esse selo é "segundo a fonte" e precisa de leitura completa antes de virar afirmação.
- **Recusou:** a página respondeu 403 ou bloqueio. Não houve contorno.
- **Não lido:** citado, mas não aberto. Não usar como base de afirmação.
- **Lido (série N):** fonte lida e registrada no dossiê de outra série; não reli nesta rodada.

Afirmação sem fonte lida é marcada como **análise própria**.

## Glossário que a série precisa fixar

- **Tenant:** o cliente que contrata o SaaS, normalmente uma empresa, com vários usuários. "Tenants are distinct from users" (Azure, overview). No Microsoft Entra, "tenant" é outro conceito; avisar quando citar Azure.
- **Silo, pool e ponte (bridge):** recurso dedicado a um tenant, recurso compartilhado, e o misto (parte do sistema em silo, parte em pool). Vocabulário da AWS; a Azure fala em "automated single-tenant", "fully multitenant", "vertically partitioned" e "horizontally partitioned".
- **Stamp, célula ou unidade de escala:** uma cópia inteira do sistema que atende um grupo de tenants (Azure, Deployment Stamps).
- **Plano de controle e plano de aplicação:** onboarding, identidade, cobrança e operação de todos os tenants contra o produto que o tenant usa (AWS, SaaS Architecture Fundamentals).
- **Cuidado com o nome "isolamento":** na série 17, "Isolamento e anomalias" é isolamento de transação. Aqui é isolamento entre clientes. Todo artigo diz qual é na primeira ocorrência.

## Estado do mundo em dezembro de 2026 (o que muda o texto)

| Item | Estado em 11/12/2026 | Fonte | Selo |
|---|---|---|---|
| Whitepapers de SaaS da AWS | "SaaS Tenant Isolation Strategies" (01/08/2020) e "SaaS Storage Strategies" redirecionam o HTML para o SaaS Lens; o PDF do Tenant Isolation segue no ar com o aviso "historical reference only". "SaaS Architecture Fundamentals" (03/08/2022) segue no ar, também marcado como histórico. | [SaaS Architecture Fundamentals](https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/saas-architecture-fundamentals.html), [PDF Tenant Isolation](https://docs.aws.amazon.com/pdfs/whitepapers/latest/saas-tenant-isolation-strategies/saas-tenant-isolation-strategies.pdf) | Lido |
| SaaS Lens (Well-Architected) | Lente oficial vigente; lançada em 03/12/2020, última revisão grande em 04/04/2023. É o destino dos redirects. | [SaaS Lens](https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/saas-lens.html) | Lido |
| Guia AWS de PostgreSQL multi-tenant | "Implementing managed PostgreSQL for multi-tenant SaaS applications on AWS" (Tabby Ward e Thomas Davis, abril de 2024) dá **404 em inglês** (páginas e PDF); só a tradução automática pt_BR responde. Não citar como fonte viva. | [pt_BR](https://docs.aws.amazon.com/pt_br/prescriptive-guidance/latest/saas-multitenant-managed-postgresql/partitioning-models.html) | Abstract |
| Guia de multitenancy da Azure | Atualizado em out. e nov. de 2026 (datas por página no artigo 2). A página de PostgreSQL ganhou alertas sobre `BYPASSRLS` no PG 16+ e contexto de tenant vazando pelo pool. | [Overview](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview) | Lido |
| Builders' Library da AWS | Mudou para builder.aws.com (301 das URLs antigas). | ver artigo 6 | Lido |
| Citus | Release v14.4.1 (04/12/2026) marcada como "Latest"; a documentação "stable" ainda mostra 13.0.1. Schema-based sharding desde o 12 (18/07/2023). Azure Cosmos DB for PostgreSQL em retirada, sucessor "Elastic Clusters". | [releases](https://github.com/citusdata/citus/releases); série 17 | Lido |
| PostgreSQL | 19.0 saiu em 19/11/2026 (série 17). Documentação de RLS lida na versão 18; conferir se o 19 mudou algo antes de publicar. | [ddl-rowsecurity](https://www.postgresql.org/docs/18/ddl-rowsecurity.html) | Lido |
| AWS Application Cost Profiler | Descontinuado até 30/09/2024 ("não está mais aceitando novos clientes"). Não recomendar. | [página pt](https://aws.amazon.com/pt/aws-cost-management/aws-application-cost-profiler/) | Lido |
| SQS fair queues | Lançado em 21/07/2025; ativado só com `MessageGroupId`. | ver artigo 6 | Lido |
| GitHub Enterprise Cloud com residência de dados | GA na UE em 29/10/2024; Austrália, EUA e Japão depois (datas só por links do changelog). Multi-tenant, no Azure. | ver artigo 12 | Lido (datas das outras regiões: Abstract) |
| IA multi-tenant | AWS publicou guia de agentes multi-tenant (Sempf e Golding) e post de AgentCore multi-tenant (21/05/2026). O guia tem um erro de redação ("ensuring that one tenant can access another tenant's resources"): não citar esse trecho. | ver artigo 5 | Lido |

## Mapa por artigo

### 1. Tenant não é usuário: o conceito que decide o resto (S+)

**Pergunta central:** o que é um tenant no seu modelo, onde o identificador dele precisa estar desde o primeiro dia, e por que login e permissão não bastam para separar clientes?

**Armadilhas prováveis:**
- Confundir tenant com usuário ou com conta de cobrança; não prever usuário em vários tenants, tenant que se divide ou que se funde (Azure, tenant life cycle, cobre merge e split).
- Achar que autenticar isola: "the fact that a tenant user is authenticated does not mean that your system has achieved isolation" (AWS).
- Deixar o isolamento a cargo de cada desenvolvedor lembrar do `WHERE tenant_id`: "Isolation enforcement should not be left to service developers" (AWS).
- Tratar o plano de controle como multi-tenant: na AWS, "the control plane and its services are not actually multi-tenant".

**Número para "Do tamanho do seu problema":** o custo de pôr `tenant_id` no começo é uma coluna e um índice; o custo de pôr depois é uma migração em toda tabela, cache e evento (análise própria; Notion e Slack mostram o custo de mudar a chave depois, artigo 11).

**Sobreposição:** `decidir-sob-incerteza` (série 8) já usa "id de tenant no modelo" como exemplo de flexibilidade que compensa: linkar. A autorização dentro do tenant (RBAC, ReBAC) fica com o tema proposto "Autorização em sistemas distribuídos".

| Tema | Fonte (link, autor, data) | O que diz | Selo |
|---|---|---|---|
| Tenant e usuário | [Architect multitenant solutions on Azure](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview), Microsoft, atualizado 30/10/2025 | "Tenants are distinct from users."; aviso sobre o termo no Entra. | Lido |
| Plano de controle | [SaaS Architecture Fundamentals](https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/saas-architecture-fundamentals.html), AWS, 03/08/2022 (histórico) | Plano de controle: "onboard, authenticate, manage, operate, and analyze"; não é multi-tenant; provisionamento de recursos do tenant é do plano de aplicação. | Lido |
| Autenticar não é isolar | idem, página "Tenant isolation" | "These constructs provide security, but not isolation." | Lido |
| Princípios de isolamento | [SaaS Tenant Isolation Strategies (PDF)](https://docs.aws.amazon.com/pdfs/whitepapers/latest/saas-tenant-isolation-strategies/saas-tenant-isolation-strategies.pdf), AWS, 01/08/2020 (histórico) | "Isolation is not optional"; "Authentication and authorization are not equal to isolation"; "Isolation enforcement should not be left to service developers"; "The absence of a clear solution should not represent an opportunity to lower your isolation requirements". | Lido |
| Silo ainda é SaaS | [SaaS Lens, silo, pool and bridge](https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html), AWS, 04/04/2023 | "a silo environment still relies on a shared identity, onboarding, and operational experience". | Lido |
| OrgID em toda linha | [Platform Multitenant Architecture](https://architect.salesforce.com/fundamentals/platform-multitenant-architecture), Steve Bobrowski e Tom Leddy, Salesforce, sem data | "every org-specific record in shared database tables has an OrgID"; um banco e um schema compartilhados com metadados por tenant. | Lido |

**Casos sugeridos:** Salesforce (OrgID em toda linha, o extremo do pool); Notion ("each block belongs to exactly one workspace", artigo 11).

---

### 2. Silo, pool ou ponte: isolamento é um espectro (Staff)

**Pergunta central:** quanto isolamento cada parte do sistema precisa, quem paga por ele, e por que a escolha é comercial antes de ser técnica?

**Armadilhas prováveis:**
- Escolher um modelo para o sistema inteiro; o normal é misto por serviço ("The regulatory profile of a service's data and its noisy neighbor attributes might steer a microservice to a silo model", SaaS Lens).
- Silo como fork: a AWS e a Azure dizem o mesmo, silo sem variação ("these siloes don't allow any one-off variation or customization"; "Avoid creating permanent product forks for individual hosting models").
- Silo demais vira hospedagem gerenciada: "If too many of your tenants fall into this model, you'll begin to fall back to a fully siloed model" (SaaS Lens, tier-based isolation).
- Um stamp só: "deploy at least two stamps" (Azure), senão o código embute a suposição de que há um.

**Número para "Do tamanho do seu problema":** "If a single tenant requires a specific infrastructure cost, 100 tenants probably require 100 times that cost" (Azure). Montar a conta com preços da série 17 (RDS r7g.large Multi-AZ US$ 0,478/h em us-east-1, ~US$ 349/mês, só o banco) contra um pool (análise própria; preço Lido na série 17, conferir na véspera).

**Sobreposição:** células por zona de disponibilidade (Slack) e stamps por região ficam com a série 19 (Multi-região); aqui o stamp é unidade de tenants.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Três modelos | [SaaS Lens](https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html), 04/04/2023 | "silo, bridge, and pool"; modo misto é comum. | Lido |
| Tiering | [SaaS Architecture Fundamentals](https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/saas-architecture-fundamentals.html) | Básico no pool, premium em "full stack silo", mesma versão em todos. | Lido |
| Modelos e espectro | [Tenancy models](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models), John Downs, Microsoft, atualizado 16/11/2026 | "isn't only a technical decision. It's also a commercial decision."; "consider it a spectrum"; "supertenants or stamps"; seção nova sobre modelos de hospedagem. | Lido |
| Stamps | [Deployment Stamps pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/deployment-stamp), Microsoft, atualizado 21/11/2026 | "stamp, or sometimes a service unit, scale unit, or cell"; "moving tenants between stamps can be difficult"; contém o raio de impacto; não é redundante entre regiões por si. | Lido |
| Tiers | [SaaS Lens, Tenant tiers](https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tenant-tiers.html) e [Tier-based isolation](https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tier-based-isolation.html) | Tier muda custo, operação e confiabilidade; "the silo environment becomes a clone of the pooled environment that happens to be supporting one tenant". | Lido |
| Pods | [A Pods Architecture](https://shopify.engineering/a-pods-architecture-to-allow-shopify-to-scale), Xavier Denis, Shopify, 02/03/2018 | "a set of shops that live on a fully isolated set of datastores"; nada atravessa pods; uma loja não consegue "suck up database time across the platform". | Lido |
| Pods (Zendesk) | [Artigo técnico de arquitetura do Support](https://support.zendesk.com/hc/en-us/articles/4408832509338), Zendesk, sem data (página de ajuda) | Pod com "all the resources necessary to run Zendesk Support independently"; "hundreds of shards"; cliente grande pode ganhar shard dedicado. | Lido |
| Isolates como pool extremo | [Cloud Computing without Containers](https://blog.cloudflare.com/cloud-computing-without-containers/), Cloudflare, 09/11/2018; [Workers Security Model](https://blog.cloudflare.com/mitigating-spectre-and-other-security-threats-the-cloudflare-workers-security-model/), Kenton Varda, 29/07/2020 | Centenas a milhares de isolates por processo; ~3 MB; "start in 5 milliseconds"; *cordons* separam o plano grátis do enterprise. | Lido |

**Casos sugeridos:** Shopify pods (ponte por grupo de lojas); Zendesk (pool com shard dedicado para o grande); Cloudflare cordons (isolamento por nível de confiança, não por cliente).

---

### 3. Isolar dados, parte 1: uma tabela para todos e o RLS do Postgres (S+)

**Pergunta central:** no modelo de tabela compartilhada, como garantir que uma consulta nunca devolva linha de outro tenant, mesmo quando alguém esquece o filtro?

**Armadilhas prováveis:**
- Conectar com o dono da tabela ou com papel `BYPASSRLS`: superusuário e `BYPASSRLS` sempre passam por cima; o dono também, salvo `FORCE ROW LEVEL SECURITY` (PG 18).
- PG 16+: administrador não superusuário pode criar papel com `BYPASSRLS`; "a routine permission change can remove your tenant isolation boundary without any visible error" (Azure).
- Contexto de tenant que vaza pelo pool: "a pooled connection can carry the tenant context of a previous tenant"; usar `SET LOCAL` por transação (Azure). PgBouncer em modo transação.
- Canais ocultos: checagens de integridade referencial e UNIQUE ignoram RLS; "If the insert fails then the user can infer that the value already exists" (CREATE POLICY).
- `TRUNCATE` e `REFERENCES` não passam por RLS.
- Política que existe mas está errada: o scanner da Lovable verificava existência, não correção (artigo 13).
- Desempenho: coluna da política sem índice, função chamada por linha (Supabase recomenda envolver em `select` e indexar).

**Número para "Do tamanho do seu problema":** RLS custa zero de infraestrutura e algum desempenho por consulta. O ganho de envolver `auth.uid()` em `select` aparece num benchmark do Supabase só visto em trecho de busca (Abstract): medir no próprio banco antes de publicar número.

**Sobreposição:** série 17, "Escalar o relacional" (pool de conexões, PgBouncer) e "Isolamento e anomalias" (isolamento de transação, outro conceito). Linkar.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| RLS | [Row Security Policies](https://www.postgresql.org/docs/18/ddl-rowsecurity.html), PGDG, PG 18 | Sem política, "default-deny"; superusuário, `BYPASSRLS` e dono passam; `FORCE ROW LEVEL SECURITY`; integridade referencial "always bypass row security"; alerta de "covert channel"; `row_security = off` gera erro em vez de ignorar a política. | Lido |
| CREATE POLICY | [CREATE POLICY](https://www.postgresql.org/docs/18/sql-createpolicy.html), PG 18 | Funções `LEAKPROOF` avaliadas antes da política; inferência por falha de insert; permissiva por padrão; só restritivas = nada visível; USING contra WITH CHECK. | Lido |
| Padrão na AWS | [Multi-tenant data isolation with PostgreSQL RLS](https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security/), Michael Beardsley, AWS, 18/05/2020 | Login compartilhado com `current_setting('app.current_tenant')`; "Make sure the login is not the table owner or defined with BYPASSRLS." | Lido (HTML baixado do site oficial) |
| Azure PostgreSQL | [Multitenancy and Azure Database for PostgreSQL](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/service/postgresql), Daniel Scott-Raynsford, atualizado 16/11/2026 | `BYPASSRLS` no PG 16+; contexto vazando no pool; `SET LOCAL`; "Authentication establishes which identity connects to the database. It doesn't isolate tenant data on its own." | Lido |
| Quem evita RLS | [Storage and data approaches](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/storage-data), John Downs, atualizado 19/11/2026 | "Many multitenant solutions don't use row-level security because of those complexities." | Lido |
| Desempenho do RLS | [RLS performance](https://supabase.com/docs/guides/database/postgres/row-level-security-performance), Supabase, sem data | Indexar colunas da política, envolver funções em `select`, filtrar também na consulta, `security definer`, declarar papéis. Sem números nesta página. | Lido |
| Benchmark do Supabase | [RLS performance and best practices](https://supabase.com/docs/guides/troubleshooting/rls-performance-and-best-practices-Z5Jjwv) | Tabela antes/depois só vista no trecho de busca. | Abstract |
| Guia AWS PG | ver tabela de estado | RLS "necessária" no pool; variável de sessão em vez de usuário por tenant. | Abstract (404 em inglês) |

**Casos sugeridos:** Lovable/Supabase CVE-2025-48757 (RLS ausente ou desalinhada em 10,3% dos projetos analisados); um teste automatizado que conecta como tenant A e tenta ler B (análise própria; vira o código do artigo).

---

### 4. Isolar dados, parte 2: schema, banco ou cluster por tenant (Staff)

**Pergunta central:** quando separar o armazenamento por tenant compensa a operação de N schemas ou N bancos, e o que quebra quando N passa de mil?

**Armadilhas prováveis:**
- Migração de schema em mil bancos sem automação: "Manual schema changes" e "Version dependencies" são antipadrões listados pela Azure.
- Schema por tenant com muitos tenants pequenos: o Citus sugere schema-based sharding até ~10 mil tenants e row-based para muitos pequenos; a Azure dá "approximately 10,000 tenants" para elastic clusters.
- Restore de um cliente só em banco compartilhado exige restaurar à parte e recuperar seletivamente (Azure); a Atlassian pagou isso em 2022 (artigo 10).
- "Table-based isolation" (uma tabela por tenant) e "Column-level tenant customization" são antipadrões (Azure).
- Chave de cliente (CMK) só por servidor na Azure: chave própria por tenant exige servidor dedicado.

**Número para "Do tamanho do seu problema":** Notion usou 480 schemas lógicos em 32 bancos (15 por banco) como unidade de movimento, não de isolamento; Atlassian põe um banco por tenant dentro da instância RDS do shard. Comparar custo de 1 instância com N bancos contra N instâncias (análise própria).

**Sobreposição:** série 17, "Sharding, parte 1" (mecânica de fatiar, Citus, Vitess, chave) e "Backup, PITR e o RPO" (restore geral). Aqui só a decisão por tenant e o restore de um cliente.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Antipadrões e restore | [Storage and data approaches](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/storage-data), Azure, 19/11/2026 | Antipadrões listados; restore de um tenant em banco compartilhado. | Lido |
| Server, database, schema, tabela | [Azure PostgreSQL multitenancy](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/service/postgresql), 16/11/2026 | Tabela comparativa; elastic clusters até ~10.000 tenants; CMK por servidor. | Lido |
| Citus multi-tenant | [Multi-tenant Applications](https://docs.citusdata.com/en/stable/use_cases/multi_tenant.html), Citus (docs 13.0.1) | Coluna de tenant em toda tabela; dados do tenant no mesmo nó; `isolate_tenant_to_new_shard` para o grande. | Lido |
| Schema-based sharding | [Citus 12](https://www.citusdata.com/blog/2023/07/18/citus-12-schema-based-sharding-for-postgres/), Marco Slot, 18/07/2023 | "works especially well to scale applications that have many large tenants"; ~1 a 10.000 tenants; muitos pequenos, row-based. | Lido |
| Banco por tenant dentro do shard | [Scaling, rearchitecting, and decomposing Confluence Cloud](https://www.atlassian.com/blog/how-we-build/scaling-rearchitecting-and-decomposing-confluence-cloud), Bhakti Mehta, Atlassian, 21/10/2020 | Vertigo (2015); "every tenant has a dedicated SQL database on the RDS instance"; limite de conexões por tenant; cc-proxy ~30 mil req/s abaixo de 25 ms. | Lido |
| Schemas lógicos | [Herding elephants](https://www.notion.com/blog/sharding-postgres-at-notion), Garrett Fidalgo, Notion, 06/10/2021 | 480 schemas em 32 bancos; roteamento na aplicação. | Lido (também série 17) |
| Banco por tenant como produto | [Neon, database per tenant](https://neon.com/use-cases/database-per-tenant) | "hundreds of thousands of databases": marketing do fornecedor. | Abstract (só como exemplo de oferta) |

**Casos sugeridos:** Atlassian Confluence (banco por tenant em instância compartilhada); Notion (schema como unidade de movimento).

---

### 5. Além do banco: cache, fila, busca e arquivos (S+)

**Pergunta central:** onde mais o dado de um tenant mora, e como cada um desses lugares carrega o tenant sem depender da memória de quem escreve o código?

**Armadilhas prováveis:**
- Chave de cache sem tenant ou usuário (Steam 2015); estado de conexão reaproveitado com dado de outro (ChatGPT 2023); estado de requisição compartilhado entre threads (GitHub 2021).
- ACL do Redis por padrão de chave não bloqueia `FLUSHALL` (já em `redis-postmortems-que-ensinam`).
- Índice vetorial compartilhado: um cliente afeta o recall do outro (pgvector, série 15).
- Política IAM por tenant estoura limites; a AWS gera política em tempo de execução ("token vending machine"), "mostly outside the view of developers".
- DynamoDB `LeadingKeys`: `ForAllValues` é verdadeiro quando a chave não está na requisição; `Scan` passa. Somar condição `Null` e não conceder `Scan`.
- Agentes e RAG: o contexto do tenant precisa ir até a ferramenta e a memória (AWS, agentic AI multi-tenant).

**Número para "Do tamanho do seu problema":** prefixo por tenant no S3 com split cost allocation por prefixo (artigo 8); política gerada por requisição em vez de N papéis (análise própria sobre o padrão da AWS).

**Sobreposição:** `redis-postmortems-que-ensinam` (ACL, `~tenant1:*`), `redis-cluster-na-pratica` (tag de hash por tenant), `postgres-para-quase-tudo` (pgvector em multi-tenant): linkar. RAG com permissão fica na série 16 ("Contexto é um pipeline de dados: RAG, frescor e permissão").

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Token vending machine | [SaaS Tenant Isolation Strategies (PDF)](https://docs.aws.amazon.com/pdfs/whitepapers/latest/saas-tenant-isolation-strategies/saas-tenant-isolation-strategies.pdf), 2020 | Com muitos tenants "you will exceed the limits of the IAM service"; política gerada "at run-time". | Lido |
| DynamoDB LeadingKeys | [Specifying conditions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html), AWS, sem data | Exige `ForAllValues`; "A ForAllValues condition evaluates to true when the condition key is not present in the request. Scan, for example, does not include dynamodb:LeadingKeys"; evitar políticas de negação. | Lido |
| Cache e pool | [March 20 ChatGPT outage](https://openai.com/index/march-20-chatgpt-outage/), OpenAI, 2023 | Conexão cancelada volta ao pool com resposta pendente; a próxima requisição, de outro usuário, a recebe. | Lido |
| Agentes multi-tenant | [Enforcing tenant isolation](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-multitenant/enforcing-tenant-isolation.html), Aaron Sempf e Tod Golding, AWS, sem data visível | Contexto do tenant até o servidor MCP; credenciais com escopo de tenant; throttling por tier em LLM, memória e ferramentas. Contém erro de redação (ver estado). | Lido |
| AgentCore multi-tenant | [Building multi-tenant agents with Amazon Bedrock AgentCore](https://aws.amazon.com/blogs/machine-learning/building-multi-tenant-agents-with-amazon-bedrock-agentcore/), Patel et al., AWS, 21/05/2026 | Silo, pool e ponte; JWT com claim de tenant; sessão em microVM. | Lido (parcial) |
| RAG multi-tenant | "Secure multi-tenant RAG with Amazon Bedrock and Verified Permissions", AWS Architecture Blog | Controle fino por documento não substitui isolamento rígido entre tenants (segundo o resumo). | Abstract |
| pgvector | Série 15, `00-referencias.md` | Índice compartilhado deixa um cliente afetar o recall do outro. | Lido (série 15) |

**Casos sugeridos:** ChatGPT 2023, Steam 2015 e GitHub 2021 (detalhes no artigo 13; aqui só o mecanismo e a defesa).

---

### 6. O vizinho barulhento: cotas, filas justas e shuffle sharding (Staff)

**Pergunta central:** como impedir que um cliente degrade os outros, e qual o raio de impacto aceitável quando isso acontecer?

**Armadilhas prováveis:**
- Limitar por requisição quando o custo está na consulta: GitLab, "Rate Limiting Must Scale with Query Cost".
- Achar que só cliente grande é barulhento: pode ocorrer "when each individual tenant consumes only a small portion of the system's capacity" (Azure); InfluxDB 2024, "a small organization with infinite retention".
- Fila única para todos: um destino lento "creates backpressure on the entire message flow" (Segment).
- Limite grosso demais (InfluxDB 2025); limite que o cliente não conhece ("Be transparent with clients about any throttling mechanisms", Azure).
- Descartar requisições de todos em vez do culpado ("we want to avoid failing some number of requests across all tenants", Builders' Library).
- Chave de partição ou tag de hash por tenant concentra carga num nó.

**Número para "Do tamanho do seu problema":** shuffle sharding com 8 workers em pares: 28 combinações, impacto de 1/28 contra 25% no sharding comum de 4; Route 53 com 2048 servidores virtuais e 4 por domínio, "730 billion possible shuffle shards". SQS fair queues sem custo de código no consumidor. Stripe: limite de 20 requisições simultâneas por usuário disparou 12 mil vezes num mês.

**Sobreposição:** `redis-rate-limiting` (algoritmos, chave por tenant, limitador que cai): linkar, não repetir algoritmo. `api-gateway-quando-vale-a-pena` (cota de conta da AWS compartilhada entre consumidores; limite na borda é aproximado). `ordenacao-particoes-e-chave` (tenant como chave grossa, separar o gigante). `redis-cluster-na-pratica` (tag por tenant). `postgres-para-quase-tudo` (vizinho barulhento dentro do Postgres). Série 3 (Bulkhead) quando sair.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Antipadrão | [Noisy Neighbor antipattern](https://learn.microsoft.com/en-us/azure/architecture/antipatterns/noisy-neighbor/noisy-neighbor), John Downs, atualizado 02/07/2025 | Ocorre mesmo com tenants pequenos; tratar como governança de recursos; transparência; detectar por falha em tenant que consome pouco. | Lido |
| Justiça | [Fairness in multi-tenant systems](https://builder.aws.com/content/3Eupj3d2bo4fEvlzYbICMZNhQ3B/fairness-in-multi-tenant-systems), David Yanacek, AWS, 13/11/2020 | "Fairness means that every client in a multi-tenant system is provided with a single-tenant experience."; cotas por taxa. | Lido (conferir literal) |
| Shuffle sharding | [Workload isolation using shuffle-sharding](https://builder.aws.com/content/3F06NpJ8YeoIGP8VHTw4n81pFn8/workload-isolation-using-shuffle-sharding), Colm MacCárthaigh, AWS, 05/12/2019 | 1/28 com 8 workers; 730 bilhões no Route 53. | Lido |
| Fila justa | [SQS fair queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-fair-queues.html) e [anúncio](https://aws.amazon.com/about-aws/whats-new/2025/07/amazon-sqs-introduces-fair), 21/07/2025 | Detecta pelo número de mensagens em voo; "does not limit the consumption rate per tenant"; sem mudança no consumidor; sem ordenação em fila standard. | Lido |
| Fila por cliente | [Introducing Centrifuge](https://www.twilio.com/en-us/blog/archive/2018/introducing-centrifuge/), Calvin French-Owen, Segment, 23/05/2018 | "separate queues per combination of customer and endpoint"; ~88 mil filas lógicas em MySQL; 85 milhões de eventos absorvidos em 90 min num incidente de parceiro. | Lido |
| Quatro limitadores | [Scaling your API with rate limiters](https://stripe.com/blog/rate-limiters), Paul Tarjan, Stripe, 30/03/2017 | Por taxa, por concorrência (20 simultâneas), *load shedder* da frota (reserva 20% para o crítico) e dos workers; os shedders olham o sistema, não o usuário. | Lido |
| Governor limits | [Apex governor limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_limits_intro.htm), Salesforce | "so that runaway Apex code or processes don't monopolize shared resources"; 100 consultas SOQL síncronas. Números de CPU, heap e DML não vistos. | Recusou (403); trecho por busca: Abstract |
| Limite por tenant no pool | [Performance isolation in a multi-tenant database environment](https://blog.cloudflare.com/performance-isolation-in-a-multi-tenant-database-environment/), Vignesh Ravichandran, Cloudflare, 26/08/2022 | Limites por tenant no PgBouncer. Prática, não incidente. | Lido |
| Limite de conexões | Confluence Cloud (artigo 4) | Limite de conexões por tenant contra vizinho barulhento. | Lido |

**Casos sugeridos:** GitLab.com 07 e 09/10/2025 (um usuário, ~4.000 req/min numa consulta de 16 JOINs, 502 por 15 e 18 min); InfluxDB Cloud 2024 e 2025; Notion depois do re-shard (workspaces atípicos apareceram); Slack (workspaces grandes no maior hardware disponível, artigo 11).

---

### 7. Medir para cobrar: uso, cotas do plano e a fatura que não pode errar (S+)

**Pergunta central:** como medir o uso de cada tenant com exatidão de fatura, e qual a diferença entre o limite que protege a infraestrutura e a cota que o cliente comprou?

**Armadilhas prováveis:**
- Usar telemetria como base de cobrança: "Application Insights isn't designed to store every piece of telemetry" (Azure); cobrança exige armazenamento confiável.
- Evento de uso sem identificador estável: no Lago, retry com timestamp diferente "is billed again"; IDs determinísticos.
- Confiar em cota de gateway para cobrar: na AWS, plano de uso é melhor esforço (já no artigo do gateway).
- Muitos modelos de preço: "it's better to implement only one or two models, with a few tiers" (Azure); "bill shock".
- Plano de preço fixo sem limite: "you might need to implement service throttling to make a flat-rate pricing model sustainable".

**Número para "Do tamanho do seu problema":** Stripe Meters v1: 1.000 chamadas/s por conta e uma chamada concorrente por cliente e medidor; v2 até 10 mil req/s com 100 eventos cada; janela de 35 dias no passado e 5 min no futuro. Stripe, limites da própria API: 100 req/s em produção, 25 por endpoint. GitHub: 5.000 req/h pessoal, 15.000 para app de organização Enterprise Cloud.

**Sobreposição:** `api-gateway-quando-vale-a-pena` (limite na borda contra regra de produto na aplicação; "500 notas por mês no plano básico"): linkar e partir dali. `idempotencia-e-deduplicacao` (série 9) para o evento de uso.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Medição Stripe | [Record usage for billing with the API](https://docs.stripe.com/billing/subscriptions/usage-based/recording-usage-api), sem data | Identificador por evento e idempotency key; janela de 35 dias; limites v1 e v2; 10 mil combinações de dimensão por medidor por hora; erros assíncronos. | Lido |
| OpenMeter | [Usage Events](https://openmeter.io/docs/metering/events/usage-events) | CloudEvents, únicos por `id` e `source`. | Lido |
| Lago | [Ingest usage](https://www.getlago.com/docs/guide/events/ingesting-usage) | Dedup por `transaction_id`; pegadinha do timestamp no ClickHouse; "Design your IDs to be deterministic". | Lido |
| Preço | [Pricing models](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/pricing-models), Daniel Scott-Raynsford, atualizado 11/10/2026 | Throttling para preço fixo; um ou dois modelos; "risky pricing", "bill shock"; "Pricing models and billing functions should be tested". | Lido |
| Consumo | [Measure consumption](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/measure-consumption), atualizado 11/10/2026 | COGS por tenant; telemetria não é cobrança. | Lido |
| Limites como contrato | [Stripe rate limits](https://docs.stripe.com/rate-limits), [GitHub REST rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), [AWS Service Quotas](https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html) | Limite por conta, publicado, com cabeçalho de motivo (Stripe) e limites secundários (GitHub). | Lido |

**Casos sugeridos:** Stripe e GitHub como exemplos de limite documentado como parte do produto; o SaaS de notas fiscais do artigo do gateway como fio condutor (personagem já usado no site).

---

### 8. Quanto custa cada cliente (Staff)

**Pergunta central:** como atribuir custo de infraestrutura a cada tenant num pool, com que precisão, e o que fazer quando o plano barato custa mais que rende?

**Armadilhas prováveis:**
- Tentar precisão total: estimar é aceitável quando cada tenant usa "a low percentage (say, <2%)" (Azure); "if Amazon S3 represents 1% of your bill, there might be little value" (SaaS Lens).
- Tag de custo só funciona no silo; no pool, o modelo fino "removes many of the options and tooling strategies … (tagging, for example)" (SaaS Lens).
- Recomendar AWS Application Cost Profiler (descontinuado).
- Ignorar o custo do plano grátis ou básico: o tier Basic "is responsible for the largest portion of the system's infrastructure costs" (exemplo da SaaS Lens).

**Número para "Do tamanho do seu problema":** custo por chamada ou invocação como aproximação ("a reasonable compromise"); split cost allocation por prefixo do S3 e por pod no EKS/ECS (só no CUR, não no Cost Explorer: Abstract).

**Sobreposição:** série 4, "Arquitetura consciente de custo" (FinOps geral); `gerenciado-autogerenciado-ou-serverless` (série 15, custo total). Aqui só a atribuição por cliente.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Expenditure awareness | [SaaS Lens](https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/expenditure-awareness.html) | Percentual de consumo por tenant; tag não basta no pool; aproximação aceitável; exemplo do tier Basic. | Lido |
| COST 1 e OPS 2 | [COST 1](https://wa.aws.amazon.com/saas.question.COST_1.en.html), [OPS 2](https://wa.aws.amazon.com/saas.question.OPS_2.en.html) | "Attribute infrastructure consumption to the individual tenants"; métricas por tenant num repositório único. | Lido |
| Split cost allocation | [Understanding split cost allocation data](https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html) | ECS, EKS, rede e S3 por prefixo; rateio por CPU e memória consumidos. | Lido |
| Tags | [Cost allocation tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html) | Precisam ser ativadas; até 24 h para aparecer. | Lido |
| Golding | [Calculating Tenant Costs in SaaS Environments](https://aws.amazon.com/blogs/apn/calculating-tenant-costs-in-saas-environments/), APN Blog | Corpo não carregou; autoria só por busca. Não citar data nem trecho. | Abstract |
| Cost Profiler | ver tabela de estado | Descontinuado. | Lido |
| Consumo na Azure | [Measure consumption](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/measure-consumption) | Estimativa abaixo de ~2% por tenant. | Lido |

**Casos sugeridos:** faltam casos públicos com números de custo por tenant (lacuna; ver pendências). Usar conta própria com preços datados.

---

### 9. Observabilidade por tenant sem explodir as métricas (S+)

**Pergunta central:** como responder "o cliente X está lento?" em minutos sem pôr o identificador de cada tenant em cada métrica?

**Armadilhas prováveis:**
- `tenant_id` como label: "Do not use labels to store dimensions with high cardinality" (Prometheus); OTel corta em 2.000 combinações por padrão e joga o excedente em `otel.metric.overflow`.
- Achar que baggage vira atributo sozinho: fica "unassociated with attributes on spans, metrics, or logs" até copiar; "Don't put credentials in Baggage"; sem integridade.
- Detectar vizinho barulhento pelo suporte (InfluxDB 2024: o cliente percebeu antes?; GitLab: dependeu de saturação).

**Número para "Do tamanho do seu problema":** tenant no trace e no log (custo por volume), tier e top-N nas métricas (custo por série). Com mil tenants e 10 rotas, 10 mil séries por métrica: passa do limite padrão do OTel (análise própria sobre o número lido).

**Sobreposição:** `observar-sistemas-assincronos` (série 9, correlação e tracing): linkar. Série 4 (Observabilidade) quando sair.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Cardinalidade | [Metric and label naming](https://prometheus.io/docs/practices/naming/), Prometheus | Citação acima; "every unique combination of key-value label pairs represents a new time series". | Lido |
| Limite OTel | [Metrics SDK, cardinality limits](https://opentelemetry.io/docs/specs/otel/metrics/sdk/), estável | Padrão de 2.000; atributo de overflow. | Lido |
| Baggage | [Baggage (conceito)](https://opentelemetry.io/docs/concepts/signals/baggage/) e [Baggage API](https://opentelemetry.io/docs/specs/otel/baggage/api/) | Casos de uso incluem "Account Identification"; não vira atributo sozinho; sem credenciais; W3C Baggage. | Lido |
| Métricas por tenant | [SaaS Lens OPS 2](https://wa.aws.amazon.com/saas.question.OPS_2.en.html) | "Publish and aggregate tenant-aware metric data". | Lido |
| Detectar vizinho | [Noisy Neighbor antipattern](https://learn.microsoft.com/en-us/azure/architecture/antipatterns/noisy-neighbor/noisy-neighbor) | Registrar consumo por tenant; falha em tenant que consome pouco. | Lido |
| Métricas multi-tenant AWS | [Capturing and Visualizing Multi-Tenant Metrics](https://aws.amazon.com/blogs/apn/capturing-and-visualizing-multi-tenant-metrics-inside-a-saas-application-on-aws), APN Blog | Corpo não carregou. | Não lido |

**Casos sugeridos:** GitLab 2025 e InfluxDB (como teria sido detectar pelo tenant); Notion (outliers visíveis depois de espalhar a carga).

---

### 10. Entrar e sair: o ciclo de vida do tenant (Staff)

**Pergunta central:** o que acontece, passo a passo e de forma automatizada, quando um tenant entra, é suspenso, cancela e pede para apagar tudo?

**Armadilhas prováveis:**
- Misturar estado comercial e técnico; transições que não toleram evento duplicado ou fora de ordem ("Design transitions to tolerate duplicate, delayed, and out-of-order events", Azure).
- Apagar na hora: "Don't immediately delete tenant data when a subscription is suspended or canceled" (Azure).
- API de exclusão que aceita qualquer tipo de ID (Atlassian 2022: IDs de site no lugar de IDs de app).
- Contato do cliente guardado só dentro do produto apagado (Atlassian).
- Backup com vários clientes: "each data store contains data from multiple customers" (Atlassian); restore de um só é manual.
- Crypto-shredding como bala de prata: data keys em cache seguem funcionando até a chave ser usada de novo; KMS em CloudHSM não apaga o material dos backups do cluster.
- Confundir controlador e operador: o SaaS costuma ser operador (LGPD art. 5º VII e art. 39), e apaga ou devolve por instrução do cliente (GDPR art. 28(3)(g)). O guia da ANPD não foi lido no texto: a tese sai da lei.

**Número para "Do tamanho do seu problema":** Atlassian, RPO de 1 h cumprido, RTO perdido, até 14 dias para 883 sites de 775 clientes; restauração de ~48 h por lote (112 sites) e ~12 h por site (771 sites). KMS: espera de 7 a 30 dias para apagar chave.

**Sobreposição:** série 17, "Backup, PITR e o RPO que você promete" (restore em geral). Tema proposto "Privacidade e LGPD na arquitetura" fica com dado pessoal no evento, no log e no backup e com crypto-shredding em profundidade; aqui só a saída do tenant inteiro. Série 10 (feature flags e migrações) para o provisionamento.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Ciclo de vida | [Tenant life cycle](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenant-life-cycle), John Downs, atualizado 16/11/2026 | Estados de "Pending activation" a "Expired retention"; eventos duplicados e fora de ordem; não apagar na hora; desativação é temporária; merge, split e mudança de região. | Lido |
| Apagão Atlassian | [Post-Incident Review, April 2022 outage](https://www.atlassian.com/engineering/post-incident-review-april-2022-outage), Sri Viswanath, 29/04/2022 | Números acima; 57 clientes restaurados para antes de 5 min; correções: soft delete universal, restauração automatizada de vários sites, contatos fora do produto. | Lido |
| LGPD | [Lei 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), Planalto | Art. 5º VII (operador) e XIV (eliminação); art. 15 (término); art. 16 (eliminação e exceções, incluindo obrigação legal); art. 18 VI; art. 37 (registro); art. 39 (operador segue instruções). | Lido |
| GDPR | [Art. 17](https://gdpr-info.eu/art-17-gdpr/), [Art. 28](https://gdpr-info.eu/art-28-gdpr/) | Direito de apagar com exceções; operador "deletes or returns all the personal data" ao fim do serviço. | Lido |
| ANPD | [Guia de Agentes de Tratamento v2.0](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/Segunda_Versao_do_Guia_de_Agentes_de_Tratamento_retificada.pdf/), abril de 2022, modificado em 23/01/2025 | PDF não extraído; sem citação. | Abstract |
| Apagar chave | [Delete an AWS KMS key](https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html) e [Unusable KMS keys](https://docs.aws.amazon.com/kms/latest/developerguide/unusable-kms-keys.html) | "destructive and potentially dangerous"; 7 a 30 dias; efeito atrasado até o próximo uso; material não sai dos backups do CloudHSM. | Lido |
| Exemplo de SaaS que provisiona | [SaaS Builder Toolkit](https://github.com/awslabs/sbt-aws), AWS Labs | Componentes de plano de controle e de aplicação; "should be considered sample code". | Lido (README) |

**Casos sugeridos:** Atlassian 2022 é o caso central; Slack EKM (revogação por canal e período) como contraponto de controle pelo cliente.

---

### 11. Mover um tenant: do pool ao silo, entre shards e entre regiões (Staff)

**Pergunta central:** como mover um cliente vivo de um lugar para outro com segundos de parada, e o que fazer quando a fronteira do tenant deixa de ser a fronteira certa?

**Armadilhas prováveis:**
- Achar que o tier é estático: nem a SaaS Lens nem a busca trazem procedimento de migração de tier; é lacuna das fontes oficiais.
- Chave de shard = tenant, e o produto passa a atravessar tenants: Slack ("shard por workspace") quebrou com Enterprise Grid e Slack Connect e passou a fatiar mensagens por canal.
- Ferramenta de cópia não basta: "Ghostferry on its own does not enable zero downtime moves"; o corte é o momento de risco ("The only opportunity for downtime is during the cutover").
- Apagar a origem cedo: a Atlassian só apaga "after _all_ the copying operations were complete".
- Mover entre stamps é difícil (Azure).

**Número para "Do tamanho do seu problema":** Shopify, diferença de ~4× entre shards reduzida para ~2× com movimentos; Ghostferry, parada "in the order of seconds"; Atlassian, tenants Jira com mais de 10 milhões de issues migrados de região em menos de 60 min, ganho de ~500 ms no p90 para clientes europeus; Citus, `isolate_tenant_to_new_shard` e `citus_move_shard_placement`.

**Sobreposição:** série 17, "Sharding, parte 1" (Notion, Figma, Shopify, Instagram contados lá pela mecânica de fatiar). Aqui só o movimento de um tenant e a escolha da fronteira. Série 19 para mover entre regiões por recuperação de desastre.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Mover lojas | [Shard Balancing](https://shopify.engineering/mysql-database-shard-balancing-terabyte-scale), Paarth Madan, Shopify, 24/09/2021 | "A shop move must be entirely online"; Ghostferry com cópia e binlog; trava no Redis no corte. | Lido |
| Ghostferry | [Running ghostferry-copydb](https://shopify.github.io/ghostferry/main/copydbinprod.html), [Introduction](https://shopify.github.io/ghostferry/main/introduction.html) | Não faz zero downtime sozinho; segundos de parada. | Lido |
| Citus | [Cluster management](https://docs.citusdata.com/en/stable/admin_guide/cluster_management.html) | Isolar tenant num nó; mover com placement; rebalanceamento sem bloqueio desde o 11.0. | Lido |
| Slack | [Scaling Datastores at Slack with Vitess](https://slack.engineering/scaling-datastores-at-slack-with-vitess/), Ganguli, Iaquinti, Zhou e Chacón, 01/12/2020 | "partitioned and scaled horizontally by workspace id"; grandes no maior hardware; Grid e Connect "challenge the paradigm"; nova chave por canal; 2,3 milhões de QPS de pico. | Lido |
| Residência e movimento | [How we build Data Residency for Atlassian Cloud](https://www.atlassian.com/engineering/how-we-build-data-residency-for-atlassian-cloud), Geeves e Moes, 26/08/2021 | Tenant Context Service; realm; apagar só depois de copiar tudo; números acima. | Lido |
| Figma | [How Figma's Databases Team Lived to Tell the Scale](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/), Sammy Steele, 14/03/2024 | Chaves UserID, FileID e OrgID, não um só "tenant". | Lido |
| Pod Mover | SREcon19 EMEA (Weingarten e Li), Shopify | Move o pod inteiro entre data centers, para recuperação. | Abstract |

**Casos sugeridos:** Slack (fronteira do tenant que mudou); Shopify (mover loja viva); Atlassian (mover de região).

---

### 12. Isolamento por conformidade: o que a norma pede de verdade (Staff)

**Pergunta central:** quando uma norma ou um regulador exige separar um cliente, e quando o "precisa ser dedicado" é pedido de contrato que se negocia com controles?

**Armadilhas prováveis:**
- Dizer que PCI, HIPAA, SOC 2 ou ISO exigem single-tenant: o PCI tem um anexo inteiro para provedores multi-tenant (A1) e não se aplica a servidor dedicado; para HIPAA não achamos exigência de infraestrutura dedicada (página recusou, Abstract); SOC 2 e ISO são pagos e não foram lidos.
- Prometer residência total: o GitHub guarda fora da região telemetria pseudônima, cobrança, suporte, Copilot por padrão e secret scanning, e "does not notify you when transfers occur"; na Atlassian, dados de conta de usuário estão fora do escopo e backups anteriores não se movem.
- Chave por tenant sem medir custo (AWS propõe estratégia de chaves com custo controlado: Abstract).
- BACEN: a Resolução CMN 4.893 pede comunicação da contratação em até 10 dias e indicação de países e regiões; no exterior, convênio entre supervisores ou autorização 60 dias antes. Não pede infraestrutura dedicada no texto lido (análise própria sobre os artigos 12, 15 e 16).

**Número para "Do tamanho do seu problema":** PCI A1.1.4, separação lógica testada por pentest "at least once every six months" (texto secundário, Abstract); BACEN, 10 dias e 60 dias.

**Sobreposição:** tema proposto "Privacidade e LGPD na arquitetura" (dado pessoal em profundidade) e série 19 (região por desastre). Aqui só o que a norma pede de isolamento entre clientes.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| PCI multi-tenant | [PCI SSC FAQ 1221](https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/to-which-types-of-service-providers-does-pci-dss-appendix-a1-apply), nov. 2025 | A1 "applies to service providers with customers in shared services environments"; não a "servers that are dedicated to a single customer". | Lido |
| Texto do A1 | PCI DSS v4.0.1, Appendix A1 | "protect and separate all customer environments and data"; pentest semestral. Título do anexo diverge entre documentos. | Abstract (fonte secundária) |
| HIPAA | [Guidance on HIPAA & Cloud Computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html), HHS/OCR, 2016 | Provedor é business associate; BAA; sem exigência de dedicado encontrada. | Recusou (403); trecho: Abstract |
| BACEN | [Resolução CMN 4.893/2021](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolução%20CMN&p2=4893) | Arts. 12, 15 e 16 lidos; alterada pela CMN 5.274 em outros artigos; Voto BCB 185/2025 propõe mudanças (não confirmado). Instituições de pagamento: Resolução BCB 85/2021. | Lido (parcial) |
| Residência GitHub | [About GHE.com](https://docs.github.com/en/enterprise-cloud@latest/admin/data-residency/about-github-enterprise-cloud-with-data-residency), [Storage of your data](https://docs.github.com/en/enterprise-cloud@latest/admin/data-residency/about-storage-of-your-data-with-data-residency), [changelog GA UE](https://github.blog/changelog/2024-10-29-github-enterprise-cloud-data-residency-in-the-eu-is-generally-available/) 29/10/2024 | Multi-tenant no Azure; subdomínio próprio; Enterprise Managed Users; lista do que sai da região. | Lido |
| Residência Atlassian | [Understand data residency](https://support.atlassian.com/security-and-access-policies/docs/understand-data-residency/) | Conta de usuário fora do escopo; backups antigos não se movem; até 24 h de indisponibilidade na mudança. | Lido |
| Chave do cliente | [Engineering dive into Slack EKM](https://slack.engineering/engineering-dive-into-slack-enterprise-key-management/), Audrei Drummond, 18/03/2019 (atualizado 23/06/2020); [Slack EKM (ajuda)](https://slack.com/help/articles/360019110974-Slack-Enterprise-Key-Management) | Escopos organização, workspace, canal e hora; cache de 5 min; índice de busca separado por cliente EKM; revogação granular. | Lido |
| Shield | Salesforce Shield Platform Encryption | "you can't really destroy a tenant secret". | Recusou (403); trecho: Abstract |
| CMK na Azure | Azure PostgreSQL (artigo 3) | CMK por servidor, então chave própria exige servidor dedicado. | Lido |
| KMS multi-tenant | [Cost-conscious AWS KMS key strategy](https://aws.amazon.com/blogs/architecture/simplify-multi-tenant-encryption-with-a-cost-conscious-aws-kms-key-strategy), AWS | Corpo não carregou. | Abstract |

**Casos sugeridos:** GitHub GHE.com (residência é multi-tenant e não é total); Slack EKM (isolamento criptográfico dentro do pool).

---

### 13. Como o isolamento falha: postmortems entre clientes (Staff)

**Pergunta central:** o que os vazamentos públicos entre clientes têm em comum, e qual defesa teria segurado cada um?

**Armadilhas prováveis:**
- Contar só a tabela com `tenant_id`: a maioria dos casos aconteceu em cache, pool de conexões, estado de requisição e plano de controle do provedor.
- Tratar falha de configuração do cliente como falha da plataforma (Salesforce Experience Cloud: "not a vulnerability inherent to the Salesforce platform").
- Achar que silo protege de falha do plano de controle: ChaosDB, ExtraReplica, AppSync e Storm-0558 atravessaram clientes por cima de recursos dedicados.

**Número:** ChatGPT, 1,2% dos assinantes Plus ativos numa janela de ~9 h; GitHub, "fewer than 0.001% of authenticated sessions"; Steam, ~34 mil usuários em 90 min; Lovable, 303 endpoints em 170 de 1.645 projetos.

**Sobreposição:** o ChatGPT 2023 já aparece em `redis-cluster-na-pratica` e `redis-postmortems-que-ensinam` pelo lado da biblioteca cliente do Redis. Aqui o ângulo é outro (estado compartilhado que cruza clientes): linkar e recontar só o mecanismo do vazamento.

Casos na seção "Incidentes verificados" abaixo.

---

### 14. Como decidir a arquitetura multi-tenant (Staff)

**Pergunta central:** com que perguntas e números escolher o modelo, em que ordem investir em isolamento, e quais sinais mandam revisar?

**Material:** síntese dos artigos 1 a 13. Fontes de decisão: SaaS Lens, Azure (tenancy models, pricing, stamps), Builders' Library. Sinais de troca vindos dos casos: maior tenant no maior hardware (Slack), diferença de 4× entre shards (Shopify), CPU acima de 90% em shards (Notion), primeiro contrato que pede residência (GitHub, Atlassian), primeiro incidente de vizinho barulhento (GitLab).

---

## Incidentes verificados

Só entram casos com fonte primária. Classificação: vazamento entre clientes, plano de controle, vizinho barulhento, exclusão, configuração de RLS.

| Caso | Fonte (link, autor, data) | Mecanismo e números | Tipo | Selo | Artigos |
|---|---|---|---|---|---|
| **ChatGPT, 20/03/2023** | [March 20 ChatGPT outage](https://openai.com/index/march-20-chatgpt-outage/), OpenAI | Bug no redis-py com asyncio: conexão cancelada voltava ao pool com resposta pendente. Títulos de conversa de outros; dados de pagamento de 1,2% dos assinantes Plus ativos em ~9 h (nome, e-mail, endereço, últimos 4 dígitos e validade). Correção: patch upstream e checagem de que o dado em cache pertence a quem pediu. | Vazamento (cache e pool) | Lido | 5, 13 |
| **Atlassian, 05/04/2022** | [PIR](https://www.atlassian.com/engineering/post-incident-review-april-2022-outage), Sri Viswanath, 29/04/2022 | Script recebeu IDs de site em vez de IDs de app; API aceitava os dois; IDs não existiam em staging; 883 sites de 775 clientes; até 14 dias. | Exclusão | Lido | 4, 10 |
| **GitHub, fev. a mar. de 2021** | [Security update](https://github.blog/news-insights/company-news/github-security-update-a-bug-related-to-handling-of-authenticated-sessions/), Mike Hanley, 08/03/2021; [How we found and fixed a rare race condition](https://github.blog/security/vulnerability-research/how-we-found-and-fixed-a-rare-race-condition-in-our-session-handling/), Dirkjan Bussink, 18/03/2021 | `env` reaproveitado pelo Unicorn; thread de relatório de exceção leu o cookie de outra requisição. Menos de 0,001% das sessões; todas invalidadas. | Vazamento (estado de requisição) | Lido | 5, 13 |
| **Steam, 25/12/2015** | [Comunicado da Valve](https://store.steampowered.com/news/19852), 30/12/2015 | Configuração de cache durante DoS "incorrectly cached web traffic for authenticated users"; ~34 mil usuários; endereço, histórico, últimos 2 dígitos do cartão. | Vazamento (cache) | Lido | 5, 13 |
| **Lovable/Supabase, CVE-2025-48757** | [Statement on CVE-2025-48757](https://mattpalmer.io/posts/statement-on-CVE-2025-48757/), Matt Palmer, 29/05/2025 | Apps consultam o Supabase direto do navegador sem RLS ou com RLS desalinhada; 303 endpoints em 170 de 1.645 projetos (~10,3%); escrita sem autenticação. Sem declaração oficial da Lovable encontrada; NVD não carregou. | Configuração de RLS | Lido (relato do pesquisador) | 3, 13 |
| **ChaosDB, Azure Cosmos DB, ago. 2021** | [Wiz](https://www.wiz.io/blog/chaosdb-how-we-hacked-thousands-of-azure-customers-databases), Ohfeld e Tzadik, 26/08/2021; [MSRC](https://www.microsoft.com/en-us/msrc/blog/2021/08/update-on-vulnerability-in-the-azure-cosmos-db-jupyter-notebook-feature), 27/08/2021 | Jupyter Notebook ligado por padrão permitia chegar às chaves primárias de outros clientes. Wiz: "several thousand" clientes; Microsoft: nenhum acesso de terceiros. O número de 3.300 é de imprensa: não usar. | Plano de controle | Lido | 12, 13 |
| **ExtraReplica, Azure PostgreSQL Flexible Server, 2022** | [Wiz](https://www.wiz.io/blog/wiz-research-discovers-extrareplica-cross-account-database-vulnerability-in-azure-postgresql), Shustin, Tzadik, Ohfeld e Tamari, 29/04/2022 | Escalada para superusuário por modificação da Azure; rede interna alcançava outros clientes; regex do `pg_ident.conf` aceitava certificado do atacante. VNet privada não afetada. Corrigido até 25/02/2022. | Plano de controle | Lido | 4, 13 |
| **AWS AppSync, 2022** | [A confused deputy vulnerability in AWS AppSync](https://securitylabs.datadoghq.com/articles/appsync-vulnerability-disclosure/), Nick Frichette, 21/11/2022 | Checagem contornada trocando a caixa do nome do campo; AppSync assumia papel de outra conta. Corrigido em 5 dias; sem exploração conhecida. | Plano de controle | Lido | 13 |
| **Storm-0558, 2023** | [Analysis of Storm-0558 techniques](https://www.microsoft.com/en-us/security/blog/2023/07/14/analysis-of-storm-0558-techniques-for-unauthorized-email-access/), Microsoft, 14/07/2023 | Chave de consumidor aceita para tokens corporativos por falha de validação; ~25 organizações. Relatório do CSRB: PDF não extraído. | Plano de controle | Lido (CSRB: Abstract) | 13 |
| **SAPwned, SAP AI Core, 2024** | [Wiz](https://www.wiz.io/blog/sapwned-sap-ai-vulnerabilities-ai-security), Hillai Ben-Sasson et al., 17/07/2024 | UID do Istio escapava das regras de rede; credenciais e arquivos de clientes; "AI training requires running arbitrary code by definition". | Plano de controle (IA) | Lido | 5, 13 |
| **Hugging Face, 2024** | [Wiz](https://www.wiz.io/blog/wiz-and-hugging-face-address-risks-to-ai-infrastructure), Tamari e Tzadik, 04/04/2024 | Modelo pickle executa código; registro de contêiner com escopo largo permitia sobrescrever imagens de outros. | Plano de controle (IA) | Lido | 13 |
| **Salesforce Experience Cloud** | [Varonis](https://www.varonis.com/blog/misconfigured-salesforce-experiences), Nitay Bachrach, 2021; [KrebsOnSecurity](https://krebsonsecurity.com/2023/04/many-public-salesforce-sites-are-leaking-private-data/), 27/04/2023 | Perfil visitante com permissão demais; casos de governo e banco. Configuração do cliente, não falha da plataforma. | Configuração | Lido | 12, 13 |
| **GitLab.com, 07 e 09/10/2025** | [Issue 20692](https://gitlab.com/gitlab-com/gl-infra/production/-/issues/20692), GitLab | Um usuário via pipeline agendado, ~4.000 req/min numa consulta de 16 tabelas; réplicas, primário e PgBouncer saturados; 502 por 15 e 18 min. | Vizinho barulhento | Lido | 6, 9 |
| **InfluxDB Cloud, 09/01/2024 e 13/06/2025** | [2024](https://status.influxdata.com/incidents/0nv242ckc5s4), [2025](https://status.influxdata.com/incidents/6td078k435km), InfluxData | Organização pequena com retenção infinita; consultas com timeout seguiam rodando. Em 2025, "a single customer can stress the cluster", ~6 h de erros; limites grossos demais. | Vizinho barulhento | Lido | 6, 9 |

**Descartados ou com ressalva:** Asana MCP (junho de 2025): só imprensa ([The Register](https://theregister.com/2025/06/18/asana_mcp_server_bug/)), sem aviso nem postmortem da Asana; os "~1.000 clientes" vêm de blog de terceiro. Citar só com ressalva ou descartar. Mezmo 2020 (link não abriu) e Replicate (não verificado): fora.

## Caso do autor (confirmado por ele em 2026-12-11)

Única experiência em primeira pessoa disponível para a série. Usar só nos artigos 2 (silo, pool ou ponte) e 4 (schema, banco ou cluster por tenant), curto e sem nomear a empresa:

- Trabalhou numa empresa com isolamento por tenant em modelo silo de dados: a mesma aplicação para todos os clientes, mas cada cliente com o seu próprio banco de dados e configurações específicas.
- Não se lembra se as instâncias da aplicação também eram separadas por cliente. Sabe que há empresas que isolam até a aplicação (um ambiente inteiro por tenant).

Não acrescentar números, quantidade de clientes, incidentes nem detalhes que ele não deu.

## Casos de arquitetura verificados (resumo)

| Caso | Fonte | Fato central | Selo | Artigos |
|---|---|---|---|---|
| Salesforce | architect.salesforce.com (artigo 1) | Pool extremo: OrgID em toda linha, governor limits. Whitepaper de 2008 só como livro e slides da QCon (Abstract). | Lido | 1, 2, 6 |
| Slack | Vitess 2020 (artigo 11); células 2023 ([post](https://slack.engineering/slacks-migration-to-a-cellular-architecture/), Cooper Bethea, 22/08/2023: célula = AZ, isolamento de falha, não de tenant); EKM | Shard por workspace quebrou; célula não é tenant. | Lido | 11, 12, série 19 |
| Notion | 2021 e 2023 (série 17 e artigo 4) | Workspace como chave; outliers depois do re-shard. | Lido | 4, 6, 11 |
| Figma | 2024 (artigo 11) | Várias chaves, não "o tenant". | Lido | 11 |
| Shopify | 2018 e 2021 (artigos 2 e 11) | Pods e movimento de loja viva. | Lido | 2, 11 |
| Atlassian | 2020, 2021, 2022 | Banco por tenant em shard, residência, apagão. | Lido | 4, 10, 11, 12 |
| Zendesk | página de ajuda | Pods com shard dedicado para o grande. | Lido | 2 |
| Segment | 2018 | Fila por cliente e destino. | Lido | 6 |
| Stripe | 2017 | Quatro limitadores. | Lido | 6, 7 |
| Cloudflare | 2018, 2020, 2022 | Isolates, cordons, limite por tenant no PgBouncer. | Lido | 2, 6 |
| GitHub | GHE.com 2024 | Residência multi-tenant e incompleta. | Lido | 12 |

## Análise crítica: folclore contra evidência

- **"Silo é mais seguro" é meia verdade.** Silo protege contra o erro da aplicação (filtro esquecido) e contra o vizinho barulhento, mas os casos mais graves de travessia entre clientes em provedores (ChaosDB, ExtraReplica, AppSync, Storm-0558, SAPwned) passaram pelo plano de controle, que é compartilhado em qualquer modelo; a própria AWS diz que o silo continua com identidade, onboarding e operação compartilhados. **Análise própria:** o risco não some, muda de lugar.
- **Os vazamentos públicos em SaaS aconteceram mais fora do banco.** ChatGPT (pool de conexões e cache), GitHub (estado de requisição entre threads), Steam (cache). Na amostra lida, o vazamento por tabela compartilhada aparece como configuração de RLS (Lovable), não como `WHERE` esquecido num SaaS grande. **Análise própria, amostra pequena e enviesada pelo que vira postmortem público.**
- **"Liga o RLS e está resolvido" é folclore.** O PostgreSQL documenta canais ocultos, bypass do dono e de `BYPASSRLS`; a Azure diz que muitos evitam RLS pela complexidade e que uma mudança de permissão remove o isolamento "without any visible error"; o pool carrega contexto do tenant anterior. Evidência: RLS é defesa em profundidade que precisa de teste automatizado, papel sem bypass e `SET LOCAL`.
- **"Banco por tenant é o padrão enterprise" não bate com os casos.** Atlassian põe bancos por tenant dentro de instâncias compartilhadas (ponte); Salesforce, o maior SaaS corporativo, é pool extremo; Zendesk e Shopify usam pods com dedicado só para o grande.
- **"A norma exige infraestrutura dedicada" quase sempre é falso.** O PCI tem anexo para multi-tenant; para HIPAA não achamos exigência (fonte recusou, Abstract); a CMN 4.893 pede comunicação e localização, não dedicação (leitura parcial). **Análise própria:** quem pede silo é o contrato e o questionário de segurança do cliente; a resposta costuma ser controle demonstrável (pentest de segregação, chave do cliente, residência), com preço.
- **"Residência de dados é tudo ou nada" é falso.** GitHub e Atlassian listam o que fica fora da região. O artigo deve ensinar a ler essa lista.
- **"Rate limit por requisição resolve o vizinho barulhento" é falso.** GitLab: o limite precisa acompanhar o custo da consulta; Azure: o problema aparece mesmo com tenants pequenos; Stripe: o shedder olha o sistema, não o usuário.
- **"Custo por tenant precisa ser exato" é falso, e as fontes concordam.** AWS e Azure aceitam aproximação; a exatidão vale para a fatura (medição de uso), não para o custo de servir.
- **"Tenant como chave de shard é natural" vale até o produto atravessar tenants.** Slack é o contraexemplo mais claro; a Azure trata merge e split de tenant como parte do ciclo de vida.
- **"Apagar o cliente é um DELETE" é o folclore mais caro.** Atlassian 2022: API ambígua, backup misturado, contato do cliente dentro do produto. Crypto-shredding ajuda mas tem atraso e não alcança tudo (KMS).
- **As fontes oficiais da AWS estão envelhecendo.** Whitepapers marcados como históricos, guia de PostgreSQL fora do ar em inglês, Cost Profiler descontinuado. A Azure atualizou o guia em 2026 e é hoje a referência mais viva. Citar a AWS pelo SaaS Lens e pelos princípios, que continuam valendo.
- **Casos brasileiros: nenhum com fonte primária nesta rodada.** **Análise própria:** buscar SaaS brasileiros (ERP, fiscal, saúde) com post de engenharia antes de escrever, e usar a CMN 4.893 e a LGPD como o contexto local.
- **Limites desta curadoria:** leitura por agentes com ferramenta de extração; citações vieram do texto extraído e precisam ser conferidas literalmente; textos normativos pagos (SOC 2, ISO 27001/27017, PCI DSS oficial) não lidos; Salesforce e HHS recusaram.

## Fronteiras com outras séries

| Série ou artigo | O que fica lá | O que fica aqui |
|---|---|---|
| 17, "Sharding, parte 1" e "parte 2" | Mecânica de fatiar, chave de shard, Citus, Vitess, SQL distribuído; casos Notion, Figma, Shopify, Instagram pela escala | A escolha da fronteira do tenant e o movimento de um tenant (artigos 4 e 11), linkando |
| 17, "Isolamento e anomalias" | Isolamento de transação | Isolamento entre clientes; desambiguar o termo |
| 17, "Escalar o relacional" | Pool de conexões, PgBouncer | Contexto de tenant no pool (artigo 3) |
| 17, "Backup, PITR e o RPO" | Restore em geral | Restore e exclusão de um cliente (artigos 4 e 10) |
| 14, `redis-rate-limiting` | Algoritmos, chave por tenant, limitador que cai | Vizinho barulhento como problema de governança (artigo 6), linkando |
| 14, `redis-cluster-na-pratica`, `redis-postmortems-que-ensinam` | Tag por tenant, ACL por padrão de chave | Citados em 5 e 6 |
| 15, `api-gateway-quando-vale-a-pena` | Rate contra cota, cota de plano de uso é melhor esforço, limite na borda contra na aplicação | Cota do plano como contrato e medição para cobrar (artigo 7), partindo dali |
| 15, `postgres-para-quase-tudo` | Vizinho barulhento dentro do Postgres, pgvector multi-tenant | Citados em 5 e 6 |
| 12, `consistencia-por-operacao` | Consistência por operação | Sem sobreposição real; o corte do movimento de tenant (artigo 11) pode linkar |
| 9, `ordenacao-particoes-e-chave`, `idempotencia-e-deduplicacao`, `observar-sistemas-assincronos`, SQS fair queues no dossiê | Chave grossa, dedup, tracing | Usados em 6, 7 e 9 |
| 8, `decidir-sob-incerteza` | "id de tenant no modelo" como exemplo | Artigo 1 aprofunda |
| 16, "Contexto é um pipeline de dados: RAG, frescor e permissão" | Permissão no RAG | Artigo 5 só aponta para lá |
| 4, "Arquitetura consciente de custo" e "Observabilidade" | FinOps e observabilidade gerais | Custo e observabilidade por tenant (8 e 9) |
| 19, Multi-região | Células por AZ, DR, RPO e RTO por região | Residência e movimento de região por cliente (11 e 12) |
| Proposta "Autorização em sistemas distribuídos" | RBAC, ABAC, ReBAC dentro do tenant | A fronteira entre tenants |
| Proposta "Privacidade e LGPD na arquitetura" | Dado pessoal no evento, log e backup; crypto-shredding em profundidade | Saída do tenant inteiro e papel de operador (10 e 12) |

## Pendências de leitura antes de escrever

1. Conferir literalmente todas as citações (vieram de texto extraído por agentes), sobretudo Builders' Library.
2. Salesforce governor limits e Shield (403): achar outra página oficial acessível ou citar sem números.
3. HHS (HIPAA e nuvem, 403) e texto oficial do PCI DSS v4.0.1, Anexo A1.
4. Guia da ANPD sobre agentes de tratamento (PDF não extraído) para sustentar "SaaS costuma ser operador".
5. CMN 4.893: estado depois da CMN 5.274 e do Voto BCB 185/2025; Resolução BCB 85/2021 para instituições de pagamento.
6. Posts AWS que vieram vazios: Golding (custo por tenant), métricas multi-tenant, estratégia de chaves KMS, cache de data keys por tenant.
7. Benchmark de RLS do Supabase (página de troubleshooting) e, de preferência, medir no próprio banco.
8. Relatório do CSRB sobre Storm-0558 (PDF) antes de usar qualquer número dele.
9. NVD do CVE-2025-48757 e eventual resposta oficial da Lovable.
10. Casos brasileiros de SaaS com post de engenharia sobre tenancy.
11. Casos públicos com números de custo por tenant (lacuna do artigo 8).
12. Limites práticos de schema por tenant no Postgres (catálogo, migrações) com fonte primária; hoje só Citus e Azure (~10 mil).
13. Documentação do PostgreSQL 19 sobre RLS (lida a do 18).
