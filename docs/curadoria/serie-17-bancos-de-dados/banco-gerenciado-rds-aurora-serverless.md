# Banco gerenciado: RDS, Aurora, serverless e a conta (série 17)

Dossiê de apoio ao artigo `src/content/blog/banco-gerenciado-rds-aurora-serverless.mdx`. Complementa a seção 15 de `00-referencias.md`. Pesquisa em 19/12/2026. Preços da AWS pela Price List API oficial (AmazonRDS, publicação de **18/12/2026**; AWSDataTransfer, 16/12/2026), us-east-1 e sa-east-1, sob demanda, sem impostos, 730 h/mês. Google e PlanetScale, Neon e Supabase pelas páginas oficiais lidas em 19/12/2026; Azure pela Retail Prices API na mesma data.

Selos: **Lido** (página aberta e lida nas partes usadas), **Abstract** (só resumo, trecho de busca ou leitura parcial), **Não lido**, **Lido (00-referencias)** e **Lido (série 15)** (lidos em rodada anterior, não relidos).

Fronteiras: a decisão geral "gerenciado, autogerenciado ou serverless" (quatro parcelas, frota grande, 37signals, Savings Plans, ponto de empate do serverless, tempo de retomada da pausa) está em `gerenciado-autogerenciado-ou-serverless` (série 15) e **não se repete**: o artigo linka. Multi-AZ como conceito, PITR e restauração ficam em `backup-pitr-e-o-rpo-que-voce-promete`; réplica, pooler, RDS Proxy e wraparound em `escalar-o-relacional`; DSQL, Spanner e CockroachDB em `sharding-parte-2-sql-distribuido`; Jepsen do RDS em `isolamento-e-anomalias`. Aqui fica só a fatura do banco e o que o gerenciado não faz por você.

## Fontes

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Preços RDS e Aurora (us-east-1) | [Price List API AmazonRDS us-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonRDS/current/us-east-1/index.csv), publicação 18/12/2026 | `db.r7g.large` PG 0,239/h (Multi-AZ 0,478); Aurora PG 0,276/h, I/O-Optimized 0,359/h; Aurora armazenamento 0,10/GB-mês, I/O 0,20 por milhão; I/O-Optimized 0,225/GB-mês; Serverless v2 0,12/ACU-h (I/O-Opt 0,16); gp3 0,115/GB-mês (Multi-AZ 0,23; Multi-AZ cluster 0,345); IOPS gp3 extra 0,02/IOPS-mês (Multi-AZ 0,04); throughput gp3 0,08/MiBps-mês; io2 0,125/GB-mês e 0,10/IOPS-mês (Multi-AZ 0,25 e 0,20); backup excedente RDS 0,095, Aurora 0,021/GB-mês; RDS Proxy 0,015/vCPU-h; Multi-AZ DB cluster `db.r6gd.large` 0,722/h; reserva 1 ano sem adiantamento: RDS r7g.large 0,1841 (Multi-AZ 0,3682), Aurora 0,2128; `db.t4g.micro` 0,016/h, `db.t4g.medium` Multi-AZ 0,129/h. | Lido |
| Extended Support (preço) | mesma API | RDS e Aurora PG 11 a 13: US$ 0,10/vCPU-h anos 1 e 2, 0,20 ano 3. Aurora Serverless v2: 0,085/ACU-h (anos 1 e 2), 0,17 (ano 3), já listado para PG 13, 14 e 15. Preço do RDS PG 14 por vCPU **ainda não aparece** na lista de 18/12/2026. | Lido |
| Preços São Paulo | [Price List API AmazonRDS sa-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonRDS/current/sa-east-1/index.csv), 18/12/2026 | RDS r7g.large 0,38001/h (Multi-AZ 0,76002); gp3 0,219 (Multi-AZ 0,438); Aurora r7g.large 0,43884/h (I/O-Opt 0,57081); armazenamento 0,19 (I/O-Opt 0,428); I/O 0,28 por milhão; Serverless v2 0,25/ACU-h; backup excedente RDS 0,095, Aurora 0,037. | Lido |
| Transferência entre zonas | [Price List API AWSDataTransfer](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSDataTransfer/current/us-east-1/index.csv), 16/12/2026 | "regional data transfer - in/out/between EC2 AZs" US$ 0,010/GB. Há linhas `xAZ-In`/`xAZ-Out` a US$ 0,00 com vigência 01/12/2026; não encontrei anúncio de fim da cobrança entre zonas, então o artigo usa 0,01. | Lido (interpretação das linhas a 0,00: não verificado) |
| Armazenamento Aurora e I/O-Optimized | [Amazon Aurora storage](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html) | Volume do cluster em 3 AZs, independente do número de instâncias; nova instância não copia dados; I/O-Optimized "can reduce your costs when your I/O spending is 25% or more"; troca Standard → I/O-Optimized "once every 30 days", volta a qualquer momento; sem parada em instâncias não NVMe; até 256 TiB; espaço liberado ao dropar tabela. | Lido |
| Alta disponibilidade Aurora | [High availability for Amazon Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html) | Seis nós de armazenamento; até 15 réplicas; failover com réplica "typically restored in less than 60 seconds, and often less than 30 seconds"; sem réplica, recuperação do host "typically takes less than 10 minutes"; RDS Proxy reduz failover em até 66%. | Lido |
| Failover RDS Multi-AZ | [Failing over a Multi-AZ DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html); [Multi-AZ DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html) | "Failover times are typically 60–120 seconds"; troca de DNS; JVM com TTL até 60 s; a espera "can't ... serve read traffic". | Lido |
| Multi-AZ DB cluster | [Multi-AZ DB cluster deployments](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html) | Escritor + 2 leitores em 3 AZs, semissíncrono, leitores servem leitura; só classes com disco local (`db.r6gd`, `db.m6gd`, `db.r8gd` e outras); failover depende do atraso do leitor; controle de fluxo freia escrita se atraso > 2 min; tempo de failover depende do atraso do leitor de menor atraso; existe página de upgrade de versão do motor no próprio cluster. A [página do Multi-AZ](https://aws.amazon.com/rds/features/multi-az/) dá failover "typically under 35 seconds" (cluster) e "within one to two minutes" (instância) (lida em 19/12/2026). | Lido |
| Serverless v2 | [How Aurora serverless works](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.how-it-works.html) | ACU ~2 GiB; faixa **0 a 384 ACU** (plataforma 4; PG 14.23+, 15.18+, 16.14+, 17.10+, 18.4+), 0 a 256 nas versões anteriores; incrementos a partir de 0,5 ACU, maiores quanto maior a capacidade; recomenda mínimo que segure o *working set* no buffer pool; leitores nos níveis de promoção 0 e 1 acompanham o escritor; 2 a 15 escalam sozinhos e podem estar pequenos ao virar escritor; `max_connections` fixado pela capacidade máxima. | Lido |
| Pausa do Serverless | [auto-pause](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html) | ~15 s para retomar; 30 s ou mais após um dia parado; conexões e RDS Proxy impedem a pausa. | Lido (série 15) |
| Janela de manutenção | [Maintaining a DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html) | Janela semanal de 30 min; atualizações obrigatórias têm data e, depois dela, são aplicadas mesmo que você mude a janela; em Multi-AZ, SO na espera primeiro e failover; upgrade de motor em Multi-AZ para as duas instâncias ao mesmo tempo; atualizações de SO levam ~10 min; São Paulo: bloco 00:00–08:00 UTC. | Lido |
| Calendário RDS PG | [Release calendar RDS for PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/PostgreSQLReleaseNotes/postgresql-release-calendar.html) | PG 13: fim do padrão 28/02/2026, suporte estendido até 28/02/2029; PG 14: fim do padrão **28/02/2027**, ano 3 em 01/03/2029; PG 18 no RDS desde 14/11/2025; nova major "within 30 days" da primeira minor (o 19 ainda não está listado em 19/12/2026). | Lido |
| Cobrança do Extended Support | [Extended Support charges](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/extended-support-charges.html) | Vale para a espera do Multi-AZ; para ao atualizar ou apagar; desativar a inscrição numa versão já vencida dispara upgrade automático que "can start immediately". Réplicas de leitura não são citadas aqui, mas a [página de preços do RDS PostgreSQL](https://aws.amazon.com/rds/postgresql/pricing/) diz que a cobrança vale para todas as instâncias do Multi-AZ (inclusive as duas esperas legíveis do Multi-AZ em cluster) e para qualquer réplica de leitura numa versão vencida (relido em 19/12/2026). | Lido |
| Blue/green | [Overview](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments-overview.html); [Limitations](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments-considerations.html) | Troca "typically under a minute"; PG usa replicação lógica em certos casos (major); DDL e DCL no azul degradam a replicação e obrigam a recriar; apply single-threaded pode não acompanhar escrita alta; sequências sincronizadas na troca; large objects novos quebram; tabela sem PK não aceita UPDATE/DELETE; **histórico de PITR não passa para o verde**; `pg_partman` e `pg_cron` desligados; **Multi-AZ DB cluster não é suportado**; tabela sem PK pode usar `REPLICA IDENTITY FULL`, com custo; DMS sugerido para escrita alta. | Lido |
| gp3, io2 e volumes | [RDS DB instance storage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html) | PG gp3: 20–399 GiB com 3.000 IOPS e 125 MiB/s, sem provisionar; ≥400 GiB 12.000 IOPS e 500 MiB/s, provisionável até 64.000; io2 até 256.000 IOPS; passar de 1 para 4 volumes copia dados, consome IOPS e "take several hours"; io provisionado é cobrado usando ou não; inicialização de volume a até 4 TiB/h. | Lido |
| Google Cloud SQL | [Cloud SQL pricing](https://cloud.google.com/sql/pricing) | Iowa, Enterprise: 0,0413/vCPU-h e 0,007/GiB-h; HA o dobro; SSD ~0,17/GiB-mês (HA o dobro); extended support 0,07/vCPU-h (HA 0,14) anos 1–2, cobrado desde 01/05/2025, sem desconto de compromisso. | Lido |
| AlloyDB | [AlloyDB pricing](https://cloud.google.com/alloydb/pricing) | Iowa: 0,06608/vCPU-h, 0,0112/GiB-h; HA usa dois nós (espera cobrada, inferido); armazenamento do cluster 0,30/GiB-mês cobrado uma vez; sem cobrança de I/O; backup 0,10. Página lida até 100 mil caracteres. | Lido (HA em dobro: inferência) |
| Azure Flexible Server | [Azure Retail Prices API](https://prices.azure.com/api/retail/prices), 19/12/2026; [HA](https://learn.microsoft.com/en-us/azure/postgresql/high-availability/concepts-high-availability) | Memory Optimized Edsv5 0,125/vCore-h (eastus); espera com a mesma VM e disco; failover 60–120 s; SLA 99,99% com zona redundante; janela de manutenção de 60 min. Disco do Flexible Server: Storage 0,115/GB-mês e Premium SSD v2 0,115/GiB-mês (Retail Prices API, relido em 19/12/2026). | Lido |
| Azure HorizonDB | [InfoQ, 04/12/2026](https://infoq.com/news/2026/12/azure-horizondb-postgresql-ga/); Retail Prices API | "recently made ... generally available", sem data de GA no texto; computação e armazenamento separados; 8 GB de memória por vCore; 128 TB; até 15 leitores; failover "under five seconds" (fornecedor). API (East US): computação 0,18266/vCore-h vigente desde 01/11/2026, armazenamento 0,25/GB-mês, backup 0,10. | Lido |
| Neon | [pricing](https://neon.com/pricing); [scale to zero](https://neon.com/docs/introduction/scale-to-zero); [branching](https://neon.com/docs/introduction/branching) | Launch 0,106/CU-h, 0,35/GB-mês, sem mínimo, até 16 CU; branches extras 1,50/mês; restauração instantânea 0,20/GB-mês; desliga após 5 min (Launch pode desligar a função); reativa "within a few hundred milliseconds" (fornecedor, sem método); branch é clone copy-on-write com dados. | Lido |
| Neon, incidentes 2025 | [An apology and a recap on May/June stability](https://neon.com/blog/an-apology-and-a-recap-on-may-june-stability); [postmortem](https://neon.com/blog/postmortem-delayed-start-compute-operations) | Maio: limites de Kubernetes e rede em us-east-1 (~12.000 bancos ativos simultâneos), ~3,5% dos bancos ativos abaixo de 99,95%; junho: branches 50× sobrecarregando o banco do plano de controle; bancos parados com scale-to-zero os mais afetados; 16 e 19/05/2025, 5,5 h somadas (postmortem, via busca). | Lido (recap); postmortem: Abstract |
| Supabase | [pricing](https://supabase.com/pricing); [branching](https://supabase.com/docs/guides/deployment/branching); [Multigres](https://supabase.com/docs/guides/database/multigres) | Pro 25/mês com 10 de crédito; XL 16 GB/4 vCPU 210/mês; disco 8 GB incluso, 0,125/GB; branch 0,01344/h, instância própria, **sem dados por padrão**; com o complemento de PITR, a opção "Include data" copia os dados de produção ([dashboard](https://supabase.com/docs/guides/deployment/branching/dashboard), lido em 19/12/2026); PITR 100/mês por 7 dias; alta disponibilidade com failover automático (Multigres) em **alfa privada**, fora do SLA. | Lido |
| PlanetScale Postgres | [pricing](https://planetscale.com/pricing); [branching](https://planetscale.com/docs/postgres/branching) | PS-5 5/mês (HA 15); PS-160 (2 vCPU, 16 GiB) HA arm 286, x86 349; Metal M-160 HA com 100 GiB 570; armazenamento e backup à parte; branch é banco isolado e cobrado, sem esquema nem dados por padrão (com dados só restaurando backup); sem deploy request no Postgres. | Lido |
| CloudNativePG | [supported releases](https://cloudnative-pg.io/docs/1.30/supported_releases); [site](https://cloudnative-pg.io/); [CNCF project page](https://www.cncf.io/projects/cloudnativepg/) | Apache 2.0 ([GitHub](https://github.com/cloudnative-pg/cloudnative-pg), conferido em 19/12/2026); 1.30 em 29/06/2026, fim ~mar/2027, PG 15 a 19; 1.31 ~dez/2026; suporte nativo ao Barman Cloud sai na 1.32 (migrar para o plugin); aceito na CNCF em 21/01/2025, **Incubating em 02/11/2026** (página da CNCF, relida em 19/12/2026; o post do blog é de 10/11). Suporte de cada minor: política diz ~6 meses, tabela mostra ~9 para a 1.30. | Lido |
| Calendário Aurora PG | [Release calendars for Aurora PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraPostgreSQLReleaseNotes/aurorapostgresql-release-calendar.html) | Mesmas datas de fim do padrão que o RDS para 13 (28/02/2026) e 14 (28/02/2027); versões menores têm data própria (17.4 até 30/11/2026; 17.7 LTS até 28/02/2030); Extended Support só para minors elegíveis (13.9 e 13.23; 14.6, demais a definir). Lido em 19/12/2026. | Lido |
| Jepsen RDS | `00-referencias` | Multi-AZ cluster com Long Fork. | Lido (00-referencias) |
| DSQL | [Release notes](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/release-notes.html) | Ver atualização em `00-referencias`; São Paulo com cluster de uma região desde 11/05/2026. | Lido |

## Casos

Cada caso responde: limite que quebrou (com número), alternativas descartadas, preço novo aceito, como provaram antes de 100%, o que mudou depois e a tradução para um time enxuto.

### Rewind, Aurora I/O-Optimized (18/10/2023)

[Lowering our AWS RDS spend using Aurora I/O-Optimized](https://rewind.com/blog/lowering-aws-rds-spend-aurora-io-optimized/), DJ Pham. **Lido.**

- Limite: ~15 bancos (Aurora PG com armazenamento padrão e RDS PG Multi-AZ com IOPS provisionado); a maior parte do custo dos Aurora era I/O. RDS ~6% da conta da empresa. Sem número de I/O.
- Alternativas: não descritas.
- Preço aceito: instância ~30% mais cara (reservas 30% maiores; "10 viram 13" é o **exemplo ilustrativo** do post, não a frota da Rewind), upgrade de 13.9 para 13.10+, troca só uma vez por mês.
- Prova: modelagem com custos e perfis reais antes; alguns bancos ficariam iguais ou mais caros e foram deixados de fora.
- Resultado: 54% e 57% nos dois primeiros, "well over a 50%" na média; o modelo subestimou porque usou preço sob demanda.
- Depois: sem post de acompanhamento.
- Tradução: fazer a conta por cluster com a fatura real, não por regra geral.

### Atlassian, Jira de RDS para Aurora (01/07/2025)

[Migrating the Jira Database Platform to AWS Aurora](https://www.atlassian.com/blog/atlassian-engineering/migrating-jira-database-platform-to-aws-aurora), Pat Rubis. **Lido.**

- Limite: ~4 milhões de bancos (um por tenant) em ~3.000 servidores, 13 regiões; no RDS só uma instância ativa (a espera ociosa); no Aurora, ~5.000 arquivos por banco × até ~4.000 bancos por cluster estourou o tempo de inicialização da réplica.
- Alternativas: não descritas.
- Preço aceito: "drenar" tenants antes de converter (pico ~90.000 migrações de banco por dia, média de pico 38.000, contra ~1.000 normais); número de instâncias "nearly triple", mas menores (`m5.4xlarge` → `r6.2xlarge`, mesma memória, menos vCPU).
- Prova: Step Functions com checagens antes, durante e depois; feature flags para trocar endpoint; troca em menos de 3 min por instância; origem mantida por um período de segurança.
- Resultado: meta de custo atingida (sem percentual), SLA de 99,95% para 99,99%, leitores escalam no horário comercial.
- Depois: só o próprio post (2025).
- Tradução: o ganho veio de usar o leitor que no RDS ficava ocioso; para um time enxuto, a pergunta é a mesma (quanto da fatura é espera que não trabalha).

### Stream, de RDS para CloudNativePG no GCP (01/12/2026)

[Navigating Unknowns While Migrating 50-ish Database Instances Online](https://getstream.io/blog/rds-to-cloudnativepg-migration/), Yanghsing Lin. **Lido.**

- Limite: migração da empresa inteira da AWS para o GCP com meta de custo; no RDS, espera que não lê, réplica extra cobrada à parte e IOPS que exigiam instância maior. ~50 instâncias, metade na casa do TB; 26 bancos e 17 TB migrados até a data do post.
- Alternativas: Cloud SQL como degrau intermediário (isolar a troca de nuvem da troca de operador); réplicas na aplicação descartadas por protótipo.
- Preço aceito: operar o CNPG com time pequeno, com CLI e skills de IA próprias; janela curta de escrita dupla na v2.
- Prova: tráfego espelhado por proxy para clusters CNPG do mesmo tamanho; testes de failover, escala, upgrade, backup e restauração; comparação de timestamps em tabelas críticas ("no lost updates on the guarded tables").
- Falhas: WAL encheu o disco durante o COPY e derrubou o CNPG; desligar o arquivamento não resolveu; v1 com 3 a 5 min de parada.
- Resultado: "saving infra cost as expected", sem número; desempenho "on par with CloudSQL".
- Depois: migração em andamento; bancos maiores ainda com incógnitas.
- Tradução: sair do gerenciado é projeto de meses com prova por espelhamento; sem time que opere, não começar.

### Neon, maio e junho de 2025 (como falha)

Ver fonte acima. Bancos com scale-to-zero dependem do plano de controle para acordar.

## Contas do artigo (conferidas duas vezes)

Cenário hipotético, us-east-1, 730 h: 500 GB de dados, 16 GiB de memória (`r7g.large`), um leitor, 140 GB de backup acima da franquia.

- RDS Multi-AZ + réplica: 348,94 + 115,00 (gp3 Multi-AZ) + 174,47 + 57,50 (réplica) + 13,30 (backup) = **709,21**.
- Aurora Standard, 200 I/O/s (525,6 mi/mês): 402,96 + 50,00 + 105,12 + 2,94 = **561,02** (I/O = 18,7%).
- Aurora Standard, 1.500 I/O/s (3.942 mi/mês): 402,96 + 50,00 + 788,40 + 2,94 = **1.244,30** (I/O = 63%).
- Aurora I/O-Optimized: 524,14 + 112,50 + 2,94 = **639,58**.
- Empate: I/O de 183,68/mês = 918 mi de I/O = ~350 I/O/s; I/O = 28,7% da fatura Standard nesse ponto.
- São Paulo (sem transferência): RDS 554,81 + 219,00 + 277,41 + 109,50 + 13,30 = **1.174,02**; Aurora Standard 200 I/O/s 640,71 + 95,00 + 147,17 + 5,18 = **888,06**; 1.500 I/O/s 640,71 + 95,00 + 1.103,76 + 5,18 = **1.844,65**; I/O-Optimized 833,38 + 214,00 + 5,18 = **1.052,56**; empate ~424 I/O/s.
- Extended Support (PG 13, anos 1 e 2): 2 vCPU × 0,10 × 730 = 146 por instância; RDS primário + espera + réplica = 438 (62% de 709,21); Aurora escritor + leitor = 292 (52% de 561,02). HorizonDB 2 vCores: 2 × 0,18266 × 730 = 266,68.
- Reserva 1 ano sem adiantamento: RDS 268,79 + 134,39 = 403,18 (contra 523,41): total ~589; Aurora 2 × 155,34 = 310,69 (contra 402,96): Standard 200 I/O/s ~469, 1.500 I/O/s ~1.152.
- Comparação 2 vCPU / 16 GiB com alta disponibilidade e 100 GB: RDS Multi-AZ ~372 (série 15); Cloud SQL Enterprise HA 284,12 + 34,00 = ~318; AlloyDB HA 454,59 + 30 = ~485; Azure Edsv5 HA 2 × 182,50 = 365 + disco; PlanetScale PS-160 HA 286 (arm) + armazenamento; Supabase XL 210 + 25 − 10 + 11,50 = ~236 sem HA; Neon 4 CU sempre ligado 309,52 + 35 = ~345.

## Análise crítica

- A AWS é a única que cobra I/O por operação no Postgres gerenciado relacional "clássico"; AlloyDB e HorizonDB copiaram o armazenamento compartilhado sem a cobrança por operação (HorizonDB: 0,18266/vCore-h na API da Azure). Isso torna o I/O-Optimized a configuração de comparação justa.
- O argumento de custo mais forte a favor do Aurora não é o armazenamento: é o leitor que também é alvo de failover, contra a espera do RDS que não lê (Atlassian e Stream dizem o mesmo por lados opostos).
- Branch com dados de produção é cópia de dado pessoal: Supabase e PlanetScale nascem sem dados; Neon nasce com. Ligação com `lgpd-na-arquitetura-real`.
- Neon e "few hundred milliseconds" é número de fornecedor sem metodologia; o incidente de 2025 mostra que o tempo de acordar depende de um plano de controle que você não vê.
- Limite desta curadoria: Atlassian e Rewind não publicam valores; Stream não publica economia; a interpretação das linhas `xAZ` a US$ 0,00 não foi confirmada; HA do AlloyDB em dobro é inferência da página.

## Pendências

1. Conferir o preço do Extended Support do RDS PG 14 quando aparecer na lista (esperado perto de 01/03/2027).
2. ~~Confirmar se réplicas de leitura do RDS pagam Extended Support~~ Resolvido em 19/12/2026: pagam (página de preços do RDS PostgreSQL). O artigo usa US$ 438/mês para primário, espera e réplica.
3. Confirmar as linhas `IntraRegion-xAZ` a US$ 0,00 na AWSDataTransfer.
4. Disco do Azure Flexible Server resolvido (0,115/GB-mês); falta confirmar a cobrança do disco da espera em HA.
