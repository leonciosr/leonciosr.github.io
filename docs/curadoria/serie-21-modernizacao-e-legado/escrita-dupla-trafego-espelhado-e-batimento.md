# Dossiê: Escrita dupla, tráfego espelhado e batimento: provar antes de virar a chave

Série 21 — **Modernização de Legado e Migrações sem Parar o Avião** (Artigo 3 de 6). Nível: **Staff**. Pesquisa realizada em 14–15 de dezembro de 2026. Base: seção 3 de [00-referencias.md](./00-referencias.md) somada a busca em documentações vivas (Envoy, Kubernetes Gateway API, Debezium, Netflix DBLog) e relatos industriais recentes.

---

## 1. Escopo

**Pergunta que o artigo responde:** quando caracterizar offline e rotear na borda já não bastam porque há estado vivo e risco financeiro ou de integridade, como provar em produção — com dados reais, concorrência real e latência real — que o caminho novo equivale ao legado, reconciliar divergências silenciosas em background e manter reversão instantânea mesmo depois de virar a escrita?

**O que fica de fora (fronteiras):**
- Arqueologia prévia, costuras (*seams*) e testes de caracterização antes de tocar no código → já coberto no **Artigo 1** ([Antes de mexer no legado: arqueologia e testes de caracterização](/blog/arqueologia-e-testes-de-caracterizacao/)).
- Escolha da primeira fatia, manutenção de roteador fino e fechamento dos últimos 10% → já coberto no **Artigo 2** ([Strangler Fig na trincheira e os últimos 10% que não morrem](/blog/strangler-fig-na-trincheira-e-os-ultimos-10-por-cento/)).
- Desacoplamento de tabelas compartilhadas entre dez serviços, *schema domains* e linters SQL → **Artigo 4** (*Cortar o banco compartilhado sem parar dez serviços*).
- Mecânica básica de tabela *outbox*, falha de processo entre banco e broker e desenho de consumidor idempotente → já coberto na Série 9 em [Publicar sem perder: dual write, Outbox e CDC](/blog/outbox-e-cdc/) e [Idempotência e deduplicação](/blog/idempotencia-e-deduplicacao/).

---

## 2. Tese em uma frase (visão Staff)

Provar antes de virar a chave exige três redes independentes que respondem a perguntas diferentes — **espelhamento e leitura em sombra** validam comportamento e latência no tráfego quente sem expor o cliente; **CDC ou escrita dupla ordenada** mantêm o alvo atualizado sem corrida silenciosa; e **batimento contínuo com janela de tolerância e classificação de divergências** prova que até o dado histórico frio concorda —, e nenhuma virada é segura se a Fase 3 não mantiver escrita reversa para permitir retorno instantâneo sem perder o que foi gravado depois do corte.

---

## 3. O que muda por nível (S, S+, Staff)

| Nível | Como costuma conduzir a prova em paralelo | O salto esperado |
|---|---|---|
| **Sênior (S)** | Liga escrita dupla síncrona na aplicação ("grava no antigo e grava no novo"), roda uma carga única de histórico e confia em testes de homologação ou numa leitura comparada rápida antes de virar o tráfego. | Entender que escrita dupla sem ordenação sofre corrida de atualização concorrente e sobrescrita pela carga retroativa (*backfill*), e que comparar só o tráfego quente deixa o estoque antigo inteiro sem validação. |
| **Sênior maduro (S+)** | Separa leitura dupla assíncrona com orçamento de timeout, usa espelhamento *fire-and-forget* na borda apenas onde é seguro ou com saída externa isolada, escolhe CDC com marcas d'água no lugar de escrita dupla ingênua quando pode e constrói batimento automático com janela de carência (*grace window*). | Classificar divergências entre ruído esperado de contrato, atraso transiente de replicação e regressão real, evitando paralisar a migração por milhares de falsos positivos. |
| **Staff** | Desenha o corte em quatro fases com **reversibilidade garantida após a inversão da escrita** (escrita reversa para o legado durante a janela de estabilização), define critérios numéricos objetivos para avançar cada fase, evita que o espelho duplique cobrança ou sature a produção na carga retroativa e fixa prazo fechado para apagar a arquitetura de transição. | Reconhecer o verdadeiro **ponto de não retorno**: virar a escrita para o novo sem manter o antigo sincronizado em sentido inverso transforma qualquer rollback de emergência em perda de dados ou corrupção contábil. |

---

## 4. Fontes e Extração Crítica

### 4.1. Fontes vivas e recentes (prioridade no artigo)

1. **Envoy Proxy — HTTP Route Components (`RequestMirrorPolicy` / `request_mirror_policies`)**
   - Fonte: [Envoy Proxy Documentation](https://www.envoyproxy.io/docs/envoy/latest/api-v3/config/route/v3/route_components.proto#envoy-v3-api-msg-config-route-v3-routeaction-requestmirrorpolicy) (**Abstract** — verificado via busca oficial em 15/12/2026).
   - O que entrega ao artigo:
     - Mecanismo nativo *fire-and-forget* na borda: Envoy encaminha a requisição primária normalmente, responde ao cliente apenas com o cluster primário e envia uma cópia assíncrona ao(s) cluster(s) sombra sem esperar nem expor erros da cópia.
     - Suporta amostragem fracionada controlada em tempo real (*runtime fraction*), múltiplas políticas de espelhamento por rota, seleção dinâmica por cabeçalho e acrescenta por padrão `-shadow` no cabeçalho de host/autoridade para o destino saber que é tráfego espelhado.
     - Limite operacional crítico documentado: como a transmissão para o espelho é assíncrona, o proxy precisa armazenar o corpo da requisição em buffer (exigindo dimensionamento de memória/limites de buffer para cargas grandes) e não compara as respostas nem bloqueia efeitos colaterais no destino.

2. **Kubernetes Gateway API — `HTTPRequestMirrorFilter`**
   - Fonte: [Kubernetes Gateway API — HTTP Request Mirroring](https://gateway-api.sigs.k8s.io/guides/http-request-mirroring/) (**Abstract** — verificado via busca oficial em 15/12/2026).
   - O que entrega ao artigo:
     - Padronizou o espelhamento de tráfego como filtro declarativo de rota (`RequestMirror`, suporte estendido na especificação, com controle percentual/fracionado nas versões recentes via GEP-3171), desacoplando a estratégia de sombra do código de negócio.
     - Reforça o mesmo limite arquitetural: o filtro clona e envia a requisição fora da linha crítica, mas cabe integralmente à aplicação espelhada não disparar efeitos irreversíveis em sistemas externos ou bancos compartilhados.

3. **Debezium — Incremental Snapshots & Outbox Event Router (documentação estável)**
   - Fontes: [Debezium Signalling (snapshots incrementais)](https://debezium.io/documentation/reference/stable/configuration/signalling.html) (a página antiga `operations/incremental-snapshots.html` dá 404 em 19/12/2026) e [Debezium Outbox Event Router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html) (**Abstract** — verificado via busca oficial em 15/12/2026).
   - O que entrega ao artigo:
     - Mostra como a indústria resolve hoje a corrida entre carga retroativa de histórico (*backfill*) e fluxo vivo sem travar tabelas de produção: **snapshots incrementais em fatias por chave primária** intercalados com a leitura contínua do log de transações (*WAL* / *binlog*), acionados dinamicamente por tabela de sinalização.
     - Garantia de entrega *at-least-once*: eventos de snapshot e do log chegam como fluxo unificado e exigem destino idempotente para absorver reentregas em reinícios ou rebalanceamentos.

4. **Netflix Tech / arXiv — *DBLog: A Watermark Based Change-Data-Capture Framework* (Andreakis e Papapanagiotou, 2019–2020)**
   - Fonte: [DBLog (arXiv:2010.12597)](https://arxiv.org/abs/2010.12597) (**Abstract** — verificado via busca em 15/12/2026).
   - O que entrega ao artigo:
     - Base teórica e prática adotada pelo Debezium e pelo Apache Flink CDC: antes e depois de ler cada fatia histórica ordenada por chave primária, o leitor registra uma **marca d'água inferior (*low watermark*)** e uma **marca d'água superior (*high watermark*)** no log de transações. Se qualquer evento vivo no log tocar uma chave primária dentro da janela entre as duas marcas d'água, a leitura estática da fatia para aquela chave é descartada em favor do evento vivo mais novo — criando um "corte virtual" equivalente a um retrato consistente sem parar nem bloquear escritas.

5. **Uber Engineering — *Migrating a Trillion Entries of Uber's Ledger Data from DynamoDB to LedgerStore***
   - Fonte: [Uber Engineering Blog](https://www.uber.com/en-US/blog/migrating-from-dynamodb-to-ledgerstore/) (**Lido** em 19/12/2026, post de 11/04/2024; o slug antigo dava 404. Confirmado no texto: maior job de validação com 760 bilhões de registros, 70 TB compactados, em Spark; AIMD no backfill; leitura com fallback para o DynamoDB no início; DynamoDB mantido por um mês após parar a escrita. O valor de 6 milhões de dólares ao ano NÃO está no post, só em sínteses de terceiros: não citar).
   - Aplicação das 6 perguntas obrigatórias:
     1. **Qual limite quebrou?** Custos crescentes no AWS DynamoDB e necessidade de um armazenamento transacional próprio para dados contábeis imutáveis em escala superior a um trilhão de entradas (*LedgerStore* sobre *Docstore*), gerando economia reportada pelos autores de cerca de 6 milhões de dólares ao ano após a conclusão.
     2. **Alternativas descartadas:** migração com parada ou confiança exclusiva em validação ao vivo (leitura sombra só cobre registros recentes/quentes e deixa anos de histórico frio sem verificação).
     3. **Preço aceito:** pipeline em múltiplos estágios com escrita dupla em sombra nos serviços de pagamento, carga retroativa (*backfill*) controlada por limitadores de taxa adaptativos (estilo *AIMD* — aumento aditivo / redução multiplicativa, inspirado em controle de congestionamento TCP) para não causar negação de serviço interna sobre os bancos em produção, e reconciliação offline massiva em Apache Spark (segundo sínteses do relato, comparando lotes da ordem de centenas de bilhões de registros e dezenas de terabytes compactados).
     4. **Como provaram antes de virar:** validação em sombra sobre o tráfego vivo buscando altíssima exatidão (meta reportada pelos autores na faixa de 99,99% a 99,9999%) somada à reconciliação offline varrendo o estoque histórico inteiro.
     5. **Tradução "Do tamanho do seu problema":** você não precisa de Apache Spark para reconciliar centenas de milhares ou alguns milhões de linhas; o princípio que transfere é o **mesmo**: (a) carga retroativa com freio dinâmico ligado à saúde do banco primário e (b) reconciliação em lote cobrindo dados frios que nunca recebem tráfego ao vivo durante a janela de testes.

6. **Martin Fowler / Thoughtworks — *Patterns of Legacy Displacement* (2024) e *Dark Launching***
   - Fontes: [Patterns of Legacy Displacement](https://martinfowler.com/articles/patterns-legacy-displacement/) (**Lido**, atualizado 05/03/2024) e [Dark Launching](https://martinfowler.com/bliki/DarkLaunching.html) (**Abstract** — verificado via busca em 15/12/2026).
   - O que entrega ao artigo:
     - Formaliza *Dark Launching* (executar o comportamento novo para usuários reais sem expor a saída na interface, permitindo execução paralela para comparação de carga, latência e equivalência) e situa a execução paralela dentro da **arquitetura de transição** temporária que precisa ser removida no fim.

### 4.2. Marcos históricos e casos clássicos (contexto temporal explícito)

7. **GitHub — *Scientist: Measure Twice, Cut Once* (Jesse Toth, 2016, rev. 2020)**
   - Fonte: [GitHub Blog — Scientist](https://blog.github.com/developer-skills/application-development/scientist/) (**Lido**).
   - Por que entra como marco: consolidou o padrão de experimento em produção no caminho da aplicação (controle vs. candidato, embaralhamento da ordem de execução para expor efeitos de cache ou estado compartilhado, medição separada de latência e publicação de divergências).
   - Alerta explícito do próprio artigo: **nunca usar em operações com efeitos colaterais** (escritas, envio de notificações ou invalidação de cache). Em 2026–2027, o padrão segue vivo na essência, aplicado principalmente em rotas de leitura/cálculo puro ou combinado com espelhamento de borda em proxies como Envoy.

8. **Stripe — *Online migrations at scale* (Jacqueline Xu, 2017)**
   - Fonte: [Stripe Blog — Online migrations](https://stripe.com/blog/online-migrations) (**Lido**).
   - Por que entra como marco: desenhou de forma cristalina a anatomia das **4 fases** em centenas de milhões de assinaturas com zero parada:
     - Fase 1: escrita dupla com rampa gradual + cópia preguiçosa (*lazy copy*) em atualizações + carga retroativa distribuída (*backfill*) buscando IDs fora do banco primário para não sobrecarregá-lo.
     - Fase 2: leitura validada em sombra via *Scientist* comparando as duas tabelas em tempo real até zerar discrepâncias.
     - Fase 3: **inversão da fonte da verdade** (passa a escrever primeiro no novo e espelhar no antigo) somada a travas para caçar leituras ou escritas tardias ainda presas ao esquema velho.
     - Fase 4: limpeza e desligamento do legado.
   - Nota crítica: no caso Stripe, descobrir IDs via snapshot no Hadoop/Scalding reflete a escala de 2017 da empresa; hoje, em bancos relacionais comuns, o mesmo princípio usa réplica de leitura ou captura de log incremental (CDC), mantendo intacta a lógica das 4 fases.

9. **Slack — *Scaling Datastores at Slack with Vitess* (2020)**
   - Fonte: [Slack Engineering — Scaling Datastores at Slack with Vitess](https://slack.engineering/scaling-datastores-at-slack-with-vitess/) (**Lido**).
   - O que entrega: para migrar até 2,3 milhões de consultas por segundo no pico sem parada, combinaram escrita dupla, carga retroativa de tabelas e um sistema paralelo dedicado de **diferenciação por leitura dupla** (*double-read diffing*) para provar equivalência semântica antes da virada.

---

## 5. Trade-offs e Modos de Falha em Produção

1. **Espelhar rotas com efeito colateral externo ("cobrança dupla fantasma"):**
   - Ligar espelhamento de tráfego num proxy (Envoy / Gateway API) em rotas de criação de pedido, pagamento ou envio de mensagem faz o serviço candidato executar a requisição viva e acionar o provedor externo pela segunda vez — duplicando cobranças, webhooks, notas fiscais ou escrevendo nas tabelas antigas se os dois serviços ainda compartilharem credenciais ou banco.
2. **Escrita dupla síncrona sem ordem (corrida de intercalação + falha parcial):**
   - Gravar no banco A e depois no banco B fora de uma transação compartilhada abre três buracos: (a) A grava e B falha por timeout, deixando divergência silenciosa; (b) duas atualizações concorrentes (`T1` e `T2`) chegam em ordem normal em A e invertida em B por atraso de rede ou pausa de runtime, deixando o dado novo preso num estado passado sem nenhum erro nos logs; (c) se a escrita dupla for síncrona na linha da requisição, a latência de cauda e a disponibilidade do sistema caem para o pior dos dois bancos.
3. **Carga retroativa (*backfill*) atropelando escrita viva ou derrubando o banco primário:**
   - Dois erros clássicos juntos: rodar leitura pesada de varredura no banco primário saturando IOPS/conexões de clientes reais, ou o trabalhador de carga retroativa gravar um registro antigo no destino *depois* que a escrita dupla ao vivo já gravou uma atualização mais recente — revertendo o registro no silêncio.
4. **Confiar só em leitura em sombra (cegueira de dado frio) ou ignorar a janela de replicação (alarme falso infinito):**
   - Leitura em sombra só enxerga os registros acessados durante o experimento; cadastros inativos, saldos antigos e contratos anuais não aparecem ali e explodem meses depois. Por outro lado, comparar banco antigo e novo sem respeitar o atraso natural de propagação assíncrona (*grace window*) acusa milhares de falsas divergências por minuto em registros em trânsito.
5. **Virar a chave na Fase 3 sem escrita reversa (ponto de não retorno acidental):**
   - Mudar a escrita primária para o banco novo e parar de atualizar o antigo no mesmo instante parece economizar trabalho, mas destrói o rollback instantâneo: cinco minutos depois da virada, qualquer regressão grave coloca você diante de um dilema impossível — aceitar perda das transações novas ao voltar para o antigo, ou consertar o sistema novo em pânico sob queda de produção.

---

## 6. Ilustração que Ensina (`<StepDiagram>`)

Um `<StepDiagram>` em 4 passos (SVG estritamente em preto e branco com classes `.dg-*`, zero cores hex literais), cobrindo o ciclo completo das **4 fases reversíveis**:
- **Passo 1 — Fase 1 (Escrita espelhada / CDC + carga retroativa freada):** legado é a fonte da verdade e atende 100% das leituras; alterações seguem por CDC/outbox (ou escrita ordenada) e carga retroativa controlada por taxa preenche o histórico sem travar a produção.
- **Passo 2 — Fase 2 (Leitura em sombra + batimento contínuo):** cliente ainda recebe só a resposta do legado; o novo recebe leitura em sombra assíncrona (sem efeitos externos) e um motor de batimento contínuo compara dados quentes e frios respeitando a janela de propagação e separando ruído de regressão real.
- **Passo 3 — Fase 3 (Virada de leitura + escrita invertida com rollback imediato):** leituras sobem por rampa até 100% no novo; o novo vira a fonte da verdade das escritas, mas **continua sincronizando o legado em sentido inverso** durante a janela de estabilização — garantindo retorno em segundos sem perda de dados se algo quebrar.
- **Passo 4 — Fase 4 (Desligamento limpo):** legado entra em modo somente leitura para caçar acessos remanescentes, encerra a sincronização reversa, apaga o código de transição e desliga o banco antigo.

---

## 7. Esqueleto do Artigo e Conexões Internas

1. **Abertura (cenário realista + tese):** migração de um módulo crítico de cobrança ou saldo que passou em homologação, recebeu *Strangler Fig* na borda, mas ao virar 10% do tráfego gera divergência de saldo silenciosa descoberta só no fechamento contábil — porque faltou provar equivalência sob dados vivos, concorrência real e histórico completo.
2. **Leitura dupla assíncrona (*shadow reads*): comparar no caminho quente sem punir o usuário:**
   - Execução paralela controle vs. candidato; embaralhamento de ordem (lição do *Scientist*, 2016, como marco contextualizado); orçamento rígido de tempo limite e isolamento de falhas para nunca degradar a resposta do usuário; por que nunca rodar experimentos desse tipo em operações com efeitos colaterais.
3. **Espelhamento de tráfego (*traffic mirroring*) na borda — e o perigo da cobrança duplicada:**
   - Como funciona na camada de rede em 2026 (Envoy *RequestMirrorPolicy* e Kubernetes Gateway API *HTTPRequestMirrorFilter*): *fire-and-forget*, amostragem fracionada, marcação de cabeçalho (`-shadow`), custo de buffer de corpo.
   - Regra de ouro para não duplicar efeitos externos: nunca espelhar escrita contra credenciais reais de pagamento, e-mail, webhook ou banco compartilhado; exigir ambiente/adaptador sombra com efeitos externos bloqueados ou simulados.
4. **A armadilha da escrita dupla síncrona — e por que CDC ou versão monotônica vencem:**
   - Os três erros da escrita dupla na aplicação: falha parcial, corrida por intercalação (`T1`/`T2` invertidas) e atropelamento pela carga retroativa (*backfill*).
   - Quando usar CDC a partir do log de transações (Debezium + *incremental snapshots* com marcas d'água do DBLog da Netflix, linkando [Publicar sem perder: dual write, Outbox e CDC](/blog/outbox-e-cdc/)) vs. escrita dupla ordenada por versão monotônica + carga retroativa com limitador de taxa adaptativo (caso Uber *LedgerStore*).
5. **Batimento automatizado contínuo: janela de carência e triagem de divergências:**
   - Por que leitura em sombra não enxerga dado frio (Uber *LedgerStore*, Slack *Vitess*).
   - Anatomia do motor de batimento: amostragem quente + varredura de estoque em fatias com freio; **janela de reconciliação** (*grace window*) + rechecagem antes de alertar; e classificação obrigatória em três baldes (**divergência transiente**, **ruído esperado / higienização acordada** vs. **regressão real**).
6. **O corte em 4 fases com reversão em segundos:**
   - `<StepDiagram>` detalhando as 4 fases (inspiradas na disciplina da Stripe, generalizadas para bancos modernos).
   - O ponto crítico que quase todo time pula: **escrita reversa na Fase 3** como condição física para rollback instantâneo sem perda de dados.
7. **`## Como falha em produção`** (4 modos concretos: espelho que cobra o cliente duas vezes; corrida silenciosa que deixa dado velho no banco novo; *backfill* que derruba a produção ou sobrescreve dado novo; Fase 3 sem escrita reversa que bloqueia o rollback).
8. **`## Do tamanho do seu problema`** (tabela prática comparando time enxuto em banco único/módulo, plataforma de médio porte com proxy + CDC gerenciado e escala massiva estilo Uber/Slack/Stripe).
9. **`## Quando usar e quando evitar`**
10. **`## Como decidir (visão staff)`** (5 perguntas objetivas antes de aprovar qualquer corte em produção).
11. **`## Para aprofundar`** (documentações vivas de Envoy, Kubernetes Gateway API, Debezium e textos recentes da Thoughtworks / Uber no topo; marcos como DBLog 2019–2020, Slack 2020, Stripe 2017 e GitHub Scientist 2016 com contexto temporal explícito).

## Correções da revisão (19/12/2026)

- **Stripe:** as quatro fases do artigo são adaptação, não a estrutura da Stripe. O post de 2017 descreve escrita dupla, troca das leituras, troca das escritas (escreve no novo e arquiva no antigo) e remoção do dado antigo, com escrita dupla no código da aplicação e Scientist na leitura. Batimento do estoque frio e ponte reversa por CDC são acréscimo do artigo.
- **Scientist:** post de 3/2/2016 (atualizado em 2020) sobre uma reescrita de vários anos do código de permissões; a reescrita não foi "em 2016". O orçamento isolado de tempo não está no post (é acréscimo). O aviso do post é sobre efeitos colaterais e gravar no mesmo banco do controle; cache compartilhado e efeitos externos são extensão do autor.
- **Ponte reversa:** replicação reversa assíncrona não garante "zero perda" nem retorno "em segundos"; a perda fica limitada ao que está em voo na ponte. Armadilhas: eco do CDC reverso, conflito de escritores, colisão de identificadores.
- **Preço (Lido):** [AWS DMS pricing](https://aws.amazon.com/dms/pricing/) e lista de preços oficial da AWS (arquivo `AWSDatabaseMigrationSvc`, us-east-1, publicação de 10/12/2026): `dms.t3.medium` US$ 0,0745/h (Single-AZ), `dms.r5.large` US$ 0,176/h (Single-AZ) e US$ 0,353/h (Multi-AZ). Em 730 h/mês: cerca de US$ 54 e US$ 128.
