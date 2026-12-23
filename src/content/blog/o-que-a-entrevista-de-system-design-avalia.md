---
title: 'O que a entrevista de System Design avalia'
description: 'O que as big techs publicam (pouco) sobre a rodada de System Design, como a avaliação costuma ser registrada, o que muda de pleno para sênior e staff, e por que a falha mais comum é não chegar à essência do problema.'
date: 2026-12-11
tags: ['System Design', 'Entrevistas', 'Carreira']
series: system-design-metodo
---

Conduzo muitas entrevistas técnicas, em que a pessoa recebe um problema para resolver, inclusive para vagas de sênior e staff. O que mais vejo é gente experiente achando que a avaliação é o código. A atenção vai toda para o código. O que fica faltando vem antes dele.

Eu quero ver a pessoa entender o problema. Em que ecossistema ele vive, o que o influencia e o que ele influencia, como é o fluxo em detalhe, qual é a essência dele. Só então quero ver a solução mais simples que resolve, sem complexidade que o problema não pede, e a conferência de que ele foi de fato resolvido. E quero ver a pessoa pensar em como aquilo vai operar em produção. Muitos desenham como se o sistema fosse rodar na própria máquina; quem pensa em produção costuma imaginar uma instância só, quando hoje se trabalha com sistemas distribuídos, com várias instâncias ao mesmo tempo. Muitos não se perguntam como vão saber se aquilo está funcionando e se a operação está saudável. A maior parte das falhas que vejo é essa: não focar no problema real e nos detalhes que fazem diferença dentro do ecossistema dele.

Essas entrevistas não são a rodada de System Design de uma big tech. Na entrevista de código, a armadilha é o código. Na rodada de design das big techs, pela minha leitura, o risco equivalente é desenhar caixas sem nenhuma decisão. A raiz é a mesma, e é dela que este artigo trata: o que está sendo avaliado, e por que chegar à essência do problema explica quase todo o resto.

Uma convenção para o texto inteiro: o que tem link vem da fonte citada; o que não tem é leitura minha.

## O que as empresas publicam

Nenhuma das grandes empresas que pesquisei publica a rubrica da rodada de design, a tabela de critérios que o entrevistador usa para dar a nota. O que existe são páginas de preparação para candidatos.

A página da Amazon para [SDE III](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-iii), o engenheiro sênior na nomenclatura deles, avisa: "Expect at least one question on software systems design". Pede que o candidato faça perguntas para completar e validar o desenho e lista seis objetivos: praticidade, precisão, eficiência, confiabilidade, otimização e escalabilidade. São qualidades de um bom sistema, não comportamentos de um bom candidato. Na descrição do cargo, fala de "a system-wide, architectural view". E explica que cada entrevistador do loop (o dia de entrevistas em sequência) recebe áreas para avaliar, técnicas e não técnicas, estas baseadas nos princípios de liderança da empresa, sem dizer quais cabem à rodada de design.

A Meta é a mais generosa. O [post de preparação](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/), de 2016 e atualizado em outubro de 2022, descreve rodadas de systems design e de product design, de 45 minutos, que "almost never involve coding". O objetivo é avaliar a capacidade de resolver "a non-trivial engineering design problem". As dicas: explorar os trade-offs (o que se ganha e o que se perde em cada opção), porque "a good solution compares and contrasts different approaches"; conduzir a discussão até os problemas principais, porque antecipar problemas típicos "is part of that signal"; e fazer da rodada uma conversa.

A Microsoft tem uma página de [dicas para entrevista técnica](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html) que diz avaliar resolução de problemas, design, código e teste, e lista temas que podem cair, como replicação, particionamento e o teorema CAP (a escolha entre consistência e disponibilidade quando a rede falha). No Google, não encontrei nas páginas de carreira que consegui abrir nenhuma descrição da rodada. O Nubank [descreve](https://building.nu.com/what-is-the-interview-process-like-for-software-engineers-at-nubank/), para sênior, uma etapa de arquitetura "focused on complex, scalable, and resilient systems".

A Meta pede um problema "non-trivial", trade-offs e conversa. Quem chega com um desenho decorado tem dificuldade quando o entrevistador muda uma premissa, porque o desenho não nasceu do problema; nasceu de outro enunciado parecido.

## Como a avaliação costuma ser registrada

A fonte oficial mais próxima trata de entrevista em geral. O [guia de entrevista estruturada do re:Work](https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices), site em que o Google publica práticas de gestão, descreve o modelo que a empresa defende: as mesmas perguntas para candidatos ao mesmo cargo, nota numa escala idêntica, rubricas padronizadas que dizem o que é uma resposta excelente e o que é uma fraca, anotações detalhadas do que o candidato disse, e calibração (o treino para que entrevistadores diferentes deem a mesma nota à mesma resposta).
Se o entrevistador anota o que você disse e compara com uma rubrica, **a nota se apoia em evidência registrada**. Um raciocínio que ficou na sua cabeça não vira evidência. Uma troca que você considerou e não mencionou não existe para quem lê o registro sem ter estado na sala. Dizer o porquê em voz alta é o que dá ao entrevistador material para defender a nota.

O que entra nesses registros? A Hello Interview, empresa de preparação cujo cofundador Evan King [conta](https://www.hellointerview.com/blog/the-system-design-interview-what-is-expected-at-each-level) ter passado cinco anos na Meta como staff engineer, diz no [material introdutório](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction) que as rubricas variam por empresa, mas giram em torno de quatro temas: navegação do problema (quebrar um problema mal especificado em partes e priorizar), desenho da solução, excelência técnica, e comunicação e colaboração. O primeiro "is often the most important part of the interview", e em sênior a rodada tem "disproportionate weight". É fonte comercial, que vende preparação, mas combina com o que a Meta publica. E repare que navegação do problema é o nome de rubrica para aquilo que abriu este artigo: chegar à essência antes de desenhar.

## Três eixos: amplitude, profundidade e iniciativa

A forma mais útil que encontrei de pensar no nível esperado está no mesmo [texto de Evan King](https://www.hellointerview.com/blog/the-system-design-interview-what-is-expected-at-each-level). Amplitude é conhecer o leque de componentes e conceitos. Profundidade é descer num ponto com detalhe de quem já fez. Iniciativa é quem conduz: você leva a conversa para onde o sistema dói, ou espera ser levado? King observa que a amplitude exigida tem correlação negativa com o nível e diz que é intencional: o entrevistador poupa tempo para testar profundidade. Do sênior em diante, conhecer as peças é o ponto de partida.

| | Pleno | Sênior | Staff |
|---|---|---|---|
| **Amplitude** | Visão ampla é essencial; o entrevistador não presume que você conhece cada peça. | O entrevistador assume muito mais conhecimento de base e só testa fundamentos se a explicação revelar lacuna. | A amplitude exigida continua caindo; o foco vai para aplicar os fundamentos e antecipar problemas em escala. |
| **Profundidade** | Conceitos sólidos, sem exigir vivência extensa. | Descer em cerca de dois pontos, com detalhe de experiência prática. | Profundidade em vários pontos. |
| **Iniciativa** | Conduz o começo (requisitos, API, desenho geral); depois o entrevistador assume mais. | Reconhece cedo o que torna o sistema difícil e aponta os limites do próprio desenho. | Conduz quase a entrevista inteira e costuma ser tratado como um par na conversa. |

O sinal de sênior mais fácil de treinar é apontar as fraquezas do próprio desenho antes que alguém aponte. No staff, King escreve que o candidato deve "lead almost the entire interview".

Conduzir é o sinal mais visível do staff, mas a substância está no que a pessoa enxerga ao conduzir. E aqui voltam as falhas do começo. Na minha leitura, desenhar para uma máquina só é comportamento de pleno, e vê-lo numa entrevista de sênior ou staff é sinal abaixo do nível esperado. Pensar em produção com uma instância só ainda é um sênior incompleto: falta perguntar o que acontece quando três cópias do serviço processam a mesma mensagem, ou quando uma cai no meio de uma escrita. O staff parte de várias instâncias, de falha parcial e de observabilidade (a capacidade de saber, por métricas, logs e alertas, se o sistema está saudável) como premissas. Pergunta quem mais depende do sistema, põe custo na mesa e pensa no que vai ficar caro de mudar em dois anos. A Hello Interview, num [texto de 2025](https://hellointerview.substack.com/p/what-your-system-design-interviewer), lista esse tipo de preocupação entre os sinais dos candidatos fortes: citar monitoramento e observabilidade sem ser perguntado, prever modos de falha além dos óbvios, e ser alguém que teria sido útil no time antes do último plantão.

## Uma cena: o mesmo momento, duas respostas

A cena é inventada; os candidatos não existem. O enunciado pede um serviço de recibos para um aplicativo de corridas: ao fim de cada viagem, o passageiro recebe o recibo por e-mail e pode consultá-lo no histórico. O entrevistador informou 20 milhões de corridas por dia. As duas candidaturas já desenharam o básico (o serviço de corridas avisa que a viagem terminou, um serviço gera o recibo, um banco guarda, um provedor de e-mail envia) e o entrevistador fica em silêncio.

A candidata A preenche o silêncio com o que estudou:

**Candidata A:** "Eu colocaria Kafka entre as corridas e os recibos, um microsserviço só para gerar PDF, Cassandra para guardar e Redis na frente para o histórico."

Cada peça é defensável, e nenhuma foi justificada. Por que Cassandra e não o banco que a empresa já opera? O histórico é lido tanto assim que precisa de cache?

O candidato B começa pela conta (o método dessas contas é o tema de [Estimativa de guardanapo](/blog/estimativa-de-guardanapo/)):

**Candidato B:** "20 milhões por dia dá uns 230 recibos por segundo. Com um pico de três vezes, perto de 700; o banco aguenta sem particionar. O número que me preocupa é outro: um PDF de 100 KB por recibo dá 2 TB por dia. Então guardo só os dados e gero o PDF quando alguém pedir. E a corrida não espera o recibo: o fim da viagem vira um evento numa fila."

**Entrevistador:** "Pico de três vezes? Pense na saída de um estádio, ou na virada do ano."

**Candidato B:** "O estádio é um pico local, mas a virada do ano acontece no país inteiro de uma vez. Trabalho com dez vezes, uns 2.300 por segundo. O banco ainda aguenta; o provedor de e-mail, talvez não. Se ele aceitar uns 500 por segundo, em 20 minutos de pico chegam uns 2,8 milhões de recibos e saem 600 mil. Sobram mais de 2 milhões na fila, e o último sai umas duas horas e quinze depois do fim do pico, porque o tráfego normal, uns 230 por segundo, continua ocupando parte dos 500. Esse atraso é aceitável para um recibo?"

**Entrevistador:** "Digamos que sim. O que mais muda?"

**Candidato B:** "A confiabilidade do caminho. Se o serviço de corridas grava o fim da viagem no banco e publica na fila como duas operações separadas, uma pode falhar sem a outra. Gravo o evento numa tabela de saída na mesma transação e um processo publica dali. Esse processo pode publicar duas vezes, se cair antes de marcar o evento como enviado, e a fila também entrega pelo menos uma vez. Então o consumidor usa o id da corrida como chave única: o recibo existe uma vez só. O e-mail é um efeito externo e ainda pode sair duas vezes se o processo cair entre enviar e registrar; se o provedor aceitar uma chave de idempotência, essa janela diminui. Prefiro um e-mail duplicado a um recibo perdido. O e-mail leva o recibo no corpo, em HTML, e um link para o PDF gerado na hora. Aceito até três horas para um recibo, e quero um alerta de idade da fila: se o evento mais antigo passar de três horas, alguém precisa saber antes do passageiro."

Dois termos ali pedem explicação. A tabela de saída é o padrão conhecido como outbox: em vez de gravar no banco e publicar na fila como operações independentes (a escrita dupla, em que uma pode dar certo e a outra não), grava-se o evento no próprio banco, na mesma transação, e outro processo o publica depois. Idempotência é poder repetir uma operação sem efeito extra; na cena, ela vale para o registro do recibo, que é único por corrida, e só parcialmente para o e-mail, que sai do sistema.

As peças de B já diferem das de A (PDF sob demanda, outbox, alerta de idade da fila), e cada uma vem com um número ou um risco que a justifica. B também fez o que as falhas do começo deixam de fazer: tratou o serviço como várias instâncias que podem cair no meio do trabalho e disse como saberia que a operação está saudável. Para staff, faltaria escolher sozinho onde aprofundar em seguida, e dizer por quê.

## Por que um bom candidato recebe "não"

Segundo o [texto oficial da Amazon](https://www.aboutamazon.com/news/workplace/amazon-bar-raiser), de 2019, o bar raiser é um entrevistador vindo "from teams across the company" que, após um treinamento de três meses a um ano, atua como "objective third-party adviser", facilita o debrief (a conversa de avaliação depois do loop) e decide junto com o gestor da vaga. A meta declarada é que cada contratação supere 50% dos pares em cargos parecidos, ou seja, a mediana.

Pense no que isso implica. Se os pares são, em geral, competentes, metade deles está abaixo da mediana e continua competente. Um candidato tão bom quanto um par típico fica, por definição, perto da linha, e muitos candidatos competentes serão recusados. Some a isso a assimetria de custos: recusar alguém bom (um falso negativo) custa uma vaga aberta por mais algumas semanas; contratar alguém abaixo do nível (um falso positivo) pode custar anos. Um processo que pesa os dois erros de forma diferente tende a recusar quando a evidência fica ambígua. Para quem está do lado de fora, a resposta prática é deixar a evidência pouco ambígua: decisões ditas, números ditos, fraquezas ditas.

Alex Xu chama o over-engineering de "a real disease of many engineers" no [capítulo sobre o método](https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews), e desenhar para uma escala que o requisito não pede é uma forma dele. Esse e outros padrões, como o do [guia do interviewing.io](https://interviewing.io/guides/system-design-interview/part-three) em que pedir "seis noves" de disponibilidade gera a pergunta "o que muda?" e pode sinalizar "behaving like an imposter", ficam para o artigo "Os erros que reprovam", mais adiante na série.

## O mercado e o rebaixamento de nível

Em abril de 2025, Gergely Orosz, com Evan King e Stefan Mai, publicou na Pragmatic Engineer um [retrato das entrevistas daquele ano](https://newsletter.pragmaticengineer.com/p/the-reality-of-tech-interviews). Na parte aberta, relatam que candidatos a sênior com quem conversaram dizem ser cobrados em conceitos de sistemas distribuídos que antes "might have only been expected at staff levels", e que "Downleveling seems to be a new trend": a oferta vem um nível abaixo do pretendido. O que atribuem a isso é mais modesto que um veredito sobre a rodada de design: barras mais altas e condições de mercado. Muitos staff, dizem, recebem oferta de sênior mesmo quando atingem a régua de staff sem superá-la com folga. É relato ("we're seeing"), não estudo.

Num mercado assim, qualquer rodada em que o candidato a staff se comporte como um bom sênior vira argumento para o nível abaixo. A de design expõe isso com facilidade, mas as rodadas de comportamento e de histórico provavelmente pesam tanto quanto.

## Big tech e empresa menor

Uma empresa grande pergunta "como isso funciona para centenas de milhões de usuários?" porque é o problema que ela tem. Numa empresa menor, quem entrevista em geral quer saber se você entrega algo que funcione para o tamanho de hoje, com um time pequeno, e que dê para evoluir. Ali, propor Kafka, Kubernetes e três bancos para um produto com dez mil usuários diz, sem querer, que vai custar caro operar o que você construir. O sinal forte é o inverso: "um banco relacional resolve por bastante tempo; o ponto que eu deixaria preparado para mudar é este, e o sinal de que chegou a hora seria este número". É a mesma raiz de antes: a solução mais simples que resolve o problema real, no ecossistema real.

## O mesmo raciocínio no trabalho

O Google formaliza um raciocínio parecido para o trabalho real. O [SRE Workbook](https://sre.google/workbook/non-abstract-design/) tem um capítulo sobre NALSD (non-abstract large system design, desenhar sistemas grandes com recursos concretos, não só caixas e setas), que chama de "a skill critical to SRE". O processo gira em perguntas que se repetem: é possível, ignorando limites de hardware? Dá para fazer melhor? É viável dentro do orçamento? É resiliente quando um componente ou um datacenter inteiro falha?

B percorreu esse caminho em miniatura. Isso não prova que quem vai bem na entrevista vai bem no cargo; não encontrei estudo com dados sobre quanto a rodada prevê o desempenho, e Vijay Anant [resume bem a crítica](https://vijayanant.substack.com/p/agile-in-theory-waterfall-in-interviews): "We say we value iteration and ambiguity", mas a entrevista premia arquitetura decorada entregue de uma vez. Concordo com boa parte. A sequência, no entanto, é a de um bom design doc; o formato está em [Escrever para decidir](/blog/escrever-para-decidir/).

## Onde investir

Para sênior, o gargalo raramente é conhecer componentes. Costuma faltar profundidade de verdade em dois ou três temas que aparecem em quase todo desenho (particionamento, replicação, consistência, sobrecarga) e o hábito de pensar em várias instâncias e em como observar a operação. Para staff, decida também, antes do processo e com calma, se uma oferta um nível abaixo seria aceitável naquela empresa. E, para qualquer nível, pergunte ao recrutador o formato da rodada, a duração e a política sobre uso de IA.

## Exercícios para o próximo treino

**A essência em duas frases.** Antes de desenhar, escreva o problema em duas frases: quem sofre, o que entra e o que sai, e o que no ecossistema influencia ou é influenciado por ele. Se não couber, você ainda não entendeu.

**A frase que liga.** Para cada componente de um desenho seu, escreva "por causa de [número ou risco], escolho [componente] em vez de [alternativa]". O que ficar sem frase é candidato a sair.

**Três instâncias e um alerta.** Pegue o desenho e suponha três cópias de cada serviço, uma delas caindo no meio do trabalho. O que se repete, o que se perde? Depois escreva o primeiro alerta que você criaria e o número que o dispara.

**O silêncio.** Peça a quem treina com você que fique quieto por dez minutos depois do desenho inicial. Anote quantas decisões você tomou sem ser perguntado.

Os próximos artigos, no [roteiro da série](/series/system-design-metodo/), montam o método para produzir essa evidência, começando pelo enunciado e pelos requisitos.

## Para aprofundar

- [Meta: Preparing for your Software Engineering Interview](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/)
- [re:Work (Google): guia de entrevista estruturada](https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices)
- [Evan King: The System Design Interview, What is Expected at Each Level](https://www.hellointerview.com/blog/the-system-design-interview-what-is-expected-at-each-level)
- [Kevin Landucci (interviewing.io): A Senior Engineer's Guide to the System Design Interview](https://interviewing.io/guides/system-design-interview/part-three)
- [Google SRE Workbook: Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/)
