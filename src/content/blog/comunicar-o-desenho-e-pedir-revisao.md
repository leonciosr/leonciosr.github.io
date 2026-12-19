---
title: 'Comunicar o desenho e pedir revisão'
description: 'Como conduzir 45 minutos de quadro com tempo, narrativa e premissas ditas em voz alta, e por que pedir crítica da solução, na entrevista e no trabalho, é a mesma habilidade e um sinal de força.'
date: 2026-12-11
tags: ['System Design', 'Entrevistas', 'Carreira']
cover: ../../assets/blog/comunicar-o-desenho-e-pedir-revisao.jpeg
series: system-design-metodo
draft: true
---

Imagine uma engenheira sênior que passa três semanas desenhando a migração de um serviço de cobrança. Ela estuda o sistema antigo, testa duas alternativas, escreve um documento caprichado e leva tudo pronto para a revisão de arquitetura. Na página dois, alguém do time de pagamentos pergunta: "isso supõe que os eventos chegam em ordem, certo? Os nossos não chegam". A premissa estava no desenho desde o primeiro dia, só nunca foi dita em voz alta. Três semanas de trabalho dependiam de uma frase que uma conversa de vinte minutos, na primeira semana, teria trazido à tona.

A cena é inventada, mas quem trabalha com software reconhece. O desenho não estava ruim por falta de conhecimento. Estava ruim porque ninguém além da autora o tinha visto enquanto ainda era barato mudar.

Quando falo de pensamento crítico, recorro a um ditado: se eu tivesse seis horas para cortar uma árvore, passaria quatro afiando o machado. Analisar o problema, refletir, explorar as implicações antes de implementar. Sinto falta disso em muitos engenheiros hoje, e acho que afiar o machado inclui uma parte que quase ninguém conta como preparo: mostrar o raciocínio a outra pessoa antes de cortar.

Uma curiosidade honesta sobre o ditado, porque ele costuma vir com o nome de Abraham Lincoln. O [Quote Investigator](https://quoteinvestigator.com/2014/03/29/sharp-axe/) rastreou a frase e achou a versão mais antiga com a conta de tempo num jornal de Oklahoma, em dezembro de 1944: um reverendo, falando sobre preparo, conta a história de um lenhador anônimo que, se a vida dependesse de derrubar uma árvore em cinco minutos, passaria três afiando o machado. Minutos, não horas. O nome de Lincoln aparece em 1960, num anúncio de equipamentos de escavação numa revista do setor, com o título "SHARPEN YOUR AXE!". As horas cresceram depois, em livros de negócios e vendas dos anos 1980, cada um com uma conta diferente. Não há evidência de que Lincoln tenha dito nada parecido. Gosto do ditado mesmo assim, e a origem até ajuda o argumento deste artigo: ele sobreviveu porque a ideia é boa, não porque alguém importante a assinou. É o mesmo critério que quero para um desenho: ele se sustenta pelo que é, não por quem o fez.

A tese que defendo aqui é que comunicar um desenho e pedir revisão dele são a mesma habilidade: tornar o raciocínio criticável. Na entrevista de System Design, o entrevistador é o primeiro revisor do seu desenho, e o que ele avalia é, em boa parte, como você expõe o raciocínio e o que faz quando ele é desafiado. No trabalho, o revisor é o colega, o time vizinho, a pessoa de operação. Nos dois lugares, quem esconde o raciocínio perde duas vezes: perde a evidência que conta a seu favor e perde a crítica que melhoraria a solução.

## Comunicar é tornar criticável

Um desenho comunicado tem três coisas visíveis: as **premissas** (o que você está supondo sobre o problema, a carga, o ecossistema), as **decisões com o motivo** ("escolho X em vez de Y por causa de Z") e os **pontos em aberto** (o que você ainda não sabe ou não resolveu). Caixas e setas sem essas três coisas são um desenho apresentado, não comunicado. O ouvinte vê o resultado e não tem por onde entrar.

Por isso uma apresentação brilhante pode comunicar pouco. Se ela flui sem nenhuma premissa declarada, quem ouve só consegue concordar ou discordar do todo. Quando a premissa está dita ("estou supondo que os eventos chegam em ordem"), qualquer pessoa na sala pode apontar o erro numa frase. O desenho fica mais fácil de atacar, e é exatamente isso que o protege.

No [primeiro artigo da série](/blog/o-que-a-entrevista-de-system-design-avalia/) falei de como a avaliação costuma ser registrada: o entrevistador anota o que você disse e compara com uma rubrica. Um trade-off (a troca entre o que se ganha e o que se perde em cada opção) que você considerou e não disse não existe para quem lê o registro. Tornar o raciocínio criticável e produzir evidência são, na prática, o mesmo gesto.

## Na entrevista: 45 minutos

### O tempo é um orçamento, não um relógio

A Meta [descreve](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/) a rodada de design com 45 minutos. Dois métodos conhecidos dividem esse tempo de formas parecidas:

| Fase | Alex Xu ([capítulo do método](https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews)) | Hello Interview ([Delivery Framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery)) |
|---|---|---|
| Entender o problema e o escopo | 3 a 10 min | Requisitos, uns 5 min; entidades, uns 2 |
| Interface e fluxo | (dentro do desenho geral) | API, uns 5 min; fluxo de dados opcional, uns 5 |
| Desenho geral | 10 a 15 min, buscando a concordância do entrevistador | 10 a 15 min |
| Aprofundamento | 10 a 25 min | Uns 10 min |
| Fechamento | 3 a 5 min | (não separa) |

O Hello Interview diz que o motivo mais comum de reprovação de pleno é não entregar um sistema que funciona, que isso costuma aparecer disfarçado de problema de "gestão de tempo", e que o remédio é uma estrutura firme. Um erro de tempo plausível em quem tem muita experiência (hipótese minha, não dado) é outro: a pessoa entrega o desenho geral, mergulha no primeiro aprofundamento que acha interessante e, quando olha o relógio, faltam cinco minutos e nada foi fechado.

Na prática, conte com menos que 45 minutos. A Meta diz que o entrevistador costuma reservar os últimos cinco minutos para as suas perguntas, e a abertura também come tempo; planeje uns 35 a 40 de desenho. E troque o cronômetro por marcos, que são mais fáceis de checar no meio da pressão:

- **Por volta do minuto 10:** requisitos combinados, com os números que importam escritos no quadro.
- **Por volta do minuto 20:** um desenho que atende cada requisito funcional de ponta a ponta, mesmo que ingênuo (o tema de [O primeiro desenho que funciona de ponta a ponta](/series/system-design-metodo/), no roteiro da série).
- **Do 20 ao 35:** dois aprofundamentos escolhidos por você, cada um terminando numa decisão.
- **Últimos 5:** fechamento com o que quebra primeiro, como você saberia (observabilidade) e o que faria a seguir.

Se no minuto 25 você ainda não tem o desenho de ponta a ponta, o marco serve para dizer em voz alta: "vou simplificar esta parte para fechar o fluxo, e volto nela se der tempo". Isso também é comunicação: mostra que você administra o tempo e não está sendo arrastado por ele.

### Narrativa: conte o caminho de um pedido

O entrevistador acompanha uma história com mais facilidade do que um inventário. "Aqui tem um balanceador, aqui um serviço, aqui um banco, aqui uma fila" é inventário. A narrativa segue um pedido real pelo sistema: "o passageiro termina a corrida; o serviço de corridas grava o fim da viagem e o evento na mesma transação; um processo publica o evento na fila; o serviço de recibos consome, grava o recibo usando o id da corrida como chave única e pede o envio do e-mail". Cada componente aparece porque o pedido precisou dele, e o motivo vem junto.

Esse fio também ajuda você. Quando a narrativa trava ("e aí o recibo... chega como?"), você achou um buraco no desenho antes do entrevistador. O exemplo vem do serviço de recibos do [primeiro artigo](/blog/o-que-a-entrevista-de-system-design-avalia/); a mesma técnica vale para qualquer enunciado.

### O quadro: zonas fixas

Quadro bagunçado esconde decisão. Uma divisão simples resolve, e funciona no quadro físico e na ferramenta de desenho online:

<figure>
<svg class="dg" viewBox="0 0 640 260" role="img" aria-label="Quadro dividido em três colunas. À esquerda, requisitos e números: funcionais, não funcionais com número e a conta que decide. No centro, o desenho, com o fluxo numerado de um pedido do cliente até o banco e a fila. À direita, decisões e pendências: cada decisão com o motivo, as premissas declaradas e os pontos em aberto.">
  <defs>
    <marker id="dg-arrow-quadro" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
    </marker>
  </defs>
  <rect class="dg-box dg-box--ghost" x="10" y="10" width="150" height="240" rx="6" />
  <text class="dg-text" x="85" y="34" text-anchor="middle">Requisitos</text>
  <text class="dg-text dg-text--soft" x="22" y="64">funcionais (3)</text>
  <text class="dg-text dg-text--soft" x="22" y="88">não funcionais</text>
  <text class="dg-text dg-text--soft" x="22" y="106">com número</text>
  <text class="dg-text dg-text--soft" x="22" y="136">a conta que</text>
  <text class="dg-text dg-text--soft" x="22" y="154">decide algo</text>
  <rect class="dg-box dg-box--ghost" x="170" y="10" width="300" height="240" rx="6" />
  <text class="dg-text" x="320" y="34" text-anchor="middle">Desenho</text>
  <rect class="dg-box" x="186" y="110" width="70" height="36" rx="6" />
  <text class="dg-text" x="221" y="133" text-anchor="middle">cliente</text>
  <rect class="dg-box" x="286" y="110" width="76" height="36" rx="6" />
  <text class="dg-text" x="324" y="133" text-anchor="middle">serviço</text>
  <rect class="dg-box" x="392" y="70" width="66" height="36" rx="6" />
  <text class="dg-text" x="425" y="93" text-anchor="middle">banco</text>
  <rect class="dg-box" x="392" y="150" width="66" height="36" rx="6" />
  <text class="dg-text" x="425" y="173" text-anchor="middle">fila</text>
  <path class="dg-line" d="M256 128 L284 128" marker-end="url(#dg-arrow-quadro)" />
  <path class="dg-line" d="M362 120 L390 92" marker-end="url(#dg-arrow-quadro)" />
  <path class="dg-line" d="M362 136 L390 164" marker-end="url(#dg-arrow-quadro)" />
  <text class="dg-text dg-text--mono" x="266" y="118">1</text>
  <text class="dg-text dg-text--mono" x="372" y="98">2</text>
  <text class="dg-text dg-text--mono" x="372" y="170">3</text>
  <text class="dg-text dg-text--soft" x="320" y="226" text-anchor="middle">fluxo numerado de um pedido</text>
  <rect class="dg-box dg-box--ghost" x="480" y="10" width="150" height="240" rx="6" />
  <text class="dg-text" x="555" y="34" text-anchor="middle">Decisões</text>
  <text class="dg-text dg-text--soft" x="492" y="64">X em vez de Y,</text>
  <text class="dg-text dg-text--soft" x="492" y="82">por causa de Z</text>
  <text class="dg-text dg-text--soft" x="492" y="112">premissas ditas</text>
  <text class="dg-text dg-text--soft" x="492" y="142">em aberto:</text>
  <text class="dg-text dg-text--soft" x="492" y="160">volto aqui</text>
</svg>
<figcaption>Um quadro em três zonas: o que o sistema precisa fazer, como ele faz e o que foi decidido ou ficou aberto.</figcaption>
</figure>

A coluna da esquerda guarda o que foi combinado: os requisitos funcionais, os não funcionais com número (latência, disponibilidade, volume) e a conta que decidiu alguma coisa. O centro é o desenho, com o fluxo numerado. A coluna da direita é a que quase ninguém faz e a que mais rende: cada decisão numa linha curta com o motivo, as premissas que você declarou e uma lista de pendências. Quando o entrevistador puxa um tema que você ainda não quer abrir, a pendência vai para a direita ("anotei, volto nisso no aprofundamento"), e a conversa não perde o fio.

Essa coluna é o registro do seu raciocínio, escrito por você. No fechamento, você aponta para ela e recapitula. Alex Xu recomenda a recapitulação, principalmente quando você propôs mais de uma solução, e acrescenta um conselho que vale guardar: "Never say your design is perfect and nothing can be improved" (nunca diga que o seu desenho é perfeito e que nada pode ser melhorado).

### Premissas e trade-offs em voz alta

Três formas de frase cobrem quase tudo:

> "Estou supondo [premissa]. Se não for assim, muda [o quê]."

> "Escolho [X] em vez de [Y] por causa de [número ou risco]. Perco [o quê], e aceito porque [motivo]."

> "Ainda não sei [ponto]. Vou seguir com [hipótese] e marco como pendência."

A primeira convida o entrevistador a corrigir você cedo, quando é barato. A segunda é o trade-off completo: o que se ganha, o que se perde e por que a perda é aceitável. A terceira mostra que você sabe a diferença entre o que decidiu e o que adiou. Alex Xu resume a regra em quatro palavras, "Don't think in silence" (não pense em silêncio), e o Hello Interview pede para pensar alto para que o entrevistador acompanhe o seu processo.

### Conduzir sem monologar

A Meta pede duas coisas que parecem puxar para lados opostos: "Drive the discussion" e "Make it a conversation". Conduzir é decidir para onde a conversa vai. Conversar é deixar espaço para o outro entrar. O ponto de equilíbrio está nas perguntas que você faz.

Pergunta de checagem vazia ("está bom assim?") devolve a condução ao entrevistador. Pergunta de checagem com proposta mantém a condução com você e ainda abre espaço: "vejo dois pontos para aprofundar, a fila na virada do ano e a duplicação de recibos. Começo pela fila, porque é onde o volume estoura primeiro. Faz sentido, ou você prefere outro ponto?". Você escolheu, disse o porquê e ofereceu a saída.

O monólogo é o erro oposto: dez minutos de fala sem pausa, por mais competente que seja. O Hello Interview avisa para não atropelar o entrevistador, porque ele pode estar tentando levar você a um sinal específico que precisa observar. Um silêncio dele depois de uma decisão sua nem sempre é aprovação; pode ser espaço para você continuar sozinho, e o sinal que se avalia é o que você faz com ele.

Uma cena curta, inventada. O candidato acabou o desenho geral e o entrevistador pergunta: "e se o provedor de e-mail ficar fora por uma hora?".

> **Resposta que monologa:** "Boa pergunta. Então, aí entra a fila, que segura as mensagens, e a gente tem retentativas com backoff exponencial (esperar mais a cada nova tentativa), e também dá para ter um segundo provedor, e o Kafka guarda por sete dias, e além disso eu colocaria um circuit breaker (cortar as chamadas a um serviço que está falhando), e..."

> **Resposta que conduz:** "Uma hora de provedor fora dá uns 830 mil recibos acumulados no ritmo normal, de 230 por segundo. A fila segura isso; o que me preocupa é a volta, quando tudo tenta sair junto. Limito o envio à capacidade do provedor e meço a idade da mensagem mais antiga. Um segundo provedor resolve o problema, mas dobra contrato e operação; para recibo eu não pagaria isso. Concorda com essa prioridade, ou o e-mail é mais crítico do que estou supondo?"

A primeira resposta tem mais termos técnicos. A segunda tem um número, uma decisão, uma troca com custo e uma premissa devolvida ao entrevistador. É a segunda que vira evidência. (A conta: 230 por segundo vezes 3.600 segundos dá 828 mil.)

## No trabalho: o mesmo desenho, outro público

No trabalho, o design doc (o documento que descreve a solução técnica antes de construí-la) faz o papel do quadro. O formato, o tamanho e o mecanismo de revisão assíncrona estão em [Escrever para decidir](/blog/escrever-para-decidir/); não vou repetir. O que muda aqui é o ângulo: o documento é a peça que você entrega para ser criticada, e a qualidade da crítica que você recebe depende muito de como você pede.

A revisão de arquitetura ao vivo segue a mesma lógica do quadro. Dez minutos de apresentação bastam para quase qualquer proposta: o problema numa frase, o fluxo de um pedido pelo desenho, as duas ou três decisões que mais pesam com o motivo de cada uma, e as perguntas que você quer que a sala responda. O resto do tempo é da sala. Uma revisão em que o autor fala por cinquenta minutos e sobram dez para perguntas é um monólogo com plateia.

Um modelo público que leva isso a sério é o *advice process* (processo de pedir conselho) descrito por Andrew Harmel-Law, da Thoughtworks, num [texto de 2021](https://martinfowler.com/articles/scaling-architecture-conversationally.html) no site de Martin Fowler. A regra é curta: "anyone can make an architectural decision" (qualquer pessoa pode tomar uma decisão de arquitetura), desde que, antes, a pessoa peça conselho a todos que serão afetados de forma significativa pela decisão e a quem tem experiência no assunto. Pedir é obrigatório; seguir, não. O autor da decisão registra o conselho recebido num ADR (registro de decisão de arquitetura, um documento curto, em geral guardado no repositório do código) e decide. Harmel-Law é explícito: "We are not looking for consensus here" (não estamos buscando consenso aqui). Gosto do modelo porque ele separa duas coisas que costumam vir grudadas e geram o medo de pedir revisão: ouvir a crítica e ser obrigado a obedecê-la.

## Por que a gente evita pedir revisão

Vejo muitos profissionais evitarem pedir revisão do desenho por medo de crítica. Não é falta de técnica. É gente competente que prefere apresentar algo pronto a mostrar algo em construção, porque o que está em construção tem defeitos visíveis.

Algumas forças empurram nessa direção, e vale nomeá-las.

**A solução vira parte de quem a fez.** Michael Norton, Daniel Mochon e Dan Ariely estudaram o que chamaram de [efeito IKEA](https://dash.harvard.edu/handle/1/12136084) (2012): em quatro estudos, pessoas que montaram caixas da IKEA, dobraram origamis ou montaram peças de Lego passaram a valorizar mais o que fizeram (desde que concluíssem a tarefa com sucesso; quando desmontavam o que fizeram ou não terminavam, o efeito sumia). Elas viram as próprias criações amadoras como tendo valor parecido com as de especialistas e esperavam que os outros concordassem. O estudo é sobre objetos, não sobre software, e não quero esticá-lo além do que mede. Mas quem já defendeu um desenho por mais tempo do que ele merecia reconhece o mecanismo: o esforço vira afeto, e a crítica ao desenho passa a soar como crítica ao esforço.

**O ego atrapalha a revisão desde sempre.** Jerry Weinberg propôs a ideia de *egoless programming* (programação sem ego) no livro *The Psychology of Computer Programming*, de 1971. Segundo [um artigo da ACCU](https://accu.org/journals/overload/12/61/kelly_230/) que discute o livro, a ideia trata de revisão: deixar os outros comentarem o seu trabalho, em vez de proteger o código como extensão de si. O mesmo artigo lembra que Weinberg, décadas depois, disse ter sido mal compreendido; o argumento dele era a favor de times, e as pessoas guardaram só a frase de efeito. Aqui estou citando o artigo, não o livro. A lista dos "dez mandamentos" que circula na internet já apareceu em [Conversas difíceis, parte 2](/blog/conversas-dificeis-parte-2/), com a ressalva sobre a origem dela.

**Errar em público tem custo real.** Amy Edmondson, no [estudo de 1999](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Performance/Edmondson%20Psychological%20safety.pdf) sobre segurança psicológica (a crença compartilhada no time de que é seguro correr riscos interpessoais, como admitir um erro ou pedir ajuda), lembra que esses comportamentos têm custo de imagem (parecer ignorante ou incompetente). O medo de pedir revisão nem sempre é fraqueza de caráter. Em alguns times, é uma leitura correta do ambiente. Voltarei a isso na visão staff, porque quem tem senioridade pode mudar esse ambiente.

**O sênior acha que não deveria precisar.** Essa é a mais silenciosa. Pedir revisão parece admitir que você não sabe, e o título diz que você sabe. Só que o desenho não depende só do que você sabe; depende do que o time vizinho sabe sobre os eventos dele, do que a operação sabe sobre o último incidente, do que o time de segurança sabe sobre a regra que mudou no mês passado. Nenhum nível de senioridade dá acesso a conhecimento que está na cabeça de outras pessoas.

**E o atraso alimenta o medo.** Quem tem medo de crítica pede revisão tarde, quando o desenho está polido. Tarde, a crítica custa mais, porque mudar custa mais. Como custa mais, dói mais. Como dói mais, da próxima vez a pessoa pede mais tarde ainda. É um ciclo, e a única saída que conheço é pedir cedo, com o desenho ainda feio, quando a crítica custa uma conversa.

A crítica é da solução, não da pessoa. Ela existe para melhorar o desenho e para provocar pontos que o autor sozinho não veria. Dito assim parece óbvio, mas o resto deste artigo é sobre como fazer isso funcionar na prática, dos dois lados.

Uma história ajuda a lembrar que o problema é antigo e tem solução cultural. Em 1969, um grupo de estudantes de pós-graduação começou a escrever as notas que definiriam os protocolos da rede que viria a ser a internet. Steve Crocker, que escreveu a primeira delas, contou depois, no [RFC 1000](https://www.rfc-editor.org/rfc/rfc1000.txt), que tinha medo de ofender quem fossem os projetistas oficiais e passou uma noite em claro compondo palavras humildes. A regra básica era que qualquer um podia dizer qualquer coisa e nada era oficial. "And to emphasize the point, I labeled the notes 'Request for Comments.'" Mais de nove mil RFCs depois, o nome continua sendo um pedido de crítica.

## O que a crítica de fato entrega

Vale olhar o que se ganha, não só o que se teme. Alberto Bacchelli e Christian Bird [estudaram a revisão de código na Microsoft](https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/) (2013), com observação, entrevistas, questionários e a classificação de centenas de comentários de revisão. Achar defeitos era a principal motivação declarada, mas as revisões entregavam menos defeitos do que se esperava e outros benefícios: transferência de conhecimento, consciência do time sobre o que está mudando e soluções alternativas para o problema.

O estudo é sobre código, não sobre desenho, então tomo como indício, não como prova. Em desenho, minha hipótese (sem dado que a sustente) é que o achado mais valioso costuma ser a alternativa que você não tinha considerado, ou a informação do ecossistema que muda a premissa, mais do que um erro. Pedir revisão é, também, a forma mais barata de aprender com quem sabe o que você não sabe.

## Como pedir uma revisão que funciona

Um pedido de revisão tem quatro partes: momento, pessoas, material e pergunta. A maioria dos pedidos ruins falha na pergunta.

### Momento: cedo, e mais de uma vez

Duas revisões costumam bastar para uma decisão média. A primeira, de **direção**, quando você tem uma página: o problema, as premissas, duas ou três alternativas e a que você prefere. A pergunta dela é "estou resolvendo o problema certo, do jeito certo, com as premissas certas?". A segunda, de **detalhe**, quando o desenho está escolhido: modelo de dados, falhas, operação, custo. Quem pula a primeira descobre na segunda que a direção estava errada, como a engenheira da cena do começo.

### Pessoas: quem é afetado, quem sabe, quem opera

O advice process dá a lista: quem será afetado de forma significativa e quem tem experiência no assunto. Eu acrescentaria duas pessoas. Alguém que vai operar o sistema às três da manhã, porque ela pensa em como aquilo quebra e em como se descobre que quebrou. E um cético declarado, alguém de quem você espera discordância; um revisor que sempre concorda com você é um espelho, não um revisor. Duas a quatro pessoas, cada uma sabendo o que se espera dela, valem mais que um convite aberto para o time inteiro.

### Material: o suficiente para atacar

O revisor precisa de: o problema numa frase, os números que importam, as premissas listadas, o fluxo de um pedido pelo desenho, as alternativas descartadas com o motivo e a lista do que já está decidido e do que está aberto. Separar decidido de aberto poupa todo mundo: ninguém gasta energia rediscutindo o que você não pretende mudar, e a crítica vai para onde ainda faz diferença.

### Pergunta: específica, e que convide a derrubar

"Dá uma olhada?" produz comentários de estilo, de nomes, de formatação, porque é o que dá para comentar sem esforço. Perguntas específicas produzem crítica de desenho. As que mais rendem, na minha leitura, convidam o revisor a derrubar algo:

- Qual destas premissas você não compraria?
- O que quebra primeiro se o volume for dez vezes maior?
- Se você fosse operar isto, o que te acordaria de madrugada, e como você saberia antes do cliente?
- Que alternativa mais simples eu descartei cedo demais?
- O que aqui vai ser caro de mudar daqui a dois anos?

### Pedidos ruins e bons

Exemplos inventados, para comparar.

> **Ruim:** "Pessoal, subi o doc da migração da cobrança. Quem puder dar uma olhada, agradeço."

Ninguém sabe o que olhar, até quando, nem se a opinião vai mudar alguma coisa. Quem responder vai comentar o que for mais fácil.

> **Bom:** "Ana, Bruno: preciso de 30 minutos de vocês até quinta. É uma página sobre a migração da cobrança, ainda no rascunho. Ana, a premissa que mais me preocupa é a da seção 2: estou supondo que os eventos de pagamento chegam em ordem por cliente. Vocês garantem isso? Bruno, como você já operou o serviço antigo: o que eu estou esquecendo na virada? Já decidi manter o banco atual; está em aberto se a migração é por cliente ou por lote."

Prazo, pessoas nomeadas, cada uma com uma pergunta que só ela responde bem, a premissa mais frágil exposta de propósito, e a fronteira entre decidido e aberto.

> **Ruim, disfarçado de bom:** "Segue o desenho final para aprovação até amanhã."

Esse é o mais traiçoeiro, porque parece um bom pedido. Tem prazo e destinatário, mas a palavra "final" e a palavra "aprovação" dizem ao revisor que a crítica chegou tarde e não é bem-vinda. O que se recebe é um carimbo, ou um conflito.

## Receber crítica

O primeiro reflexo diante de uma crítica é explicar por que ela não se aplica. Vale segurar esse reflexo por um minuto e fazer outra coisa: perguntar até entender. "Em que cenário você vê isso quebrando?" rende mais que qualquer defesa, porque transforma uma objeção vaga num caso concreto, e casos concretos se resolvem.

Depois, classifique o que ouviu. Uma crítica costuma ser de um de três tipos: um **fato novo** (o revisor sabe algo do ecossistema que você não sabia), uma **premissa diferente** (vocês supõem coisas diferentes sobre carga, prioridade ou risco) ou uma **preferência** (outro jeito igualmente válido). Fato novo muda o desenho. Premissa diferente pede que vocês descubram qual está certa, de preferência com um número. Preferência você pode agradecer e não seguir, dizendo por quê.

Não seguir é legítimo. É o ponto do advice process: você tem a obrigação de ouvir e registrar, não de obedecer. O que não é legítimo é ignorar em silêncio. Responda cada ponto relevante com a decisão e o motivo, mesmo que seja "mantive X porque Y". O revisor que vê a própria crítica respondida, aceita ou não, revisa de novo da próxima vez. O que vê a crítica sumir, não.

E agradeça o achado que doeu. Não por educação, mas porque ele foi o mais barato que você vai ter: custou uma conversa agora em vez de um incidente depois.

## Dar crítica à solução sem atacar a pessoa

O guia de revisão de código do Google tem a melhor regra curta que conheço sobre isso: comentar sempre sobre o código e nunca sobre o desenvolvedor. O [exemplo deles](https://google.github.io/eng-practices/review/reviewer/comments.html) é bom de reler. A versão ruim: "Why did you use threads here when there's obviously no benefit to be gained from concurrency?". A versão boa diz que o modelo de concorrência acrescenta complexidade sem ganho de desempenho visível e, por isso, sugere uma única thread. O guia também pede que você explique o motivo do comentário.

Repare no que muda. A versão ruim tem "você" como sujeito, uma pergunta que não é pergunta e um "obviamente" que acusa. A versão boa tem o código como sujeito, uma consequência e uma proposta. Em desenho, a tradução é direta:

- Em vez de "por que você colocou uma fila aqui?", diga "a fila acrescenta um ponto de falha e atraso; não vejo no requisito o pico que a justificaria. Qual é o volume esperado?".
- Em vez de "isso não escala", diga "com 2.300 gravações por segundo no pico, este banco único fica perto do limite que medimos no ano passado. Vale ter o plano de particionamento escrito, mesmo que não seja feito agora".
- Em vez de "eu faria diferente", diga qual alternativa, o que ela ganha e o que ela perde.

Duas práticas ajudam ainda mais. **Diga o peso do comentário:** "isto bloqueia", "isto eu mudaria" e "isto é gosto meu" são três coisas diferentes, e o autor não tem como adivinhar qual é qual. **Pergunte de verdade quando não souber:** pergunta genuína ("o que acontece se o consumidor cair no meio?") ensina os dois lados; pergunta retórica, em que você já tem a resposta e quer que o autor se exponha, é ataque com ponto de interrogação.

E elogie o que é bom, com a mesma especificidade da crítica. "Gostei" não ensina nada. "A escolha de usar o id da corrida como chave única fecha a duplicação sem coordenação extra" ensina ao autor o que repetir.

## A mesma habilidade que a entrevista avalia

Volte à entrevista com essas lentes. O entrevistador desafia uma premissa: isso é um revisor fazendo uma crítica. Alex Xu recomenda, no desenho geral, apresentar uma primeira versão e pedir feedback, tratar o entrevistador como colega de time e "Ask for feedback early and often" (peça feedback cedo e com frequência). No [primeiro artigo](/blog/o-que-a-entrevista-de-system-design-avalia/), o sinal de sênior mais fácil de treinar era apontar as fraquezas do próprio desenho antes que alguém aponte. Isso é pedir revisão de si mesmo, em voz alta.

Outra cena inventada, com o mesmo desafio para dois candidatos: "esse cache na frente do histórico, você precisa mesmo dele?".

> **Defensiva:** "Preciso, cache sempre ajuda na latência, e é uma prática padrão. Se der problema de consistência a gente invalida."

> **Aberta:** "Boa provocação. Eu pus por hábito, não por número. O histórico é lido quando o passageiro abre o app, talvez algumas vezes por mês; com o índice por passageiro, a consulta no banco já fica em poucos milissegundos. Tiro o cache e anoto como pendência: volto nele se a leitura de histórico aparecer como gargalo."

A segunda candidata retirou uma peça do próprio desenho diante do entrevistador. Para quem tem medo de crítica, isso parece perder pontos. Na minha leitura, é o contrário: ela mostrou que distingue hábito de necessidade, que decide por número e que o desenho não é extensão do ego dela. É exatamente o comportamento que você quer num colega na revisão de arquitetura, e o entrevistador sabe disso.

O caminho inverso também vale. Quem pratica pedir revisão no trabalho chega à entrevista com a musculatura pronta: está acostumado a expor premissas, ouvir o desafio sem se defender e decidir de novo em voz alta.

## Como falha

Na entrevista:

- **O relógio vence:** um aprofundamento longo demais e nada fechado. Os marcos de tempo existem para isso.
- **Inventário no lugar de narrativa:** componentes listados sem o pedido que passa por eles.
- **Quadro sem coluna de decisões:** no fechamento, não há o que recapitular, e o entrevistador reconstrói de memória o que você decidiu.
- **Monólogo:** competência sem espaço para a sondagem, e o sinal que o entrevistador queria observar não aparece.
- **Defesa de cada peça:** tratar todo desafio como ataque e nunca mudar nada.

No trabalho:

- **Revisão como carimbo:** o desenho chega "final, para aprovação", e a revisão vira ritual sem efeito.
- **Revisão tarde demais:** a crítica certa chega quando mudar custa semanas.
- **Pedido vago:** "dá uma olhada" gera comentários de estilo, e o problema de desenho passa.
- **Revisor que redesenha:** em vez de criticar a solução, propõe a dele inteira, por gosto. O autor perde a autoria e, na próxima vez, não pede.
- **Crítica sem resposta:** os comentários somem sem decisão registrada, e o revisor para de revisar.
- **Consenso como exigência:** toda objeção precisa ser vencida antes de seguir, e a decisão nunca sai. O advice process corta isso separando conselho de decisão.

## Do tamanho do seu problema

Aqui não há ferramenta nem tabela de preços: o custo de uma revisão é tempo de pessoas. As contas abaixo são ilustrativas.

**A opção mais simples:** uma página e uma conversa de 20 a 30 minutos com uma ou duas pessoas escolhidas, antes de começar a construir. Somando todos, custa umas duas a três horas de trabalho: cerca de uma hora para escrever a página e meia hora de cada pessoa. Compare com as três semanas de retrabalho da cena do começo. Resolve a maioria das decisões do dia a dia, as fáceis de desfazer.

**A opção de escala:** revisão de arquitetura formal ou um fórum recorrente, como o *architecture advisory forum* do texto de Harmel-Law, um encontro semanal de uma hora em que decisões são apresentadas e quem participa só pode oferecer conselho: o fórum não aprova nada, a decisão continua com quem a propôs. Seis pessoas por uma hora, mais umas quatro horas de preparo do autor, se o fórum tratar uma decisão por semana, dão umas dez horas de trabalho por decisão. Um fórum semanal custa isso toda semana, para o grupo inteiro.

**O sinal de troca:** suba da conversa para a revisão formal quando a decisão for difícil de desfazer (modelo de dados compartilhado, contrato de API pública), afetar outros times, mexer com dinheiro ou dados de cliente, ou quando você perceber que a mesma discussão está acontecendo em vários documentos. E desça quando a revisão formal virar fila: se decisões pequenas esperam uma semana pelo fórum, o fórum está pegando o que deveria ser conversa.

## Como decidir (visão staff)

O sênior pede revisão bem. O staff faz o time pedir.

**Pede revisão do próprio desenho em público, e cedo.** Quando a pessoa mais experiente do grupo mostra um rascunho feio e diz "a premissa que mais me preocupa é esta, me ajudem a derrubar", ela muda o custo de imagem de pedir revisão para todo mundo. Edmondson descreve a segurança psicológica como algo do time, não do indivíduo; quem tem senioridade é quem mais consegue movê-la.

**Separa conselho de decisão, explicitamente.** Diz quem decide, até quando, e que conselho não é veto. Isso tira o peso do revisor (ele não precisa vencer a discussão) e do autor (ele não precisa agradar todo mundo).

**Revisa a solução e protege a pessoa.** Na revisão dos outros, segue a regra do Google à risca, dá o peso de cada comentário e, quando um revisor ataca a pessoa em vez da solução, corrige na hora, em público, com calma. Um ataque que passa sem correção ensina a sala inteira a não pedir revisão.

**Cuida da pergunta, não só da resposta.** Ensina o time a pedir com momento, pessoas, material e pergunta. Um pedido de revisão bem feito é uma habilidade que se ensina com exemplos, como os deste artigo.

**Lê o ambiente antes de cobrar coragem.** Se as pessoas não pedem revisão, a primeira pergunta do staff não é "por que elas têm medo?", é "o que aconteceu da última vez que alguém pediu?". Às vezes o medo é a leitura correta de um ambiente que pune, e aí o trabalho é mudar o ambiente, não cobrar coragem de quem está nele.

Uma ressalva honesta sobre as fontes: os estudos citados (efeito IKEA, revisão de código na Microsoft, segurança psicológica) medem coisas próximas, não a revisão de desenho em si. Não conheço estudo com dados sobre revisão de design docs. O resto é prática pública de empresas e leitura minha.

## Para treinar

**Os marcos.** Na próxima simulação de entrevista, escreva os marcos (10, 20, 35, 40 minutos) num canto e peça a quem treina com você que anote onde você estava em cada um.

**A coluna da direita.** Refaça um desenho seu com as três zonas. Se a coluna de decisões ficar vazia, você desenhou caixas, não decisões.

**O pedido.** Pegue o próximo documento que você ia mandar com "dá uma olhada" e reescreva o pedido com prazo, pessoas nomeadas, uma pergunta para cada uma e a premissa mais frágil exposta.

**A peça que sai.** Num desenho seu, ache uma peça que está lá por hábito e não por número. Diga em voz alta por que ela sai, ou escreva o número que a justifica.

## Para aprofundar

- [Quote Investigator: If I Had Six Hours to Chop Down a Tree (2014)](https://quoteinvestigator.com/2014/03/29/sharp-axe/)
- [Steve Crocker: a origem dos RFCs, no RFC 1000](https://www.rfc-editor.org/rfc/rfc1000.txt)
- [Andrew Harmel-Law: Scaling the Practice of Architecture, Conversationally](https://martinfowler.com/articles/scaling-architecture-conversationally.html)
- [Google Engineering Practices: How to write code review comments](https://google.github.io/eng-practices/review/reviewer/comments.html)
- [Alberto Bacchelli e Christian Bird: Expectations, Outcomes, and Challenges of Modern Code Review (2013)](https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/)
- [Amy Edmondson: Psychological Safety and Learning Behavior in Work Teams (1999)](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Performance/Edmondson%20Psychological%20safety.pdf)
- [Alex Xu: A Framework for System Design Interviews (ByteByteGo)](https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews)
- [Michael Norton, Daniel Mochon e Dan Ariely: The IKEA Effect, When Labor Leads to Love (2012)](https://dash.harvard.edu/handle/1/12136084)
- [Hello Interview: Delivery Framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery)
