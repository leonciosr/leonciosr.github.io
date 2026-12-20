# Dossiê: Confiabilidade composta (série 16, item 3)

Artigo: `src/content/blog/confiabilidade-composta.mdx`. Nível S+.
Pesquisa e conferência no original em 19/12/2026.

## Tese

Cada etapa probabilística no caminho é uma dependência em série do acerto, e acerto em série se multiplica como disponibilidade em série (o fio da série: acerto tratado como disponibilidade). O 95% elevado a 5 é um ponto de referência, não uma previsão: erros correlacionados melhoram a conta, erros que se propagam pioram, e só a medição de ponta a ponta diz qual dos dois domina. O desenho ganha confiabilidade com menos etapas probabilísticas no caminho crítico (o que tem regra vira código) e com verificação barata entre as que ficam. A retentativa só vale quando alguém diz que errou, e o teto quem põe é o verificador, não o número de tentativas. Estado durável e humano por risco fecham o desenho.

## Fontes

| Fonte | Selo | O que sustenta no texto |
|---|---|---|
| [Nubank, Building AI agents for 131 million customers](https://building.nu.com/building-ai-agents-for-127-million-customers/), Aman Gupta e Daniel Braithwaite, 23/03/2026 | Lido (reconferido hoje) | "If it's deterministic, don't make the LLM do the work"; cadeia de três ferramentas (status, endereço, reemissão) em que o modelo "would frequently hallucinate the sequence or fail mid-chain"; ferramenta composta determinística; o modelo só decide "Fix Card Delivery". **O texto não dá números** de antes e depois, nem fala de retentativa, limite de etapas ou escalonamento. Juiz LLM audita 100% das conversas com critérios binários. |
| [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), Erik S. e Barry Zhang, 19/12/2024 | Lido | "potential for compounding errors"; encadeamento troca latência por acerto "by making each LLM call an easier task"; verificações programáticas ("gate") em etapas intermediárias; condições de parada como número máximo de iterações; pausar para humano em pontos de controle. |
| [Anthropic, How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), Hadfield e outros, 13/06/2025 | Lido | Seção "Agents are stateful and errors compound"; "minor system failures can be catastrophic for agents"; retomar "from where the agent was when the errors occurred" porque reiniciar é caro e frustrante; avisar o agente quando a ferramenta falha; "deterministic safeguards like retry logic and regular checkpoints"; rainbow deployments. Números autorreportados. |
| [Toby Ord, Is there a Half-Life for the Success Rates of AI Agents?](https://www.tobyord.com/writing/half-life), 07/05/2025, atualizado 04/02/2026 | Lido | Modelo de taxa de falha constante por minuto (falhas independentes por subtarefa) ajusta os dados do METR tão bem quanto o modelo do METR; horizonte de 80% ≈ 1/3 do de 50%; indício de que agentes recuperam mal erros anteriores. **Atualização de 04/02/2026:** com a análise de Gus Hamilton, o próprio Ord diz que os agentes provavelmente não seguem taxa constante; a taxa de falha parece cair ao longo da tarefa. Serve exatamente para "a conta erra nos dois sentidos". |
| METR, Measuring AI Ability to Complete Long Tasks (Kwa et al., 2025) | Não lido | Só via Ord. Não citado diretamente. |
| [Yao, Shinn, Razavi e Narasimhan, τ-bench](https://arxiv.org/abs/2406.12045), 17/06/2024 | Abstract (resumo e tabela 2) | Métrica pass^k (chance de k tentativas independentes da mesma tarefa darem certo); gpt-4o com pass^1 de 61,2% no varejo (tabela 2) e pass^8 abaixo de 25%. |
| [Sierra, τ-bench (post)](https://sierra.ai/blog/benchmarking-ai-agents), 20/06/2024 | Lido | gpt-4o "drops to ~25% on pass^8 in τ-retail". Conta própria: se as tentativas fossem independentes, 0,612⁸ ≈ 2%; os ~25% mostram que sucesso e fracasso se concentram por tarefa, logo repetir a mesma entrada recupera menos do que a independência promete. Marco de 2024, modelo antigo: vale como método, não como número atual. |
| [Airbnb, Accelerating Large-Scale Test Migration with LLMs](https://airbnb.tech/?p=366), Charles Covey-Brandt, 01/04/2025 | Lido | Fluxo modelado como máquina de estados, cada arquivo só avança depois de passar na validação; laço que roda cada etapa até um número configurável de tentativas; força bruta (repetir) rendeu mais que ajustar prompt; 75% em quatro horas; 97% depois de quatro dias de "sample, tune, sweep"; cauda com 50 a 100 tentativas. |
| [InfoQ, How Airbnb Used LLMs to Accelerate Test Migration](https://www.infoq.com/news/2025/03/airbnb-llm-test-migration/), Sergio De Simone, 28/03/2025 | Lido | Etapas (Enzyme para RTL, Jest, lint, TypeScript); erros encontrados voltam ao modelo; limite de repetições; quase 3,5 mil arquivos; menos de 100 arquivos à mão; 1,5 ano estimado contra seis semanas. |
| [OpenAI, A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), 2025 | Lido (texto extraído do PDF, seções de execução e intervenção humana) | Dois gatilhos de intervenção humana: exceder limites de falha (limites de retentativas ou ações) e ações de alto risco (sensíveis, irreversíveis: cancelar pedido, reembolso grande, pagamento). Laço do agente até condição de saída ou número máximo de turnos. |
| [Thoughtworks Radar, Risk-tiered human oversight](https://www.thoughtworks.com/radar/techniques/risk-tiered-human-oversight), vol. 35, 04/11/2026 | Lido | Trial. Profundidade da revisão proporcional ao que a mudança pode quebrar; o mais arriscado fica com humanos; o de baixo risco é automático. Texto sobre mudanças de código; o princípio é o que se usa aqui. |
| [Thoughtworks Radar, Human-in-the-loop theater](https://www.thoughtworks.com/radar/techniques/human-in-the-loop-theater), vol. 35, 04/11/2026 | Lido | Caution. Aprovação vazia; "accountability sink". |
| [Anthropic, A postmortem of three recent issues](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues), 17/09/2025 | Lido (frase reconferida) | "Claude often recovers well from isolated mistakes": a autocorreção também esconde erro da avaliação. |
| [Anthropic, Pricing](https://platform.claude.com/docs/en/about-claude/pricing), consultado 19/12/2026 | Lido | Haiku 5.5 US$ 0,10/0,50; Sonnet 5.5 US$ 2/10 por milhão; recomendação de comparar "cost per completed task". |
| [AWS Step Functions, Pricing](https://aws.amazon.com/step-functions/pricing/), consultado 19/12/2026 | Lido | Standard: US$ 0,000025 por transição (US$ 0,025 por mil), 4 mil grátis por mês; cada retentativa conta como transição. |

## Contas (conferidas duas vezes)

- 0,95⁵ = 0,7738; 0,95¹⁰ = 0,5987; 0,95³ = 0,8574; 0,99⁵ = 0,9510.
- Por etapa para 90% de ponta a ponta: 0,9^(1/5) = 0,9792 (cinco etapas); 0,9^(1/10) = 0,9895 (dez).
- Erros concentrados (hipotético): 10% de casos difíceis com 60% por etapa, 90% fáceis com 98,89% (média 95%): 0,9 × 0,98889⁵ + 0,1 × 0,6⁵ = 0,8511 + 0,0078 = 0,859.
- Propagação (hipotético): 95% na primeira e 92% nas seguintes com a saída real da anterior: 0,95 × 0,92⁴ = 0,681.
- Verificação que pega 80% dos erros e nova tentativa que acerta metade (premissa, não dado): numa etapa verificada, 0,95 + 0,05 × 0,8 × 0,5 = 0,97 certo, 0,02 para pessoa, 0,01 errado sem aviso. A etapa de entender a intenção **não tem verificador** (95% certo, 5% sem aviso), coerente com o texto.
- Cinco etapas, verificação nas quatro conferíveis: certo 0,95 × 0,97⁴ = 0,8410; sem escalonamento 0,98⁴ = 0,9224; para pessoa 7,8%; errado sem aviso 8,1%; acerto do entregue 0,8410 / 0,9224 = 91,2%.
- Mesma verificação com nova tentativa independente (acerta 95%): etapa verificada 0,988; 0,95 × 0,988⁴ = 0,905.
- Teto da verificação: 0,01 por etapa verificada; com tentativas infinitas, 0,95 × 0,99⁴ = 0,913.
- Duas etapas em código, três no modelo, verificação na extração e na resposta: certo 0,95 × 0,97² = 0,8939; sem escalonamento 0,98² = 0,9604; para pessoa 4,0%; errado sem aviso 6,7% (uns 72% dele vindo da etapa da intenção: 0,05 × 0,9604 = 0,048); entregue 93,1%. Barras do diagrama: 95, 92,15, 92,15, 92,15, 89,4.
- Erros concentrados: erros do fluxo 0,1 × (1 − 0,6⁵) + 0,9 × (1 − 0,989⁵) = 9,2% + 4,8%; os difíceis respondem por uns dois terços; o fluxo acerta 7,8% dos difíceis.
- Custo (hipotético, 20 mil pedidos por mês, 3.000 tokens de entrada e 300 de saída por chamada, **mesmo acerto por etapa nos dois modelos, hipótese declarada no texto**): Sonnet 5.5 US$ 0,009 por chamada; Haiku 5.5 US$ 0,00045. Sem verificação: 100 mil chamadas, US$ 900 e US$ 45, uns 4.500 errados sem aviso. Cinco etapas com verificação em quatro: ~103 mil chamadas (retentativa em 4% de 80 mil), US$ 930 e US$ 46; 1.550 para pessoa; 1.630 errados sem aviso. Três etapas com verificação em duas: ~61,6 mil, US$ 550 e US$ 28; 790 para pessoa; 1.330 sem aviso. Fila a 5 minutos por caso (suposição): 130 e 65 horas. Ponto de equilíbrio: 930 ÷ 130 ≈ US$ 7 por hora (Sonnet); 46 ÷ 130 ≈ US$ 0,35 (Haiku). Step Functions (US East): ~10 transições por pedido, 200 mil por mês ≈ US$ 5.

## Análise crítica

1. **A conta de 77% é uma hipótese de independência, não uma lei.** O próprio Ord, que popularizou a leitura de "meia-vida", revisou em 2026: a taxa de falha cai ao longo da tarefa. O artigo usa a conta como régua e insiste em medir de ponta a ponta.
2. **A independência erra nos dois sentidos.** Erros concentrados nos casos difíceis e autocorreção melhoram a conta; avaliação de etapa com entrada de gabarito (e não com a saída real da etapa anterior) piora. Isso é argumento meu, com números hipotéticos marcados; as fontes sustentam cada mecanismo, não os números.
3. **Nubank não dá números.** O caso é de método (três decisões do modelo viram uma), e é contado em uma frase nos itens 1 e 2 da série; aqui ele aparece pelo ângulo da composição, sem recontar.
4. **Airbnb é o caso ideal de verificador**: teste, lint e compilador são verificadores determinísticos de alta cobertura. A maior parte das etapas de produto não tem verificador tão bom, e o artigo diz isso.
5. **τ-bench é de 2024 com modelo antigo**: entra só como prova de que tentativas na mesma tarefa são correlacionadas, não como medida de qualidade atual.

## Perguntas ao autor

1. O exemplo hipotético do reembolso de e-commerce (cinco etapas) serve, ou prefere reaproveitar as pousadas do item 2 para dar continuidade? Recomendo o reembolso: tem regra clara para virar código e ação irreversível para o humano.
2. Simulador proposto (montar a cadeia, acerto por etapa, correlação, verificador e tentativas): vale entrar na fila de interações da série? Recomendo sim, é o artigo da série em que mexer no número ensina mais.
3. O artigo diz que o verificador com modelo do mesmo fornecedor tende a errar junto com o gerador como leitura, sem fonte. Mantém como leitura marcada ou corta?
4. Estado durável ficou em alto nível (duas seções curtas). Se quiser o 13º artigo "Estado durável e execução de longa duração", este texto já aponta para ele sem prometer.

## Rodada 1 de revisão (2026-12-19), aplicada

Nota do revisor: 9 bruto (Fidelidade 1). Mudanças:

1. "Quase todos os erros nos 10% difíceis" virou "uns dois terços" (a conta dá 66%).
2. A etapa de entender a intenção ficou **sem verificador** em todo o artigo (texto, tabela de rendimento, diagrama, tabela de custo). Novos números: cinco etapas com verificação 84 / 8 / 8 / 91%; código mais verificação 89% certo, 4% para pessoa, 7% sem aviso. Acrescentei a pergunta de confirmação ao cliente como o verificador possível da intenção.
3. Saiu "o modelo custa menos que uma tarde de trabalho"; entrou o ponto de equilíbrio por custo-hora (US$ 7 no Sonnet, US$ 0,35 no Haiku), declarado como conta do leitor. Declarada a hipótese de mesmo acerto nos dois modelos e a recomendação de comparar custo por tarefa concluída.
4. Exemplo do recomeço corrigido: falha ao enviar a resposta depois de a decisão (em código) ter acionado o estorno; o estorno agora aparece como saída da etapa de decisão.
5. Os 50% de recuperação são declarados como hipótese; pass^k mede consistência, não recuperação.
6. Airbnb: sem "pegam quase todo erro" nem "surpresa"; entra o que a fonte diz (força bruta, escolher os arquivos certos para o contexto, até 10 iterações na maior parte, 50 a 100 na cauda; preservação da intenção é afirmação da empresa).
7. Nubank: recontagem cortada, com link para `/blog/da-curva-ao-chao/`; fica a leitura pela composição.
8. Frequências sem fonte tiradas ("o caso que mais engana", "em duas semanas aprova sem ler").
9. Glosas: traço (*trace*), relato pós-incidente (*postmortem*, bugs de infraestrutura e não do modelo), rendimento, disjuntor (*circuit breaker*).
10. Baixas: título "por que cinco etapas de 95% não entregam 95%"; "mesma lógica de orçamento" do Google; LinkedIn como exemplo vizinho (conserta, não confere); região US East no Step Functions; Para aprofundar com os textos de 2026 e 2025 primeiro; "anel de teste (Trial)"; "quem propôs essa leitura"; percentuais da tabela com "uns"; nomes das etapas mantidos nas caixas de código do diagrama, com "código" embaixo.
