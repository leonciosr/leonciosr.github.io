# Plano editorial

Fonte de verdade das séries do site. Status: **aprovado** (você validou) ou **proposto** (aguarda decisão).

## Princípios

- Didático, objetivo e profundo; sem prolixidade. Cada artigo explora trade-offs.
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

### 6. Operando Sistemas com IA em Produção
Avaliação, evals (S+) · Observabilidade de agentes (S+) · Guardrails e governança (Staff) · Humano no loop (S+) · Retry e autocorreção com limites (S+) · Estado durável (Staff) · Contexto e memória (S+) · Custo e latência (Staff)

### 7. Trabalhando com IA na Engenharia
Contexto como produto (`AGENTS.md`) · Especificar antes de gerar · Revisar código gerado · Testes como rede de segurança · Quando não usar IA · Política para times. Nasce da prática do autor.

## Ordem de publicação

5 → 3 → 6 → 1 → 2 → 4. A 7 entra quando houver material próprio. Cada série funciona sozinha. Uma série por vez.

## Propostas novas (aguardando decisão)

### 8. Engenharia Staff+ Hoje (proposta)
Do código ao problema · Pensar como produto · Decidir sob incerteza (trade-offs, reversibilidade, ADR/RFC) · Escrever para decidir · Influência sem autoridade · Liderança técnica entre times · Priorização e ambiguidade · Impacto e negócio · Verificação na era da IA · Multiplicar o time · Carreira Staff+ e Principal.

### Temas quentes a encaixar (proposta)
- MCP e protocolos de agentes (série 5).
- Evals como disciplina de engenharia (série 6, já prevista).
- Arquitetura evolutiva e fitness functions (série 1).
- Platform engineering (série 4).
- Fundamentos de arquitetura orientada a eventos (série 1, já prevista).
- Spec-driven development e verificação como gargalo (série 7).
- FinOps (série 4, já prevista como custo).
