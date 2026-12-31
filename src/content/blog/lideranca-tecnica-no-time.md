---
title: 'Liderança técnica dentro do time'
description: 'Quem é a referência técnica de um time, quem desenha, quem decide e quem responde pela decisão, e o que muda quando o gestor também programa.'
date: 2026-12-02
tags: ['Carreira', 'Staff Engineering', 'Liderança']
cover: ../../assets/blog/lideranca-tecnica-no-time.jpeg
series: engenharia-staff-hoje
---

Quando assumi a gestão de um time, a minha função era dupla: eu geria a área e também desenvolvia features. O time era pequeno: um staff e dois plenos. O staff é o mesmo engenheiro de [Conversas difíceis](/blog/conversas-dificeis/), um dos primeiros do produto. O gestor anterior não era técnico nem desenvolvia, e por isso o staff era, na prática, a referência técnica do time: o membro mais antigo e quem mais conhecia o negócio.

Quando comecei a atuar tecnicamente, o staff estranhou. E os dois plenos passaram a me ver como o líder técnico. Isso gerou choque e desconforto na equipe. A minha leitura, com o tempo, foi que eu não tinha tomado dele um lugar de liderança, porque esse lugar não estava ocupado. Ele era a referência de conhecimento, mas não exercia liderança: não era alguém que influenciava o time positivamente, que fazia as pessoas crescerem. Quando comecei a influenciar, não só pelo cargo mas pela postura, ele deixou de ser o centro das atenções, e isso o incomodou.

Fiquei sabendo pelo staff, num 1:1 (a conversa individual e periódica) comigo. Ele trouxe o desconforto com o comportamento dos demais: sentia que os outros membros do time ficavam dependentes da minha presença nas reuniões para tomar decisões, presos à minha opinião, como se precisassem me consultar antes de decidir.

Ciente disso, conversei com a equipe. Disse que eu era o responsável pelas decisões do time, mas que juntos eles podiam tomar decisões: entender qual era o melhor caminho para uma proposta e seguir com ela. Logo depois eu tomaria ciência e me alinharia com eles; se percebesse algo muito fora, apontaria, ajustaríamos o rumo e voltaríamos a conversar. Disse também que eu não deveria ser a primeira pessoa procurada: essa referência continuava sendo o staff. E que no time não haveria uma pessoa que tomaria as decisões finais: as decisões seriam tomadas juntos. O que eu queria dizer era simples: numa situação crítica, sem mim presente, eles podiam decidir tendo em vista o melhor para o produto. Expus os pontos, ouvi, esclareci dúvidas. Isso mudou a visão do time, e o trabalho passou a acontecer de outra forma. Depois dessa conversa não houve desconforto; houve uma adaptação de todos à nova dinâmica, que ficou clara. Os plenos deixaram de ir primeiro a mim. O staff continuou sendo a principal referência. Eles entenderam que a palavra final, muitas vezes, era minha, pelo parecer que eu dava, mas que podiam trocar ideias e chegar a um consenso com o staff.

O caso é pequeno, mas toca em perguntas que quase todo time técnico tem e quase nenhum responde em voz alta. Quem é a referência técnica aqui? Quem decide? E quem responde quando a decisão dá errado? Este artigo é sobre essas três perguntas, que parecem uma só e não são.

Um aviso sobre as marcas do texto: onde falo do que se passava na cabeça de outras pessoas sem dizer que elas me contaram, ou onde tiro uma conclusão que não vem do caso nem das fontes, escrevo "leitura minha". Onde proponho algo que não fiz no caso, escrevo "sugestão minha". Exemplos de fala que não aconteceram estão marcados como ilustrativos.

## O problema: três perguntas que parecem uma

Em muitos times existe a figura de "o técnico do time": a pessoa que desenha as soluções, a quem todos levam a dúvida e que dá a palavra final. Às vezes ela tem o título de *tech lead* (líder técnico); às vezes ocupa o lugar sem título, ou, como no meu caso, é simplesmente quem mais sabe. O modelo é cômodo: todo mundo sabe a quem perguntar.

O problema aparece quando essa figura junta três coisas diferentes:

- **Referência:** a quem se pergunta primeiro. É uma questão de conhecimento e de confiança.
- **Decisão:** quem escolhe entre as alternativas. É uma questão de processo.
- **Responder pelo resultado:** quem responde para fora quando dá errado. É uma questão de cargo. Em inglês se usa *accountability*, que o português traduz mal.

Enquanto as três ficam na mesma pessoa, ninguém percebe que são três. Quando chega alguém que tem uma delas por cargo (o gestor responde pela área) e passa a ocupar outra na prática (eu desenvolvia e opinava sobre desenho), elas se separam de forma desorganizada. Foi exatamente o que o staff descreveu: o time passou a tratar a minha presença como condição para decidir. Por isso, na conversa com a equipe, precisei separar as coisas: eu respondia pelas decisões, mas não precisava estar na sala para que elas fossem tomadas, e a referência técnica continuava sendo o staff. Leitura minha: dita sozinha, uma frase como "sou responsável pelas decisões, mas procurem o staff" pode soar contraditória (se o gestor é o responsável, por que ir a outra pessoa?). O que a torna coerente é dizer junto quem decide o quê e quando o gestor entra.

## O tech lead sumiu ou mudou de forma?

A minha percepção, pela experiência, é que o papel de tech lead que desenhava as soluções e dava o parecer final existiu e vem mudando aos poucos. Antes de afirmar isso, fui conferir nas fontes, e a resposta é mais matizada do que a frase sugere.

**O papel não sumiu.** Will Larson, em [Staff archetypes](https://staffeng.com/guides/staff-archetypes/), chama o Tech Lead de o arquétipo de staff mais comum: a pessoa que guia a abordagem e a execução de um time, ou de um pequeno grupo de times, em parceria próxima com um gestor. Pat Kua, em [The Definition of a Tech Lead](https://www.patkua.com/blog/the-definition-of-a-tech-lead/), define o tech lead como o engenheiro responsável por liderar o time e alinhar a direção técnica, incluindo resolver discordâncias técnicas e responder pela qualidade do que o time entrega. Nenhuma das fontes que li diz que o papel está desaparecendo.

**O que muda é a forma.** As mesmas fontes descrevem um tech lead bem diferente do dono das decisões:

- Larson diz que, nesse ponto da carreira, o tech lead **delega por padrão** os projetos complexos, para fazer o time crescer e porque o impacto do time cresce quando o código dele diminui. Ele continua definindo a visão técnica e entra para construir alinhamento nas questões difíceis.
- Kua escreve que o tech lead estabelece a visão técnica **com** o time e ajuda em qualquer desafio técnico "mesmo quando não é necessariamente o especialista".
- Camille Fournier, numa [entrevista à InfoQ sobre *The Manager's Path*](https://www.infoq.com/articles/book-review-managers-path) (li a entrevista, não o livro), é a mais direta: ser o tech lead "não faz de você o ditador técnico do time". Ela propõe descobrir quais decisões técnicas são suas, quais devem ir para quem tem mais conhecimento, e quais pedem que o time inteiro chegue a consenso.
- Kua, num [relato da InfoQ de 2026](https://www.infoq.com/news/2026/01/technical-leadership-path), separa liderança técnica **formal** (de quem tem o título ou o cargo) e **informal** (de quem lidera sem título). Os líderes formais, diz ele, "respondem por garantir que os times tenham liderança técnica suficiente". O cenário bom é aquele em que todos se sentem à vontade para assumir liderança técnica.

A distinção de Kua ajuda a ler o meu caso, com um acréscimo. Liderança não vem do cargo. O cargo de gestor vem com o título; a liderança, técnica ou de gestão, vem do exercício no dia a dia: influenciar o time positivamente, ser mentor, provocar e estimular o desenvolvimento das pessoas. O staff do meu caso tinha o cargo de staff e era a referência de conhecimento, mas não exercia esse papel. Ser referência não é o mesmo que liderar. Foi um ponto que levei a ele: faltava trabalhar para ser um líder no time, um mentor, alguém que faz os outros crescerem. É a mesma conversa que contei em [Conversas difíceis](/blog/conversas-dificeis/), quando combinamos que ele agiria mais como mentor, fazendo perguntas em vez de longas explicações.

A frase de Kua também resume a mudança melhor do que eu conseguiria. O líder técnico formal não é mais quem faz toda a liderança técnica; é quem responde por ela existir no time. Leitura minha, que as fontes sustentam em parte: o papel passou de "quem decide" para "quem garante que a decisão aconteça bem". Em parte, porque Fournier já dizia isso na época do livro, de 2017, e nenhuma das fontes mediu quantos times funcionam de um jeito ou de outro. O que posso dizer é que a figura do dono das decisões é criticada há anos por quem escreve sobre o tema, e que o tech lead continua existindo, com outro trabalho.

E há um limite: **alguém ainda precisa decidir quando o time trava.** O próprio Kua lembra o caso de dois engenheiros debatendo sem fim qual abordagem seguir, em que fazia falta alguém intervir. Addy Osmani, num [trecho de *Leading Effective Engineering Teams*](https://newsletter.pragmaticengineer.com/p/leading-effective-engineering-teams), descreve o papel de TLM (*tech lead manager*, gestor que também é líder técnico) como alguém que decide em questões técnicas. É um papel raro: Gergely Orosz, na introdução do trecho, o descreve como típico do Google e de poucas empresas parecidas. Decisão coletiva não elimina a necessidade de desempate. Só muda quando ele entra.

## O padrão: separar quem desenha, quem decide e quem responde

O modelo que combinei com o time, e que gosto de usar, tem cinco peças:

1. **Quem recebe a demanda desenha a solução técnica.**
2. **A proposta vai ao time** para discussão e debate.
3. **O time aprova por consenso.**
4. **O time não precisa da presença do gestor para decidir.** Decide, segue, e o gestor toma ciência logo depois e se alinha com o time. Se ele perceber algo muito fora, aponta, o time ajusta o rumo e todos voltam a conversar.
5. **Sem consenso entre os devs, o gestor dá o parecer final**, porque uma decisão precisa ser tomada.

Nunca foi preciso usar a quinta peça: o time sempre chegou a consenso.

Organizando o que cada um faz:

| Papel | Quem, no modelo | O que faz |
|---|---|---|
| Desenhar | Quem recebeu a demanda | Analisa, propõe, apresenta |
| Decidir | O time, por consenso, com ou sem o gestor na sala | Aprova, pede mudança ou rejeita |
| Alinhar e corrigir o rumo | O gestor, depois da decisão | Toma ciência, aponta o que estiver muito fora, reabre a conversa |
| Desempatar | O gestor | Decide só quando não há consenso |
| Responder pelo resultado | O gestor | Responde para fora pelo que a área entrega |
| Ser referência (acréscimo meu ao modelo) | Quem sabe mais do assunto, muitas vezes o staff | É consultado, e com peso, antes e durante o debate |

Repare em três coisas. Primeiro, **responder pela decisão não é o mesmo que tomá-la.** No modelo, o gestor responde pela decisão, delega a tomada ao time e mantém o direito de corrigir o rumo depois. Isso não exige que ele escolha cada coisa, nem que esteja na sala, nem que seja procurado primeiro. Na linguagem de Kua, ele responde por garantir que haja liderança técnica suficiente: pelo processo que produz boas decisões, por desempatar quando o processo trava e por olhar o resultado depois.

Segundo, o gestor entra de dois jeitos diferentes, e vale não confundir. O **desempate** acontece antes de seguir, quando o time não chega a acordo. O **alinhamento depois** acontece quando o time já decidiu, sem ele, e ele confere se algo ficou muito fora. O primeiro resolve impasse; o segundo dá ao time a liberdade de decidir sem esperar o gestor e mantém uma rede de segurança.

E aqui há um trade-off honesto, leitura minha: **corrigir depois funciona se a decisão é reversível.** Se o time escolheu um formato de log ou a organização de um módulo, apontar e ajustar na semana seguinte custa pouco. Se escolheu um contrato de API que outro time já começou a usar, ou uma migração de dados já executada, a correção depois pode custar caro ou nem ser possível. Sugestão minha: combinar antes o que exige alinhamento prévio com o gestor (o que é difícil de reverter ou afeta outros times) e deixar todo o resto no modo "decidam e me contem".

Terceiro, há uma tensão aparente no que eu disse ao time. Disse que não haveria uma pessoa que tomaria as decisões finais e que as decisões seriam tomadas juntos; e também que eu era o responsável pelas decisões. O modelo, além disso, previa que, sem consenso, eu daria o parecer final. As coisas cabem juntas porque falam de coisas diferentes: a decisão **por padrão** é do time; o alinhamento depois e o desempate são do gestor. Leitura minha: o que o time precisava ouvir era a primeira parte, porque o problema que o staff descreveu era o oposto, todos esperavam a minha presença antes de decidir. Sugestão minha para quem adotar um modelo parecido: declare o desempate de antemão, junto com o resto, para que ele não apareça como surpresa no dia em que for necessário.

Voltando às três decisões de Fournier (as do tech lead, as de quem tem mais conhecimento, as do time), o meu modelo coloca quase tudo na terceira. Isso funciona para o tipo de decisão que um time pequeno toma toda semana. Na seção sobre consenso, discuto quando não funciona.

Sugestão minha: se for dizer ao time algo como "sou responsável, mas não sou a referência", diga junto quem decide o quê. Algo como (ilustrativo):

> Eu respondo pelo que a área entrega, inclusive tecnicamente. Isso não quer dizer que eu decido o desenho, nem que vocês precisam de mim na sala. Quem pega a demanda desenha, o time decide junto, e eu me alinho com vocês depois. Se eu vir algo muito fora, aponto e conversamos. Sem acordo, eu desempato. Antes de mexer em algo difícil de desfazer, me chamem antes. Para discutir uma ideia, procurem quem conhece aquela parte do sistema; muitas vezes não sou eu.

### O que eu faria diferente

Nada. Agi assim que soube do problema e resolvemos rápido. Mas reconheço que é um modelo novo e gera confusão, e o importante é esclarecer.

Sugestão minha, olhando de fora para o caso: o esclarecimento pode vir antes do problema. Quem é gestor e passa a atuar tecnicamente num time que já tem uma referência pode declarar, logo no começo, o que muda e o que não muda: quem continua sendo a referência, quem decide, quando o gestor desempata e em que papel ele fala quando apresenta uma proposta. É mais fácil combinar antes do que corrigir depois de os plenos já terem mudado de hábito.

## O que não se diz

Três coisas costumam pesar nesse tipo de transição e quase nunca são ditas em voz alta.

**As pessoas procuram quem influencia a avaliação delas, não necessariamente quem sabe mais.** Leitura minha. Quando o gestor passa a opinar sobre desenho, a opinião dele vale duas vezes: pelo conteúdo e pelo que ela pode significar na próxima avaliação de desempenho. Para consultar o gestor primeiro, ninguém precisa achar que ele sabe mais que o staff; basta perceber que concordar com ele é mais seguro. Não vejo nisso cálculo cínico. É uma reação razoável a quem tem poder sobre a sua carreira. Tanya Reilly, num [trecho de *The Staff Engineer's Path*](https://newsletter.pragmaticengineer.com/p/the-staff-engineers-path), descreve um efeito vizinho para o staff: as ideias dele são levadas mais a sério e passam por menos escrutínio, a ponto de uma amiga dela aconselhar "não pense em voz alta" quando ela virou staff. A extensão é leitura minha: se isso vale para o staff, imagino que valha com mais força para o gestor que opina sobre código, porque à autoridade técnica se soma a de quem avalia.

**Para quem era a referência, perder esse lugar é perda de status, mesmo que ninguém diga.** Ver os colegas passarem a ir a outra pessoa não é só uma mudança de fluxo de trabalho; mexe com o lugar de alguém no time. No meu caso, o staff levou ao 1:1 o efeito nos outros devs, que era um problema real. A minha leitura é que também pesava ele ter deixado de ser o centro das atenções, embora ele não tenha dito isso. As duas coisas podem ser verdade ao mesmo tempo, e vale tratar as duas: resolver o problema real que a pessoa trouxe e reconhecer, de forma específica, o que ela construiu e sabe, como discuti em [Conversas difíceis, parte 2](/blog/conversas-dificeis-parte-2/). Sem confundir reconhecimento com devolver o centro: a saída para quem perdeu o holofote é exercer liderança, não recuperar a posição de quem tudo passa.

**Questionar o gestor tem custo, e o time sabe disso.** Continuei desenvolvendo como antes. Mas senti que o time tinha receio de me questionar como gestor. Por isso reforcei, de forma explícita, que podiam me questionar e me confrontar, no bom sentido, quando eu apresentasse uma proposta, olhando para mim como dev. É a mesma prática que descrevi em [Quando o poder está do seu lado](/blog/conversas-dificeis-parte-2/#quando-o-poder-está-do-seu-lado): dizer em que papel você fala.

E há uma leitura desconfortável que vale encarar: **"nunca foi preciso desempatar" tem duas interpretações.** Uma é que o modelo funcionou: o time debatia de verdade e chegava a um acordo. A outra é que o peso do gestor na sala produzia consenso, porque discordar de uma proposta dele custava mais do que concordar. No meu caso, o que sei é que tive a impressão de que o time tinha receio de me questionar como gestor, e por isso pedi que me confrontassem como dev. Não tenho como provar que isso bastou. E um detalhe do próprio caso pede atenção: o time entendia que a palavra final, muitas vezes, era minha, pelo parecer que eu dava. Leitura minha: isso é a quarta peça, o alinhamento depois, e não desempate; mas é também o peso do gestor presente em cada decisão, mesmo quando ele não está na sala. Quem adota um modelo parecido não deve tomar a falta de desempates como prova de que tudo vai bem. Sugestão minha: confira se as propostas do gestor também são mudadas pelo debate, e não só as dos outros.

## Consenso: quando funciona e quando falha

No meu time, sempre se chegou a consenso. Mas o consenso tem custos conhecidos, e vale saber em que contexto o modelo se sustenta.

### O que consenso quer dizer

Uma fonte que ajuda é a [RFC 7282](https://www.rfc-editor.org/rfc/rfc7282.html), de Pete Resnick, que descreve como a IETF (o órgão que define os padrões técnicos da internet) entende consenso. Quatro ideias dela servem para qualquer time de engenharia:

- **"Falta de discordância é mais importante que concordância."** Consenso não é todo mundo achar a proposta ótima; é não restar objeção séria sem resposta.
- **Objeção tratada não é o mesmo que objeção atendida.** Uma objeção pode ser vencida, desde que tenha sido considerada de verdade. O que não pode é ser ignorada. E ceder diante de uma objeção técnica real em aberto, só para encerrar o assunto, "não é chegar a consenso".
- **Contar votos pode calar a minoria.** A RFC avisa que uma enquete pode desencorajar quem está em minoria de expor as preocupações. O que importa é se existe uma questão em aberto, não quantas pessoas estão de cada lado.
- **Existe um árbitro.** Quem declara que há consenso aproximado (*rough consensus*) é o coordenador do grupo de trabalho (o *chair*), usando o próprio julgamento, e ele pode declarar consenso mesmo com uma objeção que foi considerada e vencida.

A última ideia mostra que nem o modelo de consenso mais conhecido da engenharia dispensa alguém que diga "chegamos". É o papel da quinta peça do meu modelo: o gestor como quem desempata quando o time não chega sozinho.

Isso dá um critério para o modelo: o time chegou a consenso se ninguém saiu da reunião com uma objeção técnica que não foi respondida. Não se todos sorriram.

### Quando o consenso tende a funcionar

Leitura minha, a partir do caso e do que as fontes descrevem: o modelo funciona melhor quando

- **O time é pequeno.** Três ou quatro pessoas conseguem debater uma proposta numa reunião. Com dez, o debate vira assembleia.
- **A maior parte das decisões é reversível.** Para decisões que dá para desfazer sem grande custo, as "portas de duas vias" de [Decidir sob incerteza](/blog/decidir-sob-incerteza/), errar custa pouco, e o debate não precisa ser longo.
- **Há confiança para discordar.** Se discordar do gestor ou do mais antigo é arriscado, o consenso vira concordância silenciosa.
- **A proposta chega pronta para ser debatida.** Quem desenhou escreveu o problema, as alternativas e a posição, como em [Escrever para decidir](/blog/escrever-para-decidir/).

### Quando tende a falhar

Também leitura minha:

- **Lentidão.** Esperar todos concordarem atrasa decisões que precisavam sair.
- **Solução do menor denominador comum.** Para ninguém objetar, a proposta perde o que tinha de melhor e vira a versão que incomoda menos, não a que resolve mais.
- **Discordância escondida.** Quando há diferença de poder na sala, quem discorda se cala, e o consenso é só aparente. O problema volta depois, na execução, em forma de resistência.
- **Veto disfarçado.** Se o consenso exige concordância de todos, qualquer um pode travar a decisão. É o problema que discuti em [Tirar o veto da mão de uma pessoa só](/blog/conversas-dificeis-parte-2/#tirar-o-veto-da-mão-de-uma-pessoa-só), só que distribuído.
- **Peso desproporcional para o pequeno.** Se tudo passa pela mesma reunião, uma mudança pontual custa tanto quanto uma decisão de arquitetura, e o time ou se arrasta ou começa a pular o processo.

No meu time, a resposta ao último ponto não foi tirar nada da revisão. Toda solução passava pelo time, inclusive as fáceis de desfazer. Mudava o canal, conforme o tamanho:

- **Solução com desenho a discutir:** um documento descrevendo a solução técnica, apresentado e discutido com o time.
- **Item pontual, que cabe num único PR (*pull request*, o pedido de revisão de uma mudança de código):** sem reunião, mas com revisão do PR, e com a descrição trazendo o contexto, o problema e a solução proposta, não só o código.

A revisão é sempre do time; o que escala com o tamanho da decisão é o formato.

### Alternativas, quando o consenso não cabe

- **Consentimento.** Em vez de perguntar "todos concordam?", pergunta-se "alguém tem uma objeção?". A [Sociocracia 3.0](https://patterns.sociocracy30.org/consent-decision-making.html), um conjunto de práticas de decisão em grupo, descreve o padrão: o grupo convida objeções e as usa para melhorar a proposta, que é aceita quando está "boa o bastante por agora e segura o bastante para tentar até a próxima revisão". Uma objeção válida bloqueia; uma preocupação não. O que evita o veto disfarçado é o critério: objeção é um argumento que mostra um risco ou consequência a evitar, ou uma melhoria que vale a pena, e o processo tem um passo só para o grupo testar se o argumento se qualifica como objeção. O que não passa no teste fica registrado como preocupação.
- **Discordar e se comprometer.** Quem discorda diz, é ouvido, e depois se compromete com a decisão de verdade, sem sabotagem silenciosa. Discuti as condições em [Decidir sob incerteza](/blog/decidir-sob-incerteza/): a discordância foi ouvida, há um decisor e há prazo.
- **Prazo e decisor de desempate combinados antes.** É a quinta peça do meu modelo, com um prazo explícito: "se não houver consenso até sexta, eu decido" (ilustrativo).

Sugestão minha: o modelo não precisa ser o mesmo para todas as decisões. Consenso para o desenho do dia a dia; consentimento quando o time cresce ou o debate começa a se arrastar; decisor nomeado, com prazo, para o que é caro de desfazer.

### Quando a proposta em disputa é do gestor

Há um caso que o modelo de desempate pelo gestor não resolve sozinho: a proposta sem consenso é do próprio gestor. Se ele desempata, decide a própria causa, e o time sabe disso. No meu time, éramos quatro e chegávamos a consenso entre nós, inclusive quando a proposta era minha. Tínhamos um recurso para o impasse, chamar um staff de outra equipe para avaliar, mas nunca foi necessário. Sugestão minha para quem adotar o modelo: tenha esse recurso combinado antes de precisar dele, uma pessoa de fora do time com conhecimento técnico para avaliar quando a proposta em disputa é de quem desempataria.

## Gestor que programa: ganho e custo

Se eu fosse um gestor sem atuação técnica, como o anterior, a referência teria continuado onde estava. Vale olhar os dois lados.

**O ganho.** Charity Majors, em [The Engineer/Manager Pendulum](https://charity.wtf/2017/05/11/the-engineer-manager-pendulum/), escreve que os melhores gestores de linha de frente (os que gerem diretamente quem programa, e não outros gestores) estão, no máximo, a dois ou três anos do trabalho prático. Num relato da InfoQ sobre uma [palestra dela em 2022](https://www.infoq.com/news/2022/11/engineer-manager-pendulum) (li o relato, não vi a palestra), ela defende que o gestor mantenha credibilidade técnica e que escrever algum código é um caminho para isso. Leitura minha sobre o que isso rende na prática: gestor que programa entende o custo real do que pede, percebe cedo quando o processo atrapalha e conversa sobre desenho com propriedade.

**O custo.** As fontes apontam os riscos:

- **Fazer os dois ao mesmo tempo é instável.** No texto de 2017, Majors chama a combinação de gestor e líder técnico de "glória temporária" e "instável", porque a habilidade e o contexto de engenharia decaem. "Só dá para melhorar de verdade em uma das duas coisas por vez." Gestão é muito interrompida, e boa engenharia exige bloquear interrupções. A tese central do texto é o pêndulo: alternar entre engenharia e gestão ao longo da carreira, citando Sarah Mei, fazendo bem as duas coisas "em série, não ao mesmo tempo". É o contraponto mais forte a um modelo como o meu, em que as duas coisas acontecem juntas.
- **A posição de 2022 é mais branda.** Segundo o relato da InfoQ, Majors passou a dizer que o gestor deve ignorar o conselho de nunca programar, mas não deve escrever código no caminho crítico (a sequência de trabalho que define a data de entrega) e deve contribuir em papéis pequenos e de apoio, como ser reserva no plantão de suporte.
- **A gestão pode ficar para trás.** Fournier, na entrevista, separa os papéis. Para o tech lead, ela quer código parte do tempo, talvez 30%. Para o gestor, diz que ele provavelmente vai deixar de escrever código de produção em algum momento da carreira e que "presta um desserviço ao time se deixa de lado as tarefas de gestão para escrever código". O caminho que ela sugere para o gestor ficar técnico é outro: ler código e revisar, ajudar a depurar sistemas que conhece bem, pedir aos engenheiros que expliquem a fundo os sistemas que estão construindo.
- **O sinal ambíguo.** Leitura minha, a partir do caso: quando o gestor desenha soluções, o time não sabe se está diante de uma proposta de colega ou de uma orientação do chefe, e tende a ler a segunda.

Eu continuei desenvolvendo como antes, e no nosso contexto funcionou: o time era pequeno, o modelo de decisão estava combinado e o pedido para ser questionado como dev estava dito. E havia um cuidado que, olhando agora, é o mesmo critério de Majors. Cada um de nós pegava frentes e demandas distintas e as conduzia até o fim. Eu não pegava nada que pudesse ficar no caminho dos outros devs, nem nada com prazo crítico, justamente porque sabia que outras responsabilidades concorriam em paralelo com essas entregas. As minhas atividades nunca foram obstáculo para as deles.

Para o gestor que programa, esse critério vira uma pergunta que vale fazer a si mesmo com frequência: se eu sumir duas semanas por causa da agenda de gestão, alguma entrega para?

## Autonomia não é fazer o que se quer

No mesmo time, um dos plenos me disse que sentia não ter autonomia. Autonomia era uma das competências da matriz que usávamos na avaliação de desempenho (a lista de comportamentos esperados em cada nível, contra a qual cada pessoa é avaliada), e a descrição do cargo dizia que o engenheiro tinha autonomia. A expectativa dele, como entendi, era poder escolher o que fazer e como fazer.

Fiz uma reunião com o time e expliquei a minha visão: autonomia não é fazer o que se quer. Ela está ligada a ser intencional. É autonomia para analisar um problema, estruturar uma ideia, propor uma solução e trazer a proposta à mesa, sem esperar ser mandado. Disse a eles: se vocês têm ciência de um problema, têm autonomia para estruturar uma solução e trazer a proposta. E as decisões eram tratadas em time, não individualmente.

Essa conversa é a outra metade do modelo de decisão. Se quem recebe a demanda desenha a solução, a autonomia está no desenho e na iniciativa, não na decisão solitária. Vale separar duas coisas que costumam vir juntas na palavra "autonomia" (separação minha):

- **Autonomia de iniciativa:** ver o problema, decidir que ele merece atenção, estruturar e propor, sem esperar alguém pedir.
- **Escopo de decisão:** o que você decide sozinho, sem passar pelo time. No nosso modelo, esse escopo era pequeno por desenho, porque as decisões eram coletivas.

Não sei dizer se a sensação do pleno vinha do modelo; ele não me disse isso. Mas um modelo em que tudo é decidido em time pode alimentar essa sensação em quem olha só para o segundo eixo. Leitura minha. A resposta, no meu time, estava no primeiro eixo: a pessoa é dona do desenho, do começo à apresentação, e a revisão do time melhora a proposta sem tirar dela a autoria. E a autonomia de iniciativa é a mesma intencionalidade de [Alinhamento de expectativas](/blog/alinhamento-de-expectativas/): agir a partir do que você decidiu buscar, em vez de esperar que alguém diga o que fazer.

Sugestão minha: quando "autonomia" estiver escrita na matriz de avaliação, vale combinar com cada pessoa o que ela significa na prática, com exemplos, para que a palavra não fique valendo uma coisa para o avaliador e outra para o avaliado.

## Como falha

- **Referência sem nome.** Sinal: todos sabem a quem perguntar, mas ninguém sabe dizer quem decide. Funciona até a pessoa sair, mudar de papel ou chegar alguém novo.
- **Gestor como aprovador implícito.** Sinal: o time pede a opinião do gestor antes de debater, e as propostas dele nunca são mudadas pelo debate.
- **Responder confundido com decidir.** Sinal: o gestor diz "sou responsável" e o time ouve "eu decido".
- **Consenso como veto.** Sinal: decisões param porque uma pessoa não concorda, sem prazo nem desempate combinado.
- **Consenso de fachada.** Sinal: a reunião aprova e a execução resiste; a discordância aparece no corredor, não na sala.
- **Gestor juiz da própria causa.** Sinal: a proposta sem consenso é do gestor, e é ele quem desempata.
- **Time que espera o gestor.** Sinal: a reunião de decisão é remarcada porque o gestor não pode ir.
- **Correção tarde demais.** Sinal: o gestor só toma ciência de uma decisão difícil de reverter depois que ela já foi executada.
- **Gestor no caminho crítico.** Sinal: a entrega atrasa quando a agenda de gestão aperta.
- **Autonomia sem forma.** Sinal: "autonomia" está na matriz de avaliação, mas ninguém combinou o que ela quer dizer.

## O que muda por nível

O **sênior** desenha a solução da demanda que recebeu, leva ao time e defende com argumentos, sem esperar o aval de ninguém antes. E questiona a proposta do gestor como questionaria a de um par.

O **sênior+** percebe quando a referência e a decisão estão misturadas e ajuda a separar: pergunta, em voz alta, quem decide e até quando. Começa a ser procurado como referência e precisa escolher quando opinar e quando deixar o outro chegar sozinho.

O **staff** muitas vezes é a referência do time. Mas ser referência não é liderar: conhecimento faz as pessoas perguntarem a você; liderança faz o time crescer com você. O trabalho dele é transformar essa referência em capacidade do time: delegar por padrão, como Larson descreve, conduzir a decisão em vez de tomá-la, e garantir, como diz Kua, que haja liderança técnica suficiente, não que toda ela passe por ele.

## Como decidir: o que o staff faz diferente

- **Separa as três perguntas.** Sabe responder, para cada tipo de decisão, quem desenha, quem decide e quem responde, e ajuda o gestor a dizer isso ao time.
- **Trata a referência como algo a distribuir.** Sugestão minha: medir o próprio sucesso pelas decisões boas que acontecem sem ele, e não pelas que passam por ele. Reilly lembra que o staff resolve mais rápido, mas que os mais novos precisam de espaço para aprender.
- **Leva o desconforto ao 1:1.** No meu caso, foi o staff quem trouxe o problema; agi assim que soube, e resolvemos rápido. A alternativa, o comentário no corredor, deixaria o problema crescer sem que eu soubesse.
- **Cuida do peso da própria palavra.** Quando a proposta é de outra pessoa, a voz mais experiente ou com mais poder fala por último, como sugeri em [Conversas difíceis, parte 2](/blog/conversas-dificeis-parte-2/); isso vale para o staff e vale para o gestor. E não "pensa em voz alta" sobre o desenho alheio.
- **Combina o desempate antes de precisar dele.** Consenso, consentimento ou decisor nomeado: ajuda a escolher o modelo, o prazo e quem desempata quando a proposta é do gestor, antes do debate, não no meio da briga.
- **Ajuda o gestor que programa.** Sugestão minha: diz a ele, de frente, quando a opinião dele está pesando demais na sala.

### Se você é o gestor que programa

Sugestões minhas, a partir do caso (a última é o que eu fazia):

- **Fale por último** quando a proposta em debate não é sua. A sua opinião, dita primeiro, vira a referência contra a qual as outras se medem.
- **Escreva a sua proposta como par.** Mesmo formato, mesmo fluxo e mesma revisão que a de qualquer dev do time. Se as propostas dos outros vão por escrito ao time, a sua também vai.
- **Diga em que papel você fala.** "Isto é opinião de dev, pode derrubar" e "isto é uma restrição da área, não está em discussão" são falas diferentes, e o time precisa saber qual está ouvindo.
- **Tenha a quem recorrer quando a proposta é sua.** No meu caso, o recurso era chamar um staff de outra equipe; nunca foi preciso, mas estava combinado.
- **Fique fora do caminho crítico.** Pegue frentes próprias, que você conduz até o fim, sem nada que bloqueie os outros nem prazo crítico. Se a sua agenda de gestão apertar, nenhuma entrega deve parar.

Perguntas para levar ao seu time:

1. Se alguém de fora perguntasse quem decide uma mudança técnica aqui, todos dariam a mesma resposta?
2. A quem os mais novos perguntam primeiro, e é porque essa pessoa sabe mais ou porque ela avalia?
3. Quando foi a última vez que uma proposta do gestor, ou do staff, foi mudada pelo debate?
4. Se não houver acordo, quem desempata, em quanto tempo, e quem desempata quando a proposta é de quem desempataria?
5. O que "autonomia" quer dizer no nosso time, com um exemplo concreto?

## Para aprofundar

- [Will Larson: Staff archetypes](https://staffeng.com/guides/staff-archetypes/)
- [Pat Kua: The Definition of a Tech Lead](https://www.patkua.com/blog/the-definition-of-a-tech-lead/)
- [InfoQ: Pat Kua sobre o caminho da liderança técnica (2026)](https://www.infoq.com/news/2026/01/technical-leadership-path)
- [InfoQ: entrevista com Camille Fournier sobre The Manager's Path](https://www.infoq.com/articles/book-review-managers-path)
- [Addy Osmani: Leading Effective Engineering Teams (trecho na Pragmatic Engineer)](https://newsletter.pragmaticengineer.com/p/leading-effective-engineering-teams)
- [Tanya Reilly: The Staff Engineer's Path (trecho na Pragmatic Engineer)](https://newsletter.pragmaticengineer.com/p/the-staff-engineers-path)
- [Charity Majors: The Engineer/Manager Pendulum](https://charity.wtf/2017/05/11/the-engineer-manager-pendulum/)
- [InfoQ: relato da palestra de Charity Majors na QCon SF 2022](https://www.infoq.com/news/2022/11/engineer-manager-pendulum)
- [Pete Resnick: RFC 7282, On Consensus and Humming in the IETF](https://www.rfc-editor.org/rfc/rfc7282.html)
- [Sociocracia 3.0: Consent Decision-Making](https://patterns.sociocracy30.org/consent-decision-making.html)
- Camille Fournier, *The Manager's Path* (livro; não lido para este texto)
- Neste acervo: série [Liderança e Gestão de Engenharia na Era da IA](/series/lideranca-e-gestao-na-era-da-ia/) — a visão sem romantização da cadeira consolidada do Gerente de Engenharia técnico em 2027.
