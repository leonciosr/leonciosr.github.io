---
title: 'Da curva ao chão: o que mudou e por que o clássico não basta'
description: 'O System Design clássico continua sendo a caixa de ferramentas inteira, mas parte de um axioma que o modelo de linguagem quebra: quem respondeu no prazo fez o trabalho certo. O que as curvas da InfoQ e do Technology Radar dizem (e onde a própria InfoQ se contradiz), o que vale de requisitos, capacidade, falha, consistência e custo, e por que o acerto passa a ser tratado como a disponibilidade.'
date: 2026-12-19
updated: 2026-12-31
tags: ['System Design', 'IA', 'Arquitetura']
series: system-design-era-ia
cover: ../../assets/blog/da-curva-ao-chao.jpeg
---

Imagine uma revisão de desenho (a cena é inventada). O time apresenta o assistente que vai responder dúvidas dos clientes dentro do produto. O quadro é caprichado: três réplicas atrás do balanceador, prazo de 10 segundos na chamada ao fornecedor do modelo, três tentativas com espera que dobra a cada falha, um disjuntor (*circuit breaker*: corta as chamadas a um serviço que está falhando, para ele se recuperar), cache em Redis, painel com p95 (o tempo abaixo do qual ficam 95% das respostas) e taxa de erro, meta de 99,9% de disponibilidade. Os testes estão verdes. Alguém pergunta: "Qual é a taxa de respostas erradas que a gente aceita, e quem assinou esse número?". Silêncio. Não é desleixo: nenhuma peça do quadro foi feita para responder essa pergunta, porque nenhuma peça clássica precisou.

Esse silêncio é o assunto deste artigo, que abre a série, e o que explica o silêncio cabe num parágrafo:

**O System Design clássico continua sendo a caixa de ferramentas inteira. O que quebra é um axioma que ele nunca precisou escrever: componente que respondeu dentro do prazo fez o trabalho certo. Com um modelo no caminho do valor, o acerto deixa de ser uma propriedade do componente, conferida uma vez num teste, e passa a ser uma taxa do sistema, medida o tempo todo, com meta, orçamento, dono e instrumento de medição. É o tratamento que você já dá à disponibilidade. Quem trata o acerto como trata a disponibilidade reaproveita quase todo o clássico; quem trata como trata um teste unitário constrói em volta do modelo garantias que ele não dá.**

## O que já está em outro artigo

As cinco propriedades que separam um modelo de linguagem (LLM, na sigla em inglês) de um serviço comum, não ser determinístico, ser lento, custar por uso, ser limitado por um terceiro e errar com confiança, estão em [Entrevista na era da IA, parte 2](/blog/entrevista-na-era-da-ia-parte-2/). O desenho de ponta a ponta de um assistente em produção, com a conta de tokens, o gateway, as retentativas e os degraus abaixo do modelo, está em [Aplicação com LLM em produção](/blog/aplicacao-com-llm-em-producao/). O uso de IA para construir software (e não dentro do produto) é a série [Trabalhando com IA na Engenharia](/series/ia-na-engenharia/). Aqui a pergunta é outra: das ferramentas que você já tem, quais continuam valendo, e qual é a única ideia nova que reorganiza as outras.

## A bússola, e por que ela discorda de si mesma

Esta série usa duas bússolas públicas. Os relatórios de tendências da InfoQ posicionam cada tema numa curva tirada do livro *Crossing the Chasm*, de Geoffrey Moore: inovadores, primeiros adeptos, maioria inicial e maioria tardia, com um "abismo" entre os primeiros adeptos e a maioria. O Technology Radar da Thoughtworks sai duas vezes por ano e põe cada técnica num anel: adotar, experimentar, avaliar e, no volume atual, cautela. Vale olhar o que as duas dizem sobre o modelo antes de olhar o que dizem sobre o resto.

No relatório de arquitetura da InfoQ, os LLMs [entraram como inovadores em abril de 2023](https://www.infoq.com/articles/architecture-trends-2023/). Em abril de 2025, o relatório diz que eles [pularam de primeiros adeptos para maioria tardia](https://www.infoq.com/articles/architecture-trends-2025/). Em outubro de 2026, o relatório de IA, ML e engenharia de dados, da mesma casa, lista "Generative AI/Large Language Models" entre os temas que os editores [acham prontos para ir para a maioria inicial](https://www.infoq.com/articles/ai-ml-data-engineering-trends-2026/). No mesmo texto, a recuperação de contexto (RAG, sigla em inglês para geração aumentada por recuperação: buscar trechos relevantes e pô-los no prompt) aparece na lista da maioria inicial e, alguns parágrafos antes, como um dos dois destaques entre os primeiros adeptos (o destaque abre a seção, mas o desenvolvimento fala de agentes e avaliações).

| Tema | Relatório | Data | Posição |
|---|---|---|---|
| LLMs | Arquitetura | abr/2023 | Inovadores (entrada) |
| LLMs | Arquitetura | abr/2025 | Maioria tardia |
| GenAI/LLMs | IA, ML e dados | out/2026 | Indo para a maioria inicial |
| RAG | IA, ML e dados | out/2026 | Nas duas listas: primeiros adeptos e maioria inicial |
| Tudo | Arquitetura | dez/2026 | Publicado o [relatório definitivo](https://www.infoq.com/articles/architecture-trends-2026/): **Inovadores** (*AI gateways*, *harness engineering*, avaliação contínua de IA, fábricas de software com IA, nuvem soberana e arquitetura como código / *CALM*); **Primeiros adeptos** (arquitetura de contexto, agentes em produção, protocolos *MCP*/*A2A*, desenvolvimento guiado por especificação e execução durável); **Maioria inicial** (*RAG* e desenvolvimento assistido por IA) |

Ler essa tabela como "o modelo andou para trás" seria um erro. Ela diz algo sobre a régua, não sobre a tecnologia. Os relatórios não publicam um método de posicionamento; o verbo do texto de IA de outubro de 2026 é "achamos". Editores diferentes, leitores diferentes e um critério implícito diferente (adoção para conversar com um chatbot é uma coisa; adoção para pôr o modelo num fluxo que decide é outra) produzem posições diferentes para o mesmo nome. A curva é opinião editorial informada. Serve para saber o que perguntar, não para provar que algo já é seguro. O próprio relatório de 2025, o que pôs os LLMs na maioria tardia, avisa, ao falar de agentes, que ainda há uma distância grande até as empresas confiarem a software não determinístico decisões importantes: o modelo estava adotado, a confiança não. E um detalhe revelador do relatório de Arquitetura de dezembro de 2026: padrões clássicos como *serverless* e *event sourcing* saíram do gráfico de novidades — não por obsolescência, mas por terem virado blocos maduros enquanto o gargalo arquitetural migrou para governar sistemas probabilísticos, duráveis e soberanos.

O que se repete entre as duas bússolas, e por isso merece mais confiança, é o que entra pela esquerda. No relatório de IA de 2026, os novos inovadores incluem *AI gateways* (o ponto único por onde passam as chamadas aos modelos) e segurança e governança de agentes; "otimização de inferência e roteamento de modelos" saiu de inovadores para primeiros adeptos; e o texto registra que 2026 foi apelidado de "o ano das avaliações de IA". No Radar de novembro de 2026, o volume 35, a Thoughtworks escreve que o *harness* (tudo o que fica em volta do modelo num agente: instruções, ferramentas, verificações) [está virando um produto em si](https://www.thoughtworks.com/about-us/news/2026/thoughtworks-technology-radar-highlights-stronger-controls), que pede avaliação, segurança, controle de acesso e manutenção contínua, e que o modelo de fronteira deixou de ser o padrão óbvio para toda tarefa. O volume tem [45 técnicas](https://www.thoughtworks.com/radar/techniques). Contando pelos títulos (a contagem é minha, com um critério largo: entra tudo o que cita agente, modelo, contexto, harness ou IA), mais de 30 tratam de agentes, de modelos ou do que fica em volta deles. Boa parte olha para agentes que escrevem código, assunto da série sobre IA na engenharia, e não para o modelo dentro de um produto; vale como sinal de direção, não como prova. O anel de cautela traz itens como mandar toda tarefa ao modelo mais capaz e o humano que aprova o que não consegue avaliar.

Na minha leitura, as duas bússolas apontam para o mesmo norte por caminhos diferentes: o modelo atravessou a curva; o que ainda está do lado de cá do abismo é a engenharia em volta dele. E o Radar já tinha dito, [em abril de 2025](https://www.thoughtworks.com/radar/techniques/ai-friendly-code-design), uma metade parecida, sobre código lido por assistentes de IA (no anel de avaliar, o das técnicas que valem explorar): bom desenho para humanos também serve à IA, e os padrões que funcionam com ela coincidem com as boas práticas estabelecidas. Fala de código, não de sistemas, mas aponta na mesma direção. O clássico não envelheceu. Ele só não foi feito para uma pergunta.

## O que o clássico recebia de graça

Pense nos componentes que um desenho clássico combina: banco, fila, cache, serviço HTTP. Todos falham, e o System Design é em boa parte a arte de desenhar em volta dessas falhas. Mas a falha deles tem uma forma conveniente: quando o Postgres responde, a linha que ele devolve é a linha que está gravada (fora o atraso de réplicas, que é uma pergunta de consistência, tratada abaixo). Você nunca mediu "taxa de linhas erradas" do banco. Uma resposta errada de um componente determinístico é um bug, reproduzível: mesma entrada, mesma saída errada, corrige-se uma vez, escreve-se um teste, e o teste continua valendo.

Dessa forma de falhar saíram quatro hábitos que nem parecem decisões:

- **O teste prova o comportamento.** Um conjunto de casos com resposta esperada, passa ou falha, roda na integração contínua (CI). Se passou, o componente faz aquilo.
- **A retentativa devolve a mesma coisa.** Repetir uma leitura que falhou por rede traz o mesmo resultado; o problema da retentativa é só a carga e a duplicidade de efeitos, que a [idempotência](/blog/idempotencia-e-deduplicacao/) resolve.
- **O cache é correto por construção.** Mesma chave, mesmo valor; o risco é a validade, não a pergunta.
- **O monitoramento olha a forma da resposta.** Status 200, dentro do prazo, é sucesso. O painel de [métricas e alertas](/blog/metricas-e-alertas/) inteiro conta isso.

Com um modelo, os quatro hábitos quebram juntos. Martin Fowler e Bharani Subramaniam [descrevem o ponto de partida](https://martinfowler.com/articles/gen-ai-patterns/) em 2025: o sistema deixa de se comportar de forma determinística e dá saídas diferentes para a mesma entrada em pedidos repetidos. A reação instintiva é "ponha a temperatura em zero" (a temperatura é o parâmetro que controla o quanto o modelo sorteia entre as palavras prováveis). Ela não resolve, por dois motivos que valem guardar.

O primeiro é técnico e pouco conhecido. Horace He, da Thinking Machines, [pediu 1.000 respostas](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) ao mesmo prompt, com temperatura zero, num modelo aberto grande (Qwen3-235B) rodando num servidor de inferência comum, e recebeu 80 respostas diferentes, que começavam a divergir lá pelo 103º token (token é o pedaço de palavra que o modelo lê e gera). A causa principal, segundo o texto, é que o cálculo na GPU não dá exatamente o mesmo número quando o tamanho do lote muda, e o tamanho do lote depende de quantas requisições o servidor está atendendo naquele instante. Traduzindo para quem desenha: **num servidor de inferência comum, o não determinismo depende do tráfego dos outros clientes**, e é razoável supor que o mesmo valha para o fornecedor que você chama (a fonte mediu um servidor próprio, não uma API de terceiro). Dá para corrigir, e o texto mostra como, mas a versão corrigida ficou mais lenta (num teste, de 26 segundos para algo entre 42 e 55), e quem controla isso é quem opera o servidor, não você. Do lado de quem chama a API, o botão às vezes nem existe mais: na versão `2026-10-21` da API da Anthropic, [`temperature`, `top_p` e `top_k` foram removidos](https://platform.claude.com/docs/en/about-claude/model-deprecations) e devolvem erro 400.

O segundo motivo é mais importante: mesmo que você conseguisse determinismo, o problema continuaria. Um modelo determinístico ainda erra numa fração das entradas, e essa fração não é enumerável como um bug: não há "a linha errada" para corrigir. Agnivesh Middela, Pradeep Gunjala e Pierre Vassal, num [artigo da InfoQ de dezembro de 2026](https://www.infoq.com/articles/dependable-ai-sealed-decision-manifests/) (um projeto final de certificação, sobre a verificação de documentos de admissão de funcionários nos Estados Unidos, revisado pela InfoQ; vale como argumento, não como medição), resumem numa frase: um sistema que devolve a mesma resposta errada cem vezes é perfeitamente repetível e completamente não confiável. O não determinismo é o sintoma que aparece primeiro. A mudança de fundo é que o acerto virou estatística.

## O acerto vira requisito não funcional

O mesmo artigo dá o nome que faltava. Um componente determinístico oferece uma **garantia pontual**: para esta entrada, este resultado. Um componente probabilístico só pode oferecer uma **garantia de distribuição**: para uma classe de entradas, uma taxa de resultados aceitáveis, uma variação dentro de limites, condições definidas para escalar a um humano e evidência suficiente para reconstruir cada decisão. E quem define "aceitável", dizem os autores, é o dono do negócio, não a engenharia.

Isso soa novo, mas você já conhece a forma. É exatamente como o clássico trata a **disponibilidade**. Ninguém promete que toda requisição vai funcionar; promete-se uma taxa (o SLO, objetivo de nível de serviço), mede-se em produção o tempo todo, e o que sobra entre a meta e 100% vira um orçamento de erro que o time gasta com mudanças arriscadas, como [O custo de cada nove](/blog/o-custo-de-cada-nove/) mostrou. A virada desta série cabe numa frase: **o acerto sai da coluna dos requisitos funcionais e entra na dos não funcionais, ao lado da disponibilidade e da latência.**

| | Disponibilidade (clássico) | Acerto (com modelo no caminho) |
|---|---|---|
| O que é "bom" | Resposta sem erro, dentro do prazo | Resposta aceitável pelo critério que o dono do negócio escreveu, por classe de pergunta |
| Meta | Um SLO, por exemplo 99,9% no mês | Uma taxa por classe, e um teto separado para o erro grave |
| Como se mede | Contando códigos de status e tempos; o próprio tráfego é o instrumento | Avaliando amostras: pessoa, regra ou outro modelo atuando como juiz (*LLM-as-judge*), calibrado contra pessoas |
| Custo da medição | Quase zero | Alto: tempo de especialista, tokens do juiz, rotulagem |
| O orçamento se gasta com | Deploys, migrações, experimentos | Troca de modelo, de instruções, de contexto, de parâmetros |
| Quando o orçamento acaba | Congela mudanças até ele voltar | O mesmo |

Duas linhas da tabela concentram o trabalho novo. A primeira é a medição. A disponibilidade se mede de graça porque o erro se anuncia: um 500 é um 500. O erro do modelo não se anuncia; a chamada responde 200, rápida, barata e errada. Medir acerto exige um instrumento, e o instrumento é ele mesmo imperfeito e caro: um avaliador automático precisa ser calibrado contra pessoas antes de merecer confiança, e as pessoas custam caro. A segunda é **quem escreve a meta**. Um SLO de disponibilidade nasce, no melhor caso, da conversa entre produto e quem opera o serviço. A taxa de acerto aceitável é uma decisão de risco do negócio (quanto custa cada tipo de erro, e para quem), e a engenharia não deveria tomá-la sozinha nem escondê-la num número de painel.

A analogia também mostra onde ela para. Disponibilidade tem uma dimensão só; acerto não. Os mesmos autores mostram, num exemplo hipotético deles, não medido, como a média engana: uma mudança que leva o acerto geral de 94% para 96% pode, ao mesmo tempo, levar a taxa de decisões que mudam de lado quando se repete a mesma entrada de 0,6% para 3,8%. Por isso a meta é por classe de pergunta e o erro grave tem teto próprio, do mesmo jeito que você não somaria "lento" e "fora do ar" numa métrica só.

E há uma troca que o clássico conhece com outro nome. Pushpdeep Mishra e Wejdan Bagais [testaram camadas de verificação](https://www.infoq.com/articles/llm-reliability-layers-limits-accuracy/) em volta de um extrator de efeitos adversos de remédios, noutro projeto final de certificação revisado pela InfoQ. Os experimentos principais usam um corpus só (o CADEC, de relatos de pacientes em fórum, com 100 documentos entre desenvolvimento e validação), e as lições foram checadas em outros sete corpora e cinco famílias de modelos; quatro das cinco se repetiram. É laboratório, não produção, e não é benchmark. A conclusão foi que as camadas ordenaram as respostas por confiabilidade, mas quase não corrigiram nenhuma: o acerto do que passava subia porque as camadas seguravam respostas, inclusive certas, e mandavam para uma pessoa. Daí a métrica que eles reportam ao lado do acerto, o **rendimento** (*yield*, no original): respostas certas sobre todos os registros, e não só sobre os que passaram. Segurar para acertar é a escolha entre falhar fechado (na dúvida, bloquear) e falhar aberto (na dúvida, deixar passar), que você já faz num controle de acesso. Com o modelo, ela vira um parâmetro de produto, com custo em gente do outro lado.

## O que continua valendo, peça por peça

Com essa ideia no lugar, as peças clássicas se reorganizam quase sozinhas. Nenhuma sai; cada uma ganha uma pergunta.

### Requisitos

Continua valendo tudo o que [Do enunciado aos requisitos](/blog/do-enunciado-aos-requisitos/) defende: entender o problema antes da caixa, perguntar quem usa, quanto, e o que acontece quando dá errado. A pergunta nova é a da tabela acima, feita no começo e não no fim: **qual taxa de acerto, por classe de pergunta, torna o produto útil, e qual tipo de erro é inaceitável?**

Ela muda prazos, não só arquitetura. O LinkedIn [contou em 2024](https://www.linkedin.com/blog/engineering/generative-ai/musings-on-building-a-generative-ai-product) que o time chegou a 80% da experiência desejada no primeiro mês e passou os quatro meses seguintes tentando passar de 95%. Se o requisito não diz qual desses números é o produto, a demonstração do primeiro mês vira promessa de data, e a cauda da qualidade vira atraso. E o requisito precisa dizer o que acontece quando o modelo erra ou se recusa: escalar para uma pessoa, mostrar a fonte, cair para a busca que já existia. Esse caminho é funcional, tem tela, e precisa existir antes do primeiro cliente.

### Capacidade

A [estimativa de guardanapo](/blog/estimativa-de-guardanapo/) continua sendo o primeiro passo, com outra unidade. Em vez de requisições por segundo contra núcleos de CPU, a conta é de tokens por minuto contra o limite que um terceiro impõe, e a entrada pesa mais em volume de tokens (por token, a saída custa cinco vezes mais na tabela da Anthropic) porque cada chamada reenvia instruções, contexto e histórico. O teto não é mais quantas máquinas você compra, e sim quanto o fornecedor deixa você consumir e quanto custa. O mesmo texto também é contado de jeitos diferentes por modelos diferentes: a Anthropic avisa que o [tokenizador dos modelos a partir do 4.7](https://platform.claude.com/docs/en/about-claude/pricing) produz cerca de 30% mais tokens para o mesmo texto, o que mexe na conta sem mexer no preço por milhão. A mecânica inteira fica para o artigo [Orçamento de tokens: custo e latência como requisito](/blog/orcamento-de-tokens/).

### Falha

Prazo, retentativa com espera crescente e variação aleatória, disjuntor, fila com [carta morta e contrapressão](/blog/falhas-retry-dlq-e-backpressure/), [estabilidade estática](/blog/estabilidade-estatica/): tudo continua valendo para a falha que se anuncia, e o fornecedor do modelo falha desse jeito também (fica fora do ar, devolve 429, aposenta a versão de que você depende; na Anthropic, com [60 dias de aviso no mínimo](https://platform.claude.com/docs/en/about-claude/model-deprecations) e 404 depois).

O que muda é a falha que não se anuncia, e o significado da retentativa. Repetir uma chamada ao modelo não devolve a mesma resposta: é um novo sorteio, cobrado de novo. Dá para usar isso de propósito (pedir várias respostas e votar), mas o preço aparece rápido: no estudo do extrator, a votação gastou de 411 mil a 432 mil tokens por rodada e trocou uns 27 códigos por rodada, tantos de certo para errado quanto de errado para certo: saldo entre um a menos e um a mais, com duas a cinco respostas certas destruídas a cada vez. Os autores concluem que ela não ajudou, porque quem vota é o mesmo modelo que respondeu, e o voto não traz informação que a resposta não tinha. Nesse extrator, mais chamadas não compraram acerto do jeito que mais réplicas compram disponibilidade; em outras tarefas o resultado pode ser outro, e só a sua avaliação diz. E as etapas se multiplicam: cinco etapas de 95% de acerto cada, encadeadas e independentes, entregam 0,95 elevado a 5, uns 77% de ponta a ponta. Essa conta, e quando trocar uma etapa do modelo por código, é o artigo [Confiabilidade composta](/blog/confiabilidade-composta/).

### Consistência

Os modelos de consistência clássicos respondem o que uma leitura enxerga depois de uma escrita, e escolher o nível certo [por operação](/blog/consistencia-por-operacao/) continua sendo decisão de desenho. O modelo acrescenta uma consistência de comportamento: a mesma pergunta, feita duas vezes, pode receber duas respostas, e o usuário que vê as duas vê uma contradição.

A ferramenta que resolve é clássica. Se a resposta do modelo virou decisão (aprovar, negar, classificar, recomendar), ela não é regerada; é gravada, com tudo o que a produziu: entrada, evidências consultadas, versão do modelo, versão das instruções, verificações feitas e ação humana, se houve. Os autores do artigo sobre garantias de distribuição chamam isso de registro selado de decisão, gravado uma vez num armazenamento só de acréscimo. É o log imutável que você já usa para auditoria e para eventos, aplicado a um componente que não sabe repetir o que fez. O cache, por sua vez, ganha uma tentação nova: devolver a resposta de uma pergunta *parecida*. Igualdade de chave era correta por construção; semelhança não é, e esse é o artigo [Cache semântico: quando parecido não é igual](/blog/cache-semantico/).

### Custo

No clássico, o custo acompanha a capacidade provisionada: máquinas, discos, licenças, com custo marginal por requisição perto de zero. Com o modelo, cada chamada tem preço, proporcional ao texto que entra e sai, e varia por usuário, porque quem escreve mais e conversa mais custa mais. A diferença entre modelos é de ordem de grandeza: na [tabela da Anthropic consultada em 19 de dezembro de 2026](https://platform.claude.com/docs/en/about-claude/pricing), o Haiku 5.5 cobra US$ 0,10 por milhão de tokens de entrada e US$ 0,50 de saída; o Sonnet 5.5, US$ 2 e US$ 10; o Opus 5.5, US$ 4 e US$ 20. Entre esses três, do menor ao maior, 40 vezes. A disciplina de [saber quanto custa cada cliente](/blog/quanto-custa-cada-cliente/) passa de exercício de margem a requisito de desenho, e escolher o modelo por tarefa vira o assunto de [Gateway e roteamento de modelos](/blog/gateway-e-roteamento-de-modelos/).

### Latência e teste

Duas peças mudam menos do que parece. A latência continua sendo [percentil, não média](/blog/latencia-e-vazao/); o que muda é o que se mede, o tempo até a primeira palavra aparecer na tela, porque a resposta chega em pedaços e o usuário espera pelo começo, não pelo fim. E o teste continua existindo para todo o código em volta do modelo, que é determinístico e merece teste como sempre. Para o comportamento do modelo, entram as avaliações (*evals*): conjuntos de casos reais, rodados a cada mudança, que, nas palavras de Fowler e Subramaniam, não dão passa ou falha binário e exigem limiares. É o mesmo portão de liberação do CI, com uma nota de corte em vez de um sinal verde, e é o artigo [Evals como CI e portão de liberação](/blog/evals-como-ci/).

## Quando o clássico basta, e quando evitar o modelo

**O clássico basta, sem nada desta série,** quando o modelo está fora do caminho do valor: gera um rascunho que uma pessoa sempre lê e assina, roda numa tarefa interna em que o erro é barato e visível, ou sugere sem decidir. A taxa de acerto continua existindo, mas quem a mede é a pessoa que revisa, e o custo do erro é o tempo dela. Para esses casos, [Quando não usar IA](/blog/quando-nao-usar-ia/) discute a conta de conferir contra fazer.

**O tratamento de requisito não funcional se impõe** quando a saída do modelo chega ao cliente sem revisão, quando ela decide algo que tem consequência (dinheiro, acesso, saúde, conformidade) ou quando o volume torna impossível alguém ler tudo. Em qualquer um dos três, a pergunta da cena inicial precisa de resposta antes do lançamento.

**Evite o modelo** quando a resposta certa é calculável. O Nubank, ao [descrever os agentes que construiu](https://building.nu.com/building-ai-agents-for-127-million-customers/), conta que, no caso da entrega de cartão, o modelo precisava encadear três ferramentas (consultar o status, conferir o endereço, pedir a reemissão) e errava a ordem ou parava no meio; o time juntou as três numa ferramenta determinística só, e o modelo passou a escolher uma ação em vez de três. A regra que o texto registra: se é determinístico, não deixe o modelo fazer o trabalho. Cada etapa que sai do modelo e vira código volta a ter garantia pontual, de graça.

## Como falha em produção

**O painel verde e as respostas piorando.** O monitoramento clássico conta 200 e tempo de resposta; os dois ficam perfeitos enquanto a qualidade cai. O caso público mais completo é o [postmortem da Anthropic de setembro de 2025](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues), contado em detalhe em [Aplicação com LLM em produção](/blog/aplicacao-com-llm-em-producao/): defeitos de infraestrutura degradaram respostas por semanas, e as avaliações do próprio fornecedor não pegaram. Defesa: medir acerto sobre amostras da produção, não só antes de liberar. É [Degradação silenciosa e observabilidade](/blog/degradacao-silenciosa-e-observabilidade/).

**A demonstração que vira cronograma.** Imagine um protótipo que entrega 80% da experiência em um mês (o LinkedIn contou algo parecido, [citado acima](#requisitos)): a diretoria ouve "pronto", e os meses da cauda não estavam no plano. Defesa: a meta de acerto escrita no requisito, com a classe de erro grave, antes da primeira data.

**A camada de verificação que só esconde.** Um exemplo plausível, com o mecanismo que o estudo do extrator mediu em laboratório: cada filtro novo sobe o acerto do que passa e, no exemplo, ninguém olha o que foi segurado. O painel melhora, a fila de revisão humana cresce, e o produto responde menos. Defesa: reportar rendimento ao lado do acerto, e o tamanho da fila de escalonamento como métrica de primeira classe.

**"Temperatura zero resolve."** Um exemplo plausível: o time trata a variação como configuração, fixa um parâmetro e para de medir. A variação pode continuar, porque pode depender da carga do fornecedor, e na API da Anthropic, desde a versão `2026-10-21`, o parâmetro nem existe mais. No extrator do estudo de Mishra e Bagais, três rodadas idênticas a temperatura zero diferiram em 4 pontos de F1 (a medida que combina precisão e cobertura): duas saíram iguais byte a byte, a terceira achou 98 menções certas contra 87. Defesa: avaliar com repetição (a mesma entrada, várias vezes) e medir a taxa de mudança de decisão, não só o acerto médio.

**A média que esconde o erro grave.** O acerto geral sobe numa troca de modelo e a taxa de decisões que mudam de lado também sobe, numa classe pequena e cara. Defesa: meta por classe e teto separado para o erro que não se aceita.

**A curva usada como prova.** "Está na maioria inicial, então é seguro." A posição na curva é juízo editorial, e o mesmo relatório pode pôr o mesmo tema em dois lugares. Defesa: usar a curva para escolher o que avaliar, e a sua avaliação para decidir.

## Do tamanho do seu problema

Um exemplo hipotético para ter números: um assistente interno que responde dúvidas do time de suporte sobre o próprio produto, com **500 perguntas por dia útil**, uns **4 mil tokens de entrada** (instruções e trechos da documentação) e **500 de saída** por pergunta. Em 22 dias úteis, são 11 mil perguntas, 44 milhões de tokens de entrada e 5,5 milhões de saída por mês. Na [tabela da Anthropic de 19 de dezembro de 2026](https://platform.claude.com/docs/en/about-claude/pricing), sem cache nem lote:

| Modelo (preço de lista, dez/2026) | Entrada | Saída | Por mês |
|---|---|---|---|
| Haiku 5.5 | 44 × US$ 0,10 = US$ 4,40 | 5,5 × US$ 0,50 = US$ 2,75 | uns US$ 7 |
| Sonnet 5.5 | 44 × US$ 2 = US$ 88 | 5,5 × US$ 10 = US$ 55 | uns US$ 143 |
| Opus 5.5 | 44 × US$ 4 = US$ 176 | 5,5 × US$ 20 = US$ 110 | uns US$ 286 |

Trate como ordem de grandeza: preço de lista muda, e o contador de tokens também. O que a tabela ensina não é o preço, é a proporção. Ler e rotular 50 respostas por semana toma umas duas horas de alguém que conhece o produto, umas oito ou nove horas por mês. Suponha, só para a conta, uma hora de especialista a US$ 30 (hipótese; troque pelo valor da sua casa): as horas do mês dão uns US$ 260. Com o Haiku, a fatura (uns US$ 7) é uma fração de uma hora; com o Sonnet ou o Opus (uns US$ 143 e US$ 286), fatura e medição ficam na mesma ordem de grandeza. Nessa escala, a medição é uma das linhas mais caras do orçamento, e é justamente a que o quadro da cena inicial não tinha.

Um exemplo do orçamento de acerto, também hipotético: com meta de 95% e 11 mil perguntas por mês, sobram 550 respostas ruins aceitáveis. Uma troca de modelo que piora o acerto em um ponto gasta 110 delas, 20% do orçamento do mês, e você só fica sabendo por amostra. Daí a pergunta seguinte: o que uma amostra pequena consegue provar.

**A opção mais simples,** que resolve esse exemplo: um modelo, com a versão fixada; uma função fina por onde passa toda chamada, que registra tokens, custo, versão do modelo e das instruções; uma planilha com 50 a 100 perguntas reais, a resposta aceitável de cada uma e um critério de sim ou não, rodada a cada mudança (com 50 perguntas, um acerto medido de 94% tem margem de uns 7 pontos para cada lado, numa aproximação simples: a planilha pega regressão grosseira, não prova uma meta de 95% nem enxerga a piora de um ponto do parágrafo anterior); a leitura semanal de uma amostra da produção; e uma meta de acerto escrita, combinada com quem usa. Sem serviço novo, sem plataforma. Se o reflexo foi montar mais que isso no primeiro mês, [A bazuca e o carro básico](/blog/a-bazuca-e-o-carro-basico/) trata desse impulso.

**A opção de escala:** avaliações no pipeline como portão de liberação, juiz automático calibrado contra rótulos humanos, avaliação contínua sobre amostras da produção, gateway com roteamento por tarefa, registro de cada decisão e um time de plataforma que mantém tudo isso para vários produtos. O custo dominante passa a ser esse time, não os tokens. Para ter números, ainda hipotéticos: se o volume do assistente subisse 100 vezes (50 mil perguntas por dia útil), a fatura do Sonnet iria de uns US$ 143 para uns US$ 14 mil por mês na tabela de 19/12/2026, sem cache nem lote, e é aí que roteamento e cache começam a se pagar. Um time de plataforma de três ou quatro pessoas custa, em salários, a mesma ordem de grandeza ou mais, e só se justifica quando vários produtos o dividem. Cuidado também com o tamanho do prompt: o Haiku 5.5 cobra cinco vezes mais (US$ 0,50 e US$ 2,50 por milhão) quando o prompt passa de 100 mil tokens; os 4 mil do exemplo ficam longe, uma conversa longa não.

**Os sinais de troca:**

- A saída do modelo passa a chegar a clientes sem revisão humana.
- O modelo, as instruções ou o contexto mudam mais de uma vez por mês, e a planilha não acompanha.
- Um segundo produto começa a chamar modelos, ou chega um segundo fornecedor.
- Alguém do jurídico, do risco ou do negócio pergunta "qual é a taxa de erro?" e a resposta demora mais de um dia.

## Como decidir (visão staff)

Numa revisão de desenho com um modelo no meio, eu começaria pela pergunta da cena inicial e só depois olharia as caixas.

A primeira é **onde o modelo está em relação ao valor**. Se ele sugere e uma pessoa decide, o clássico basta, e o trabalho é garantir que a pessoa de fato revisa. Se ele decide ou fala direto com o cliente, o resto desta lista é obrigatório.

A segunda é **qual é a meta de acerto, por classe, e quem assinou**. A resposta certa tem um número, uma classe de erro grave com teto próprio e o nome de alguém do negócio. "A gente vai monitorar" não é resposta.

A terceira é **como o acerto é medido em produção, e quanto custa medir**. Se a resposta só fala de testes antes do lançamento, o desenho mede a coisa certa uma vez e a errada para sempre.

A quarta é **o que o usuário vê quando o modelo erra, recusa ou cai**. Escalonamento para uma pessoa, a fonte na tela, a busca que já existia: cada um é um caminho funcional com dono.

A quinta é **o que fica registrado de cada decisão**. Se o modelo decidiu algo que alguém pode contestar daqui a seis meses, o registro precisa permitir reconstruir a decisão sem rodar o modelo de novo.

E a sexta é a que mais economiza: **que peça clássica já resolve isto?** Fila, log imutável, disjuntor, cota, portão no CI. Diante de cada caixa nova num desenho com IA, vale procurar a ferramenta antiga com outro nome antes de adotar uma nova; este artigo encontrou várias (o orçamento de erro, o log imutável, o portão do CI). O trabalho do staff é reconhecê-la, e reservar a novidade para onde a peça antiga não alcança, e o primeiro lugar é medir um acerto que não se anuncia.

## O mapa da série

Cada artigo seguinte pega um bloco do desenho e responde à mesma pergunta: **que garantia que o clássico recebia de graça este bloco reconstrói?**

| Artigo | A garantia que ele reconstrói |
|---|---|
| [O sistema composto: mapa de uma aplicação com IA](/blog/o-sistema-composto/) | Saber onde, no fluxo, cada garantia é aplicada |
| [Confiabilidade composta](/blog/confiabilidade-composta/) | Acerto de ponta a ponta quando as etapas se multiplicam |
| [Orçamento de tokens: custo e latência como requisito](/blog/orcamento-de-tokens/) | Custo e tempo previsíveis por conversa |
| [Gateway e roteamento de modelos](/blog/gateway-e-roteamento-de-modelos/) | Um ponto de controle para custo, dados e troca de fornecedor |
| [Cache semântico: quando parecido não é igual](/blog/cache-semantico/) | Cache correto quando a chave deixou de ser igualdade |
| [Contexto é um pipeline de dados: RAG, frescor e permissão](/blog/contexto-e-um-pipeline-de-dados/) | Dado atual, e só para quem pode ver |
| [Evals como CI e portão de liberação](/blog/evals-como-ci/) | O teste que prova o comportamento, agora com nota de corte |
| [O modelo é uma dependência versionada](/blog/o-modelo-e-uma-dependencia-versionada/) | Uma dependência que não muda sem você saber |
| [Degradação silenciosa e observabilidade](/blog/degradacao-silenciosa-e-observabilidade/) | Um painel que mostra o erro que não se anuncia |
| [Segurança por arquitetura: trifeta letal e autonomia por risco](/blog/seguranca-por-arquitetura/) | Um componente que não causa estrago mesmo enganado |
| [Cultura e governança: o papel do staff](/blog/cultura-e-governanca-o-papel-do-staff/) | Quem decide a meta, e os sinais que pedem para revê-la |

Os sinais que pedem para rever cada decisão da série estão reunidos numa tabela só, no fim de [Cultura e governança](/blog/cultura-e-governanca-o-papel-do-staff/#os-sinais-que-pedem-para-rever-cada-decisão).

A curva serviu para mostrar onde o trabalho ainda está. O chão é este: as mesmas ferramentas, aplicadas a um componente que só promete probabilidades, e uma meta de acerto que alguém precisa ter coragem de escrever.

## Para aprofundar

- [Dependable Decisions from Probabilistic Components](https://www.infoq.com/articles/dependable-ai-sealed-decision-manifests/), Agnivesh Middela, Pradeep Gunjala e Pierre Vassal, InfoQ, dezembro de 2026. Garantia pontual contra garantia de distribuição e o registro selado de decisão. Faz parte da série [Engineering on Shifting Ground](https://www.infoq.com/articles/engineering-shifting-ground-article-series/), reunida por Hien Luu a partir de projetos finais de certificação.
- [LLM Reliability Layers under Test](https://www.infoq.com/articles/llm-reliability-layers-limits-accuracy/), Pushpdeep Mishra e Wejdan Bagais, InfoQ, novembro de 2026. Acerto contra rendimento, e o que as camadas de verificação de fato fazem. Um corpus principal, método valioso.
- [AI, ML and Data Engineering Trends Report 2026](https://www.infoq.com/articles/ai-ml-data-engineering-trends-2026/), InfoQ, outubro de 2026, e o [quadrante de técnicas do Technology Radar](https://www.thoughtworks.com/radar/techniques), volume 35, novembro de 2026. As duas bússolas, lidas com a ressalva deste artigo.
- [Defeating Nondeterminism in LLM Inference](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), Horace He, Thinking Machines, 2025. Por que temperatura zero não basta, explicado do lado de quem opera o servidor.
- [Emerging Patterns in Building GenAI Products](https://martinfowler.com/articles/gen-ai-patterns/), Bharani Subramaniam e Martin Fowler, 2025. Os padrões em volta do modelo, a começar pelas avaliações.
- [Entrevista na era da IA, parte 2](/blog/entrevista-na-era-da-ia-parte-2/), [Aplicação com LLM em produção](/blog/aplicacao-com-llm-em-producao/) e [O custo de cada nove](/blog/o-custo-de-cada-nove/), neste blog. As propriedades do modelo, o desenho completo e o orçamento de erro que este artigo estende ao acerto.
