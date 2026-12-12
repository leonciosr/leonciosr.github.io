# Dossiê: SQL ou NoSQL, a pergunta errada (série 17, item 2, S+)

Base: `00-referencias.md` (seção 2 e casos). Fontes abaixo conferidas em 11/12/2026 para este artigo.

| Fonte | O que sustenta no texto | Selo |
|---|---|---|
| [Stonebraker e Pavlo, SIGMOD Record 53(2), jun. 2024](https://db.cs.cmu.edu/papers/2024/whatgoesaround-sigmodrec2024.pdf) | Duas mensagens do NoSQL; quase todo NoSQL ganhou SQL (PartiQL, CQL, SQL++; MongoDB no Atlas em 2021); "Do not use SQL" virou "Not only SQL"; JSON no padrão SQL em 2016; três custos de desnormalizar; documentos "on a collision course with RDBMSs". | Lido (texto extraído do PDF) |
| [PG 9.4 release notes](https://www.postgresql.org/docs/release/9.4.0/) | `jsonb` adicionado; 18/12/2014. | Lido |
| [DynamoDB transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html) | Até 100 ações, 4 MB; duas leituras/escritas por item; não usa índice; ACID só na região; global tables podem ver transação parcial. | Lido |
| [Anúncio DynamoDB transactions](https://aws.amazon.com/about-aws/whats-new/2018/11/announcing-amazon-dynamodb-support-for-transactions), 27/11/2018 | Data. | Abstract (resultado de busca) |
| [Anúncio PartiQL no DynamoDB](https://aws.amazon.com/about-aws/whats-new/2020/11/you-now-can-use-a-sql-compatible-query-language-to-query-insert-update-and-delete-table-data-in-amazon-dynamodb), 23/11/2020 | Data. | Abstract (resultado de busca) |
| [NoSQL design for DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-general-nosql-design.html) | Não desenhar o esquema antes de conhecer as perguntas; relacional flexível e caro, DynamoDB eficiente num número limitado de jeitos. | Lido |
| [MongoDB Schema Validation](https://www.mongodb.com/docs/manual/core/schema-validation/) | Rejeita inválido por padrão. Versão de origem do `$jsonSchema` (3.6) não confirmada na página. | Lido |
| [Uber 2016](https://www.uber.com/blog/postgres-to-mysql-migration/) e [Winand 2016](https://use-the-index-luke.com/blog/2016-07-29/on-ubers-choice-of-databases) | Motivos da Uber (12 índices, replicação, bug 9.2, upgrades); Schemaless como camada de fatiamento sobre MySQL; Winand: só pesa em carga de muita atualização. | Lido |
| [Canva 2022](https://www.canva.dev/blog/engineering/from-zero-to-50-million-uploads-per-day-scaling-media-at-canva/) | MySQL → DynamoDB: migrações de até 6 semanas, limite de 16 TB, ~1 bi de mídias em 2017; acesso por ID; perdeu SQL ad hoc (CDC para warehouse). | Lido |
| [InfoQ sobre o Guardian, jan. 2019](https://www.infoq.com/news/2019/01/guardian-mongodb-postgresql) | Duas quedas, OpsManager e suporte; RDS Postgres por maturidade e jsonb; proxy, API e troca de DNS sem parada. | Lido (secundária) |
| [Guardian, 30/11/2018](https://www.theguardian.com/info/2018/nov/30/bye-bye-mongo-hello-postgres) | Original. | Não lido (o site recusou a ferramenta de novo) |
| [Segment, The Million Dollar Engineering Problem](https://segment.com/blog/the-million-dollar-eng-problem) | Partição quente no DynamoDB. | Não lido (redireciona para o índice do blog da Twilio; não usado no artigo) |
| Discord 2017/2023, Stripe 2024, Figma 2024, Notion 2021, Uber 2021, Bailis 2013, Stack Overflow 2025, Jepsen RDS 2025 | Ver `00-referencias.md`. | Lido (mapa) |

## Análise crítica

- O artigo de Stonebraker e Pavlo é a melhor fonte da convergência, mas é advocacia: os autores têm lado declarado. O texto separa o fato (cada produto ganhou SQL, JSON ou transação, verificável) da previsão ("logo serão idênticos").
- A convergência é real na interface e enganosa no motor: o DynamoDB fala PartiQL e continua cobrando varredura; a transação do DynamoDB tem 100 itens e não atravessa região; a do MongoDB tem prazo. A decisão mora nessa letra miúda.
- Os casos públicos de troca não seguem o rótulo: Discord ficou em NoSQL, Uber ficou em SQL usado como chave-valor, Guardian saiu de NoSQL por operação, Canva foi para NoSQL por padrão de acesso. Viés de seleção: só se publica troca que deu certo.
- Lacuna: o Guardian original e o Segment não abriram. O caso Guardian se apoia na InfoQ e nos trechos do mapa.
- Análise própria: a régua "uns 5 padrões estáveis por chave × 30 telas que mudam" não é limiar publicado.

## Rodada 2 (revisão, 11/12/2026)

- Preços conferidos nas listas oficiais (CSV) da AWS em 11/12/2026: [RDS us-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonRDS/current/us-east-1/index.csv) (vigência 01/12/2026): PostgreSQL Multi-AZ `db.r7g.large` 0,478/h, `2xlarge` 1,913/h, `4xlarge` 3,825/h; [DynamoDB us-east-1](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonDynamoDB/current/us-east-1/index.csv): 0,625 e 0,125 por milhão; WCU 0,00065/h, RCU 0,00013/h; armazenamento 0,25/GB-mês acima de 25 GB gratuitos. Lido.
- [Uber 2021](https://www.uber.com/blog/schemaless-sql-database/): a Uber **adotou** o Cassandra; achou "lacking operational maturity at Uber's scale", eficiência abaixo do desejado, e consistência eventual "impeding developer productivity". Lido.
- [MongoDB, Production Considerations](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/): transação "less than one minute" por padrão; espera até 5 ms por bloqueios e aborta. Lido.
- [MongoDB Data Modeling](https://www.mongodb.com/docs/manual/data-modeling/): "data that's accessed together should be stored together". Lido.
- Guardian: retirada do texto a frase sobre o modelo de dados (apoiada no original, Não lido). Fica só o que a InfoQ diz.
