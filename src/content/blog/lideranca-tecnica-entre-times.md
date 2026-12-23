---
title: 'Liderança técnica entre times'
description: 'Problemas que moram entre times não têm dono natural. Como o staff dá dono a eles com estratégia escrita, fóruns que aconselham em vez de aprovar e um trabalho de bastidores que deixa de depender da presença dele.'
date: 2026-12-19
tags: ['Carreira', 'Staff Engineering', 'Liderança']
series: engenharia-staff-hoje
cover: ../../assets/blog/lideranca-tecnica-entre-times.jpeg
---

Um exemplo hipotético. Numa empresa de comércio eletrônico, clientes reclamam que o aplicativo mostra o pedido como "entregue" enquanto o e-mail ainda diz "em separação". O time de pedidos olha o próprio serviço e está tudo certo: ele publica a mudança de status. O time de notificações também: ele consome o evento e envia o e-mail. O time do aplicativo lê o status de uma terceira fonte, um cache que alguém montou há dois anos para aliviar o banco de pedidos. Cada time tem um painel verde. O cliente tem um pedido com dois estados.

O assunto aparece nas reuniões de planejamento dos três times e morre nas três pelo mesmo motivo: "não é com a gente". Ninguém está mentindo. O defeito mora na costura, e costura não aparece no planejamento de nenhum time.

É nesse lugar que a liderança técnica deixa de ser sobre um time. [Liderança técnica dentro do time](/blog/lideranca-tecnica-no-time/) tratou de quem desenha, quem decide e quem responde quando todos estão na mesma sala. Aqui as salas são várias, cada uma com o seu gestor, a sua meta e o seu trimestre, e nenhuma delas é sua. A tese deste artigo: **entre times, o trabalho do staff é dar dono ao que mora na costura.** Não decidir pelos times, nem coordenar todos eles para sempre, mas transformar o problema sem dono em decisão com dono, a decisão que se repete em estratégia escrita que os times escolhem seguir, e o trabalho de bastidores em algo que continua funcionando quando ele sai da sala. Liderança entre times que depende da presença do staff em toda reunião é coordenação, não liderança.

## Por que o problema entre times não tem dono

### Conway, 1968

Em abril de 1968, a revista *Datamation* publicou um artigo de Melvin Conway chamado [How Do Committees Invent?](https://www.melconway.com/Home/Committees_Paper.html). A frase que ficou famosa diz que organizações que desenham sistemas são obrigadas a produzir desenhos que copiam a estrutura de comunicação dessas organizações. Segundo Fowler, foi Fred Brooks quem a batizou de lei de Conway, e o nome pegou.

O resto do artigo interessa mais a quem lidera entre times. Conway observa que o próprio ato de organizar um time de desenho já toma decisões de desenho; que o primeiro desenho raramente é o melhor, e por isso a flexibilidade da organização importa; e recomenda organizar o esforço de desenho segundo a necessidade de comunicação.

No exemplo do pedido, há exatamente as interfaces que os times combinaram: um evento aqui, um cache ali. O que ninguém combinou (quem garante que o status é o mesmo em todos os canais) não tem interface nem time. A arquitetura copiou a organização, inclusive no buraco.

### O que a evidência mostra, e o que não mostra

Por muito tempo, a lei de Conway foi sobretudo observação de praticante, com poucos testes diretos. Em 2012, Alan MacCormack, Carliss Baldwin e John Rusnak publicaram na *Research Policy* um teste empírico, [Exploring the Duality between Product and Organizational Architectures](https://dash.harvard.edu/handle/1/34403525), com versão preliminar de 2008. Eles compararam pares de software com a mesma função: de um lado, um produto comercial, feito por uma organização fortemente acoplada (mesma empresa, mesmo lugar, metas e estrutura comuns); do outro, um produto de código aberto, feito por uma comunidade fracamente acoplada. A medida foi o custo de propagação: a fração do sistema que uma mudança num componente pode afetar, direta ou indiretamente.

Em todos os pares, o produto da organização fracamente acoplada era mais modular, e a diferença chegava a até oito vezes, segundo a versão do texto no repositório de Harvard (o resumo publicado na revista fala em seis); num dos pares, uma mudança podia alcançar 47% do sistema comercial contra menos de 8% do equivalente aberto. A conclusão deles: a arquitetura não é determinada só pela função; é influenciada pela organização que a fez.

Os limites, ditos pelos próprios autores, importam. São só cinco pares, todos de software. A equivalência de função entre os produtos não foi testada diretamente. Os pares não são da mesma época, e o projeto aberto pode ter aprendido com o comercial. E o dado é compatível com dois mecanismos rivais: o desenho evolui sozinho para refletir quem conversa com quem, ou é escolhido de propósito porque uma comunidade aberta precisa de módulos para que estranhos contribuam. Os autores acham que os dois atuam juntos. Ou seja: há evidência de que organização e arquitetura andam juntas; não há prova de que mudar uma muda a outra na direção que você quer.

E o espelhamento não é regra universal. Lyra Colfer e Carliss Baldwin (a mesma Baldwin do estudo acima) revisaram 142 estudos empíricos num artigo de 2016, [The Mirroring Hypothesis: Theory, Evidence, and Exceptions](https://ideas.repec.org/a/oup/indcch/v25y2016i5p709-738..html), publicado na *Industrial and Corporate Change*. Segundo o resumo, o espelhamento aparece com frequência nos estudos de indústrias e de empresas, mas não sempre; e os estudos de projetos colaborativos abertos, a maioria de software, não sustentaram a hipótese, o que os autores atribuem a tecnologias digitais que permitem formas de coordenação que não dependem de espelhar a estrutura. O resumo também descreve como empresas podem "quebrar o espelho" de propósito. A lição: Conway é uma força forte, não uma lei física, e a costura entre times pode ser contornada com interfaces e acordos explícitos, desde que alguém os desenhe.

Um trecho do mesmo estudo é um aviso direto contra a arquitetura de quadro branco. Os autores contam que os gestores das empresas comerciais com quem trabalham quase sempre acham que os seus desenhos são muito modulares, e que as caixas pretas impecáveis desenhadas no quadro raramente refletem as dependências reais entre os arquivos do código.

### A manobra inversa, e o limite dela

Se a arquitetura copia a organização, a ideia seguinte é óbvia: mude a organização para obter a arquitetura que você quer. Isso ganhou o nome de manobra inversa de Conway (*Inverse Conway Maneuver*), cunhado, segundo [Martin Fowler](https://martinfowler.com/bliki/ConwaysLaw.html), por Jonny LeRoy e Matt Simons num artigo de 2010, e recomendado pela Thoughtworks no seu [Technology Radar](https://www.thoughtworks.com/radar/techniques/inverse-conway-maneuver) entre 2014 e 2015. Fowler, no texto de 2022, põe o limite: a manobra não é onipotente. Reorganizar os times não conserta depressa um sistema rígido e pode criar atrito entre as pessoas e o código que herdaram; com legado, ele recomenda mudar organização e código juntos, em passos pequenos. E lembra que, com uma ou duas dúzias de pessoas, a comunicação é informal e profunda e o sistema tende a sair um monólito; é quando o grupo precisa ser organizado em partes que a lei deve pesar na decisão.

Na maioria das empresas, a estrutura de times é decisão de quem gere, não do staff. Mas costuma enxergar bem onde a estrutura e o sistema brigam, e o trabalho dele é tornar essa briga visível a quem decide, com o mapa das costuras na mão, sem propor reorganização para todo problema técnico. A lei também tem um uso defensivo: quando alguém propõe cortar um sistema em serviços que nenhum time vai sustentar, como no critério de domínio sem dono estável de [Cortar o banco compartilhado](/blog/cortar-o-banco-compartilhado/), a pergunta "qual time é dono de cada parte, daqui a dois anos?" é um bom teste antes de cortar.

### Team Topologies como vocabulário

O livro *Team Topologies*, de Matthew Skelton e Manuel Pais (2019), leva Conway para o desenho de times; [plataforma enxuta](/blog/engenharia-de-plataforma-enxuta/) já o trata pelo lado da plataforma. Segundo a [página de conceitos](https://teamtopologies.com/key-concepts) dos autores, há quatro tipos de time: o alinhado ao fluxo (*stream-aligned*, que entrega uma parte do negócio de ponta a ponta), o de plataforma (que oferece um produto interno para acelerar os outros), o de habilitação (*enabling*, que ajuda outro time a superar um obstáculo e depois segue adiante) e o de subsistema complicado (quando uma parte exige especialidade profunda, como um motor de cálculo). E há três modos de interação: colaboração (dois times trabalhando juntos, por um período definido, para descobrir algo), como serviço (*X-as-a-Service*: um time oferece, o outro consome sem precisar conversar a cada uso) e facilitação (um time ajuda e orienta o outro).

O valor disso para o staff não está no organograma. Está em dar nome ao tipo de relação que uma dependência pede. "O time de pagamentos precisa de uma mudança no time de pedidos" pode ser colaboração (as duas partes ainda não sabem o desenho; sentam juntas por seis semanas e depois se separam) ou pode ser como serviço (o desenho é conhecido; pedidos oferece uma interface e pagamentos consome). Uma hipótese deste texto, sem medição por trás: parte da dor entre times vem de viver uma colaboração sem prazo que todos fingem ser um serviço, ou um serviço que na prática exige reunião a cada uso. Nomear o modo é o primeiro passo para conferir se é o caso. O limite do modelo já está dito no artigo de plataforma: é lente de diagnóstico, não organograma, e a própria página dos autores avisa que as relações entre times vão mudar.

### Três tipos de problema sem dono

Com isso, dá para separar o que chega ao staff com a mesma cara de "ninguém cuida disso":

| Tipo | Como aparece | O que pede |
|---|---|---|
| A costura | Cada parte funciona, o fluxo entre elas não (o pedido com dois estados) | Um dono para o comportamento de ponta a ponta, mesmo que o código continue espalhado |
| A terra de ninguém | Algo que todos usam e ninguém mantém: a biblioteca compartilhada, a esteira de integração, o cache de dois anos atrás | Um dono de verdade, com gente e prazo, ou a decisão explícita de aposentar |
| A decisão que se repete | Cada time decide de um jeito a mesma questão: como versionar eventos, que banco usar, como fazer autenticação entre serviços | Uma estratégia escrita, que diga o padrão e o porquê |

Cada tipo pede um movimento diferente, e tratar um como se fosse outro gasta esforço no remédio errado. A costura não se resolve com estratégia; resolve-se com um dono. A decisão que se repete não se resolve nomeando um dono para cada caso; resolve-se escrevendo o padrão uma vez. E a terra de ninguém não se resolve com um mutirão heroico do staff num fim de semana, que só adia a pergunta de quem cuida dela na semana seguinte.

## Visão e estratégia: o que cada uma resolve

### Três documentos, três escopos

Will Larson, no guia [Writing engineering strategy](https://staffeng.com/guides/engineering-strategy/), do livro *Staff Engineer*, dá uma definição prática dos três documentos que um staff escreve, e a relação entre eles.

| Documento | O que é | Escopo |
|---|---|---|
| Design doc | Descreve um problema específico, as soluções possíveis e a escolhida | Um projeto |
| Estratégia | Orienta trade-offs que se repetem e explica o porquê da orientação | Uma classe de decisões, vários projetos |
| Visão | Uma imagem concreta do futuro que concilia as estratégias | O sistema inteiro, dois a três anos à frente |

A receita para a estratégia é sem glamour: escreva cinco design docs, leia-os juntos e extraia as decisões que se repetem e geram discussão a cada vez. Para a visão: escreva cinco estratégias e projete as consequências delas dois anos à frente, resolvendo as contradições. Larson recomenda um horizonte de dois a três anos (menos que isso não dá tempo de acumular estratégias; mais que isso, escreve ele, é arriscado, porque tudo muda depressa demais), uma ou duas páginas, ancoradas em servir usuários e negócio, otimistas em vez de audaciosas.

[Escrever para decidir](/blog/escrever-para-decidir/) citou a receita de passagem; aqui ela é a resposta ao terceiro tipo de problema sem dono. Quando cada time decide de um jeito como versionar eventos, a sexta discussão sobre o assunto não precisa acontecer se as cinco primeiras viraram uma página que diz: "eventos entre times usam esquema registrado num catálogo central e evolução compatível (o consumidor antigo continua lendo o evento novo); mudança incompatível exige um evento novo; o porquê é este". A mecânica está em [Esquemas, compatibilidade e schema registry](/blog/esquemas-compatibilidade-e-schema-registry/).

### A diferença que importa

A diferença prática: a estratégia diz o que fazer quando surge um trade-off conhecido, e é útil amanhã de manhã, no próximo design doc; a visão diz para onde as estratégias, somadas, levam o sistema, e é útil quando duas estratégias brigam ou quando um investimento grande precisa caber no caminho.

Por isso a ordem de Larson importa. Ele descreve a visão ruim como a que trata sofisticação técnica como justificativa em si, e que a liderança de negócio não compartilha. A ligação com a ordem é inferência deste texto, não dele: uma visão escrita antes de existirem estratégias corre mais risco de cair nisso, porque não tem decisões reais para se apoiar. Um exemplo hipotético seria uma visão que se resume a migrar tudo para eventos. Uma visão que nasce de estratégias já usadas herda delas o chão.

Larson também propõe um teste honesto: não meça a visão pelo entusiasmo que ela gera na apresentação. A reação inicial a uma boa visão costuma ser morna, porque o público central é pequeno e porque uma boa visão parece óbvia. Compare os design docs escritos antes e depois dela. Se continuam iguais, ela é decoração.

### Escrever estratégia sem mandato

Estratégia não é trabalho de diretor? Larson responde em [Who gets to do strategy?](https://lethain.com/who-gets-to-do-strategy/), de 2025, que dá para trabalhar estratégia de qualquer lugar da organização, com táticas diferentes. Para quem não tem autoridade, a tática é a mesma dos cinco documentos: escrever a estratégia que já existe de forma implícita, extraída das decisões que os times já tomaram. É difícil contestar a legitimidade de quem descreve o que a organização já faz, e, uma vez escrita, a estratégia implícita vira assunto. Ele observa que estratégias de executivo, mesmo com mandato, costumam ser ignoradas em partes da organização, enquanto as de baixo para cima se espalham devagar, e que ficar travado pela ambiguidade é sempre a decisão errada.

No livro mais recente, *Crafting Engineering Strategy* (2025), Larson [divide a estratégia em cinco passos](https://lethain.com/components-of-eng-strategy/): explorar como outros resolveram, diagnosticar a situação, refinar o diagnóstico (testando, mapeando, modelando), escrever a política e definir as operações, que são os lembretes, caminhos de escalada e reuniões recorrentes que fazem a política acontecer. A última parte é a mais fácil de deixar de fora, porque não cabe no texto da política. Uma política sem operação é uma opinião publicada.

### Um caso público: estratégia sem patrocinador executivo

Larson publicou em janeiro de 2025 a [estratégia de migração de serviços](https://lethain.com/uber-service-migration-strategy/) que conduziu na Uber em 2014, quando entrou como gestor do time de infraestrutura. Ele mandava no próprio time, não nos times de produto que precisavam adotar o resultado, e não tinha patrocinador executivo. É um relato do próprio autor, sem dado independente, mas tem o mérito raro de contar também o que deu errado.

O diagnóstico: os times de produto estavam saindo do monólito e pedindo dois a três serviços novos por semana; a engenharia dobrava de tamanho a cada seis meses; o time que provisionava serviços tinha quatro engenheiros e não ia crescer. Cada pedido levava cerca de uma semana, para três a quatro horas de trabalho real, e a maior fonte da demora era informação faltando ou errada entre os times. A política: um engenheiro continua no atendimento manual, os outros automatizam; o autoatendimento precisa ser seguro para alguém recém-chegado, sem contexto da empresa; o pedido vira um formulário estruturado, que serve ao mesmo tempo para reduzir erro e como base da automação.

Larson recomenda, para esse tipo de estratégia, uma fase prolongada de teste, e o caso traz um modelo de sistema (uma simulação da chegada de pedidos e da fila) mostrando que só o autoatendimento mantinha a fila estável; contratar mais gente ou eliminar todos os erros não bastava. Funcionou no que se propôs: mais de mil serviços migrados. A lição que Larson tira é a mais útil para quem lidera entre times: quando você não tem autoridade para exigir conformidade, precisa acertar os detalhes, porque a adoção vem de a solução funcionar para quem a usa. E ele acrescenta que estratégia feita fora do nível executivo nunca para de ser refinada.

E há a parte mais útil do relato. Segundo o próprio Larson, criar serviço ficou tão fácil que os serviços proliferaram, a arquitetura ficou bagunçada a ponto de pedir limpezas repetidas, e a experiência de desenvolvimento piorou de forma significativa com o tempo. A estratégia teve consequências que o diagnóstico não previa, o que reforça a parte "operações" do modelo dele: alguém precisa continuar olhando depois que a política pegou.

## Fóruns de alinhamento, e quando viram pedágio

Parte das decisões entre times é nova a cada vez e precisa de um lugar para acontecer. Três fóruns são comuns: a revisão de arquitetura, o RFC entre times e a guilda. Os três podem ajudar, e os três podem virar o pedágio que todos aprendem a contornar.

### Revisão de arquitetura: aprovar ou aconselhar

O modelo tradicional é o comitê: um grupo fixo de arquitetos ou staffs que aprova ou reprova propostas antes de elas seguirem. Ele tem uma virtude (alguém olha o conjunto) e dois defeitos estruturais: um grupo pequeno não consegue estar em todas as decisões sem virar gargalo, e quem aprova não responde pelo resultado. O time que opera o sistema às três da manhã segue a decisão; o comitê já está na próxima reunião.

A alternativa mais bem descrita publicamente é o processo de aconselhamento (*advice process*) que Andrew Harmel-Law apresentou em [Scaling the Practice of Architecture, Conversationally](https://martinfowler.com/articles/scaling-architecture-conversationally.html), de 2021. A regra única: qualquer pessoa pode tomar uma decisão de arquitetura, desde que antes consulte quem é afetado por ela e quem tem experiência no assunto. Ela não precisa seguir o conselho, mas precisa ouvi-lo e registrá-lo. Os apoios são um registro de decisão (o ADR, que [Decidir sob incerteza](/blog/decidir-sob-incerteza/) descreve) com o conselho recebido anotado, princípios escritos pelos próprios times e um fórum consultivo semanal e aberto, em que quem comparece só pode aconselhar ou sugerir mais alguém para consultar; a decisão continua com quem a trouxe.

Harmel-Law diz os limites: o processo não cobre estratégia técnica (ela entra como contexto, e precisa existir), depende de as pessoas se sentirem seguras para pedir e dar conselho, corre o risco de ser dominado pelos mesmos de sempre, e falha principalmente quando arquitetos que não confiam nas pessoas fazem uma arquitetura paralela nos corredores.

A pergunta que separa os dois modelos é sobre quem decide e quem responde, a mesma de [Liderança técnica dentro do time](/blog/lideranca-tecnica-no-time/), agora entre times. No comitê, quem decide não responde. No aconselhamento, quem decide é quem vai viver com a decisão, e o fórum garante que essa pessoa ouviu quem sabe e quem será afetado.

### RFC entre times: escrever para muitos

O RFC (*request for comments*, pedido de comentários; o nome vem dos documentos que definem os padrões da internet) é o design doc aberto à organização inteira. Gergely Orosz descreveu em 2018 (texto atualizado em 2022, que não diz se o processo continua assim) o [processo da Uber](https://blog.pragmaticengineer.com/scaling-engineering-teams-via-writing-things-down-rfcs/): um documento curto, aprovado por poucas pessoas escolhidas (engenheiros experientes na área, quem vai usar a funcionalidade) e aberto a comentários de toda a engenharia, que cresceu de dezenas para alguns milhares de engenheiros. Os modelos de documento nasceram porque os revisores repetiam as mesmas perguntas: o modelo é estratégia extraída das revisões. E Orosz prevê que o ruído aumenta com a empresa, e conta que o envio passou a usar listas por domínio (backend, mobile, web).

A Oxide, fabricante de servidores, publica parte dos seus documentos de decisão, que chama de RFD (*requests for discussion*, pedidos de discussão). O [RFD 1](https://rfd.shared.oxide.computer/rfd/0001), que descreve o próprio processo, deixa claro o espírito pelo nome: discussão, não aprovação. Os estados vão de pré-discussão e ideação a discussão aberta, publicado, comprometido (a ideia foi implementada e o documento passa a explicar como o sistema funciona) e abandonado, e a página incentiva qualquer membro do time a abrir um.

O RFC entre times funciona quando é o lugar onde quem será afetado fica sabendo cedo, e falha de dois jeitos previsíveis. Ou vira volume, documentos demais para quem é de fora do time acompanhar (Orosz diz que, na Uber, circulavam menos planos do que se esperaria; o risco depende do escopo), e então ninguém comenta e o silêncio é lido como acordo. Ou vira aprovação disfarçada, em que o comentário de alguém com peso bloqueia sem que ninguém tenha dito quem decide. O primeiro se trata com escopo (só vai para todos o que muda um contrato, isto é, a interface que outro time consome, um dado compartilhado ou algo difícil de desfazer); o segundo, com a regra de aconselhamento: o comentário é conselho, a decisão tem dono nomeado no cabeçalho.

### Guildas, e o que a fonte não diz

A guilda (uma comunidade de interesse que atravessa times, como "todos que mexem com front-end") ficou famosa pelo modelo Spotify. Jeremiah Lee, que trabalhou na Spotify, escreveu em 2020 que o modelo foi aspiracional e nunca implementado por inteiro, e aponta autonomia sem alinhamento e colaboração presumida em vez de ensinada ([Spotify's Failed #SquadGoals](https://www.jeremiahlee.com/posts/failed-squad-goals/)). Ele quase não fala de guildas, então não há evidência sobre elas aqui. A opinião deste texto: uma guilda serve para espalhar conhecimento, e vira terra de ninguém com ata quando começa a produzir padrões que ninguém é obrigado a seguir nem responsável por manter.

### Sinais de que o fórum virou pedágio

- Os times passam a desenhar para passar no fórum, não para resolver o problema.
- Decisões pequenas e reversíveis esperam a mesma fila que as grandes.
- Quem aprova nunca aparece no pós-incidente da decisão que aprovou.
- Os times mais experientes param de levar propostas e decidem por fora.
- O fórum mede o próprio sucesso pela quantidade de propostas revisadas, não pelas decisões melhores que saíram dele.

O remédio que eu tentaria primeiro é o mesmo para os cinco sinais: separar o que o fórum aconselha do que alguém decide, e restringir o que passa obrigatoriamente por ele ao que é caro de desfazer ou afeta outros times. O resto, como em [Decidir sob incerteza](/blog/decidir-sob-incerteza/), é porta de duas vias (decisão que dá para desfazer sem custo alto): decida e avise.

## O trabalho de bastidores entre times

### O que é, aqui

Tanya Reilly chamou esse trabalho de *glue work* (trabalho de cola, aqui trabalho de bastidores) na palestra [Being Glue](https://www.noidea.dog/glue), de 2019, já apresentada em [Tornar o trabalho visível](/blog/tornar-o-trabalho-visivel/); [Priorização e ambiguidade](/blog/priorizacao-e-ambiguidade/) tratou de quem o faz dentro do time. Aqui interessa a versão entre times.

Entre times, o trabalho de bastidores tem três formas, e todas aparecem no exemplo do pedido:

- **Coordenar.** Perceber que três times estão olhando para o mesmo defeito sem saber, e pô-los na mesma conversa. Ninguém pediu; sem isso, o defeito continua nas três reuniões de planejamento.
- **Destravar.** Achar quem pode decidir sobre o cache de dois anos atrás, descobrir por que ele existe, levar ao time de pedidos a pergunta que ninguém fez.
- **Documentar.** Escrever o que se descobriu: quem lê o status de onde, qual é a fonte da verdade (o sistema que vale quando as cópias discordam), o que cada time combinou. A próxima pessoa que topar com o problema não precisa refazer a investigação.

Para Reilly, esse trabalho é a diferença entre um projeto que dá certo e um que fracassa, e é liderança técnica de verdade, mesmo quando a empresa não o conta como tal.

### De presença a artefato

A diferença entre bastidor que lidera e bastidor que só coordena está no que sobra quando o staff sai. Coordenar o defeito do pedido por seis meses, em todas as reuniões dos três times, resolve o defeito e não muda nada: o próximo problema na costura vai precisar dele de novo. No exemplo, o que dispensa a presença dele pode ser:

- Um dono nomeado para o comportamento de ponta a ponta do status do pedido, mesmo que o código continue em três serviços. Quem decide a estrutura dos times nomeia; o staff leva o problema com o mapa na mão.
- Uma estratégia curta, extraída deste e dos próximos casos: "o status de um pedido tem uma única fonte; canais leem dela ou de eventos dela, nunca de cópias sem dono".
- A decisão explícita sobre o cache: ganha dono, com gente e prazo, ou é aposentado com data.
- Um ADR que registra o que foi decidido, por quem e por quê, com o conselho de cada time anotado.

E se ninguém quiser ser o dono? É o caso difícil, porque dono custa gente e meta de um time que já tem o trimestre cheio, e o gestor que recusa não está sendo irracional. Na minha leitura, o staff tem três movimentos, nesta ordem. Primeiro, traduzir o custo de não ter dono para a métrica de quem decide: chamados por semana, incidentes, horas de investigação repetida, como na negociação de dependência mais adiante. Segundo, oferecer um dono com prazo e saída escritos: um time assume por um trimestre, ou o próprio staff fica como dono interino, com data de término, critério de encerramento e o compromisso de entregar a um time, no fim, o artefato (o documento, a interface, o ADR). Para sugerir qual time, o critério que mais resiste à discussão junta três coisas: quem muda esse comportamento com mais frequência, quem sente o custo primeiro quando ele quebra e quem já tem o conhecimento. Quando as três apontam para times diferentes, a costura provavelmente está no lugar errado, e a conversa é de fronteira (ver "Quando a dependência é o problema"). E dono de verdade se reconhece por quatro marcas: o nome aparece onde o plantão e o catálogo de serviços olham, o trabalho tem linha no planejamento do time, a mudança passa por ele e quem depende sabe a quem pedir. Se faltar qualquer uma, o dono existe só no documento. Aposentar também é trabalho com dono: lista de quem usa, data de desligamento e alguém que avisa cada consumidor. Sem a saída escrita, o interino vira o gerente de projeto sem mandato descrito em "Como falha". Terceiro, se nenhum time aceita, tornar a escolha explícita para quem decide entre os times: um dono, ou aposentar o comportamento com data. Deixar a costura sem dono por omissão também é uma decisão, só que sem registro e sem responsável.

Reilly recomenda guardar os artefatos do trabalho de bastidores como prova de impacto. Entre times, eles são o próprio impacto.

### Quem faz o bastidor entre times

Dentro de um time, dá para distribuir o trabalho de bastidores por rodízio, como sugere [Priorização e ambiguidade](/blog/priorizacao-e-ambiguidade/). Entre times, a distribuição é mais difícil, porque não há um gestor comum próximo e cada time tem incentivo para deixar a costura com o vizinho. Por isso a pergunta que o staff leva a quem gere não é "quem pode ajudar com isso?", que cai em quem se oferece, mas "a qual time pertence este comportamento?", que obriga a uma resposta de estrutura.

A conversa com o gestor sobre se esse trabalho conta já está em [Tornar o trabalho visível](/blog/tornar-o-trabalho-visivel/). O que muda entre times é que o gestor do staff nem sempre vê o resultado: o trabalho acontece na costura, onde o crédito não é de ninguém. Por isso o artefato (o ADR, a estratégia, a interface) é a prova, e o gestor do outro time pode confirmá-lo.

## Dependências e prioridade com quem não reporta a você

Voltando ao exemplo: suponha que o desenho foi acertado e que a correção exige uma mudança no time de pedidos, que tem o trimestre fechado com outra coisa. O staff não manda no time de pedidos, e o gestor dele também não. Há dois jeitos ruins de resolver isso: a insistência, ou o atalho de pedir ao diretor que mande.

### Entender o preço do outro lado

O primeiro movimento é o de [Influência sem autoridade](/blog/influencia-sem-autoridade/): descobrir como o outro time é medido e o que perde com o pedido. Se a meta do time de pedidos é a nova forma de pagamento prometida ao comercial, pedir "prioridade" sem oferecer nada é pedir que ele troque uma entrega que conta por uma que não conta.

### Oferecer o que muda a conta

Três moedas mudam essa conta:

- **Reduzir o custo do pedido.** Alguém do time que depende escreve a mudança, e o time dono revisa e mantém. Só funciona se o time dono aceitar o código e a manutenção depois, combinado antes, não descoberto na revisão.
- **Dar prazo à colaboração.** No vocabulário de Team Topologies, propor um período de colaboração com começo e fim: duas pessoas dos dois times, quatro semanas, e depois a interface vira serviço, sem conversa a cada uso.
- **Mostrar o custo em linguagem que o outro mede.** Chamados de cliente por semana, o custo para o atendimento, o risco na renovação de um contrato. Se o custo não aparece em nenhuma métrica que alguém acompanha, talvez a prioridade não seja tão alta quanto parece, e isso também é informação.

### Levar a troca para quem decide entre os dois

Quando nenhuma moeda resolve, o desacordo não é técnico: são duas prioridades legítimas disputando a mesma capacidade, e a decisão é de quem responde pelas duas metas, pelo caminho da escalada limpa descrita em [Influência sem autoridade](/blog/influencia-sem-autoridade/). O papel do staff ali é tornar a troca explícita ("se a correção entra, a nova forma de pagamento atrasa duas semanas; se não entra, os chamados continuam neste ritmo"), não ganhá-la.

O que o staff não faz é usar o peso da palavra para empurrar a prioridade de um time que não é dele: a tendência é que a próxima dependência já comece com resistência.

### Quando a dependência é o problema

Antes de negociar, vale perguntar se essa dependência precisa existir. Se o mesmo par de times negocia prioridade todo trimestre, talvez o problema seja de Conway: a fronteira está no lugar errado. Quem decide é quem gere; o staff alimenta a conversa com o histórico (quantas vezes, com que custo).

## Quando usar e quando evitar

Nem toda organização precisa de tudo isso, e o tamanho muda muito a resposta. As faixas a seguir são ordens de grandeza deste texto, não medidas; só a primeira se apoia numa fonte.

Com dois ou três times pequenos, na ordem de uma ou duas dúzias de pessoas, a comunicação ainda é informal e profunda, como lembra Fowler. Um staff que, nesse tamanho, cria comitê de arquitetura, guilda e processo formal de RFC está montando a burocracia de uma empresa que ainda não existe. Ali, uma página de decisões tomadas (os ADRs) e o hábito de avisar os outros times antes de mudar um contrato tendem a bastar. O sinal para sair dessa faixa: a mesma pergunta aparece em design docs de dois times diferentes, ou a mesma dependência vira reunião em dois trimestres seguidos.

Com algo entre cinco e quinze times, aparecem as decisões que se repetem e as costuras sem dono. É o tamanho em que estratégias curtas, extraídas dos design docs, rendem mais, e em que um fórum consultivo aberto começa a valer o tempo. Visão de dois a três anos ainda pode ser cedo, se não houver estratégias suficientes para sintetizar. O sinal para a faixa seguinte: duas estratégias escritas começam a se contradizer, ou a mesma fronteira entre times gera negociação de prioridade todo trimestre.

Com dezenas de times, a estrutura passa a decidir mais que qualquer documento. A visão começa a fazer sentido, a conversa sobre fronteiras de times (Conway e a manobra inversa) vira parte do trabalho, e o RFC aberto a todos precisa de escopo, senão vira ruído.

Em qualquer tamanho, evite:

- **Estratégia antes de casos.** Sem cinco decisões reais por trás, a estratégia é opinião com formatação.
- **Reorganização como primeira resposta.** A manobra inversa custa caro, mexe com pessoas e, como diz Fowler, não conserta depressa um sistema rígido.
- **Fórum para o que é reversível.** Decida, avise e registre.

## Como falha

- **Quem desenha no quadro branco.** Sinal: os desenhos são limpos e as dependências reais no código não se parecem com eles. É o achado lateral de MacCormack e colegas: os gestores com quem trabalham acham o sistema mais modular do que ele é.
- **A visão que ninguém usa.** Aparece assim: o documento foi apresentado com entusiasmo, e os design docs dos seis meses seguintes não o citam nem mudaram por causa dele. Duas causas prováveis, a conferir em cada caso: uma visão escrita antes das estratégias, ou uma política sem operação.
- **O staff que virou gerente de projeto sem mandato.** Você nota quando ele está em todas as reuniões dos três times, mantém a planilha de dependências, cobra prazos de quem não reporta a ele, e nada anda quando ele tira férias. Ele faz o trabalho de bastidores como presença, não como artefato, e tem a responsabilidade de um gerente de programa sem a autoridade de um. É a falha de que Reilly avisa em Being Glue: se você só faz cola, só fica melhor em cola.
- **A padronização forçada.** Sinal: um padrão é imposto a todos os times, a adoção é medida pela obrigação, e os times mais experientes contornam. Isso tende a ser sinal de que a estratégia não resolveu o problema dos times. Há exceções: quando existe um objetivo de negócio que exige todos e a solução faz a maior parte do trabalho, a obrigatoriedade do contrato pode se pagar, como no caso da Uber de 2023 discutido em [plataforma enxuta](/blog/engenharia-de-plataforma-enxuta/), que defende obrigar o contrato e deixar a ferramenta competir.
- **O sucesso que cria o próximo problema.** A estratégia funcionou e ninguém revisitou o diagnóstico. No caso Uber, criar serviço ficou fácil e os serviços proliferaram. Estratégia sem revisão periódica envelhece sem avisar.
- **A costura resolvida sem dono.** Sinal: o staff consertou o defeito, e seis meses depois ele voltou em outra forma, porque ninguém passou a responder pelo comportamento de ponta a ponta.

## O que muda por nível

O **sênior** percebe quando o defeito está na fronteira e leva a conversa ao time vizinho em vez de contornar no próprio código.

O **sênior+** conduz a decisão que envolve dois ou três times, escolhe se a dependência pede colaboração com prazo ou interface, e registra a decisão onde os outros times a encontrem.

O **staff** trabalha nas costuras que nenhum time enxerga inteiras e mede o próprio trabalho pelo que continua funcionando sem ele. Na minha leitura, é aqui que o cargo mais se separa do sênior muito bom: o sênior excelente resolve o problema difícil; o staff muda a forma como a organização resolve a próxima classe de problemas parecidos.

## Como decidir: o que o staff faz diferente

- **Classifica antes de agir.** Costura pede dono de ponta a ponta; terra de ninguém, dono com gente ou aposentadoria; decisão que se repete, estratégia escrita.
- **Pergunta qual time é dono, não quem pode ajudar.** E, se ninguém quer, oferece dono com prazo e saída, ou leva a escolha explícita a quem decide.
- **Escreve estratégia de baixo para cima e a mede pelos documentos seguintes.** Visão só depois de estratégias suficientes.
- **Transforma presença em artefato.** Cada mês em que ele precisa estar numa reunião entre times é sinal de que falta um dono, um documento ou uma interface.
- **Negocia com moeda, não com peso, e leva Conway a quem gere.** Quando a mesma dependência volta todo trimestre, mostra com histórico que a fronteira pode estar no lugar errado.

Uma ressalva sobre as fontes. A evidência empírica aqui vem do estudo de MacCormack e colegas, de 2012, que mostra organização e arquitetura andando juntas em cinco pares de software, sem provar causa, e da revisão de Colfer e Baldwin, de 2016, com 142 estudos, que conclui que o espelhamento é comum mas não universal e que os projetos abertos colaborativos não o sustentam. A lei de Conway é um marco de 1968, observação de praticante confirmada em parte. A manobra inversa, Team Topologies, o processo de aconselhamento e a estratégia de baixo para cima são práticas descritas por quem as pratica ou vende; não conheço estudo que meça o efeito de nenhuma delas. Na minha leitura, isso não diminui a utilidade delas, mas pede que sejam tratadas como hipóteses a testar na sua organização, olhando o que muda nos documentos, nas dependências e nos incidentes depois de adotá-las.

Perguntas para levar à próxima reunião em que alguém disser "não é com a gente":

1. Este problema é uma costura, uma terra de ninguém ou uma decisão que se repete?
2. Se alguém de fora perguntasse qual time responde por este comportamento de ponta a ponta, todos dariam a mesma resposta?
3. Quais decisões os nossos últimos cinco design docs tomaram de novo, cada um do seu jeito?
4. Em quantas reuniões entre times eu preciso estar, e qual artefato me tiraria de cada uma?
5. A dependência que negociamos todo trimestre deveria existir, ou a fronteira entre os times está no lugar errado?

## Para aprofundar

- [Will Larson: Who gets to do strategy? (2025)](https://lethain.com/who-gets-to-do-strategy/)
- [Will Larson: Steps to build an engineering strategy (2025)](https://lethain.com/components-of-eng-strategy/)
- [Will Larson: Uber's service migration strategy (2025, sobre 2014)](https://lethain.com/uber-service-migration-strategy/)
- [Will Larson: Writing engineering strategy](https://staffeng.com/guides/engineering-strategy/)
- [Team Topologies: conceitos-chave](https://teamtopologies.com/key-concepts)
- [Martin Fowler: Conway's Law (2022)](https://martinfowler.com/bliki/ConwaysLaw.html)
- [Andrew Harmel-Law: Scaling the Practice of Architecture, Conversationally (2021)](https://martinfowler.com/articles/scaling-architecture-conversationally.html)
- [Oxide: RFD 1, Requests for Discussion](https://rfd.shared.oxide.computer/rfd/0001)
- [Tanya Reilly: Being Glue (2019)](https://www.noidea.dog/glue)
- [Jeremiah Lee: Spotify's Failed #SquadGoals (2020)](https://www.jeremiahlee.com/posts/failed-squad-goals/)
- [Gergely Orosz: Scaling Engineering Teams via RFCs (2018)](https://blog.pragmaticengineer.com/scaling-engineering-teams-via-writing-things-down-rfcs/)
- [Colfer e Baldwin: The Mirroring Hypothesis: Theory, Evidence, and Exceptions (2016, revisão de 142 estudos)](https://ideas.repec.org/a/oup/indcch/v25y2016i5p709-738..html)
- [MacCormack, Baldwin e Rusnak: Exploring the Duality between Product and Organizational Architectures (2012, marco)](https://dash.harvard.edu/handle/1/34403525)
- [Melvin Conway: How Do Committees Invent? (1968, marco)](https://www.melconway.com/Home/Committees_Paper.html)
