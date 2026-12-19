---
title: 'Influência sem autoridade'
description: 'O staff precisa mover decisões em times que não lidera. De onde vem essa influência, por que ela se ganha antes da reunião, e onde ela vira manipulação.'
date: 2026-12-19
tags: ['Carreira', 'Staff Engineering', 'Liderança']
series: engenharia-staff-hoje
draft: true
---

Um exemplo hipotético, de um tipo que muitos staffs reconhecem. Você passou três semanas num documento propondo que todos os serviços publiquem eventos com um esquema versionado, guardado num registro central. O problema está bem descrito, as alternativas estão lá, a posição também. Na reunião de decisão, a líder do time de plataforma pergunta quem vai operar o registro, porque ela não tem gente para isso. O gerente de produto de um dos times diz que o trimestre já está fechado. Um engenheiro antigo lembra que algo parecido foi tentado dois anos atrás e morreu. A reunião termina com "vamos amadurecer a ideia". Ninguém disse não. A decisão simplesmente não aconteceu.

O documento estava certo. O que faltou não cabia nele.

[Escrever para decidir](/blog/escrever-para-decidir/) terminou com uma pergunta: como fazer o documento ser lido e levado a sério sem ter autoridade sobre quem lê. Este artigo responde, e a resposta tem uma parte incômoda para quem gosta de ganhar discussões. **A decisão que depende de influência se ganha antes da reunião e se mantém depois dela.** A reunião é onde se confirma o que já foi conversado. Quem tenta convencer a sala ali, pela primeira vez, já chegou tarde.

## Por que o staff não manda, e por que isso não é um defeito

O staff costuma ser um cargo de contribuição individual, sem subordinados diretos. Os times que ele precisa mover têm gestores, metas e um planejamento que não foi feito por ele. Mesmo assim, é dele a expectativa de que a mudança que atravessa três times aconteça.

Will Larson, em [Staying aligned with authority](https://staffeng.com/guides/staying-aligned-with-authority/), descreve de onde vem o pouco de autoridade que existe: ela é emprestada por uma autoridade maior da organização, em geral o seu gestor, e só se mantém enquanto você segue alinhado com quem a emprestou. A regra que ele tira daí é curta: nunca surpreenda o seu gestor. Discuti o lado de carreira disso em [Alinhamento de expectativas](/blog/alinhamento-de-expectativas/). Aqui o ponto é outro: o mandato do staff é emprestado, e por isso ele precisa de outra coisa para mover decisões.

Há um paradoxo no caminho. O cargo dá peso à palavra. Tanya Reilly, num [trecho de *The Staff Engineer's Path*](https://newsletter.pragmaticengineer.com/p/the-staff-engineers-path), conta que as ideias do staff passam a ser consideradas mais críveis e que as pessoas deixam de esperar orientação para passar a procurá-la nele; alguém a aconselhou a não pensar em voz alta, porque uma ideia pela metade dita pelo staff vira projeto. Esse peso parece autoridade, mas não é: ele faz a sala ouvir, não faz os times mudarem o planejamento. E, se usado para encerrar discussão, ele se gasta.

Allan Cohen e David Bradford escreveram o livro que deu nome ao tema, *Influence Without Authority* (1990). No [artigo em que resumem o modelo](https://depts.washington.edu/edgh/namibia-lio/files/influence_article_j_org_excellence.pdf), de 2005, partem de uma constatação simples: quando você não pode mandar, precisa de algo que o outro valorize. Eles chamam isso de moedas, e lembram que dinheiro é só uma delas, e que muita moeda você já tem sem pedir licença a ninguém: ajuda numa tarefa, informação que o outro não tem, reconhecimento, respeito.

Um contraponto, antes de seguir. Uma newsletter de praticante, a [Critical Path](https://buttondown.com/critical-path/archive/stop-chasing-influence-without-authority-design/), argumenta que "influência sem autoridade" virou um jeito de conviver com decisões que ninguém é dono de tomar: o engenheiro monta coalizão, de novo e de novo, para uma decisão que a organização nunca atribuiu a alguém. A proposta dela é nomear primeiro quem decide. O argumento é bom, e é o mesmo que atravessa [Liderança técnica dentro do time](/blog/lideranca-tecnica-no-time/): separar quem desenha, quem decide e quem responde. Na minha leitura, as duas coisas se completam. Saber quem decide vem primeiro. A influência é o que move quem decide e, principalmente, quem vai ter de executar a decisão depois dela.

Um caso público mostra o custo de não ter esse desenho. Em julho de 2018, depois da discussão longa e dura em torno da PEP 572 (a proposta que levou o operador `:=` ao Python), Guido van Rossum, criador da linguagem e até ali o árbitro final das propostas, [anunciou que saía do papel](https://mail.python.org/pipermail/python-committers/2018-July/005664.html): escreveu que nunca mais queria ter de lutar tanto por uma PEP e que estava cansado. Não indicou sucessor; deixou aos desenvolvedores do núcleo decidir como as propostas passariam a ser decididas. A resposta veio em dezembro do mesmo ano, com a [PEP 8016](https://peps.python.org/pep-8016/), aprovada por voto: um conselho de cinco pessoas, que prefere buscar consenso a votar, mas tem regra de voto quando precisa. Guido tinha autoridade formal, e mesmo assim a decisão saiu cara para ele; a comunidade não respondeu pedindo mais persuasão, respondeu desenhando quem decide.

## De onde vem a influência

Influência não aparece na hora em que você precisa. Ela é um saldo, acumulado antes e gasto depois. Cohen e Bradford usam essa imagem: uma boa reputação funciona como um depósito feito para os dias de chuva. Seis fontes alimentam esse saldo, e cada uma se perde de um jeito.

| Fonte | Como se constrói | Como se perde |
|---|---|---|
| Credibilidade técnica | Acertar de forma verificável, admitir quando errou | Opinar sobre tudo, nunca rever posição |
| Entender o outro lado | Saber como o outro é medido e o que perde com a sua proposta | Tratar objeção como má vontade |
| Evidência | Dado que o outro pode conferir sozinho | Número que só você sabe de onde saiu |
| Escrita | Documento que funciona sem você na sala | Volume no lugar de posição |
| Relação | Ajudar antes de precisar de ajuda | Só aparecer quando quer algo |
| Patrocínio | Alguém com mandato que fala pelo seu trabalho | Surpreender quem te patrocina |

### Credibilidade técnica que se pode conferir

O saldo mais óbvio é o histórico: as previsões que você fez e que se cumpriram, o incidente que você ajudou a resolver, o desenho que aguentou o crescimento. Mas há um detalhe que separa credibilidade de fama. Larson, em [Learn to never be wrong](https://staffeng.com/guides/learn-to-never-be-wrong/), descreve a pessoa que quase sempre está certa, "mas certa de um jeito que tira o ar da sala". Ela ganha as discussões e perde as pessoas. A alternativa que ele propõe: fazer três boas perguntas antes de dar a sua opinião, porque a pergunta livra quem responde da obrigação de defender uma posição.

E admitir erro faz parte do saldo, não sai dele. O mesmo trecho de Reilly cita Ross Donaldson: ser staff não te isenta de estar errado, e por isso pede cuidado com o que se diz. Na minha leitura, quem nunca muda de ideia em público ensina aos outros que discutir com ele é inútil, e aí a concordância que recebe deixa de significar alguma coisa.

### Entender o que o outro lado ganha e perde

Este é o passo que Cohen e Bradford tratam com mais cuidado, e um dos mais fáceis de pular. Antes de pedir, diagnostique o mundo do outro: como ele é medido, o que o gestor dele espera, em que ponto da carreira está. Essas forças, dizem os autores, costumam pesar mais no que a pessoa quer do que a personalidade dela. O ganho do diagnóstico vai além da tática: ele evita que você explique a resistência como defeito de caráter.

Volte ao exemplo do começo. A líder de plataforma não era contra esquemas versionados. Ela é cobrada por estabilidade e está sem gente; a proposta, do jeito que estava, dava a ela um sistema novo para operar e nenhum recurso. O gerente de produto é cobrado pelo que foi prometido no trimestre. O engenheiro antigo carrega a memória de uma tentativa que falhou, e talvez saiba por que falhou. Nenhum dos três precisava ser convencido de que a ideia era boa. Cada um precisava de uma resposta para o que perdia com ela.

Cohen e Bradford fazem uma pergunta que vale colar no monitor: você prefere ter razão ou ser eficaz? Se o seu objetivo secreto é que o outro admita que estava errado, você está comprando a vitória errada.

### Evidência que o outro pode conferir

A evidência mais forte é a que o outro pode checar sem depender de você. Um número que só você sabe de onde saiu pede confiança; uma consulta que qualquer um roda, um protótipo que qualquer um abre, um incidente com o pós-incidente publicado, pedem só atenção.

Isso se liga ao que discuti em [Decidir sob incerteza](/blog/decidir-sob-incerteza/): separar o que dá para descobrir barato do que é aposta. No exemplo dos eventos, contar quantos incidentes do último semestre vieram de mudança de formato de evento que quebrou um consumidor transforma "acho que isso dá problema" em algo que a líder de plataforma pode conferir no próprio histórico. E se o número for pequeno, isso também é informação: talvez a proposta não valha o custo agora.

### Escrita e relação

A escrita já tem artigo próprio, [Escrever para decidir](/blog/escrever-para-decidir/), e não vou repetir como montar o documento. O que interessa aqui é o que ele faz pela influência. Primeiro, ele leva o seu argumento às salas em que você não está: a reunião de planejamento do outro time, a conversa do seu patrocinador com a diretoria. Segundo, ele é a prova de que você ouviu. Um documento que tem uma seção dizendo com quem você conversou e o que mudou por causa de cada conversa mostra a cada leitor que a objeção dele chegou ao texto. É a ponte com o trabalho prévio, que vem adiante: a conversa individual leva a objeção até o documento, e o documento devolve a resposta a todos ao mesmo tempo. O que gasta esse crédito é o oposto, o volume no lugar da posição, que [o mesmo artigo](/blog/escrever-para-decidir/#como-falha) lista entre as falhas.

A relação é fácil de negligenciar porque não parece trabalho. Cohen e Bradford são diretos: faça relações antes de precisar delas. Quando a relação está estremecida, é preciso primeiro consertá-la, e só depois dá para conversar sobre a tarefa. Larson, em [Getting in the room](https://staffeng.com/guides/getting-in-the-room/), descreve como se entra nos lugares onde as decisões acontecem: trazendo algo que a sala ainda não tem, chegando preparado e aceitando tarefas sem glamour, como tomar notas. E em [To lead, you have to follow](https://staffeng.com/guides/to-lead-follow/) ele acrescenta o lado menos lembrado: apoie rápido a iniciativa de outros líderes, e deixe que liderem quando a sua discordância for pequena. A pergunta que ele propõe para saber se vale brigar: isto vai importar daqui a seis meses?

Quem só aparece quando precisa de algo é lido como quem só aparece quando precisa de algo.

### Patrocínio

Por fim, alguém com mandato que fala pelo seu trabalho. Larson, em [Find your sponsor](https://staffeng.com/guides/find-your-sponsor/), define o patrocinador como quem defende o seu trabalho nos fóruns em que se decide e se disputa recurso, e diz que, na promoção a staff, ele quase sempre precisa ser o gestor direto. Para mover uma decisão entre times, o patrocinador é quem consegue dizer, na reunião de planejamento a que você não vai, que aquilo vale o trimestre de três equipes. O patrocínio como peça de carreira fica para *Carreira Staff+ e Principal*, mais adiante na série.

## O trabalho antes da reunião

A palavra japonesa *nemawashi* descreve o trabalho prévio. Segundo a [revista da Toyota no Reino Unido](https://mag.toyota.co.uk/nemawashi), ela quer dizer, ao pé da letra, "dar a volta nas raízes": cavar em torno das raízes de uma árvore para prepará-la antes do transplante. Na empresa, é o primeiro passo de uma decisão: conversar com as pessoas afetadas, ouvir e construir acordo antes da mudança formal. Há quem chame o mesmo movimento, em inglês, de *pre-wiring*, deixar a fiação pronta antes de ligar.

Larson cita a palavra em [Present to executives](https://staffeng.com/guides/present-to-executives/) e diz que conversar com os interessados antes da reunião é extremamente eficaz para reduzir surpresas. Ele acrescenta uma premissa que muda o jeito de se preparar: assuma que não haverá uma segunda discussão antes da decisão. Se só há uma chance, a hora de descobrir a objeção da líder de plataforma não é na frente de todo mundo.

Na prática, o trabalho prévio pede uma ordem. Esta é a que eu usaria como ponto de partida (sugestão minha, não de uma fonte):

1. **Quem te empresta o mandato.** O seu gestor, e o patrocinador se for outra pessoa, antes de todos. É a regra de Larson de não surpreender quem sustenta você.
2. **Quem paga o custo.** Os times que vão migrar, operar ou adiar outra coisa. São eles que sabem o que a proposta tira deles.
3. **Quem tem memória.** Quem viu a tentativa anterior, quem construiu o sistema que vai mudar. A objeção dele costuma ter informação que ninguém mais na sala tem, como discuti em [Conversas difíceis, parte 2](/blog/conversas-dificeis-parte-2/).
4. **Quem decide.** Você já sabe quem é, porque essa pergunta vem antes de tudo; aqui é a conversa com ele, com o mapa das objeções na mão e a proposta já mudada por elas.

O conteúdo de cada conversa importa mais que a ordem. O objetivo não é vender, é descobrir. Leve o rascunho e pergunte: o que faria isto ser uma má ideia para o seu time? O que você precisaria para isto caber no seu trimestre? Larson tem uma formulação útil para a conversa com executivos que me parece valer para qualquer pessoa: vá para entender as prioridades e as restrições do outro, não para mudar a cabeça dele, e adapte o plano a elas.

No exemplo dos eventos, uma rodada assim teria mudado a proposta antes da reunião. Talvez o registro de esquemas começasse num serviço gerenciado, para não cair na conta do time de plataforma. Talvez a migração entrasse só para eventos novos neste trimestre, e os antigos migrassem quando fossem tocados por outra razão. Talvez o engenheiro antigo contasse que a tentativa anterior morreu porque ninguém atualizou os consumidores, e isso virasse um item do plano. A reunião passaria a ser o lugar onde se confirma uma proposta que já incorporou as objeções, e onde a divergência que sobrou fica clara e nomeada.

### O lado escuro do trabalho prévio

A mesma prática que reduz surpresa pode virar acordo de bastidor. Se as conversas individuais decidem tudo e a reunião vira teatro, quem não foi consultado descobre que a decisão foi tomada sem ele, e com razão se sente excluído. O time aprende que o que importa é ter acesso às conversas certas, não ter o melhor argumento.

A defesa é transparência sobre o próprio processo. O documento registra com quem você conversou e o que mudou por causa de cada conversa. A reunião começa dizendo isso. E vale o segundo teste da seção sobre manipulação, adiante. Se a líder de plataforma ouviu que o registro seria gerenciado e o time de produto ouviu que ele seria construído em casa, você não fez trabalho prévio, fez duas promessas incompatíveis.

Duas condições também limitam o método. Ele só ouve objeções reais onde falar é seguro: num time sem o que Amy Edmondson definiu, para equipes, como [segurança psicológica](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Performance/Edmondson%20Psychological%20safety.pdf) (o conceito está explicado em [Conversas difíceis, parte 2](/blog/conversas-dificeis-parte-2/)), a conversa individual com o staff corre o risco de colher concordância educada, não informação. E ele custa tempo: para uma decisão fácil de desfazer, uma porta de duas vias, uma rodada de conversas individuais é processo pesado no lugar errado. Decida e avise.

## Discordar e se comprometer, quando quem perde é você

A expressão *disagree and commit* já apareceu em [Decidir sob incerteza](/blog/decidir-sob-incerteza/), com as condições para funcionar: a discordância foi ouvida, há um decisor e um prazo, e o compromisso é real. Aqui interessa o lado de quem não ganhou, porque é onde o staff mais testa a própria influência.

O princípio, como a Amazon o escreve nos seus [princípios de liderança](https://www.aboutamazon.com/about-us/leadership-principles), tem duas metades. A primeira: líderes têm a obrigação de desafiar com respeito as decisões de que discordam, mesmo quando isso é desconfortável ou cansativo, e não cedem em nome da harmonia do grupo. A segunda: uma vez tomada a decisão, se comprometem por inteiro. Quem pratica só a segunda metade está concordando por medo. Quem pratica só a primeira está atrapalhando.

Para o staff, o compromisso tem um peso a mais: o time observa como ele perde. Se ele perde e passa a executar com má vontade, entregando exatamente o pedido e nada além (o que em inglês se chama *malicious compliance*), ou se comenta no corredor que avisou, ele ensina que discordar e se comprometer é só a primeira metade. E queima o saldo que precisaria na próxima decisão.

O limite do compromisso é o que mais se confunde. Comprometer-se com a decisão não é se comprometer a ignorar fatos novos. Se o risco que você apontou se materializa, você traz o dado e pede para reabrir, com a mesma evidência que pediria a qualquer um, sem "eu avisei". Larson lembra, no guia para apresentar a executivos, que não existe decisão permanente. Daí, na minha leitura, uma decisão de que você discordou pode ser revista quando a informação mudar. E há uma linha que nenhum compromisso cruza: risco à segurança de quem usa o sistema, a dado pessoal, à lei. Aí não se discorda e se compromete. Se escala.

## Quando escalar, e como

Escalar tem fama de fracasso, como se levar o desacordo a quem está acima fosse admitir que você não deu conta. A carta de Jeff Bezos aos acionistas de [2016](https://www.sec.gov/Archives/edgar/data/1018724/000119312517120198/d373368dex991.htm) diz o contrário, como já citei em [Decidir sob incerteza](/blog/decidir-sob-incerteza/): quando dois times têm objetivos de fundo diferentes, nenhuma quantidade de reunião resolve, e sem escalar a decisão sai para quem tem mais fôlego. A recomendação é reconhecer o desalinhamento real cedo e escalar logo.

O blog pessoal de Andrew Bosworth, hoje executivo da Meta, defende o mesmo num texto de 2019 chamado [Escalate Early](https://boz.com/articles/escalate-early): conflito adiado vira conflito que bloqueia. Ele conta, pela própria experiência e sem apresentar dados, já ter visto times se entrincheirarem nas suas posições em apenas uma semana.

O como importa tanto quanto o quando. Fred Kofman, que foi executivo do LinkedIn, descreve no [HuffPost](https://huffpost.com/entry/how-to-resolve-organizati_b_8171242) a escalada limpa: as duas partes vão juntas a quem está acima, com uma narrativa e um objetivo em comum; cada uma defende o próprio ponto respeitando o da outra; e as duas podem propor saídas que dependem de restrições que só quem está acima pode relaxar. A diferença para a escalada feita escondido é a que discuti em [Conversas difíceis, parte 2](/blog/conversas-dificeis-parte-2/): a outra parte sabe, e está junto.

Uma forma concreta, sugestão minha: uma página escrita em conjunto, com a decisão que precisa ser tomada, as opções, o melhor argumento de cada lado escrito de um jeito que o outro lado assine como justo, e o que cada opção custa. Se vocês não conseguem concordar nem sobre a descrição do desacordo, isso já é informação para quem vai decidir. E escale para a pessoa mais próxima que tem autoridade sobre os dois lados, não para a mais alta que você conhece.

Larson acrescenta, em [Learn to never be wrong](https://staffeng.com/guides/learn-to-never-be-wrong/), que se a sala não está pronta, não se força: forma-se um grupo menor para aprofundar ou se escala para fora da sala. Escalar é uma das saídas legítimas, não a última humilhação.

Quando não escalar: como primeiro recurso, antes de ter tentado entender o outro lado; para ganhar uma discussão que você perderia no mérito; e em decisões reversíveis e pequenas, que custam menos errar do que subir.

## Influência ou manipulação

A fronteira importa porque as técnicas se parecem. As duas tentam mudar o que o outro faz. A filosofia oferece um critério útil. O verbete sobre [ética da manipulação](https://plato.stanford.edu/entries/ethics-manipulation/) da Stanford Encyclopedia of Philosophy separa a persuasão racional, que dá razões ao outro, da manipulação, que costuma ser explicada de três jeitos: ela contorna o julgamento do outro, muitas vezes sem que ele perceba; ela engana, induzindo uma crença falsa ou uma emoção fora de lugar; ou ela pressiona, num ponto entre o argumento e a coerção.

Daí saem três perguntas práticas, síntese minha:

1. **Funcionaria se o outro soubesse exatamente o que você está fazendo?** Mostrar o dado que ele pode conferir funciona às claras. Criar urgência artificial ("se não decidirmos hoje, perdemos a janela") só funciona escondido.
2. **Você contaria a cada pessoa o que contou às outras?** Trabalho prévio é ouvir cada um; manipulação é prometer a cada um o que ele quer ouvir.
3. **O custo está na mesa?** Uma proposta que esconde o próprio custo, mostrando só a métrica que a favorece, não foi analisada; foi vendida.

Em engenharia, os exemplos têm cara conhecida, todos ilustrativos: inflar o risco sem dado ("isso vai cair na próxima data de pico") para apressar uma decisão; dizer que "todo mundo já concordou" quando duas pessoas concordaram; trocar apoio numa decisão técnica por apoio em outra, sem relação com o mérito de nenhuma das duas.

Há quem chegue a esse terreno pelo livro mais popular sobre o tema, *Influence*, de Robert Cialdini, que descreve princípios como reciprocidade, escassez, autoridade, consistência, simpatia e prova social. A própria [empresa do autor](https://www.influenceatwork.com/7-principles-of-persuasion/) insiste no uso ético. Dois cuidados para quem leva isso ao trabalho. O primeiro é que efeitos medidos num contexto nem sempre se repetem em outro: o estudo famoso de Goldstein, Cialdini e Griskevicius (2008), em que hóspedes de hotel reutilizavam mais toalhas ao saber que a maioria dos hóspedes fazia isso, foi [repetido em dois hotéis na Alemanha](https://pmc.ncbi.nlm.nih.gov/articles/PMC4118982) por Bohner e Schlüter (2014). As duas mensagens ganharam de não ter cartão nenhum, mas a mensagem sobre o que os outros faziam não funcionou melhor que a mensagem ambiental comum; no segundo hotel, a comum foi melhor (93,3% contra 76,5% de reutilização). Isso não derruba o livro, mas é um aviso contra tratar técnicas como alavancas garantidas. O segundo cuidado é mais importante. Num hotel, o hóspede não volta a encontrar quem escreveu o cartão; no trabalho, você vai precisar das mesmas pessoas na próxima decisão. Cohen e Bradford dizem que o comportamento maquiavélico funciona por pouco tempo e acaba criando inimigos. Para o staff, cuja influência é quase toda credibilidade, a técnica descoberta custa justamente o ativo que ele mais precisa.

## Como falha

- **Influência por desgaste.** Sinal: o assunto volta em toda reunião até os outros cederem, e a decisão sai porque as pessoas cansaram, não porque mudaram de ideia. É o "você me venceu pelo cansaço" de Bezos, e quem vence assim recebe execução de má vontade.
- **Ganhar a discussão e perder a relação.** Sinal: você saiu da reunião com a decisão e a outra pessoa saiu sem vontade de trabalhar com você de novo. Cohen e Bradford chamam isso de vencer a batalha e perder a guerra. O trecho de Reilly cita John Allspaw: o quanto os outros querem trabalhar com você indica o quanto você vai ter sucesso.
- **Depender de uma pessoa só.** Sinal: toda a sua capacidade de mover decisões passa por um aliado ou por um patrocinador. Ele muda de área, e as suas iniciativas morrem junto. O inverso também é falha: a organização depende de você para empurrar toda mudança, e nada anda quando você tira férias.
- **Falar "como staff" para encerrar.** Sinal: "confia em mim, já vi isso antes" no lugar do argumento, ou o título invocado para acabar com a discussão. Pode funcionar uma vez. Depois, o time aprende que questionar o staff é inútil, as propostas dele param de ser revisadas de verdade, e os erros dele passam sem ninguém pegar. É o peso da palavra, descrito por Reilly, usado como se fosse mandato.
- **Bastidor no lugar de trabalho prévio.** Sinal: a reunião não muda nada porque tudo foi resolvido antes, e quem não estava nas conversas descobre a decisão pronta.
- **Influência no lugar de dono.** Sinal: você constrói apoio decisão após decisão, e a mesma questão volta toda semana porque ninguém tem o direito de fechá-la. O movimento certo era perguntar quem decide, como propõe a *Critical Path*.

## O que muda por nível

O **sênior com escopo de time** influencia dentro do próprio time e dos vizinhos imediatos. Faz as conversas individuais antes de levar a proposta, traz evidência que os outros podem conferir e pratica perder bem.

O **staff** influencia times que não conhece bem, gestores e às vezes a liderança. O saldo dele precisa existir antes, em lugares onde ainda não precisa de nada. Ele escolhe com cuidado em que gastar, porque o teste de Larson, "isto vai importar daqui a seis meses?", ajuda a separar a briga que vale o saldo da que não vale. E ele cuida do jeito como o resto do time influencia: se o staff vence pelo cansaço, o time aprende a vencer pelo cansaço.

## Como decidir: o que o staff faz diferente

- **Pergunta quem decide antes de montar apoio.** Se ninguém é dono, o primeiro trabalho é conseguir um dono.
- **Investe no saldo quando não precisa dele.** Ajuda nos projetos dos outros, apoia rápido as iniciativas de outros líderes, admite os próprios erros em público.
- **Faz o trabalho prévio às claras.** Conversa com cada pessoa afetada antes da reunião, muda a proposta pelo que ouve e registra no documento com quem conversou e o que mudou.
- **Escolhe as brigas.** Deixa passar a discordância pequena; guarda o saldo para a decisão difícil de desfazer.
- **Perde bem.** Compromete-se de verdade, reabre só com fato novo e nunca diz "eu avisei".
- **Escala cedo e junto.** Com a outra parte, numa descrição que as duas assinam, para a pessoa mais próxima que decide pelos dois lados.
- **Nunca usa o título como argumento.** Se a proposta só se sustenta pelo cargo de quem a fez, ela não se sustenta.

Uma ressalva sobre as fontes: quase tudo aqui é relato de praticante em empresas grandes de tecnologia. Nenhuma das fontes mede o efeito do trabalho prévio, da escalada limpa ou de discordar e se comprometer. São práticas com um mecanismo que faz sentido, não receitas testadas.

Perguntas para levar à próxima decisão que depende de outros times:

1. Quem decide isto, com nome, e essa pessoa sabe que decide?
2. Para cada time afetado, o que ele perde com a minha proposta, e o que eu ofereço em troca?
3. Com quem eu ainda não conversei a sós, e o que mudou na proposta depois das conversas que já tive?
4. Se eu perder, o que eu faço no dia seguinte?
5. Em que momento isto deixa de ser discordância e vira um desalinhamento que precisa subir?

## Para aprofundar

- [Will Larson: Learn to never be wrong](https://staffeng.com/guides/learn-to-never-be-wrong/)
- [Will Larson: Present to executives](https://staffeng.com/guides/present-to-executives/)
- [Will Larson: Staying aligned with authority](https://staffeng.com/guides/staying-aligned-with-authority/)
- [Will Larson: To lead, you have to follow](https://staffeng.com/guides/to-lead-follow/)
- [Tanya Reilly: The Staff Engineer's Path, capítulo 7 (trecho na Pragmatic Engineer)](https://newsletter.pragmaticengineer.com/p/the-staff-engineers-path)
- [Allan Cohen e David Bradford: The Influence Model (2005)](https://depts.washington.edu/edgh/namibia-lio/files/influence_article_j_org_excellence.pdf)
- [Fred Kofman: How to Resolve Organizational Conflicts as One Team](https://huffpost.com/entry/how-to-resolve-organizati_b_8171242)
- [Critical Path: Stop chasing influence without authority, design decision rights](https://buttondown.com/critical-path/archive/stop-chasing-influence-without-authority-design/)
- [Stanford Encyclopedia of Philosophy: The Ethics of Manipulation](https://plato.stanford.edu/entries/ethics-manipulation/)
- [PEP 8016: The Steering Council Model](https://peps.python.org/pep-8016/)
