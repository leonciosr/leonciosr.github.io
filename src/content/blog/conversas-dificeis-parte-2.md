---
title: 'Conversas difíceis, parte 2: história, poder e quando nada muda'
description: 'O que muda na conversa difícil quando o outro lado construiu o sistema ou tem poder sobre você, como tirar o veto da mão de uma pessoa só e o que fazer quando a conversa não resolve.'
date: 2026-12-02
tags: ['Carreira', 'Staff Engineering', 'Liderança']
cover: ../../assets/blog/conversas-dificeis-parte-2.jpeg
series: engenharia-staff-hoje
draft: true
---

Na [primeira parte](/blog/conversas-dificeis/), contei o caso de um engenheiro experiente, um dos primeiros do produto, que resistia às propostas de quem chegou depois, eu incluído, e da conversa que tive com ele como gestor e colega. Ali tratei do que vale para qualquer conversa difícil: por que ela é evitada, como prepará-la, conduzi-la e escutar.

Esta parte trata do que torna a conversa mais pesada. O outro lado pode ter construído o sistema que você quer mudar. Pode haver diferença de poder, para um lado ou para o outro. E a conversa pode acontecer, bem feita, e nada mudar. Para cada caso, a pergunta é a mesma: o que fazer além de conversar?

## Quando o outro lado construiu o sistema

A minha leitura, e é leitura minha, é que a resistência de quem construiu o sistema costuma vir de duas fontes misturadas. Uma é legítima: quem construiu conhece a história de cada decisão e os riscos que os novos não enxergam. A outra é o medo de perder relevância: se o sistema passa a ser de todos, o que me torna importante aqui? A conversa precisa reconhecer a primeira sem aceitar a segunda.

No meu caso, como contei na primeira parte, pesava muito mais a primeira: as provocações dele eram, quase sempre, cuidado mal comunicado. Por isso trate a segunda fonte como hipótese a conferir, nunca como diagnóstico de entrada. Quem parte do medo do outro tende a ouvir só o medo, e perde o cuidado.

### Por que proposta de melhoria dói, dos dois lados

Markus Baer e Graham Brown estudaram, em dois experimentos de laboratório publicados em 2012 ([resumo](https://ideas.repec.org/a/eee/jobhdp/v118y2012i1p60-71.html)), o que acontece quando alguém sente uma ideia como sua. Quem se sente dono aceita bem sugestões que **acrescentam** algo à ideia e rejeita as que **tiram** algo dela. O mecanismo medido é a sensação de perda pessoal. Segundo a [nota da universidade](https://source.washu.edu/2012/06/let-it-go-a-strong-bond-to-an-idea-makes-collaboration-more-challenging/) sobre o estudo, quem tem pouco investimento na ideia mostra o padrão oposto: aceita subtração e resiste a adição.

Li só o resumo e a nota. O estudo é sobre ideias em geral, não sobre código; a ponte para engenharia é minha. Ainda assim, ela explica muita coisa. Muitas das propostas de quem chega a um sistema antigo são subtração: trocar um componente, remover uma camada, reescrever um módulo. Para quem construiu, cada uma é uma pequena perda, e a reação à perda vem antes da análise técnica.

E o viés corre para os dois lados. Quem chegou, sem investimento no que existe, tende a achar fácil tirar e difícil acrescentar ao que já está lá. A resistência de um lado e a pressa de cortar do outro são o mesmo fenômeno visto de posições diferentes.

Isso não autoriza disfarçar subtração de adição: é manipulação, e a pessoa percebe. Autoriza duas coisas. Esperar a reação sem lê-la logo como má-fé. E, quando algo vai sair, dizer o que sai, por que sai e o que do trabalho original continua valendo. A perda fica nomeada, em vez de implícita.

### Respeitar o legado sem ceder o futuro

**Respeitar o legado é condição, não concessão.** Reconheça de forma específica: "esta parte aguentou anos de crescimento sem reescrita" vale mais que "você fez um ótimo trabalho". E pergunte pela história antes de propor: por que foi feito assim, o que já se tentou, o que deu errado. Muitas vezes a resposta muda a proposta. Quando não muda, você passa a propor sabendo o que está tirando.

A lista conhecida como [dez mandamentos da programação sem ego](https://blog.codinghorror.com/the-ten-commandments-of-egoless-programming/), atribuída ao livro de Jerry Weinberg de 1971 e popularizada por Jeff Atwood, dá razão aos dois lados. Para quem construiu: você não é o seu código; lute pelo que acredita, mas aceite a derrota com elegância; trate com respeito e paciência quem sabe menos que você. Para quem chegou: não reescreva código sem consultar; sempre haverá alguém que sabe mais. E uma frase que corta dos dois lados: a única autoridade verdadeira vem do conhecimento, não da posição. O conhecimento de quem construiu dá a ele autoridade real. Mas conhecimento que fica só com uma pessoa vira posição. Como passar esse conhecimento adiante sem medo de perder espaço é tema de *Multiplicar o time*.

## Tirar o veto da mão de uma pessoa só

Conversa resolve o que é de comportamento. O que não dá para aceitar, a regra implícita de que toda ideia precisa passar pelo crivo de uma pessoa e estar de acordo com ela, raramente se resolve só com conversa. Precisa de estrutura. Três mudanças ajudam, e nenhuma depende da boa vontade de ninguém:

- **Proposta escrita antes da reunião.** Quem propõe escreve o problema, as alternativas e a posição, e todos leem antes, como discuti em [Escrever para decidir](/blog/escrever-para-decidir/). A ideia chega inteira, e a objeção tem de responder ao texto, não interromper a explicação.
- **Quem decide e até quando, combinado antes.** Separar quem *conhece* de quem *decide*. Quem conhece é consultado, e com peso. Quem decide, e o prazo, ficam definidos antes da discussão, como em [Decidir sob incerteza](/blog/decidir-sob-incerteza/). Lá falei de discordar e se comprometer; aqui vale para os dois lados, inclusive para quem perde a discussão.
- **Ordem de fala.** Quem propõe termina de explicar antes das objeções, e a voz mais experiente da sala fala por último. Sugestão minha: quando a pessoa mais antiga fala primeiro, o resto da sala costuma se alinhar a ela ou se calar.

Essas mudanças também protegem quem construiu o sistema. Com o processo claro, a objeção dele deixa de ser veto e passa a ser o que deveria ser: a opinião mais informada da sala, registrada e levada em conta.

## Quando falar custa caro

Até aqui tratei a conversa como uma escolha de coragem. Nem sempre é. Às vezes calar é racional.

Amy Edmondson, num estudo com 51 times de uma empresa industrial ([Psychological Safety and Learning Behavior in Work Teams](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Performance/Edmondson%20Psychological%20safety.pdf), 1999), define **segurança psicológica** como a crença compartilhada no time de que é seguro correr riscos interpessoais: falar de um erro, discordar, pedir ajuda, sem ser constrangido, rejeitado ou punido. Ela lembra que esses comportamentos têm custo de imagem (parecer incompetente) e às vezes custo concreto, quando a impressão negativa chega a quem decide promoções, aumentos e projetos. Em times com pouca segurança, ela descreve um padrão que se fecha sobre si mesmo: as pessoas guardam as preocupações para si, deixam de dizer o que pensam, e o time não consegue sair do lugar sem ajuda de fora.

É exatamente o terreno do comentário pelas costas. Num time assim, a conversa no corredor é o único lugar em que a preocupação parece segura. O estudo tem limites que a própria autora aponta: uma única empresa, dados de um só momento, sem como provar causa. Mas o mecanismo bate com o que se vê.

Daí tiro três coisas:

- **Se o outro lado tem poder sobre a sua carreira e o time pune quem fala, calar pode ser racional.** Não trate isso como falta de caráter, nem em você nem nos outros. O caminho, nesse caso, costuma ser outro: falar primeiro com o seu gestor, ou com quem possa proteger a conversa.
- **Falar com o gestor antes não é fofoca, se for para preparar a conversa e não para substituí-la.** A diferença está em quem vai ter a conversa no fim.
- **Ser quem fala tem custo.** Quem levanta o assunto corre o risco de virar "o problema". Esse custo é real, e é mais um motivo para o staff falar quando os outros não podem: na minha leitura, ele costuma ter mais proteção que os demais.

Falo disso também como quem já esteve do lado com menos poder. As conversas mais difíceis que enfrentei não foram sobre apego a uma ideia minha. Foram com gestores que não eram bons líderes: focados só nas demandas e no próprio crescimento, sem cuidar de potencializar o time. É uma falha séria e comum no mercado, e é justamente o ambiente em que calar começa a parecer racional.

E o trade-off na outra direção: uma conversa mal feita quase sempre pode ser consertada no dia seguinte, com um pedido de desculpas e uma segunda tentativa. Meses de silêncio, não. Por isso Scott diz que desafiar sem cuidado, o que ela chama de **agressividade odiosa** (*obnoxious aggression*), ainda é melhor que não desafiar. Não é meta, mas o silêncio também não é neutro.

### Quando o poder está do seu lado

O meu caso era o inverso: eu era o gestor. Quem tem o poder corre outro risco. O que você diz como observação pode ser ouvido como sentença, e a pessoa pode concordar na sala só porque você decide a avaliação dela. Duas práticas do meu caso valem aqui:

- **Diga em que papel você fala.** Eu disse "você precisa ouvir mais" como gestor e também como colega de código, porque o ponto valia nos dois. Quando o papel fica implícito, o outro tende a ouvir só o do chefe.
- **Prefira o combinado que vem do outro.** O pedido para que eu o interrompesse quando passasse do ponto veio dele. Um combinado proposto pela própria pessoa tem mais chance de ser dela de verdade do que um imposto por quem tem poder.

## E se nada mudar?

A conversa aconteceu, foi bem feita, houve combinado, e semanas depois o padrão continua. A paciência precisa de um limite, senão vira permissividade. A sequência que proponho:

1. **Combine o limite de forma explícita.** Na segunda conversa, diga o que vai acontecer se nada mudar e quando vocês vão olhar de novo. Ilustrativo: "Vamos ver como ficam as próximas quatro reuniões. Se continuar assim, vou levar isso ao gestor."
2. **Escale com a pessoa sabendo.** Se precisar levar o assunto adiante, diga antes, para ela não ouvir de outro: "Prefiro que você saiba por mim." Escalar escondido é o comentário pelas costas com mais hierarquia.
3. **Registre as decisões.** Um registro curto de cada decisão técnica, com contexto, alternativas e quem decidiu (o que se chama de ADR, registro de decisão de arquitetura, como mostrei em [Decidir sob incerteza](/blog/decidir-sob-incerteza/)), tira a discussão do campo da memória e da insistência.
4. **Mude o processo.** As três mudanças da seção anterior existem para que o time não dependa de uma pessoa mudar.

Às vezes nada disso resolve, e a decisão passa a ser de quem gere o time. Não é derrota da conversa. É sinal de que o problema era de estrutura, e não só de comportamento.

## Do outro lado da mesa

Qualquer um de nós, com anos no mesmo sistema, pode virar a pessoa do meu caso. Saber receber a conversa difícil é tão importante quanto saber ter. Uma ferramenta mínima, síntese minha das fontes da primeira parte:

- **Agradeça antes de responder.** Não é concordar; é reconhecer que a pessoa correu um risco para dizer.
- **Peça um exemplo concreto.** "Me conta uma vez em que isso aconteceu." Leva a conversa do rótulo de volta ao fato que o originou.
- **Reformule antes de se defender,** até ouvir "isso, exato".
- **Peça tempo, se precisar.** "Quero pensar nisso e te respondo amanhã." E responda.
- **Pergunte o que você não está vendo.** A mesma pergunta que você faria, agora apontada para você.
- **Transforme a crítica num combinado seu.** O engenheiro do meu caso fez isso: pediu que eu o interrompesse, com discrição, quando passasse do ponto. Em vez de prometer "vou falar menos", criou um sinal que os dois podiam acompanhar.

Stone e Heen escreveram um livro inteiro sobre receber críticas, *Thanks for the Feedback*. Não o li; fica como sugestão de leitura.

## Como falha

Na primeira parte ficaram os erros de forma: rótulos, absolutos, afirmação disfarçada de pergunta, falar em nome do time. Aqui, os erros de estratégia:

- **Evitar.** Sinal: o assunto aparece no café e na mensagem privada, nunca na conversa individual (o 1:1) com a pessoa; você ensaia a conversa há semanas.
- **Virar mensageiro.** Sinal: você, gestor ou staff, leva recados entre duas pessoas que não se falam. Scott chama isso de **diplomacia de vaivém** (*shuttle diplomacy*) e conta que gerou um ambiente tóxico. A regra dela: os dois conversam diretamente primeiro; se precisarem de ajuda, o gestor entra com os dois na sala.
- **Brutalidade com álibi.** Sinal: "só estou sendo sincero", em público, sobre a pessoa e não sobre o comportamento.
- **Paciência sem limite.** Sinal: o mesmo combinado foi refeito três vezes, sem data para olhar de novo.
- **Escalar escondido.** Sinal: a pessoa descobre pelo gestor que houve uma queixa.
- **Conversa no lugar de estrutura.** Sinal: o problema volta a cada pessoa nova no time, porque nada no processo mudou.

## O que muda por nível

O **sênior** tem a conversa com os pares: sobre um pull request, um desenho, um comportamento em reunião. Quando alguém vem reclamar de um colega, pergunta: "você já falou com ele?". E pede crítica sobre o próprio trabalho, porque quem pede ganha o direito de fazer.

O **staff** tem essas conversas num terreno mais difícil. A palavra dele pesa mais, então a forma pesa mais: o que entre pares é observação, vindo do staff pode soar como sentença. Muitas vezes a conversa é com alguém mais antigo no sistema, como no meu caso. E o time aprende pelo exemplo dele: se ele leva recados, o time aprende a mandar recados.

## Como decidir: o que o staff faz diferente

- **Troca conversa por estrutura quando o problema se repete.** Uma conversa resolve um comportamento; um processo de decisão claro resolve o veto.
- **Fala por quem não pode.** Usa a proteção que o cargo dá para levantar o assunto que os outros, com menos segurança, guardam para o corredor.
- **Prepara a conversa dos outros, sem tê-la no lugar deles.** Ajuda a escrever o fato, o impacto e a abertura, e devolve a conversa a quem ela pertence.
- **Combina o limite da paciência.** Diz de antemão o que acontece se nada mudar, e cumpre.
- **Se coloca como destinatário.** Pede, de forma explícita, que lhe digam de frente quando ele mesmo for o obstáculo.

Perguntas para levar ao seu time:

1. Neste time, quem decide uma mudança técnica, e alguém consegue dizer isso sem pensar?
2. Qual foi a última preocupação que ouvi no corredor e nunca ouvi numa reunião?
3. Que conversa estou adiando porque o outro lado construiu o que eu quero mudar?
4. Se nada mudar depois dela, qual é o meu próximo passo, e quando?
5. Quem no time me diria de frente que eu virei o obstáculo?

## Para aprofundar

- [Baer e Brown: Blind in one eye (resumo)](https://ideas.repec.org/a/eee/jobhdp/v118y2012i1p60-71.html)
- [Amy Edmondson: Psychological Safety and Learning Behavior in Work Teams (1999)](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Performance/Edmondson%20Psychological%20safety.pdf)
- [Jeff Atwood: The Ten Commandments of Egoless Programming](https://blog.codinghorror.com/the-ten-commandments-of-egoless-programming/)
- [Kim Scott: Radical Candor, the Surprising Secret to Being a Good Boss](https://review.firstround.com/radical-candor-the-surprising-secret-to-being-a-good-boss)
- Douglas Stone e Sheila Heen, *Thanks for the Feedback* (livro; não lido para este texto)
