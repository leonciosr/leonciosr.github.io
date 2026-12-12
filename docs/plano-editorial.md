# Plano editorial

Fonte de verdade das séries do site. Status: **aprovado** (você validou) ou **proposto** (aguarda decisão).

## Princípios

- **O foco é a qualidade, não o tamanho.** Teste de cada artigo: um engenheiro que quer ser excelente no que faz gostaria de ouvir isto? Sai provocado, aprende algo que não acharia num texto raso? A voz é de quem tem experiência e compartilha vivências, dicas e curadoria, aprendendo junto.
- **Clareza de termos.** Todo termo que o leitor brasileiro pode não conhecer (jargão, sigla, tradução literal de conceito em inglês, como "glue work") é explicado na primeira vez ou trocado por expressão clara em português. Na dúvida, prefira a palavra comum.
- **Falar do que não se diz.** Tratar o que o ambiente corporativo cala: quem não compartilha conhecimento por medo de perder espaço, quem fala pelas costas porque não sabe ter a conversa difícil, o que ninguém diz face a face. Com respeito e sem cinismo, mas sem rodeios.
- **Profundidade acima de brevidade.** O tamanho é consequência do conteúdo: sem teto de palavras, sem encher. Cortar o que não ensina, nunca o que ensina. O leitor pode ler em partes, pensar e voltar; cada seção precisa se sustentar e agregar.
- Quando o tema pede mais do que um artigo comporta, dividir em **Parte 1 e Parte 2**, cada parte com sua própria pergunta e fechamento (nunca cortar no meio de um argumento).
- Didático, objetivo, sem prolixidade. Cada artigo explora trade-offs. O objetivo é que o leitor saia provocado e melhor profissional.
- Público: sênior, sênior maduro e staff. Cada artigo tem um nível: **S** (Sênior), **S+** (Sênior+), **Staff**.
- Molde de cada artigo: problema com cenário real, padrão com diagrama, quando usar e evitar, como falha em produção, **como decidir (visão staff)**, para aprofundar.
- Régua de nível: sênior projeta e responde por um sistema e justifica trade-offs; staff pensa em vários times e em evolução de anos.
- Ilustração ou animação só onde ensina (ex.: anel do Consistent Hashing, estados do Circuit Breaker).
- Cada artigo nasce de um dossiê em `docs/curadoria/` (fontes verificadas + análise crítica).

## Séries aprovadas

### 1. Estilos de Arquitetura
N-Layer (S) · Clean Architecture (S) · Monolito modular (S+) · Microsserviços (S+) · Orientada a eventos (S+) · Serverless (S+) · Strangler Fig (Staff) · Como escolher o estilo (Staff)

### 2. Dados e Consistência
Replicação (S) · Sharding (S) · Consistent Hashing (S+) · CAP e além (S+) · CQRS (S+) · Event Sourcing (S+) · Transações distribuídas (S+) · Saga (Staff) · Transactional Outbox (Staff)

### 3. Escala e Resiliência
Load Balancing (S) · Cache, com Semantic Caching (S) · API Gateway (S) · Service Discovery (S+) · Circuit Breaker (S+) · Bulkhead, timeouts e retries (S+) · Engenharia de resiliência (Staff)

### 4. Qualidades Transversais
Observabilidade (S+) · Arquitetura de segurança (S+) · Arquitetura consciente de custo (Staff)

### 5. Padrões de Agentes de IA
Workflow ou agente? (S) · Tool use e function calling (S) · ReAct (S) · Plan-and-Execute (S+) · Reflexão e crítica (S+) · Orquestrador e subagentes (S+) · Paralelismo (S+) · Pipeline e roteamento (S+) · Debate e revisão adversarial (Staff) · Como escolher a arquitetura de agentes (Staff)

### 6. Operando Sistemas com IA em Produção (absorvida pela série 16)
Avaliação, evals (S+) · Observabilidade de agentes (S+) · Guardrails e governança (Staff) · Humano no loop (S+) · Retry e autocorreção com limites (S+) · Estado durável (Staff) · Contexto e memória (S+) · Custo e latência (Staff)

### 7. Trabalhando com IA na Engenharia
Contexto como produto (`AGENTS.md`) · Especificar antes de gerar · Revisar código gerado · Testes como rede de segurança · Quando não usar IA · Política para times. Nasce da prática do autor. Tese do autor (2026-12-11): a IA precisa de diretivas e contexto sobre o modo de trabalhar e o ecossistema de cada empresa e projeto para agir como queremos. Caso real público: o `AGENTS.md` deste repositório e a conferência automática do Design System (regra que a máquina confere em vez de a IA ter de lembrar). Dossiê em `docs/curadoria/serie-7-ia-na-engenharia/`. **Direção do autor (2026-12-11):** maturidade, sem tom de oráculo (a forma ideal depende de cada pessoa e ambiente); explorar o que vale em qualquer contexto: requisitos e regras bem tratados, critérios de aceite, revisores com contexto limpo, entender o problema antes, soluções simples, menos código, refatorar e remover dívida, e os cenários de exceção além do principal. Roteiro ampliado para 14 itens: entram "Não existe oráculo", "O caminho triste", "Revisor com contexto limpo", "Menos código" e o caso de ponta a ponta de como as séries deste site são escritas (redator, revisor com contexto limpo, notas e o que cada etapa pegou). **Segunda direção do autor (2026-12-11):** muita gente, empolgada, manda a IA gerar e aceita código e padrões de projeto em excesso sem pensar na essência do problema, no impacto que gera e no impacto que recebe. Entram "Antes do prompt, o problema" (item 2) e o item "Menos código, menos padrão". **Correlações obrigatórias:** item 2 ↔ `do-codigo-ao-problema`, `pensar-como-produto` (série 8) e `do-enunciado-aos-requisitos` (série 1); "O caminho triste" ↔ `falhas-retry-dlq-e-backpressure` e `idempotencia-e-deduplicacao` (série 9); "Menos código, menos padrão" ↔ `a-bazuca-e-o-carro-basico`, `monolito-primeiro`, `api-gateway-quando-vale-a-pena`, `quando-nao-usar-eventos` e `postgres-para-quase-tudo` (séries 15 e 9); "Quando não usar IA" ↔ `quando-nao-usar-eventos` (mesmo molde de pergunta). Cada artigo linka os irmãos de outras séries no ponto em que o argumento se encontra, não numa lista no fim. **Terceira direção do autor (2026-12-11):** as regras de trabalho do autor entram só como exemplo genérico e avaliado (o que funciona, o que não, o que se recomenda e o que não), nunca como o jeito certo, sem identificar o autor nem a empresa onde trabalha; o caso de ponta a ponta virou "Um jeito de trabalhar, examinado". Revisão de PR ganha duas partes: o volume gerado por agentes quebrou o modelo de PR pequeno e revisão humana linha a linha; a parte 2 trata revisão por risco (onde o humano continua obrigatório: dinheiro, dado sensível, mudança irreversível). Dossiê próprio em `docs/curadoria/serie-7-ia-na-engenharia/revisao-de-pr-na-era-da-ia.md`. A alegação de "3.500 PRs por dia" não se confirmou: o caso público é de uma engenheira do time do Grok (palestra no AI Engineer, nov. 2026) com cerca de 3.000 PRs por mês, autodeclarados, de fontes secundárias; não usar o 3.500. **Tese do autor sobre revisão (2026-12-11):** com a velocidade de entrega, revisar código linha a linha deixou de acompanhar o volume; a atenção humana se desloca para antes: especificação clara, cenários relevantes (inclusive exceções) ligados aos critérios de aceite, regras e guardrails que impedem bug em produção. Revisar código é, no fundo, garantir que os requisitos foram atendidos, e isso a verificação automática faz melhor quando a especificação é boa. **Nuance a tratar no artigo:** critério de aceite prova que o pedido foi feito, não que nada além dele foi feito (efeito colateral, permissão a mais, dado sensível em log, código a mais); a leitura humana fica para mudança irreversível ou sensível e para amostragem que confere se os guardrails pegam o que deveriam. **Tamanho de PR (autor, 2026-12-11):** "pequeno" para humano (regras antigas de 10 arquivos ou 400–500 linhas) não é "pequeno" para agente; 20 arquivos e 1.000 linhas cabem na revisão de um agente. Tratar na parte 1: o limite passa a vir da atenção efetiva do agente (qualidade cai com contexto longo e com muitas intenções misturadas), de uma intenção por PR e do tamanho do estrago ao reverter, não da contagem de linhas pensada para leitura humana. **Responsabilidade (autor, 2026-12-11):** o PR é aberto por um humano ou em nome dele, que conduz a demanda e responde pela entrega e por todo o código; não ler cada linha não significa não revisar o que é entregue (ele revisa especificação, cenários, resultado e evidência dos guardrails). Nuance para a parte 2: em contexto regulado a separação de funções pede uma segunda pessoa além do autor; e responder pelo que não se leu só é razoável se a verificação for confiável, o que leva à amostragem. **Limite de PR para revisão por IA (autor pediu recomendação, 2026-12-11):** o limite depende do modelo (porte, janela de contexto, nível de raciocínio) e da forma de revisão (só o diff ou agente que navega no repositório e roda testes). Recomendação a apresentar como ponto de partida, não verdade: uma intenção por PR; com modelo de ponta e agente que navega, teto flexível na casa de 1.000 a 1.500 linhas alteradas e 20 a 30 arquivos, sem contar arquivos gerados, lockfiles e snapshots; modelo menor, metade; acima disso, dividir ou revisar por partes. O número exato não se transfere entre times: o artigo ensina a calibrar o próprio (registrar tamanho, modelo, comentários úteis e defeitos que escaparam, e ver onde a taxa de escape sobe). **Revisado após o dossiê:** a única medida disponível (CodeReviewBench, financiado por fornecedor) mostra o recall do revisor de IA caindo de 59,9% (até 50 linhas) para 26,0% (acima de 1.000); caber na janela não é revisar bem. O teto de 1.000 a 1.500 linhas sai; o artigo diz que a qualidade cai com o tamanho também para a IA, mais devagar em agente que navega no repositório, e ensina a calibrar com dados do próprio time. Não há dado cruzando tamanho, modelo e nível de raciocínio. Candidato a calculadora interativa. **Profundidade da revisão (autor, 2026-12-11):** não generalizar; muita gente revisa de forma genuína e profunda. O ponto é a profundidade: com o volume de PRs gerados por IA, quem revisa não acompanha demandas e contextos, e a revisão tende a ficar rasa ("uma olhada básica", às vezes aprovação por amizade). O artigo trata isso como efeito do volume sobre a atenção, não como falha de caráter de quem revisa. **Contextos críticos (autor, 2026-12-11):** em parte dos contextos financeiros regulados (ex.: SOX), o código crítico muda pouco, os PRs continuam pequenos e a revisão humana é profunda; são poucos contextos e não todos os regulados. Usar como prova de que a revisão por risco já existe na prática. Risco novo a tratar: agentes fazem mudanças amplas (refatoração em massa, atualização de dependência) que tocam o caminho crítico de passagem; regra por caminho de arquivo (CODEOWNERS, aprovação obrigatória por diretório) manda esse PR para a revisão profunda mesmo quando o objetivo dele era outro. Saída proposta: gastar a atenção escassa onde importa (só mudança de risco alto exige segundo humano), dar a ele um objeto pequeno e legível (especificação, resumo de risco e evidência dos guardrails, não o diff inteiro), separar quem aprova da relação de amizade quando possível, e amostragem que mede se a aprovação foi real.

### 8. Engenharia Staff+ Hoje
Do código ao problema (S) · Pensar como produto (S) · Decidir sob incerteza (S+) · Escrever para decidir (S+) · Influência sem autoridade (S+) · Priorização e ambiguidade (S+) · Verificação na era da IA (S+) · Conversas difíceis, partes 1 e 2 (S+) · Alinhamento de expectativas (S+) · Tornar o trabalho visível (S+) · Liderança técnica dentro do time (S+) · Liderança técnica entre times (Staff) · Impacto e negócio (Staff) · Multiplicar o time (Staff) · Carreira Staff+ e Principal (Staff). Nasce da experiência do autor, com casos reais anonimizados. Roteiro em `src/content/series/engenharia-staff-hoje.md` (rascunho).

## Séries técnicas novas (aprovadas em 2026-12-11)

Nascem da análise de infográficos que circulam no LinkedIn (REST vs eventos, conceitos de microsserviços, Kafka vs RabbitMQ, flag/canary/blue-green, roadmap de System Design, roadmap de agentes). Os infográficos servem de mapa do que o mercado discute, não de fonte: vários simplificam demais ou estão desatualizados, e essas lacunas viram ganchos dos artigos.

### 9. Mensageria e Arquitetura Orientada a Eventos
Substitui o artigo único "Orientada a eventos" da série 1 e absorve o Transactional Outbox da série 2.
- **Fundamentos:** Síncrono ou assíncrono: o que muda de verdade (S) · Fila, tópico e log (S) · Comando, evento e documento: nomes, intenção e dono (S) · Os três sabores de evento: notificação, transferência de estado e event sourcing (S+)
- **Garantias:** Semânticas de entrega e o mito do "exatamente uma vez" (S+) · Idempotência e deduplicação (S+) · Ordenação, partições e chave (S+) · Falhas: retry, backoff, DLQ, mensagem venenosa e backpressure (S+) · Publicar sem perder: dual write, Outbox e CDC (Staff)
- **Ferramentas:** SQS, SNS e EventBridge (S+) · RabbitMQ: exchanges, quorum queues e streams (S+) · Kafka, partes 1 e 2: o log, consumer groups, retenção, compactação e share groups (S+) · Redis como fila: coberto por "Filas no Redis" (série Redis), retirado daqui para não duplicar · Como escolher o broker (Staff)
- **Contratos:** Esquemas, compatibilidade e schema registry (S+) · Versionar eventos e comandos (Staff)
- **Arquitetura:** Coreografia ou orquestração (S+) · Consistência eventual na experiência do usuário (S+) · Observar sistemas assíncronos: lag, correlação e tracing (S+) · Quando não usar eventos (Staff)

### 10. Entrega Segura em Produção
Feature flags e a dívida que deixam (S) · Rolling, blue-green e canary (S+) · Migração de banco sem parar: expand/contract (S+) · Rollback ou roll forward (S+) · SLO e error budget como critério de liberação (Staff)

### 11. APIs e Comunicação
REST, gRPC e GraphQL (S) · WebSockets, SSE e long polling (S) · Idempotência em APIs (S+) · Versionar APIs (S+) · Rate limiting (S+) · Autenticação e autorização entre serviços (S+) · BFF (S+)

### 12. System Design: o método (entrevista e trabalho real)
Para quem vai encarar a rodada de System Design numa big tech (Google, AWS e afins) e para quem desenha sistemas no dia a dia. Método próprio, sem copiar frameworks de cursos (ex.: RESHADED, da Educative).
O que a entrevista avalia, por nível (S) · Do enunciado aos requisitos: funcionais, não funcionais e escopo (S) · Estimativa de guardanapo e números que valem decorar (S) · Latência e vazão (S) · API, dados e o primeiro desenho que funciona de ponta a ponta (S) · Aprofundar sem esperar ser levado: gargalos e trade-offs (S+) · Modelos de consistência e consenso na intuição (S+) · Comunicar o desenho: quadro, narrativa e tempo (S+) · Os erros que reprovam (S+) · Entrevista na era da IA (S+) · Simulação comentada de ponta a ponta (Staff)

### 13. System Design na Prática: Projetos Clássicos
Cada caso em uma ou duas partes, aplicando o método da série 12 e linkando os blocos das séries 2, 3, 9 e 11. Cada caso tem pelo menos um diagrama animado ou simulador.
Encurtador de URL (S) · Rate limiter distribuído (S) · Notificações (S+) · Chat (S+) · Feed de notícias (S+) · Busca e autocompletar (S+) · Streaming de vídeo (S+) · Localização e corridas (S+) · Métricas e alertas (S+) · Armazenamento chave-valor distribuído (Staff) · Pagamentos (Staff) · Aplicação com LLM em produção (S+)

### 14. Redis em Sistemas Distribuídos
Roteiro em `src/content/series/redis-sistemas-distribuidos.md`. Inclui o caso real do autor (buffer de IDs consumido por muitos pods, recarga a 60%), em duas partes.

### 15. Arquitetura do Tamanho Certo
Nasce da experiência do autor como fundador: quem trabalha numa empresa grande usa ferramentas poderosas (Kafka, clusters gerenciados) porque o volume e o orçamento pedem; quem empreende precisa resolver o mesmo problema com pouco dinheiro e pouca gente. A série mostra a ferramenta do tamanho do problema, quanto custa de verdade e o sinal de que chegou a hora de trocar. Roteiro a definir com o dossiê (`docs/curadoria/serie-15-tamanho-certo/`). Candidatos: Postgres para quase tudo (fila, busca, vetores) · Assíncrono com pouco dinheiro: Postgres como fila, Redis, SQS e quando chega a hora do Kafka · Monolito primeiro · Serviço gerenciado ou autogerenciado: a conta completa · Como Instagram, WhatsApp e Stack Overflow começaram (e com quantas pessoas) · Os sinais de que é hora de migrar.

### 16. System Design na Era da IA
O System Design clássico é necessário, mas não basta: cada vez mais software tem IA no caminho do valor. A série trata de como desenhar sistemas conectados à IA com a mesma robustez (custo, latência, avaliação, falha, governança) e de como construir a cultura de engenharia em volta disso. Usa os InfoQ Trends Reports de arquitetura (e como os itens se moveram ano a ano) e o Technology Radar como bússola, sempre com evidência de produção. A perspectiva para 2027 vai na descrição, não no título (ano no título envelhece rápido). Roteiro a definir pelo dossiê (`docs/curadoria/serie-16-system-design-era-ia/`). **Decisão (2026-12-11): a série 6 é absorvida pela 16** (os oito temas da 6 são o núcleo da 16); a série 5 segue como o aprofundamento em padrões internos de agentes; o caso 12 da série 13 (aplicação com LLM) continua como estudo de caso.

### 17. Bancos de Dados para Quem Decide (aprovada em 2026-12-11)
Pedido do autor: SQL ou NoSQL de forma pragmática, madura e segura, com prós e contras reais e custo; muita gente vai para o MongoDB sem saber que o Postgres trabalha com JSONB. Roteiro em `src/content/series/bancos-de-dados.md` (18 artigos, S a Staff; ajustado pelo mapa de referências: artigo 1 sobre durabilidade, porque `consistencia-por-operacao` já cobre os modelos; "Escalar o relacional" logo depois de "Isolamento"; sharding em duas partes, fatiar o seu banco e SQL distribuído; wraparound e VACUUM como seção de "Escalar o relacional"); dossiês em `docs/curadoria/serie-17-bancos-de-dados/`. Liga com a série 15 ("Postgres para quase tudo": esta série mostra quando sair dele), a 9 (Outbox e CDC na persistência poliglota) e a 10 (migração expand/contract fica lá). Fronteiras com a 15: "bancos de nicho" trata só de quando sair do Postgres ("Postgres para quase tudo" fica com o lado de ficar); "Banco gerenciado" trata só da fatura do banco (I/O, IOPS, ACU, suporte estendido), e "Gerenciado, autogerenciado ou serverless" fica com a decisão geral. **Sobreposição com a série 2 (decidida pelo autor em 2026-12-11):** a série 2 fica com o conceito (modelos de replicação, consistent hashing, CAP) e esta com a prática por banco, cada uma linkando a outra.

### Temas novos propostos (2026-12-11)
Para quem quer chegar a staff com conhecimento profundo, sem série que cubra hoje: **Decisão do autor (2026-12-11):** Multi-tenancy e Multi-região ganham roteiro agora (séries 18 e 19); os outros três seguem como proposta. Série 18 (Multi-tenancy em SaaS): roteiro em `src/content/series/multi-tenancy-em-saas.md` (14 artigos), mapa em `docs/curadoria/serie-18-multi-tenancy/`; fronteiras: a 17 fica com a mecânica de sharding e backup, a 18 com a fronteira do tenant e como mover um cliente; algoritmos de limite de taxa ficam em Redis; "isolamento" desambiguado em cada artigo (tenant × transação); caso local pela LGPD e CMN 4.893, em alto nível. Série 19 (Multi-região e recuperação de desastre): roteiro em `src/content/series/multi-regiao-e-dr.md` (14 artigos), mapa em `docs/curadoria/serie-19-multi-regiao-e-dr/`; fronteiras: a série 3 fica com a resiliência dentro de uma região (timeouts, bulkhead, caos) e a 19 com a falha de região e de plano de controle e as células; a 18 trata o cliente como unidade de isolamento e custo, a 19 a célula como unidade de falha e de deploy; a 17 fica com backup e PITR de cada banco; LGPD e Bacen só em alto nível, sem interpretação jurídica.
- **Multi-tenancy em SaaS:** silo, pool ou híbrido, vizinho barulhento, isolamento de dados e custo por cliente (Staff).
- **Multi-região e recuperação de desastre:** RPO e RTO por produto, ativo-passivo e ativo-ativo, e o custo de cada nove (Staff).
- **Capacidade e desempenho:** conta de guardanapo, lei de Little, latência de cauda, teste de carga que prevê alguma coisa (S+ a Staff).
- **Autorização em sistemas distribuídos:** RBAC, ABAC e ReBAC (modelo Zanzibar), onde a decisão mora e como falha (S+).
- **Privacidade e LGPD na arquitetura:** dado pessoal no evento, no log e no backup, eliminação de verdade e crypto-shredding (S+).

**Princípio transversal (vale para todas as séries técnicas):** todo artigo de ferramenta ou padrão tem a seção "Do tamanho do seu problema": a opção mais simples e barata que resolve, a opção de escala, o custo aproximado de cada uma (com data da tabela de preços) e o sinal de troca. Nos projetos clássicos (série 13), cada caso mostra a versão inicial com pouco recurso antes da versão em escala.

### Interação e animação
Referência de qualidade: https://designed-to-scale.vercel.app/ (curso interativo em inglês; não copiar). Diferencial nosso: texto completo legível sem JavaScript (busca, prévia de link, leitor de tela), animação como ilha que só ensina, preto e branco por tokens, profundidade de trade-off e casos reais.
- **Nível 1, diagrama estático em SVG** com fluxo animado por CSS. Zero JavaScript.
- **Nível 2, diagrama em passos:** botões Anterior/Próximo e legenda por passo. Sem JavaScript, todos os passos aparecem em sequência.
- **Nível 3, simulador:** controles (sliders, botões) que mudam o comportamento, como anel do Consistent Hashing, partições e consumer groups, token bucket, estados do Circuit Breaker. TypeScript puro com SVG, sem framework.
- **Regras:** `prefers-reduced-motion` mostra o estado final; animação automática com mais de 5 s tem pausa (WCAG 2.2.2); estado distinguido por forma, traço e rótulo, nunca só por tom; cada animação tem texto equivalente; primitivos em `src/components/ui/` e na vitrine `/design-system/`. Posts com animação são `.mdx`.

### Ajustes nas séries aprovadas
- Série 3: incluir Service Mesh, Sidecar e Ambassador (S+).
- Série 6: incluir RAG: chunking, busca vetorial e avaliação da recuperação (S+).

### Temas quentes incorporados
- MCP e protocolos de agentes (série 5).
- Arquitetura evolutiva e fitness functions (série 1).
- Platform engineering (série 4).
- Spec-driven development e verificação como gargalo (série 7).
- FinOps (série 4, no artigo de custo).

## Ordem de publicação

Técnicas primeiro (decisão de 2026-12-11): 12 → 14 → 9 → 15 → 17 → 18 → 19 → 13 (cada caso entra quando os blocos de que depende existirem) → 10 → 11; depois 5 → 3 → 6 → 1 → 2 → 4. A série 8 fica em rascunho, com pendências do autor. A 7 entra quando houver material próprio. Escrita em paralelo, publicação uma série por vez.

O material de entrada (ex.: designed-to-scale.vercel.app) é iniciante; a régua aqui é sênior a staff: números, trade-offs, como falha e casos reais públicos verificados.
