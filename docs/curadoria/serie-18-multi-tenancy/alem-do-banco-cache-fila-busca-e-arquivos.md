# Dossiê: Além do banco: cache, fila, busca e arquivos (série 18, artigo 5)

Pesquisa de 19/12/2026. Complementa a seção 5 do `00-referencias.md`. Selos: **Lido** (texto aberto e lido nas partes usadas), **Abstract** (só trecho de busca ou leitura parcial), **Não lido**.

**Pergunta central:** onde mais o dado de um tenant mora, e como cada um desses lugares carrega o tenant sem depender da memória de quem escreve o código?

## Casos de vazamento entre clientes ou usuários

| Caso | Fonte | O que diz (só o que a fonte diz) | Selo |
|---|---|---|---|
| Cloudflare Workers AI, ago.–set. 2026 | [Cross-request KV cache exposure in the GLM-5.3 Workers AI model](https://blog.cloudflare.com/kv-cache-exposure-remediation/), Michelle Chen, 26/10/2026 | Janela de contexto 1.048.576 tokens contra pool de KV de 681.280 nas GPUs de prefill (descompasso conhecido antes do lançamento); pedido grande marcado como rejeitado seguia no modo desagregado do SGLang; nó de decode lia páginas que ainda tinham dados de requisições anteriores ("Pages are not currently zeroed between requests"). 155 respostas de 27/08 a 09/09 com dados de pedidos de outros clientes; achado via HackerOne por pesquisador externo; sem evidência de exploração. Correção: pool ampliado de 681.280 para ~2,04 M tokens ao igualar a configuração à do GLM 5.2 (quase 3x o anterior; ~2x a janela), rejeição na admissão. Protótipo de dono por página testado no GLM 5.2 em meados de agosto, **antes** do incidente, custo < 1%, desligado por confiabilidade; Cloudflare trabalha com o time do SGLang numa versão para todos os modelos. Lição: só validavam código HTTP e desempenho, não o conteúdo. | Lido |
| MyActiveSG+ (RDS Proxy), ago. 2024 | [How an abnormal bug in RDS Proxy affected MyActiveSG+](https://opengovsg.substack.com/p/how-an-abnormal-bug-in-rds-proxy), Dexter Tan, Austin Woon e Sebastian Wong, 23/05/2025 | Janela de 10 min de carga alta em 15/08/2024; usuários na mesma conexão de cliente do RDS Proxy receberam respostas de outras requisições; instruções preparadas sem nome no protocolo estendido. 3 casos confirmados. AWS corrigiu em Singapura até 12/09/2024 e em todas as regiões até 02/10/2024. Defesa: bloquear login se o identificador do banco não bate com o da identidade. Lição: a causa improvável foi descartada cedo. Usuários de um app, não tenants. | Lido |
| Cloudbleed, 2016–2017 | [Incident report on memory leak caused by Cloudflare parser bug](https://blog.cloudflare.com/incident-report-on-memory-leak-caused-by-cloudflare-parser-bug/), Cloudflare, 23/02/2017 | Erro de ponteiro no analisador de HTML; processo NGINX compartilhado devolvia memória de outros sites (cabeçalhos, cookies, tokens); 1 em 3,3 milhões de requisições; buscadores guardaram 770 URIs de 161 domínios. Marco histórico. | Lido |
| Steam, 25/12/2015 | [Comunicado da Valve](https://store.steampowered.com/news/19852) | Configuração de cache aplicada durante DoS guardou tráfego de usuários autenticados; ~34 mil usuários, 11h50–13h20 PST. Só uma frase no artigo (detalhe no artigo 13). | Lido |
| ChatGPT, 20/03/2023 | [March 20 ChatGPT outage](https://openai.com/index/march-20-chatgpt-outage/) | Uma frase no artigo; detalhe no artigo 13. | Lido (série) |
| GitHub, 2021 | [How we found and fixed a rare race condition](https://github.blog/security/vulnerability-research/how-we-found-and-fixed-a-rare-race-condition-in-our-session-handling/) | Uma frase no artigo; detalhe no artigo 13. | Lido (série) |
| Klarna, 27/05/2021 | [May 27 incident report](https://www.klarna.com/international/press/may-27-incident-report/) | Erro humano numa atualização fez o app guardar informação em cache de forma indevida; 31 min; até 9.500 usuários (segundo cobertura). A página oficial responde 404 hoje. **Não usado.** | Abstract |

## Cache

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| RFC 9111 | [HTTP Caching](https://www.rfc-editor.org/rfc/rfc9111.html), IETF, 2022 | §3.5: cache compartilhado não reutiliza resposta a requisição com `Authorization`, salvo `public`, `s-maxage` ou `must-revalidate`; §5.2.2.7: `private` proíbe guarda em cache compartilhado. A regra não fala de cookie. | Lido |
| CloudFront TTL mínimo | [CachePolicyConfig](https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CachePolicyConfig.html) | Com MinTTL > 0, guarda mesmo com `no-cache`, `no-store` ou `private`. | Lido |
| CloudFront políticas gerenciadas | [Managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) | `CachingOptimized` tem MinTTL 1 s; `CachingDisabled` tem os três TTL em 0. | Lido |
| CloudFront chave padrão | [Understand the cache key](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html) | Chave padrão = domínio da distribuição + caminho; cabeçalhos, cookies e query fora. Que dois subdomínios na mesma distribuição colidam sem `Host` na política é **inferência minha** (a página não diz isso com essas palavras); o artigo marca como leitura e manda confirmar com o teste dos dois subdomínios. `CachingOptimized` tem DefaultTTL de 24 h. | Lido |
| Spring Cache | [Declarative annotation-based caching](https://docs.spring.io/spring-framework/reference/integration/cache/annotations.html) | Gerador padrão usa só os parâmetros; `key`/`keyGenerator` por operação; gerador global via `CachingConfigurer`; a configuração da operação sempre prevalece sobre a da classe e é a mais específica (global, classe, operação). Que uma `key` explícita anule um gerador global que acrescenta o tenant é **inferência minha**, marcada no artigo, a confirmar com teste. | Lido |
| Geração por tenant para invalidar | Análise própria | Prefixo com contador de geração; não é recomendação de fornecedor. | n/a |

## Fila e eventos

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Kafka headers | [KIP-82](https://cwiki.apache.org/confluence/display/KAFKA/KIP-82+-+Add+Record+Headers); KAFKA-4208 | Cabeçalhos por registro desde 0.11.0.0. | Abstract (busca; KIP não aberto) |
| SQS atributos | [Message metadata](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html) | Até 10 atributos por mensagem. | Abstract (busca com trecho da página) |
| OTel baggage | [Baggage](https://opentelemetry.io/docs/concepts/signals/baggage/) | Sem verificação de integridade; não usar para autenticação, autorização ou decisões de segurança. | Lido |
| Retenção SQS e DLQ | Artigo `falhas-retry-dlq-e-backpressure` | 4 dias padrão, até 14. | Lido (série 9) |

## Busca

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Modelos no OpenSearch | [Storing Multi-Tenant SaaS Data with Amazon OpenSearch Service](https://aws.amazon.com/blogs/apn/storing-multi-tenant-saas-data-with-amazon-opensearch-service/), Madhukar Thumma e Ujwal Bukka, 13/09/2022 | Domínio, índice e pool; total < 30 mil shards por domínio; 1.000 shards por nó (7.x+); índice por tenant pode não servir para milhares; pool com DLS do FGAC; híbrido por tier; tabela de onde mora o índice. Corpo baixado do site oficial e extraído localmente (a ferramenta de leitura vinha vazia). | Lido |
| Cotas OpenSearch Service | [Quotas](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/limits.html) | ES 7.x e OS até 2.15: 1.000 por nó (ajustável); OS 2.17+: 1.000 a cada 16 GB de heap, até 4.000, não ajustável; heap = 50% da memória (até 32 GiB). | Lido |
| Dimensionar shards | [Size your shards](https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/size-shards), Elastic | 10–50 GB por shard; mil shards de 50 MB custam muito mais que um de 50 GB. | Lido |
| Roteamento | [_routing field](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/mapping-routing-field) | Roteamento obrigatório; esquecer pode indexar em mais de um shard; `index.routing_partition_size`; `_id` não é único entre shards. | Lido |
| Aliases | [Aliases](https://www.elastic.co/docs/manage-data/data-store/aliases) | Filtro só vale para Query DSL, não para leitura por id. | Lido |

## Arquivos e credencial

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Tags de sessão | [Pass session tags in AWS STS](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html) | `sts:TagSession` na confiança; até 50 tags, chave 128 e valor 256 caracteres; tags valem só na sessão; transitivas na cadeia; condições `aws:RequestTag`, `aws:TagKeys`. | Lido |
| Variáveis de política | [Variables and tags](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html) | Exige `Version 2012-10-17`; variável sem valor não casa no Resource nem em `StringEquals`/`StringLike`; operadores invertidos casam com nulo; sintaxe de valor padrão. | Lido |
| Cotas IAM/STS | [IAM and AWS STS quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html) | 1.000 papéis (máx. 10.000); STS 600 req/s por conta e região, compartilhado; sessão de 15 min a 12 h. | Lido |
| STS sem custo | [What is IAM?](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html) | IAM, Identity Center e STS sem cobrança adicional. | Abstract (trecho de busca da página oficial) |
| URL pré-assinada | [Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) | Permissões de quem assinou; token ao portador; uso múltiplo; até 7 dias com usuário IAM; expira com a credencial temporária; `s3:signatureAge`; auditoria com uma sessão por emissão. | Lido |
| Cota de buckets | [Bucket quotas](https://docs.aws.amazon.com/AmazonS3/latest/userguide/BucketRestrictions.html); [anúncio de 14/11/2024](https://aws.amazon.com/about-aws/whats-new/2024/11/amazon-s3-up-1-million-buckets-per-aws-account); [billing](https://docs.aws.amazon.com/AmazonS3/latest/userguide/aws-billing-reports.html) | 10.000 padrão, até 1 milhão; 2.000 primeiros grátis, depois taxa por bucket (valor não encontrado na página de preços). | Lido |
| Access points | [Restrictions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-restrictions-limitations.html) | 10.000 por conta e região; política até 20 KB. | Lido |
| Três zonas e shards por heap | [Operational best practices](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp.html) | Distribuir em duas ou três AZ; boa prática é Multi-AZ with Standby (três AZ, duas réplicas por índice); até 25 shards por GiB de heap (32 GiB de heap → 800); limite de 1.000 (OS 1.1–2.15) e 4.000 (2.17+). Com 16 GiB de heap, 400 shards por nó → ~10 nós para 4.002 shards. | Lido (19/12/2026) |
| Multi-AZ | [Multi-AZ](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-multiaz.html) | Standby (preferido em produção): três AZ, três mestres dedicados, nós de dados em três ou múltiplo de três, pelo menos duas réplicas, máximo de 1.000 shards por nó. Sem Standby: múltiplo de três recomendado quando há duas ou mais réplicas. | Lido (19/12/2026) |
| Encadeamento de papéis | [Roles terms and concepts](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_terms-and-concepts.html) | Role chaining limita a sessão a 1 hora, qualquer que seja a duração máxima do papel. | Lido (19/12/2026) |
| DynamoDB LeadingKeys | [Specifying conditions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html) | `ForAllValues` verdadeiro sem a chave; `Scan` não traz LeadingKeys. | Lido (00-referencias) |
| Token vending machine | [SaaS Tenant Isolation Strategies (PDF)](https://docs.aws.amazon.com/pdfs/whitepapers/latest/saas-tenant-isolation-strategies/saas-tenant-isolation-strategies.pdf), 2020 | Política gerada em tempo de execução; limites do IAM com muitos tenants. | Lido (00-referencias) |

## Preços (us-east-1)

- OpenSearch Service, lista publicada em 10/12/2026 (API de preços): `r7g.large.search` US$ 0,178/h (16 GiB), `r7g.xlarge.search` US$ 0,356/h (32 GiB), gp3 US$ 0,122/GB-mês. **Lido.**
- S3, lista publicada em 14/12/2026: Standard US$ 0,023/GB-mês nos primeiros 50 TB. **Lido.**
- Data conferida contra `postgres-para-quase-tudo.mdx`, que diz "publicados em 10 e 11 de dezembro de 2026" (RDS e OpenSearch) e traz a mesma linha de US$ 426 (3 × `r7g.large.search` + 3 × 100 GB gp3): coerente; nada a corrigir lá.
- Índice por tenant: 5 × `r7g.xlarge.search` + 5 × 100 GB gp3 ≈ US$ 1.360; com três zonas, 6 nós: 6 × 0,356 × 730 = US$ 1.559,28 + 6 × 100 × 0,122 = US$ 73,20 ≈ US$ 1.630. Sem nós mestres dedicados. Razão contra o compartilhado: ~3,2x a ~3,8x. Com 3 mestres `r7g.large.search` (3 × 0,178 × 730 = US$ 389,82) dos dois lados: 816,24 contra 1.750,22 a 2.022,30, razão 2,1 a 2,5. Standby (duas réplicas, 6.003 shards, 1.000/nó → 7 → 9 nós): 9 × 0,356 × 730 + 9 × 100 × 0,122 + 389,82 = US$ 2.838,54, razão ~3,5. Regra de 25 shards/GiB: 400 por nó de 16 GiB de heap → 11 nós (12 em múltiplos de três). Faixa de shard da AWS para busca: 10 a 30 GiB.

## Análise crítica

- **"Os vazamentos reais aconteceram no cache e no pool" se sustenta, com ressalva.** Na amostra (Workers AI, RDS Proxy, Cloudbleed, ChatGPT, Steam, GitHub), todos são estado compartilhado reaproveitado entre requisições, nenhum é filtro esquecido em tabela. Amostra pequena e enviesada pelo que vira postmortem; RDS Proxy e ChatGPT são entre usuários, não entre tenants de SaaS B2B. **A amostra só cobre cache, pool, proxy e memória:** não há postmortem público de fila, busca ou arquivos nela; essas seções do artigo são análise própria a partir da documentação e do mecanismo, e o artigo diz isso.
- **Dois times adotaram ou planejaram conferir o dono do dado devolvido** (MyActiveSG+ depois do incidente; Cloudflare já tinha testado o protótipo antes e persegue a versão geral). Pega a classe de defeito abaixo do código, não só o erro de chave. Barata; vira recomendação do artigo.
- **Imposição no gerador de chave é fraca, porque se sobrescreve** (Spring: operação prevalece). Imposição no objeto de cache não se sobrescreve. Análise própria.
- **A AWS SaaS Factory de 2022 continua útil para busca, mas os números de shard mudaram** (OS 2.17+ amarra o limite ao heap). Usar a página de cotas atual.
- **Alias filtrado não é fronteira:** a própria Elastic diz que o filtro não vale para leitura por id.
- **Limites desta curadoria:** a política IAM foi validada só como JSON e pela leitura da documentação (sem IAM Access Analyzer, por falta de credencial). Taxa por bucket acima de 2.000 não encontrada. Klarna fora por falta da fonte primária.
