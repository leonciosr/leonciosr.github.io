---
title: 'Tornar o trabalho visível'
description: 'Como tornar o seu trabalho visível para quem decide, com registro e narrativa, sem cair na invisibilidade nem no exibicionismo.'
date: 2026-12-02
tags: ['Carreira', 'Staff Engineering']
series: engenharia-staff-hoje
draft: true
---

Muitas vezes fazemos um trabalho excelente, com entregas boas e impacto real, e na avaliação de desempenho sentimos que ninguém reconheceu. Às vezes o problema é de visibilidade, e essa é a parte que está ao nosso alcance.

Existe uma expressão para isso: "vender o peixe". E ela carrega justamente a conotação que me trava. Eu mesmo, muitas vezes, deixo de mostrar o meu trabalho por receio de que achem que estou me vangloriando ou que tenho ego demais. Para mim, não é disso que se trata: é apresentar o trabalho a quem precisa conhecê-lo. É algo em que estou trabalhando agora, e este artigo é parte desse esforço.

## Quem decide não estava lá

As empresas pedem que sejamos protagonistas e intencionais. Faz sentido mostrar exatamente isso: o problema, como lemos o cenário, o que escolhemos e por quê, e o resultado. Quem decide sobre o seu reconhecimento não viu nada disso; viu, no máximo, o anúncio da entrega. Julia Evans, em [Get your work recognized: write a brag document](https://jvns.ca/blog/brag-documents/), resume o ponto: o gestor não consegue defender um trabalho que não conhece, e precisa de evidência concreta para isso. E a memória falha dos dois lados: nós mesmos esquecemos boa parte do que fizemos em seis meses.

Senti isso de perto. Fazemos muita coisa acontecer, e boa parte simplesmente não é vista. Numa ocasião, fui contar a um gestor acima de mim, que lidera outros líderes, no que estava trabalhando, e a primeira reação dele foi perguntar: "o que é isso?". Ele não conhecia a demanda. Sem o contexto, não tinha como enxergar o impacto. A lição que tirei é que essa parte também é minha: mostrar o que estou fazendo, o problema que estou resolvendo e o impacto que estou gerando. Assim, quem vai avaliar chega à avaliação conhecendo o contexto.

O ângulo desta série deixa isso mais urgente. Com a geração de código barata, o volume de entregas perde valor como sinal. O que vale contar é o julgamento: qual problema você escolheu atacar e por que fez as escolhas que fez.

## O desconforto tem fundamento

Dizer que isso não tem nada a ver com autopromoção seria simples demais. A pesquisa de Sezer, Gino e Norton sobre falsa modéstia, publicada em 2018 no *Journal of Personality and Social Psychology* ([preprint de 2017](https://internet.psych.wisc.edu/wp-content/uploads/532-Master/532-UnitPages/Unit-12/Sezer_Humblebrag_2017.pdf)), resume a literatura anterior assim: quem destaca os próprios sucessos tende a ser visto como competente, porém menos simpático, sobretudo quando ninguém perguntou. E calar também custa, porque deixa os outros sem saber o que você fez.

O próprio estudo traz uma boa notícia. A falsa modéstia, a conquista disfarçada de reclamação ou de humildade, foi pior que a afirmação direta em simpatia, em competência percebida e na disposição das pessoas de atender a um pedido. O motivo é a sinceridade: o disfarce soa falso. Os autores citam ainda pesquisas que eu não li: autopromoção é mais bem recebida quando responde a uma pergunta (Tal-Or, 2010) e quando é dita por outra pessoa (Scopelliti e colegas, 2016). E lembram que o custo social de se promover não é igual para todos; para mulheres, é maior.

Os limites importam: são participantes online avaliando falas e um experimento de campo com 113 pessoas e um único roteiro. Nada de avaliação de desempenho, e a exatidão não é testada como remédio. Levar isso para o trabalho é extrapolação minha.

O meu recuo veio de ver isso acontecer com outras pessoas. Vi colegas apresentarem o que entregaram e, depois, ouvi comentários de que estavam se exibindo, de que se achavam demais. Não passei por isso, mas o que vi bastou para eu me retrair e comunicar pouco o meu trabalho. Muitas vezes, essa crítica não vem de quem quer construir algo junto ou ajudar com uma crítica construtiva; vem de quem está sem foco no que realmente importa. Essa eu aprendi a ignorar.

Mas a pesquisa sugere que a penalidade aparece também em observadores comuns, não só em quem critica por hábito (o estudo não testa intenção; a inferência é minha). Então vale separar: ignore o crítico que não quer construir nada, e cuide da forma para quem ouve de boa-fé. Dessa pesquisa e do que vi, tiro três regras:

- **Conte quando perguntam.** No 1:1, no fechamento de projeto, na avaliação. O canal certo faz a mesma informação soar como resposta, não como anúncio.
- **Fale de problema e efeito, não de esforço.** "Trabalhei três fins de semana" é sobre você; "o checkout parou de cair" é sobre o resultado.
- **Deixe que outros digam.** E diga pelos outros.

A régua de Evans continua boa: faça o trabalho parecer exatamente tão bom quanto é. A exatidão reduz o risco de soar arrogante, mas não o elimina.

## Registrar sem virar burocracia

A primeira ferramenta é um registro contínuo. Evans chama de *brag document* (de *brag*, "gabar-se": o documento das próprias conquistas); Will Larson, no guia sobre [promotion packets](https://staffeng.com/guides/promo-packets/), propõe algo parecido para quem mira staff, começado muito antes da promoção. Por entrega relevante, quatro linhas: o que fiz e qual foi a minha parte; por que importava; o efeito, com números quando houver e uma volta semanas depois; quem participou.

Inclua o trabalho difícil de medir, como a revisão que achou uma falha cedo; Evans sugere anotar o objetivo, o que você fez e os efeitos, mesmo indiretos.

Quanto ao ritmo, Evans prefere uma sessão longa a cada seis meses ou a cada ano; há quem atualize a cada duas semanas. Registro frequente custa mais tempo no total; o ganho é precisão, porque é na reconstrução de memória que o trabalho some. O mínimo viável que sugiro são poucos minutos disparados por evento: fim de projeto, incidente, decisão importante. Guarde fora das ferramentas da empresa, porque o registro também serve na próxima entrevista.

Isso parece conflitar com o que faço, e não conflita. Para mim, registrar é novo, e vou testar no próximo ciclo de avaliação. Hoje registro tudo em que atuo no Jira, a ferramenta de gestão de tarefas do time: histórias, tarefas e subtarefas bem documentadas, ligadas aos pull requests (os pedidos de revisão de código). Na avaliação, a ideia é usar IA para consolidar esse histórico: qual problema foi resolvido, como foi atacado, que valor a entrega gerou e que impacto causou. Com isso, chego ao meu gestor com uma apresentação clara. Esse registro é da empresa e fica lá. A minha versão pessoal guarda só a narrativa, sem números nem nomes internos, porque dado interno é confidencial e a narrativa é o que sobrevive a uma troca de emprego.

Três cuidados que vejo nesse plano. O ticket registra o que foi feito, mas raramente o efeito, que precisa ser anotado depois, quando aparece. O trabalho de bastidores muitas vezes não vira ticket. E a IA só consolida o que está registrado: use a ferramenta que a empresa aprova para os seus dados e confira o resultado, porque ela pode inventar um impacto que ninguém mediu.

Um cuidado: o registro serve ao trabalho, não o contrário. Se você começa a escolher tarefas pelo que rende uma linha bonita no documento, a medida virou o objetivo.

## Narrar só o que muda algo para alguém

Registre tudo, porque é barato. Narre só o que mudou uma decisão ou um resultado para alguém: o que o destinatário não saberia sem você contar.

Para essas entregas, sugiro uma narrativa em cinco partes, síntese das fontes e das partes [1](/blog/do-codigo-ao-problema/) e [4](/blog/escrever-para-decidir/) desta série: problema; contexto e restrições; escolhas e trade-offs; resultado, incluindo o que não saiu como esperado; próximos passos e créditos. Começar pelo problema faz a conversa girar em torno do valor, não de você.

Um exemplo ilustrativo, de uma mesma entrega. A versão fraca:

> Entreguei a migração do serviço de pagamentos.

A versão que dá contexto a quem decide:

> O serviço de pagamentos caía em picos e travava o checkout duas ou três vezes por mês. Entre escalar o servidor atual e migrar, escolhemos migrar em etapas, sem parada, porque errar custaria caro. Desde a virada, nenhuma queda em picos; falta desligar o serviço antigo. O crédito pela parte mais difícil é de quem achou o gargalo no banco e de quem desenhou a migração.

E a versão de uma linha para a liderança:

> Checkout sem quedas em picos desde a migração de pagamentos; o serviço antigo sai no próximo mês.

O tamanho muda com o leitor, como discuti em [Escrever para decidir](/blog/escrever-para-decidir/).

## Escrever para ser encaminhado

Quem decide sobre a sua avaliação costuma estar numa sala onde você não está: uma calibração (a reunião em que gestores comparam e ajustam as avaliações), um comitê de promoção. Lá, o seu gestor fala por você, com o que tiver em mãos. Por isso, escreva algo que ele consiga reutilizar sem reescrever: curto, com problema, escolhas e efeito. Isso pesa mais quanto mais alto está quem decide. Como gestor direto de engenheiros, acompanho de perto o que cada um faz, e raramente descubro um trabalho só porque a pessoa contou. Já um líder de líderes, como o da cena do início, não tem essa profundidade sobre todas as pessoas de todos os times. Para ele, é extremamente relevante que cada um apresente o próprio trabalho e que cada líder abaixo dele saiba apresentar o trabalho do seu time. Uma boa pergunta para testar é: quem defenderia isto numa sala em que não estou? O papel de patrocinadores na carreira fica para o artigo sobre carreira staff e principal.

## A organização também tem a sua parte

Seria desonesto colocar todo o peso em quem faz o trabalho. Tanya Reilly, em [Being Glue](https://www.noidea.dog/glue), chama de *glue work* o que aqui vou chamar de **trabalho de bastidores**: a liderança técnica pouco glamorosa que mantém um time funcionando: destravar colegas, revisar documentos atrás de lacunas, alinhar times vizinhos, cuidar do onboarding. A história que ela conta, um composto de vários casos reais, é a de uma engenheira que faz dois anos desse trabalho, recebe avaliações ótimas e, na promoção, ouve que lhe falta contribuição técnica.

Reilly não culpa só a engenheira: o gestor gostou de ver o trabalho feito e nunca avisou que ele não contava. Ela defende uma conversa explícita com o gestor sobre os critérios de promoção, pede aos gestores que deem o crédito pela liderança exercida, não por "ajudar", e alerta: se você só faz trabalho de bastidores, só fica melhor nele. Reilly também cita dados de um estudo (que não li) segundo os quais mulheres se oferecem para esse tipo de tarefa 48% mais que homens, e são solicitadas 44% mais. O peso desse trabalho, e o de mostrá-lo, não cai igual sobre todos.

A lição que tiro: visível não basta; o gestor precisa dizer que conta, e enxergar o trabalho invisível é responsabilidade dele e do processo de avaliação. Mas esperar que o processo melhore sozinho custa a sua avaliação deste ano.

## Como falha

- **Invisibilidade.** Sinal: o seu gestor descobre o que você fez pelo relato de outra pessoa.
- **Exibicionismo.** Sinal: você descreve esforço em vez de efeito, ou narra também o trivial.
- **Métrica inflada.** Sinal: o resultado que você reivindica teve várias causas e você citou só uma.
- **Crédito alheio.** Sinal: você escreve "eu" e alguém do time lê "nós".
- **Falsa modéstia.** Sinal: a conquista aparece dentro de uma reclamação.

## O que muda por nível

O **sênior** registra as próprias entregas, narra as que mudaram algo para alguém e leva esse material às conversas com o gestor, não só na época da avaliação.

O **staff** tem um impacto em boa parte indireto, como uma decisão ruim evitada ou três times alinhados, que não aparece em painel nenhum e precisa ser narrado. Larson sugere que o documento de promoção para staff tenha uma seção para o trabalho de bastidores e outra para quem defende o seu trabalho e por quê.

## Como decidir: o que o staff faz diferente

- **Torna visível o trabalho dos outros.** No fechamento de um projeto, nomeia quem fez o trabalho de bastidores (quem destravou, alinhou, revisou) e o problema que isso evitou. Se as pesquisas citadas por Sezer valem aqui, o elogio vindo de outra pessoa pesa mais que a autopromoção; é um indício, não uma prova.
- **Ensina o time a registrar.** Evans descreve um workshop antes da avaliação: de uma a duas horas escrevendo, depois uma hora em pares, revisando o documento do colega para deixar o impacto mais claro. Os pares costumam ver as nossas forças melhor do que nós, observa Larson.
- **Leva o assunto ao processo.** Como o trabalho de bastidores se distribui entre times é tema de *Liderança técnica entre times*; como a trilha de carreira o reconhece, de *Carreira Staff+ e Principal*.

Perguntas para levar à sua próxima entrega:

1. Meu gestor me disse o que precisa aparecer neste ciclo?
2. Quem defenderia isto numa sala em que não estou, e com que texto?
3. Consigo contar o problema, as escolhas e o efeito em quatro linhas?
4. Quem mais fez este trabalho acontecer, e eu disse o que cada um fez?

## Para aprofundar

- [Julia Evans: Get your work recognized: write a brag document](https://jvns.ca/blog/brag-documents/)
- [Tanya Reilly: Being Glue](https://www.noidea.dog/glue)
- [Will Larson: Promotion packets](https://staffeng.com/guides/promo-packets/)
- [Sezer, Gino e Norton: Humblebragging: A Distinct and Ineffective Self-Presentation Strategy (preprint)](https://internet.psych.wisc.edu/wp-content/uploads/532-Master/532-UnitPages/Unit-12/Sezer_Humblebrag_2017.pdf)
