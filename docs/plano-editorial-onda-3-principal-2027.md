# Plano editorial — Onda 3 (Anexo Principal 2027, Harness & Loop Engineering)

Anexo modular ao [plano-editorial.md](./plano-editorial.md) (Onda 1) e ao [plano-editorial-onda-2-2027.md](./plano-editorial-onda-2-2027.md) (Onda 2), criado em **2026-12-22** para consolidar o salto **Senior Staff → Principal em 2027** e a disciplina operacional de trabalhar com agentes de engenharia (**Harness Engineering** e **Loop Engineering**), conectando a análise de lacunas do acervo aos seis prints técnicos de referência trazidos pelo autor.

> **Regra de fonte única de verdade:** este anexo **não duplica** os roteiros das Ondas 1 e 2. Ele registra apenas: (1) a distinção prática entre as quatro camadas de trabalho com IA (Prompt → Context → Harness → Loop), (2) o mapeamento dos seis prints técnicos de referência (o que entra vs. o que já está coberto), (3) o **roteiro de execução em 6 pequenos passos** (incluindo a nova **Série 24**) e (4) o protocolo de produção por pequeno passo.

---

## 1. As quatro camadas do trabalho com IA (Prompt → Context → Harness → Loop)

Em 2026–2027, trabalhar bem com agentes de código deixou de ser "saber pedir" e virou engenharia de sistema em quatro camadas complementares:

1. **Prompt Engineering:** formular bem um pedido isolado. Útil, mas frágil sozinho.
2. **Context Engineering:** curar o que entra na janela de atenção do modelo (`AGENTS.md`, documentação curta, exemplos reais, contratos e memória relevante), evitando apodrecimento e excesso de instruções.
3. **Harness Engineering (*o arreio*):** projetar o ambiente e as fronteiras **ao redor** do agente — define **o que ele pode ver, tocar, rodar e quebrar**. Inclui `AGENTS.md` enxuto como mapa (carregando playbooks `SKILL.md` apenas sob demanda), `git worktree` isolado, permissões explícitas (`allow / ask / deny` por ferramenta e caminho), ambiente isolado (*sandbox*), travas determinísticas de build/lint/testes e registros passo a passo (*traces*) de cada execução.
4. **Loop Engineering (*o ciclo autônomo*):** projetar a cadência temporal que faz o agente **avançar, observar e convergir** sem babá humana — define **como o trabalho se move**. Começa com esclarecimento somente-leitura antes de editar (ex.: `/grill-spec` levantando casos de borda até fechar um documento curto de ~15 linhas com escopo, regras de estado e modos de falha), executa o ciclo *agir → verificar no portão determinístico → corrigir*, aplica teto de passos e custo, aciona subagentes de contexto limpo (*maker-checker*) e faz compactação com passagem de estado explícita entre sessões.

> **Síntese prática:** *Loop Engineering* governa **como o agente avança e converge**; *Harness Engineering* governa **o que o loop pode tocar e quebrar enquanto roda**. Sem arreio, o loop vira estrago automatizado. Sem loop, o arreio vira apenas um chatbot mais seguro.

---

## 2. Conexão com os prints técnicos de referência

Os seis infográficos técnicos servem como **bússola do que o mercado discute**, não como molde para copiar (conforme a prática já adotada no plano editorial). Abaixo, o que vira material novo e o que já está coberto no acervo:

| Print de referência | O que traz de valioso | Status no acervo / onde entra |
| --- | --- | --- |
| *What a good AI coding workflow looks like* (Milan Jovanović) | Turno somente-leitura de perguntas difíceis (`/grill-spec`), documento de desenho de ~15 linhas antes de editar, `AGENTS.md` enxuto (~60 linhas) como mapa, `SKILL.md` sob demanda, `git worktree` isolado, loop de CI determinístico e PR pequeno revisado contra a especificação. | **Entra diretamente** no **Passo 1** (novos artigos de *Harness Engineering* e *Loop Engineering* da Série 7). |
| *Agent Harness: 12 Terms You Need in Production* (Shivani Virdi / neosage.io; cita OpenAI *Unrolling the Codex agent loop*, jan/2026, e Anthropic *Effective context engineering*) | Mapa completo de produção: loop do agente, definição de ferramentas, apodrecimento de contexto (*context rot*), compactação com perda, arquivo de instruções, *skills*, subagentes com janela própria, memória persistente, loop de verificação, modo de permissão, *sandbox* e *trace* por etapa. | **Entra** no **Passo 1** (Série 7 — lado do ambiente de engenharia) e no **Passo 4** (Série 5 — subagentes, memória, ferramentas e rastros em agentes de produto). |
| *Enterprise AI Agent Repo Blueprint* (Ashwini G) | Anatomia de referência de um repositório de agentes (orquestrador, especialistas, registro único de ferramentas/MCP, recuperação/memória, grafo de estado, prompts versionados, guardrails, evals, observabilidade, API, infra, testes e ADRs). | **Referência estrutural** para o **Passo 4** (Série 5) e para *Arquitetura e código legíveis por agentes* (Série 7) — sempre filtrada por *"Do tamanho do seu problema"* (não criar 15 pastas no dia 1). |
| *8 Terms You Should Be Able to Explain* (DesignGurus.io) | QPS, latência × vazão, p99, SLI/SLO/SLA, RPO/RTO, idempotência, fan-out e TTL. | **100% já coberto** entre as Séries 12, 20, 19, 9, 14 e 11/10. Não gera artigo novo. |
| *15 Must-Know Microservices Concepts* (algomaster.io) | API Gateway, Service Discovery, Load Balancing, Circuit Breaker, Event-Driven, CQRS, Saga, Service Mesh, Distributed Tracing, Containerização, DB per Service, Bulkhead, BFF, Blue-Green e Strangler Fig. | Quase tudo já mapeado; evidencia os blocos clássicos **ainda não escritos** nas **Séries 3, 10, 11, 2 e 1** (**Passo 6**). |
| *9 System Design Patterns* (Rohit Jain) | Service Discovery, Pub-Sub, Circuit Breaker, Saga, CQRS, Sidecar, Ambassador, Leader Election (Raft) e Event Sourcing. | Reforça o **Passo 6** (Séries 3 e 2). *Raft / Leader Election* permanece **conceitual** (Séries 12, 17 e 19), sem implementação manual, respeitando o filtro da Onda 2. |

---

## 3. Roteiro de execução em pequenos passos (6 passos)

Cada passo pode ser executado, revisado e validado de forma independente, sem travar o restante do acervo.

### Passo 1 — Expansão da Série 7 (`ia-na-engenharia`, +4 artigos)
Fecha a ponte entre o trabalho cotidiano com IA e a arquitetura do repositório + disciplina de sessões autônomas:

1. **Arquitetura e código legíveis por agentes** (`S+`) — como convenções previsíveis, módulos pequenos com fronteiras explícitas, contratos claros e documentação perto do código (sem burocracia de 15 pastas no dia 1) multiplicam a precisão de agentes e de novos integrantes do time.
2. **Harness Engineering na prática: o arreio vale mais que o modelo** (`Staff`) — `AGENTS.md` enxuto como mapa, `SKILL.md` sob demanda, `git worktree` isolado, permissões `allow / ask / deny`, *sandbox*, sensores determinísticos e a disciplina de transformar todo erro recorrente do agente em trava automática.
3. **Loop Engineering e orquestração de sessões longas com IA** (`Staff`) — fluxo em turno somente-leitura para matar ambiguidade antes de editar (`/grill-spec` → especificação curta de escopo, estados e falhas), ciclo *agir → verificar → corrigir* com teto de passos e custo, subagentes de contexto limpo (*maker-checker*) e compactação com passagem de estado explícita.
4. **Contra a rendição cognitiva: como continuar ficando mais forte usando IA** (`S+`) — usar o agente para comprimir o mecânico e ampliar o espaço de hipóteses, nunca para terceirizar a modelagem do problema e o julgamento técnico.

- **Fronteiras com artigos já existentes da Série 7:** `contexto-como-produto` trata do que vai no `AGENTS.md`; `da-prosa-a-maquina` trata das regras conferidas pela máquina; `revisor-com-contexto-limpo` trata do papel de revisão isolada; `entender-o-que-voce-entrega` trata da dívida de compreensão no plantão; `com-calma-e-atencao` trata de foco e troca de contexto. Os quatro artigos novos amarram **legibilidade arquitetural**, **arreio operacional**, **cadência de loops autônomos** e **fortalecimento do raciocínio humano**.

### Passo 2 — Nova Série 24 (*Modelagem de Domínio, Estados e Padrões que Sobrevivem em 2027*, 5 artigos)
Responde diretamente ao papel de **padrões de projeto** em 2027: padrões GoF clássicos têm retorno baixo (e a IA costuma exagerá-los sozinha); o diferencial de um Principal é modelagem que **impede estados impossíveis por construção**.

1. **Padrões de projeto que ainda pagam aluguel em 2027 (e os que viraram peso morto com IA)** (`S+`) — separar idempotência, outbox, portas e adaptadores enxutos, estrangulador e máquinas de estado de abstrações especulativas.
2. **Fronteiras de domínio pragmáticas sem teatro de DDD** (`S+`) — fatiar módulos pelo ritmo real de mudança e por donos claros, não por cerimônia de nomenclatura.
3. **Máquinas de estado explícitas: impedindo estados impossíveis por construção** (`S+`) — o padrão mais subestimado em pagamentos, pedidos, aprovações e ciclos de agentes.
4. **Contratos primeiro e evolução compatível entre times e agentes** (`Staff`) — evoluir interfaces sem quebrar consumidores silenciosamente em entregas aceleradas por IA.
5. **Invariantes e fronteiras transacionais: onde a consistência é inegociável** (`Staff`) — decidir onde a garantia forte é obrigatória e onde o atraso é aceitável e barato.

- **Fronteira:** a Série 1 trata de estilos macro (camadas, modularização, microsserviços, serverless); a Série 24 trata da modelagem interna que reduz custo de mudança e elimina estados inválidos tanto para humanos quanto para agentes.

### Passo 3 — Salto de Staff para Principal na Série 8 (`engenharia-staff-hoje`, +3 artigos)
Completa a visão de horizonte longo e desenho organizacional esperada de um Principal:

1. **Estratégia técnica de verdade: horizonte de 2–3 anos e fichas de inovação (*innovation tokens*)** (`Staff`) — concentrar risco técnico em 1 ou 2 apostas reais e ser conservador no restante, sem documento bonito que ninguém lê.
2. **Construir, comprar ou alugar na era da IA (*Build, Buy ou Rent*)** (`Staff`) — com geração barata, o custo real mudou da primeira versão para manter, operar, auditar e conter TI paralela (*shadow IT*) acelerada por IA.
3. **Arquitetura sócio-técnica: Conway inversa e carga cognitiva dos times** (`Staff`) — desenhar fronteiras técnicas que caibam na cabeça de um time real, evitando dependências cruzadas que viram fila de reunião.

### Passo 4 — Tirar do papel a Série 5 (*Padrões de Agentes de IA*, régua 2027, 7 artigos)
Substitui o recorte datado de 2024–25 (focado apenas em *ReAct* e *Plan-and-Execute*) pelos problemas reais de agentes em produção, incorporando os ensinamentos dos prints de *Agent Harness* e *Repo Blueprint*:

1. **Workflow determinístico ou loop autônomo?** (`S+`)
2. **MCP e desenho de ferramentas para agentes** (`S+`) — granularidade, esquema claro, custo na janela e erros acionáveis.
3. **Execução durável e idempotência de efeitos colaterais** (`Staff`) — impedir cobranças, mensagens ou deleções duplicadas em retomadas e retentativas.
4. **Memória de agentes: sessão, episódica, compartilhada e privacidade** (`S+`) — o que guardar, ler, expirar e isolar por usuário ou cliente.
5. **Anatomia de um repositório de agentes em produção (do tamanho do seu problema)** (`S+`) — quando separar orquestrador, especialistas, ferramentas, guardrails, evals, traces e ADRs, e quando manter tudo enxuto.
6. **Quando um agente bem equipado vence multiagente** (`Staff`) — custo oculto de coordenação, latência composta e perda de contexto entre subagentes.
7. **Como escolher e governar a arquitetura de agentes** (`Staff`)

### Passo 5 — Complementos cirúrgicos nas Séries 16 e 20 (+2 artigos)
Dois artigos de alta alavanca sem abrir série nova:

- **Série 16 (`system-design-era-ia`):** *Modelos abertos/locais vs. APIs de fronteira: economia real da inferência e soberania de dados* (`Staff`) — roteamento para modelos menores/especializados, custo marginal de tokens (FinOps de IA) e residência/privacidade de dados.
- **Série 20 (`capacidade-e-gargalos-em-producao`):** *Pensamento científico sob incidente: hipóteses falsificáveis e loops de realimentação de segunda ordem* (`Staff`) — a pergunta que corta 80% do espaço de busca e por que o remédio (retry, autoscaling, cache) às vezes realimenta a queda.

### Passo 6 — Fechar as séries planejadas de alta alavanca da Onda 1
Ordem recomendada para preencher os blocos clássicos que os prints de microsserviços e padrões de System Design também reforçam:

1. **Série 3** (*Escala e Resiliência*) — Circuit Breaker adaptativo, Bulkhead, Load Balancing, Service Discovery, Service Mesh/Sidecar/Ambassador, cache stampede e falhas metastáticas.
2. **Série 10** (*Entrega Segura em Produção*) — Blue-Green, Canary, expand/contract, feature flags e rollback/roll forward (fecha o elo de reversão barata citado nas Séries 7 e 23).
3. **Série 11** (*APIs e Comunicação*) — contratos HTTP/gRPC/GraphQL, idempotência na borda, versionamento, rate limiting e BFF.
4. **Série 2** (*Padrões de Dados Distribuídos*) — Consistent Hashing, 2PC e reconciliação, CQRS sem cerimônia e Event Sourcing.
5. **Série 1** (*Estilos e Evolução de Arquitetura*) — fronteiras macro sem dogma.

---

## 4. Protocolo de produção por pequeno passo

Todo artigo novo criado a partir deste anexo herda integralmente as **cinco peneiras da Onda 2** (zero código-fonte nos artigos, zero básico 101, zero internals de baixo retorno prático, três lentes Staff e longevidade das referências priorizando 2023–2026) e segue o mesmo ciclo enxuto:

1. **Dossiê de curadoria** em `docs/curadoria/` com fontes verificadas e selos `Lido`, `Abstract` ou `Não lido`.
2. **Rascunho** em `src/content/blog/<slug>.md` (ou `.mdx` quando houver diagrama interativo `<StepDiagram>` ou simulador), com `draft: true`.
3. **Revisão crítica com contexto limpo** por um subagente de modelo mais leve (`Gemini Hydrogen (Medium)`), avaliando clareza, profundidade, trade-offs, jargões explicados e aderência ao filtro Staff 2027.
4. **Material de divulgação** em `divulgacao/<slug>.md` (prompt de capa 16:9 + texto para LinkedIn).
5. **Fechamento técnico:** atualização do roteiro da série em `src/content/series/`, registro no `CHANGELOG.md` e validação com `npm run check`.
