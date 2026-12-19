# Dossiê: Autoscaling na vida real: por que escalar por CPU chega atrasado (Série 20, artigo 5, Staff)

Pesquisa em 19/12/2026. Artigo: `src/content/blog/autoscaling-na-vida-real.mdx`.

**Pergunta central:** quanto tempo passa entre o pico bater na porta e a réplica nova servir tráfego rápido, por que CPU é sinal tardio (e às vezes errado) para decidir escala, que sinal usar no lugar, e quando o próprio autoscaler derruba o banco (na subida e na descida).

**Tese:** autoscaling reativo é um sistema de controle com atraso de minutos, e o que ele protege é a **média da tarde**, não a **rampa do pico**. A rampa é paga por folga já ligada (mínimo de réplicas, agenda, previsão) e o autoscaler só cobre o que cresce mais devagar que o tempo de reação dele. O sinal certo é o de **demanda** (taxa oferecida por réplica, contra a capacidade útil medida no teste de carga), não o de sofrimento (CPU, requisições em voo), e o teto de réplicas sai da conta do recurso compartilhado, não do orçamento de nuvem.

**Fronteiras:** `concorrencia-sem-teto-e-backpressure` já explicou o descarte que cega o autoscaler por CPU e a conta réplicas × concorrência; aqui só se linka e se avança (escalar pelo oferecido, não pelo aceito). `pools-keep-alive-e-esgotamento-silencioso` e `escalar-o-relacional` têm a multiplicação réplicas × pool; aqui entra a dinâmica da partida (tempestade de conexões, caches frios) e da descida. `teste-de-carga-que-preve-alguma-coisa` produz a capacidade útil por instância que vira alvo do autoscaler e prometeu este artigo. `falhas-retry-dlq-e-backpressure` já trata de escalar consumidores contra o gargalo errado (KEDA, Lambda com SQS); aqui só link. Estabilidade estática por zona fica com a Série 19 (só a regra de 50% citada, com link à Builders' Library).

## Fontes

| Fonte | O que usamos | Selo |
|---|---|---|
| [Horizontal Pod Autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/), documentação do Kubernetes (viva, dez/2026) | Laço a cada 15 s (`--horizontal-pod-autoscaler-sync-period`); fórmula `ceil(réplicas × atual/alvo)`; tolerância 10% padrão, configurável por HPA desde a 1.33 e estável na 1.37; utilização calculada sobre o *request*; pods não prontos contam como 0% na subida por CPU; `initial-readiness-delay` 30 s e `cpu-initialization-period` 5 min; métrica ausente: 0% na subida, 100% na descida; padrões de `behavior`: subida sem estabilização, máximo entre +100% e +4 pods a cada 15 s; descida com janela de 300 s e até 100% a cada 15 s; `periodSeconds` até 1.800; `selectPolicy` Max/Min/Disabled; várias métricas, vence a maior. | **Lido** |
| [metrics-server](https://github.com/kubernetes-sigs/metrics-server), README | Coleta a cada 15 s; feito só para autoscaling. | **Lido** |
| [Cluster Autoscaler FAQ](https://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md) | `--scan-interval` 10 s; SLO até a decisão: até 30 s (média ~5 s) em clusters com menos de 100 nós, até 60 s (média ~15 s) entre 100 e 1.000; tempo de subir o nó não incluído; *overprovisioning* com pods "pause" de prioridade −10; nó ocioso removido após 10 min. | **Lido** |
| [KEDA ScaledObject spec](https://keda.sh/docs/latest/reference/scaledobject-spec/) (v2.21) e [scaler AWS SQS](https://keda.sh/docs/latest/scalers/aws-sqs/) | `pollingInterval` 30 s; `cooldownPeriod` 300 s só para ir a zero; de 1 a N quem escala é o HPA que o KEDA cria; `behavior` repassado ao HPA; `fallback` não vale para CPU/memória. SQS: `queueLength` 5 por pod; `scaleOnInFlight` padrão `true`. | **Lido** |
| [KEDA HTTP add-on](https://github.com/kedacore/http-add-on) | Projeto em beta. | **Lido** (só o status) |
| [Knative KPA](https://knative.dev/docs/serving/autoscaling/kpa-specific/) | Janela estável 60 s; janela de pânico 10% dela (6 s); pânico quando o tráfego é o dobro (200%); métricas concorrência ou RPS. | **Lido** |
| [Cloud Run instance autoscaling](https://docs.cloud.google.com/run/docs/about-instance-autoscaling) | Alvo padrão 60% de CPU e de concorrência; CPU média em 1 min; concorrência = maior entre médias de 1 e 10 min; banda de 10%; instância ociosa até 15 min; requisição espera até 3,5× o tempo médio de partida (ou 10 s) e cai com 429; sem escala por memória. | **Lido** |
| [Lambda scaling behavior](https://docs.aws.amazon.com/lambda/latest/dg/scaling-behavior.html) e [anúncio de dez/2023](https://aws.amazon.com/about-aws/whats-new/2023/12/aws-lambda-functions-scale-up) | 1.000 ambientes a cada 10 s por função (antes: 3.000 no primeiro minuto e 500/min, por conta); excesso falha com 429. | **Lido** (doc) / **Abstract** (anúncio, via busca) |
| [Lambda provisioned concurrency](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html) | Ambientes pré-inicializados; concorrência = req/s × duração; folga sugerida de 10%; autoscaling por utilização (exemplo 70%, faixa 10 a 90%), alarme de descida a 63%; rajada precisa durar 3 min e 3 pontos de dados; sugere estatística Máximo para rajadas; excesso vai para on-demand. | **Lido** |
| [Lambda pricing](https://aws.amazon.com/lambda/pricing/) (dez/2026, us-east-1) | Concorrência provisionada US$ 0,0000041667/GB-s; duração com provisionada US$ 0,0000097222/GB-s (a página extraída não separou x86 de Arm). | **Lido** |
| [ECS predictive scaling](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/predictive-auto-scaling.html) | Mínimo 24 h de histórico, ideal 2 semanas; analisa até 14 dias; previsão horária para 48 h, atualizada a cada 6 h; começa em modo só previsão; escala no início de cada hora, `SchedulingBufferTime` antecipa; não reduz sozinho; vence o maior entre políticas. | **Lido** |
| [EC2 Auto Scaling, métricas de alta resolução](https://docs.aws.amazon.com/autoscaling/ec2/userguide/policy-creating-high-resolution-metrics.html) e [anúncio de 22/11/2024](https://aws.amazon.com/about-aws/whats-new/2024/11/amazon-ec2-auto-scaling-highly-responsive-scaling-policies) | Target tracking com período mínimo de 10 s. | **Abstract** (resumo de busca) |
| [ALB target group attributes](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html) | Deregistration delay padrão 300 s; alvo que fecha a conexão antes disso gera erro 5xx ao cliente; slow start com aumento linear, incompatível com *least outstanding requests* e *weighted random*. | **Lido** |
| [Pod termination](https://kubernetes.io/docs/concepts/workloads/pods/pod-termination/) | `preStop` antes do TERM; graça padrão 30 s; ao mesmo tempo o plano de controle tira o pod dos EndpointSlices (marcado *terminating*, `ready=false`); dreno pela condição `serving`. | **Lido** |
| [Go 1.25 release notes](https://go.dev/doc/go1.25) (ago/2025) | `GOMAXPROCS` passa a respeitar o limite de CPU do cgroup (não o *request*) e se atualiza periodicamente. | **Lido** |
| [CPU-Limits kill Performance](https://arxiv.org/html/2510.10747v1), Shetty et al. (UIUC e IBM Research), arXiv, 12/10/2025 | Limite em 1 de 19 pods: cauda 5× pior sem mudar o uso de CPU; filas por estrangulamento; evitar exige *request* 25 a 45% acima do uso; com limite, subir o alvo de 60% para 70% quadruplicou o tempo para voltar ao SLO; limite > alvo > request pode travar autoscaler. Pré-publicação, não revisada por pares. | **Lido** (HTML) |
| [Avoiding CPU throttling in a containerized environment](https://www.uber.com/blog/avoiding-cpu-throttling-in-a-containerized-environment/), Uber, 22/03/2022 | Marco: cota CFS com período de 100 ms; requisições de poucos ms passam de 100 ms; troca por cpusets; p99 ~50% menor num banco; ~11% de núcleos economizados. | **Lido** (fora da janela; marco) |
| [Revisiting compute scaling](https://engineeringblog.yelp.com/2024/12/revisiting-compute-scaling.html), Yelp, dez/2024 | Clusterman (setpoint, ASG, laço de no mínimo 1 min) trocado por Karpenter; Cluster Autoscaler descartado (nós idênticos por grupo); Karpenter reage em "alguns segundos"; sem reserva de folga nativa, usaram pods fictícios de baixa prioridade; migração gradual reduzindo ASGs, PDBs, painel comparando; +25% de eficiência de gasto; fallback on-demand na semana da Black Friday. | **Lido** |
| [Salesforce migra 1.000+ clusters EKS para Karpenter](https://www.infoq.com/news/2026/01/salesforce-eks-karpenter), InfoQ, 20/01/2026 | Latência de escala de minutos para segundos; −80% de esforço operacional; ~5% de economia no FY2026; PDBs mal configurados travaram trocas de nó; consolidação afetou aplicações de réplica única; migração em fases de meados de 2025 ao início de 2026. | **Abstract** (cobertura da InfoQ; post original da AWS não extraído) |
| Netflix: [Enhancing Netflix Reliability with Service-Level Prioritized Load Shedding](https://netflixtechblog.com/enhancing-netflix-reliability-with-service-level-prioritized-load-shedding-e735e6ce8f7d) (jun/2024) e [cobertura InfoQ da QCon SF 2025](https://www.infoq.com/news/2025/11/netflix-prioritized-loadshedding) (20/11/2025) | Descarte por prioridade dentro de cada serviço; começa a descartar só depois do alvo de CPU do autoscaling, para não cegá-lo; autoscaling lento demais para pico súbito e superdimensionar para o pico teórico caro demais; "Success Buffer" e "Failure Buffer"; exemplo: não críticos a partir de 60% de CPU, críticos a partir de 80%; validação com plataforma de caos (CHAP) antes de grandes estreias. | **Abstract** (post do TechBlog bloqueado com 403; InfoQ lida parcialmente) |
| [Feature flags recurring outages](https://posthog.com/handbook/company/post-mortems/2025-10-21-feature-flags-recurring-outages.md), PostHog, out/2025 | Quatro incidentes em 10 dias; retentativas do Envoy multiplicaram requisições; em 28/10 pods novos não conseguiram abrir o pool do Postgres no timeout de partida de 20 s sob CPU acima de 90% e entraram em ciclo de reinício; ~34% de erro nos EUA por 123 min; frota levada a zero e religada aos poucos; correção: menos pods com mais CPU, limites de retentativa, alerta de CPU a 80% por 5 min, timeouts maiores; *readiness* que valida dependências e teste de carga como pendências. | **Lido** |
| [Slack's Outage on January 4th 2021](https://slack.engineering/slacks-outage-on-january-4th-2021/), Laura Nolan, Slack, 01/02/2021 | Marco: escala por CPU e por utilização de threads; perda de pacotes fez a CPU cair (descida), a espera subiu a utilização de threads (subida); tentaram adicionar 1.200 servidores entre 7h01 e 7h15; o serviço de provisionamento bateu limite de arquivos abertos e cota da AWS; desligaram a descida. | **Lido** (fora da janela; marco) |
| Yanacek, [Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) | Descarte que mantém a CPU baixa impede o autoscaler reativo. | **Lido** (série 20) |
| Furr e Weiss, [Static stability using Availability Zones](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) | Em 3 zonas, 50% de capacidade extra já ligada para perder uma zona sem depender do plano de controle. | **Lido** (série 19) |
| Fargate ARM us-east-1 | US$ 0,03238/vCPU-h e US$ 0,00356/GB-h; task 1 vCPU + 2 GB ≈ US$ 0,0395/h ≈ US$ 28,84/mês. | **Lido** (`00-referencias.md`) |

## As 6 perguntas por caso

**Yelp (Karpenter, dez/2024)**
1. Limite: o modelo de *setpoint* do Clusterman obrigava a escolher entre estabilidade cara e eficiência instável (apagava nós e pods que voltavam a ser necessários); laço de no mínimo 1 min; dependência de ASG impedia atender pods que pediam tipos específicos.
2. Descartado: Cluster Autoscaler, porque exige nós idênticos em cada grupo.
3. Preço: nós não migram de ASG para Karpenter (troca gradual); atributos sem equivalente; alocação de spot não configurável; sem reserva nativa de folga (pods fictícios de baixa prioridade); suposições erradas de disco (17 GB) e de reservas do kubelet que deixaram cargas sem lugar.
4. Prova: redução gradual dos ASGs, PDBs em todas as cargas, painel lado a lado (custo, interrupções de spot, pods sem lugar, tempo de agendamento, erros).
5. Depois: semana da Black Friday com falta de spot absorvida pelo fallback on-demand sem mexer à mão; o post é do mesmo ano, sem revisão posterior encontrada.
6. Tradução: um time enxuto não precisa trocar de autoscaler de nós; precisa saber quanto tempo leva um nó novo e manter folga explícita (pods de reserva) do tamanho da rampa.

**Netflix (descarte por prioridade, 2024/2025)** — Abstract
1. Limite: pico súbito e enorme (estreias, eventos ao vivo) cresce mais rápido do que o autoscaling reage; números de tempo não aparecem na cobertura lida.
2. Descartado: só escalar (lento) e superdimensionar para o pico teórico (caro demais); descarte "igual para todos" no gateway.
3. Preço: classificar prioridade em cada serviço; manter duas folgas (sucesso e falha); descartar tráfego de verdade.
4. Prova: injeção de falha e plataforma de caos antes de grandes lançamentos.
5. Depois: a primeira versão (gateway Zuul, 2020) virou descarte por serviço em 2024 e foi apresentada como prática na QCon 2025.
6. Tradução: descarte só acima do alvo de escala, duas classes de prioridade, e folga ligada antes dos eventos conhecidos.

**PostHog (feature flags, out/2025)**
1. Limite: CPU de nó acima de 90%; pods novos sem conseguir abrir o pool de Postgres em 20 s; ~34% de erro por 123 min; retentativas do Envoy sem limite.
2. Descartado: repetir a correção de 21/10 (não bastou); voltar o hardware sozinho (não resolveu a latência).
3. Preço: menos pods, maiores (mais caros por unidade, menos densidade); timeouts maiores; isolamento de Redis ainda em estudo.
4. Prova: não descrevem validação formal; teste de carga ficou como pendência, porque os padrões de sobrecarga "só apareceram com tráfego de produção".
5. Depois: post de out/2025; pendências listadas (readiness que valida dependências, rollout progressivo, limitação de conexões).
6. Tradução: partida tem custo de CPU e de conexões; timeout de partida e readiness precisam ser medidos sob pressão, não em máquina ociosa.

**Slack (jan/2021, marco)**
1. Limite: tentativa de adicionar 1.200 servidores em 14 min; serviço de provisionamento sem arquivos abertos e sem cota.
2. Descartado: (incidente, não projeto) desligaram a descida automática.
3. Preço: capacidade degradada por horas; dependência do plano de provisionamento no pior momento.
4. Prova: posteriormente, teste de carga regular do serviço de provisionamento.
5. Depois: revisão das configurações de saúde e autoscaling; pedido de aumento preventivo de capacidade de rede no fim das festas.
6. Tradução: o teto de réplicas e o caminho de provisionamento precisam ser exercitados; um sinal que cai quando a rede piora (CPU) faz o autoscaler descer na hora errada.

## Análise crítica

- O núcleo do artigo (a conta do atraso) é análise própria sobre padrões documentados; os tempos de nó, imagem e aquecimento do exemplo são hipotéticos e o texto diz isso. Nenhum fornecedor publica "tempo até capacidade" de ponta a ponta, e é exatamente o número que o leitor precisa medir.
- Requisições em voo são um ótimo sinal de diagnóstico (artigo 3) e um sinal arriscado de escala: sobem tanto com mais demanda quanto com dependência lenta. Escalar por elas é escalar na lentidão do banco. Isso é análise própria, coerente com a Lei de Little e com o caso de consumidores na Série 9. Cloud Run e Knative escalam por concorrência e mitigam com teto de instâncias e (Cloud Run) ajuste adaptativo; o artigo recomenda taxa oferecida por réplica como sinal primário de APIs síncronas.
- O artigo da arXiv é pré-publicação de grupo acadêmico com coautores da IBM; números entram atribuídos e como evidência de mecanismo, não de magnitude geral. O caso Uber de 2022 entra como marco.
- Netflix e Salesforce entram com selo Abstract: atribuídos à cobertura, sem números que não estejam nela.
- PostHog não é autoscaling estrito (é rollout de deploy), mas a mecânica (partida sob CPU alta, pool que não abre, ciclo de reinício, retentativa amplificando) é a mesma da tempestade de partida numa subida grande, e o artigo deixa isso claro.

## O que fica fora

Escala vertical automática (VPA) além de uma menção ao redimensionamento sem reinício (estável no Kubernetes 1.35); escala de GPU e inferência de modelos; detalhes de SnapStart e imagens pré-aquecidas; spot e interrupções; autoscaling de bancos (Aurora Serverless) e de brokers; FinOps de reservas e Savings Plans.

## Correções após a rodada 1 (19/12/2026)

Revisão crítica com nota 6/10 (Fidelidade, Tese e Voz em 1). Aplicado:

- **Abertura:** a CPU do exemplo não fica "abaixo de 80%"; ela sobe até perto de 100%, só que depois dos timeouts (coerente com 100 req/s = 75% de CPU).
- **Velocidade do sinal:** novo parágrafo depois da conta do atraso. No exemplo, CPU e taxa por réplica cruzam o alvo juntas; trocar de sinal acerta *o que* medir, não ganha tempo. Conferido na documentação: o target tracking do Application Auto Scaling avalia métricas agregadas em 1 minuto ([Lido](https://docs.aws.amazon.com/autoscaling/application/userguide/target-tracking-scaling-policy-overview.html)); no ECS só CPU e memória têm versão de 20 s ([Lido](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/target-tracking-faster-auto-scaling.html)), a contagem por alvo do ALB não. Tese da abertura ajustada; coluna "armadilha" da taxa ganhou o atraso de coleta.
- **Em voo:** a tese virou divisão de papéis (em voo mede ocupação, taxa mede demanda), com os dois lados: o dano de escalar por em voo vem das filas presas nos pools soltas contra o banco, das conexões mínimas e das retentativas (o total em voo com λ fixo não muda com o número de réplicas); e a taxa fica calma quando W dobra e o pod satura por dentro. Cloud Run explicado como caso coerente (a concorrência declarada é a capacidade da instância). Modo de falha 2 e lista "Evite" ajustados.
- **PostHog:** só o que o postmortem diz. Em 28/10 a causa listada é nó pequeno para os pedidos de CPU (os >90% são de 21/10 e 29–30/10); o timeout de 20 s é o de partida/conexão; "timeouts maiores" sem dizer quais; autoscaler não citado. Usado como analogia declarada (metade da tempestade de partida), sem "mesma mecânica". Rótulos fixos viraram prosa.
- **Netflix:** seção virou parágrafo com selo Abstract (InfoQ 2025). A frase "descarte só acima do alvo de CPU" agora cita a [InfoQ de 23/11/2024](https://www.infoq.com/news/2024/11/netflix-load-shedding/) (**Lido**: citação de Anirudh Mendiratta). O link do TechBlog (403) saiu do texto e do "Para aprofundar".
- **Yelp:** rótulos viraram dois parágrafos; Salesforce em um parágrafo; pods "pause" descritos como técnica "parecida" com a da Yelp.
- **Médias e baixas:** Cloud Run "o maior entre 3,5× a partida média e 10 s"; "elas sabem da armadilha" trocado pela recomendação da doc de limitar o máximo de instâncias; target tracking, spot, sob demanda e ingress definidos; "Série 9" trocado pelo nome do artigo com link; passo 2 do diagrama com 650 req/s, 81% de CPU e 9 pods; arXiv "sem que o limite reduzisse o uso real de CPU"; "intenção de evitar subida dupla" trocada pelo que a doc diz (amortecer a subida); regra de bolso do terço da frota com o porquê (folga de zona); "Use quando houver sinal" cortado (agenda subiu para "Use sempre"); parágrafos de Lambda, KEDA, previsão, Slack, tolerância e custo enxugados.

Recusado ou parcial:
- Alvo de ~6.800 palavras não atingido: ficou perto de 7.400 (contagem sem o diagrama, com tabelas e URLs). Os acréscimos de P2 e P3 ensinam; cortei repetição, não conteúdo.
- P15 (tamanho do time de plataforma em pessoas) não aplicado: sem fonte, e o número inventado não ajudaria.

Não verificado:
- A recomendação do Cloud Run de limitar o máximo de instâncias por causa dos serviços de apoio veio da revisão; não reli esse trecho da página.
- Descrição do trade-off do Clusterman além do setpoint e do laço de 1 minuto.

## Correções após a rodada 2 (19/12/2026)

- **Alvo de taxa e "cruzam juntos":** a frase agora vale só com o alvo no mesmo ponto; o alvo de 70 req/s por pod cruza aos 420 req/s totais, uns 10 s antes da CPU, e o texto chama isso de folga, não de troca de sinal. A tese da abertura ganhou "com o mesmo alvo" e "o que compra tempo é folga, inclusive a que mora num alvo mais baixo".
- **Taxa e retentativas:** "taxa mede demanda" ganhou a ressalva de que a taxa do balanceador já inclui retentativas; o modo de falha 2 passou a olhar a taxa de usuários e a taxa líquida de retentativas.
- **Lei de Little:** o parágrafo fala do total em voo no sistema (λ × W), que não muda com 6 ou 12 pods, e de onde ele fica (parte espera vaga na aplicação); os pools novos soltam essa fila contra o banco. Some a contradição com "o mesmo total contra o banco".
- **Abertura e "tardia por construção":** a CPU cruza 60% a tempo (t ≈ 14 s); o atraso é do laço (decidir, nó, imagem, aquecimento). O defeito virou "é consequência, não causa, e é média", com a nota de que a taxa também é reativa.
- **Salesforce:** três tropeços, como na cobertura da InfoQ (orçamentos de interrupção, empacotamento ajustado para réplica única, limite de tamanho de rótulos).
- **Teto do banco no exemplo:** o parágrafo do máximo mostra o que 8 réplicas (800 req/s) significariam diante do pico de 900; a tabela de custos declara a suposição de um banco que aguenta 12 tasks. O passo 4 do diagrama diz que, com 9 pods a 75% de CPU, o HPA ainda pediria mais 3.
- **Descida e 502:** o ALB conclui a remoção na hora quando não há requisição nem conexão em andamento; o erro vem de fechar com requisição em curso e da janela entre o sinal de término e o fim do envio ao pod.
- **Do tamanho do seu problema:** sinal de troca com número nos três portes (enxuto: 5 tasks de folga para 500 req/s em 90 s contra 3 min; plataforma: 300 serviços × US$ 150/mês ≈ US$ 540 mil/ano contra o custo do time). Folga de zona não é mais contada como cobertura gratuita da rampa.
- **Menores:** Netflix "lançamento de conteúdo" (a cobertura não fala de evento ao vivo); tabela do HPA com "100% das réplicas atuais, até o mínimo"; kubelet, ALB, SQS, p99, 429 e pooler transacional explicados na primeira ocorrência; "Repare" (3×) e o "Na prática" duplicado saíram.
- **Mantido por decisão de consistência da série:** rótulos de "Como decidir".
- **Recusado em parte:** na linha de plataforma, não atribuí a conta à Uber ("como a Uber relata no artigo de teste de carga"), porque o único texto da Uber usado aqui é o de *throttling* de 2022 e não confirmei que ele traga essa conta; a linha ficou só com o número.
- **Fora deste arquivo, não editado:** o artigo `concorrencia-sem-teto-e-backpressure` diz que o autoscaling deve olhar "a demanda ou a ocupação das vagas e da fila"; o revisor sugere alinhar para "demanda (e, onde a concorrência é a capacidade, a ocupação)".

## Correções após a rodada 3 (19/12/2026)

Conferência de coerência interna.

- **Tolerância de 10% do HPA:** a etapa 2 declara que o exemplo a ignora para manter a conta redonda. Com ela, o gatilho fica em ~66% de CPU (528 req/s, t ≈ 23 s) e a decisão em t ≈ 53 s. O HPA ainda pede 9 pods, tudo anda ~8 s e o déficit cresce ~2.400 requisições (8 s × 300 req/s). No alvo de 70 req/s, o gatilho real é 77 req/s (t ≈ 11 s), ~12 s antes da CPU; o texto dá os dois números (11 sem tolerância, 12 com).
- **CPU não é "sinal tardio":** a description e o H2 passaram a dizer "sinal limitado e às vezes errado". Na tabela de sinais, a armadilha da CPU virou "consequência e média". O título fica, porque é o do roteiro e continua verdadeiro.
- **Pods de reserva do tamanho da rampa:** 5 tasks (500 req/s), cerca de US$ 144/mês (5 × 28,84).
- **Agenda 6 → 12:** um parágrafo justifica o 12 (9 pelo pico + 3 de margem dentro do teto de 12 do banco). Ele também mostra que o alvo de 70 req/s pediria ~13 réplicas, acima do teto. Com uma zona fora, sobram 8 tasks (800 req/s) e 100 req/s vão para o descarte. A alternativa de 6 → 9 custaria ~US$ 14/mês.
- **"Onde olhar primeiro":** compara a rampa × tempo até capacidade, limitada ao crescimento total, com a folga total ligada em req/s. No exemplo: 1.000 limitado a 500, contra 200.
- **Retentativas:** a ressalva entrou na linha da taxa oferecida da tabela de sinais, e o orçamento de retentativas entrou na correção do modo de falha 2.
- **Menores:**
  - Legenda: "sobe de 400 para 900 req/s".
  - Frase sobre a primeira leva de decisões: a segunda leva, até 12 pods, não muda o déficit relevante.
  - "Evite" qualificado para API cuja capacidade não é a concorrência por instância.
  - "Pesa se o banco já está no limite" na leitura de Little.
  - "Uns três minutos" na abertura.
  - Modo de falha 4 com um terço da frota (3 de 9).
