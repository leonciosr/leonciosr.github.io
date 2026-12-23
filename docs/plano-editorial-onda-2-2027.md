# Plano editorial — Onda 2 (Expansão Staff IC 2027)

Extensão modular do [plano-editorial.md](./plano-editorial.md) (Onda 1), criada em **2026-12-14** para evoluir o acervo rumo às exigências práticas de um **Staff Software Engineer em 2027** e organizar o site em **Trilhas de Estudo**, sem duplicar nem conflitar com as séries da Onda 1 já em andamento.

> **Regra de fonte única de verdade:** este arquivo **não copia** os roteiros da Onda 1. Ele registra apenas: (1) o filtro editorial de alto impacto para 2027, (2) as **quatro séries novas** (20 a 23), (3) a **cirurgia de fronteiras** a aplicar nas Séries 1, 2, 3, 4 e 11 da Onda 1 quando oportuno, (4) a organização em **Trilhas de Estudo** e (5) o **protocolo de mineração de Engineering Blogs**.

---

## 1. Filtro de Alto Impacto (Régua Staff 2027)

Todo tema novo passa por cinco peneiras antes de virar artigo:

1. **Zero código-fonte corrido nos artigos (decisão do autor, 2026-12-14; refinada em 2026-12-22):** os artigos tratam de **soluções, arquitetura, projeto, trade-offs e pontos de atenção**, não de implementação linha a linha. Não incluir blocos de código-fonte soltos no meio do texto corrido. **Exceção opcional:** quando um trecho de código realmente for necessário para dar contexto concreto, ele deve aparecer dentro de um **modal sob demanda** (o leitor clica para abrir, sem poluir a leitura) e escrito em **Go (Golang)**. Onde for preciso mostrar mecânica passo a passo, priorizar diagramas (`<StepDiagram>`), tabelas comparativas e simuladores interativos.
2. **Zero básico 101:** não gastar tempo explicando o que todo engenheiro sênior já faz no fluxo normal (ex.: olhar painel básico de CPU e memória, estrutura Controller-Service-Repository em N-Layer, "os três pilares da observabilidade", anatomia básica de um JWT).
3. **Zero internals de baixo retorno prático no dia a dia:** em stacks maduras como Node.js e Go, temas como ajuste fino de *Garbage Collection* ou implementação manual de algoritmos acadêmicos de consenso (Raft, Paxos, CRDTs puros) raramente são o gargalo real de quem constrói produto e plataforma. Só entram quando vazam numa falha real de produção (ex.: pausa que invalida um lock distribuído, já tratada na Série 14).
4. **Foco nas três lentes do Staff no dia a dia:**
   - **Onde olhar primeiro:** os dois ou três sinais que revelam a causa real (contenção de recurso, acoplamento no tempo, fronteira de falha ou penhasco de custo) antes do resto da sala.
   - **A alavanca simples feita cedo:** a decisão barata (limite de concorrência, chave de idempotência, `tenant_id` desde o primeiro dia, trava determinística no CI) que evita meses de incêndio.
   - **Como provar antes de apostar:** como validar a mudança em produção sem fé cega (*shadow traffic*, leitura/escrita dupla com batimento, canário, *game day*) e reverter barato se falhar.
5. **Longevidade e atualidade das referências:** priorizar fontes recentes (últimos 3 a 4 anos, 2023–2026) e documentações vivas. Fontes antigas só entram quando registram um marco histórico insubstituível ou um contraste explícito entre como o problema surgiu no passado e como mudou na abordagem moderna — sempre deixando esse contexto temporal explícito no texto. Na seção `## Para aprofundar`, liderar e priorizar leituras atuais e aplicáveis hoje, removendo relatórios ou posts datados que já tenham substitutos modernos.

---

## 2. Novas Séries Aprovadas (2026-12-14)

Séries enxutas (**5 a 6 artigos cada**), densas e voltadas exclusivamente para dores reais de produção. Todas herdam os princípios da Onda 1 (clareza de termos em português, seção *"Do tamanho do seu problema"* com preços datados e sinal de troca, e dossiê prévio em `docs/curadoria/`).

### 20. Capacidade e Gargalos Reais em Produção
Evolui e substitui a proposta de "Capacidade e desempenho" da Onda 1, cortando básico de infraestrutura e focando onde aplicações modernas (Node.js, Go, microsserviços em nuvem) realmente travam. Roteiro em `src/content/series/capacidade-e-gargalos-em-producao.md` (6 artigos).
- **Artigos:** Concorrência sem teto e backpressure na aplicação (S+) · Pools de conexão, keep-alive e o esgotamento silencioso entre serviços (S+) · Latência de cauda, amplificação por fan-out e a Lei de Little na prática (S+) · Teste de carga que prevê alguma coisa, e não testa só cache quente (S+) · Autoscaling na vida real: por que escalar por CPU chega atrasado (Staff) · Diagnóstico de gargalo sob fogo: onde olhar nos primeiros 15 minutos (Staff).
- **Fronteiras:** a Série 12 fica com a introdução intuitiva a latência, vazão e conta de guardanapo para entrevistas; a Série 9 com backpressure assíncrono em filas; a Série 17 com pooler do Postgres (PgBouncer) e índices; a Série 20 trata do comportamento da aplicação sob carga, da saturação de conexões de rede/banco e da previsão de capacidade.

### 21. Modernização de Legado e Migrações sem Parar o Avião
Cobre uma das maiores fatias do trabalho real de um Staff Engineer: evoluir sistemas críticos em produção sem congelar entregas de produto — incluindo o uso disciplinado de IA em migrações de larga escala. Absorve o item `Strangler Fig` da Série 1. Roteiro em `src/content/series/modernizacao-e-migracoes-em-escala.md` (6 artigos).
- **Artigos:** Antes de mexer no legado: arqueologia e testes de caracterização (S+) · Strangler Fig na trincheira e os últimos 10% que nunca morrem (Staff) · Escrita dupla, tráfego espelhado e batimento: provar antes de virar a chave (Staff) · Cortar o banco compartilhado sem parar dez serviços (Staff) · Migrações em massa com AST, codemods e agentes em pipeline determinístico (S+) · Como fatiar e defender uma migração de anos entregando valor por trimestre (Staff).
- **Fronteiras:** a Série 10 fica com `expand/contract` de esquema numa entrega pontual e com `rolling/blue-green/canary`; a Série 15 com a decisão de começar monolito e os sinais iniciais de extração; a Série 7 com o fluxo cotidiano de desenvolvimento com IA; a Série 21 trata de substituir subsistemas inteiros, desacoplar estado histórico compartilhado e conduzir migrações longas.

### 22. Segurança, Autorização e Privacidade na Arquitetura
Unifica as propostas de "Autorização em sistemas distribuídos" e "Privacidade e LGPD na arquitetura" da Onda 1 com a segurança arquitetural da antiga Série 4, atualizadas para um cenário com agentes de IA operando em nome de usuários. Roteiro em `src/content/series/seguranca-autorizacao-e-privacidade.md` (6 artigos).
- **Artigos:** Sessão, token e o problema real de revogar acesso (S+) · Autorização em sistemas distribuídos: RBAC, ABAC, ReBAC (modelo Zanzibar) e onde a decisão mora (S+) · Quando um agente age pelo usuário: delegação, escopo curto e auditoria (Staff) · Confiança zero entre serviços: identidade de carga de trabalho, segredos e cadeia de suprimentos (S+) · LGPD na arquitetura real: dado pessoal no evento imutável, no log, no backup e no prompt (Staff) · Modelagem de ameaças em 45 minutos: achar o caminho do estrago antes do código (Staff).
- **Fronteiras:** a Série 11 fica apenas com autenticação externa na borda da API (API keys, webhooks assinados com HMAC); a Série 16 com a trifeta letal de prompt injection; a Série 18 com o isolamento lógico/físico entre empresas (RLS, schema, banco por cliente); a Série 22 trata de identidade, permissão fina, delegação segura e ciclo de vida de dados pessoais.

### 23. Observabilidade, Plataforma e Operação Moderna
Evolui e substitui a antiga Série 4 (*Qualidades Transversais*), deixando de lado definições introdutórias e atacando custo de telemetria, velocidade de diagnóstico, pós-incidente real e engenharia de plataforma enxuta como alavanca de multiplicação do Staff. Roteiro em `src/content/series/observabilidade-plataforma-e-operacao.md` (6 artigos).
- **Artigos:** OpenTelemetry e eventos largos: achar a agulha no palheiro sem adivinhar (S+) · Como não falir com a fatura de observabilidade: cardinalidade, amostragem e retenção (Staff) · Atribuir em minutos: amarrar deploy, feature flag e telemetria para reverter o que quebrou (S+) · Conduzir incidentes graves e escrever postmortems sem teatro (Staff) · Engenharia de plataforma enxuta: caminhos pavimentados que os times escolhem usar (Staff) · Governança que roda no pipeline: fitness functions e FinOps sem comitê (Staff).
- **Fronteiras:** a Série 9 fica com consumer lag e tracing em filas; a Série 18 com cardinalidade por tenant; a Série 16 com degradação silenciosa de modelos e evals; a Série 7 com o caso das regras deste repositório (`AGENTS.md` e lint de tokens); a Série 23 costura a estratégia de telemetria, operação de incidentes e plataforma interna entre vários times.

---

## 3. Cirurgia de Sobreposições Pendente na Onda 1

Para aplicar no [plano-editorial.md](./plano-editorial.md) quando não houver sessão paralela editando as séries da Onda 1:

1. **Série 1 (rebatizar para *Estilos e Evolução de Arquitetura*, 6 artigos):**
   - Fundir `N-Layer` e `Clean Architecture` num único artigo sem básico (*Camadas, Hexagonal e Clean Architecture: separar domínio de infraestrutura sem cerimônia*, S+).
   - Ajustar `Monolito modular` para focar na modelagem interna de fronteiras e testes de arquitetura (linkando `monolito-primeiro` da Série 15 para a decisão econômica).
   - Manter `Microsserviços` focado em corte de fronteiras, autonomia de deploy e prevenção do monolito distribuído.
   - Manter `Serverless` focado exclusivamente no modelo de execução (*cold start*, efemeridade, conexões com banco), linkando `gerenciado-autogerenciado-ou-serverless` (Série 15) para a conta.
   - Remover `Orientada a eventos` (já é a Série 9 inteira) e mover `Strangler Fig` para a Série 21.
   - Fechar com `Como escolher o estilo` (Staff). *(As fitness functions ficam na Série 23 junto da governança automatizada, ou aqui com link cruzado).*
2. **Série 2 (rebatizar para *Padrões de Dados Distribuídos*, 4 artigos):**
   - Remover `Replicação` e `Sharding` (já cobertos a fundo na Série 17), `Transactional Outbox` (já coberto em `outbox-e-cdc` na Série 9), `CAP e além` básico (já coberto em `consistencia-por-operacao` na Série 12) e `Saga` básica (já coberta em `coreografia-ou-orquestracao` na Série 9).
   - Manter apenas o núcleo inédito e de alto valor: `Consistent Hashing e nós virtuais` (S+, com simulador) · `Transações distribuídas (2PC) e o papel da reconciliação` (S+) · `CQRS sem cerimônia` (S+) · `Event Sourcing em produção e quando ele vira armadilha` (Staff).
3. **Série 3 (*Escala e Resiliência*, 6 artigos):**
   - Remover `API Gateway` (já coberto por completo em `api-gateway-quando-vale-a-pena`, Série 15) e tirar `Semantic Caching` do artigo de cache (já é o artigo 6 da Série 16).
   - Focar `Cache e CDN` em invalidação e *cache stampede* (*singleflight*), `Timeouts, retries, bulkhead e load shedding` exclusivamente no caminho síncrono (linkando a Série 9 para o assíncrono), `Circuit Breaker vs limites adaptativos`, `Load Balancing e health checks`, `Service Mesh e sidecarless quando pagam` e `Degradação graciosa e falhas metastáticas` (intra-região, deixando falha regional para a Série 19).
4. **Série 4 (*Qualidades Transversais*):**
   - Marcar como **absorvida e evoluída pelas Séries 22 e 23**.
5. **Série 11 (*APIs e Comunicação*):**
   - Delimitar `Idempotência em APIs` ao contrato HTTP/gRPC (`Idempotency-Key`, chamadas simultâneas em voo, conflito de payload), `Rate limiting` ao contrato com o cliente (`429`, `Retry-After`, cotas comerciais vs proteção, linkando algoritmos na Série 14) e `Autenticação` à borda externa e webhooks assinados (deixando identidade entre serviços e ReBAC para a Série 22).
6. **Higiene pendente:**
   - Na linha de ordem de publicação do `plano-editorial.md`, substituir `6` por `16` (e planejar depois a intercalação entre séries clássicas e séries de IA).
   - Atualizar a tabela de status de `docs/curadoria/README.md`.

---

## 4. Trilhas de Estudo ("Além de um Blog")

As 21 séries ativas (1 a 23, descontadas a 4 e a 6 absorvidas) organizam-se em **5 Trilhas de Estudo** orientadas ao objetivo do leitor (e ao roteiro contínuo de revisão Staff):

1. **Trilha 1 — Fundamentos de System Design, Comunicação e Dados:**
   `12. System Design: o método` → `11. APIs e Comunicação` → `14. Redis em Sistemas Distribuídos` → `17. Bancos de Dados para Quem Decide` → `9. Mensageria e Eventos` → `2. Padrões de Dados Distribuídos` → `13. Projetos Clássicos`.
2. **Trilha 2 — Capacidade, Resiliência e Operação Crítica:**
   `20. Capacidade e Gargalos Reais em Produção` → `3. Escala e Resiliência` → `10. Entrega Segura em Produção` → `23. Observabilidade, Plataforma e Operação Moderna` → `19. Multi-região e Recuperação de Desastre`.
3. **Trilha 3 — Arquitetura Pragmática, SaaS, Segurança e Evolução de Legado:**
   `15. Arquitetura do Tamanho Certo` → `1. Estilos e Evolução de Arquitetura` → `18. Multi-tenancy em SaaS` → `22. Segurança, Autorização e Privacidade` → `21. Modernização de Legado e Migrações sem Parar o Avião`.
4. **Trilha 4 — Engenharia e Arquitetura na Era da IA (2027):**
   `7. Trabalhando com IA na Engenharia` → `5. Padrões de Agentes de IA` → `16. System Design na Era da IA` *(+ Caso 12 da Série 13: Aplicação com LLM em produção)*.
5. **Trilha 5 — Decisão, Governança e Multiplicação Staff+:**
   `8. Engenharia Staff+ Hoje` *(articulada aos artigos de nível `Staff` de Plataforma, Governança e Decisão das séries técnicas)*.

**Evolução prevista no site (Astro, 100% estático):** coleção `trilhas` em `src/content/trilhas/<id>.md` apontando para as séries na ordem recomendada, com nota curta do que cada etapa destrava, progresso agregado calculado no build e item `Trilhas` no menu ativado automaticamente quando houver trilha publicada.

---

## 5. Protocolo de Extração de Engineering Blogs (Visão Staff)

Aprender com centros intensos de engenharia sem importar complexidade desnecessária nem repetir marketing de fornecedor.

### 5.1. As 6 perguntas obrigatórias ao extrair um caso real para um dossiê
1. **Qual limite quebrou, com número?** (RPS, volume de dados, tamanho do time ou latência onde a solução anterior parou de funcionar).
2. **Quais alternativas foram descartadas e por quê?**
3. **Qual preço novo aceitaram pagar?** (todo padrão resolve uma dor e cria outra).
4. **Como provaram a solução antes de virar 100% do tráfego?** (*shadow traffic*, escrita dupla e batimento, canário, simulador, *game day*).
5. **O que mudou anos depois?** (buscar sempre o artigo de "segunda migração", revisão ou postmortem, não só o post de lançamento).
6. **Tradução "Do tamanho do seu problema":** o que um time enxuto deve fazer enquanto estiver duas ordens de grandeza abaixo daquele número.

### 5.2. Mapa de fontes prioritárias por frente
- **Resiliência, gargalos síncronos e isolamento (Séries 3, 18, 19 e 20):** *Amazon Builders' Library* (preferir sempre ao *AWS Architecture Blog* comercial), blog de *Marc Brooker*, *Cloudflare Blog* (especialmente postmortems), *Netflix TechBlog* (limites adaptativos de concorrência) e *Discord / Slack Engineering*.
- **APIs, pagamentos, consistência e migrações sem parada (Séries 10, 11, 13 e 21):** *Stripe Engineering*, *Airbnb Engineering* (migrações em escala com AST + IA), *Shopify Engineering* (monolito modular e alta concorrência em datas críticas) e *GitHub Engineering* (MySQL/Vitess, feature flags e incidentes).
- **Observabilidade, telemetria, conexões e operação (Séries 20 e 23):** *Datadog Engineering* (pouco explorado na Onda 1), *Cloudflare Blog*, *Uber Engineering* e *Honeycomb / OpenTelemetry blogs* (eventos largos e alta cardinalidade).
- **Dados, mensageria e escala pragmática (Séries 9, 15 e 17):** *Figma Engineering* (escalar Postgres até o limite antes de fatiar), *Discord Engineering* (MongoDB → Cassandra → ScyllaDB), *LinkedIn Engineering* (Kafka, CDC) e *Uber Engineering*.
- **Sistemas com IA, agentes e contexto brasileiro (Séries 5, 7, 16, 19 e 22):** *Anthropic Engineering*, *Shopify Engineering* (Sidekick), *LinkedIn Engineering*, *Uber Engineering* (GenAI Gateway), *Thoughtworks Radar / martinfowler.com*, *Simon Willison* e *Nubank (`building.nu.com`)* para escala e restrições regulatórias no Brasil.
