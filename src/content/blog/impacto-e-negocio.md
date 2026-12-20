---
title: 'Impacto e negócio: custo, risco e retorno como linguagem da decisão técnica'
description: 'Como traduzir uma decisão técnica para quem decide o dinheiro: estimar custo de engenharia, de nuvem e de incidente em ordem de grandeza honesta, tratar dívida técnica como juro e principal, pôr preço na opção e levar tudo numa página, sem ROI inventado nem promessa de receita.'
date: 2026-12-19
tags: ['Carreira', 'Staff Engineering', 'Custo', 'Liderança']
series: engenharia-staff-hoje
draft: true
---

Um exemplo hipotético, para começar. Uma staff engineer leva à diretoria a proposta de reescrever o módulo de pagamentos do checkout. Os argumentos são bons e verdadeiros: o código é acoplado, os testes são frágeis, cada mudança assusta, e o último incidente levou quarenta minutos para ser contornado. Ela pede três pessoas por quatro meses.

A diretora financeira escuta e faz duas perguntas. Quanto isso custa? E o que acontece se a gente não fizer?

A staff sabe responder a primeira em pessoas, não em reais. A segunda ela nunca formulou: sabe que "vai piorar", não sabe quanto, nem para quem. A proposta sai da reunião com um "vamos ver no próximo trimestre", que todos na sala entendem como não.

Nenhum dos argumentos técnicos estava errado. Estavam na língua errada. Quem decide o dinheiro não tem como pesar "acoplamento" contra a contratação de dois vendedores ou contra o lançamento que o comercial prometeu. Tem como pesar custo, risco, prazo e retorno.

A tese deste artigo: **traduzir uma decisão técnica para o negócio não é produzir um ROI (retorno sobre o investimento, a razão entre o que se ganha e o que se gasta); é mostrar a quem decide o que se compra, quanto custa, que risco muda e quanto custa não fazer, em ordem de grandeza honesta e com as premissas à vista.** E um corolário que surpreende quem faz a conta pela primeira vez: feita direito, a tradução pode mudar a própria proposta técnica, porque obriga a abrir o custo por causa, e é aí que aparece onde o dinheiro de fato escorre. No exemplo que atravessa o artigo, a reescrita grande perde para uma correção pequena, e a staff sai da segunda reunião com um sim.

## Cinco palavras que quem decide entende

[Pensar como produto](/blog/pensar-como-produto/) lembrou os quatro riscos de Marty Cagan, entre eles a viabilidade de negócio. Este artigo é o passo seguinte, do ponto de vista de quem assina o cheque. Uma decisão técnica, vista de lá, mexe em uma ou mais de cinco coisas:

- **Receita:** vender mais, perder menos venda, reter cliente.
- **Custo:** pessoas, nuvem, licenças, suporte, o que deixa de ser feito.
- **Risco:** a chance de algo ruim acontecer vezes o tamanho do estrago (incidente, multa, perda de cliente, vazamento).
- **Prazo:** quando o efeito chega, e quanto custa cada semana de espera.
- **Opção:** o que a decisão permite fazer depois, ou impede.

A tradução é passar cada argumento técnico por essas cinco palavras e ficar só com o que sobrevive. Alguns exemplos, todos ilustrativos:

| O que o time diz | O que quem decide ouve | A mesma coisa, traduzida |
|---|---|---|
| O módulo é muito acoplado | Nada | Cada mudança no checkout leva três semanas em vez de uma; a próxima integração de meio de pagamento atrasa um mês |
| Não temos testes | Nada | Uma em cada cinco mudanças nesta área volta como incidente; o último custou X |
| A versão do banco perde suporte | Problema de TI | A partir do mês M, falha de segurança sem correção num banco com dado pessoal; risco com data |
| Precisamos de uma fila | Mais um projeto | Aguentar o triplo de pedidos na Black Friday sem aumentar o banco nem o plantão |
| Precisamos de observabilidade | Mais uma ferramenta | Incidentes de quarenta minutos passam a ser contornados em quinze |

Repare que a coluna da direita não abandona a técnica. Ela diz o que a técnica compra. E exige um número que o time em geral não tem à mão, que é onde o trabalho começa.

Há uma assimetria que vale ter em mente antes de começar. A engenharia controla bem o custo e o risco do que constrói, controla razoavelmente o prazo e controla pouco a receita. O relatório [DORA de 2024](https://services.google.com/fh/files/misc/2024_final_dora_report.pdf), do Google Cloud, mede o desempenho organizacional por um índice de questionário (lucratividade, participação de mercado, total de clientes, eficiência, satisfação do cliente, entre outros) e chega a uma conclusão que deveria moderar qualquer promessa: organizações podem ter sucesso mesmo sem alta velocidade e estabilidade de entrega, desde que sejam centradas no usuário. São dados autodeclarados de quase 3 mil respondentes naquele ano, observacionais, mas a direção é clara: a entrega técnica é um dos fatores associados ao resultado, não o único. Quem promete receita com uma refatoração está prometendo o que não controla.

## Estimar com ordem de grandeza honesta

O medo mais comum de quem nunca fez essa conta é não saber o número exato. O número exato não existe, e quem decide sabe disso. O que se pede é ordem de grandeza: é dez mil, cem mil ou um milhão? É um mês ou um ano? A [estimativa de guardanapo](/blog/estimativa-de-guardanapo/) que se usa para dimensionar um sistema serve igual para dimensionar uma decisão. Três regras tornam a estimativa honesta:

1. **Faixa, não ponto.** "Entre R$ 200 mil e R$ 500 mil, mais provável uns R$ 300 mil" é mais crível que "R$ 312.450", porque mostra que você sabe onde está a incerteza.
2. **Premissas escritas.** Cada número tem uma linha dizendo de onde veio. É o que permite ao financeiro discordar de uma premissa sem descartar a conta inteira, o mesmo ganho que [Priorização e ambiguidade](/blog/priorizacao-e-ambiguidade/) atribui às fórmulas de custo do atraso: expor os chutes para que alguém possa contestá-los.
3. **A unidade de quem lê.** Reais por ano, pessoas-mês, meses de atraso, clientes em risco. Nunca pontos de história, nunca "complexidade".

Três custos merecem conta própria.

### Custo de engenharia, em pessoas-mês

É o mais fácil de calcular e o mais mal calculado. Uma pessoa-mês é o trabalho de uma pessoa durante um mês. Para virar dinheiro, precisa do custo carregado: salário, encargos, benefícios, equipamento e ferramentas, por pessoa. Esse número varia demais entre empresas e países para que eu dê um; o financeiro da sua empresa sabe, e perguntar a ele é o primeiro gesto de quem quer falar a língua dele. No exemplo deste artigo, a premissa é R$ 25 mil por pessoa-mês, um valor hipotético que você deve trocar pelo seu.

Dois cuidados. O primeiro é a faixa: na minha leitura, o erro de estimativa num projeto grande, e numa reescrita em especial, quase sempre é para cima (sobra trabalho que ninguém viu, quase nunca falta), então a faixa deve ser assimétrica, com o pessimista mais longe do provável que o otimista. O segundo é o custo de oportunidade, que pode pesar mais que o salário: três pessoas por quatro meses na reescrita são três pessoas por quatro meses fora do produto. Para quem decide, a pergunta real não é "vale R$ 300 mil?", é "vale mais do que o que essas pessoas fariam no lugar?".

### Custo de nuvem

O custo de nuvem já tem tratamento detalhado no site. [Governança que roda no pipeline](/blog/governanca-no-pipeline-e-finops/) mostra como estimar no pedido de integração de código (PR) o que tem preço fixo e por que o que é cobrado por uso escapa da estimativa; [Quanto custa cada cliente](/blog/quanto-custa-cada-cliente/) mostra como chegar ao custo por unidade do que a empresa vende. A única coisa a acrescentar aqui é a forma de apresentar: para quem decide, o total do mês importa menos que o custo por pedido, por cliente ou por transação, porque é ele que diz se uma decisão de arquitetura piorou a margem ou se o negócio simplesmente cresceu. E custo de nuvem quase nunca está sozinho: [A bazuca e o carro básico](/blog/a-bazuca-e-o-carro-basico/) mostra como a fatura é a menor das moedas de uma ferramenta poderosa, e [Política para times](/blog/politica-para-times/) faz a mesma conta com tokens de IA, em que a revisão humana pesa mais que a fatura.

### Custo de incidente, com a conta mostrada

Aqui mora o número mais abusado das propostas técnicas: a receita perdida por minuto de indisponibilidade. A versão ingênua pega a receita anual e divide pelos minutos do ano. Vale fazer a conta inteira, com o exemplo do começo, para ver onde ela engana.

As premissas, todas hipotéticas: a loja fatura R$ 120 milhões por ano no canal online; os incidentes acontecem em horário comercial, quando o movimento é o dobro da média; 70% dos clientes que encontram o checkout fora tentam de novo depois; a margem de contribuição (o que sobra de cada venda depois dos custos diretos dela) é de 25%. O histórico de doze meses tem seis incidentes no módulo de pagamentos, com quarenta minutos em média.

A receita por minuto, na média do ano, é de R$ 120 milhões dividido por 525.600 minutos, uns R$ 228. No horário comercial, uns R$ 456. A conta ingênua multiplica o minuto médio pelos 240 minutos fora no ano e chega a uns R$ 55 mil de "prejuízo"; a versão um pouco mais cuidadosa, com o minuto do horário comercial, chega a uns R$ 110 mil. As duas têm dois erros. Conta como perdida a venda de quem voltou depois, e conta receita onde deveria contar margem, porque a venda perdida também não gerou o custo do produto vendido. Com as premissas, o que se perde de fato por minuto é R$ 456 vezes 30% (quem não volta) vezes 25% (a margem), uns R$ 34. Nos 240 minutos, uns R$ 8 mil por ano.

R$ 8 mil é pouco, e é aí que muita gente para e conclui que confiabilidade não vale dinheiro. Também é um erro, porque a venda perdida pode não ser o maior custo de um incidente, como neste exemplo; num checkout em dia de pico ela pesa bem mais. É por isso que a conta vem por linha, e não por regra:

| Componente | Premissa (hipotética) | Por ano |
|---|---|---|
| Margem das vendas perdidas | 240 minutos a uns R$ 34 | uns R$ 8 mil |
| Créditos contratuais (do SLA, o acordo de nível de serviço) | 3 clientes grandes pagam R$ 40 mil por mês, com 10% de crédito no mês em que a disponibilidade fica abaixo de 99,9% (uns 43 minutos fora); em 2 meses do ano, os incidentes somaram mais que isso | R$ 24 mil |
| Suporte | 150 chamados por incidente, a R$ 20 cada | R$ 18 mil |
| Engenharia | 5 pessoas por 4 horas em cada incidente, entre resposta e pós-incidente, a uns R$ 156 a hora (R$ 25 mil por 160 horas) | uns R$ 19 mil |
| Subtotal do que já acontece | | uns R$ 69 mil |
| Risco de perder um cliente grande | Um dos três (R$ 480 mil por ano de receita, R$ 120 mil de margem) citou a instabilidade na última renovação; chance de 10% a 30% de sair se nada mudar | R$ 12 mil a R$ 36 mil |
| Total | | uns R$ 81 mil a R$ 105 mil |

Repare que o total completo fica perto dos R$ 110 mil da conta de receita por coincidência: a receita está inflada (quem voltou, o custo do produto) e as linhas que ela ignora (contratos, suporte, engenharia, risco) estão faltando, e aqui as duas distorções quase se anulam. Com outras premissas, não se anulam, e não dá para saber de antemão para que lado a conta ingênua erra.

A linha de risco é a que separa a conta honesta da otimista e da alarmista. Risco, em dinheiro, é probabilidade vezes estrago. A probabilidade é um chute, e por isso vem em faixa, mas é um chute que o comercial consegue calibrar melhor que a engenharia: quem esteve na renovação sabe se a instabilidade foi citada de passagem ou como motivo. A conta também subestima de propósito, porque perder o cliente custa mais de um ano de margem; deixá-la conservadora é o que dá crédito ao resto.

Duas linhas ficaram de fora e às vezes dominam. A primeira é o degrau: uma hora fora na Black Friday não custa sessenta vezes o minuto médio, custa muito mais, porque ninguém volta depois. [Disponibilidade é decisão de produto](/blog/rpo-e-rto-por-capacidade/) trata essa curva por capacidade e traz outra conta completa (com outras premissas, de outra varejista hipotética), e [O custo de cada nove](/blog/o-custo-de-cada-nove/) mostra o outro lado, quanto custa comprar cada minuto de volta. A segunda é o regulatório. A LGPD prevê, no [art. 52](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), multa simples de até 2% do faturamento no Brasil no último exercício, limitada a R$ 50 milhões por infração. É teto, não expectativa, e levá-lo à reunião como se fosse o custo provável é alarmismo. Mas, quando a decisão envolve dado pessoal, a existência dessa cauda (o resultado raro e muito caro, longe da média) muda a conversa de "quanto custa" para "quanto risco aceitamos", e essa pergunta é de quem tem o mandato para respondê-la.

E as pesquisas de mercado? O Uptime Institute, organização do setor de data centers, publica todo ano uma análise de quedas. Na [edição de maio de 2026](https://intelligence.uptimeinstitute.com/resource/annual-outage-analysis-2026), 57% dos respondentes disseram que a última grande queda custou mais de US$ 100 mil, e um em cinco, mais de US$ 1 milhão. São respostas autodeclaradas, sobre a última queda significativa (o que seleciona as piores), de um setor específico, com o método fora da página pública. Servem para lembrar que a cauda existe, não para estimar o seu minuto. Pior é o número que circula sem fonte primária: "US$ 5.600 por minuto", atribuído a um post de 2014 do blog do Gartner cujo endereço hoje redireciona para a página geral da empresa, e que as fontes secundárias descrevem de jeitos diferentes (média geral de TI em umas, estimativa para empresa grande em outras). Uma média sem método à vista, de doze anos atrás, numa proposta para a sua diretoria, é o jeito mais rápido de perder a conversa na primeira pergunta.

## Dívida técnica como negócio

Dívida técnica é um termo comum quando a engenharia fala de dinheiro com o negócio, e vale voltar à origem antes de usá-lo, porque o uso corrente se afastou do que o autor quis dizer.

Ward Cunningham cunhou a metáfora num [relato de experiência na OOPSLA de 1992](https://c2.com/doc/oopsla92.html), sobre um sistema de gestão de carteiras de títulos escrito em Smalltalk. A ideia, em paráfrase: entregar código de primeira viagem é como contrair uma dívida; um pouco de dívida acelera o desenvolvimento, desde que seja paga logo com uma reescrita; cada minuto gasto em código que não está bem certo conta como juro; e organizações inteiras podem parar sob o peso de uma implementação nunca consolidada.

Em 2009, num [vídeo curto](https://www.youtube.com/watch?v=pqeJFYwnkjE), ele corrigiu a leitura que tinha se espalhado. Muita gente, diz ele, confundiu a metáfora com a ideia de escrever código mal com a intenção de fazer direito depois, e ele nunca foi a favor de escrever código mal. O que defendia era escrever código que refletisse o entendimento atual do problema, mesmo parcial, limpo o bastante para ser refatorado quando o entendimento crescesse. A dívida, na leitura que faço dele, é a distância entre o que o código diz e o que o time já aprendeu; paga-se trazendo o aprendizado de volta para o código.

Martin Fowler, no [quadrante da dívida técnica](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html), de 2009, alargou o conceito: a dívida pode ser deliberada ou inadvertida, prudente ou imprudente. A bagunça de quem não sabia fazer melhor também é dívida, imprudente, e a dívida prudente e inadvertida é inevitável até para ótimos times, porque só depois de construir se descobre qual seria o desenho certo. Fowler defende o termo justamente pela conversa com quem não é técnico. Os dois textos são marcos, e não há fonte mais nova que os substitua; o que mudou de lá para cá foi o uso, não a ideia.

Levada a sério, a metáfora dá a pergunta de negócio que quase nunca se faz: **quanto custa carregar a dívida, e quanto custa pagá-la?**

O juro é o custo recorrente: horas a mais em cada mudança naquela área, incidentes atribuíveis a ela, semanas a mais para alguém novo ficar produtivo, o lançamento que atrasa. O principal é o custo de pagar: a refatoração, a migração, a reescrita. A decisão segue a lógica de qualquer dívida. Paga-se quando o juro acumulado no horizonte que importa supera o principal; carrega-se quando não supera.

Daí saem três consequências que mudam a conversa:

- **Dívida em código que ninguém muda não cobra juro.** Um módulo feio e estável, que ninguém toca há dois anos, tem dívida enorme e juro quase zero. Pagá-la é gastar dinheiro sem retorno. A pergunta útil é onde o time mexe muito e sofre muito, e não onde o código é feio.
- **O juro se mede onde é pago.** Tempo de ciclo das mudanças naquela área comparado com o resto do sistema, incidentes cujo pós-incidente aponta para ela, tempo de integração de gente nova. São números que o time consegue tirar do próprio histórico, sem pesquisa externa.
- **O juro cresce.** Dívida numa área que o roteiro de produto vai mexer muito no próximo ano cobra mais no futuro que hoje. É por isso que a mesma dívida pode ser irrelevante este trimestre e urgente no próximo.

Um cuidado com o número mais citado sobre o tema. O relatório [The Developer Coefficient](https://stripe.com/files/reports/the-developer-coefficient.pdf), de setembro de 2018, feito pela Stripe com a Harris Poll com mais de mil desenvolvedores e mais de mil executivos de alto escalão em cinco países, diz que um desenvolvedor gasta em média 13,5 horas por semana com dívida técnica e calcula US$ 85 bilhões por ano em custo de oportunidade com "código ruim". Olhe como os números nascem. As horas vêm de uma pergunta sobre quanto o respondente acha que o desenvolvedor médio da empresa dele gasta. Os 85 bilhões nem usam essas 13,5 horas: saem só da fatia que a Stripe chama de código ruim, umas 3,8 horas por semana (o que sobra das 17,3 horas de manutenção depois de tirar a dívida), multiplicada pelo salário médio de cada país. É uma estimativa sobre os outros, multiplicada por outra estimativa, numa pesquisa encomendada por uma empresa que vende para desenvolvedores. Serve como indício de que o tema pesa. Numa proposta para a sua diretoria, troque-o pelo juro medido no seu próprio histórico, que ninguém pode chamar de propaganda.

## Opção e reversibilidade, em dinheiro

O exemplo do incidente tratou de custos que acontecem. Parte do valor de uma decisão técnica está no que ela permite fazer depois, e essa parte some de uma conta que só olha o fluxo de caixa.

Kent Beck, em *Tidy First?* (2023), trata o valor de um sistema de duas formas que às vezes brigam: a soma do dinheiro que ele vai gerar, descontado pelo tempo, e as opções que ele abre, ideia que ele conta ter trazido de quando trabalhou com software de mercado financeiro (o post em que ele [apresenta a ideia](https://newsletter.kentbeck.com/p/options) está em parte atrás de assinatura; o que segue é a ideia geral, não o detalhe dos capítulos). Arrumar o código antes de mudar o comportamento custa dinheiro agora e com certeza; compensa quando as opções que cria valem mais que isso.

Opção, em linguagem de negócio, é o direito de fazer algo depois sem ser obrigado a fazê-lo. Um módulo de pagamentos desacoplado tem uma opção embutida: integrar um meio de pagamento novo em semanas, não em meses. Essa opção vale muito se o negócio pretende lançar esse meio de pagamento, e quase nada se não pretende. Por isso o valor da opção não se calcula na engenharia: pergunta-se ao produto. "Está no roteiro de 2027 algo que este módulo, do jeito que está, impede ou atrasa?" Se a resposta for sim, a opção entra na conta com o custo do atraso daquele lançamento; se for não, a flexibilidade é uma aposta, e o argumento de [Decidir sob incerteza](/blog/decidir-sob-incerteza/) se aplica: flexibilidade antecipada onde desfazer é barato é desperdício.

A reversibilidade também tem preço. Uma porta de duas vias, no vocabulário daquele artigo, é uma decisão que custa pouco desfazer; em dinheiro, o custo de errar é o custo de voltar. Uma porta de uma via é a que, errada, custa a migração de volta, o contrato renegociado, o time recontratado. Isso dá uma regra para quem decide o dinheiro que vale dizer em voz alta: o tamanho do estudo deve acompanhar o custo de voltar, não o tamanho do investimento. Um gasto grande e reversível pode ser decidido rápido; um gasto pequeno e irreversível merece mais cuidado.

## O exemplo, refeito

Com essas peças, a staff do começo volta à proposta. Os pós-incidentes dos seis incidentes mostram algo que a proposta de reescrita não dizia: quatro dos seis vieram do processo de implantação (uma mudança de esquema do banco que travou tabela, e deploys sem reversão rápida), não do código acoplado em si. Isso abre uma terceira opção, além de reescrever e de não fazer nada.

| | Reescrever o módulo | Corrigir a implantação | Não fazer nada |
|---|---|---|---|
| Custo | 12 pessoas-mês (8 a 20): uns R$ 300 mil (R$ 200 mil a R$ 500 mil) | 2 pessoas-mês (1 a 4): uns R$ 50 mil (R$ 25 mil a R$ 100 mil) | Zero agora |
| O que muda | Supondo que elimine 5 dos 6 incidentes e quase todo o risco do cliente: uns R$ 70 mil a R$ 95 mil por ano | Elimina os 4 incidentes de implantação e metade do risco do cliente: uns R$ 52 mil a R$ 64 mil por ano | Continua custando uns R$ 81 mil a R$ 105 mil por ano, e cresce com o movimento |
| Prazo de retorno (payback) | De pouco mais de 2 a mais de 7 anos; uns 4 no caso provável | De uns 5 meses a uns 2 anos; uns 10 meses no caso provável | Não se aplica |
| Risco da própria mudança | Alto: quatro meses de migração num módulo crítico | Baixo: mudanças no processo, reversíveis | O cliente grande na próxima renovação |
| Opção | Integrações de pagamento mais rápidas, se estiverem no roteiro | Nenhuma nova | Nenhuma |
| Custo de oportunidade | Três pessoas fora do produto por uns quatro meses, que podem virar seis ou sete | Uma pessoa por dois meses | Nenhum |

O *payback* é o tempo até o ganho acumulado igualar o custo. Não é o ROI, que é uma razão (quanto se ganha para cada real gasto); é um prazo, e é a métrica financeira mais simples. Para muitas decisões de engenharia, basta. Duas simplificações da tabela, para constar: os ganhos foram tomados proporcionais ao número de incidentes eliminados, quando na prática os créditos de SLA dependem de dois incidentes caírem no mesmo mês (o que favorece ainda mais a correção); e o payback conta a partir do fim da obra. Quando o payback passa de dois ou três anos, vale um passo a mais: o valor presente líquido (VPL), que traz cada ganho futuro para o valor de hoje, descontado por uma taxa que representa o custo do dinheiro para a empresa. A ideia é simples: um real daqui a três anos vale menos que um real hoje, porque o de hoje poderia estar rendendo e porque o de daqui a três anos pode não vir. Com uma taxa hipotética de 12% ao ano (pergunte a do seu financeiro) e cinco anos de horizonte, os R$ 80 mil por ano da reescrita no caso provável valem hoje uns R$ 288 mil, menos que os R$ 300 mil investidos: VPL levemente negativo, uns R$ 12 mil abaixo de zero. A correção da implantação, com uns R$ 58 mil por ano, vale hoje uns R$ 209 mil, contra R$ 50 mil investidos: VPL de uns R$ 159 mil. Para o caso de payback curto, o desconto não muda a decisão; para o de payback longo, ele é o que mostra que a reescrita, pela conta de caixa e no caso provável, só empata (no melhor par da faixa, R$ 200 mil de custo e R$ 95 mil por ano, ganha uns R$ 142 mil; no pior, R$ 500 mil e R$ 70 mil, perde uns R$ 248 mil).

E o resultado depende de uma premissa fácil de esconder: o horizonte. Cinco anos foi escolha deste exemplo. Com seis anos, o VPL da reescrita no caso provável já fica uns R$ 29 mil positivo; com dez, uns R$ 152 mil. Na direção contrária, se o ganho só começar seis meses depois (os quatro meses de obra e alguma rampa), o VPL em cinco anos cai para algo entre R$ 40 mil e R$ 50 mil negativos, conforme se conte o meio ano. Ou seja, "VPL negativo" aqui não é um fato sobre a reescrita, é o resultado de horizonte e prazo, e por isso o horizonte entra na página como premissa. A correção ganha porque é boa em qualquer horizonte razoável, não porque a reescrita seja ruim.

A conta não decide sozinha. A reescrita ainda pode valer pela opção, se o produto confirmar que um meio de pagamento novo está no roteiro e que o módulo atual atrasa esse lançamento. Mas agora essa é uma pergunta explícita, com dono, e não um argumento escondido dentro de "o código está ruim". A recomendação que sai é: corrigir a implantação agora; reavaliar a reescrita quando o roteiro de 2027 for fechado, ou antes, se depois da correção os incidentes continuarem acima de dois por ano.

Note o que aconteceu. A proposta original não era errada, era cara para o problema que de fato custava dinheiro. A tradução para o negócio não serviu só para vender a ideia; serviu para achar a ideia melhor. Na minha leitura, esse é o motivo mais forte para o staff aprender a fazer essa conta: não para convencer o financeiro, mas para não convencer a si mesmo de uma solução grande quando a pequena resolve. Repare, porém, de onde veio o achado: da leitura dos pós-incidentes, que a conta obrigou a fazer ao pedir o custo por causa. Se os seis incidentes viessem do código acoplado, a mesma conta favoreceria a reescrita, e tudo bem: ela existe para mostrar isso, não para chegar sempre à opção menor.

## Uma página para quem decide

Com a conta feita, falta apresentá-la. [Escrever para decidir](/blog/escrever-para-decidir/) trata do tamanho certo de um documento; para quem decide o dinheiro, o tamanho certo é uma página. Will Larson, no guia [Present to executives](https://staffeng.com/guides/present-to-executives/), dá a estrutura que mais ajuda: abrir com situação, complicação, pergunta e resposta (o formato SCQA, das iniciais em inglês), e pôr a conclusão antes dos detalhes, seguindo Barbara Minto. Ele acrescenta conselhos práticos para a reunião: traga uma resposta proposta junto com o problema, porque um problema sem proposta vira desalinhamento; não brigue com os comentários na sala, recolha e pense depois; e lembre que não existe decisão permanente. A conversa antes da reunião, que ele também recomenda, já foi tratada em [Influência sem autoridade](/blog/influencia-sem-autoridade/).

Aplicada ao exemplo, a página fica assim:

> **Decisão pedida:** aprovar duas pessoas-mês, em janeiro, para corrigir o processo de implantação do módulo de pagamentos.
>
> **Por quê:** o módulo teve seis incidentes em doze meses, com custo estimado de R$ 81 mil a R$ 105 mil por ano, somando créditos contratuais, suporte, engenharia e o risco de perder um cliente grande que citou a instabilidade na renovação. Quatro dos seis vieram da implantação.
>
> **Alternativas:** reescrever o módulo (R$ 200 mil a R$ 500 mil, payback de 2 a 7 anos, três pessoas fora do produto por uns quatro a seis meses); não fazer nada (o custo continua e cresce com o movimento).
>
> **Custo de não decidir:** uns R$ 7 mil a R$ 9 mil por mês, e a próxima renovação do cliente grande, em maio.
>
> **Premissas:** custo de R$ 25 mil por pessoa-mês; margem de 25%; 30% dos clientes não voltam após uma falha; chance de 10% a 30% de perder o cliente; horizonte de cinco anos. A mais incerta é a chance de perder o cliente, e o comercial pode calibrá-la melhor que nós; mesmo com chance zero, a correção se paga em uns 13 meses e a reescrita em uns 5 anos, então a recomendação não depende dela.
>
> **O que mudaria a recomendação:** se o roteiro de 2027 incluir um meio de pagamento novo que o módulo atual atrase, a reescrita volta à mesa com esse valor na conta.
>
> **Próximo ponto de decisão:** revisão em abril, com o número de incidentes após a correção.

Repare no que não está na página: nenhum termo técnico que o leitor precise traduzir, nenhum número com mais precisão do que a premissa permite, e uma linha que diz qual premissa é a mais incerta, quem pode corrigi-la e se a recomendação sobrevive a ela. Essa linha é a que mais ajuda a ganhar confiança, porque convida quem decide a melhorar a conta em vez de desconfiar dela.

Para o fundador, essa tradução é natural, porque o dinheiro é dele, e a pergunta "isto vale o que custa?" aparece antes de qualquer outra; [A bazuca e o carro básico](/blog/a-bazuca-e-o-carro-basico/) mostra como ela muda a escolha de ferramentas. Dentro de uma empresa grande, o dinheiro é de outra pessoa, e a pergunta precisa ser feita de propósito. Trazer para a sala a pergunta que o fundador faria é parte do trabalho do staff.

## Quando fazer a conta, e quando não

A conta completa tem custo, e nem toda decisão merece. Ela vale quando a decisão precisa de dinheiro ou de gente além do que o time já tem; quando é difícil de desfazer; quando atravessa times e alguém de fora precisa priorizar; ou quando o time está pedindo para parar de entregar produto por um tempo, que é o caso clássico da dívida técnica.

Ela não vale para a decisão reversível dentro do escopo do time: decide-se e segue, como em [Decidir sob incerteza](/blog/decidir-sob-incerteza/). Transformar cada refatoração de uma semana num caso de negócio é um imposto que ensina o time a não refatorar. Uma regra prática: o esforço da conta acompanha o tamanho do cheque e o custo de voltar atrás. Para duas semanas de uma pessoa, uma frase basta ("isto reduz o tempo de cada mudança no checkout, que é onde estamos mexendo mais neste trimestre"); para um semestre de três pessoas, a página inteira.

E ela não vale quando o motivo não é econômico. Correção de segurança crítica, obrigação legal, dado pessoal exposto: aí a conta de payback é imprópria, e fazê-la sugere que a resposta poderia ser não. Nesses casos, a tradução útil é de prazo e de risco ("até quando precisamos estar corrigidos, e o que acontece se não estivermos"), não de retorno.

## Como falha

- **ROI inventado com precisão falsa.** Sinal: "esta iniciativa vai economizar R$ 1.237.450 por ano". Nenhuma premissa sustenta sete algarismos, e quem decide sabe. Quando o primeiro número for contestado, todos os outros caem junto. O antídoto é a faixa e a linha de premissas.
- **Só falar de tecnologia.** Sinal: a proposta descreve o desenho, a ferramenta e a arquitetura, e não diz o que muda para o negócio. Quem decide não tem como comparar com as outras coisas que está decidindo, e escolhe o que entende.
- **Só falar de dinheiro e esquecer o risco.** Sinal: a conta mostra o ganho médio e nenhuma cauda. É o erro oposto, e mais perigoso: a correção de segurança perde para a funcionalidade nova porque a primeira "não tem retorno". O risco precisa estar na conta como probabilidade vezes estrago, e o que não cabe em probabilidade (a multa possível, o vazamento) precisa estar escrito como cauda, para quem decide aceitar ou não de olhos abertos.
- **Prometer receita que a engenharia não controla.** Sinal: "com a nova arquitetura, a conversão vai subir 5%". A engenharia entrega capacidade, risco menor e prazo menor; a conversão depende do produto, do preço, do marketing e do mercado. Prometer o que outros controlam faz a engenharia levar a culpa quando eles não entregam.
- **Métrica de vaidade.** Sinal: "a automação economizou 2.000 horas de engenharia no ano". Onde estão essas horas? Se não viraram entrega, contratação evitada ou incidente evitado, não viraram dinheiro. Horas economizadas só contam quando se diz no que foram usadas.
- **O número que circula.** Sinal: o custo do minuto parado vem de um relatório de outro setor, de outro país, de anos atrás. O número próprio, tirado do histórico de incidentes e dos contratos, é menos impressionante e mais crível.
- **A conta que ninguém confere depois.** Sinal: a proposta prometia reduzir incidentes, e ninguém olhou se reduziu. Sem a conferência, a próxima proposta do mesmo time chega com menos crédito. A conta que se confere, inclusive quando errou, é a que constrói a confiança da próxima; é o mesmo registro de efeito observado de [Tornar o trabalho visível](/blog/tornar-o-trabalho-visivel/).

## O que muda por nível

O **sênior** sabe dizer quanto custa, em pessoas e em tempo, o que propõe, e o que acontece se não for feito, mesmo em uma frase. Usa o histórico do time (tempo de ciclo, incidentes) como evidência, não a opinião.

O **sênior com escopo de time** faz a conta completa para as decisões grandes do time: faixa, premissas, alternativas, incluindo não fazer, e custo de oportunidade. Sabe separar o juro da dívida do principal e escolher qual dívida pagar.

O **staff** faz isso entre times e com o negócio. Pergunta ao produto pelo valor da opção e ao comercial pela probabilidade do risco, em vez de chutar sozinho. Ensina os times a fazer a conta, e cuida para que as propostas técnicas da organização cheguem a quem decide numa língua comum. E confere depois: volta aos números das decisões passadas para ver se a conta estava certa, e conta quando não estava.

## Como decidir: o que o staff faz diferente

- **Traduz pelas cinco palavras.** Receita, custo, risco, prazo e opção. O argumento técnico que não sobrevive a nenhuma delas provavelmente não é o motivo real.
- **Estima em faixa, com premissas.** E diz qual premissa é a mais incerta, quem pode calibrá-la e se a recomendação sobrevive a ela.
- **Faz a conta do incidente inteira.** Margem, não receita; quem volta, não quem tentou; contratos, suporte, engenharia e a cauda do risco, cada linha com a sua premissa.
- **Trata dívida como juro e principal.** Paga onde o time mexe muito e sofre muito, não onde o código é feio.
- **Pergunta pelo valor da opção a quem sabe.** O produto diz se a flexibilidade vai ser usada; a engenharia diz quanto custa tê-la.
- **Deixa a conta mudar a proposta.** Se a tradução mostra que uma solução menor resolve a maior parte do custo, apresenta a menor.
- **Separa o que não é econômico.** Segurança crítica e obrigação legal se traduzem em prazo e risco, não em retorno.
- **Confere depois.** O efeito observado volta para a mesa, para a próxima conta ser melhor.

Uma ressalva sobre as fontes. As de custo de indisponibilidade são pesquisas autodeclaradas e de setores específicos, e as de dívida técnica em dinheiro são encomendadas; nenhuma serve como número para a sua empresa, e é por isso que o artigo insiste na conta com as suas próprias premissas. Cunningham e Fowler são marcos de 1992 e 2009, a origem da ideia, e o DORA citado é de 2024. Na minha leitura, o limite das fontes é o próprio argumento do artigo: o número que convence é o seu, com a conta à mostra.

Perguntas para levar à próxima proposta técnica:

1. Que decisão estou pedindo, a quem, e até quando?
2. Quanto custa, em reais e em pessoas-mês, e o que essas pessoas deixariam de fazer?
3. Quanto custa não fazer, por mês, e de que linhas vem esse custo?
4. Qual é a premissa que mais pesa, e quem pode calibrá-la melhor que eu?
5. Existe uma opção menor que resolve a maior parte do custo?
6. Quando e como vou conferir se a conta estava certa?

## Para aprofundar

Apresentar e decidir:

- [Will Larson: Present to executives](https://staffeng.com/guides/present-to-executives/)
- [DORA: Accelerate State of DevOps Report 2024](https://services.google.com/fh/files/misc/2024_final_dora_report.pdf) (capítulos sobre desempenho organizacional e foco no usuário)
- [Kent Beck: Options (2022)](https://newsletter.kentbeck.com/p/options) e o livro *Tidy First?* (O'Reilly, 2023), sobre fluxo de caixa descontado e opções no desenho de software

Dívida técnica, na origem:

- [Ward Cunningham: The WyCash Portfolio Management System (OOPSLA, 1992)](https://c2.com/doc/oopsla92.html)
- [Ward Cunningham: Debt Metaphor (vídeo, 2009)](https://www.youtube.com/watch?v=pqeJFYwnkjE)
- [Martin Fowler: Technical Debt Quadrant (2009)](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html)

Custo e risco, com os limites ditos no texto:

- [Uptime Institute: Annual Outage Analysis 2026](https://intelligence.uptimeinstitute.com/resource/annual-outage-analysis-2026)
- [Stripe: The Developer Coefficient (2018)](https://stripe.com/files/reports/the-developer-coefficient.pdf)
- [Lei 13.709/2018 (LGPD), art. 52](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
