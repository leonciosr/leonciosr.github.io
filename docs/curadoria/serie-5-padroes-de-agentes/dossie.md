# Dossiê — Série 5: Padrões de Agentes de IA (Régua 2027)

Criado em **2026-12-22** como base verificada para os sete artigos do **Passo 4** do anexo [plano-editorial-onda-3-principal-2027.md](../../plano-editorial-onda-3-principal-2027.md):

1. `workflow-deterministico-ou-loop-autonomo` (`S+`)
2. `mcp-e-desenho-de-ferramentas-para-agentes` (`S+`)
3. `execucao-duravel-e-idempotencia-em-agentes` (`Staff`)
4. `memoria-de-agentes-e-privacidade` (`S+`)
5. `anatomia-de-repositorio-de-agentes` (`S+`)
6. `quando-um-agente-vence-multiagente` (`Staff`)
7. `fronteira-de-execucao-sandbox-segredos-e-mensagens-assinadas` (`Staff`)
8. `como-escolher-e-governar-arquitetura-de-agentes` (`Staff`)

> **Honestidade de leitura:** fontes consultadas via síntese de pesquisa estão marcadas como **Resumo de busca**. Imagens enviadas pelo autor são registradas como **Lido (imagem)** e usadas apenas como bússola de mercado.

---

## 1. Fontes iniciais e selos (fase de rascunho em 22/12/2026)

> Os três primeiros temas abaixo foram aprofundados e verificados diretamente em fontes primárias na **Seção 3** (`2026-12-26`).

| Fonte | Data | Selo | O que sustenta e limites |
| --- | --- | --- | --- |
| **Anthropic Engineering (`anthropic.com/engineering`) e MCP (`modelcontextprotocol.io`)** | 2025–2026 | Resumo de busca | Regra **anti-CRUD** no desenho de ferramentas (modelar por fluxo de trabalho, não espelhar tabelas), risco de inflação de contexto com dezenas de ferramentas, namespaces, retornos enxutos e semânticos, mensagens de erro acionáveis pelo agente e avaliação de ferramentas com *evals*. |
| **Execução durável e idempotência para agentes** | 2025–2026 | Resumo de busca | Runtimes com *checkpoint* de estado (estilo Temporal e extensões duráveis) para lidar com falhas de rede, reinícios e pausas humanas longas; gravação da decisão exata do modelo antes de efeitos colaterais e chaves de idempotência obrigatórias nas ferramentas de escrita. |
| **Agente único vs. multiagente em produção** | 2025–2026 | Resumo de busca | Agente único bem equipado vence na maioria dos fluxos sequenciais delimitados (menor latência, menos tokens, depuração simples). Multiagente compensa apenas cirurgicamente: isolamento de permissões, contexto limpo ou revisão adversarial. |
| **Infográficos de referência:** *Enterprise AI Agent Repo Blueprint* (Ashwini G) e *Agent Harness: 12 Terms* (Shivani Virdi) | 2026 | Lido (imagem enviada pelo autor) | Anatomia de referência de um repositório de agentes (orquestrador, especialistas, ferramentas/MCP, contexto/memória, grafo de estado, prompts versionados, travas de segurança, evals, rastros, API, infra, testes e ADRs). Filtrado pela peneira *"Do tamanho do seu problema"*. |

---

## 2. Fronteiras com as Séries 7 e 16

- **Série 7 (`ia-na-engenharia`):** trata de agentes usados **para desenvolver software** (seu ambiente de engenharia, `AGENTS.md`, arreio e loop de desenvolvimento).
- **Série 16 (`system-design-era-ia`):** trata da **plataforma e economia em torno da IA** (`o-sistema-composto`, `confiabilidade-composta`, `orcamento-de-tokens`, `gateway-e-roteamento-de-modelos`, `cache-semantico`, `contexto-e-um-pipeline-de-dados`, `evals-como-ci`, `seguranca-por-arquitetura`, `cultura-e-governanca-o-papel-do-staff`).
- **Série 5 (`padroes-de-agentes-de-ia`):** trata dos **padrões internos de construção de agentes em produtos** — fluxo vs. autonomia, ferramentas/MCP, execução durável, memória, organização de repositório, agente único vs. multiagente e governança da escolha.

## 3. Curadoria primária verificada (2026-12-26 — Onda F, aprofundamento L6+)

Fontes primárias lidas diretamente substituindo os selos iniciais de *Resumo de busca* para o aprofundamento dos seis artigos restantes desta série:

- **Anthropic Research — *Building effective AI agents*** ([anthropic.com/research/building-effective-agents](https://www.anthropic.com/research/building-effective-agents)) — **Lido**: distinção entre os cinco padrões de *workflow* estruturado (*prompt chaining*, *routing*, *parallelization*, *orchestrator-workers*, *evaluator-optimizer*) e agentes em loop aberto; recomendação de começar pela solução mais simples possível.
- **Anthropic Research — *Writing effective tools for AI agents*** ([anthropic.com/research/writing-tools-for-agents](https://www.anthropic.com/research/writing-tools-for-agents)) — **Lido**: regra anti-CRUD consolidando chamadas frequentes, *namespacing*, filtragem/paginação/truncamento para proteger tokens, identificadores semânticos, nível de detalhe (`concise` vs. `detailed`), erros instrutivos e otimização guiada por *evals*.
- **Anthropic Research — *How we built our multi-agent research system*** ([anthropic.com/research/multi-agent-research-system](https://www.anthropic.com/research/multi-agent-research-system)) — **Lido**: subagentes paralelos isolam e comprimem janelas em pesquisas amplas, mas multiplicam o consumo de tokens (~4× a ~15× em relação a chat simples) e exigem escalonamento de esforço, contratos de delegação e cuidado com tarefas fortemente acopladas.
- **Anthropic Research — *Effective context engineering for AI agents*** ([anthropic.com/research/effective-context-engineering-for-ai-agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)) — **Lido**: atenção como recurso finito; compactação controlada, anotações estruturadas fora da janela e delegação para subagentes com janela limpa.
- **Model Context Protocol (MCP) Specification (`2025-06-18`) — *Server Tools*** ([modelcontextprotocol.io/specification/2025-06-18/server/tools](https://modelcontextprotocol.io/specification/2025-06-18/server/tools)) — **Lido**: `inputSchema`, `outputSchema`, separação entre erro de protocolo JSON-RPC e erro de execução (`isError: true`), notificação `notifications/tools/list_changed` e anotações (`readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`) como dicas não confiáveis de servidores externos.
- **Temporal Documentation — *Workflows*** ([docs.temporal.io/workflows](https://docs.temporal.io/workflows)) — **Lido**: execução durável separando código determinístico de orquestração (persistido em histórico) de atividades externas não determinísticas.
- **OWASP Gen AI Security Project — *Top 10 for LLM Applications*** ([genai.owasp.org/llm-top-10/](https://genai.owasp.org/llm-top-10/)) — **Lido**: riscos estruturais `LLM01` (*Prompt Injection*), `LLM02` (*Sensitive Information Disclosure*) e `LLM06` (*Excessive Agency*).
