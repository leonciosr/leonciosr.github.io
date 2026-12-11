# A bazuca e o carro básico: complemento do dossiê

Complementa `00-referencias.md` (seções 1, 4, 5 e 6) com as fontes de preço da tabela "Do tamanho do seu problema" e as releituras feitas para o artigo. Pesquisa em 11 de dezembro de 2026; preços em dólar, us-east-1 quando há região.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Fichas de inovação | [Choose Boring Technology](https://mcfunley.com/choose-boring-technology), Dan McKinley, 30 mar. 2015 | "about three innovation tokens"; desconhecidos conhecidos e desconhecidos; custo de longo prazo de manter funcionando supera o incômodo de construir; "Adding technology to your company comes with a cost." | Lido |
| COST | [Post de Frank McSherry](https://www.frankmcsherry.org/graph/scalability/cost/2015/01/15/COST.html), jan. 2015; [artigo HotOS 2015](https://www.usenix.org/conference/hotos15/workshop-program/presentation/mcsherry) com Isard e Murray | PageRank, 20 iterações, grafo twitter_rv: Spark 857 s, Giraph 596 s, GraphLab 249 s, GraphX 419 s (128 núcleos, números do artigo do GraphX, OSDI 2014) vs 300 s numa thread simples e 110 s com arestas reordenadas (curva de Hilbert). No segundo grafo (uk_2007_05): 1.759/1.235/833/462 s vs 651/256 s. Os números 1.784/200/242/251 vs 153 s são de propagação de rótulos (conectividade), não PageRank: erro corrigido em 2026-12-11. Sigla: Configuration that Outperforms a Single Thread. | Lido (post, tabelas relidas em 2026-12-11); Abstract (artigo do HotOS, via página da USENIX e resumo de busca; a revisão conferiu o PDF) |
| Desenvolvimento orientado a currículo | [arXiv 2101.12703](https://arxiv.org/abs/2101.12703), Fritzsch, Wyrich, Bogner, Wagner, 2021 | 591 profissionais; ~82% dos técnicos acham que tecnologia da moda os torna mais atraentes; ~60% dos que contratam dizem que tendências influenciam as vagas. | Abstract |
| Pinterest | [High Scalability](https://highscalability.com/scaling-pinterest-from-0-to-10s-of-billions-of-page-views-a/), abr. 2013, palestra de Nelapati e Weiner | Mar. 2010: 2 fundadores, 1 engenheiro, 1 MySQL. Set. 2011: 3 engenheiros, cinco tecnologias de banco. Bug do gerenciador de cluster derrubou o site 4 vezes; falha de autoridade perdeu ~20% dos dados. Jan. 2012: MySQL fragmentado, Redis, Memcache, Solr, 6 engenheiros. "It will fail. Keep it simple." | Lido (secundária) |
| Kong | [Kong/kong](https://github.com/Kong/kong) | Apache 2.0; plugins de tráfego, autenticação, transformação; gateway de API, LLM e MCP; modo sem banco (DB-less). | Lido |
| Kong Konnect | [konghq.com/pricing](https://konghq.com/pricing) | Plus a partir de US$ 25/mês + uso; 1 milhão de requisições/mês incluídas; US$ 200/mês por milhão adicional; máximo 10 milhões. | Lido |
| Kong OSS 3.10+ | [Fórum da Kong](https://discuss.konghq.com/t/is-opensource-support-for-kong-ceased/13529) e terceiros | Relatos de que imagens OSS pré-compiladas pararam na 3.9.1 e o "free mode" acabou na 3.10; sem anúncio oficial. | Abstract. Citado no artigo como relato de comunidade, com ressalva; conferir antes do artigo sobre gateway. |
| API Gateway AWS | [Pricing](https://aws.amazon.com/api-gateway/pricing/) | HTTP API US$ 1,00/milhão; REST US$ 3,50/milhão (primeira faixa); 1 milhão grátis/mês por 12 meses para clientes novos. | Lido (números dos exemplos) |
| SQS | [Pricing](https://aws.amazon.com/sqs/pricing/) | 1 milhão de requisições grátis/mês para todos. Preço por milhão (US$ 0,40, terceiros) não confirmado na fonte oficial: não usado no artigo. | Lido (franquia) / Abstract (preço) |
| ElastiCache Serverless | [Pricing](https://aws.amazon.com/elasticache/pricing/) | Valkey: US$ 0,084/GB-hora, US$ 0,0023/milhão de ECPUs, mínimo de 100 MB. | Lido (exemplos) |
| Upstash Redis | [Pricing](https://upstash.com/pricing/redis) | Grátis: 500 mil comandos/mês, 250 MB; pago por uso US$ 0,20 por 100 mil comandos; fixo a partir de US$ 10/mês. | Lido |
| OpenSearch Serverless | [Pricing](https://aws.amazon.com/opensearch-service/pricing/) | US$ 0,24/OCU-hora (exemplos); mínimo de 2 OCUs na primeira coleção clássica de produção, 1 em dev/teste; NextGen sem mínimo. | Lido (exemplos) |
| Datadog | [Pricing](https://www.datadoghq.com/pricing/) | Infra Pro US$ 15/host/mês anual (US$ 18 sob demanda); APM US$ 31; logs US$ 0,10/GB ingerido, US$ 1,70/milhão de eventos indexados (15 dias). | Lido (primeira parte da página) |
| Grafana Cloud | [Pricing](https://grafana.com/pricing/) | Free: 10 mil séries, 50 GB de logs, 50 GB de traces, 14 dias, 3 usuários. Pro: US$ 19/mês + uso. | Lido |
| Aiven Kafka e Confluent Basic | `00-referencias.md`, seção 1, degrau 4 | Aiven Developer US$ 35/mês; Confluent Basic a partir de US$ 0 (primeiro eCKU grátis, depois US$ 0,14/eCKU-hora). Conferidos de novo pela revisão em 2026-12-11. | Lido |
| Sentry | [Pricing](https://sentry.io/pricing/) | Developer grátis: 5 mil erros, 1 usuário. Team US$ 29/mês (US$ 26 anual). | Lido |

## Análise crítica

- A tese do artigo (o que muda entre a empresa grande e a pequena não é a ferramenta, é quem paga o custo fixo) é análise própria, apoiada em McKinley e na lista de custos da Confluent; não achei estudo independente que meça custo de gente por ferramenta.
- A comparação Konnect vs HTTP API compara produtos diferentes; o artigo diz isso. O preço de US$ 200 por milhão adicional é alto o bastante para merecer nova conferência antes da publicação.
- O Pinterest é secundária (resumo de palestra); a palestra original no InfoQ não foi assistida.
- Kong OSS: o status das versões abertas depois da 3.9.1 está confuso; o artigo só afirma a licença Apache 2.0 do repositório.
