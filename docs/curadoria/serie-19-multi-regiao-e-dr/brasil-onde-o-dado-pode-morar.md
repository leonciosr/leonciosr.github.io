# Brasil: São Paulo, Virgínia e onde o dado pode morar (série 19, item 11)

Artigo: `src/content/blog/brasil-onde-o-dado-pode-morar.mdx` (rascunho, 19/12/2026). Complementa a seção 11 de `00-referencias.md`. Pesquisa feita em 19/12/2026; regiões, preços e normas precisam ser conferidos de novo na véspera da publicação.

**Pergunta central:** com uma região de cada grande nuvem no Brasil, qual é a segunda região, quanto ela custa em latência e em dinheiro, e o que muda quando o dado sai do país?

**Tese:** a escolha entre Virgínia, Ohio, Santiago, Querétaro ou Europa muda pouco (ponte igual para todos, núcleo em espera com diferença de uns US$ 74/mês); o que muda o desenho é o que atravessa a fronteira. A réplica é transferência contínua; o setor financeiro exige a região no contrato e na comunicação ao Bacen antes; o governo federal não pode mandar informação restrita para fora; o contrato do cliente pode pedir mais que a lei. Réplica por capacidade, com o mínimo necessário (art. 9º, parágrafo único, da Res. 19).

## Fontes

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Regiões AWS | [AWS Regions](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html) | 34 regiões; `sa-east-1` (3 zonas) única no Brasil; `mx-central-1` existe. A tabela ainda não lista o Chile em 19/12. | Lido |
| Local Zones | [Locations](https://aws.amazon.com/about-aws/global-infrastructure/localzones/locations/) | América do Sul: Bogotá, Buenos Aires, Lima, Santiago, todas filhas de `us-east-1`; nenhuma no Brasil, nem anunciada. | Lido |
| Região AWS Chile | [About Amazon](https://www.aboutamazon.com/news/aws/aws-south-america-chile-region-launch) | Publicado 11/11/2026, atualizado em dezembro: "generally available on 9 December, 2026"; catálogo básico; Bedrock e SageMaker no primeiro ano. Rodapé diz atualização em 10/12 (conflito menor de data). | Lido |
| Código `sa-west-1` | Lista de preços: [AWSDataTransfer sa-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSDataTransfer/current/sa-east-1/index.csv) e arquivos `.../sa-west-1/index.csv` (DataTransfer, RDS) | Arquivos existem para `sa-west-1`; "South America (Chile)" com vigência 2026-12-01; uso `SAE1-SAW1`. Blog da AWS ("Now Open") confirma o código pela busca, mas a página não foi lida inteira. | Lido (preços); Abstract (blog) |
| Google | [Regions and zones](https://docs.cloud.google.com/compute/docs/regions-zones); [press 24/09/2026](https://www.googlecloudpresscorner.com/2026-09-24-google-cloud-expands-in-brazil-to-power-the-next-generation-of-agentic-ai) | `southamerica-east1` (Osasco, 3 zonas) única no Brasil; Santiago é a outra; anúncio não cria região. | Lido (via `00-referencias`, 11/12); busca de 19/12 sem novidade |
| Latência Google SP–Santiago | [Incidente HV32E9eBBC2XeMUSYCed](https://status.cloud.google.com/incidents/HV32E9eBBC2XeMUSYCed) | Título: aumento de 50 ms para 200 ms entre `southamerica-east1` e `southamerica-west1`, 28/07/2022, ~7h19 (cabeçalho) ou ~7h45 (atualizações). | Lido |
| Azure regiões | [Regions list](https://learn.microsoft.com/en-us/azure/reliability/regions-list) (08/12/2026) | Brazil South 3 zonas, par South Central US; Brazil Southeast (Rio) sem zonas, restrita; Chile Central e Mexico Central com 3 zonas, sem par. | Lido |
| Azure pares | [Region pairs](https://learn.microsoft.com/en-us/azure/reliability/regions-paired) (10/12/2026) | "Brazil South is paired with South Central US, which is outside of the Brazil geography"; GRS "can automatically replicate data to a paired region"; failover gerenciado do GRS só em catástrofe, após tentativas repetidas. | Lido |
| Azure latência | [Network latency](https://learn.microsoft.com/en-us/azure/networking/azure-network-latency) (atualizada 16/12/2026; dados até 30/07/2026) | Brazil South ↔ East US 117/118; South Central US 139; Mexico Central 156; North Europe 172; Spain Central 183; France Central 191 (190 na primeira leitura; a revisão conferiu 191). Sem Chile Central nem Brazil Southeast na tabela. | Lido |
| Oracle | [Regions](https://docs.oracle.com/en-us/iaas/Content/General/Concepts/regions.htm) | `sa-saopaulo-1` e `sa-vinhedo-1`, 1 domínio de disponibilidade cada; também Santiago, Valparaíso, Querétaro, Monterrey. Pares de DR da Oracle não estão nessa página. | Lido |
| `sa-east-1` 2013 | [message/656481](https://aws.amazon.com/message/656481/) | Ver `00-referencias`. | Lido (11/12) |
| Preços AWS | Listas de 16/12 (DataTransfer), 18/12 (RDS) e 19/12 (EC2, calculadora `b0.p.awsstatic.com`) | SP→qualquer região US$ 0,138/GB; Chile→SP 0,08; Chile→Virgínia/Ohio 0,09; SP→internet 0,15 (até 10 TB). RDS PostgreSQL `db.r7g.large` Single-AZ: us-east-1 e us-east-2 0,239; mx-central-1 0,251; eu-west-1 0,268; sa-east-1 0,38001; `sa-west-1` sem r7g, `db.r8g.large` 0,2629. gp3: 0,115 / 0,121 / 0,127 / 0,219 / 0,1265. EC2 `m7g.xlarge`: SP 0,2601; Virgínia e Ohio 0,1632; México 0,1714; Irlanda 0,1819; Frankfurt 0,1955; Chile sem m7g, `m8g.xlarge` 0,19748 (SP 0,28612; Virgínia 0,17952). | Lido |
| LGPD | [Lei 13.709](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), arts. 11 e 33 | Base, já tratada nos artigos de LGPD do site. | Lido (artigos anteriores do site) |
| Res. CD/ANPD 19/2024 | [DOU](https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-19-de-23-de-agosto-de-2024-580095396), lido pela cópia em PDF do DOU (página impressa em 06/02/2026, espelhada pela Migalhas) | Art. 2º par. único: 12 meses para cláusulas; art. 3º definições (transferência entre agentes; coleta internacional); art. 4º controlador verifica; art. 5º; art. 6º coleta internacional não é transferência; art. 9º mecanismos e par. único "mínimo necessário"; arts. 15 e 16 cláusulas-padrão integrais e sem alteração. Nenhuma exceção para dado cifrado. | Lido |
| ANPD adequação | [Página da ANPD](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados) | Única adequação: UE, Res. 32/2026 (26/01/2026); nenhuma norma corporativa global aprovada; EUA e Chile não mencionados. | Lido |
| CMN 4.893/2021 | [BCB, texto consolidado](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20CMN&numero=4893) (lido pela API do BCB, `VersaoNormativo` 3) | Art. 15: comunicação em até 10 dias com países e regiões; alteração em até 10 dias. Art. 16: convênio com supervisores; definir previamente países e regiões; alternativas de continuidade; sem convênio, autorização com 60 dias. Art. 17: contrato indica países e região. Art. 19: cenários de substituição da contratada. | Lido |
| Convênios do BCB | Comunicado 31.999/2018 (busca) | O BCB divulga relação de memorandos de entendimento para supervisão; não conferi se Chile e EUA estão nela. Não usado no artigo além de "convênio com o país". | Abstract |
| IN GSI/PR 5/2021 | [Normas Brasil](https://www.normasbrasil.com.br/norma/instrucao-normativa-5-2021_419510.html) (espelho) | Art. 18: hospedagem em território brasileiro; uma cópia de segurança no Brasil; informação sem restrição pode ter cópias fora; restrita e preparatória não pode ser tratada fora; dado pessoal segue a LGPD. Vigência atual não confirmada no DOU. | Lido (espelho) |
| Magalu Cloud | Apresentação NIC.br 2025, matérias de 2023 e 2024 | Regiões br-se1 e br-ne1 segundo resumos; PDF não legível. Não usado. | Não lido |
| Cláusulas-padrão no contrato da AWS | Busca (Service Terms PT-BR, página de privacidade Brasil) | Não confirmado se o DPA da AWS incorpora as cláusulas da ANPD. Artigo só diz "confira". | Abstract |

## Verificações próprias

- Distâncias em linha reta: SP–Santiago ~2.586 km (piso ~26 ms ida e volta), SP–Querétaro ~7.615 km, SP–Vinhedo ~68 km, SP–Rio ~358 km.
- Núcleo da reserva morna (réplica numa zona + 500 GB gp3 + 900 GB de ponte + duas máquinas, 730 h): Virgínia/Ohio 174,47 + 57,50 + 124,20 + 238,27 = 594,44; Querétaro 183,23 + 60,50 + 124,20 + 250,24 = 618,17; Irlanda 195,64 + 63,50 + 124,20 + 265,57 = 648,91; Santiago (r8g/m8g) 191,92 + 63,25 + 124,20 + 288,32 = 667,69. Diferença máxima ~US$ 73,25 ("uns US$ 74" no texto, arredondando o total de Santiago para 668).
- Failback de 500 GB: Virgínia→SP 500 × 0,02 = US$ 10; Chile→SP 500 × 0,08 = US$ 40.
- Backup para outro provedor em SP: (900 + 500) × 0,15 = US$ 210/mês; semanal completo 500 × 4,33 × 0,15 ≈ US$ 325.
- Câmbio R$ 5,50: 74 × 5,5 ≈ R$ 407; 645 × 5,5 ≈ R$ 3.548.
- Faturamento médio da varejista por hora (artigo 1): R$ 5,7 mil.
- Renderização: SVG conferido no servidor de dev (19 textos, sem `<p>`, `<em>` ou `<del>` dentro do desenho).

## Análise crítica

- **"Uma região por nuvem" é meia verdade.** Vale para AWS e Google; o Azure tem uma segunda região brasileira, restrita e sem zonas; a Oracle tem duas abertas, a 68 km uma da outra e com um domínio de disponibilidade cada. O artigo trata as três situações sem vender nenhuma como solução.
- **A região do Chile é a novidade do mês e vai virar moda.** Ela reduz latência à metade, mas não muda o status jurídico (Chile não tem adequação), tem catálogo reduzido e famílias de máquina diferentes. O incidente de 2022 do Google mostra que a rota curta também pode quadruplicar por horas. Conferir na véspera: catálogo, réplica entre regiões do RDS e cópia do AWS Backup para `sa-west-1`.
- **Preço não decide.** A ponte é igual para qualquer destino a partir de SP, o que derruba o argumento comum "Virgínia porque é mais barata". A Virgínia é mais barata na espera, mas por pouco.
- **A frase mais útil da Res. 19 para engenharia é o "mínimo necessário" (art. 9º, par. único).** Ela coincide com a lógica de custo da série (replicar por capacidade). Isso é leitura minha, não orientação da ANPD sobre DR.
- **Limites:** sem aconselhamento jurídico; a questão "réplica na própria conta é transferência?" fica explicitamente com o jurídico. Saúde só em alto nível (sem norma setorial citada). IN GSI 5/2021 lida por espelho. A latência SP–Santiago da AWS não tem medição pública.
- **Fronteiras:** não reensina LGPD (links para `subir-na-nuvem-pela-primeira-vez` e `lgpd-na-arquitetura-real-parte-1/2`), nem consenso (`dados-entre-regioes-parte-2`), nem conformidade por tenant (série 18, "Isolamento por conformidade"). Game day e incidentes ficam para os itens 12 e 13 (uma frase de antecipação).

## Revisão 1 (19/12/2026, nota 8/10): o que mudou

- **CMN 4.893:** a comunicação ao Banco Central é em até dez dias **depois** da contratação (art. 15, §2º); antes vêm a definição de países e regiões (art. 16, III), o contrato (art. 17) e, sem convênio, a autorização com 60 dias (art. 16, §1º). Acrescentado o art. 16, §§ 2º e 3º (a lei do país não pode restringir o acesso aos dados), conferido pelo revisor no texto consolidado.
- **IN GSI/PR 5/2021:** alterada pela IN GSI/PR nº 8, de 6/10/2025 (DOU de 7/10/2025), sobre informação classificada em nuvem privada ou comunitária. Fonte: [Convergência Digital](https://convergenciadigital.com.br/governo/gsi-autoriza-dados-secretos-em-nuvem-sem-exclusividade-para-estatais/) e resumo do Okai. Selo: Abstract (DOU não lido). O artigo pede para conferir a redação consolidada e confirmar com o jurídico; a conclusão virou "na leitura direta".
- **Frases jurídicas suavizadas:** adequação da UE, eliminação a pedido do titular (art. 16 da LGPD como exceção), cláusulas-padrão (prazo de 12 meses vencido em 23/08/2025, art. 2º, par. único, da Res. 19), "pela lista de adequação da ANPD".
- **Tese e descrição:** "segunda região de uso geral" (Azure Brazil Southeast é no Brasil, mas restrita); "na AWS" para a ponte igual; tese quebrada em dois parágrafos.
- **Números:** Europa 172 a 191 ms; diferença "entre os cinco destinos da tabela", uns US$ 73 (Frankfurt fora da tabela); 4 chamadas = 460 ms, 20 = 2,3 s; backup para outro provedor com 100 GB grátis: (1.400 − 100) × 0,15 = US$ 195 e (2.165 − 100) × 0,15 ≈ US$ 310.
- **Santiago no gráfico:** marcador vazado e rótulo "50 (Google, 2022)"; texto diz que a fonte não informa se é ida e volta.
- **Ohio:** [3 zonas contra 6 da Virgínia](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html) (Lido); cotas e famílias a confirmar no ensaio.
- **Novos pontos:** réplica por capacidade pressupõe banco separado (réplica de leitura do RDS e cópia do AWS Backup levam o recurso inteiro; replicação lógica tem restrições, [documentação do Postgres](https://www.postgresql.org/docs/current/logical-replication-restrictions.html), Lido de memória da documentação viva, não reaberta); regiões abertas depois de março de 2019 precisam ser habilitadas (tabela AWS Regions: `mx-central-1` "Required", Lido). Não afirmei que `sa-west-1` exige habilitação (não está na tabela). SCP negando região como modo de falha (análise própria).
- **Vocabulário:** "régua" removida; glosas para Local Zone, ponte, RDS, gp3, RPO, RTO, pilot light, tenant, CMN, GSI/PR, ANPD, percentil.
- **Corte:** parágrafo de 2013 reduzido a duas frases, sem a afirmação negativa ("a única queda com relatório"); Querétaro e Europa em uma linha em "Quando usar".
- **Fora do artigo:** `00-referencias.md` (linha da região do Chile atualizada, pendência 3 riscada) e uma frase em `dados-entre-regioes-parte-2.mdx` ("Onde São Paulo pode votar": Santiago também fora das listas multi-região).

## Revisão 2 (19/12/2026)

| Fonte | Selo | O que confirma |
|---|---|---|
| Res. CMN 4.893/2021, texto consolidado (BCB) | Lido | Art. 1º, parágrafo único (redação da Res. CMN 5.117/2024): não se aplica a instituições de pagamento, administradoras de consórcio, corretoras e distribuidoras de títulos e valores mobiliários e corretoras de câmbio. |
| [Res. BCB 85/2021](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20BCB&numero=85) | Abstract | Norma equivalente para instituições de pagamento. Redação vigente e alterações (2024 a 2026) não lidas; o artigo manda conferir com o compliance. |
| Res. ANPD 32/2026 | Abstract | Adequação da União Europeia, não da Europa. Reino Unido e Suíça ficam fora. Exclusões e prazo de reavaliação não lidos; o artigo manda confirmar com o jurídico. |
| Latência entre regiões do Azure (P50, 30 dias) | Lido | Brazil South até a UE: 172 (North Europe) a 201 (Italy North, Sweden Central); Frankfurt 198. O gráfico passa a mostrar a faixa 172 a 201. |
| Docs Aurora DSQL e DynamoDB (MRSC) | Lido (rodada 1) | Frase da Parte 2 de dados entre regiões passa a citar a lista de clusters multi-região do DSQL e a de tabelas com consistência forte (MRSC) do DynamoDB. |
| Lista de preços S3 `sa-east-1` (14/12/2026) | Lido | S3 Standard US$ 0,0405 por GB-mês; 1,4 TB ≈ US$ 57. |
| AWS Regions (tabela) | Lido | Regiões introduzidas depois de 20/3/2019 precisam ser habilitadas. `sa-west-1` ainda fora da tabela; a regra é aplicada por inferência e o texto manda conferir na conta. |

Mudanças editoriais: frequências que soavam a experiência ("quase sempre", "raramente", "costumam") viraram condições ou leituras prováveis; parágrafo de 2013 cortado; Oracle reduzida; Santiago repetida em menos lugares; legenda do gráfico encurtada; dois modos de falha fundidos em "A cópia que ninguém decidiu"; "Como decidir" sem as cinco perguntas.
