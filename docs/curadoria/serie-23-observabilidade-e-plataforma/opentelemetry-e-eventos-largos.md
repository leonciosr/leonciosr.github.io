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
