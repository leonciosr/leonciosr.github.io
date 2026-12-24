# Dossiê — Passo 1 (Série 7): Legibilidade para Agentes, Harness Engineering, Loop Engineering e Rendição Cognitiva

Criado em **2026-12-22** como base verificada para os quatro artigos do **Passo 1** do anexo [plano-editorial-onda-3-principal-2027.md](../../plano-editorial-onda-3-principal-2027.md):

1. `arquitetura-legivel-por-agentes` (`S+`)
2. `harness-engineering-na-pratica` (`Staff`)
3. `loop-engineering-e-sessoes-longas` (`Staff`)
4. `contra-a-rendicao-cognitiva` (`S+`)

> **Honestidade de leitura:** fontes consultadas via síntese de pesquisa ou páginas de índice estão marcadas explicitamente como **Abstract / Resumo de busca**. Nenhum número é afirmado como leitura integral quando não foi lido no original.

---

## 1. Fontes e selos

| Fonte | Data | Selo | O que sustenta e limites |
| --- | --- | --- | --- |
| **Thoughtworks Technology Radar Vol. 34 e Vol. 35** (`thoughtworks.com/radar`) | Abr. 2026 / Nov. 2026 | Resumo de busca | Evolução de *Prompt* → *Context* → **Harness Engineering**; alerta contra colocar agentes sem coleira (*putting coding agents on a leash*), inflação de instruções (*agent instruction bloat*), rendição cognitiva em habilidades assistidas (*agent skill cognitive surrender*) e *Harness engineering at scale* / *Enterprise Harness*. Limite: é radar de opinião curada por consultores, não estudo controlado. |
| **Birgitta Böckeler / martinfowler.com** — *Harness Engineering* (`martinfowler.com`) | 2026 | Resumo de busca | Distinção entre **arreio interno** (runtime nativo do agente) e **arreio externo** (o que o time constrói ao redor do repositório). Classificação de controles em **guias proativos** ("merecidos" por erros reais, não especulativos) e **sensores reativos** (computacionais/determinísticos vs. inferenciais). |
| **Michael Bolin / OpenAI** — *Unrolling the Codex agent loop* (`openai.com/index/`) | Jan. 2026 | Resumo de busca | Mecânica interna de execução do ciclo do agente, crescimento da janela de contexto e custo a cada volta de raciocínio/ferramenta. Limite: relato do próprio fornecedor sobre sua ferramenta. |
| **Anthropic Engineering** — *Effective context engineering for AI agents* (`anthropic.com/engineering`) | Fim de 2025 | Resumo de busca | Gestão do orçamento de atenção, apodrecimento de contexto (*context rot*), busca sob demanda (*just-in-time*) e compactação com perda inevitável de detalhes. Limite: documento de prática da própria fornecedora de modelos. |
| **Steven Shaw & Gideon Nave (Wharton)** — *Thinking—Fast, Slow, and Artificial: How AI is Reshaping Human Reasoning and the Rise of Cognitive Surrender* | 2026 | Abstract / Resumo de busca | Teoria dos três sistemas (Sistema 1 intuitivo, Sistema 2 deliberativo, Sistema 3 artificial). Em experimentos com **1.372 participantes** e quase **10.000 tentativas**, quando havia assistente de IA disponível, participantes aceitaram respostas erradas em aproximadamente **73% a 80%** dos casos e reportaram maior confiança mesmo errando (*confiança emprestada*). Limite: tarefas cognitivas experimentais controladas, não incidentes reais de produção de software; ainda assim, alerta fortemente sobre o mecanismo psicológico. |
| **Hao-Ping (Hank) Lee et al. (Carnegie Mellon & Microsoft Research)** — [*The Impact of Generative AI on Critical Thinking: Self-Reported Reductions in Cognitive Effort and Confidence Effects From a Survey of Knowledge Workers*](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/) (*CHI 2025*, DOI `10.1145/3706598.3713778`) | Abr. 2025 | **Abstract** (página oficial da publicação lida) | Pesquisa com **319 profissionais do conhecimento** e **936 exemplos reais**: maior confiança na IA associada a **menos** pensamento crítico, enquanto maior autoconfiança específica na tarefa associada a **mais** pensamento crítico. Qualitativamente, desloca o pensamento crítico para verificação de informação, integração de resposta e governo da tarefa (*task stewardship*). Limite: autorrelato em questionário, não medida direta de defeitos ou incidentes em produção. |
| **World Economic Forum** — [*The Future of Jobs Report 2025*](https://www.weforum.org/publications/the-future-of-jobs-report-2025/) | 2025 | Resumo de busca | Aponta o pensamento analítico como competência essencial número 1, citada por cerca de **7 em cada 10 empregadores** (~70%) globalmente. Limite: pesquisa global de empregadores sobre percepção de habilidades, não teste específico em engenharia de software. |
| **Herbert Simon** — *Designing Organizations for an Information-Rich World* | 1971 | **Não lido** (marco clássico) | Princípio de economia da atenção: abundância de informação gera escassez de atenção — base da analogia estrutural para a "economia do direcionamento" quando a execução fica abundante. |
| **Margaret-Anne Storey & Addy Osmani** — Dívida cognitiva (*cognitive debt*) e taxonomia *offloading / deferral / surrender* | 2026 | Resumo de busca | Separação entre **dívida técnica** (mora no código) e **dívida cognitiva** (mora na cabeça do time). Distinção entre *descarga cognitiva* (delegar o mecânico mantendo domínio da lógica), *adiamento* (aceitar a saída como insumo do passo seguinte sem derivação) e *rendição cognitiva* (abdicar da avaliação crítica). |
| **Infográficos de mercado (bússola, não fonte primária):** Milan Jovanović (*What a good AI coding workflow looks like*), Shivani Virdi / neosage.io (*Agent Harness: 12 Terms You Need in Production*), Ashwini G (*Enterprise AI Agent Repo Blueprint*) | 2026 | Lido (imagem enviada pelo autor) | Mapeiam o vocabulário em circulação: `/grill-spec` somente-leitura, spec curta de ~15 linhas, `AGENTS.md` enxuto (~60 linhas), `SKILL.md`, `git worktree`, permissões `allow/ask/deny`, *sandbox*, *traces*, subagentes e separação de pastas em agentes de produção. Limite: diagramas didáticos sem medição empírica; entram filtrados por *"Do tamanho do seu problema"*. |

---

## 2. Fronteiras com artigos já existentes da Série 7

Para evitar repetição entre os novos artigos e os 19 já existentes em `src/content/series/ia-na-engenharia.md`:

- `contexto-como-produto` → *o que entra ou não* no `AGENTS.md` (custo por linha).
  - Novo `arquitetura-legivel-por-agentes` → **como o repositório, os módulos, os contratos e a nomeação são organizados** para que o agente (e o humano novo) achem a resposta certa sem memória tribal.
- `da-prosa-a-maquina` e `contexto-e-codigo-executavel` → transformar uma regra em lint/hook/CI e proteger o arquivo de contexto contra injeção e segredos.
  - Novo `harness-engineering-na-pratica` → **arquitetura completa do arreio** (guias proativos merecidos + sensores computacionais/inferenciais + `git worktree` + permissões `allow/ask/deny` + *sandbox* + *traces* + protocolo de transformar erro recorrente em trava).
- `especificar-antes-de-gerar`, `testes-como-rede-de-seguranca`, `revisor-com-contexto-limpo` e `com-calma-e-atencao` → cada peça isolada (spec, teste, revisor, foco).
  - Novo `loop-engineering-e-sessoes-longas` → **o ciclo temporal completo**: esclarecimento somente-leitura antes de editar → spec curta → execução isolada → ciclo *agir/observar/corrigir* com teto de passos e custo → delegação a subagentes de contexto limpo → compactação com handoff explícito.
- `entender-o-que-voce-entrega` e `quando-nao-usar-ia` → dívida de compreensão no plantão e tarefas onde não compensa gerar.
  - Novo `contra-a-rendicao-cognitiva` → **mecanismo psicológico (Sistema 3 e confiança emprestada)** e método prático de usar a IA para **ampliar** o próprio raciocínio técnico em vez de atrofiá-lo.

---

## 3. Pontos de atenção para o texto

1. **Zero blocos de código-fonte** (decisão editorial da Onda 2).
2. **Explicar todo jargão em português na primeira ocorrência:** *harness* ("arreio"), *context rot* ("apodrecimento de contexto"), *worktree* (cópia de trabalho isolada do repositório no mesmo histórico Git), *sandbox* (ambiente isolado), *trace* (rastro passo a passo de cada execução), *maker-checker* (um agente produz e outro verifica com contexto limpo), *cognitive offloading* ("descarga cognitiva"), *cognitive surrender* ("rendição cognitiva").
3. **Sem inventar caminhos profundos de URLs:** usar apenas endereços oficiais estáveis já verificados.
4. **Cuidar da honestidade empírica:** deixar explícito que os dados de Shaw & Nave (2026) vêm de experimentos cognitivos controlados e que *Thoughtworks Radar* / *martinfowler.com* refletem prática de engenharia curada, não prova universal.
