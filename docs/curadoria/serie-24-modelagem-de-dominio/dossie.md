# Dossiê — Série 24: Modelagem de Domínio, Estados e Padrões que Sobrevivem em 2027

Criado em **2026-12-22** como base verificada para os cinco artigos do **Passo 2** do anexo [plano-editorial-onda-3-principal-2027.md](../../plano-editorial-onda-3-principal-2027.md):

1. `padroes-que-ainda-pagam-aluguel` (`S+`)
2. `fronteiras-de-dominio-sem-teatro` (`S+`)
3. `maquinas-de-estado-explicitas` (`S+`)
4. `contratos-primeiro-e-evolucao-compativel` (`Staff`)
5. `invariantes-e-fronteiras-transacionais` (`Staff`)

> **Honestidade de leitura:** fontes consultadas via síntese de pesquisa ou páginas de índice estão marcadas como **Resumo de busca / Abstract**. Marcos clássicos (1994 e 2003) entram explicitamente como **contraste histórico** frente à realidade de 2025–2027.

---

## 1. Fontes e selos

| Fonte | Data | Selo | O que sustenta e limites |
| --- | --- | --- | --- |
| **InfoQ — Architecture & Design Trends** (`infoq.com`) | 2025–2026 | Resumo de busca | Convergência entre contextos delimitados (*Bounded Contexts*), contratos descentralizados (contra modelo canônico monolítico), arquitetura ancorada em especificação (*spec-anchored architecture*) e funções de aptidão automatizadas. |
| **Martin Fowler (`martinfowler.com`)** — *Bounded Context* e DDD pragmático na era da IA | 2025–2026 (conceito original anterior) | Resumo de busca | Fronteira semântica como proteção contra colisão de termos (*Cliente*, *Conta*, *Pedido*), paralelo direto entre janela de contexto de agentes e contexto delimitado, glossários por subdomínio e rejeição de modelo canônico único. |
| **Prática de modelagem por tipos e estados (*Make Illegal States Unrepresentable*, *Parse, Don't Validate*)** | 2024–2026 | Resumo de busca | Em código assistido por IA, estruturas cheias de booleanos e campos opcionais levam agentes a multiplicar condicionais defensivas e atalhos de estado inválidos. Tipos soma (uniões discriminadas), parsing estrito na fronteira e correspondência exaustiva reduzem o espaço de busca de erro. |
| **Contraste histórico — Catálogo GoF** (*Design Patterns*, Gamma et al.) | 1994 (marco histórico) | Conhecimento clássico | Concebido numa era de linguagens orientadas a objetos verbosas sem funções de primeira classe, uniões discriminadas ou geração instantânea de código. Muitas receitas viraram indireção especulativa quando geradas sem freio por IA. |
| **Contraste histórico — *Domain-Driven Design*** (Eric Evans) | 2003 (marco histórico) | Conhecimento clássico | O que envelheceu em muitos times foi a cerimônia tática de nomenclatura; o que ganhou peso extremo na era da IA foram **fronteiras semânticas** (*Bounded Contexts*), linguagem consistente dentro do escopo e proteção de **invariantes**. |

---

## 2. Fronteiras com séries existentes

- **Série 1 (`Estilos e Evolução de Arquitetura`):** estilos macro (camadas, monolito modular, microsserviços, serverless).
- **Série 7 (`ia-na-engenharia`):** `menos-codigo-menos-padrao` ataca o excesso gerado pela IA no fluxo de desenvolvimento; `arquitetura-legivel-por-agentes` trata da organização geral do repositório. A Série 24 aprofunda a **modelagem interna de domínio, estados, contratos e invariantes**.
- **Série 9 (`mensageria-e-eventos`):** `esquemas-compatibilidade-e-schema-registry` e `versionar-eventos-e-comandos` cuidam da mecânica de eventos; `contratos-primeiro-e-evolucao-compativel` costura APIs, eventos e interfaces internas entre times e agentes.
- **Série 12 (`system-design-metodo`) e Série 17 (`bancos-de-dados`):** `consistencia-por-operacao` e `isolamento-e-anomalias` explicam níveis de isolamento do banco; `invariantes-e-fronteiras-transacionais` ensina a desenhar o **menor limite transacional** que preserva a regra de negócio sem criar trava global.

---

## 3. Pontos de atenção

1. **Zero blocos de código-fonte** (decisão editorial da Onda 2).
2. **Explicar termos na primeira ocorrência:** *Bounded Context* ("contexto delimitado"), *Canonical Data Model* ("modelo canônico único"), *sum type* / união discriminada, *exhaustive pattern matching* ("correspondência exaustiva"), *parse, don't validate* ("interpretar e tipar na entrada, em vez de validar em todo lugar"), *expand/contract* ("expandir e contrair").
3. **Sem inventar caminhos profundos de URLs:** usar apenas domínios e seções oficiais estáveis.
