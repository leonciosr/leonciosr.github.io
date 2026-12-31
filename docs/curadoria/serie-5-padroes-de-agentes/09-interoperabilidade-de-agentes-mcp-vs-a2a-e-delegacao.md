# Dossiê — Série 5 (Artigo 8): Interoperabilidade de agentes: MCP vs. A2A, delegação e limites

Criado em **2026-12-31** como novo artigo `Staff` da **Série 5** (`padroes-de-agentes-de-ia`), logo após `fronteira-de-execucao-sandbox-segredos-e-mensagens-assinadas` e antes do fechamento `como-escolher-e-governar-arquitetura-de-agentes`. Motivo: ambos os relatórios da InfoQ de 2026 (IA/ML/Dados em out/2026 e Arquitetura em dez/2026) destacam a consolidação da dupla **`MCP` + `A2A`** sob governança neutra na *Linux Foundation* (*Agentic AI Foundation*), e o acervo já cobria `MCP` em profundidade sem explicar a fronteira horizontal de **`A2A`**.

---

## 1. Tese central

`MCP` e `A2A` não são protocolos rivais; operam em **eixos ortogonais**. O **`MCP` (*Model Context Protocol*) é vertical**: conecta um agente às ferramentas, dados e esquemas determinísticos do seu próprio domínio (modelo caixa-transparente, onde o chamador enxerga a assinatura da ferramenta). O **`A2A` (*Agent2Agent Protocol*) é horizontal**: conecta agentes independentes e **opacos** de times, domínios ou empresas diferentes (modelo caixa-preta, onde o remoto publica apenas capacidades via *Agent Card* e aceita tarefas assíncronas longas com artefatos, mantendo prompt, memória e ferramentas internas privados). O erro caro de 2027 é usar `A2A` onde uma função em memória resolve — recriando o trauma dos nano-serviços distribuídos com latência e custo de LLM multiplicados.

## 2. Fontes verificadas

| Tema | Fonte | O que sustenta | Selo |
| --- | --- | --- | --- |
| Especificação A2A (Linux Foundation) | A2A Project, [site oficial `a2a-protocol.org`](https://a2a-protocol.org/) e [repositório `a2aproject/A2A`](https://github.com/a2aproject/A2A) | Protocolo aberto de comunicação entre agentes opacos via *Agent Card* em `/.well-known/agent-card.json` (legado `/.well-known/agent.json`), bindings HTTP/JSON-RPC/gRPC, ciclo de vida de tarefas (`submitted`, `working`, `input-required`, `completed`, `failed`, `canceled`), `artifacts` e suporte a *streaming* (SSE) e *push notifications* (webhooks). HTTP 200 verificado em 31/12/2026. | **Abstract / Especificação oficial verificada** |
| Especificação MCP | Model Context Protocol, [spec `2025-11-25`](https://modelcontextprotocol.io/specification/2025-11-25) | Padrão vertical de exposição de ferramentas, recursos e prompts tipados, além do modelo de autorização OAuth 2.1 + RFC 9728 / RFC 8707 para transportes HTTP remotos. | **Abstract / Especificação oficial** |
| Identidade delegada entre serviços | IETF, **RFC 8693** (*OAuth 2.0 Token Exchange*) e **RFC 8707** (*Resource Indicators for OAuth 2.0*) | Base padrão para delegação *On-Behalf-Of* entre agentes com troca de token reduzindo escopo e audiência (`aud`) vinculada ao agente de destino, evitando *token passthrough*. | **Abstract / Padrão IETF** |
| Tendências InfoQ 2026 | InfoQ, [AI, ML & Data Engineering Trends 2026](https://www.infoq.com/articles/ai-ml-data-engineering-trends-2026) (out/2026) e [Architecture Trends 2026](https://www.infoq.com/articles/architecture-trends-2026/) (dez/2026) | `MCP` consolidado em *Early Adopters* e interoperabilidade `A2A` avançando entre *Innovators* e *Early Adopters*. | **Abstract / Síntese verificada** |

## 3. Pontos cegos evitados (análise crítica)

- **Monolito distribuído de agentes (nano-agentes):** se dois "agentes" pertencem ao mesmo time, leem o mesmo banco e fazem *deploy* juntos, colocá-los atrás de HTTP + `Agent Card` + JSON-RPC só adiciona falha parcial, serialização, latência e impossibilidade de rastrear o fluxo. Dentro do mesmo repositório, use função tipada ou subagente em processo.
- **Vazamento de contexto entre domínios (*context oversharing*):** delegar via `A2A` não significa encaminhar a transcrição inteira de 40 turnos do cliente (cheia de dados pessoais e potenciais injeções de instrução) para um agente parceiro. O contrato de entrada de uma `Task` deve trafegar apenas os campos estruturados estritamente necessários.
- **Ping-pong recursivo entre agentes:** sem propagar a cadeia de agentes visitados (`visited`), um teto rígido de saltos (`max_hops`) e um prazo/orçamento financeiro decrescente, o agente A delega para B, que pede ajuda para C, que consulta A de volta — drenando cota e *tokens* em segundos.
