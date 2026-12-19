# Dossiê: Conduzir incidentes graves e escrever postmortems sem teatro (série 23, artigo 4)

Complementa a seção 4 de `00-referencias.md`. Pesquisa e leitura em **19 de dezembro de 2026**.

## 1. Escopo e pergunta central

Como um time conduz a primeira hora de um incidente grave sem virar uma chamada com quarenta pessoas olhando o mesmo gráfico, e como garante que o pós-incidente produza mudanças que o sistema impõe, em vez de promessas que somem na fila?

**Fronteiras:**
- *Qual mudança causou* (carimbo de versão e flags, comparação de coortes, kill switch governado) → [Atribuir em minutos](/blog/atribuir-em-minutos-deploy-feature-flag-e-telemetria/). Aqui só se cita como alavanca de mitigação.
- *Onde olhar nos primeiros 15 minutos* de um gargalo → "Diagnóstico sob fogo" (série 20, ainda não escrito). Só mencionado, sem link.
- Pre-mortem e game day aplicados a uma dependência → [Postmortems que ensinam](/blog/redis-postmortems-que-ensinam/). Aqui se trata do processo, não da dependência.
- Governança no pipeline (verificações automáticas como política) → artigo 6 desta série.

## 2. Tese

A qualidade de um incidente se decide antes dele: papéis atribuídos no instante da declaração, mitigações genéricas prontas e exercitadas, e um pós-incidente medido pelo número de travas que entraram no sistema dentro do prazo, não pelo número de itens de ação nem pela elegância da "causa raiz". Teatro é todo ritual que não muda o sistema: a sala lotada sem comandante, o relatório que conclui "erro humano", o item "ter mais atenção".

## 3. Fontes

| Fonte | O que sustenta | Selo |
|---|---|---|
| Google SRE Workbook, [Incident Response](https://sre.google/workbook/incident-response/) (2018, documentação viva) | "Declare incidents early and often"; mitigação acima de tudo, basta saber *onde* está a causa; o IC assume os papéis não delegados; em incidente pequeno, comunicação volta para o IC; caso PagerDuty com rodízio de IC a cada 4 h | **Lido** |
| Google SRE, [Incident Management Guide](https://sre.google/resources/practices-and-processes/incident-management-guide/) (sem data na página) | IC, Communications Lead, Operations Lead; papéis não seguem hierarquia; "3Cs" (coordinate, communicate, control) do Incident Command System | **Lido** |
| Google SRE Book, [Postmortem Culture](https://sre.google/sre-book/postmortem-culture/) (2016, marco) | Definição de postmortem sem culpa (causas contribuintes sem acusar pessoa ou time); gatilhos (indisponibilidade acima de limite, perda de dados, intervenção do plantão, tempo de resolução acima de limite, falha de monitoramento) | **Lido** |
| Lunney, Lueder e Beyer, [Postmortem Action Items: Plan the Work and Work the Plan](https://sre.google/static/pdf/login_spring17_09_lunney.pdf), ;login: primavera de 2017 (marco) | Categorias Investigate/Mitigate/Repair/Detect/Prevent; itens acionáveis, específicos e delimitados (exemplo: "Add automated presubmit check for schema changes"); preferir correção automática a intervenção manual; todo postmortem de evento visível exige ao menos um P0/P1; P1 abertos ficam abertos quase tanto quanto P3; item não fechado = aceitar a mesma queda de novo; anti-padrões (sem dono, "por cima do muro", culpar humanos, monitoração específica demais) | **Lido** (texto extraído do PDF) |
| PagerDuty, [Different Roles](https://docs.pagerduty.com/ops-guides/incident-response-guide/different-roles) e [Severity Levels](https://docs.pagerduty.com/ops-guides/incident-response-guide/severity-levels) (vivo) | IC "is NOT a resolver"; Deputy, Scribe, SME, Customer Liaison, Internal Liaison; SEV-1 a SEV-5; na dúvida, a severidade maior; discutir severidade só no postmortem | **Lido** |
| PagerDuty (ex-Jeli), [Howie Guide](https://docs.pagerduty.com/ops-guides/howie-guide) (2021, mantido) | "How we got here": investigação com entrevistas, documento de calibração, reunião, relatório como documento de aprendizado; RCA como termo com "history of negativity"; ações integradas depois do aprendizado | **Lido** (página índice) |
| Lorin Hochstein, [Why I don't like discussing action items during incident reviews](https://surfingcomplexity.blog/2024/09/28/why-i-dont-like-discussing-action-items-during-incident-reviews/) (set/2024) e resposta do [incident.io](https://incident.io/blog/why-i-like-discussing-actions-items-in-incident-reviews) (out/2024) | Tempo de ação sai do tempo de aprendizado; "action items reassure them"; contraponto: aprender e agir são inseparáveis | **Lido** |
| John Allspaw, *Blameless PostMortems and a Just Culture*, Etsy Code as Craft (2012, marco) | Relato detalhado sem medo de punição; "second stories"; cultura justa equilibra segurança e responsabilização | **Abstract** (página da Etsy recusou leitura automática; conteúdo por trechos citados) |
| VOID (Verica Open Incident Database) 2022, via [InfoQ](https://www.infoq.com/news/2022/10/mttr-effective-metric/) | Distribuição assimétrica de duração torna o MTTR pouco confiável; só ~25% dos relatórios identificam causa raiz explícita; duração não correlaciona com severidade | **Abstract** (relatório original não lido) |
| Atlassian, [Incident Handbook: Postmortems](https://www.atlassian.com/incident-management/handbook/postmortems) (vivo) | Ações prioritárias com SLO de 4 ou 8 semanas conforme o serviço, com lembretes e relatórios; aprovadores priorizam no backlog | **Abstract** (página renderizada por JS; números confirmados por busca em várias versões localizadas) |
| Atlassian, [Post-incident review da queda de abril de 2022](https://www.atlassian.com/blog/atlassian-engineering/post-incident-review-april-2022-outage) | 775 clientes, 883 sites apagados entre 07:38 e 08:01 UTC de 5/4; todos restaurados em 18/4; contatos apagados junto; comunicação ampla tardia; sem playbook de comunicação; compromissos: papéis de comunicação 24/7, modelos, reconhecimento público em horas | **Lido** |
| Cloudflare, [18/11/2025](https://blog.cloudflare.com/18-november-2025-outage/), [5/12/2025](https://blog.cloudflare.com/5-december-2025-outage/), [Code Orange: Fail Small](https://blog.cloudflare.com/fail-small-resilience-plan/) (19/12/2025) e [Code Orange: Fail Small is complete](https://blog.cloudflare.com/code-orange-fail-small-complete/) (2026) | Ver caso 1 abaixo | **Lido** |
| CrowdStrike, [Preliminary PIR](https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/), [External RCA Channel File 291](https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf) (6/8/2024), [One Year Later](https://www.crowdstrike.com/en-us/blog/reflecting-on-building-resilience-by-design/) (14/7/2025); Microsoft, [8,5 milhões de dispositivos](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/) | Ver caso 2 | **Lido** |
| Google Cloud, [relatório do incidente de 12/6/2025](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW) | Ver caso 3 | **Lido** |
| AWS, [resumo do evento de 19–20/10/2025 em us-east-1](https://aws.amazon.com/message/101925/) | Ver caso 4 | **Lido** |
| Jennifer Mace, *Generic mitigations* (O'Reilly, ~2019–2020) | Mitigações amplas preparadas antes; mais fácil que acelerar a busca de causa | **Não lido** (403); usado só como conceito atribuído, sem número |
| Preços (19/12/2026): [PagerDuty](https://www.pagerduty.com/pricing/incident-management/), [incident.io](https://incident.io/pricing) | PD Professional US$ 21/usuário/mês anual (US$ 25 mensal); PD Starter US$ 2.800/ano (10 assentos). incident.io Basic grátis (1 página de status pública), Team US$ 15/usuário/mês anual + US$ 10 de plantão | **Lido** |

## 4. Casos pelo protocolo das 6 perguntas

### Caso 1. Cloudflare, 18/11/2025 → 5/12/2025 → Code Orange
1. **Limite que quebrou:** arquivo de features passou do teto de 200 (uso ~60), ~2h10 de falha significativa; configuração chega a ~90% dos servidores em segundos. Três semanas depois, em 5/12, uma mudança no sistema de configuração global (desligar uma ferramenta de teste do WAF, via kill switch numa regra com ação `execute` não tratada) derrubou 28% do tráfego HTTP por ~25 min (08:47 a 09:12 UTC; alertas declararam às 08:50; reversão 09:11).
2. **Alternativas descartadas:** os posts não discutem alternativas além do bloqueio temporário de mudanças ("locking down all changes") enquanto as travas não existiam.
3. **Preço aceito:** configuração deixa de propagar em segundos para a rede toda e passa a ir em etapas com monitoramento de saúde e reversão automática (HMD, depois Snapstone); trabalho de produto pausado ("above all else"); prazo: fim do 1º trimestre de 2026.
4. **Como provaram:** exercício de break-glass em 7/4/2026 com mais de 200 pessoas; acesso de emergência cobrindo 18 serviços; deploy segmentado do Workers acionado mais de 50 vezes em 7 dias; equipe de comunicação treinada com atualizações a cada 30 ou 60 minutos. O post não dá a porcentagem de mudanças de configuração que passa pelo rollout em etapas.
5. **Anos depois:** em 2026 a Cloudflare declarou o programa concluído (metadado do post: 1/5/2026; o corpo diz "earlier this month").
6. **Time enxuto:** configuração e flag passam pelo mesmo caminho do código: porcentagem pequena, verificação de saúde, reversão automática; consumidor cai para a última configuração boa conhecida.
**Lição para o artigo:** o post de 5/12 admite "we have not finished deploying them yet": as ações de 18/11 eram certas, mas ainda eram promessa quando o segundo incidente chegou.

### Caso 2. CrowdStrike, Channel File 291, 19/7/2024
1. **Limite:** Template Type IPC definia 21 campos de entrada; o código do sensor fornecia 20. Conteúdo liberado às 04:09 UTC e revertido às 05:27 UTC (78 min); 8,5 milhões de dispositivos Windows (estimativa da Microsoft).
2. **Alternativas:** a RCA não discute; o post de um ano depois fala em explorar recursos fora do kernel com a Microsoft (sem entrega concluída).
3. **Preço aceito:** conteúdo de resposta rápida passa a sair em anéis com tempo de observação (bake-in) e controle do cliente sobre quando recebe (trade-off: proteção nova chega mais devagar a quem adia).
4. **Como provar:** canário e anéis sucessivos com telemetria; testes com critério não curinga em todo campo de todo Template Type; fuzzing; laboratório com milhares de combinações (post de 2025).
5. **Um ano depois:** Content Distribution System em anéis guiado por sinais de ouro, Sensor Self-Recovery (detecta laço de falha e entra em modo seguro), fixação de versão de conteúdo (pinning), políticas por grupo de hosts.
6. **Time enxuto:** validar no build que o produtor e o consumidor da configuração concordam no formato (contagem de campos); verificação de limites na leitura; configuração em três anéis (interno, fatia pequena, todos).
**Lição:** a RCA lista seis achados, nenhum deles "o culpado"; o desastre exigiu a confluência (validador com lógica errada, falta de bounds check, testes só com curinga, sem implantação em etapas). As mitigações são quase todas travas automáticas (validação em tempo de compilação, bounds check, teste obrigatório para todo Template Type futuro).

### Caso 3. Google Cloud, 12/6/2025
1. **Limite:** recurso novo do Service Control (29/5) sem tratamento de erro nem flag; em 12/6 uma política com campos em branco, replicada globalmente em segundos, gerou ponteiro nulo e laço de falhas em todas as regiões. SRE em triagem em 2 min, causa localizada em 10 min, "red button" pronto em ~25 min, aplicado em 40 min; us-central1 levou até ~2h40 por efeito manada sobre o Spanner (sem backoff exponencial aleatório); primeiro relato público ~1 h depois, com o Cloud Service Health também afetado.
2. **Alternativas:** não discutidas.
3. **Preço:** flags em binários críticos desligadas por padrão; propagação incremental de dados replicados globalmente (mais lenta); modularizar para falhar aberto.
4. **Provar:** rollout região a região existia e não exercitou o caminho (o defeito dependia do dado); a lição é que rollout gradual de código não testa dado global.
5. **Anos depois:** não encontrei relatório de acompanhamento.
6. **Time enxuto:** caminho novo atrás de flag desligada por padrão; backoff com jitter em todo cliente que reconecta; página de status fora da própria infraestrutura.

### Caso 4. AWS us-east-1, 19–20/10/2025
1. **Limite:** condição de corrida latente entre dois DNS Enactors deixou vazio o registro de `dynamodb.us-east-1.amazonaws.com`. DynamoDB: 23:48 PDT de 19/10 a 02:40 de 20/10. O DNS foi restaurado às 02:25, mas o EC2 entrou em colapso congestivo ao reestabelecer leases e só normalizou às 13:50; janela total até 14:20.
2. **Alternativas:** não discutidas.
3. **Preço:** automação de DNS do DynamoDB desligada no mundo inteiro até corrigir a corrida (operação mais manual); controle de velocidade no NLB limitando capacidade removida por failover.
4. **Provar:** nova suíte de testes para o fluxo de recuperação do DWFM; throttling por tamanho de fila.
5. **Anos depois:** recente demais.
6. **Time enxuto:** consertar o gatilho não é recuperar; ensaiar a volta a frio (fila acumulada, caches vazios, todos reconectando) e ter limitador de entrada pronto.

## 5. Análise crítica

1. **Causa raiz única x causas contribuintes.** O próprio Google de 2017 recomenda "cinco porquês" e fala em "root causes" no plural; a comunidade Learning from Incidents (Allspaw, Howie, Hochstein) critica a busca por uma causa. Os relatórios públicos recentes dão razão à segunda leitura na prática: CrowdStrike lista seis achados; Google Cloud, código sem flag + dado em branco + falta de backoff. Posição do artigo: usar "causas contribuintes" e "mudança causadora" (o gatilho), e não parar no gatilho.
2. **Ações na reunião.** Hochstein (2024) tem razão que ação compete com aprendizado e tranquiliza a organização sem mudar entendimento; o incident.io tem razão que separar demais perde o fio. Posição: a reunião aprende; as ações saem depois, com dono, prazo e categoria, e são medidas.
3. **MTTR.** A VOID mostra que a média de duração é estatisticamente frágil. Não usar MTTR como meta; usar tempo até mitigar por incidente e idade de ações abertas.
4. **Marketing de ferramenta.** PagerDuty e incident.io vendem plataformas de incidente; o processo cabe num documento e num canal. Preços entram só no "Do tamanho".
5. **Casos de gigantes.** Os quatro casos são de provedores globais; a tradução para time enxuto está em cada sexta pergunta.

## 6. Fora do artigo
- Incidentes de segurança (resposta forense, notificação legal, LGPD): outro processo.
- On-call (escala, compensação, fadiga de alertas): só tangenciado.
- GitHub: os relatórios mensais de disponibilidade não foram lidos para este dossiê; caso omitido.

## Correções após a revisão crítica (19/12/2026)

Prevalecem sobre as seções acima.

| Ponto | O que foi conferido na fonte | Mudança no artigo |
|---|---|---|
| VOID | A [matéria do InfoQ](https://www.infoq.com/news/2022/10/mttr-effective-metric/) (26/10/2022) só sustenta a assimetria positiva da duração e o MTTR como "unreliable metric". Não traz "~25% identificam causa raiz" nem a simulação de 10%. | Os dois números saíram; ficou só a assimetria. Selo mantido em **Abstract** para o relatório original. |
| Howie Guide | A página do guia não cita a Netflix. | Saiu "da Netflix"; ficou "how we got here", que o guia usa para batizar o processo. |
| CrowdStrike | O corpo da análise (lido via extração do PDF) diz "it was the confluence of these issues that resulted in a system crash". | "Confluência" mantida como da fonte; "bastaria uma trava" passou a ser leitura do autor. "Nenhum culpado" virou "nenhuma pessoa apontada". |
| AWS | O relatório diz "we are adding a velocity control mechanism", "we are building an additional test suite" e "we will improve the throttling". Só o desligamento da automação de DNS está feito ("We have already disabled"). | Controle de velocidade e suíte de testes contados como anunciados ou em construção. A frase sobre o que "destravou" a recuperação às 4h14 virou descrição da linha do tempo, sem causalidade. |
| Cloudflare 5/12 | De 18/11 a 5/12 são 17 dias. Os projetos não concluídos são os anunciados depois de 18/11 (Enhanced Rollouts & Versioning, break-glass, fail-open). A mudança causadora foi um kill switch aplicado pelo sistema de configuração global, e o post diz "we have never before applied a killswitch to a rule with an action of 'execute'". | "Três semanas" virou "17 dias" em todo o texto. As ações citadas passaram a ser os três projetos. O caso agora fecha o laço da tese: uma mitigação genérica sem trava e sem ensaio virou gatilho (seções "Medir" e "Como falha" 2). |
| Google, ações | Lunney 2017 põe "falta de acompanhamento" como a deficiência mais comum e "falta de dono" como anti-padrão separado. | As duas coisas aparecem separadas. |
| PagerDuty Starter | US$ 2.800 por ano com 10 assentos é plano de entrada. | Passou para a linha "Intermediário"; a linha "Alta escala" ficou só com "sob consulta". |

**Cortes por ser básico demais (101):** parágrafo de vocabulário de postmortem, tabela SEV1/2/3, tabela de papéis e parágrafo da diretoria. No lugar entraram cinco regras não óbvias: declarar barato com severidade pela queima do orçamento de erro, falha de monitoramento como gatilho, uma pessoa só muda produção, comandante menos sênior e como acumular papéis num time de quatro. Também saiu "Quando usar" longo, e as falhas 1 a 3 viraram uma só ("A sala sem comando").

**Duplicações:** cada caso agora é narrado uma vez só. A seção "O que os casos mudaram depois" ficou só com preço aceito, prova, o que mudou e a tradução para time pequeno. Cloudflare 18/11 só remete ao artigo de atribuição.

**Acréscimos:** seção "Quando quem cai é o seu provedor" (M7), em que o crédito de nível de serviço é leitura do autor; uma frase sobre agentes de código no "Como decidir"; custo em horas de ensaio no "Do tamanho"; lista de mitigações marcada como do autor ("a minha lista"), porque Mace não foi lido; "eu junto em quatro funções".

**Recusado:** nada.

**Retirado por falta de fonte:** "um pós-incidente bem investigado toma um a dois dias".

## Correções após a rodada 2 (19/12/2026)

Prevalecem sobre as seções acima.

| Ponto | O que foi conferido | Mudança no artigo |
|---|---|---|
| "Como falha em produção" repetia seções anteriores | MTTR era desqualificado três vezes (causa raiz, "Medir", falha 5). | Seção virou quatro parágrafos curtos por sintoma, remetendo às seções de origem. Saiu a falha "Meta de MTTR"; o incentivo ruim (declarar menos, encerrar cedo, rebaixar severidade) foi para "Medir", que remete à VOID em vez de repeti-la. A estatística fica só na seção de causa raiz. |
| Siglas | P0 a P3 vêm de Lunney 2017; SRE não era expandido. | P1/P3 explicados como escala do Google de P0 (mais alta) a P3 (mais baixa). SRE expandido na primeira ocorrência. "Colapso congestivo" explicado. |
| Diagnóstico sob fogo | Item da série 20 sem `slug`. | Citado como "artigo futuro", sem link e sem data. |
| Atlassian 2022 | O próprio artigo já traz Google Cloud 2025 e Cloudflare 2026 sobre comunicação. | No corpo, "sem substituto à altura" virou "fica aqui como marco: poucos relatos públicos mostram tão claramente o efeito de perder a lista de contatos". Em "Para aprofundar", mantida como marco histórico (2022) e reescrita: "o caso em que os contatos dos clientes foram apagados junto com os sites". "Script de limpeza" virou "script que removia um aplicativo legado". |
| Comandante menos sênior | O guia do Google diz que os papéis seguem conhecimento e contexto, não a cadeia de reporte; o caso do Workbook passa o comando a quem tinha **mais** prática com o método. | Título virou "não precisa ser a pessoa mais sênior", marcado como leitura do autor; o caso do Workbook descrito como prática com o método, não cargo. |
| Exageros | Google Cloud: clientes "lost their signal". InfoQ/VOID: MTTR "unreliable". | "Sem sinal nenhum" virou "perderam o sinal"; "não confiável para acompanhar melhora" virou "não confiável como medida". |
| CrowdStrike, horários | Relatório preliminar conferido hoje: 04:09 UTC liberação, 05:27 UTC reversão. | Link para o [relatório preliminar](https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/) junto dos horários. |
| Allspaw 2012 | A página da Etsy responde 403 ao acesso automatizado; trechos indexados pela busca da própria página confirmam o contraste entre primeira e segunda história (via Dekker) e a busca da segunda história sem punição. Selo: **Abstract**. | Link para `https://www.etsy.com/codeascraft/blameless-postmortems` acrescentado. "O marco que formou a prática atual" virou "um dos marcos da prática atual". |
| Outros | Howie Guide: a página fala em preparar entrevistas e calibrar documento. | "Centrado em preparar entrevistas com quem participou". "Os quatro casos são de provedores" virou "quase todos os casos são de fornecedores de que outras empresas dependem". "Quando usar" abre com gatilhos concretos (cliente antes do alerta, perda de dados, intervenção manual, SLO estourado). |

**Recusado:** troca dos rótulos dos três blocos de "Como decidir" (B3): a palavra "lentes" não aparece e o padrão é o mesmo dos outros artigos da série; mudar só aqui quebraria a consistência. Variação de "Na minha leitura" feita uma vez ("Eu leio assim").

**Não verificado:** texto integral de Allspaw 2012 (só trechos indexados); "4 ou 8 semanas" do handbook da Atlassian (página renderizada por JavaScript, confirmada só por resultados de busca); conteúdo de Mace, "Generic mitigations" (403); relatório original da VOID.
