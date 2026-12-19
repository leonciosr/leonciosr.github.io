# Série 19: mapa de referências

Série: **Multi-região e recuperação de desastre** (14 artigos, S+ a Staff; aprovada pelo autor em 11/12/2026). Roteiro em `src/content/series/multi-regiao-e-dr.md`.

Tese: recuperação de desastre não é uma arquitetura, é uma promessa de produto com número (quanto dado se perde, quanto tempo se fica fora) feita **por capacidade**, não por sistema. A maioria dos produtos cumpre a promessa numa região só, com zonas bem usadas, backup restaurado de verdade e dependências conhecidas. Multi-região é cara, pode **reduzir** a disponibilidade se for mal feita e não protege contra a falha mais comum dos grandes incidentes recentes: a mudança de configuração ou de software empurrada para todo lugar ao mesmo tempo. A série mostra a escada de estratégias com custo, onde cada degrau falha e como provar o plano antes do dia ruim.

Pesquisa feita em 11 de dezembro de 2026, com leitura delegada a três agentes de busca em paralelo (documentação primária da AWS; Google Cloud, Azure, SRE e casos de células; postmortems públicos). As ferramentas de leitura passam a página por um resumidor: **toda citação entre aspas precisa ser conferida palavra por palavra no original antes de ir para o artigo.** Exceções: trechos lidos pelo leitor de documentação da AWS (texto da página) e o PDF do RCA da CrowdStrike (lido inteiro). Datas de produto e de região valem para 11/12/2026 e **precisam ser conferidas de novo na véspera de cada publicação**.

## Selos

- **Lido:** a página foi aberta por ferramenta que extrai o texto e lida nas partes relevantes; números e citações abaixo saíram dessa leitura.
- **Abstract:** só resumo, trecho de busca, fonte secundária ou leitura parcial. Número com esse selo é "segundo a fonte" e precisa de leitura completa antes de virar afirmação.
- **Recusado:** a página recusou a ferramenta (403 ou bloqueio). Não contornei (sem espelho, cache ou arquivo). Equivale a Não lido para fins de afirmação.
- **Não lido:** citado, mas não aberto.
- **Lido (série N):** fonte lida e registrada em outro dossiê deste repositório; não reli nesta rodada.

Afirmação sem fonte lida é marcada como **análise própria**.

## Estado do mundo em dezembro de 2026 (o que muda o texto)

| Tema | Estado em 11/12/2026 | Fonte | Selo |
|---|---|---|---|
| Regiões da AWS no Brasil | `sa-east-1` (São Paulo, 3 zonas, desde 14/12/2011) continua a **única** região da AWS no Brasil. Tabela oficial com 34 regiões. Nenhuma Local Zone no Brasil na lista oficial (América do Sul: Buenos Aires, Santiago, Bogotá e Lima, todas filhas de `us-east-1`). Notícias de 2022 sobre Local Zone no Rio sem lançamento confirmado. | [AWS Regions](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html), [Local Zones](https://aws.amazon.com/about-aws/global-infrastructure/localzones/locations/) | Lido |
| Região da AWS no Chile | Atualizado em 19/12/2026: GA em 9/12/2026 segundo o About Amazon (o mesmo texto traz notas de atualização de 10/12 e 14/12; o DCD fala em 14/12). Código `sa-west-1` confirmado pelos arquivos de preço da AWS (vigência 2026-12-01) e pelo blog "Now Open". Ainda fora da tabela AWS Regions em 19/12. Investimento anunciado em maio de 2025. | [About Amazon](https://www.aboutamazon.com/news/aws/aws-south-america-chile-region-launch), [Now Open](https://aws.amazon.com/blogs/infrastructure-sustainability/now-open-aws-south-america-chile-region/), lista de preços `sa-west-1` | Lido (About Amazon, preços); Abstract (blog) |
| Google Cloud no Brasil | `southamerica-east1` (Osasco, SP, 3 zonas) é a única região no Brasil; `southamerica-west1` (Santiago, 3 zonas) é a outra na América do Sul. Anúncio de 24/09/2026 não cria região nova: "expects to double its technical infrastructure in Brazil by 2030". | [Regions and zones](https://docs.cloud.google.com/compute/docs/regions-zones), [Press corner 24/09/2026](https://www.googlecloudpresscorner.com/2026-09-24-google-cloud-expands-in-brazil-to-power-the-next-generation-of-agentic-ai) | Lido |
| Azure no Brasil | Brazil South (SP, 3 zonas) é pareada com **South Central US** (Texas), "outside of the Brazil geography", par assimétrico. Brazil Southeast (Rio) sem zonas e com acesso restrito ("such as disaster recovery within a specific geographic area"). GRS "can automatically replicate data to a paired region". **Análise própria:** GRS ligado em Brazil South copia dados para fora do Brasil; a Microsoft não diz isso com essas palavras. | [Region pairs](https://learn.microsoft.com/en-us/azure/reliability/regions-paired) (atualizada 10/12/2026), [Regions list](https://learn.microsoft.com/en-us/azure/reliability/regions-list) (08/12/2026) | Lido |
| DynamoDB global tables com consistência forte (MRSC) | GA em 30/06/2025, RPO zero, exige **três regiões** (três réplicas, ou duas e uma testemunha). Em 23/09/2026 passou a 15 regiões na América do Norte, Europa e Ásia-Pacífico. **`sa-east-1` fora da lista.** | What's New 30/06/2025 e 23/09/2026 | Lido |
| ARC Region switch | Lançado em 01/08/2025: "runs independently in each Region"; avalia o plano a cada 30 minutos; ganhou blocos de Aurora e Neptune em jun/2026. | What's New 01/08/2025 | Lido |
| Route 53 | Plano de controle em `us-east-1`; "In December 2025, we announced that Route 53 supports a standby control plane endpoint in `us-west-2`." | [AWS Fault Isolation Boundaries](https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/global-services.html) (publicação 29/10/2026) | Lido |
| Well-Architected REL13 | Texto reescrito em páginas `rel13-bpNN`; faixas de RPO/RTO por estratégia agora estão no BP02 (ver artigo 4). A versão antiga dizia "RTO in 24 hours or less" para backup e restore. | [REL13-BP02](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html) | Lido |
| LGPD e transferência internacional | Resolução CD/ANPD nº 19, de 23/08/2024: regulamento de transferência internacional e cláusulas-padrão contratuais (Anexo II, adoção integral); prazo de 12 meses para incorporar as cláusulas (agosto de 2025), segundo análises jurídicas. **Sem aconselhamento jurídico na série:** só o nível "o dado que cruza a fronteira tem regra própria; pergunte ao jurídico antes de ligar a réplica". | [ANPD, International Data Transfer](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados/international-affairs), [Mayer Brown, 27/08/2024](https://www.mayerbrown.com/pt/insights/publications/2024/08/new-anpd-regulation-international-data-transfers) | Abstract (só busca) |

## Números de base (para "Do tamanho do seu problema")

| Número | Valor | Fonte | Selo |
|---|---|---|---|
| Indisponibilidade por nove (ano / mês) | 99,9%: 8,76 h / 43,2 min. 99,95%: 4,38 h / 21,6 min. 99,99%: 52,6 min / 4,32 min. 99,999%: 5,26 min / 25,9 s. | [SRE Book, Apêndice A](https://sre.google/sre-book/availability-table/) | Lido |
| Regra do nove extra | "critical dependencies must offer one additional 9 relative to your service"; "A service cannot be more available than the intersection of all its critical dependencies." | [The Calculus of Service Availability](https://sre.google/static/pdf/calculus_of.pdf), Treynor, Dahlin, Rau, Beyer, ACM Queue, mar-abr/2017 | Lido (PDF no sre.google; página da ACM: Recusado) |
| Custo marginal | "an incremental improvement in reliability may cost 100x more than the previous increment" | [SRE Book, cap. 3](https://sre.google/sre-book/embracing-risk/) | Lido |
| Faixas por estratégia (AWS) | Backup e restore: RPO em horas, RTO de até um dia. Pilot light: RPO em minutos, RTO em dezenas de minutos. Warm standby: RPO em segundos, RTO em minutos. Multi-site ativo-ativo: "pushing RPO and RTO toward zero at the highest operational cost". | REL13-BP02 | Lido |
| Aurora Global Database | Atraso típico "under a second"; failover gerenciado com RPO "typically ... measured in seconds"; switchover planejado com RPO 0; RTO "in the order of minutes"; `rds.global_db_rpo` (só PostgreSQL) bloqueia commits se o atraso passar do alvo. | [Aurora Global Database DR](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html) | Lido (e Lido série 12) |
| S3 Replication Time Control | Guia atual e SLA: a maioria dos objetos em segundos e 99,9% em 15 minutos. Os "99.99% of objects within 15 minutes" eram a meta de projeto do lançamento, em 2019; não citar como garantia. | [Replication Time Control](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-time-control.html), página de features e FAQ do S3 | Lido |
| Superdimensionar por zona | "when we use three Availability Zones, we overprovision by 50 percent" | Static stability (artigo 5) | Lido |
| Latência SP–Virgínia | ~76 ms mínimo físico de ida e volta (7.600 km em fibra, análise da série 15); medições públicas de 114 a 116 ms entre `sa-east-1` e `us-east-1`, sem método declarado. | [Economize](https://www.economize.cloud/resources/aws/latency/sa-east-1-vs-us-east-1/) | Abstract (Lido série 15) |
| Preço São Paulo vs Virgínia | Vários itens perto do dobro: RDS db.t4g.micro 0,034 vs 0,016/h; NAT 0,093 vs 0,045; saída 0,15 vs 0,09/GB; RDS r7g.large Multi-AZ 0,760 vs 0,478/h. Transferência entre regiões e custo da região em espera **não pesquisados nesta rodada**. | Price List API (dossiês das séries 15 e 17) | Lido (séries 15 e 17) |

---

## 1. Disponibilidade é decisão de produto: RPO e RTO por capacidade (S+)

**Pergunta central:** quanto dado cada coisa que o produto faz pode perder, e quanto tempo pode ficar fora, e quem no negócio assina esse número?

**Armadilhas prováveis:**
- Um RPO e um RTO para "o sistema". Login, pagamento, relatório e busca têm custos de parada muito diferentes; um número só encarece tudo ou protege mal o que importa (análise própria).
- Zero como meta. "Objectives of zero downtime or zero data loss are often unachievable and always expensive" (REL13-BP01).
- RTO que esquece detecção e decisão: o relógio começa na falha, não na hora em que alguém aperta o botão (análise própria; Google Cloud 2025 levou ~1 h para o primeiro aviso).
- Confundir SLO de disponibilidade com RTO de desastre.

**Número:** tabela de noves; custo de uma hora parada por capacidade (receita, multa contratual, suporte) contra o custo mensal de cada degrau.

**Sobreposição:** `do-enunciado-aos-requisitos` (série 12) já tem a linha "perda tolerável e tempo de volta" como requisito; `simulacao-comentada` mostra RTO de 15 min e RPO zero num agendador. Linkar; este artigo aprofunda **o método de chegar ao número por capacidade**.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Definições AWS | [REL13-BP01](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html) | "RTO is the maximum acceptable time between service interruption and restoration. RPO is the maximum acceptable data loss, measured as the time between the last recoverable data point and the failure." | Lido |
| Definições Google | [DR planning guide](https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide) | RTO e RPO; gráfico "small RTO/RPO maps to high cost". | Lido |
| Definições Azure | [WAF RE:09](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery) (20/08/2026) | RPO e RTO; revisar o plano "ideally every six months". | Lido |
| Whitepaper de DR | [Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/), 12/02/2021 | RTO e RPO; plano de continuidade de negócio como ponto de partida. | Lido |
| Error budget | SRE Book cap. 3 | "how unreliable the service is allowed to be within a single quarter". | Lido |

---

## 2. O custo de cada nove (Staff)

**Pergunta central:** o que cada nove a mais custa em dinheiro, gente e velocidade, e por que suas dependências decidem o teto antes de você?

**Armadilhas prováveis:**
- Somar componentes como se fossem independentes; dependências críticas multiplicam (regra do nove extra).
- Comprar o quarto nove com multi-região quando três incidentes de 20 minutos por ano já o tornam inviável (exemplo do próprio Calculus).
- Esquecer que o usuário não percebe a diferença acima de certo ponto: "a user on a 99% reliable smartphone cannot tell the difference between 99.99% and 99.999%".
- Redundância que custa mais disponibilidade do que dá (Brooker).

**Número:** 52,6 min/ano para 99,99%; dependência a 99,99% numa meta de 99,99% come o orçamento inteiro; custo de dobrar infraestrutura em São Paulo (perto do dobro da Virgínia em vários itens).

**Sobreposição:** `estimativa-de-guardanapo` (latências e RTO de restauração). Série 4, "Arquitetura consciente de custo" (não escrita): lá o custo geral; aqui só o custo de confiabilidade.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Regra do nove extra | Calculus (acima) | Dependência crítica com um nove a mais; "any critical component must be 10 times as reliable as the overall system's target"; exemplo de 3 × 20 min. | Lido |
| Custo marginal | SRE Book cap. 3 | Até 100× por incremento. | Lido |
| Tabela de noves | SRE Book Apêndice A | Ver números de base. | Lido |
| Redundância que ajuda | [When Redundancy Actually Helps](https://brooker.co.za/blog/2019/06/20/redundancy.html), Marc Brooker, 20/06/2019 | "The complexity added by introducing redundancy mustn't cost more availability than it adds."; detectar o saudável e aguentar a carga após o failover. | Lido |
| Multi-região pode piorar | [AWS Multi-Region Fundamentals](https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-multi-region-fundamentals/), John Formento, 2022, atualizado 27/12/2024 e 29/09/2025 | "Most AWS users can achieve their resilience objectives for a workload in a single Region by using multiple Availability Zones."; três motivos para multi-região: recuperação com tempo limitado, soberania de dados, desempenho; mal feita, "the overall availability of the workload to decrease". | Lido (introdução) |

---

## 3. Backup, replicação e DR não são a mesma coisa (S+)

**Pergunta central:** contra o que cada mecanismo protege, e qual desastre passa por todos eles ao mesmo tempo?

**Armadilhas prováveis:**
- Réplica como backup: apaga e corrompe junto. "replication and redundancy are not recoverability" (SRE Book); "Replication alone does not make a workload recoverable" (REL13-BP02).
- Backup no mesmo prédio, na mesma conta ou com as mesmas credenciais (OVH 2021; análise própria para conta e credencial).
- Restaurar tudo ou nada: a Atlassian sabia restaurar um cliente ou o ambiente inteiro, não 775 clientes no ambiente em uso.
- "Redundante contra o quê?": o mesmo software determinístico no mesmo estado falha igual nas duas cópias (Brooker 2021).

**Número:** matriz de ameaças (zona, região, exclusão lógica, corrupção, ransomware, conta do provedor, fornecedor) × mecanismo; tempo de restauração ÷ volume.

**Sobreposição:** série 17, "Backup, PITR e o RPO que você promete" (não escrito) fica com a **mecânica por banco** (WAL, PITR do RDS, pgBackRest, GitLab em detalhe). Este artigo fica com **a taxonomia de ameaças e o desenho entre mecanismos**, cita GitLab só como caso e linka. `redis-quando-cai` como contraste de dado efêmero.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Restaurar é o que importa | [SRE Book cap. 26](https://sre.google/sre-book/data-integrity/), Raymond Blum, Rhandeev Singh | "No one really wants to make backups; what people really want are restores."; "you only know that you can recover your recent state if you actually do so." | Lido (e Lido série 17) |
| Redundante contra o quê | [Redundant against what?](https://brooker.co.za/blog/2021/04/14/redundancy.html), Brooker, 14/04/2021 | "redundancy isn't one thing"; software determinístico no mesmo estado repete a falha. | Lido |
| REL13-BP02 | acima | "Replication alone does not make a workload recoverable." | Lido |
| GitLab, Atlassian, OVH | Seção de casos | | Lido / Abstract |

---

## 4. A escada: backup, pilot light, warm standby, ativo-passivo e ativo-ativo (S+)

**Pergunta central:** qual degrau entrega o RPO e o RTO combinados, quanto custa em espera e o que precisa ser verdade no dia para ele funcionar?

**Armadilhas prováveis:**
- Pilot light que depende de escalar no dia: "Because Auto Scaling is a control plane activity, taking a dependency on it will lower the resiliency of your overall recovery strategy" (whitepaper de DR).
- Região em espera que deriva: "This drift is only exposed when a failover occurs" (REL13-BP04).
- Ativo-ativo por vaidade: o requisito era RTO de minutos e o desenho compra consistência entre continentes (a tese de `simulacao-comentada`).
- Failback esquecido: "Keep failback strategy separate from failover" (Azure).
- Decisão de failover só automática ou só manual. AWS: iniciar manualmente é comum, mas automatizar os passos "so that the manual initiation is like the push of a button".

**Número:** faixas do REL13-BP02; custo mensal de cada degrau numa carga de referência (preço de região em espera e de transferência entre regiões a pesquisar).

**Sobreposição:** `simulacao-comentada` já tem uma decisão ativo-passivo com custo (~US$ 1.270/mês da região B) e "quem decide o failover". Linkar como exemplo; não repetir o diálogo.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Faixas | REL13-BP02 | Ver números de base. Antipadrão: "Recovery depends on control plane operations that may be unavailable during the event." | Lido |
| Estratégias e figura | Whitepaper de DR, [opções](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html) | Quatro estratégias; faixas só na Figura 6 (imagem não lida). | Lido (figura: Não lido) |
| Frio, morno, quente | Google DR planning guide | Analogia do pneu: sem estepe, estepe com kit, pneu run-flat. | Lido |
| Automação com freio | [REL13-BP05](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp05.html) | "manual steps invite mistakes and extend downtime"; "maintain the ability to stop it if it goes wrong". | Lido (início) |
| Deriva | [REL13-BP04](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp04.html) | Deriva só aparece no failover. | Lido (início) |
| Failback | Azure WAF RE:09 | Failback separado do failover. | Lido |
| Netflix ativo-ativo | [Active-Active for Multi-Regional Resiliency](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b), Meshenberg, Gopalani, Kosewski, dez/2013 | Pela busca: motivado pela queda do ELB no Natal de 2012; Cassandra assíncrono entre regiões. | Recusado (Abstract por busca) |

---

## 5. Estabilidade estática: o sistema que não precisa mudar para sobreviver (Staff)

**Pergunta central:** quando uma zona ou uma dependência cai, o seu sistema continua funcionando com o que já tem, ou precisa criar, escalar ou reconfigurar algo justo na hora em que isso está difícil?

**Armadilhas prováveis:**
- Contar com autoscaling para absorver a perda de uma zona (o EC2 superdimensiona 50% com três zonas).
- Fallback raramente exercitado: "it's difficult to prove and its effectiveness is hard to test"; se inevitável, rodar os dois caminhos sempre (Gabrielson).
- Buscar configuração ou credencial na hora crítica (pull) em vez de já tê-la (push).
- Uma região bem feita vem antes de duas: a maioria cumpre a meta com zonas (Multi-Region Fundamentals).

**Número:** 50% de folga com 3 zonas, 100% com 2 (análise própria a partir da regra); custo dessa folga contra o custo de uma região em espera.

**Sobreposição:** `subir-na-nuvem-pela-primeira-vez` (Multi-AZ do banco como primeira redundância, multi-região como raro). Linkar; aqui o princípio de desenho.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Estabilidade estática | [Static stability using Availability Zones](https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones), AWS Builders' Library, 05/12/2019 (página nova credita Mike Furr; a original creditava também Becky Weiss) | Plano de dados do EC2 "carefully designed to be statically stable"; o tráfego que já funcionava "will continue to work"; "overprovision by 50 percent". Frase literal de definição não confirmada. | Lido (via resumidor) |
| Fallback | [Avoiding fallback in distributed systems](https://builder.aws.com/content/3EuS9Sakq7L3VLQIF3qzfMfke1Y/), Jacob Gabrielson, 05/12/2019 | Ver armadilhas. | Lido (via resumidor) |
| Slack por zona | Caso Slack (artigo 10) | "each service only communicates with services within its AZ". | Lido |

---

## 6. O plano de controle que cai junto: IAM, DNS e os serviços globais (Staff)

**Pergunta central:** quais passos do seu plano de recuperação dependem de uma API de configuração (criar, alterar, escalar, fazer login) que pode estar fora no mesmo evento, às vezes em outra região?

**Armadilhas prováveis:**
- Runbook que começa com "entre no console". Plano de controle de IAM, Organizations, Route 53, CloudFront e ACM mora em `us-east-1`; o de ARC e Global Accelerator em `us-west-2`.
- Trocar pesos de DNS no dia: "is a control plane operation"; o caminho certo é health check acionado por API de plano de dados (ARC).
- Página de status e ferramentas internas que dependem do que caiu (AWS S3 2017, Kinesis 2020, Google 2025, Cloudflare 2025, Meta 2021).
- Achar que estar em `sa-east-1` isola de `us-east-1`. Em out/2025, segundo o extrato do postmortem, login federado e consultas do Redshift com IAM falharam também fora de `us-east-1`. **Conferir no original antes de afirmar.**

**Número:** inventário de dependências do runbook por plano (dados ou controle) e região onde mora.

**Sobreposição:** `api-gateway-quando-vale-a-pena` e `a-bazuca-e-o-carro-basico` usam "plano de controle" no sentido de produto (Kong). Este artigo usa o sentido de provedor de nuvem; definir de novo e linkar.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Fronteiras de isolamento | [AWS Fault Isolation Boundaries](https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/abstract-and-introduction.html), publicação 29/10/2026 | Tabela de serviços globais e regiões dos planos de controle; "you shouldn't rely on the control plane functionality or the AWS Management Console functionality of the global service for recovery."; "Control planes are more complex and have more dependencies than data planes, which makes them statistically more likely to fail."; Route 53 com plano de controle reserva em `us-west-2` (dez/2025). | Lido |
| Só plano de dados no failover | Whitepaper de DR | "For maximum resiliency, you should use only data plane operations as part of your failover operation." | Lido |
| Route 53 | [Creating Disaster Recovery Mechanisms Using Amazon Route 53](https://aws.amazon.com/blogs/networking-and-content-delivery/creating-disaster-recovery-mechanisms-using-amazon-route-53/), Joe Chapman, Gavin McCullagh | Plano de dados com SLA de 100%; "the control planes are not included in the SLA"; recomenda failover por funções de plano de dados. Data não confirmada. | Lido (data: não) |
| AWS out/2025 | Seção de casos | IAM e outras regiões. | Lido |

---

## 7. Dados entre regiões, parte 1: replicação assíncrona, perda e conflito (Staff)

**Pergunta central:** quando a região primária some, quais escritas confirmadas ficam para trás, quem descobre isso e o que acontece quando ela volta?

**Armadilhas prováveis:**
- Tratar o atraso da réplica como zero porque o gráfico costuma estar perto de zero; o RPO é o atraso **no pior momento**, que é o momento da falha (análise própria).
- Failover automático entre regiões com escritas divergentes: GitHub 2018 (43 s de partição, 24h11min degradado), já usado em `consistencia-por-operacao`.
- Escrever nas duas regiões sem regra de conflito ("último que escreve vence" apaga dinheiro).
- Esquecer o que não é banco: filas, cache, objetos, segredos, chaves de criptografia (S3 RTC tem SLA de 15 min, não zero).

**Número:** RPO de segundos do Aurora Global; `rds.global_db_rpo`; S3 RTC 15 min; atraso de réplica dos global tables do DynamoDB em out/2025 ("fully caught up by 2:32 AM").

**Sobreposição:** série 2 "Replicação" (conceito), série 17 "Escalar o relacional" (réplica atrasada local) e `consistencia-por-operacao` (modelos). Este artigo fica com **a geografia**: atraso entre continentes, fencing, reconciliação e o que fazer com escritas órfãs.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Aurora Global | Aurora Global Database DR | Ver números de base; write forwarding; promoção de secundária "in less than one minute" (whitepaper de DR). | Lido |
| S3 RTC | FAQ do S3 | 15 min. | Lido |
| GitHub 2018 | [October 21 post-incident analysis](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/) | Failover entre costas com escritas não replicadas. | Lido (séries 13 e 17) |
| Netflix | Active-Active (acima) | Cassandra assíncrono. | Recusado |

---

## 8. Dados entre regiões, parte 2: consenso geográfico e o preço da consistência (Staff)

**Pergunta central:** quando RPO zero entre regiões vale os milissegundos em toda escrita, e quanto isso custa num país com uma região só?

**Armadilhas prováveis:**
- Esquecer que consenso entre regiões cobra a ida e volta mais longa do quórum em cada escrita (no Brasil, contra a Virgínia, 100 ms ou mais).
- DynamoDB MRSC exige três regiões e **não oferece São Paulo**; Spanner multi-região só na edição Enterprise Plus.
- Comprar consistência forte global para todos os dados em vez de só para as operações em disputa (`consistencia-por-operacao`).

**Número:** latência de escrita com quórum entre SP e EUA; preço do Spanner Enterprise Plus (série 17); MRSC com RPO zero.

**Sobreposição:** série 17, "Sharding, parte 2: o SQL distribuído" (Spanner, CockroachDB, DSQL como bancos). Aqui só o uso para DR e o custo geográfico; linkar para o produto.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| DynamoDB MRSC | What's New 30/06/2025 e 23/09/2026 | Ver estado do mundo. | Lido |
| Spanner edições | Série 17 | Multi-região só no Enterprise Plus, 99,999%. | Lido (série 17) |
| Aurora DSQL multi-região | [Aurora DSQL paper](https://brooker.co.za/blog/2026/07/19/dsql-paper.html), Brooker, 19/07/2026 | Só o título. | Não lido |
| Quórum | [Quorum Availability](https://brooker.co.za/blog/2021/01/06/quorum-availability.html), Brooker, 06/01/2021 | Só o título. | Não lido |

---

## 9. Failover de tráfego: DNS, health check e as armadilhas (S+)

**Pergunta central:** quando você decide mudar de região, quanto tempo leva até o último cliente seguir, e a região de destino aguenta a carga quando ele chegar?

**Armadilhas prováveis:**
- TTL baixo não garante nada: resolvedores e clientes guardam o endereço além do TTL (**não verificado nesta rodada**; buscar fonte).
- Health check que mede a coisa errada (a página inicial responde, o pagamento não) ou que oscila (NLB em out/2025).
- Mandar 100% para a região de destino e derrubá-la: o exemplo de 1.200 QPS do SRE Book; Slack devolve tráfego "as little as 1%" por vez.
- Failover que depende do plano de controle (artigo 6).

**Número:** meta do Slack de tirar o tráfego de uma zona em 5 minutos; capacidade de reserva na região de destino.

**Sobreposição:** série 3, "Load Balancing" e "Service Discovery" (não escritos). Lá o balanceamento normal; aqui a troca de região.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Cascata no failover | [SRE Book cap. 22](https://sre.google/sre-book/addressing-cascading-failures/), Mike Ulrich | "requests to cluster A increase to 1,200 QPS"; load shedding. | Lido |
| Interruptores do ARC | Whitepaper de DR; [ARC](https://docs.aws.amazon.com/r53recovery/latest/dg/what-is-route53-recovery.html) | Health checks como "on/off switches" por API de plano de dados. | Lido |
| Region switch | What's New 01/08/2025 | Ver estado do mundo. | Lido |
| Netflix Nimble | [Project Nimble](https://netflixtechblog.com/project-nimble-region-evacuation-reimagined-d0d0568254d4) | Secundária (opensource.com, 2018): evacuação de região de 45 para 7 minutos. | Recusado (não usar o número) |

---

## 10. Células e raio de impacto (Staff)

**Pergunta central:** se algo vai dar errado, quantos clientes você aceita que sintam, e como o desenho garante esse teto?

**Armadilhas prováveis:**
- Célula que compartilha banco, fila ou configuração global: o isolamento vira desenho de slide.
- Roteador de células inteligente demais: "the routing layer must remain as simple and horizontally scalable as possible".
- Deploy que chega a todas as células ao mesmo tempo anula a célula (Cloudflare, Google, CrowdStrike).
- Termo: as fontes da AWS dizem "scope of impact", não "blast radius"; no texto, "raio de impacto" com explicação.

**Número:** 10 células, 90% intactos; shuffle sharding com 8 trabalhadores e pares: 28 combinações, impacto de 1/28; Route 53 com 2.048 servidores virtuais e 730 bilhões de combinações. Roblox com mais de 70% do tráfego em células.

**Sobreposição:** **série 18, Multi-tenancy** (roteiro a criar): silo, pool e vizinho barulhento. Fronteira proposta: a 18 fica com **o cliente como unidade de isolamento e custo**; esta, com **a célula como unidade de falha e de deploy**, e linka a 18 para "qual cliente vai em qual célula".

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Células | [Reducing the Scope of Impact with Cell-Based Architecture](https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/), AWS, 20/09/2023 | Definição de célula, roteador, 10 células e 90%. | Lido |
| Shuffle sharding | [Workload isolation using shuffle-sharding](https://builder.aws.com/content/3F06NpJ8YeoIGP8VHTw4n81pFn8/), Colm MacCárthaigh, 05/12/2019 | 28 combinações, 1/28, "7 times better"; Route 53. | Lido |
| Slack | [Slack's Migration to a Cellular Architecture](https://slack.engineering/slacks-migration-to-a-cellular-architecture/), Cooper Bethea, 22/08/2023 | Origem: falha de rede numa zona em 30/06/2021; meta de 5 min; devolver 1%. | Lido |
| Roblox | [Making Roblox's infrastructure efficient and resilient](https://about.roblox.com/newsroom/2023/12/making-robloxs-infrastructure-efficient-resilient), Sturman, Ross, Wolf, 07/12/2023 | Células após a queda de 73 h de 2021; "fail over nearly instantaneously rather than over several hours"; >70% do tráfego. | Lido |
| DoorDash | "Staying in the zone" | Pela busca: células por zona com Envoy, motivo principal custo entre zonas. | Recusado |

---

## 11. Brasil: São Paulo, Virgínia e onde o dado pode morar (S+)

**Pergunta central:** com uma região de cada nuvem no Brasil, qual é a sua segunda região, quanto ela custa em latência e em dinheiro, e o que muda quando o dado sai do país?

**Armadilhas prováveis:**
- Achar que existe "outra região no Brasil" na AWS ou no Google: não existe (11/12/2026). No Azure, Brazil Southeast é restrita e o par de Brazil South fica no Texas.
- Ligar replicação geográfica padrão (GRS do Azure, réplica em `us-east-1`) sem perguntar ao jurídico sobre transferência internacional.
- Usar `us-east-1` como DR de São Paulo sem notar que é a região dos planos de controle globais e a de maior histórico de grandes eventos públicos (análise própria; contar só eventos com postmortem).
- Esquecer a opção de outro provedor no Brasil ou de Santiago: trocar dependência de região por dependência de fornecedor (análise própria).
- Não dar aconselhamento jurídico: o artigo diz onde perguntar, não o que a lei permite.

**Número:** 115 ms SP–Virgínia; preços SP perto do dobro; DynamoDB MRSC fora de `sa-east-1`; a única queda de zona com relatório público da AWS em `sa-east-1` (17/12/2013).

**Sobreposição:** `subir-na-nuvem-pela-primeira-vez` já discute "hospedar em São Paulo?" (latência app–banco, preço). Linkar; este artigo trata **a segunda região** e a residência de dados.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Regiões | Estado do mundo | AWS, Google, Azure. | Lido |
| `sa-east-1` 2013 | [AWS, message/656481](https://aws.amazon.com/message/656481/), 20/12/2013 | Falha de subestação derrubou uma zona em 17/12/2013; erro de configuração de rede "resulted in degraded Internet connectivity for both SA-EAST-1 Availability Zones" por 20 minutos. Duração total não informada. | Lido |
| Outras quedas em `sa-east-1` | Agregadores de terceiros (mar e mai/2025) | Sem post-event summary da AWS. | Não usar |
| ANPD | Resolução CD/ANPD nº 19/2024 | Ver estado do mundo. | Abstract |
| Setor financeiro (Bacen) | Resolução CMN 4.893/2021 (nuvem para instituições financeiras) | Não pesquisada. | Não lido |

---

## 12. Game day e teste de DR: provar antes do dia (S+)

**Pergunta central:** quando foi a última vez que vocês restauraram, trocaram de região ou desligaram uma dependência de propósito, e o que deu errado?

**Armadilhas prováveis:**
- Teste que só prova o caminho feliz num ambiente que não se parece com produção.
- Testar a tecnologia e esquecer pessoas, permissões, comunicação e fornecedores (DiRT inclui processos e pessoas).
- Plano escrito há dois anos: "Recovery paths that are tested often are the only ones that work in practice" (REL13-BP03); "the only error recovery that works is the path you test frequently" (whitepaper de DR).
- Ninguém dono do teste de restauração (GitLab 2017).

**Número:** frequência (a cada seis meses, Azure); tempo medido de restauração contra o RTO prometido.

**Sobreposição:** `redis-postmortems-que-ensinam` já define game day e cita REL12-BP05. Linkar a definição; este artigo trata **o teste de DR de ponta a ponta** (região, restauração, pessoas) e o calendário.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| DiRT | [Building resilient systems to weather the unexpected](https://cloud.google.com/blog/products/management-tools/sre-principles-in-practice-for-business-continuity), Ben Treynor, 10/06/2020 | "a regular, coordinated set of both real and fictitious incidents and outages across the company to test everything from our technical systems to processes and people."; "panic is optional". | Lido |
| DiRT original | [Weathering the Unexpected](https://queue.acm.org/detail.cfm?id=2371516), Kripa Krishnan, ACM Queue, 2012 | Pela busca: começar simples, testar continuamente, processos e comunicação esquecidos. | Recusado (Abstract por busca) |
| Teste | [REL13-BP03](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp03.html), [whitepaper, testing](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/testing-disaster-recovery.html) | Citações acima. | Lido |
| Drills em produção | Azure WAF RE:09 | "production drills are the only way to verify that your plan meets RTO and RPO targets in real conditions." | Lido |
| Game day | [REL12-BP05](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel_testing_resiliency_game_days_resiliency.html) | Ensaio de resposta a falha. | Lido (série 14) |

---

## 13. Como planos de DR falham (Staff)

**Pergunta central:** nos grandes incidentes públicos, o que de fato falhou: a região, ou o plano, as dependências e a mudança que foi para todo lugar?

**Armadilhas prováveis (padrões dos casos):**
- **Falha correlacionada por mudança global**, contra a qual multi-região não protege: Cloudflare 2019 e 2025, Fastly 2021, Google Cloud 2025 ("this metadata was replicated globally within seconds"), CrowdStrike 2024, Azure Front Door 2025. A defesa é deploy em ondas e validação de configuração, não outra região.
- Ferramenta de recuperação que depende do que caiu (status pages, Cognito, ferramentas internas da Meta).
- Backup que falhava em silêncio (GitLab) ou no mesmo prédio (OVH).
- Recuperação que exige ação manual por máquina (CrowdStrike, chaves do BitLocker).
- Religar tudo de uma vez (Meta 2021; efeito manada do Google 2025).
- Região que cai por um prédio: Google Paris 2023, Spanner regional com 2 de 3 réplicas no mesmo prédio por erro de configuração.

**Sobreposição:** `redis-postmortems-que-ensinam` (Redis), série 13 "Postmortems em bloco" (AWS 2025, Cloudflare 2025, GitHub 2018, Roblox 2021). Este artigo usa **só o ângulo de DR e escopo de falha**; citar o caso e linkar onde já foi contado.

Fontes: seção "Casos reais verificados".

---

## 14. Como decidir: o plano de DR de uma página (Staff)

**Pergunta central:** que perguntas, com número e dono, levam do "precisamos de multi-região?" a um plano que o negócio entende e o time consegue testar?

**Armadilhas prováveis:** plano que é diagrama sem dono; meta sem orçamento; multi-região decidida antes de RPO e RTO por capacidade; nenhum sinal de revisão.

**Conteúdo:** síntese dos artigos 1 a 13 em uma página (capacidades, RPO e RTO, degrau, dependências por plano, teste e calendário, sinal de troca de degrau). Fontes: Multi-Region Fundamentals (três motivos), REL13 completo, Azure RE:09, Calculus.

---

## Caso do autor

O autor confirmou em 2026-12-11 que não passou por recuperação de desastre nem por troca de região. A série não tem caso em primeira pessoa: os artigos usam só postmortems públicos e cenários marcados como hipotéticos.

## Casos reais verificados

Selo da fonte primária. Datas no fuso da fonte.

| Caso | Fonte (link, autor, data) | Fatos e números | Selo | Artigos |
|---|---|---|---|---|
| **AWS `us-east-1`, 19 e 20/10/2025** | [Summary of the Amazon DynamoDB Service Disruption](https://aws.amazon.com/message/101925/), AWS (data da página não exibida) | Corrida latente entre automações de DNS deixou vazio o registro do endpoint regional do DynamoDB; evento de 23:48 PDT de 19/10 a 14:20 PDT de 20/10 (~14h32); DynamoDB fora até 02:40; lançamentos do EC2 até 13:50; NLB de 05:30 a 14:09. "IAM's impairment during this period caused Redshift to be unable to execute these queries"; global tables acessíveis nas outras regiões, réplicas "fully caught up by 2:32 AM"; Support Center "successfully failed over to another region as designed", mas um subsistema de conta ainda bloqueou usuários. | Lido (e Lido série 13) | 6, 7, 11, 13 |
| **AWS `us-east-1`, 07/12/2021** | [message/12721](https://aws.amazon.com/message/12721/), AWS, 10/12/2021 | Escalonamento automático disparou comportamento inesperado de clientes da rede interna; ~6h52 na rede, caudas até ~11 h. Monitoramento interno afetado; Service Health Dashboard atualizado só às 8:22 (quase 1 h depois); suporte prejudicado. | Lido | 6, 13 |
| **AWS S3 `us-east-1`, 28/02/2017** | [message/41926](https://aws.amazon.com/message/41926/), AWS | Parâmetro digitado errado removeu servidores demais; ~4h17. SHD dependia do S3; "we have not completely restarted the index subsystem or the placement subsystem in our larger regions for many years." | Lido | 6, 12, 13 |
| **AWS Kinesis `us-east-1`, 25/11/2020** | [message/11201](https://aws.amazon.com/message/11201/), AWS | Capacidade nova estourou o limite de threads do SO; ~17 h; Cognito e CloudWatch afetados; SHD não atualizava por depender do Cognito. | Lido | 6, 13 |
| **AWS `sa-east-1`, 17/12/2013** | [message/656481](https://aws.amazon.com/message/656481/), 20/12/2013 | Uma zona sem energia; 20 min de conectividade degradada nas duas zonas da época. | Lido | 11 |
| **Google Cloud, global, 12/06/2025** | [Incidente ow5i3PPK96RduMcb1SsW](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW), Google, relatório de 13/06/2025 | Política com campos em branco, replicada globalmente, derrubou o Service Control por ponteiro nulo; 10:51 a 18:18 PDT (~7h27), `us-central1` mais lenta. Código sem tratamento de erro "nor was it feature flag protected"; efeito manada no reinício; primeiro aviso ~1 h depois porque a infraestrutura de status caiu junto. | Lido | 2, 10, 13 |
| **Google Cloud Paris (`europe-west9`), 25 e 26/04/2023** | [Incidente dS9ps52MUnxQfyDGPfkY](https://status.cloud.google.com/incidents/dS9ps52MUnxQfyDGPfkY), relatório final 23/06/2023 | Vazamento de água do resfriamento chegou a sala de UPS e causou incêndio; desligamento levou a "a shutdown of multiple zones"; Spanner regional com 2 de 3 réplicas no mesmo prédio por erro de configuração; ~27 h; zona `-a` fora por semanas, 42% de instâncias e volumes restaurados. "Customers are advised to failover to other regions". | Lido | 3, 4, 11, 13 |
| **Azure Front Door, global, 29 e 30/10/2025** | [PIR YKYN-BWZ](https://azure.status.microsoft/en-us/status/history/?trackingId=YKYN-BWZ), Microsoft (data de publicação não capturada) | 15:41 UTC a 00:05 UTC (~8h24); metadados incompatíveis entre duas versões do plano de controle expuseram bug no plano de dados; crash ~5 min após o deploy passou pelas salvaguardas; o portal do Azure saiu do AFD pelo processo padrão às 17:26 UTC, partes sem fallback. O PIR **não** diz que a validação foi contornada (isso foi em outro incidente, 09/10, QNBQ-5W8). | Lido | 6, 10, 13 |
| **Cloudflare, 02/07/2019** | [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/), John Graham-Cumming, 12/07/2019 | Regex com backtracking no WAF esgotou CPU no mundo; 27 min. "The SOP for a rule change specifically allows it to be pushed globally."; mecanismo de bypass "that wasn't frequently used". | Lido | 10, 12, 13 |
| **Cloudflare, 18/11/2025** | [Cloudflare outage on November 18, 2025](https://blog.cloudflare.com/18-november-2025-outage/), Matthew Prince, 18/11/2025 | Mudança de permissão no ClickHouse dobrou o arquivo de features do Bot Management, propagado a toda a rede; 11:20 a 17:06 UTC; página de status caiu por coincidência; "worst outage since 2019". | Lido (e Lido séries 13 e 15) | 10, 13 |
| **Cloudflare, 12/06/2025** | [Cloudflare service outage June 12, 2025](https://blog.cloudflare.com/cloudflare-service-outage-june-12-2025/), 12/06/2025 | Armazenamento do Workers KV "backed by a third-party cloud provider" falhou; Access, WARP e Gateway caíram por dependência; ~2h30 (o post diz 2h28, a linha do tempo dá 2h36). O post **não nomeia** o provedor; ligar ao Google é inferência pela data. | Lido | 6, 13 |
| **Fastly, 08/06/2021** | [Summary of June 8 outage](https://www.fastly.com/blog/summary-of-june-8-outage), Nick Rockwell, 08/06/2021 | Bug de deploy de 12/05 disparado por configuração válida de um cliente; "85% of our network to return errors"; detectado em 1 min; 95% normal em 49 min. | Lido | 10, 13 |
| **CrowdStrike, 19/07/2024** | [Remediation hub e PIR](https://www.crowdstrike.com/falcon-content-update-remediation-and-guidance-hub/) (updates 24/07/2024); RCA executivo (PDF, 06/08/2024); [Microsoft, David Weston, 20/07/2024](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/) | Update publicado 04:09 UTC, revertido 05:27 UTC; "The sensor expected 20 input fields, while the update provided 21"; 8,5 milhões de dispositivos Windows ("less than one percent"); BitLocker pedia chave de recuperação; ~99% dos sensores online só em 29/07. Correção: anéis de deploy e controle do cliente. | Lido (RCA: PDF inteiro) | 3, 10, 13 |
| **OVHcloud Strasbourg, 10/03/2021** | [Comunicado OVH](https://community.ovhcloud.com/t/incendie-sur-notre-site-de-strasbourg/22111), 10/03/2021 | Incêndio a partir de 00h47 numa sala do SBG2; "À 4h09, le feu a détruit SBG2". | Lido | 3, 13 |
| OVH, detalhes | Tweet de Octave Klaba, 10/03/2021; relatório BEA-RI MTE-BEARI-2022-005, 24/05/2022; Tribunal de Commerce de Lille, 26/01/2023 e 16/03/2023 (imprensa: Le Monde Informatique, Clubic, DCD, JDN) | SBG2 destruído, parte do SBG1 destruída; causa sem conclusão definitiva; OVH condenada porque backups ficavam no mesmo prédio, sem o isolamento prometido; valores divergentes; recurso em Douai sem desfecho confirmado. | Abstract | 3, 13 |
| **GitLab, 31/01/2017** | [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/), 10/02/2017 | ~18 h fora; ~6 h de dados perdidos (~5.000 projetos, 5.000 comentários, 700 contas); pg_dump 9.2 contra PG 9.6 "failed silently"; e-mails de alerta barrados por DMARC; replicação "primarily used for failover purposes and not for disaster recovery". A frase "5 backup techniques" **não está** no postmortem final. | Lido (e Lido série 17) | 3, 12, 13 |
| **Atlassian, 05 a 18/04/2022** | [Post-incident review](https://www.atlassian.com/blog/it-teams/post-incident-review-april-2022-outage), Sri Viswanath, 29/04/2022 | Script de exclusão recebeu IDs de sites em vez de apps; 883 sites de 775 clientes; até 14 dias. Sabiam restaurar um cliente ou o ambiente todo, não "a large subset of customers into our existing ... environment"; perda limitada a 5 min antes da exclusão. | Lido | 1, 3, 13 |
| **Meta, 04/10/2021** | [Outage](https://engineering.fb.com/2021/10/04/networking-traffic/outage/) e [details](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/), Santosh Janardhan, 04 e 05/10/2021 | Comando de checagem derrubou todo o backbone; DNS retirou anúncios BGP; ferramentas internas caíram; religar tudo de uma vez arriscava elétrica e caches; acesso físico lento. Duração **não** está nos posts (~6 h só pela imprensa). | Lido | 6, 9, 13 |
| **Slack, 30/06/2021 e células** | Ver artigo 10 | | Lido | 5, 9, 10 |
| **Roblox, out/2021 e células** | Ver artigo 10; [Return to Service](https://about.roblox.com/newsroom/2022/01/roblox-return-to-service-10-28-10-31-2021/) | 73 h. | Lido (e série 13) | 10 |
| **GitHub, 21/10/2018** | Ver artigo 7 | | Lido (séries 13 e 17) | 7, 9 |

**Descartados ou pendentes:** Netflix (ativo-ativo, Chaos Kong, Nimble) e DoorDash recusaram a ferramenta; quedas de `sa-east-1` em 2025 só em agregadores; nenhum postmortem público de empresa brasileira sobre região ou DR foi encontrado.

## Fronteiras com outras séries

| Série / artigo | O que fica lá | O que fica aqui |
|---|---|---|
| 17, "Backup, PITR e o RPO que você promete" | Mecânica por banco (WAL, PITR, pgBackRest, RDS), GitLab em detalhe | Taxonomia de ameaças, desenho entre mecanismos, restauração em escala (Atlassian) |
| 17, "Banco gerenciado" e "Sharding, parte 2" | Fatura do banco; SQL distribuído como produto | Uso de Aurora Global, MRSC e Spanner só para DR e o custo geográfico |
| 15, `subir-na-nuvem-pela-primeira-vez` | Hospedar em SP ou fora, Multi-AZ como primeira redundância, multi-região como raro | A segunda região, residência de dados, quando o raro vale |
| 15, `gerenciado-autogerenciado-ou-serverless` | Quem opera e quanto custa (Multi-AZ, Patroni) | O que o gerenciado promete entre regiões e o que fica com você |
| 14, `redis-quando-cai` e `redis-postmortems-que-ensinam` | Durabilidade e failover do Redis; definição de game day | Teste de DR de ponta a ponta; Redis só como exemplo de dado efêmero |
| 12, `do-enunciado-aos-requisitos`, `simulacao-comentada`, `consistencia-por-operacao`, `estimativa-de-guardanapo` | RPO e RTO como requisito de entrevista; ativo-passivo num caso; consenso por operação; latências | O método por capacidade, a escada completa e os casos |
| 13, postmortems em bloco | Casos como lição de projeto de cada sistema | Os mesmos casos só pelo ângulo de escopo de falha e plano de recuperação |
| 2, "Replicação" e "CAP" (não escritos) | Conceito | Geografia: atraso entre continentes, fencing, reconciliação |
| 3, "Engenharia de resiliência" (não escrito) | Resiliência dentro de uma região (timeouts, bulkhead, circuit breaker, caos) | Falha de região, de plano de controle e teste de DR. **Risco de sobreposição alto em estabilidade estática e células; decidir com o autor.** |
| 10, Entrega segura | Canário, rollback, deploy em ondas | Citar ondas como a defesa contra falha global; não ensinar a técnica |
| 18, Multi-tenancy (roteiro a criar) | Cliente como unidade de isolamento e custo, silo e pool | Célula como unidade de falha e deploy |

## Análise crítica: onde a sabedoria convencional está errada ou velha em 2026

- **"Multi-região é o próximo passo natural da maturidade" está errado.** A própria AWS diz que a maioria cumpre a meta numa região com várias zonas e que multi-região mal feita reduz a disponibilidade (Multi-Region Fundamentals, lido). Brooker (lido): redundância que custa mais do que dá. **Análise própria:** o degrau certo para a maioria dos leitores é uma região bem feita, com backup restaurado e dependências mapeadas.
- **Os grandes incidentes de 2019 a 2025 não foram perda de região.** Cloudflare (2019, 2025), Fastly (2021), Google (2025), CrowdStrike (2024) e Azure Front Door (2025) foram mudança de configuração ou de software propagada para todo lugar. Multi-região não ajuda aí; ondas de deploy, validação de configuração e células ajudam. Perdas físicas (OVH 2021, Google Paris 2023) existem, mas são as raras.
- **"Estou em São Paulo, a queda de `us-east-1` não me pega" é otimista.** Planos de controle globais moram em `us-east-1` (Fault Isolation Boundaries, lido), e o postmortem de out/2025 relata efeito de IAM fora da região (conferir no original).
- **"Réplica é DR" segue sendo o erro mais caro.** GitLab, Atlassian, OVH e o SRE Book apontam o mesmo: a pergunta é "restaurei, quanto tempo levou, em que granularidade?".
- **As faixas de RPO e RTO por estratégia são ordem de grandeza, não promessa.** O whitepaper de DR as põe só numa figura; o REL13-BP02 dá faixas vagas ("minutes", "tens of minutes"). O número real sai do teste.
- **"RTO baixo é questão de automação" é meia verdade.** A AWS recomenda iniciar o failover manualmente e automatizar os passos; a decisão de sair de uma região é de negócio e precisa de dono (análise própria apoiada no whitepaper).
- **O Brasil tem um problema próprio que os guias ignoram.** Uma região por nuvem, par do Azure no Texas, MRSC sem São Paulo, latência de 100 ms ou mais e preço perto do dobro. Os guias em inglês pressupõem duas regiões no mesmo país. **Análise própria:** a série precisa encarar isso com número, sem pânico e sem aconselhamento jurídico.
- **Fontes secundárias citam números que as primárias não têm.** "5 backup techniques" (GitLab), "6 horas" (Meta), "7 minutos" (Netflix Nimble), "Google Cloud" no incidente da Cloudflare de junho de 2025. Não usar.
- **Limites desta curadoria:** leitura por agentes com resumidor; Netflix, DoorDash e ACM Queue recusaram; OVH só por imprensa; preços de transferência entre regiões e de região em espera não pesquisados; LGPD e Bacen só no nível de busca.

## Pendências de leitura antes de escrever

1. Conferir palavra por palavra todas as citações marcadas como vindas de resumidor (Builders' Library, postmortems).
2. AWS out/2025: confirmar no original o impacto de IAM e de login fora de `us-east-1` e a data de publicação.
3. ~~Região da AWS no Chile: código e data de GA.~~ Resolvido em 19/12/2026 (ver estado do mundo).
4. Preços: transferência entre regiões (SP–Virgínia), região em espera de referência, Aurora Global e DynamoDB global tables em `sa-east-1`.
5. Comportamento de cache de DNS além do TTL (fonte primária).
6. OVH: PDF do BEA-RI e texto das sentenças; desfecho em Douai.
7. LGPD: ler a Resolução CD/ANPD nº 19/2024 no DOU; Resolução CMN 4.893/2021 para o setor financeiro, só no nível de "existe regra".
8. Netflix e DoorDash: buscar fonte que a ferramenta consiga ler (palestra, paper) sem contornar o bloqueio.
9. Frase literal de definição de estabilidade estática e data do blog do Route 53.
10. Paper do Aurora DSQL (Brooker, 19/07/2026) para o artigo 8.
