---
title: 'Tornar o trabalho visível'
description: 'Quem decide sobre o seu trabalho não estava lá. Como dar a essa pessoa o contexto que falta, com registro e narrativa, sem cair na invisibilidade nem no exibicionismo.'
date: 2026-12-02
tags: ['Carreira', 'Staff Engineering']
cover: ../../assets/blog/tornar-o-trabalho-visivel.jpeg
series: engenharia-staff-hoje
draft: true
---

Numa ocasião, fui contar a um gestor acima de mim, que lidera outros líderes, no que eu estava trabalhando. A primeira reação dele foi perguntar: "o que é isso?". Ele não conhecia a demanda e, sem o contexto, não tinha como enxergar o impacto. Fazemos muita coisa acontecer que simplesmente não é vista. A lição que tirei é que essa parte também é minha: mostrar o problema que estou resolvendo, o que entreguei e o impacto que isso gerou.

A expressão comum para isso, "vender o peixe", carrega justamente a conotação que me trava. Vi colegas apresentarem o que tinham entregado e, depois, ouvi comentários de que estavam se exibindo, de que se achavam demais. Não passei por isso, mas o que vi bastou para eu me retrair e comunicar pouco o meu trabalho. É algo que estou mudando agora, e este artigo é parte desse esforço.

## Quem decide não estava lá

A tese deste artigo cabe numa frase: **mostrar o trabalho não é se vangloriar; é dar a quem decide o contexto que ele não tem.** Quem decide sobre o seu reconhecimento não viu o problema, como você leu o cenário, o que escolheu e por quê. Viu, no máximo, o anúncio da entrega. Julia Evans, em [Get your work recognized: write a brag document](https://jvns.ca/blog/brag-documents/), resume o ponto: o gestor não consegue defender um trabalho que não conhece, e precisa de evidência concreta para isso. E a memória falha dos dois lados: nós mesmos esquecemos boa parte do que fizemos em seis meses.

Se é contexto, ele se mede pelo efeito, não pelo esforço: importa o que mudou para alguém, não quantas horas custou. E precisa ser exato. A régua de Evans: faça o trabalho parecer "exatamente tão bom quanto é".

O ângulo desta série deixa isso mais urgente. Leitura minha: com a geração de código barata, o volume de entregas perde valor como sinal. O que vale mostrar é o julgamento: qual problema você escolheu atacar e por que fez as escolhas que fez.

## O desconforto tem fundamento

Dizer que mostrar o trabalho não tem nada a ver com autopromoção seria simples demais. A pesquisa de Sezer, Gino e Norton sobre falsa modéstia, publicada em 2018 no *Journal of Personality and Social Psychology* ([preprint de 2017](https://internet.psych.wisc.edu/wp-content/uploads/532-Master/532-UnitPages/Unit-12/Sezer_Humblebrag_2017.pdf)), resume a literatura anterior assim: quem destaca os próprios sucessos tende a ser visto como competente, porém menos simpático, sobretudo quando ninguém perguntou. E calar também custa, porque deixa os outros sem saber o que você fez.

O achado do próprio estudo é uma boa notícia. A falsa modéstia, a conquista disfarçada de reclamação ou de humildade, foi pior que a afirmação direta em simpatia, em competência percebida e na disposição das pessoas de atender a um pedido. O motivo é a sinceridade: o disfarce soa falso. Os autores citam ainda pesquisas que eu não li: autopromoção é mais bem recebida quando responde a uma pergunta (Tal-Or, 2010) e quando é dita por outra pessoa (Scopelliti e colegas, 2016). E lembram que o custo social de se promover não é igual para todos; para mulheres, é maior.

Os limites importam: são participantes online avaliando falas e um experimento de campo com 113 pessoas e um único roteiro. Nada de avaliação de desempenho, e a exatidão não é testada como remédio. Levar isso para o trabalho é extrapolação minha.

Volto aos comentários que vi. Na minha leitura, boa parte dessa crítica não vem de quem quer construir algo junto ou ajudar com uma crítica construtiva; vem de quem está sem foco no que realmente importa. Essa eu escolho ignorar. Mas a pesquisa sugere que a penalidade aparece também em observadores comuns, não só em quem critica por hábito (o estudo não testa intenção; a inferência é minha). Então vale separar: ignore o crítico que não quer construir nada e cuide da forma para quem ouve de boa-fé. Dessa pesquisa e do que vi, tiro três regras:

- **Conte quando perguntam.** No 1:1 (a conversa individual e periódica com o seu gestor), no fechamento de projeto, na avaliação. O canal certo faz a mesma informação soar como resposta, não como anúncio.
- **Fale de problema e efeito, não de esforço.** "Trabalhei três fins de semana" é sobre você; "o checkout parou de cair" é sobre o resultado.
- **Deixe que outros digam.** E diga pelos outros.

A exatidão reduz o risco de soar arrogante, mas não o elimina; forma e canal reduzem o resto.

## O registro em dois momentos

Contexto precisa de matéria-prima, e a memória não guarda. Evans chama a ferramenta de *brag document* (de *brag*, "gabar-se"): um documento contínuo com o que você fez e o efeito disso, para levar ao gestor. Will Larson, no guia sobre [promotion packets](https://staffeng.com/guides/promo-packets/) (o dossiê que sustenta um pedido de promoção), propõe algo parecido para quem mira staff, começado muito antes da promoção. Evans prefere uma sessão longa a cada seis meses ou a cada ano; há quem atualize a cada duas semanas.

Proponho outro ritmo: registrar quando o evento acontece (fim de tarefa, incidente, decisão importante), em poucos minutos. Custa mais tempo no total; o ganho é precisão, porque é na reconstrução de memória que o trabalho some. E o registro tem dois momentos, porque o efeito quase nunca existe no dia da entrega; a própria Evans sugere voltar depois para anotar o que aconteceu.

**No fechamento da tarefa**, duas linhas, onde o time já registra o trabalho (no Jira, por exemplo, a ferramenta de gestão de tarefas). Ao fechar, crie um lembrete para voltar em algumas semanas.

**Semanas depois**, uma linha. Registre mesmo que nada tenha mudado: efeito nulo também é informação, e é ele que protege você da métrica inflada.

```text
Problema: o que estava quebrado, lento ou arriscado, e para quem.
Efeito esperado: o que deve mudar se a entrega funcionar.

(semanas depois)
Efeito observado: o que mudou de fato, com número se houver. Se nada mudou, escreva isso.
```

À parte, uma lista curta para o que não vira tarefa: o trabalho de bastidores e as decisões que você influenciou sem ser dono da tarefa, como a revisão que achou uma falha cedo. Evans sugere, para o trabalho difícil de medir, anotar o objetivo, o que você fez e os efeitos, mesmo indiretos.

```text
Data: o que fiz (destravei, revisei, alinhei, influenciei), com quem, e o que isso evitou ou mudou.
```

Para mim, registrar é novo, e vou testar no próximo ciclo de avaliação. Hoje registro tudo em que atuo no Jira: histórias, tarefas e subtarefas bem documentadas, ligadas aos pull requests (os pedidos para revisar e integrar uma mudança de código). Na avaliação, a ideia é usar IA para consolidar esse histórico em problema, abordagem, valor e impacto, e chegar ao meu gestor com uma apresentação clara. Vejo três cuidados nesse plano, que valem para qualquer um:

- **O efeito raramente mora no ticket.** O ticket registra o que foi feito; o efeito aparece depois e precisa ser anotado. É para isso que serve a linha de efeito observado.
- **O trabalho de bastidores muitas vezes não vira ticket.** Daí a lista à parte.
- **A IA só consolida o que está registrado.** Use a ferramenta que a empresa aprova para os seus dados e confira o resultado, porque ela pode inventar um impacto que ninguém mediu.

Esse registro é da empresa e fica lá. A versão pessoal guarda só a narrativa, sem números nem nomes internos: dado interno é confidencial, e a narrativa é o que sobrevive a uma troca de emprego e serve na próxima entrevista.

Um último cuidado: o registro serve ao trabalho, não o contrário. Se você começa a escolher tarefas pelo que rende uma linha bonita, a medida virou o objetivo.

## Narrar só o que muda algo para alguém

Registre tudo, porque é barato. Narre só o que mudou uma decisão ou um resultado para alguém: o que o destinatário não saberia sem você contar.

Para essas entregas, sugiro uma narrativa em cinco partes, síntese das fontes e das partes [1](/blog/do-codigo-ao-problema/) e [4](/blog/escrever-para-decidir/) desta série: problema; contexto e restrições; escolhas e trade-offs; resultado, incluindo o que não saiu como esperado; próximos passos e créditos. Começar pelo problema faz a conversa girar em torno do valor, não de você. O registro em dois momentos já entrega o começo e o fim.

Um exemplo ilustrativo, de uma mesma entrega. A versão fraca:

> Entreguei a migração do serviço de pagamentos.

A versão que dá contexto a quem decide:

> O serviço de pagamentos caía em picos e travava o checkout duas ou três vezes por mês. Entre escalar o servidor atual e migrar, escolhemos migrar em etapas, sem parada, porque errar custaria caro. Desde a virada, nenhuma queda em picos; falta desligar o serviço antigo. O crédito pela parte mais difícil é de quem achou o gargalo no banco e de quem desenhou a migração.

E a versão de uma linha para a liderança:

> Checkout sem quedas em picos desde a migração de pagamentos; o serviço antigo sai no próximo mês.

O tamanho muda com o leitor, como discuti em [Escrever para decidir](/blog/escrever-para-decidir/).

## Escrever para ser encaminhado

Quem decide sobre a sua avaliação costuma estar numa sala onde você não está: uma calibração (a reunião em que gestores comparam as avaliações de várias pessoas e as ajustam para ficarem coerentes entre si) ou um comitê de promoção. Lá, o seu gestor fala por você, com o que tiver em mãos. Por isso, escreva algo que ele consiga reutilizar sem reescrever: curto, com problema, escolhas e efeito.

Isso pesa mais quanto mais alto está quem decide. Como gestor direto de engenheiros, acompanho de perto o que cada um faz, e raramente descubro um trabalho só porque a pessoa contou. Já um líder de líderes, como o da cena do início, não tem essa profundidade sobre todas as pessoas de todos os times. Para ele, é essencial que cada pessoa apresente o próprio trabalho e que cada líder abaixo dele saiba apresentar o trabalho do seu time. O teste: quem defenderia isto numa sala em que não estou, e com que texto?

## A organização também tem a sua parte

Seria desonesto colocar todo o peso em quem faz o trabalho. Tanya Reilly, em [Being Glue](https://www.noidea.dog/glue), chama de *glue work* o que aqui vou chamar de **trabalho de bastidores**: a liderança técnica pouco glamorosa que mantém um time funcionando, como destravar colegas, revisar documentos atrás de lacunas, alinhar times vizinhos e cuidar da chegada de gente nova. A história que ela conta, um composto de vários casos reais, é a de uma engenheira que faz dois anos desse trabalho, recebe avaliações ótimas e, na promoção, ouve que lhe falta contribuição técnica.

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
- **Leva o assunto ao processo.** Como o trabalho de bastidores se distribui entre times é tema de *Liderança técnica entre times*; como a trilha de carreira o reconhece, e o papel de quem patrocina a sua carreira, de *Carreira Staff+ e Principal*.

Perguntas para levar à sua próxima entrega:

1. Meu gestor me disse o que precisa aparecer neste ciclo?
2. Registrei o problema e o efeito esperado, e marquei quando volto para anotar o efeito observado?
3. Quem defenderia isto numa sala em que não estou, e com que texto?
4. Quem mais fez este trabalho acontecer, e eu disse o que cada um fez?

## Para aprofundar

- [Julia Evans: Get your work recognized: write a brag document](https://jvns.ca/blog/brag-documents/)
- [Tanya Reilly: Being Glue](https://www.noidea.dog/glue)
- [Will Larson: Promotion packets](https://staffeng.com/guides/promo-packets/)
- [Sezer, Gino e Norton: Humblebragging: A Distinct and Ineffective Self-Presentation Strategy (preprint)](https://internet.psych.wisc.edu/wp-content/uploads/532-Master/532-UnitPages/Unit-12/Sezer_Humblebrag_2017.pdf)
