# Dossiê: O caminho triste (série 7)

Artigo: `src/content/blog/o-caminho-triste.mdx`. Parte da seção 9 do mapa (`00-referencias.md`), com HumanEvalComm (seção 8) e EARS (seção 8). Fontes reabertas em 2026-12-11 para conferir cada número usado.

## Fontes usadas

| Fonte | O que o artigo usa | Selo | Limite |
|---|---|---|---|
| [Noble Saji Mathews e Meiyappan Nagappan](https://arxiv.org/html/2412.14137v1), Waterloo, dez. 2024 | 287 programas Python com bug (benchmark Refactory, alunos); CoverAgent e CoverUp rejeitaram na geração 470 e 400 testes que revelavam o bug; suíte final validando o bug em 171 de 287 programas (59,6%, CoverAgent) e 62 de 91 (68,1%, CoverUp, que não gerou suíte para 196); Copilot 12 de 287 (4,2%), gera sem executar | **Lido** (HTML) | Bug de aluno; exemplos do SWE-bench só ilustrativos; não determinismo dos LLMs; referência correta conferida por amostra |
| [Konstantinou, Degiovanni e Papadakis](https://arxiv.org/abs/2410.21136), 2024 | 24 repositórios Java; geração por LLM captura principalmente o comportamento atual; oráculos de LLM detectam mais falhas que os do EvoSuite | **Abstract** | Sem números no resumo; artigo completo não lido |
| [Maaz, DeVoe, Hatfield-Dodds e Carlini](https://arxiv.org/abs/2510.09907), out. 2025 | 100 pacotes; 56% válidos, 32% dignos de reportar; 21 mais bem ranqueados, 86% válidos; 5 reportados, 3 correções aceitas | **Abstract** + filiações no HTML | Workshop NeurIPS; Maaz (MATS, Anthropic), Hatfield-Dodds e Carlini (Anthropic), DeVoe (Northeastern); Hatfield-Dodds mantém o Hypothesis |
| [Foster, Harman et al. (Meta, ACH)](https://arxiv.org/abs/2501.12862), jan. 2025 | 10.795 classes Kotlin, 7 plataformas, 9.095 mutantes, 571 testes; nos test-a-thons, 140 de 191 testes revisados aceitos (73%); 63 de 175 avaliados julgados possível ou definitivamente ligados a privacidade (36%) | **Lido** (seção 4.2 e tabela 4, via ferramenta de leitura) | Relato da própria empresa, sem controle |
| [Petrović et al. (Google)](https://arxiv.org/abs/2102.11378), 2021 | Mutantes só nas linhas alteradas e escolhidos pelo contexto | **Abstract** (via mapa e parte 2) | Anterior à IA generativa |
| [HumanEvalComm](https://arxiv.org/html/2406.00215v3), Wu e Fard, 2024 | Mais de 60% das respostas geram código em vez de perguntar | **Lido** (trechos; ver dossiê do item 2) | Modelos de 2023–2024, problemas pequenos |
| [Pearce et al.](https://arxiv.org/abs/2108.09293), 2021 | Só em "Para aprofundar" (cortado do corpo na revisão: número de 2021) | **Abstract** (conferido) | Copilot de 2021; número desatualizado |
| [Perry et al.](https://arxiv.org/abs/2211.03622), 2022 | Experimento com 47 participantes analisados (33 com assistente, 14 sem, atribuição aleatória; maioria estudantes): código menos seguro e mais confiança; quem desconfiou gerou menos vulnerabilidade | **Lido** (amostra e desenho conferidos na v3 pelo revisor) | codex-davinci-002; amostra pequena |
| [Veracode, comunicado](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/), 30 jul. 2025 | 80 tarefas, mais de 100 modelos, 45% com OWASP Top 10; modelos maiores não melhores | **Lido** (comunicado) | Fornecedor medindo com a própria ferramenta; tarefas com armadilha |
| [EARS](https://alistairmavin.com/ears/), Alistair Mavin | Padrão "If <gatilho>, then the <sistema> shall <resposta>" para comportamento indesejado | **Lido** | Fonte do autor do método |
| [Stripe, reembolsos](https://docs.stripe.com/refunds), consultado em 2026-12-11 | Reembolso pode falhar depois de criado; devolução em até 30 dias; `refund.failed`; vários parciais com total limitado ao original; risco de crédito duplo com contestação em débito bancário; cancelar PaymentIntent em `requires_capture` | **Lido** (versão pt-BR) | Comportamento de um gateway; outros diferem |
| [Hypothesis, stateful](https://hypothesis.readthedocs.io/en/latest/stateful.html) | `RuleBasedStateMachine`, regras e invariantes; gera sequências inteiras | **Lido** | Doc da ferramenta |
| [fast-check, race conditions](https://fast-check.dev/docs/advanced/race-conditions/) | Agendador que controla a ordem de resolução de tarefas assíncronas | **Lido** | Simula dentro do processo; não reproduz isolamento de banco (análise própria) |
| [Stryker, modo incremental](https://stryker-mutator.io/docs/stryker-js/incremental/) | Reaproveita o relatório da rodada anterior (a CI precisa guardá-lo) e só roda onde código ou testes mudaram | **Lido** | Sem medida de ganho de tempo; precisão depende do executor de testes |
| [GitHub Actions, preços](https://docs.github.com/en/billing/reference/actions-runner-pricing), consultado em 2026-12-11 | Linux 2 núcleos: US$ 0,006/min | **Lido** | Página sem data |
| Licenças via API do GitHub (2026-12-11) | fast-check MIT; Stryker JS Apache-2.0; PIT Apache-2.0; jqwik EPL-2.0; mutmut BSD-3 | **Lido** | Hypothesis retornou NOASSERTION; o artigo não cita a licença dele |

| [OWASP API Security Top 10 2023, API1 BOLA](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization) | BOLA é o primeiro item da edição de 2023 | **Lido** | Lista de risco, não medida de frequência |

## O que ficou de fora e por quê

- **Cotroneo et al. (ISSRE 2025)** e **Kent Beck (TDD com agente)**: servem melhor aos artigos de "Menos código" e "Testes como rede de segurança".
- **EvilGenie** (agente que edita teste para passar) e **Böckeler (100% de cobertura, 13 mutantes)**: já usados na parte 2 da revisão de PR; o artigo linka em vez de repetir.
- **Kiro bugfix ("o que não pode mudar")**: bom gancho, mas pertence ao artigo de especificação.

## Lacunas

- Nenhum estudo localizado compara a taxa de erro do caminho feliz com a do caminho triste em código gerado. O artigo diz isso explicitamente; a ligação entre "não pergunta" e "erra na exceção" é análise própria.
- A lista de oito perguntas e o critério "silencioso, duplicado ou irreversível = lista inteira" são proposta do artigo, sem medida de eficácia.
- O custo de mutação (20 min por rodada, 50 PRs por dia) é exemplo hipotético, declarado no texto.
