---
title: 'Priorização e ambiguidade'
description: 'Quando tudo chega como urgente e metade dos pedidos nem é um problema bem formado, o trabalho do staff é escolher o que não fazer, dar forma ao que está vago e dizer não sem queimar a relação.'
date: 2026-12-19
tags: ['Carreira', 'Staff Engineering', 'Liderança']
series: engenharia-staff-hoje
draft: true
---

Um exemplo hipotético de segunda-feira de uma staff engineer. Na caixa de entrada, sete coisas:

1. O checkout fica lento toda sexta-feira à tarde, e um cliente grande já abriu três chamados.
2. A diretora pede um parecer sobre trocar o provedor de busca, "para a semana que vem".
3. O time de pagamentos pede revisão do RFC (o documento de proposta técnica) que vai ser decidido na quinta.
4. O fornecedor do banco de dados encerra o suporte da versão em uso daqui a quatro meses.
5. Duas pessoas chegam ao time nesta semana.
6. O vice-presidente de engenharia escreveu, numa reunião, que "precisamos melhorar a confiabilidade".
7. O módulo de notificações, que ela conhece bem, pede uma refatoração há meses, e ela gostaria de fazê-la.

Tudo parece urgente, e tudo é legítimo. Não há item absurdo nessa lista. Se ela tentar fazer as sete coisas, vai fazer as sete pela metade, e na revisão de fim de semestre será avaliada pelas sete por inteiro.

Este artigo defende uma ideia simples de enunciar e difícil de praticar: **priorizar é decidir o que não fazer, e dizer isso em voz alta.** Se não existe uma lista do que ficou de fora, com o porquê e com o sinal que faria o item voltar, não houve priorização. Houve acúmulo, e o acúmulo se resolve sozinho do pior jeito: pelo que gritar mais alto.

## O problema muda de forma

No começo da carreira, o trabalho chega definido. Alguém já escolheu o problema, já fatiou em tarefas, e a pergunta é como fazer bem. O sênior ainda recebe boa parte do trabalho assim, só que maior. No nível staff, a pergunta muda duas vezes.

A primeira mudança é de "fazer bem" para "escolher o quê". Will Larson abre o ensaio [Work on what matters](https://lethain.com/work-on-what-matters/), de 2020, com uma observação que parece óbvia e não é: conforme a carreira avança, o tempo disponível para o trabalho em si encolhe (reuniões, revisões, pedidos de opinião) e a expectativa de impacto cresce. A conta só fecha escolhendo. Quem continua tentando atender tudo trabalha mais e entrega menos do que importa.

A segunda mudança é de tarefa definida para problema ambíguo. O item 6 da lista não é uma tarefa. "Melhorar a confiabilidade" não diz o que está ruim, para quem, quanto, nem quando estaria bom. Quanto mais alto o nível, mais o trabalho chega nesse estado, porque é justamente por isso que ele sobe: o que já estava claro foi resolvido mais embaixo.

As duas mudanças se alimentam. Um problema ambíguo não pode ser priorizado, porque não se sabe quanto custa nem quanto vale. E uma lista sem prioridade gera ambiguidade, porque ninguém sabe o que o time está de fato fazendo. Por isso este artigo trata as duas juntas, começando pela forma.

## Dar forma ao que está vago

O [primeiro artigo da série](/blog/do-codigo-ao-problema/) já propôs a página do enunciado do problema: quem sofre, a lacuna, a evidência, o impacto, o que é sucesso, as restrições e o que fica de fora. Ela continua valendo. O que interessa aqui é o passo anterior: o que fazer quando nem dá para preencher a página, porque o pedido ainda não é um problema.

### Que tipo de ambiguidade é esta

Vale separar três coisas que chegam com a mesma cara de "não está claro":

- **O problema é vago.** Ninguém sabe o que está ruim. "Melhorar a confiabilidade" é este caso.
- **O problema é claro, a solução não.** Todos concordam que o checkout fica lento às sextas; ninguém sabe por quê.
- **O problema e a solução são claros, o dono não.** Todos sabem que o banco precisa ser atualizado; ninguém sabe qual time faz, nem quem decide a janela.

Cada uma pede um movimento diferente. A primeira pede investigação do problema; a segunda, investigação técnica com prazo; a terceira, uma conversa sobre quem decide, como discutido em [Liderança técnica dentro do time](/blog/lideranca-tecnica-no-time/). Um erro fácil de cometer é tratar a terceira como se fosse a segunda: o time faz um estudo técnico caprichado para uma decisão que está parada por falta de dono, e o estudo vai para a gaveta.

### Reformular como pergunta e achar quem sofre

O pedido vago melhora quando vira uma pergunta que pode ser respondida. "Melhorar a confiabilidade" pode querer dizer muitas coisas. Uma conversa curta com quem pediu costuma revelar o que motivou a frase: um incidente recente, uma reclamação de cliente, uma comparação com outra empresa, uma meta da diretoria. A pergunta que ajuda é concreta: o que aconteceu que fez você dizer isso?

No exemplo, suponha que a resposta seja que o vice-presidente ouviu do comercial que dois clientes citaram instabilidade na renovação do contrato. Aí o problema ganha um dono do sofrimento (clientes que renovam e o time comercial que precisa renovar) e uma pergunta respondível: quais falhas esses clientes viram, e quantas vezes, nos últimos meses? Isso pode ser descoberto em dias, com os chamados e os registros de incidente, antes de qualquer projeto.

### Definir o que é pronto e quanto isto merece

Um problema ambíguo tende a crescer até ocupar todo o tempo disponível. O livro *Shape Up*, de Ryan Singer, publicado pela Basecamp em 2019, tem uma ideia útil para isso: o [apetite](https://basecamp.com/shapeup/1.2-chapter-03). Antes de estimar quanto algo vai custar, decide-se quanto tempo ele merece. Singer resume a diferença assim: a estimativa começa num desenho e termina num número; o apetite começa num número e termina num desenho. O tempo fica fixo e o escopo varia.

Para um problema vago, isso vira uma frase combinada com quem pediu: "vou dedicar duas semanas para entender de onde vem a instabilidade que os clientes viram; ao fim, trago o que descobri e uma proposta do que fazer, ou a recomendação de não fazer nada". O pronto da primeira fatia não é "confiabilidade melhorada". É uma decisão informada sobre o próximo passo. Isso conversa com o que [Decidir sob incerteza](/blog/decidir-sob-incerteza/) chama de separar o que dá para descobrir barato do que é aposta, e com o combinado de processo, não de desfecho, de [Alinhamento de expectativas](/blog/alinhamento-de-expectativas/).

### Fatiar até achar a primeira fatia que ensina

Fatiar trabalho ambíguo é diferente de fatiar trabalho claro. Com o problema claro, se fatia pela entrega: cada fatia leva algo ao usuário. Com o problema vago, a primeira fatia deve ser a que mais reduz a dúvida pelo menor custo. No exemplo da confiabilidade, ela pode ser cruzar os chamados dos dois clientes com os incidentes registrados. Se 80% das reclamações apontarem para o mesmo fluxo (número hipotético), o problema vago virou um problema claro com solução incerta, o segundo tipo da lista acima, e pode ir para a fila como qualquer outro.

### A pergunta que destrava

Quando a conversa empaca, uma pergunta costuma ajudar mais que as outras: **o que você faria de diferente se soubesse a resposta?** Se a resposta for "nada", a investigação não vale o tempo; a dúvida é interessante, mas não muda decisão nenhuma. Se a resposta for "mudaria o plano do trimestre", ela diz o tamanho do apetite e o prazo, porque a informação só tem valor se chegar antes da decisão que ela muda.

A mesma pergunta resolve o item 2 da segunda-feira. O parecer sobre o provedor de busca é "para a semana que vem" por quê? Se a renovação do contrato atual vence em três meses, a semana que vem é uma urgência de calendário de reunião, não do problema. Se o contrato vence no fim do mês, a urgência é real.

## As ferramentas e o que elas não fazem

Com os problemas em forma, ainda falta escolher a ordem. Há ferramentas para isso, e todas têm o mesmo limite, que vale dizer logo: a fórmula não decide sozinha, porque os números que entram nela são estimativas, e na prática, estimativa de valor costuma ser um chute educado. O que as ferramentas fazem bem é outra coisa: obrigar a escrever os chutes, para que os outros possam discordar deles.

### Custo do atraso

A ideia mais útil do conjunto vem de Donald Reinertsen, no livro *The Principles of Product Development Flow* (2009). O livro não está aberto na web; o que segue vem de quem o aplica e o cita. Reinertsen defende que, se você for quantificar uma única coisa, quantifique o custo do atraso (a frase é citada pela [página da SAFe sobre o tema](https://framework.scaledagile.com/wsjf)). A forma prática de perguntar, que quem aplica o método usa e que este artigo adota daqui em diante, troca "quanto vale isto?" por "quanto custa, por semana, isto não estar pronto?".

A consequência prática aparece num exemplo do blog [Black Swan Farming](https://blackswanfarming.com/cost-of-delay-divided-by-duration/) (páginas sem data), que divide o custo do atraso pela duração (o método se chama CD3, de *Cost of Delay Divided by Duration*). Três itens, com valores ilustrativos: A custa US$ 1.000 por semana de atraso e leva cinco semanas; B custa US$ 4.000 por semana e leva uma; C custa US$ 5.000 por semana e leva duas. Feitos na ordem em que chegaram (A, B, C), o atraso acumulado custa US$ 69.000. Na ordem do maior custo por semana de trabalho (B, C, A), custa US$ 27.000, 61% menos. Nenhum item ficou mais barato nem mais rápido. Só a ordem mudou.

A lição vale mesmo sem planilha: um trabalho curto com custo de atraso alto passa na frente de um longo, a não ser que o custo por semana do longo seja proporcionalmente maior. Pela conta do CD3, os dois empatam quando o custo semanal do longo é tantas vezes maior quanto ele é mais longo: no exemplo, A, que leva cinco vezes o tempo de B, precisaria custar cinco vezes mais por semana (US$ 20.000) para empatar. E ela muda a leitura da segunda-feira. A revisão do RFC de pagamentos (item 3) é curta e tem prazo na quinta; depois da quinta, a revisão vale quase nada. O banco que perde suporte em quatro meses (item 4) tem um custo de atraso quase zero hoje e que salta numa data; o que importa é saber quando é preciso começar para terminar antes dela. A lentidão do checkout (item 1) custa algo toda semana, e cada chamado do cliente grande aumenta a conta.

O próprio Black Swan Farming reconhece o limite: o método é imperfeito, e funciona bem o bastante mesmo com estimativas de duração ruidosas. Sobre a estimativa de valor, o argumento do blog é mais interessante: o ganho de escrever o custo do atraso é expor as suposições. Quando alguém escreve que o atraso do item A custa US$ 1.000 por semana, outra pessoa pode perguntar de onde veio o número. Sem o número, a discussão é entre opiniões.

### WSJF, a versão da SAFe

A SAFe, um framework para organizar o trabalho de muitos times ágeis ao mesmo tempo, empacotou a ideia como [WSJF](https://framework.scaledagile.com/wsjf) (*Weighted Shortest Job First*, algo como "o trabalho mais curto primeiro, com peso"): o custo do atraso relativo dividido pela duração relativa. O custo do atraso é composto de valor para o usuário e o negócio, criticidade de tempo e redução de risco ou abertura de oportunidade, todos estimados em pontos relativos, não em dinheiro.

A versão ficou popular, e a crítica a ela também. O mesmo [Black Swan Farming](https://blackswanfarming.com/safe-and-weighted-shortest-job-first-wsjf/) faz duas objeções. Somar a criticidade de tempo ao valor não faz sentido econômico: um item sem nenhum valor e com prazo apertado não deveria ter custo de atraso nenhum, mas na soma ele ganha pontos. E com estimativas relativas não se faz troca de verdade, porque não dá para perguntar "vale a pena atrasar B em duas semanas para fazer A?" com pontos que não medem nada em comum. A crítica não condena a ideia de Reinertsen; condena a simplificação que perdeu o que ela tinha de útil.

### RICE

O [RICE](https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/) foi descrito por Sean McBride no blog da Intercom (a página traz janeiro de 2018) e é muito usado em times de produto. O nome é a sigla das quatro estimativas em inglês (*Reach*, *Impact*, *Confidence*, *Effort*): alcance (quantas pessoas ou eventos o projeto atinge num período, como um trimestre), impacto (numa escala de 0,25 a 3), confiança (100%, 80% ou 50%; abaixo disso, diz ele, é aposta no escuro) e esforço (em pessoa-mês). Multiplica-se alcance, impacto e confiança e divide-se pelo esforço.

O mérito do RICE é o fator de confiança: ele obriga a dizer quão certo se está, e pune a ideia empolgante sem evidência. O limite está escrito no próprio texto, e quase ninguém o lê: McBride diz que a pontuação não deve ser usada como regra rígida, que um projeto de pontuação menor pode vir antes se for dependência de outro ou se for requisito mínimo para certos clientes, e que, se o resultado parecer errado, vale reavaliar e aceitar que a intuição talvez estivesse errada. A ferramenta foi desenhada para conversar com o julgamento, não para substituí-lo.

Para engenharia, o RICE tem um ponto cego adicional. Ele mede alcance em pessoas atingidas. A atualização do banco (item 4) não atinge ninguém enquanto não for feita, e atinge todo mundo de uma vez se não for. Risco com data não cabe bem em alcance vezes impacto; cabe melhor em custo do atraso.

### A matriz urgente e importante

A matriz de quatro quadrantes (urgente e importante, importante e não urgente, urgente e não importante, nem um nem outro) é a mais conhecida e a de origem mais confusa. Ela leva o nome de Dwight Eisenhower por causa de um discurso de [19 de agosto de 1954](https://www.presidency.ucsb.edu/documents/address-the-second-assembly-the-world-council-churches-evanston-illinois), em Evanston, em que ele cita "um antigo reitor de universidade": "Tenho dois tipos de problema, os urgentes e os importantes. Os urgentes não são importantes, e os importantes nunca são urgentes." (tradução deste texto). Três detalhes. A frase não é dele. Não há matriz no discurso. E a frase diz o contrário de um dos quadrantes: para o autor citado, o urgente e importante simplesmente não existia. A grade de quatro quadrantes ficou popular décadas depois, sobretudo com Stephen Covey, em 1989.

O mérito da matriz é nomear uma armadilha real. Há evidência experimental de que ela existe: Meng Zhu, Yang Yang e Christopher Hsee publicaram em 2018 [cinco experimentos](https://academic.oup.com/jcr/article/45/3/673/4867613) em que as pessoas escolhiam tarefas de recompensa objetivamente menor só porque elas pareciam ter prazo. Os autores chamaram isso de efeito da mera urgência. A urgência puxa a atenção mesmo quando a conta diz que não deveria.

O limite da matriz é que ela parte do pressuposto de que você já sabe o que é importante, e essa é exatamente a parte difícil. Ela também trata urgência como sim ou não, quando em engenharia ela é uma curva: o banco que perde suporte em quatro meses não é urgente hoje e será urgentíssimo no mês três. O custo do atraso descreve isso melhor. A matriz serve como pergunta rápida ("isto é urgente de verdade, ou só tem prazo?"), não como método.

### O que cada ferramenta ajuda a ver

| Ferramenta | Pergunta que ela força | Onde ajuda | Onde engana |
|---|---|---|---|
| Custo do atraso (CD3) | Quanto custa, por semana, isto não estar pronto? | Ordenar trabalho com prazo e trabalho curto de alto custo | Quando o valor é um número inventado tratado como medido |
| WSJF (SAFe) | Idem, em pontos relativos | Dar um vocabulário comum a muitos times | Soma valor e prazo; pontos relativos não permitem trocas |
| RICE | Quantos atinge, quanto, com que certeza, a que custo? | Comparar apostas de produto parecidas | Risco com data, dependências, trabalho que não atinge "usuários" |
| Matriz urgente e importante | Isto é urgente ou só parece? | Pegar a urgência ilusória no ato | Supõe que você já sabe o que é importante |

Nem toda situação pede ferramenta. Para um time pequeno, ou para a lista pessoal de uma staff, basta uma lista ordenada com uma linha por item respondendo "quanto custa, por semana, isto esperar?", mais a lista do que ficou de fora, que vem adiante. WSJF e RICE começam a pagar o próprio custo quando muitos times ou muitas apostas precisam de um vocabulário comum para serem comparados. Dois sinais de que a ferramenta passou do ponto: a discussão sobre a ordem consome mais tempo do que a diferença entre as opções justificaria; ou duas pessoas pontuam o mesmo item com notas muito distantes e o time tira a média. Nesse segundo caso, o desacordo é o dado útil, não a nota: ele mostra uma suposição que ninguém escreveu.

## O que não entra na planilha

Todas essas ferramentas pontuam itens que alguém escreveu numa lista. Parte do trabalho que mais importa no nível staff nunca chega a ela.

Tanya Reilly chamou parte disso de *glue work* na palestra [Being Glue](https://www.noidea.dog/glue), cuja primeira versão é de 2019: o trabalho de bastidores que mantém um time funcionando, como perceber quem está travado e ajudar, revisar documentos atrás de lacunas e alinhar times vizinhos. Como narrar esse trabalho para que ele conte já está em [Tornar o trabalho visível](/blog/tornar-o-trabalho-visivel/). A questão aqui é de priorização: quem faz esse trabalho, e quem decide isso.

A pesquisa mais citada sobre o tema é a de Linda Babcock, Maria Recalde, Lise Vesterlund e Laurie Weingart, publicada na [American Economic Review em 2017](https://www.aeaweb.org/articles?id=10.1257/aer.20141734). Eles estudaram tarefas que todos preferem que outra pessoa faça, como escrever um relatório ou participar de um comitê, e que pouco contam para promoção. Com dados de campo e de laboratório, encontraram que mulheres se oferecem mais, são mais solicitadas e aceitam mais esses pedidos. Num dos experimentos, [segundo o resumo da própria associação](https://www.aeaweb.org/research/women-men-promotable-task-differences), grupos de três pessoas tinham dois minutos para que alguém se oferecesse para uma tarefa que beneficiava o grupo e custava a quem se oferecesse; mulheres se ofereceram em cerca de 34% das vezes, homens em cerca de 23% (em grupos formados ao acaso). Os autores apontam a crença de que mulheres dizem sim como um motor importante da diferença, e, em 2022, transformaram a linha de pesquisa num livro, *The No Club*.

Duas consequências para quem prioriza. A primeira é que "quem pode pegar isso?" numa reunião não é um jeito neutro de distribuir trabalho; ele tende a cair nas mesmas pessoas. O estudo mostra isso para tarefas de baixa promoção e por gênero; que valha para o seu time de engenharia é uma hipótese, e dá para checá-la olhando quem pegou o trabalho de bastidores no último trimestre. Os próprios autores sugerem que a mudança venha de quem distribui: rodízio ou sorteio, não voluntariado. Quem tem influência sobre como o time distribui trabalho, e o staff costuma ter, deveria tratar isso como parte da priorização. A segunda é um aviso sobre o resto deste artigo: Babcock observa, no mesmo resumo, que dizer às mulheres que recusem pode não ser um bom conselho, porque a recusa pode ter custo para elas. Dizer não, que vem adiante, não custa igual para todos. Quem pode dizer não com menos risco deveria dizê-lo também em nome de quem não pode.

E há o trabalho que só aparece na planilha quando já é tarde: o incidente que não aconteceu porque alguém revisou o desenho, o novato que ficou produtivo em um mês e não em seis. Larson coloca dois desses na lista do que importa: fazer gente crescer, que é negligenciado e rende muito, e o que ele chama de editar, pequenas correções de rumo num projeto dos outros, uma conversa ou uma revisão que mudam o resultado. Os itens 3 e 5 da segunda-feira são desse tipo. Numa pontuação de RICE, nenhum dos dois pareceria impressionante (alcance difícil de medir, impacto indireto), e a refatoração, com alcance e esforço mais fáceis de estimar, tenderia a pontuar melhor. Mesmo assim, aposto que os dois valem mais.

## O que só você pode fazer

O mesmo ensaio de Larson tem nomes úteis para o que puxa o staff para o trabalho errado, e eles ajudam porque são tentações, não erros óbvios.

*Snacking* (beliscar, termo que Larson atribui ao investidor Hunter Walk) é o trabalho fácil e de pouco impacto: resolve-se rápido, dá sensação de progresso e não muda nada. Um pouco, diz ele, mantém o ânimo; o problema é quando ocupa a semana. *Preening* (se enfeitar) é o trabalho de pouco impacto e muita visibilidade, tentador porque empresas confundem visibilidade com impacto. *Chasing ghosts* (perseguir fantasmas) é o do líder recém-chegado que impõe a estratégia da empresa anterior sem entender os problemas reais da atual.

A refatoração do módulo de notificações (item 7) tem cara de *snacking* de luxo. Ela não é inútil, a staff faria bem, e gostaria de fazer. Mas nada na lista diz que ela é o que mais importa agora, e, quando entrar, pode ser uma boa porta de entrada para uma pessoa recém-chegada aprender o sistema, com a staff revisando.

Do outro lado, Larson lista onde focar: problemas que ameaçam a empresa, trabalho que importa e que ninguém está olhando, fazer gente crescer, editar, terminar o que foi começado, e, por fim, o que só você pode fazer, que fica na interseção entre o que você faz excepcionalmente bem e o que te importa. Ele observa que essa faixa se estreita e se aprofunda com a carreira.

Daí sai um critério para delegar que vai além de "o que está abaixo do meu nível". Delegue o que outra pessoa pode fazer e com isso crescer; mantenha o que só você pode fazer, e o que, se for mal feito, custa caro de desfazer. Na segunda-feira, a investigação da lentidão do checkout pode ir para alguém do time que já conhece o sistema, em par com uma das pessoas que acabaram de chegar (que aprende vendo um problema real), com a staff pedindo a hipótese em dois dias. O parecer sobre o provedor de busca, se a urgência for real, envolve uma porta difícil de desfazer (contrato, dados migrados) e pede o julgamento dela. A forma do problema de confiabilidade, que vai mexer com o planejamento de vários times, também. Delegar com essa intenção é o mesmo movimento que [Formar quem chega](/blog/formar-quem-chega/) descreve com mais detalhe.

## Dizer não sem queimar a relação

Priorizar implica recusar, e a recusa é onde a maioria das priorizações morre. Não por falta de critério, mas porque dizer não a alguém que vai continuar trabalhando com você é desconfortável.

Ajuda separar três respostas que costumam virar uma só:

- **Não.** O pedido não resolve um problema que vale o custo, nem agora nem depois. Me parece a mais rara, e é a que mais pede argumento.
- **Não agora.** O pedido é bom, mas outra coisa está na frente. É a que mais aparece no dia a dia.
- **Sim, se sair outra coisa.** O pedido entra, e alguém escolhe o que sai. É a pergunta "se isto entra, o que sai?", que [Alinhamento de expectativas](/blog/alinhamento-de-expectativas/) usa com o gestor e que vale com qualquer pessoa que traga trabalho.

O "não agora" é o que mais se estraga, porque vira um "não" educado que ninguém revisita. Ele fica honesto com quatro partes: reconhecer o problema de quem pediu, dizer o que está na frente e por quê, dizer o que mudaria a resposta e dizer quando a pergunta volta. Um exemplo para o item 7, se fosse um pedido de outro time:

> Concordo que o módulo de notificações está difícil de mexer, e já custou tempo a vocês. Neste mês, a frente é a lentidão do checkout, que está gerando chamado de cliente, e a atualização do banco, que tem data. Se o módulo travar uma entrega de vocês antes disso, me avisem que a gente reavalia. Senão, volto ao assunto no planejamento do próximo mês.

A frase não pede desculpa, não promete o que não vai cumprir e deixa um gatilho que o outro pode acionar. E o "volto ao assunto" precisa ser cumprido: um "não agora" que nunca volta ensina ao outro que a sua palavra não vale, e o próximo pedido dele vai chegar por cima de você, direto ao seu gestor. O saldo de confiança que [Influência sem autoridade](/blog/influencia-sem-autoridade/) descreve se gasta aqui também.

Quando o pedido vem de alguém com mais poder, como a diretora do item 2, a recusa vira conversa de custo. Não "não dá", mas "dá, e isto é o que deixa de acontecer"; a decisão sobre a troca é de quem tem o mandato para fazê-la. Se a conversa precisar de cuidado, ela tem as ferramentas de [Conversas difíceis](/blog/conversas-dificeis/).

## A lista do que não vamos fazer

O registro é o que separa priorização de esquecimento. Uma lista curta, visível para quem pede trabalho ao time, com cada item que foi recusado ou adiado: o que era, quem pediu, por que ficou de fora, o que faria ele voltar e quando a lista será revista. Na minha leitura, é o documento mais barato e mais subestimado do planejamento: escrever "não vamos fazer X neste trimestre, porque Y" obriga a ter um Y, e mostra a quem pediu X que o pedido foi considerado, não perdido.

Há um contraponto que vale levar a sério. O mesmo *Shape Up* [recusa o backlog central](https://basecamp.com/shapeup/2.1-chapter-07) (a lista única de pendências do time): o que não foi escolhido num ciclo é solto, sem registro; quem acredita na ideia guarda a própria lista e a traz de novo. O argumento de Singer é que listas longas de pendências pesam, tomam tempo e dão a ilusão de que tudo vai ser feito um dia, e que ideias realmente importantes voltam sozinhas, como o defeito que os clientes continuam relatando.

As duas posições se conciliam se a lista registrar decisões, não pendências. Ela não é uma fila de espera; é a memória de por que algo ficou de fora, com prazo de validade. Quando a lista é revista, o item ou volta à disputa, porque o gatilho aconteceu, ou sai de vez. Uma lista de "não vamos fazer" com quarenta itens de dois anos atrás virou o backlog que Singer critica.

Fechando a segunda-feira do começo, uma versão possível da decisão, ainda hipotética:

| Item | Decisão | Por quê | Gatilho para rever |
|---|---|---|---|
| 1. Checkout lento | Fazer agora, delegado | Custa toda semana e o cliente grande já reclamou | Hipótese em dois dias |
| 2. Parecer sobre busca | Perguntar o prazo real; fazer ela mesma se for real | Porta difícil de desfazer | Data de renovação do contrato |
| 3. RFC de pagamentos | Fazer agora | Curto, e perde o valor depois de quinta | Não se aplica |
| 4. Banco sem suporte | Planejar o início | Custo zero hoje, salta numa data | Data de início que ainda deixa folga |
| 5. Pessoas novas | Fazer agora, uma delas em par no item 1 | Fazer gente crescer | Conversa ao fim da primeira semana |
| 6. "Melhorar a confiabilidade" | Duas semanas para dar forma | Problema vago | Proposta ou recomendação de parar |
| 7. Refatorar notificações | Não agora | Nada indica que é o que mais importa | Travar uma entrega; planejamento do mês seguinte |

A última coluna é o que transforma a tabela numa priorização: cada item tem um motivo para voltar à mesa, e quem pediu sabe qual é.

## Como falha

- **Priorizar pelo barulho.** Sinal: a ordem do trabalho acompanha quem cobrou por último, ou mais alto. É o que os experimentos de Zhu e colegas mostraram em escolhas individuais, visto no nível do time (a extrapolação é deste texto, não do estudo). O antídoto é a pergunta de custo do atraso: o que custa, por semana, isto esperar?
- **Priorizar o que se sabe fazer.** Sinal: o staff passa a semana no módulo que conhece, e o problema ambíguo fica para "quando sobrar tempo". O trabalho confortável costuma ser o *snacking* de Larson, e o ambíguo costuma ser o que só a pessoa mais experiente consegue destravar.
- **Matriz como teatro.** Sinal: a pontuação é preenchida depois que a decisão já foi tomada, ajustando os números até a resposta desejada ficar no topo. A ferramenta vira justificativa. O teste é simples: a pontuação já mudou alguma decisão que alguém queria tomar? Se nunca mudou, ela é enfeite.
- **Nunca dizer não.** Sinal: tudo entra, nada sai, e o time trabalha em oito frentes ao mesmo tempo, todas atrasadas. O exemplo do CD3 mostra o custo de não escolher a ordem; fazer tudo ao mesmo tempo costuma ser ainda pior, porque nada termina.
- **Tudo é P0.** Sinal: a prioridade máxima (P0, na convenção de muitos times) deixou de significar alguma coisa, porque quase todo pedido chega com ela. Quando o rótulo inflaciona, a prioridade real passa a ser decidida por fora dele, de novo pelo barulho. Um limite explícito ajuda, e o mais simples que conheço é este: só cabe um P0 por vez por time, e quem quer marcar outro diz qual deixa de ser.
- **O "não agora" que nunca volta.** Sinal: a lista do que ficou de fora existe, mas ninguém a revisita, e os pedidos recusados voltam por cima, via gestor. A recusa perdeu a credibilidade.
- **Priorizar sozinho.** Sinal: a staff decidiu bem a ordem, mas não contou a ninguém. Quem pediu descobre pelo silêncio. Uma priorização que não foi comunicada é, para quem está de fora, indistinguível de descaso.

## O que muda por nível

O **sênior com escopo de time** prioriza o trabalho do próprio time e dos vizinhos imediatos. Dá forma aos pedidos vagos que chegam até ele, pergunta o custo do atraso antes de aceitar uma urgência, diz "não agora" com gatilho e data e cuida para que o trabalho de bastidores não caia sempre na mesma pessoa.

O **staff** prioriza entre times, e boa parte do trabalho dele é tirar ambiguidade de problemas que nenhum time assumiu. Ele escolhe o que faz pessoalmente pelo critério do que só ele pode fazer, e delega o resto como forma de fazer gente crescer. E ele cuida de como a organização prioriza: se o staff decide pelo barulho, o time aprende que barulho funciona.

## Como decidir: o que o staff faz diferente

- **Classifica a ambiguidade antes de agir.** Problema vago pede investigação do problema; solução incerta pede investigação técnica com prazo; dono indefinido pede uma conversa sobre quem decide.
- **Combina o apetite antes do escopo.** Quanto isto merece, e o que é pronto para a primeira fatia, mesmo que pronto seja "uma decisão informada".
- **Pergunta o custo do atraso.** Quanto custa, por semana, isto esperar? Usa as fórmulas para escrever os chutes, não para terceirizar a decisão.
- **Desconfia da urgência que só tem prazo.** Pergunta o que muda se a resposta vier depois, e quando a decisão que depende dela vai ser tomada.
- **Faz o que só ele pode fazer.** Delega o resto com intenção, e protege o tempo de editar e de fazer gente crescer.
- **Distribui o trabalho de bastidores.** Por rodízio ou atribuição explícita, não por voluntariado.
- **Escreve o que ficou de fora.** Com o porquê, o gatilho e a data de revisão, e revisa de fato.

Uma ressalva sobre as fontes: não conheço estudo comparativo que mostre que alguma ferramenta de priorização citada aqui produz decisões melhores que o julgamento de um time experiente. São práticas de empresas e consultores, com um mecanismo que faz sentido. A evidência experimental do artigo (a mera urgência e as tarefas de baixa promoção) mostra os vieses que as ferramentas tentam corrigir, não que corrigem. E as referências vão de 2009 a 2020: são marcos, e a prática de priorização não tem fonte mais nova que as substitua. Na minha leitura, isso é argumento a favor de usá-las como estão desenhadas, para tornar as suposições visíveis, e contra usá-las como oráculo.

Perguntas para levar à próxima semana em que tudo parecer urgente:

1. Dos pedidos desta semana, quais são problemas e quais ainda são frases vagas? Para cada frase vaga, o que aconteceu que fez alguém dizê-la?
2. Para cada item, quanto custa, por semana, ele esperar? Algum tem um custo que salta numa data?
3. O que só eu posso fazer nesta lista, e o que outra pessoa faria e cresceria fazendo?
4. Quem está fazendo o trabalho de bastidores do time, e foi escolhido ou se ofereceu?
5. O que vou deixar de fazer, quem precisa saber disso, e quando a pergunta volta?

## Para aprofundar

Guias de prática:

- [Will Larson: Work on what matters (2020)](https://lethain.com/work-on-what-matters/)
- [Ryan Singer: Shape Up (2019), Set Boundaries](https://basecamp.com/shapeup/1.2-chapter-03) e [Bets, Not Backlogs](https://basecamp.com/shapeup/2.1-chapter-07)
- [Tanya Reilly: Being Glue (2019)](https://www.noidea.dog/glue)

Ferramentas:

- [Sean McBride: RICE, Simple prioritization for product managers (2018)](https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/)
- [Black Swan Farming: Cost of Delay Divided by Duration (sem data)](https://blackswanfarming.com/cost-of-delay-divided-by-duration/)
- [Black Swan Farming: SAFe and Weighted Shortest Job First (sem data)](https://blackswanfarming.com/safe-and-weighted-shortest-job-first-wsjf/)
- [Scaled Agile Framework: WSJF](https://framework.scaledagile.com/wsjf)

Estudos:

- [Zhu, Yang e Hsee: The Mere Urgency Effect (2018)](https://academic.oup.com/jcr/article/45/3/673/4867613)
- [Babcock, Recalde, Vesterlund e Weingart: Gender Differences in Accepting and Receiving Requests for Tasks with Low Promotability (2017)](https://www.aeaweb.org/articles?id=10.1257/aer.20141734)

Referência original do custo do atraso, citada aqui por meio de quem a aplica: Donald Reinertsen, *The Principles of Product Development Flow* (Celeritas, 2009).
