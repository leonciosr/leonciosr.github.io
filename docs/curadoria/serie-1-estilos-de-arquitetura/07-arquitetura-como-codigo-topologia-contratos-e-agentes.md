# Dossiê — Série 1 (Artigo 7): Arquitetura como código: topologia verificável no CI e mapa compacto para agentes

Criado em **2026-12-31** como novo fechamento `Staff` da **Série 1** (`estilos-e-evolucao-de-arquitetura`), motivado pela presença de *CALM / Architecture as Code* em *Innovators* no relatório definitivo de Arquitetura da InfoQ (dez. 2026) e pela lacuna entre linters internos de repositório e políticas de infraestrutura (*IaC*).

---

## 1. Tese central

Diagramas visuais (C4 desenhado à mão, Miro, Excalidraw) envelhecem poucas semanas depois do *deploy* e não impedem um *pull request* — humano ou gerado por agente de código — de abrir uma chamada proibida entre uma borda pública e uma zona restrita de dados. **Arquitetura como Código** não é "desenhar bonito em JSON": é transformar a **topologia macro** (nós, interfaces, fluxos permitidos, zonas de dados e controles obrigatórios) em **contrato executável no Git**, cumprindo dois papéis complementares em 2027: barrar deriva arquitetural antes do *merge* e entregar aos agentes de engenharia um mapa formal compacto em vez de fazê-los adivinhar fronteiras varrendo dezenas de repositórios.

## 2. Fontes verificadas

| Tema | Fonte | O que sustenta | Selo |
| --- | --- | --- | --- |
| Especificação aberta FINOS CALM | FINOS, [CALM — Common Architecture Language Model](https://calm.finos.org/) e [repositório `finos/architecture-as-code`](https://github.com/finos/architecture-as-code) | Modelo baseado em *JSON Schema* (Draft 2020-12) com `nodes`, `relationships`, `interfaces`, `flows` e `controls`; permite validação automática via CLI/CI e padrões corporativos (`.pattern.json`). HTTP 200 verificado em 31/12/2026. | **Abstract / Documentação oficial verificada** |
| Tendências de Arquitetura (dez/2026) | InfoQ, [Software Architecture and Design Trends Report](https://www.infoq.com/articles/architecture-trends-2026/) (24 dez. 2026) | Posiciona *CALM* e *Architecture as Code* em *Innovators*, destacando validação de conformidade, governança contínua e legibilidade por máquina. | **Abstract / Síntese verificada** |
| Antecedente de diagramas em texto | Simon Brown, C4 Model / Structurizr DSL | Separação entre o modelo semântico da arquitetura e múltiplas visões geradas automaticamente a partir da mesma fonte de verdade. | **Abstract / Conceito clássico** |
| Reconciliação com tráfego real | OpenTelemetry (traços distribuídos e métricas de dependência entre serviços) | Evita que o JSON declarativo vire um novo diagrama fictício ao comparar arestas declaradas com arestas realmente observadas em produção. | **Abstract / Prática de engenharia** |

## 3. Pontos cegos evitados (análise crítica)

- **O mito do "JSON nunca mente":** se o modelo de arquitetura viver separado do código, da infraestrutura (*Terraform/Kubernetes*) e da telemetria, ele apodrece exatamente como um diagrama no wiki — só dá mais trabalho para editar. Sem reconciliação periódica contra arestas observadas em produção (dependências sombra), *Architecture as Code* vira teatro burocrático.
- **Anti-padrão do comitê de JSON:** modelar cada função interna, DTO ou *endpoint* trivial transforma a topologia num gargalo de revisão pior que a planilha antiga. Modele apenas **fronteiras de domínio, bancos/estado, fronteiras de rede, zonas de dados sensíveis e dependências externas (incluindo provedores de IA)**.
- **Erro comum com agentes de código:** despejar o grafo corporativo inteiro de 300 serviços no *prompt* gera ruído e desperdício de janela (*context rot*). O agente precisa de um **recorte de vizinhança (`1-hop` ou `2-hop`)** contendo só o serviço alterado, seus vizinhos imediatos e os controles obrigatórios das arestas tocadas.
- **Escala certa (filtro anti-hype):** para um monolito modular com um banco ou até ~5 serviços internos, um teste de arquitetura em Go (`internal/` + `go/packages` ou teste de imports) e um arquivo JSON simples de 50 linhas validado por `go test` entregam quase todo o valor sem instalar CLI ou catálogo corporativo novo.
