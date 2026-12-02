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

### 6. Operando Sistemas com IA em Produção
Avaliação, evals (S+) · Observabilidade de agentes (S+) · Guardrails e governança (Staff) · Humano no loop (S+) · Retry e autocorreção com limites (S+) · Estado durável (Staff) · Contexto e memória (S+) · Custo e latência (Staff)

### 7. Trabalhando com IA na Engenharia
Contexto como produto (`AGENTS.md`) · Especificar antes de gerar · Revisar código gerado · Testes como rede de segurança · Quando não usar IA · Política para times. Nasce da prática do autor.

### 8. Engenharia Staff+ Hoje
Do código ao problema (S) · Pensar como produto (S) · Decidir sob incerteza (S+) · Escrever para decidir (S+) · Influência sem autoridade (S+) · Priorização e ambiguidade (S+) · Verificação na era da IA (S+) · Conversas difíceis, partes 1 e 2 (S+) · Alinhamento de expectativas (S+) · Tornar o trabalho visível (S+) · Liderança técnica dentro do time (S+) · Liderança técnica entre times (Staff) · Impacto e negócio (Staff) · Multiplicar o time (Staff) · Carreira Staff+ e Principal (Staff). Nasce da experiência do autor, com casos reais anonimizados. Roteiro em `src/content/series/engenharia-staff-hoje.md` (rascunho).

### Temas quentes incorporados
- MCP e protocolos de agentes (série 5).
- Arquitetura evolutiva e fitness functions (série 1).
- Platform engineering (série 4).
- Spec-driven development e verificação como gargalo (série 7).
- FinOps (série 4, no artigo de custo).

## Ordem de publicação

8 → 5 → 3 → 6 → 1 → 2 → 4. A 7 entra quando houver material próprio. Cada série funciona sozinha. Uma série por vez.
