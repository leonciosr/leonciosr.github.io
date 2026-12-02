# Série 5: mapa de referências

Origem: o post de Maryam Miradi no LinkedIn ("15 padrões de design de agentes de IA") atribui um link a cada padrão. Os links são encurtados do LinkedIn e levam a páginas externas. Abaixo, o destino de cada um e quanto ele serve como referência.

Selo de leitura: **Abstract** = só o resumo foi lido; resultados são os reportados pelos autores.

| Padrão no post | Destino | O que é | Serve como referência? |
|---|---|---|---|
| ReAct | [arXiv 2210.03629](https://arxiv.org/abs/2210.03629), Yao et al., 2022 | Artigo original. Intercala raciocínio e ação; testado em QA, verificação de fatos e ambientes de decisão. **Abstract** | Sim, fonte primária. |
| Plan-and-Execute | [arXiv 2503.09572](https://arxiv.org/abs/2503.09572), Erdogan et al., 2025 (Plan-and-Act) | Separa Planner e Executor; 57,58% no WebArena-Lite e 81,36% no WebVoyager, segundo os autores. **Abstract** | Em parte: boa evidência, só em navegação web; não define o padrão em geral. |
| Reflection / Self-Healing | [arXiv 2303.11366](https://arxiv.org/abs/2303.11366), Shinn et al., 2023 (Reflexion) | Feedback verbal em memória episódica, sem atualizar pesos; 91% pass@1 no HumanEval, segundo os autores. **Abstract** | Sim, primária. O post usa o mesmo link para dois padrões. |
| Tool Use | [arXiv 2305.15334](https://arxiv.org/abs/2305.15334), Patil et al., 2023 (Gorilla) | Modelo ajustado para escrever chamadas de API, com recuperação de documentação. **Abstract** | Fraca: trata de fine-tuning, não do padrão de uso de ferramentas. |
| Orchestrator-Subagent / MapReduce | [arXiv 2402.01680](https://arxiv.org/abs/2402.01680), Guo et al., 2024 | Survey de sistemas multiagente com LLMs. **Abstract** | Como mapa do campo; não define os dois padrões. |
| Supervisor | [arXiv 2308.08155](https://arxiv.org/abs/2308.08155), Wu et al., 2023 (AutoGen) | Framework de conversa entre agentes. **Abstract** | Referência de implementação, não do padrão. |
| Hierarchical Agents | [arXiv 2506.12508](https://arxiv.org/abs/2506.12508), Zhang et al., 2025 (AgentOrchestra) | Protocolo TEA e planner central com subagentes; 89,04% no GAIA, segundo os autores. **Abstract** | Uma proposta recente de um grupo; tratar como exemplo, não como consenso. |
| Sequential Pipeline | Documentação do LangGraph (a URL antiga só avisa que a doc mudou para docs.langchain.com) | Documentação de framework. **Não lido** | Não é fonte original; equivale ao "prompt chaining" da Anthropic. |
| Parallel Fan-out / Fan-in | [arXiv 2312.04511](https://arxiv.org/abs/2312.04511), Kim et al., 2023 (LLMCompiler) | Chamadas de função em paralelo; até 3,7x menos latência e 6,7x menos custo vs ReAct, segundo os autores. **Abstract** | Sim, específica e com números. |
| Debate | [arXiv 2305.14325](https://arxiv.org/abs/2305.14325), Du et al., 2023 | Várias instâncias debatem até convergir; melhora raciocínio e factualidade, segundo os autores. **Abstract** | Sim, primária. Custo (várias chamadas por rodada) não aparece no resumo. |
| Evaluator-Optimizer | [arXiv 2303.17651](https://arxiv.org/abs/2303.17651), Madaan et al., 2023 (Self-Refine) | Gera, critica e refina com o mesmo modelo; ganho médio de cerca de 20% absolutos em 7 tarefas, segundo os autores. **Abstract** | Sim, primária do ciclo gerar-criticar. |
| Critic-Actor | [arXiv 2305.11738](https://arxiv.org/abs/2305.11738), Gou et al., 2023 (CRITIC) | Autocorreção com ferramentas externas; o resumo destaca a importância do feedback externo. **Abstract** | Sim, e traz um ponto-chave: crítica sem feedback externo é frágil. |
| HITL | [arXiv 2502.01390](https://arxiv.org/abs/2502.01390), He et al., CHI 2025 | Estudo com 248 pessoas sobre plan-then-execute; confiança e desempenho dependem da qualidade do plano e do envolvimento; usuários podem desconfiar de planos plausíveis. **Abstract** | Ótimo para a visão staff (política de aprovação), mas não define o padrão. |

## Análise crítica

- **Ficou de fora o que é prático.** A taxonomia usada na indústria hoje, workflow vs agente, vem de engenharia (Anthropic, "Building Effective Agents", lido por inteiro), e não está nas referências do post. O dossiê do artigo 1 parte dela.
- **Os links são acadêmicos e de 2022 a 2023.** Servem como origem das ideias, não como guia de produção. Os números são de benchmarks (HotpotQA, HumanEval, WebArena, GAIA) e não se transferem direto para um sistema real.
- **A curadoria tem duplicações.** Dois pares compartilham link (Reflection e Self-Healing; Orchestrator e MapReduce), e três referências são de framework ou survey, não do padrão. Isso reforça fundir padrões sobrepostos na série.
- **Lacunas, que a série 6 cobre:** avaliação, observabilidade, segurança (prompt injection, autorização fora do agente), estado durável, custo.
- **Limite desta curadoria:** li os resumos, não os artigos completos. Antes de cada artigo, ler o paper inteiro dos padrões em que formos afirmar algo sobre resultados.
