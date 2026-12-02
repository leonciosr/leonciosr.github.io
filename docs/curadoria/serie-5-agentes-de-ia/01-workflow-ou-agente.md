# 01. Workflow ou agente?

Série 5, artigo 1. Nível: **S** (com camadas S+ e Staff dentro do texto).

## Pergunta

Meu problema precisa de um agente?

## Tese (visão staff)

**Autonomia é custo.** Comece pelo degrau mais simples e só suba com evidência medida de que o atual falha. Subir é fácil e incremental; descer depois que o sistema depende da autonomia é difícil.

## A escada de decisão

Estrutura baseada em Anthropic, [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) (**lido por inteiro**).

1. **Uma chamada ao LLM** com recuperação e exemplos no contexto. Para muitas aplicações, basta.
2. **Workflow:** caminho definido em código.
   - *Prompt chaining:* passos fixos, cada um processa a saída do anterior, com verificações entre eles. Troca latência por acurácia.
   - *Routing:* classifica e manda para o tratamento certo (inclui mandar o simples a um modelo menor).
   - *Parallelization:* subtarefas independentes (sectioning) ou a mesma tarefa várias vezes (voting).
3. **Orchestrator-workers e Evaluator-optimizer:** o LLM decompõe a tarefa, ou um gera e outro critica em ciclo. Já tem flexibilidade, ainda com moldura de código.
4. **Agente:** o LLM decide o caminho e o uso das ferramentas, com feedback do ambiente a cada passo e condição de parada.

**Critério para subir de degrau (análise própria):** o degrau atual falha numa métrica que você definiu **e** o caminho não é previsível. Sem as duas coisas, não suba.

## O que muda por nível

- **S:** distinguir workflow de agente; conhecer os cinco padrões e quando cada um cabe.
- **S+:**
  - *Erros compostos* (a fonte os cita como risco): se cada passo acerta com probabilidade p, n passos acertam com p^n. Com p = 95% e 10 passos, ≈ 60%; com 99%, ≈ 90%. É aritmética, não dado da fonte (**análise própria**).
  - Custo e latência crescem com os passos; condições de parada são obrigatórias.
  - Desenho de ferramentas pesa mais que o prompt: no caso que a Anthropic relata, exigir caminhos absolutos eliminou uma classe de erros.
  - Definir como medir (evals) antes de escolher a arquitetura.
- **Staff (análise própria, não da fonte):**
  - Quem responde por um comportamento não determinístico? Qual o orçamento de custo por tarefa?
  - Nível de autonomia proporcional ao risco da ação: ler, escrever, agir de forma irreversível.
  - Frameworks vs API direta: a fonte alerta que camadas de abstração escondem prompts e dificultam a depuração.
  - Reversibilidade: workflow → agente é incremental; o contrário custa mais.

## Trade-offs (qualitativo)

| | Uma chamada | Workflow | Agente |
|---|---|---|---|
| Previsibilidade | alta | alta | baixa |
| Custo e latência | menores | médios, previsíveis | maiores, variáveis |
| Flexibilidade | baixa | média | alta |
| Depuração | simples | simples | difícil |
| Avaliação | fácil | por etapa | por trajetória |

## Como falha em produção

- Loop sem condição de parada.
- Ferramenta ambígua: o modelo erra o uso.
- Erro composto em tarefas longas.
- Custo imprevisível por tarefa.
- Framework que esconde o que foi enviado ao modelo.
- Autonomia maior do que a confiança no modelo justifica.

## Análise crítica da fonte

- É texto de um fornecedor de modelos, de dezembro de 2024 e atualizado depois; a própria página avisa que o cenário de ferramentas mudou.
- **Não traz números** de custo, latência ou taxa de erro. Toda a argumentação é qualitativa.
- A fronteira workflow/agente é útil, mas borrada: um evaluator-optimizer em ciclo já parece agêntico.
- Não trata de avaliação, observabilidade, segurança nem estado. Isso vira a série 6.
- O argumento "comece simples" é o mais forte e o mais fácil de verificar na prática.

## Referências

| Fonte | Selo |
|---|---|
| Anthropic, Building Effective Agents | **Lido** |
| [ReAct (arXiv 2210.03629)](https://arxiv.org/abs/2210.03629) | **Abstract** |
| [Série 5: mapa de referências](00-referencias.md) | |
| Cookbook de workflows e Claude Agent SDK, citados no artigo | **Não lido** |

## Ilustração ou interação

Simulador "escada de decisão": controles para confiabilidade por passo, número de passos e custo por chamada; mostra a probabilidade de sucesso, o custo e a latência esperados de uma chamada única, de um workflow e de um agente. Ensina o erro composto de forma que o texto sozinho não consegue. Mais um diagrama dos cinco padrões.

## Esqueleto do artigo

1. Problema: o time que construiu um agente para uma tarefa que um workflow resolveria.
2. A escada, com diagrama.
3. Os cinco padrões de workflow, cada um com quando usar.
4. Quando um agente compensa.
5. Como falha (inclui a conta de p^n e o simulador).
6. **Como decidir:** o critério, o orçamento de autonomia e perguntas para levar ao time.
7. Para aprofundar.

## Perguntas em aberto

- Exemplos de código: em TypeScript, neutros de fornecedor?
- O simulador entra no artigo 1 ou fica para um artigo posterior?
- Ler o ReAct completo antes de escrever? Recomendo que sim.
