# Dossiê: OpenTelemetry e eventos largos: achar a agulha no palheiro sem adivinhar (série 23)

Complementa a seção 1 de `00-referencias.md`. Pesquisa e verificação em **14 de dezembro de 2026**.

## 1. Escopo e pergunta central

Por que um time com dezenas de gráficos no painel e milhões de linhas de log continua levando duas horas na madrugada para explicar por que 1,8% das requisições falham — e como o padrão de **evento largo** (*wide event* / *canonical log line* da Stripe) instrumentado sobre **OpenTelemetry** permite cruzar qualquer combinação de atributos de negócio e infraestrutura em segundos, sem prender o código a um fornecedor?

**Fora do escopo (fronteiras):**
- Aula introdutória de "o que são logs, métricas e traces" (filtro zero básico 101).
- Propagação de contexto por filas Kafka/SQS/RabbitMQ e *consumer lag* → já tratado em [Observar sistemas assíncronos](/blog/observar-sistemas-assincronos/) (Série 9).
- Estratégias avançadas de corte de fatura, *tail sampling* multi-nó e arquitetura de retenção fria → aprofundadas no **Artigo 2** desta série.

## 2. Tese em uma frase (visão staff)

Espalhar `logger.info` soltos pelo código produz ruído caro e desconexo, enquanto métricas pré-agregadas proíbem justamente os identificadores de alta cardinalidade onde mora a resposta; a alavanca real é acumular contexto de negócio e de execução ao longo da requisição e emitir **um único evento largo estruturado por passagem no serviço** no bloco `finally`, viajando por OpenTelemetry até um Collector que você controla.

## 3. Aplicação das 6 perguntas dos Engineering Blogs

### Caso âncora: Stripe (*Canonical Log Lines*) + convergência moderna com OpenTelemetry
1. **Qual limite quebrou?** Em alta concorrência, uma única chamada à API gerava dezenas de linhas de log intercaladas com milhares de outras requisições; ao mesmo tempo, painéis de métricas mostravam *que* a taxa de erro subira, mas não podiam carregar `merchant_id`, `api_version`, `idempotency_key` ou contadores finos por requisição sem explodir séries temporais.
2. **Alternativas descartadas:** (a) depender só de métricas com mais etiquetas (explode cardinalidade e fatura: US$ 5 por 100 séries extras/mês em plataformas como Datadog); (b) depender só de distributed tracing com amostragem cega de 1% na entrada (*head sampling*), que descarta 99% das evidências antes de saber se a requisição deu erro de negócio ou ficou lenta.
3. **Preço aceito:** disciplinar o código para enriquecer um objeto de contexto da requisição (via middleware + armazenamento local de contexto assíncrono) e garantir emissão única no encerramento (`finally`/`defer`), além de sanitizar dados sensíveis num ponto central.
4. **Como validar antes de depender disso na crise:** conferir em homologação e num *game day* curto se, diante de uma falha simulada, **uma única consulta filtrando e agrupando o evento largo** responde *quem* foi afetado, *qual versão/flag* estava ativa e *onde* o tempo foi gasto (banco vs chamada externa vs fila local), sem precisar abrir o código-fonte para caçar strings de `console.log`.
5. **O que mudou depois (de 2019 a 2026):** na época da publicação original da Stripe, cada empresa escrevia seu próprio pipeline de logs estruturados (`logfmt`/JSON); hoje o padrão convergiu com o **OpenTelemetry**: o próprio *span* de entrada do serviço (ou um registro OTel Log emitido junto dele com `trace_id` e `span_id`) funciona como o evento largo neutro de fornecedor, roteado por um **OpenTelemetry Collector**.
6. **Tradução "Do tamanho do seu problema":** um time de 4 pessoas não precisa subir cluster de Collectors nem pagar milhares de dólares: um middleware de 50 linhas usando `AsyncLocalStorage` (Node.js) ou `context.Context` (Go) emitindo 1 JSON estruturado por requisição + SDK OpenTelemetry apontando para o tier gratuito/Pro enxuto (ou ClickHouse/Grafana Cloud) já muda da água para o vinho o diagnóstico em produção, a custo adicional zero.

## 4. Modos de falha em produção a cobrir

1. **Perda de contexto assíncrono** (em Node.js quando bibliotecas antigas de callback ou pools customizados quebram a cadeia do `AsyncLocalStorage`; em Go quando alguém cria `context.Background()` no meio da rota em vez de repassar o `ctx` da requisição).
2. **Vazamento de dados pessoais e segredos (PII/credenciais) no evento largo** ao despejar `req.body` ou cabeçalhos brutos sem lista branca/redação no código e no processador `transform`/`attributes` do OTel Collector.
3. **Colocar `user_id` ou `request_id` em métrica achando que métrica é evento largo** (a armadilha financeira número 1: evento largo aguenta cardinalidade infinita porque é uma linha por ocorrência; métrica multiplica séries ativas no produto cartesiano das tags!).
4. **O Collector que cai ou descarta dados justamente na hora do incidente** (fila de exportação sem `memory_limiter` bem calibrado ou envio síncrono bloqueando a aplicação quando o backend de telemetria atrasa).

## 5. Ilustração (`<StepDiagram>`)

Diagrama SVG em 4 passos (100% tokens preto e branco `.dg-*`):
- **Passo 1 — O jeito fragmentado:** 1 requisição gera 6 `logger.info` soltos sem contexto cruzado + 1 métrica agregada `http_errors_total` que sabe o erro, mas não sabe o cliente, a flag nem o tempo gasto no banco.
- **Passo 2 — Contexto vivo na requisição:** na entrada da rota nasce o saco de atributos (`AsyncLocalStorage` / `ctx` / span raiz OTel) com `trace_id`, `build_sha` e `route`.
- **Passo 3 — Enriquecimento pelo caminho:** autenticação adiciona `tenant_id` e `plan`; camada de banco soma `db.queries = 4` e `db.ms = 812`; feature flags gravam `flag.new_checkout = true`; o erro captura `error.code = "LOCK_TIMEOUT"`.
- **Passo 4 — Emissão única no `finally` → OTel Collector:** um único evento largo sai sem bloquear a resposta, passa pelo Collector (redação de PII + lote) e permite responder em segundos: *"100% dos timeouts vieram do build `a8f31c` com `flag.new_checkout = true` em clientes do plano Enterprise"*.

## Correções após a revisão crítica (19/12/2026)

- **Posição única sobre o evento largo:** um registro rico por unidade de trabalho por serviço; com OpenTelemetry, o caminho padrão é o span de entrada do serviço (span raiz local) carregar os atributos; log estruturado separado (mesmo `trace_id`) é a alternativa quando os traces são amostrados e o evento precisa existir sempre. Nova seção "Span de entrada ou log separado" e seção de falhas ajustada a isso.
- **Caso US$ 65 milhões retirado deste artigo:** a fonte (Pragmatic Engineer, mai/2023) não liga a conta de 2021 à cardinalidade; o caso fica só no artigo da fatura, contado como a fonte conta. A conta de cardinalidade agora mostra o número (1,6 M séries × US$ 5/100 = ~US$ 80 mil/mês, preço de lista, ressalva do contrato).
- **Atributos:** `http.status_code` (obsoleto) → `http.response.status_code`; `deployment.canary` e `flag.checkout_v2` → `deployment.environment.name`, `deployment.id`, `feature_flag.key`, `feature_flag.result.variant` (coerente com o artigo de atribuição); atributos da casa com prefixo fictício `acme.`; `error.type` no desfecho. Diagrama ajustado.
- **Caso Stripe expandido** (Brandur Leach, 30/07/2019, Lido pelo revisor): middleware no fim, à prova de falha, Kafka → S3 → Presto/Redshift, esquema fixo, gráficos do painel. Dito que o texto de 2019 não fala de OpenTelemetry (a convergência é leitura do autor do site).
- **Modos de falha novos:** limite de 128 atributos por registro com descarte (spec `otel/common`, Lido 19/12); fila de 2.048 do `BatchSpanProcessor` (spec, conferido pelo revisor); evento que não sai em `SIGKILL`/OOM (raciocínio, marcado "na minha leitura"); amostragem na entrada apagando o evento inteiro. `memory_limiter` descrito como "recusa dados", não "descarta".
- **Custos:** limites de porte alinhados ao artigo da fatura (até ~10 M; 20 a 300 M); Honeycomb Free (20 M eventos/mês; Pro US$ 150 por 50 M) como destino de evento largo; conta do Datadog com ingestão (US$ 340 + 40 contra ~US$ 34 + ingestão restante) e economia de 80% a 90% (antes "80% a 95%"); links das tabelas.
- **Forma:** travessões zerados; "culpado" → "mudança causadora"; cenário marcado como hipotético ("Imagine"); "Artigo N" virou link real ou texto sem número; definição de métricas cortada (zero básico 101); "12 campos" que listava 7 virou lista completa; ordem do molde (Quando usar antes de Como falha); "zero redeploy" condicionado a já exportar para o Collector; "10× a 30×" sem fonte removido; "15/vinte/seis linhas" unificado em seis.
- **Fontes novas:** Jeremy Morrell, *A Practitioner's Guide to Wide Events* (22/10/2024), **Lido** em 19/12: recomenda marcar o span de entrada como principal e pendurar nele o contexto. OpenTelemetry *What is OpenTelemetry* (projeto CNCF, neutro de fornecedor), **Lido**. Especificação *Common* (limite de 128 atributos), **Lido**.

## Correções após a rodada 2 (19/12/2026)

- **Honeycomb:** cada span conta como evento ([docs](https://docs.honeycomb.io/get-started/manage-costs/how-honeycomb-calculates-usage/), **Lido** 19/12: trace de 150 spans = 150 eventos). Porte pequeno refeito: 10 M de requisições em 3 serviços = 30 M de spans de entrada → Pro (US$ 150 por 50 M); gratuito até ~6 M de requisições com 3 serviços, filtrando filhos. Aviso sobre medidor por span na seção do span de entrada.
- **N+1:** números marcados como inventados e com conta fechada (83 × 4 ms ≈ 330 ms de 440 ms = 3/4).
- **Cardinalidade:** rótulos listados casam com a conta (tenant, rota, versão, adquirente = 1,6 M), sem `user_id` nem flags.
- **`deployment.id`:** status "em desenvolvimento" dito; uso para canário marcado como escolha, coerente com Atribuir em minutos. `service.version`: formato não fixado pela convenção.
- **Flags:** `feature_flag.*` descreve uma avaliação por evento; no evento largo, atributo da casa por flag (`acme.flag.<chave>`). Diagrama ajustado.
- **Contadores:** diagrama e texto com os mesmos nomes (`acme.db.queries.count`, `acme.db.duration_ms`); caixa do diagrama aumentada para a linha extra.
- **Stripe:** dito que o post não publica volumes nem custos (lição de método).
- **Amostragem:** gravar a taxa aplicada no evento (`acme.sample_rate`) para estimar contagens (recomendação de Morrell, Lido).
- **Datadog:** dito que o preço é de logs; span indexado tem o mesmo preço de lista, mas a ingestão de traces inclui filhos.
- **Termos:** SLO, BFF, ClickHouse explicados; "PII" no diagrama virou "dados". Lacuna de porte 10 a 20 M explicada como zona de transição.
