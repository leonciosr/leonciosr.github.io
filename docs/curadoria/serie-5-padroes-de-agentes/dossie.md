# Dossiê — Série 5: Padrões de Agentes de IA (Régua 2027)

Criado em **2026-12-22** como base verificada para os sete artigos do **Passo 4** do anexo [plano-editorial-onda-3-principal-2027.md](../../plano-editorial-onda-3-principal-2027.md):

1. `workflow-deterministico-ou-loop-autonomo` (`S+`)
2. `mcp-e-desenho-de-ferramentas-para-agentes` (`S+`)
3. `execucao-duravel-e-idempotencia-em-agentes` (`Staff`)
4. `memoria-de-agentes-e-privacidade` (`S+`)
5. `anatomia-de-repositorio-de-agentes` (`S+`)
6. `quando-um-agente-vence-multiagente` (`Staff`)
7. `como-escolher-e-governar-arquitetura-de-agentes` (`Staff`)

> **Honestidade de leitura:** fontes consultadas via síntese de pesquisa estão marcadas como **Resumo de busca**. Imagens enviadas pelo autor são registradas como **Lido (imagem)** e usadas apenas como bússola de mercado.

---

## 1. Fontes e selos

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
