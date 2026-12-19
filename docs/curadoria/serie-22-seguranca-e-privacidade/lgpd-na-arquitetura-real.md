# Dossiê: LGPD na arquitetura real: o dado pessoal no evento, no log, no backup e no prompt

Série 22, artigo 5 (Staff), em duas partes. Slugs: `lgpd-na-arquitetura-real-parte-1` e `lgpd-na-arquitetura-real-parte-2`. Pesquisa feita em 19/12/2026. Parte do mapa em `00-referencias.md` (seção 5 e item 4 da análise crítica) e acrescenta o estado regulatório de dezembro de 2026, os casos brasileiros de 2024 a 2026 e as fontes de eliminação em warehouse, log e IA.

## Pergunta e tese

**Pergunta:** como honrar eliminação, minimização, transferência internacional, direitos do titular e comunicação de incidente quando a arquitetura moderna espalha cada dado pessoal por eventos imutáveis, logs, réplicas, warehouse, backups, ferramentas de terceiros e provedores de modelo?

**Tese:** a LGPD não quebra na política de privacidade; quebra no mapa. Cada cópia de um dado pessoal é uma promessa de eliminação, de prazo, de fronteira e de comunicação que alguém precisa cumprir. Por isso o inventário que funciona é por fluxo (para onde o dado vai e para quê), não por tabela; a alavanca mais barata é não copiar (identificador opaco, cofre de dado pessoal); e o apagamento criptográfico é o plano B para o que precisa viajar, com limites técnicos (cofre de chaves com as mesmas propriedades do log, cache, chave derivada) e jurídicos (a ANPD trata criptografia como pseudonimização, e o art. 16, I obriga a guardar parte do dado).

## Estado regulatório conferido em dezembro de 2026

| Item | Situação | Fonte | Selo |
|---|---|---|---|
| ANPD como agência reguladora | MP 1.317/2025 (set. 2025) convertida na Lei 15.352, de 25/2/2026; LGPD art. 5º VIII e XIX e art. 55-A/55-C alterados | [Lei 15.352/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15352.htm); [LGPD compilada](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) | Lido (LGPD compilada); Abstract (texto da Lei 15.352) |
| LGPD, artigos usados | Art. 5º III, XI, XIV; art. 12 e §§ 1º a 3º; art. 13 § 4º; art. 16 I a IV; art. 18 incisos e §§ 3º a 6º; art. 19 I e II (15 dias); art. 33 I e II; art. 37; art. 48 § 1º; art. 52 II (2% do faturamento, teto de R$ 50 milhões por infração) e VI | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) | Lido (trechos conferidos em 19/12/2026) |
| Incidente | Res. CD/ANPD 15/2024: art. 5º critérios (sensível, criança/adolescente/idoso, financeiro, autenticação, sigilo, larga escala); art. 6º três dias úteis a partir do conhecimento de que afetou dado pessoal; complemento em 20 dias úteis; art. 9º comunicação ao titular no mesmo prazo, em linguagem simples, aviso público por 3 meses se individual for inviável; art. 10 registro de todo incidente (inclusive não comunicado) por 5 anos; prazos em dobro para pequeno porte | [Texto no LegisWeb](https://www.legisweb.com.br/legislacao/?id=458235) (espelho do DOU de 26/4/2024) | Lido (espelho; DOU não abriu: *socket hang up*) |
| Transferência internacional | Res. CD/ANPD 19/2024 (23/8/2024): cláusulas-padrão sem alteração, prazo de 12 meses (até ago. 2025); cláusulas específicas só com aprovação prévia; nenhuma norma corporativa global aprovada. Res. 32/2026 (26/1/2026) reconhece a União Europeia como adequada; a página não menciona EEE | [ANPD, transferência internacional](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados) | Lido |
| Adequação recíproca | Comissão Europeia, Decisão de Execução (UE) 2026/179, mesmo dia | Escritórios (Cescon Barrieu, CMT) | Abstract |
| Direitos do titular | Regulamento "em andamento, em fase de elaboração interna", sem participação social (tabela atualizada em 26/11/2026) | [Agenda regulatória da ANPD](https://www.gov.br/anpd/pt-br/assuntos/regulacao/agenda-regulatoria-1) | Lido |
| Anonimização e pseudonimização | Consulta de jan. a mar. de 2024; ação "em andamento" em 26/11/2026; documento-base: Estudo Preliminar v1.0 (dez. 2023) | [Agenda regulatória](https://www.gov.br/anpd/pt-br/assuntos/regulacao/agenda-regulatoria-1); [Estudo Preliminar](https://www.gov.br/anpd/pt-br/assuntos/regulacao/agenda-regulatoria-1/cp-estudo-preliminar_anonimizacao_e_pseudon.pdf/@@display-file/file) | Lido (PDF extraído localmente) |
| RIPD | Em elaboração interna (26/11/2026) | Agenda regulatória | Lido |
| IA | Tomada de subsídios nov. 2024 a jan. 2025, ação em andamento; PL 2338/2023 aprovado no Senado (dez. 2024), urgência aprovada na Câmara em 16/12/2026 (298 a 154), sem votação de plenário até a data da pesquisa | Agenda regulatória; [Jornal do Comércio, 12/2026](https://www.jornaldocomercio.com/politica/2026/12/1274316-camara-aprova-urgencia-para-o-projeto-de-lei-que-regulamenta-inteligencia-artificial-no-brasil.html) | Lido (agenda) / Abstract (PL) |
| Prioridades de fiscalização | Mapa de Temas Prioritários 2026-2027 (Res. CD/ANPD 30, 23/12/2025): direitos dos titulares como primeiro eixo; capítulo próprio de IA | Teletime, Convergência Digital, Lefosse | Abstract |
| Origem dos processos sancionadores | Estudo de escritório (Prado Vidigal): 22 de 39 processos (56%) nasceram de requisições de monitoramento não respondidas | [TI Inside, 23/11/2026](https://tiinside.com.br/23/11/2026/silencio-diante-da-anpd-leva-mais-a-processo-sancionador-do-que-o-tema-investigado/) | Abstract |
| Pequeno porte | Res. CD/ANPD 2/2022: prazos em dobro para requerimentos de titulares | Busca com trechos | Abstract |

## Fontes técnicas

| Tema | Fonte | O que sustenta | Selo |
|---|---|---|---|
| Pseudonimização x anonimização | ANPD, Estudo Preliminar (dez. 2023) | Definições; diferença está na reversibilidade "com meios próprios"; "Criptografia típica não é anonimização, é uma técnica de pseudonimização"; hash sujeito a força bruta e dicionário quando os candidatos são conhecidos; informação adicional guardada separada e protegida | Lido |
| Inversão de embeddings | [Morris et al., Text Embeddings Reveal (Almost) As Much As Text](https://arxiv.org/abs/2310.06816), EMNLP 2023 | ~92% de entradas de 32 tokens recuperadas exatamente; nomes completos de pacientes recuperados de embeddings de notas clínicas | Lido (abstract) |
| Retenção de logs | [CloudWatch Logs: log groups e retenção](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html) | Padrão: guarda indefinidamente; exclusão até ~72 h depois de vencer; política de retenção por conta (mínimo 30 dias, modo retroativo, *dry run*) | Lido |
| Warehouse | [Snowflake Fail-safe](https://docs.snowflake.com/en/user-guide/data-failsafe); [BigQuery time travel](https://docs.cloud.google.com/bigquery/docs/time-travel) | Snowflake: 7 dias não configuráveis após o Time Travel, recuperação só pelo suporte. BigQuery: time travel de 2 a 7 dias (padrão 7) + fail-safe de 7 dias não configurável | Lido |
| Preço de KMS | [AWS KMS pricing](https://aws.amazon.com/kms/pricing/), lido em 19/12/2026 | US$ 1/mês por chave; US$ 0,03 por 10 mil requisições (pelo exemplo da página); 20 mil requisições grátis | Lido |
| Janela de exclusão de chave | Documentação AWS KMS | 7 a 30 dias de espera | Lido (série 18) |
| Cofre de chaves em tópico | [Conduktor, Crypto Shredding for Kafka](https://www.conduktor.io/glossary/crypto-shredding-for-kafka), atualizado em 10/12/2026 | Uma KEK no KMS; DEKs cifradas guardadas num tópico Kafka; apagar = tombstone de cada EDEK (pode haver duplicadas); cache de DEK em memória com TTL; tombstones somem "eventualmente" | Lido (fornecedor) |
| Descoberta de dado sensível | [Amazon Macie pricing](https://aws.amazon.com/macie/pricing/), lido em 19/12/2026 | US$ 0,10 por bucket/mês; US$ 1 por GB inspecionado | Lido |
| Residência no provedor de modelo | [Bedrock, global cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/global-cross-region-inference.html) | Roteia para qualquer região comercial; ~10% mais barato que o perfil geográfico; logs ficam na região de origem; bloqueio por SCP com `aws:RequestedRegion = unspecified` | Lido |
| Residência no provedor de modelo | [OpenAI, data residency](https://developers.openai.com/api/docs/guides/data-residency) | Sem região Brasil; +10% em modelos de 5/3/2026 em diante; dados de sistema fora da região; MCP e terceiros fora da cobertura; regiões sem processamento local podem processar fora | Lido |
| Padrões de evento | Verraes (2019), Zalando, Stopford (2017) | Já usados em `tres-sabores-de-evento` e `kafka-parte-2`; aqui só por link | Lido (artigos anteriores) |

## Casos

### Shopify, "Deleting the Undeletable" (junho de 2021, marco)

[Fonte](https://shopify.engineering/managing-pii-shopify-scale), Behrooz Shafiee. Selo: Lido.

1. **Limite que quebrou:** eventos de analytics via Kafka para o warehouse, ~20 bilhões por dia (~230 mil/s, picos acima de 1 milhão/s), histórico de vários petabytes; apagar no warehouse era lento e caro; causa raiz apontada: eventos sem esquema garantido.
2. **Alternativas descartadas:** o texto não lista; deixa claro que ofuscação (irreversível) não servia a quem precisa do dado bruto.
3. **Preço novo:** esquema obrigatório com contexto de privacidade por campo; *scrubber* no caminho do Kafka; cofre de tokens de alta disponibilidade (~500 bilhões de mapeamentos, ~200 TB); tokens por controlador (a mesma pessoa tem tokens diferentes por loja).
4. **Como provaram:** ferramentas de correção e reconciliação do time de dados, dados reais, teste de carga ordens de grandeza acima; caminho certo virou o padrão.
5. **O que mudou depois:** não achei texto posterior da Shopify revisando a plataforma. O próprio post registra o custo: ~100 datasets e centenas de jobs reprocessados em ~3 anos, com 94 pessoas.
6. **Time enxuto:** não construa cofre de tokens; não ponha dado pessoal no evento de analytics (identificador opaco) e declare no esquema quais campos são pessoais. O cofre só se paga quando o warehouse precisa do dado bruto e os pedidos de eliminação passam de manual.

Crítica: o token consistente que sobra no warehouse continua ligando todo o comportamento da mesma pessoa; pela LGPD (art. 12, § 2º, perfil comportamental), isso não é automaticamente "não pessoal". O post fala em GDPR e não discute esse ponto.

### CNJ/Sisbajud e incidentes de chaves Pix (2025 a 2026)

Fontes: [Migalhas, 24/7/2025](https://www.migalhas.com.br/quentes/435324/bc-e-cnj-confirmam-vazamento-de-11-milhoes-de-chaves-pix) (Lido); [MobileTime, 24/7/2025](https://www.mobiletime.com.br/noticias/24/07/2025/cnj-vazamento-chaves-pix/) (Lido); [Jornal de Brasília, 10/3/2026](https://jornaldebrasilia.com.br/noticias/brasil/quase-48-milhoes-de-chaves-pix-foram-expostas-em-incidentes-desde-2020-diz-banco-central/) (Lido); modelo de comunicado do BC: [BC comunica ocorrência Pix-13](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Incidentes%20DICT/BC_comunica_ocorrencia_Pix-13.pdf) (Lido); nota do CNJ (403, não abriu).

1. **Limite:** acesso indevido ao Sisbajud em 20 e 21/7/2025; 11.003.398 pessoas (CNJ); cerca de 46 milhões de chaves associadas (BC, março de 2026); dados cadastrais (nome, chave, instituição, agência, conta). BC: ~47,9 milhões de chaves expostas desde 2020, atribuídas principalmente a consultas indevidas ou falhas operacionais de participantes ao acessar o DICT.
2. **Alternativas descartadas:** não públicas.
3. **Preço:** não público. O comunicado-modelo do BC diz que há "regras rígidas para limitar a requisição e o acesso de informações pelos participantes".
4. **Como provaram:** não público.
5. **Depois:** canal de consulta prometido pelo CNJ; o BC segue publicando comunicados por instituição (março de 2026, outro caso com 28.203 chaves, de agosto de 2025 a fevereiro de 2026).
6. **Time enxuto:** a interface de consulta legítima é a superfície; o controle que conta é limite de volume por credencial e por finalidade, resposta mínima (máscara) e alarme de volume anômalo; e o registro de acesso por titular é o que permite responder "quem foi afetado" no prazo.

Limite da evidência: a causa técnica do caso CNJ não está nas notas oficiais lidas; parte da imprensa fala em credenciais capturadas, sem confirmação na fonte primária. O artigo não afirma a causa.

### TikTok (ByteDance), multa de R$ 153,7 milhões (25/8/2026)

Fonte: [Agência Gov, 25/8/2026](https://agenciagov.ebc.com.br/noticias/202608/anpd-multa-tiktok-em-r-153-7-milhoes-por-falhas-na-protecao-de-dados-de-criancas-e-adolescentes) (Lido). Cinco infrações (arts. 6º VIII e X e 7º); determinação de eliminar os dados coletados irregularmente; plano de conformidade aprovado em recurso; aferição de idade conforme o ECA Digital. Cabe recurso. Uso no artigo: ordem de eliminação por coorte (todo dado de um grupo de titulares que não deveria ter sido coletado), que só se cumpre com mapa por fluxo; e infração 5 (não demonstrar medidas eficazes) mostra que provar é parte da obrigação. As seis perguntas não se aplicam (não é caso de engenharia com relato técnico).

### Feira de Santana (out. 2026)

Fontes: [Cescon Barrieu / JOTA](https://cesconbarrieu.com.br/jota-no-caso-feira-de-santana-anpd-amplia-conceito-de-incidente-de-seguranca/) (Lido, resumo); Convergência Digital (Abstract). Publicação em diário oficial (set. 2025) de beneficiários agrupados por diagnóstico; cerca de 1.200 pessoas; advertência e aviso no site por 6 meses; ANPD tratou o fato como incidente e como tratamento ilícito. Uso: incidente não é só invasão; publicação, exportação e relatório também contam. Sem citar diagnósticos (regra de não expor saúde de terceiros).

### Meta, medida preventiva (jul. a ago. 2024)

Fontes: Agência Gov (2/7/2024), Teletime (30/8/2024). Abstract. Suspensão do uso de dados de usuários para treinar IA, multa diária de R$ 50 mil; em 30/8/2024 a ANPD aprovou plano de conformidade e suspendeu a medida, condicionada. Uso: mudança de finalidade para treino é decisão regulatória, não de produto.

## Análise crítica

1. **O conteúdo de LGPD para engenheiros é quase todo de fornecedor ou de escritório.** Fornecedores vendem crypto-shredding e cofres de token como solução; escritórios tratam de base legal e prazo. Quase ninguém publica o custo de operar eliminação em produção. O caso Shopify é o mais honesto achado (3 anos, 94 pessoas) e é de 2021.
2. **"Criptografia por titular apaga" é afirmação técnica vendida como jurídica.** O Estudo Preliminar da ANPD trata criptografia como pseudonimização. Destruir a chave pode tornar o dado irrecuperável, mas a equiparação a eliminação não está regulada no Brasil (o guia segue em andamento em 26/11/2026). O artigo deve dizer isso uma vez e recomendar usar crypto-shredding como redução de risco nas cópias que não aceitam DELETE, não como prova de eliminação.
3. **Hash de CPF não é anonimização.** O espaço de CPFs é de 10^9 números-base; o estudo da ANPD descreve exatamente o ataque de força bruta quando os candidatos são conhecidos.
4. **Residência de dado virou propriedade de cada chamada, não da conta.** Perfis globais de inferência e "dados de sistema" fora da região são letra miúda da documentação de 2026; a escolha da região da conta não garante nada.
5. **Fiscalização brasileira:** a maior parte dos processos sancionadores nasceu de incidente e de falta de resposta à ANPD; multas em dinheiro foram raras até a do TikTok. O artigo não deve vender medo de multa; o custo real é o de não conseguir responder no prazo.

## O que fica fora

- Base legal e qual exceção do art. 16 se aplica a cada dado (decisão do encarregado e do jurídico).
- Exclusão de um tenant inteiro (Série 18).
- Prompt injection e trifeta letal (Série 16).
- Mecânica de tombstone e compactação do Kafka (`kafka-parte-2`), Forgettable Payloads e regra da Zalando (`tres-sabores-de-evento`), mascaramento no Collector (`opentelemetry-e-eventos-largos`), LGPD como requisito e Res. 15 básica (`do-enunciado-aos-requisitos`), região e cláusulas-padrão básicas (`subir-na-nuvem-pela-primeira-vez`), LLM com dado de saúde (`entrevista-na-era-da-ia-parte-2`): só links.
- GDPR comparado.

## Não verificado

- Texto integral do DOU da Res. 15/2024 (usado espelho LegisWeb) e da Res. 32/2026.
- Causa técnica do caso CNJ/Sisbajud.
- Número do despacho do caso Feira de Santana.
- Se há perfil geográfico "América do Sul" no Bedrock para algum modelo; o artigo só afirma o comportamento do perfil global.
- Taxa de SHA-256 por GPU (o artigo usa só a ordem de grandeza do espaço de CPFs e o ataque descrito pela ANPD).

## Divisão em duas partes e correções da rodada 1 (19/12/2026)

Revisão crítica da rodada 1 deu 8,5/10 e recomendou dividir; o coordenador decidiu dividir logo depois de "Pseudonimizado não é anonimizado". O arquivo único `lgpd-na-arquitetura-real.mdx` (nunca versionado) foi substituído pelas duas partes.

- **Parte 1, "eliminar onde tudo foi feito para não apagar":** pergunta própria (como eliminar de verdade), abertura só com a restauração que ressuscita, quadro regulatório enxuto, mapa por fluxo, minimização, livro de eliminações (StepDiagram), backup, apagamento criptográfico, pseudonimização, caso Shopify em prosa, falhas 1, 2, 3 e 7 do texto original, "Do tamanho" e sinal de troca próprios, ensaio do titular sentinela.
- **Parte 2, "o log, a fronteira, o prazo e o prompt":** pergunta própria (como cumprir prazos e fronteiras que vêm de fora), abertura nova (credencial de parceiro vazada, pedido de acesso, assistente de IA), log, residência, direitos, incidente, IA, casos Pix/Sisbajud, TikTok, Feira de Santana e Meta, falhas 4, 5 e 6 do original mais "a retenção que apagou a trilha", "Do tamanho" e sinal de troca próprios.

Correções aplicadas:
- **A1:** retenção de log da conta só para logs de aplicação; registros de acesso e trilhas de auditoria em grupos separados. [Marco Civil, art. 15](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm): 6 meses de registros de acesso a aplicações (Lido); art. 13: 1 ano para provedor de conexão. Nova falha "a retenção que apagou a trilha".
- **A2:** quadros dizem que a fonte é página da ANPD, Planalto, espelho ou imprensa conforme a linha; Res. 15 linkada ao DOU com o espelho LegisWeb indicado como onde o texto foi lido; o Estudo Preliminar é dito "sem força normativa" e "orienta mas não obriga".
- **A3:** livro de eliminações guarda só identificador opaco, data, escopo e retenção legal; base sugerida, a ser confirmada pelo encarregado: prestação de contas (art. 6º, X); prazo proposto: maior retenção de backup mais folga; risco de religação pela restauração explicado.
- **A4:** Pix/Sisbajud: o padrão é o que o BC descreve para o conjunto; a causa do caso CNJ é dita não pública.
- **M1** Res. 2/2022 com exceções (receita, alto risco) e dobro também no incidente (Abstract, conferido pelo revisor em espelho). **M2** tópico compactado sem prazo garantido, coerente com `kafka-parte-2`. **M3** nove lugares. **M4** degraus de volume coerentes (poucos, dezenas, centenas por mês). **M5** embeddings com ressalvas (textos curtos, modelo conhecido). **M6** "pela primeira vez" retirado. **M7** paráfrase Prado Vidigal corrigida. **M8** Feira de Santana pela [Convergência Digital, 26/10/2026](https://convergenciadigital.com.br/governo/anpd-impoe-sancoes-a-prefeitura-de-feira-de-santana-ba-pelo-vazamento-de-dados-medicos-de-1-200-pessoas/) (Lido): 1.241 pessoas, sem comunicação à ANPD nem aos titulares, pedido de informação sem resposta, medidas corretivas, aviso por 6 meses; diagnósticos não citados no artigo. **M9** Bedrock: [página de perfis de inferência](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-support.html) (Lido): consultar destinos por região de origem, não confiar no prefixo, regiões não habilitadas podem guardar prompt e resposta para detecção de abuso; OpenAI: arquivos e bancos vetoriais sem processamento regional (Lido). O exemplo "time em São Paulo chamando o perfil global" foi retirado, porque a página lista origens limitadas para o perfil global e não confirma `sa-east-1`. **M10** nota da Lei 15.352 corrigida. **M11** Sweeney e de Montjoye não citados (não lidos); substituídos pelo critério do art. 12, § 1º. **M12** KEK, DEK, KMS, RIPD, MCP, MP, PL, sal, event store, warehouse, TTL explicados. **M13** títulos de "Como decidir" próprios; caso Shopify em prosa, com a ofuscação descrita como técnica em uso, não descartada.
- **B1 a B11** aplicados (recurso do TikTok, prazo imutável do cofre em conformidade, "no pior caso", art. 18 § 4º, art. 13 § 4º em saúde pública, Snowflake sem total inventado, outras hipóteses do art. 33, preços de us-east-1, link para `do-enunciado-aos-requisitos`, passo 4 do diagrama com a ressalva, sentinela marcado).

Recusado ou não aplicado: nenhum ponto recusado. O rótulo extra sob "backups" no estado final do diagrama não foi acrescentado (espaço no SVG); o texto do passo cobre.

## Correções após a rodada 2 (19/12/2026)

Parte 1:

- **A1:** livro de eliminações. O art. 6º, X (responsabilização) é princípio, não hipótese de tratamento. Hipóteses plausíveis conferidas no art. 7º da LGPD (Planalto): II (obrigação legal ou regulatória) e VI (exercício regular de direitos em processo). A escolha é do controlador com o encarregado. O texto explica o conflito entre as duas funções do livro: remédio para o restore (precisa durar o mesmo prazo que o backup mais antigo) e prova de cumprimento (pode precisar durar mais). O risco de religação acaba quando o último backup expira.
- **A2:** prazo de eliminação: o texto cita o art. 18, § 4º (resposta imediata ou, se não for possível, comunicação de motivos) e o art. 19 (15 dias para a confirmação completa de existência ou acesso). Não afirma prazo legal fixo para a eliminação.
- **M1 a M3 e baixas:** célula da Lei 15.352 restrita aos artigos de autoridade e encarregado; anonimização inclui hash de dado com candidatos conhecidos, com a ressalva do estudo da ANPD sobre processamento unidirecional; tópico compactado cita `max.compaction.lag.ms` e `delete.retention.ms`; sentinela com CPF fictício; estimativa de esforço marcada como leitura do autor.
- **TikTok:** só a lição de eliminação por coorte fica na parte 1; a de demonstrar foi para a parte 2.

Parte 2:

- **A1:** Marco Civil, art. 15 e art. 5º, VIII (Planalto): registro de acesso a aplicações é data e hora de uso a partir de um IP, guardado por seis meses, sob sigilo e em ambiente controlado; não inclui o corpo da requisição. O texto separa três coisas: o registro da lei (IP e horário), o log do gateway e o registro de quem consultou qual titular. Enquadramento como provedor de aplicações fica como pergunta para o jurídico. Falha 3 reescrita (grupo de acesso e trilhas apagados porque não havia política mais longa no prefixo).
- **M5:** política própria mais longa por prefixo no CloudWatch (a da conta substitui a do grupo mesmo se maior; com várias aplicáveis vale a de maior prazo; vale por região), também na prevenção e na lista final.
- **M1:** Res. 2/2022: limite de receita inclui grupo econômico; alto risco descrito como critério geral (larga escala ou impacto significativo) mais um específico (tecnologia emergente, vigilância, decisão automatizada, dado sensível, de criança, adolescente ou idoso).
- **M2:** Pix: 11.003.398 registros (cerca de 11 milhões de pessoas) e aviso de que a mesma chave pode aparecer em mais de um incidente. A inferência extra sugerida pelo revisor não foi acrescentada (não confirmada).
- **M3:** Prado Vidigal: amostra de 39 processos, pequena e de fonte privada; saiu "na maioria dos casos".
- **M4:** TikTok só com a lição de demonstrar; parte 1 referida para a coorte.
- **B1:** frase duplicada sobre a causa do caso CNJ removida. **B2:** "um *gateway* de modelos". **B4:** Meta com a dúvida de fundo sobre legítimo interesse para uso novo.

Não aplicado: B3 (reescrever os itens Bedrock/OpenAI em prosa), opcional; os itens já terminam na consequência. Não verificado: prazo prescricional da ação punitiva da ANPD, citado pelo revisor como argumento para o prazo do livro; o texto não o menciona.
