# Liderança técnica entre times

Série 8, item "Liderança técnica entre times" (slug `lideranca-tecnica-entre-times`). Nível: **Staff**. Fontes lidas em 2026-12-19.

## Pergunta

Quando o problema mora na costura entre times (ninguém é dono, cada time decide diferente, a dependência trava a entrega), o que o staff faz que não seja decidir pelos times nem virar gerente de projeto sem mandato?

## Tese

**Entre times, o trabalho do staff é dar dono ao que mora na costura.** Problemas entre times não têm dono natural porque a organização só enxerga o que cabe dentro de um time (Conway). O staff não resolve isso decidindo pelos outros: transforma o problema sem dono em decisão com dono, a decisão que se repete em estratégia escrita que os times escolhem seguir, e o trabalho de bastidores em artefato que dispensa a presença dele. Liderança entre times que depende da presença do staff em toda reunião é coordenação, não liderança.

## Fronteiras com os irmãos (não repetir)

- `lideranca-tecnica-no-time`: quem desenha, decide e responde dentro do time. Aqui: entre times.
- `influencia-sem-autoridade`: saldo de influência, trabalho prévio (*nemawashi*), escalada limpa, Critical Path (nomear quem decide). Aqui só se linka.
- `priorizacao-e-ambiguidade`: Being Glue já citado, estudo de Babcock et al. (tarefas de baixa promoção). Aqui só se linka; o foco é a distribuição entre times.
- `escrever-para-decidir`: design doc, revisão assíncrona, já cita "escreva cinco design docs e extraia". Aqui se aprofunda estratégia e visão.
- `tornar-o-trabalho-visivel`: narra o trabalho de bastidores; e diz explicitamente que a distribuição dele entre times é tema deste artigo.
- `engenharia-de-plataforma-enxuta` (outra série): Team Topologies, plataforma mais fina viável, DORA 2024 sobre uso obrigatório. Aqui só se linka.
- `decidir-sob-incerteza`: portas de uma e duas vias, ADR.

## Fontes

Selo: **Lido** = li a fonte; **Abstract** = só resumo, notas de terceiros ou trecho de busca; **Não lido**.

### Lei de Conway e espelhamento

- **Lido.** Melvin Conway, [How Do Committees Invent?](https://www.melconway.com/Home/Committees_Paper.html), *Datamation*, abril de 1968 (reprodução no site do autor). Tese: organizações que desenham sistemas são obrigadas a produzir desenhos que copiam a estrutura de comunicação delas. Também: o próprio ato de organizar um time de desenho já toma decisões de desenho; o primeiro desenho raramente é o melhor e o conceito pode precisar mudar, por isso a flexibilidade da organização importa; estruturas de sistemas grandes tendem a se desintegrar durante o desenvolvimento; o esforço de desenho deveria ser organizado segundo a necessidade de comunicação. Marco histórico; apresentar com o ano.
- **Lido.** Alan MacCormack, Carliss Baldwin e John Rusnak, [Exploring the Duality between Product and Organizational Architectures: A Test of the "Mirroring" Hypothesis](https://dash.harvard.edu/handle/1/34403525), *Research Policy* 41(8), 2012 (working paper da HBS 08-039, de 2008). Lido no PDF aberto do repositório de Harvard. Cinco pares de produtos com a mesma função (software comercial, organização fortemente acoplada, contra código aberto, fracamente acoplada); em todos os pares o produto da organização fracamente acoplada é mais modular. Medida: custo de propagação (fração do sistema que uma mudança num componente pode afetar, direta ou indiretamente). Diferença de até 8 vezes na versão aberta (o resumo publicado na revista, segundo o RePEc, diz 6; no artigo, "várias vezes"). Exemplo: um par com 47,1% contra 7,7%. Limites ditos pelos autores: só software; só cinco pares; equivalência funcional não testada diretamente; pares não contemporâneos (aprendizado entre datas pode explicar parte); dois mecanismos rivais compatíveis com o dado (o desenho evolui para refletir a comunicação, ou é escolha deliberada), e os autores acham que os dois atuam. Frase útil: gestores comerciais quase sempre acham que o desenho deles é muito modular; as caixas pretas impecáveis do quadro branco raramente refletem as interações reais entre arquivos no código. Marco de 2012; não há substituto mais novo lido.
- **Lido.** Martin Fowler, [Conway's Law](https://martinfowler.com/bliki/ConwaysLaw.html) (20/10/2022, revisado em 24/10/2022). Três respostas: ignorar, aceitar, manobra inversa. A manobra inversa de Conway (*Inverse Conway Maneuver*) foi cunhada por Jonny LeRoy e Matt Simons num artigo do *Cutter IT Journal* de dezembro de 2010 (segundo Fowler; o artigo original: Não lido). Limites: a manobra não é onipotente; reorganizar não conserta rápido um sistema rígido e pode criar atrito entre gente e código; com legado, mudar organização e código juntos, em passos pequenos. Grupos pequenos (uma ou duas dúzias) se comunicam informalmente; a lei importa quando há grupos maiores. Trabalho remoto reduz a distância física, mas a lei vale para os padrões de comunicação online, e fuso horário ainda pesa.
- **Lido.** Thoughtworks Technology Radar, [Inverse Conway Maneuver](https://www.thoughtworks.com/radar/techniques/inverse-conway-maneuver) (Trial em julho de 2014 e janeiro de 2015; fora da edição atual). Recomenda evoluir a estrutura de times para promover a arquitetura desejada.

- **Abstract.** Lyra J. Colfer e Carliss Y. Baldwin, [The Mirroring Hypothesis: Theory, Evidence, and Exceptions](https://ideas.repec.org/a/oup/indcch/v25y2016i5p709-738..html), *Industrial and Corporate Change* 25(5), 2016, pp. 709 a 738. Lido o resumo (RePEc); texto integral não lido. Revisão de 142 estudos empíricos (indústrias, empresas, projetos colaborativos abertos). Espelhamento comum, mas não universal, em indústrias e empresas; em indústrias tecnologicamente dinâmicas, espelhamento parcial pode ser melhor; empresas podem "quebrar o espelho" (partições modulares internas, contratos relacionais); estudos de projetos abertos, a maioria de software, não sustentaram a hipótese, atribuído a tecnologias digitais que permitem outras formas de coordenação. Usado para tirar do artigo a ideia de "única evidência" e de lei universal.
- **Não citado.** Nagappan, Murphy e Basili (ICSE 2008) e a atribuição do nome "lei de Conway" a Brooks na fonte primária: não conferidos. Brooks entra só como "segundo Fowler".

### Team Topologies

- **Lido.** [Team Topologies, Key Concepts](https://teamtopologies.com/key-concepts) (página viva). Quatro tipos de time: alinhado ao fluxo (*stream-aligned*), de habilitação (*enabling*), de subsistema complicado (*complicated subsystem*) e de plataforma. Três modos de interação: colaboração (por período definido, para descobrir), como serviço (*X-as-a-Service*), facilitação (um time ajuda e orienta outro). O diagrama é uma fotografia; as relações entre times vão mudar. Carga cognitiva: times sobrecarregados decidem mal e andam devagar.
- **Lido.** Martin Fowler, [Team Topologies](https://martinfowler.com/bliki/TeamTopologies.html) (25/07/2023). Desenhado reconhecendo a lei de Conway; colaboração deve ser temporária; limite explícito: organizações complexas não se reduzem a quatro tipos e três interações; "todos os modelos estão errados", e as restrições é que tornam o modelo útil.
- **Não lido.** O livro (Skelton e Pais, 2019; segunda edição em 2025, conforme o artigo `engenharia-de-plataforma-enxuta`).

### Estratégia e visão

- **Lido.** Will Larson, [Writing engineering strategy](https://staffeng.com/guides/engineering-strategy/) (staffeng.com, guia do livro *Staff Engineer*, 2021). Estratégia: escreva cinco design docs e extraia o que se repete; boa estratégia guia trade-offs e explica o porquê. Visão: escreva cinco estratégias e projete as consequências dois anos à frente; horizonte de dois a três anos (menos que isso não acumula estratégias; mais longe é arriscado, nas palavras dele; "vira chute" não é dele); uma ou duas páginas; ancorada em usuários e negócio; otimista, não audaciosa. Afirmações específicas criam alinhamento, genéricas criam a ilusão de alinhamento. Visão ruim usa sofisticação técnica como justificativa. Não medir a visão pelo entusiasmo inicial: comparar os design docs escritos antes e depois.
- **Abstract.** Will Larson, "Write five, then synthesize: good engineering strategy is boring" (Irrational Exuberance, dezembro de 2020). Só vi resultado de busca; o URL direto deu 404. O conteúdo está no guia acima, que foi lido.
- **Lido.** Will Larson, [Steps to build an engineering strategy](https://lethain.com/components-of-eng-strategy/) (título da página; URL `components-of-eng-strategy`; 27/03/2025, do livro *Crafting Engineering Strategy*, O'Reilly, 2025). Cinco componentes: explorar, diagnosticar, refinar (testar, mapear, modelar), política, operações (lembretes, caminhos de escalada, reuniões recorrentes que põem a política em prática).
- **Lido.** Will Larson, [Who gets to do strategy?](https://lethain.com/who-gets-to-do-strategy/) (06/03/2025). Dá para trabalhar estratégia de qualquer lugar da organização, com táticas diferentes; sem autoridade: "pegue cinco e sintetize" (documentar a estratégia implícita que já existe) ou "modele, documente e compartilhe". Estratégias de executivo, mesmo com mandato, são ignoradas em partes da organização; as de baixo para cima se espalham devagar. Ficar travado pela ambiguidade é sempre a decisão errada.
- **Lido.** Will Larson, [Uber's service migration strategy](https://lethain.com/uber-service-migration-strategy/) (publicado em janeiro de 2025, sobre 2014). Estratégia de baixo para cima, sem patrocinador executivo: time de quatro engenheiros provisionando serviços para uma engenharia que dobrava a cada seis meses; pedido levava cerca de uma semana, quase toda por informação faltante, para três a quatro horas de trabalho; política: automatizar, um engenheiro no manual, autoatendimento seguro para quem acabou de chegar, pedido estruturado. Mais de mil serviços migrados. Custo: criar serviço ficou fácil demais, houve proliferação e arquitetura bagunçada, e a experiência de desenvolvimento piorou de forma significativa com o tempo. Lição: sem autoridade para obrigar, a estratégia precisa ser boa o bastante para os times escolherem segui-la. Relato do próprio autor, sem dado independente. Frases conferidas na fonte (09/01/2025): "Missing and incorrect information between teams is the largest source of delay" (maior fonte, não "quase toda"); "a prolonged strategy testing phase" (recomendação); modelo de sistema do onboarding de serviços; "when you don't have authority to mandate compliance, you have to get the details right"; "non-executive strategy development can never stop refining". Larson era gestor do time de infraestrutura que executou: mandava no próprio time, não nos times de produto que adotavam.
- **Abstract.** Tanya Reilly, *The Staff Engineer's Path* (O'Reilly, 2022), capítulo 3, "Creating the Big Picture". A página da O'Reilly retornou 403. Só notas de leitores: visão descreve um estado futuro; estratégia, um plano de ação; a visão não toma todas as decisões, mas remove fontes de conflito e ambiguidade. **Não atribuir definição a Reilly no artigo.**

### Fóruns entre times

- **Lido.** Andrew Harmel-Law, [Scaling the Practice of Architecture, Conversationally](https://martinfowler.com/articles/scaling-architecture-conversationally.html) (martinfowler.com, 15/12/2021). Processo de aconselhamento (*advice process*): qualquer pessoa pode tomar uma decisão de arquitetura, desde que consulte quem é afetado e quem tem experiência; não precisa seguir o conselho, mas precisa ouvi-lo e registrá-lo. Apoios: ADRs, fórum consultivo semanal e aberto (nada é aprovado nem bloqueado), princípios escritos pelos times, radar de tecnologia próprio. Limites: não cobre estratégia técnica; exige segurança psicológica; risco de o fórum ser dominado pelos "suspeitos de sempre"; principal falha é arquitetos que não confiam nas pessoas e fazem arquitetura paralela.
- **Lido.** Gergely Orosz, [Scaling Engineering Teams via RFCs: Writing Things Down](https://blog.pragmaticengineer.com/scaling-engineering-teams-via-writing-things-down-rfcs/) (03/10/2018, atualizado em 2022). Uber: processo de planejamento escrito desde cedo, aprovado por poucas pessoas e aberto a comentários de toda a engenharia; escalou de dezenas para alguns milhares de engenheiros; listas por área; modelos criados porque revisores repetiam as mesmas perguntas; ruído crescente. O texto não descreve o fim do processo. Conferido: "The noise levels will definitely increase", filtros de e-mail resolvem, e circulam bem menos planos do que se espera, mesmo com centenas ou milhares de engenheiros.
- **Lido.** Oxide Computer, [RFD 1: Requests for Discussion](https://rfd.shared.oxide.computer/rfd/0001) (sem data na página). Estados: pré-discussão, ideação, discussão, publicado, comprometido (implementado; o documento descreve o sistema), abandonado. Foco em discutir cedo, não em aprovar. A página não define quem pode escrever; incentiva qualquer membro do time a abrir um RFD. Parte dos RFDs é pública.
- **Lido.** Jeremiah Lee, [Spotify's Failed #SquadGoals](https://www.jeremiahlee.com/posts/failed-squad-goals/) (19/04/2020). Trabalhou na Spotify (a página diz que fez entrevista para gerente de produto em 2017 e entrou quando a empresa tinha cerca de 3.000 pessoas; não afirma ano de entrada nem cargo, por isso o artigo diz só "que trabalhou na Spotify"). O modelo de squads, tribos, capítulos e guildas foi "aspiracional e nunca totalmente implementado"; autonomia sem alinhamento (prioridades e processos entre times mal definidos); colaboração presumida, não ensinada. Guildas só aparecem na lista de vocabulário. Relato de uma pessoa, não estudo.
- **Não lido.** Henrik Kniberg e Anders Ivarsson, "Scaling Agile @ Spotify" (2012). Só citado através de Lee; não usar como fonte.

### Trabalho de bastidores

- **Lido.** Tanya Reilly, [Being Glue](https://www.noidea.dog/glue) (palestra de 2019, página atualizada). Exemplos: perceber quem está travado, revisar design docs atrás de lacunas, integrar gente nova, documentar, alinhar a direção; é liderança técnica, mas muitas vezes não é promovível; feito cedo demais, limita a carreira. Conselho: conversa explícita com o gestor sobre se conta; guardar artefatos (propostas, atas); "se você só faz cola, só fica melhor em cola". Gestores: dar crédito por "liderar", não por "ajudar"; distribuir de propósito.

### Já usados na série (não reler, só linkar)

- Bezos (escalar cedo), Bosworth, Kofman: `influencia-sem-autoridade`.
- Babcock et al. (2017): `priorizacao-e-ambiguidade`.
- DORA 2024 e o caso Trade Me: `engenharia-de-plataforma-enxuta`.

## Revisão (rodada 1, 2026-12-19) e o que mudou

- Novo bloco: como dar dono quando ninguém quer (traduzir o custo, dono com prazo e saída escritos, inclusive o staff como interino, e escolha explícita entre dono e aposentar). Leitura do texto, sem fonte.
- Caso Uber reescrito para ficar dentro das frases conferidas; ressalva de que Larson mandava no próprio time.
- Visão ruim: só o que Larson diz; a ligação com "visão antes das estratégias" marcada como inferência; exemplo marcado como hipotético.
- Frequências sem fonte trocadas por hipótese marcada; faixas de tamanho marcadas como ordens de grandeza do texto, com sinal de troca entre faixas.
- Colfer e Baldwin (2016) incluídos; guildas reduzidas e marcadas como opinião; repetições com os irmãos cortadas (Box, Reilly e o gestor, escalada); padronização forçada coerente com o caso Uber de 2023 em `engenharia-de-plataforma-enxuta`.

## Revisão (rodada 2, 2026-12-19) e o que mudou

- Corrigida a direção de compatibilidade: o consumidor antigo lendo evento novo é compatibilidade para frente; o artigo passou a dizer "evolução compatível", sem depender do nome do modo.
- Lee: só "que trabalhou na Spotify".
- Bloco do dono: critério de qual time (quem muda, quem sente o custo, quem sabe), quatro marcas de dono de verdade (plantão e catálogo, planejamento, mudança passa por ele, quem depende sabe a quem pedir) e aposentar com lista de consumidores e data. Opinião do texto.
- Orosz: aviso de que o texto de 2018 (atualizado em 2022) não diz se o processo continua.
- Larson: horizonte da visão só com o que ele diz. Ausência de estudo dita como "não conheço estudo".
- Harmel-Law: "seguras para pedir e dar conselho" no lugar de "segurança psicológica"; a decisão continua com quem a trouxe.
- Rótulo "torre de marfim" trocado ("Quem desenha no quadro branco"), porque o achado é sobre gestores. Fowler 2023 saiu de "Para aprofundar" (o corpo não o usa).
- Não dividido em partes, por decisão do coordenador.

## Análise crítica

- **A evidência forte é estreita.** O estudo de MacCormack e colegas mede uma direção (organização afeta modularidade) em cinco pares de software, sem provar causa; a revisão de Colfer e Baldwin (2016) mostra que o espelhamento não é universal. A manobra inversa de Conway é prática de consultoria (Thoughtworks), sem estudo que meça o efeito. O artigo deve dizer isso.
- **Team Topologies é vocabulário, não lei.** O próprio Fowler lembra que é modelo. Útil para nomear o modo de interação de uma dependência (colaboração com prazo, ou como serviço); perigoso como organograma a impor.
- **Estratégia de baixo para cima tem custo de sucesso.** O caso Uber, relatado pelo próprio Larson, é a melhor ilustração pública: funcionou sem patrocinador e mesmo assim gerou proliferação de serviços. Bom contraponto à ideia de que estratégia boa é só a que pega.
- **Fóruns: o critério é quem decide.** Harmel-Law (conselho, não aprovação) e Oxide (discussão, não aprovação) contra o comitê de revisão que aprova. O fórum vira burocracia quando passa a aprovar sem responder pelo resultado.
- **Guildas: só há relato.** O texto de Lee é de uma pessoa e não fala de guildas em detalhe; usar só para a ideia de "autonomia sem alinhamento".
- **Fontes antigas como marco:** Conway (1968), MacCormack (2012), LeRoy e Simons (2010). As demais são de 2018 a 2025.

## Perguntas ao autor

O autor não respondeu perguntas para este artigo; o texto foi escrito sem a experiência dele. Para uma revisão futura:

1. Já teve um problema que morava entre times e que nenhum time assumia? Como ele ganhou dono, e quanto tempo levou?
2. As empresas por onde passou tinham revisão de arquitetura, guilda ou RFC entre times? Algum desses fóruns virou pedágio? O que denunciava isso?
3. Já viu uma visão ou estratégia técnica escrita que ninguém usou? E uma que mudou como os times decidiam?
4. Já precisou que outro time priorizasse algo de que você dependia, sem ter autoridade sobre ele? O que ofereceu em troca, e funcionou?
5. Como gestor, como você avalia (ou avaliaria) o trabalho de bastidores entre times de um staff? Já viu alguém ser promovido ou travado por isso?
