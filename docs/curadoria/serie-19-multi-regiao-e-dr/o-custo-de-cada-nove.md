# Dossiê: O custo de cada nove

Artigo: `src/content/blog/o-custo-de-cada-nove.mdx` (série "Multi-região e recuperação de desastre", item 2, Staff). Pesquisa em 19/12/2026. Complementa a seção 2 do mapa `00-referencias.md`.

Selos: **Lido** (texto aberto e lido nas partes usadas), **Abstract** (só busca ou fonte secundária), **Não lido**.

## Fontes

| Tema | Fonte | O que sustenta no artigo | Selo |
|---|---|---|---|
| Regra do nove extra, 1/N, dependências únicas, frequência × tempo, exemplo de 53 min, três alavancas, correlação nunca zero, geografia não é proxy, humano estoura o orçamento, congelar mudanças, usuário não percebe, metas internas acima do contrato | [The Calculus of Service Availability](https://sre.google/static/pdf/calculus_of.pdf), Treynor, Dahlin, Rau, Beyer, ACM Queue, mar-abr/2017 | Todas as citações do artigo; PDF baixado e extraído com `pdftotext` (19 páginas lidas inteiras). Citações literais conferidas: "critical dependencies must offer one additional 9"; "three complete outages per year that last 20 minutes each"; "In the real world, the correlation is never zero"; "geographic separation is not always a good proxy for uncorrelated failures"; "by the time you bring a human online to trigger a failover, you've likely already exceeded your error budget" | Lido (PDF inteiro) |
| SLA EC2 (instância 99,5%, região 99,99%, créditos 10/30/100%) | [Amazon Compute SLA](https://aws.amazon.com/compute/sla/), atualizado 25/05/2022 | Tabela de SLAs | Lido |
| SLA RDS Multi-AZ 99,95% (créditos 10/25/100%) | [RDS SLA](https://aws.amazon.com/rds/sla/), 22/01/2024 | Tabela; conta do pagamento | Lido |
| SLA S3 Standard 99,9% | [S3 SLA](https://aws.amazon.com/s3/sla/), 28/11/2023 | Tabela (a página expressa o compromisso só pelas faixas de crédito) | Lido |
| SLA DynamoDB 99,99% / global tables 99,999% | [DynamoDB SLA](https://aws.amazon.com/dynamodb/sla/), 14/05/2025 | Tabela; caminho degradado com nove extra | Lido |
| SLA Route 53 | [Route 53 SLA](https://aws.amazon.com/route53/sla/), 16/04/2025 | Crédito a partir de qualquer minuto abaixo de 100% (faixas 100–99,99: 10%; 99,99–99,95: 25%; abaixo: 100%); cobre só a resposta DNS das zonas hospedadas | Lido |
| Produto das dependências, SLA é piso, dependências superam o SLA, regra 4 | [Availability and Beyond, "Availability with dependencies"](https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/availability-with-dependencies.html), AWS, publicação 12/11/2021 | Conta em série e ressalva do piso | Lido |
| Redundância: fórmula, 99% → 99,99%, custo linear das cópias, retorno decrescente acima de três cópias, "optimization problem" | [Availability and Beyond, "Availability with redundancy"](https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/availability-with-redundancy.html) | Conta em paralelo (exemplo da página: 99% → 99,99%) e custo das cópias | Lido |
| Custo da disponibilidade, inovação mais lenta, 99,9 → 99,9999 com 0,1 × 0,1 | [Reliability Pillar, Availability](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/availability.html) (marcada pela AWS como "historical reference only") | Frase sobre velocidade; dito no texto como versão antiga | Lido |
| Quatro condições da redundância | [When Redundancy Actually Helps](https://brooker.co.za/blog/2019/06/20/redundancy.html), Marc Brooker, 20/06/2019 | Parafraseadas; o texto não fala em correlação | Lido |
| Maioria cumpre numa região; multi-região mal feita reduz disponibilidade; três motivos | [AWS Multi-Region Fundamentals](https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-multi-region-fundamentals/aws-multi-region-fundamentals.html), John Formento | "Most AWS users can achieve their resilience objectives for a workload in a single Region by using multiple Availability Zones"; "it's possible for the overall availability of the workload to decrease"; motivos: recuperação com tempo limitado, soberania, desempenho perto do usuário | Lido (página principal, via curl) |
| Failover RDS 60–120 s; failover em manutenção | [RDS Multi-AZ failover](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html) | Coluna de 2 min; inferência (marcada) sobre o 99,95% | Lido |
| 100× por incremento | [SRE Book cap. 3](https://sre.google/sre-book/embracing-risk/) | Custo marginal | Lido (mapa e série 12) |
| Plantão: mínimo de 8 (um local), 6 por local (dois locais), 25% | [SRE Book, Being On-Call](https://sre.google/sre-book/being-on-call/) | Custo em gente | Lido |
| AWS out/2025, Enactor redundante em três zonas | [Summary of the Amazon DynamoDB Service Disruption](https://aws.amazon.com/message/101925/) | "For resiliency, the DNS Enactor operates redundantly and fully independently in three different Availability Zones"; corrida; 23:48 PDT de 19/10 a 02:40 (DynamoDB) e 14:20 (evento) | Lido |
| Cloudflare nov/2023 | [Post mortem on the Cloudflare Control Plane and Analytics Outage](https://blog.cloudflare.com/post-mortem-on-cloudflare-control-plane-and-analytics-outage/), Matthew Prince, 04/11/2023 | Três datacenters independentes; dependências só no PDX-04; "we had never tested fully taking the entire PDX-04 facility offline"; 02/11 11:44 UTC a 04/11 04:25 UTC | Lido |
| Google Paris abr/2023 | [Incidente dS9ps52MUnxQfyDGPfkY](https://status.cloud.google.com/incidents/dS9ps52MUnxQfyDGPfkY), relatório 23/06/2023 | "two of its three replicas in two different clusters in the building that was powered down"; "shutdown of multiple zones" | Lido |
| GitHub 2018 | Lido no dossiê do artigo 1 | Só citado com link interno | Lido (artigo 1) |
| Preço RDS São Paulo | [Price List AmazonRDS sa-east-1 CSV](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonRDS/current/sa-east-1/index.csv), publicação 18/12/2026 | `db.r7g.large` PostgreSQL: 0,38001/h Single-AZ, 0,76002/h Multi-AZ (730 h: ~277 e ~555) | Lido (CSV, script) |
| Transferência SP → Virgínia | [Price List AWSDataTransfer sa-east-1 CSV](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSDataTransfer/current/sa-east-1/index.csv), publicação 16/12/2026 | "$0.138 per GB - South America (Sao Paulo) data transfer to US East (Northern Virginia)"; entrada em SP vinda da Virgínia: 0,00 | Lido (CSV, script) |
| Região em espera ~US$ 1.270/mês | `simulacao-comentada` (napkin-math, dez/2026) | Ordem de grandeza emprestada, coerente com o artigo 1 | Lido (artigo do site) |

## Contas do artigo (conferidas duas vezes)

- Noves: 99,9% = 525,6 min/ano (8h46), 43,2 min/mês; 99,95% = 262,8 (4h23), 21,6; 99,99% = 52,56, 4,32; 99,999% = 5,26, 0,43 min (26 s). Incidentes de 30 min: 17, 8, 1, 0. Falhas de 2 min: 262, 131, 26, 2.
- Pagamento: 0,9999 × 0,9995 × 0,999 × 0,999 = 0,997402 → 99,74%, ~1.365 min (~22,8 h). 52,56 → 1.365 é ~26×. Fatia por dependência: 0,005% ÷ 4 = 0,00125%; RDS 0,05% = 40×.
- Paralelo: 0,0005² × 525.600 = 0,13 min (99,99997%). Correlação 40% de 262,8 = 105,1; independente 157,7 por região, simultâneo 157,7² ÷ 525.600 = 0,05 min; trocas 3 × 10 = 30; total ≈ 135 → 99,974%. Com uma troca que falha (+120): ≈ 255 → 99,951%.
- Transferência: 900 GB × 0,138 = 124,2.

## Análise crítica

- A regra do nove extra é de 2017 e continua sem substituto melhor; o próprio texto corrige a leitura ingênua (um nove por nível de profundidade), e o artigo usa a versão precisa (1/N, dependências únicas). Marcada como marco no texto.
- O whitepaper "Availability and Beyond" (2021) contradiz em parte a leitura literal da multiplicação: SLA é piso, e cargas sobre dependências de 99,99% entregam 99,99%. O artigo usa as duas coisas juntas (a conta como ordem de grandeza, não previsão).
- A fração de 40% de causas comuns, os 10 min de troca e a troca que falha são **hipotéticos**; o artigo diz isso e manda o leitor medir no próprio histórico. Não há fonte pública confiável para a fração "típica".
- Observação para o mapa: o blog do Route 53 citado no artigo 6 fala em SLA de 100% do plano de dados; a página de SLA atual (16/04/2025) mantém crédito a partir de qualquer minuto abaixo de 100%, mas a faixa de 25% começa abaixo de 99,99%. Conferir a frase ao escrever o artigo 6.
- O preço de transferência entre regiões saindo de São Paulo (0,138/GB) é quase 7× o valor de referência do napkin-math usado em `simulacao-comentada` (0,02). Vale corrigir ou anotar naquele artigo (não editei: arquivo de outro artigo).

## Revisão 1 (19/12/2026): correções aplicadas

- **Meta da varejista (A1):** "pagar" no modo pleno passa a "perto de 99,9%" (gateway de 99,9% é o teto; produto dos pisos 99,74%). "Aceitar o pedido" a 99,99% fica com a condição escrita: piso do EC2 de região é 99,99%, igual à meta; ou a medição mostra realidade acima do SLA, ou o caminho sai de uma região só. Mesma ressalva na opção intermediária de "Do tamanho".
- **Tabelas globais do DynamoDB (A2):** [How global tables work](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html) (Lido): MREC é o padrão, "asynchronously replicates writes" com "last-writer-wins", indicado para quem "can accept a recovery point objective (RPO) greater than zero"; MRSC dá "an RPO of zero for acknowledged writes", "three participating Regions, configured as three replicas or two replicas and a witness", com latência entre regiões adicional. Texto agora diz que o modo padrão não cumpre o RPO zero do pedido pago.
- **Casos (A3, M5):** cada caso ligado à condição certa (AWS: primeira condição de Brooker; Cloudflare: modo degradado, e só o plano de controle caiu; Paris: premissa de independência, não Brooker). Paris: "duas das três" réplicas, em dois clusters do mesmo prédio. Cortada a opinião sem fonte sobre o time da AWS.
- **Conta em paralelo (M1, B1, B5):** as trocas substituem os ~158 min de causa local (não acrescentam); 263 → 135 min é "um pouco menos de meio nove" (≈0,29 nove); 99,99998%; "mais uma troca que dá errado".
- **Transferência (M2):** os US$ 1.270 já incluem ~US$ 20 a 0,02/GB; a 0,138/GB ficam ~US$ 1.375/mês (1.250 + 124) e ~US$ 16,5 mil/ano. US$ 1.270 descrito como preço genérico.
- **Gente (M3):** o salto de três para quatro noves não cria o plantão (a 99,9% ele já existe); exige plantão que age em minutos, com automação ensaiada.
- **Opção intermediária (M4):** custo de máquina com número (cópia do banco já paga, ~US$ 277/mês, só a instância) e a admissão de que o custo em gente não tem número universal.
- **Baixas:** 53 min coerente; jargão explicado (failover, RDS, Multi-AZ, Spanner, plano de controle); "capacidade" no sentido de folga trocado por "folga de máquinas"; SRE Book marcado como 2016; exceções do congelamento como no Calculus; "podem ter metas internas"; "no mundo ideal"; S3 99,9% como limite da 1ª faixa; RDS Single-AZ 99,5% → Multi-AZ 99,95%, armazenamento também dobra.
- **`simulacao-comentada.mdx` (autorizado pelo coordenador):** nota de que US$ 0,02/GB é o valor genérico (AWS saindo de `us-east-1`) e frase com o valor de São Paulo (0,138/GB; ~US$ 125; região B ~US$ 1.375; 55%). US$ 1.270 mantido como valor genérico.
