---
title: 'A bazuca e o carro básico'
description: 'Por que a empresa grande escolhe Kafka e um gateway robusto e quem empreende não deveria: o custo de uma ferramenta poderosa em dinheiro, gente, conceitos e plantão, e a escada que leva do mais simples à escala.'
date: 2026-12-11
tags: ['System Design', 'Arquitetura', 'Custo']
cover: ../../assets/blog/a-bazuca-e-o-carro-basico.jpeg
series: arquitetura-do-tamanho-certo
draft: true
---

Dois engenheiros recebem o mesmo problema numa segunda-feira: "depois que o pedido é confirmado, precisamos avisar o cliente, atualizar o estoque e mandar o dado para o financeiro, sem travar a resposta para quem comprou". Um deles trabalha numa empresa de pagamentos com fluxo transacional intenso. O outro está montando, com mais uma pessoa, o sistema de uma rede pequena de padarias.

O primeiro desenha um tópico no Kafka (uma plataforma de log distribuído: as mensagens ficam gravadas em ordem e vários sistemas leem o mesmo fluxo, cada um no seu ritmo). O segundo, se for bom, cria uma tabela de tarefas no Postgres que já usa e um processo que a esvazia. Os dois acertaram. E se trocarem de cadeira sem trocar de cabeça, os dois erram.

É sobre isso esta série. Quem passou anos numa empresa grande aprende a usar ferramentas poderosas e aprende bem. O problema começa quando essas ferramentas viram o padrão mental para qualquer problema, como quem usa uma bazuca para matar uma mosca ou compra um carro esportivo para ir ao trabalho todo dia. O carro básico leva você ao mesmo lugar, gasta menos, qualquer oficina conserta, e você não precisa aprender a pilotar.

## Quando eu precisei decidir o básico

Quando comecei a empreender, mesmo entendendo de muita coisa, senti a dificuldade de decidir o básico. Em que sistema subir? Onde hospedar? Quais recursos de nuvem eu preciso de fato? Fala-se muito em AWS, mas do catálogo de centenas de serviços, do que eu preciso de verdade?

O exemplo que eu uso é o gateway de API, a peça que fica na frente dos serviços e cuida de rotas, autenticação, limite de requisições e registro de chamadas. Existem vários no mercado, e o [Kong](https://github.com/Kong/kong) é um dos mais conhecidos: código aberto, extensível por plugins, com controle de tráfego, autenticação, transformação de requisições e, nas versões recentes, até governança de chamadas a modelos de linguagem. É uma ferramenta excelente. A pergunta que vale fazer é outra: quando um Kong tem valor, e em que ecossistema?

Num sistema para uma padaria, ele quase certamente não tem. A padaria tem um aplicativo, um backend e talvez um painel para o balcão. Não tem dezenas de APIs publicadas para parceiros, não tem dez times precisando de política de acesso centralizada, não cobra pelo uso da API. O que ela precisa na frente do backend (certificado TLS, a criptografia do HTTPS; redirecionamento; um limite básico de requisições) um proxy reverso (um programa na frente do backend que recebe as requisições e as repassa) como Nginx ou Caddy resolve, e muitas plataformas de hospedagem já entregam pronto.

Essa é, para mim, a essência do engenheiro que constrói com pouco: crivo crítico sobre o que é suficiente. Não é desprezo por ferramenta poderosa. É saber que toda ferramenta tem um preço, e que boa parte desse preço não está na tabela.

## Por que a empresa grande escolhe a bazuca, e acerta

Antes de defender o carro básico, vale entender por que a escolha da empresa grande costuma ser racional.

Num fluxo de pagamentos com volume alto, o mesmo evento (uma transação autorizada, por exemplo) interessa a muitos sistemas: antifraude, conciliação, notificação, contabilidade, análise de dados. Cada um é de um time diferente, com ritmo e prioridade próprios. Às vezes é preciso reprocessar o dia de ontem porque um consumidor tinha um defeito. Às vezes a auditoria pede o histórico. A ordem dos eventos de um mesmo cartão importa. Esses são, na minha leitura, os quatro motivos que fazem um log como o Kafka se pagar: **retenção e reprocessamento** (o famoso *replay*), **muitos consumidores independentes** lendo o mesmo fluxo, **ordem por chave com vazão alta** e **integração entre times por eventos**.

E há um detalhe que quase ninguém diz em voz alta: na empresa grande, o custo marginal da bazuca é baixo. Já existe um time de plataforma que opera o cluster, faz as atualizações, mantém o painel e atende o plantão. Em muitas empresas, para o time de produto, criar mais um tópico custa um pedido num formulário. A conta da ferramenta foi paga uma vez e é dividida por dezenas de times. O orçamento comporta, o volume justifica e as exigências (auditoria, disponibilidade, regulação) pedem.

Quem sai dessa empresa para empreender costuma levar o hábito e deixa para trás exatamente a parte que tornava o hábito barato: o time de plataforma.

## O custo que não aparece na tabela de preços

Quando alguém compara ferramentas, normalmente compara a fatura. A fatura é a parte menor da conta. Uma ferramenta poderosa cobra em quatro moedas.

**Dinheiro.** Esta é a parte visível, e mesmo ela engana. Um Kafka gerenciado no [Amazon MSK Serverless](https://aws.amazon.com/msk/pricing/) cobra US$ 0,75 por hora de cluster (tabela de dezembro de 2026), ligado ou não: cerca de US$ 548 por mês só de base, antes de partições, dados e rede. Há opções de entrada mais baratas (a [Aiven](https://aiven.io/pricing/kafka) cobra US$ 35 por mês no plano Developer), então a fatura sozinha raramente decide. Uma tabela de tarefas no Postgres que você já paga custa perto de zero a mais. O volume processado pode ser exatamente o mesmo.

**Gente.** Alguém precisa saber configurar, atualizar, dimensionar e consertar. A própria Confluent, que vende Kafka gerenciado, lista as pessoas como o [maior custo de operar Kafka por conta própria](https://www.confluent.io/blog/cost-build-data-streaming-platform/). Ela estima de US$ 300 mil a US$ 500 mil por ano para um time com cobertura 24 horas; é número de fornecedor interessado em vender a alternativa, então eu tomaria a direção, não o valor. Numa empresa de duas pessoas, "alguém" é você, e cada hora gasta na ferramenta é uma hora a menos no produto.

**Conceitos.** Todo mundo que mexe no sistema precisa aprender o vocabulário da ferramenta. No Kafka: partição, grupo de consumidores, *offset* (a posição de leitura de cada consumidor), rebalanceamento, retenção, compactação. No Kong: serviços, rotas, consumidores, plugins, plano de controle (onde você configura) e plano de dados (por onde o tráfego passa). Cada conceito é mais um lugar onde um defeito pode morar e mais um assunto para ensinar à próxima pessoa que entrar.

**Plantão.** Ferramenta nova traz modos de falha novos, e eles aparecem às três da manhã. A pergunta certa, numa empresa pequena, não é "quanto custa o broker" (o servidor do Kafka). É "quem acorda quando ele cair, e essa pessoa sabe o que fazer?".

Dan McKinley escreveu sobre isso em 2015 num texto que virou referência, [Choose Boring Technology](https://mcfunley.com/choose-boring-technology) ("escolha tecnologia sem graça"). A ideia central é que cada empresa tem cerca de três "fichas de inovação" para gastar, e cada tecnologia nova consome uma. Tecnologia madura tem defeitos conhecidos e documentados; tecnologia nova traz, além dos riscos que você consegue nomear, os que você nem sabe que existem. E a frase que eu mais gosto do texto diz que o custo de longo prazo de manter um sistema funcionando de forma confiável supera, de longe, qualquer incômodo que você encontre ao construí-lo. Escolher a ferramenta mais confortável para construir é otimizar a parte barata.

## Escalar também tem um preço

Existe um argumento técnico, não só econômico, contra começar pelo distribuído.

Em 2015, Frank McSherry publicou [Scalability! But at what COST?](https://www.frankmcsherry.org/graph/scalability/cost/2015/01/15/COST.html), depois transformado num [artigo com Michael Isard e Derek Murray](https://www.usenix.org/conference/hotos15/workshop-program/presentation/mcsherry) no HotOS daquele ano. COST é a sigla para a "configuração que supera uma única *thread*": quanto hardware um sistema distribuído precisa antes de ficar mais rápido que um programa competente rodando num só núcleo. Ele pegou os resultados publicados de sistemas de processamento de grafos e rodou o mesmo cálculo num notebook, com uma *thread*: 20 iterações de PageRank (o algoritmo que calcula a importância de cada nó de um grafo, como as páginas de uma rede) no grafo de seguidores do Twitter. Os números dos sistemas distribuídos vêm de outro artigo, o do GraphX (OSDI 2014), com 128 núcleos.

| Sistema | Núcleos | Tempo no grafo do Twitter (20 iterações de PageRank) |
|---|---|---|
| Spark | 128 | 857 s |
| Giraph | 128 | 596 s |
| GraphX | 128 | 419 s |
| GraphLab | 128 | 249 s |
| Uma *thread*, versão simples | 1 | 300 s |
| Uma *thread*, arestas reordenadas (curva de Hilbert) | 1 | 110 s |

Com 128 vezes mais núcleos, nenhum dos sistemas distribuídos superou de forma consistente a versão simples de uma *thread* (o GraphLab ganha por pouco no grafo do Twitter e perde no segundo grafo do artigo; o GraphX faz o contrário), e todos perdem para a versão com as arestas reordenadas. A explicação dele é desconfortável: esses sistemas escalam bem em parte porque introduzem muito trabalho extra, e trabalho extra se divide bem entre máquinas. A curva de escala fica bonita; o tempo absoluto, nem tanto.

A lição para quem empreende não é "nunca distribua". É que "escala" é uma propriedade que você paga em eficiência, e só compensa quando o problema não cabe mais no simples. Uma máquina bem usada vai muito mais longe do que a intuição sugere.

## Pinterest: quando a bazuca quase derruba a casa

O caso mais didático que conheço é o do Pinterest, contado por Yashwanth Nelapati e Marty Weiner numa palestra [resumida pelo High Scalability](https://highscalability.com/scaling-pinterest-from-0-to-10s-of-billions-of-page-views-a/) em 2013.

O site nasceu em março de 2010 com dois fundadores, um engenheiro, um servidor web pequeno e um MySQL pequeno. Até aí, carro básico. Em setembro de 2011, com três engenheiros e o tráfego dobrando a cada mês e meio, a pilha tinha virado um catálogo: MySQL dividido por função, Cassandra, Membase, Memcache, Redis, Elasticsearch e três clusters de MongoDB. Cinco tecnologias de banco de dados principais, só para os dados, cuidadas por três pessoas.

As ferramentas de clustering automático, que prometiam resolver a escala sozinhas, viraram a fonte dos problemas. Segundo o relato, o algoritmo de gerenciamento do cluster era um ponto único de falha, e um defeito nele derrubou o site quatro vezes. Um rebalanceamento de dados travou sem ferramenta nem comunidade para ajudar no diagnóstico. Numa falha de autoridade, um nó secundário se declarou primário no meio da sincronização, e cerca de 20% dos dados se perderam.

A saída foi descer a escada: em janeiro de 2012, com seis engenheiros, o Pinterest rodava em MySQL fragmentado (o *sharding*, dividir os dados entre vários bancos iguais), Redis, Memcache e Solr. Cassandra e Mongo saíram. O critério passou a ser tecnologia madura, simples, bem suportada e que escala adicionando mais do mesmo. A frase dos próprios engenheiros resume: *"It will fail. Keep it simple."* (vai falhar, então mantenha simples).

Repare que o problema do Pinterest não foi falta de ferramenta poderosa. Foi excesso, cedo demais, com gente de menos para entender cada uma.

## Por que a gente escolhe a bazuca mesmo assim

Se o argumento é tão claro, por que tanta gente começa pelo Kafka, pelo Kubernetes, pelo gateway corporativo?

Uma parte é hábito, como já falei. Outra parte tem nome e tem número. Um grupo de pesquisadores (Fritzsch, Wyrich, Bogner e Wagner) estudou o que se chama de [desenvolvimento orientado a currículo](https://arxiv.org/abs/2101.12703) (*résumé-driven development*): escolher tecnologia pelo que ela faz pelo seu currículo, não pelo que faz pelo produto. Numa pesquisa com 591 profissionais, cerca de 82% dos que trabalham na parte técnica disseram acreditar que usar tecnologia da moda os torna mais atraentes para empregadores, e cerca de 60% dos que contratam disseram que as tendências influenciam as vagas que abrem.

Ou seja: a percepção dos próprios profissionais é que o mercado recompensa a bazuca. Eu não acho que a resposta seja culpar quem escolhe assim. A escolha costuma ser racional para a carreira e irracional para a empresa, e quem decide arquitetura precisa enxergar esse conflito, inclusive em si mesmo.

Nas entrevistas técnicas que conduzo, vejo o mesmo foco errado vindo de outro lado. Muitos candidatos, inclusive sênior e staff, tratam a avaliação como uma prova de código e passam pelo problema sem entendê-lo: o ecossistema, o que influencia o sistema e o que ele influencia, o fluxo. Poucos perguntam qual é o volume, quem usa, o que acontece se aquilo falhar. Menos ainda propõem a solução mais simples que resolve e conferem se o problema foi de fato resolvido. A maior parte das falhas que vejo não é falta de conhecimento de ferramenta. É falta de foco no problema real.

## A escada

A ideia que vai se repetir em todos os artigos da série é uma escada com três degraus. Para cada necessidade comum (fila, busca, cache, gateway, observabilidade) existe uma opção simples, uma intermediária e uma de escala, e existe um sinal, medido, que diz quando subir.

<figure>
<svg class="dg" viewBox="0 0 640 300" role="img" aria-label="Escada com três degraus que sobem da esquerda para a direita. Degrau 1, o que você já tem: Postgres, proxy reverso e logs da plataforma, com custo marginal perto de zero. Degrau 2, serviço gerenciado pago por uso: fila e gateway da nuvem, Redis gerenciado, pagando pelo que usa. Degrau 3, plataforma de escala: Kafka, Kong, OpenSearch e Datadog, com piso fixo, gente e plantão. Entre cada degrau, uma seta rotulada sinal medido. Acima, a nota de que o custo em dinheiro, gente, conceitos e plantão sobe a cada degrau.">
  <defs>
    <marker id="dg-arrow-escada" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
    </marker>
  </defs>
  <text class="dg-text dg-text--soft" x="10" y="24">custo em dinheiro, gente, conceitos e plantão</text>
  <path class="dg-line dg-line--dashed" d="M10 38 L360 38" marker-end="url(#dg-arrow-escada)" />
  <rect class="dg-box" x="10" y="200" width="190" height="90" rx="6" />
  <text class="dg-text" x="22" y="222">1. O que você já tem</text>
  <text class="dg-text dg-text--soft" x="22" y="244">Postgres, proxy reverso,</text>
  <text class="dg-text dg-text--soft" x="22" y="262">logs da plataforma</text>
  <text class="dg-text dg-text--mono" x="22" y="282">custo marginal ≈ 0</text>
  <rect class="dg-box" x="220" y="130" width="190" height="160" rx="6" />
  <text class="dg-text" x="232" y="152">2. Gerenciado por uso</text>
  <text class="dg-text dg-text--soft" x="232" y="174">fila e gateway da nuvem,</text>
  <text class="dg-text dg-text--soft" x="232" y="192">Redis gerenciado</text>
  <text class="dg-text dg-text--mono" x="232" y="212">paga o que usa</text>
  <rect class="dg-box dg-box--solid" x="430" y="60" width="200" height="230" rx="6" />
  <text class="dg-text dg-text--on" x="442" y="82">3. Plataforma de escala</text>
  <text class="dg-text dg-text--on" x="442" y="104">Kafka, Kong,</text>
  <text class="dg-text dg-text--on" x="442" y="122">OpenSearch, Datadog</text>
  <text class="dg-text dg-text--mono dg-text--on" x="442" y="142">piso fixo, gente,</text>
  <text class="dg-text dg-text--mono dg-text--on" x="442" y="158">plantão</text>
  <path class="dg-line" d="M105 196 L105 168 L216 168" marker-end="url(#dg-arrow-escada)" />
  <text class="dg-text dg-text--soft" x="112" y="160">sinal medido</text>
  <path class="dg-line" d="M315 126 L315 100 L426 100" marker-end="url(#dg-arrow-escada)" />
  <text class="dg-text dg-text--soft" x="322" y="92">sinal medido</text>
</svg>
<figcaption>A escada da série: cada degrau resolve mais e cobra mais. Subir é uma decisão disparada por um sinal medido, não pelo hábito.</figcaption>
</figure>

**Degrau 1: o que você já tem.** O banco que já está rodando, o proxy que a plataforma de hospedagem já oferece, os logs que já saem de graça. O custo marginal é perto de zero, e o custo de conceitos também: você já conhece a peça. Para fila, isso significa uma tabela no Postgres com `SELECT ... FOR UPDATE SKIP LOCKED` (a cláusula que faz cada processo pegar uma tarefa diferente sem esperar o outro). Parece coisa de projeto pequeno até você ver que a 37signals roda [cerca de 20 milhões de tarefas por dia](https://dev.37signals.com/solid-queue-v1-0/) no HEY numa fila em banco relacional (o mecanismo é o mesmo, mas lá o banco não é Postgres, e a operação tem 800 *workers*, os processos que executam as tarefas, em 74 máquinas virtuais: é prova de que o mecanismo escala, não de que dá para ignorar a operação).

**Degrau 2: gerenciado e pago por uso.** Um serviço de nuvem que outra empresa opera e que cobra pelo que você usa: uma fila como o SQS, um gateway como o API Gateway da AWS, um Redis gerenciado. Você paga pouco com pouco volume e não opera servidor. O preço escondido é o risco da cauda: pago-por-uso transfere o risco do pico para a fatura (voltamos a isso abaixo).

**Degrau 3: plataforma de escala.** Kafka, Kong, OpenSearch, Datadog. Resolvem problemas que os degraus de baixo não resolvem, e cobram piso fixo, gente que entende e plantão.

Três regras acompanham a escada. A primeira: comece no degrau mais baixo que resolve o problema de hoje com folga. A segunda: escreva o sinal de troca **antes** de precisar dele, com número, para que a decisão de subir seja disparada por dado e não por ansiedade. A terceira, emprestada do Discord, que começou com tudo num único MongoDB de propósito e migrou quando os dados deixaram de caber na memória: [construa rápido, mas sempre com um caminho para algo mais robusto](https://discord.com/blog/how-discord-stores-billions-of-messages). O carro básico só é boa escolha se a estrada para o próximo carro existir. Uma fila no Postgres escondida atrás de uma interface sua troca de degrau em dias; uma fila no Postgres espalhada em consultas por todo o código vira um projeto de meses.

## A padaria e o Kong, com números

Voltemos ao gateway, agora com conta. Os números abaixo são de um cenário hipotético, para ilustrar a ordem de grandeza.

Imagine que a rede de padarias recebe 300 pedidos por dia pelo aplicativo, e que cada pedido, somando navegação, carrinho e pagamento, gera umas 20 chamadas à API. São 6 mil chamadas por dia, perto de 180 mil por mês.

No degrau 1, um proxy reverso (Nginx ou Caddy) na mesma máquina do backend, ou o roteamento que a própria plataforma de hospedagem oferece, termina o TLS e encaminha. Custo adicional: zero. Limite de requisições e autenticação ficam no próprio framework da aplicação, onde o time já trabalha.

No degrau 2, o [API Gateway da AWS](https://aws.amazon.com/api-gateway/pricing/) no modo HTTP API cobra US$ 1,00 por milhão de requisições (tabela de dezembro de 2026, região us-east-1). As 180 mil requisições do mês custariam menos de 20 centavos de dólar.

No degrau 3, o [Kong Konnect](https://konghq.com/pricing), a versão gerenciada do Kong, tem plano a partir de US$ 25 por mês mais uso, com 1 milhão de requisições incluídas e US$ 200 por mês a cada milhão adicional, até o teto de 10 milhões por mês do plano (tabela de dezembro de 2026). A padaria caberia na franquia. Repare que, nesse volume, a fatura nem é o problema. O problema são as outras três moedas: aprender serviços, rotas, consumidores e plugins, decidir entre plano de controle gerenciado e gateway próprio, depurar uma requisição que agora passa por uma peça a mais. O código do Kong segue sob licença Apache 2.0, e rodá-lo por conta própria tira a fatura da conta e põe o plantão no lugar. Um aviso: a versão aberta ficou no ramo 3.9 (só correções, até a 3.9.5, de novembro de 2026), enquanto a Enterprise já está na 3.16, e não há anúncio oficial sobre o futuro dela; confirme o que você consegue instalar hoje antes de contar com ela. O [artigo sobre API Gateway](/blog/api-gateway-quando-vale-a-pena/) detalha.

Para ter uma ideia de onde a conta começa a mudar: com 5 milhões de requisições por mês, o excedente no Konnect custaria US$ 800 por mês, contra US$ 5 no HTTP API da AWS. Não é um argumento contra o Kong; os dois produtos não fazem a mesma coisa. É um argumento para saber o que você está comprando.

Quando o Kong passa a valer a pena? Quando o gateway deixa de ser um encaminhador e vira um produto interno: várias APIs, vários times, parceiros externos com chave e cota, política de acesso que precisa ser igual em todos os serviços, cobrança por uso da API, auditoria de quem chamou o quê. Na padaria, nenhuma dessas existe. Numa empresa que expõe dezenas de APIs para parceiros, todas existem, e implementar cada uma em cada serviço seria muito mais caro que o gateway.

## Como dá errado, nos dois sentidos

Escolher a ferramenta do tamanho do problema falha de dois jeitos opostos, e os dois aparecem em produção.

**A bazuca cedo demais.** O Pinterest é o exemplo clássico: complexidade operacional maior do que o time conseguia absorver, quedas causadas pela própria ferramenta que deveria dar escala. Há também o risco de fornecedor. O degrau caro ficou mais acessível nos últimos anos, e isso é bom, mas o mercado também mostra o limite: a Upstash, que vendia um Kafka *serverless* (sem servidor para você administrar, cobrado por uso) barato, [anunciou em setembro de 2024](https://upstash.com/blog/workflow-kafka) o fim do produto, com cerca de seis meses de suporte, dizendo que o Kafka não foi desenhado para ambientes desse tipo. Quem usava o serviço precisou migrar.

**O carro básico por tempo demais.** Esperar também custa. O Notion levou o Postgres único até o limite, com o VACUUM (o processo que limpa linhas mortas) sem dar conta e o risco de esgotar o contador de transações, e a primeira lição que o time registrou foi [fazer o *sharding* mais cedo](https://www.notion.com/blog/sharding-postgres-at-notion). O Figma rodava num único Postgres na maior instância da AWS e levou cerca de nove meses para fragmentar a primeira tabela, segundo o [relato do time de bancos](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/). Os dois sobreviveram, mas o Notion registrou como primeira lição que deveria ter feito isso antes: o sinal (o VACUUM travando de forma recorrente) já estava na mesa. A escada não ensina a adiar para sempre; ensina a ler o sinal antes da crise.

**O degrau 2 sem teto.** O meio da escada tem um modo de falha próprio: o penhasco de custo. Quando o aplicativo Cara cresceu de cerca de 40 mil para 650 mil usuários em uma semana, a conta de funções serverless na Vercel chegou, segundo o InfoQ, a [US$ 98.280](https://www.infoq.com/news/2024/06/vercel-serverless-scale-expenses/). Pago-por-uso é ótimo até o sucesso repentino ou o ataque. Alerta de gasto e teto não são luxo de empresa grande; são a primeira configuração que eu ligaria.

## Do tamanho do seu problema

Neste artigo de abertura, a seção é o próprio tema. A tabela abaixo mostra cinco necessidades comuns, a opção mínima, a de escala e o sinal de troca. Preços em dólar, da tabela pública de cada fornecedor em dezembro de 2026, região us-east-1 quando há região; confira de novo antes de decidir, porque preço de nuvem muda.

| Necessidade | Opção mínima e custo | Opção de escala e custo | Sinal de troca |
|---|---|---|---|
| **Fila** (fazer algo depois, fora da requisição) | Tabela no Postgres que você já tem, com `SKIP LOCKED` (bibliotecas como pg-boss, River ou Solid Queue; este, por padrão, num banco separado). Detalhes em [fila no Postgres](/blog/fila-no-postgres/). Custo marginal perto de zero. No meio da escada, o [SQS](https://aws.amazon.com/sqs/pricing/) dá 1 milhão de requisições grátis por mês. | Kafka gerenciado. [MSK Serverless](https://aws.amazon.com/msk/pricing/): US$ 0,75 por hora de cluster, cerca de US$ 548 por mês só de base. Entradas mais baratas: [Aiven](https://aiven.io/pricing/kafka) Developer, US$ 35 por mês; [Confluent Basic](https://www.confluent.io/confluent-cloud/pricing/), a partir de US$ 0 (primeiro eCKU, a unidade de capacidade da Confluent, grátis; depois US$ 0,14 por eCKU-hora). | A fila começa a afetar a latência do produto ou o VACUUM não acompanha; ou aparece um dos quatro motivos do log: reprocessar o passado, muitos consumidores independentes, ordem por chave com vazão alta, integração entre times. |
| **Busca** | Busca textual do próprio Postgres (`tsvector` com índice GIN). Custo marginal zero. | [OpenSearch Serverless](https://aws.amazon.com/opensearch-service/pricing/): US$ 0,24 por OCU-hora (OCU é a unidade de capacidade da AWS) com mínimo de 2 OCUs na primeira coleção clássica de produção, cerca de US$ 350 por mês de piso (as coleções NextGen não têm mínimo e escalam a zero após 10 minutos ociosas). | Ordenar por relevância fica lento (num [teste da Neon](https://neon.com/blog/postgres-full-text-search-vs-elasticsearch), fornecedor interessado, o top-N ranqueado em 10 milhões de linhas levou cerca de 39 s no Postgres nativo); o produto precisa de busca aproximada, sinônimos, relevância ajustável. |
| **Cache** | Nenhum: o índice certo e a consulta certa no banco. Depois, cache em memória do próprio processo. Custo zero. No meio, [Upstash Redis](https://upstash.com/pricing/redis) grátis até 500 mil comandos por mês. | Redis ou Valkey (um fork aberto do Redis) gerenciado. [ElastiCache Serverless](https://aws.amazon.com/elasticache/pricing/) com Valkey: US$ 0,084 por GB-hora, mínimo faturado de 100 MB (cerca de US$ 6 por mês de armazenamento mínimo), mais o processamento. | A mesma consulta cara domina o uso do banco, medido; várias instâncias do serviço precisam enxergar o mesmo cache. A fatura do Redis é pequena; o custo real é operar despejo de chaves, persistência e invalidação. |
| **Gateway** | Proxy reverso (Nginx, Caddy) ou o roteamento da plataforma de hospedagem. Custo zero. No meio, [API Gateway HTTP API](https://aws.amazon.com/api-gateway/pricing/) a US$ 1,00 por milhão de requisições. | [Kong Konnect](https://konghq.com/pricing): a partir de US$ 25 por mês mais uso, 1 milhão de requisições incluídas, US$ 200 por mês a cada milhão adicional. | Várias APIs e times; parceiros externos com chave e cota; a mesma política (autenticação, limite, auditoria) sendo reimplementada em vários serviços. |
| **Observabilidade** | Logs da plataforma, [Sentry](https://sentry.io/pricing/) no plano gratuito (5 mil erros, 1 usuário) e [Grafana Cloud Free](https://grafana.com/pricing/) (10 mil séries de métricas, 50 GB de logs e 50 GB de traces por mês, 14 dias de retenção). Custo zero. | [Datadog](https://www.datadoghq.com/pricing/): monitoramento de infraestrutura a US$ 15 por host por mês (anual) e APM (monitoramento de desempenho das requisições) a US$ 31 por host, mais US$ 0,10 por GB de log ingerido e US$ 1,70 por milhão de eventos indexados com 15 dias de retenção. | Você não consegue responder em minutos se o sistema está saudável; um pedido atravessa vários serviços e o log de um só não explica a falha; a retenção gratuita não cobre o tempo de investigação que você precisa. |

Duas leituras dessa tabela. A primeira é que o piso em dinheiro varia muito dentro do degrau de escala. O MSK Serverless e o OpenSearch Serverless clássico cobram centenas de dólares por mês parados, mas há entradas baratas: Aiven Developer a US$ 35 por mês, Confluent Basic a partir de US$ 0 (escala a zero) e as coleções NextGen do OpenSearch, sem mínimo. Isso reforça a tese em vez de enfraquecê-la: quando a fatura de entrada cai, o que sobra é a diferença em gente, conceitos e plantão, que não encolhe. A segunda é a coluna da direita: nenhum sinal de troca é "o produto cresceu" ou "a empresa ficou séria". Todos são medíveis.

## Quando usar a ferramenta de escala e quando evitar

Use a ferramenta de escala quando:

- O problema já tem uma das características que ela resolve e que o degrau de baixo não resolve, demonstrada com dado (o sinal da tabela).
- O custo marginal é baixo porque alguém já paga a conta fixa: há um time de plataforma operando, ou a empresa já usa e sabe usar.
- O custo de não ter a ferramenta é maior que o dela: regulação, auditoria, contratos com parceiros, perda de dinheiro em falha.

Evite quando:

- A justificativa é "vamos precisar quando crescer", sem número para o "quando".
- O time é pequeno e ninguém conhece a ferramenta a fundo. Você estaria gastando uma ficha de inovação numa peça de infraestrutura, não no produto.
- A pergunta "quem acorda às três da manhã quando isso cair?" não tem resposta.

## Como decidir (visão staff)

Numa revisão de desenho, eu faria cinco perguntas antes de aprovar qualquer ferramenta de escala, numa empresa grande ou pequena.

**Qual é o problema, com número?** Quantas mensagens por dia, quantas buscas por segundo, quantas APIs, quantos times. "Muito" não é número. Se a resposta cabe com folga no degrau 1, a discussão acabou.

**Quanto custa nas quatro moedas?** Fatura, horas de gente por mês, conceitos novos que o time precisa aprender e o desenho do plantão. Uma decisão de arquitetura que só mostra a fatura mostra a menor parte da conta.

**Qual é o sinal de troca, e quem olha para ele?** Escrito, com número e com dono. O sinal sem dono é descoberto na crise.

**Quanto custa voltar?** Ferramenta fácil de adotar e difícil de abandonar merece mais cuidado. Um contrato de interface entre o seu código e a fila, a busca ou o cache é o que torna a escada transitável nos dois sentidos.

**Estamos escolhendo para o produto ou para o currículo?** É a pergunta mais desconfortável e, por isso, a que eu faria de forma explícita e sem acusação. Às vezes a resposta honesta é "a equipe quer aprender Kafka", e isso pode ser um bom investimento, desde que seja decidido como investimento, com o custo à vista.

A visão staff aqui é perceber que a mesma ferramenta pode ser a escolha certa numa empresa e a errada em outra, e que o que muda não é a ferramenta: é quem paga a conta. Numa empresa grande, o time de plataforma paga a conta fixa e o produto usa a bazuca a custo marginal baixo. Numa empresa pequena, quem paga é você, sozinho, em horas que deveriam ir para o produto. E o erro do staff que muda de contexto é levar a ferramenta sem perceber que deixou para trás quem pagava por ela.

## O que vem na série

Os próximos artigos sobem a escada necessidade por necessidade, com a mesma estrutura: a opção mais simples, quanto custa de verdade, a opção de escala e o sinal de troca.

- **Subir na nuvem pela primeira vez: o mínimo de que você precisa.** A pergunta que me travou: onde hospedar, quais serviços são necessários no primeiro dia e o que pode esperar.
- **API Gateway: quando vale a pena.** O exemplo da padaria em profundidade: gateway completo (Kong é um dos vários), gateway gerenciado, proxy reverso ou nada.
- **Assíncrono com pouco dinheiro**, em duas partes: a fila no Postgres e como ela falha; depois Redis, SQS e a hora do Kafka.
- **Postgres para quase tudo: busca, vetores e cache.** Um banco para operar, e o teto de cada função.
- **Monolito primeiro, e como ele cresce.** Do monolito ao monolito modular e aos serviços extraídos, só quando dói.
- **Gerenciado, autogerenciado ou serverless: a conta completa.** Fatura, pessoas, plantão e o penhasco de custo.
- **Como sistemas famosos começaram pequenos.** Instagram, WhatsApp, Stack Overflow, Discord e Figma, com quantas pessoas e o sinal que mudou tudo.

Se ficar uma ideia só deste primeiro artigo, que seja esta: a pergunta não é "qual é a melhor ferramenta?". É "qual é a menor ferramenta que resolve o meu problema de hoje, com um caminho para o de amanhã, e quem vai pagar por ela?".

## Para aprofundar

- [Choose Boring Technology](https://mcfunley.com/choose-boring-technology), Dan McKinley, 2015. As fichas de inovação e o custo de longo prazo de cada tecnologia nova. Curto e ainda o melhor texto sobre o tema.
- [Scalability! But at what COST?](https://www.frankmcsherry.org/graph/scalability/cost/2015/01/15/COST.html), Frank McSherry, 2015, e o [artigo do HotOS](https://www.usenix.org/conference/hotos15/workshop-program/presentation/mcsherry) com Michael Isard e Derek Murray. A métrica que mede quanto hardware o distribuído precisa para empatar com uma *thread*.
- [Scaling Pinterest: from 0 to 10s of billions of page views a month](https://highscalability.com/scaling-pinterest-from-0-to-10s-of-billions-of-page-views-a/), High Scalability, 2013. A linha do tempo completa, com o que foi adotado e abandonado.
- [Résumé-Driven Development: A Definition and Empirical Characterization](https://arxiv.org/abs/2101.12703), Fritzsch, Wyrich, Bogner e Wagner, 2021. A pesquisa com 591 profissionais.
- [How Discord Stores Billions of Messages](https://discord.com/blog/how-discord-stores-billions-of-messages), Discord, 2017. Começar simples de propósito, com caminho para trocar.
- [Solid Queue v1.0](https://dev.37signals.com/solid-queue-v1-0/), 37signals, 2024. Fila em banco relacional na casa das dezenas de milhões de tarefas por dia.
