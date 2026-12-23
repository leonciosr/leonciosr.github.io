---
title: 'Cultura e governança: o papel do staff'
description: 'Quem decide o que é uma resposta certa, o que um time de plataforma de IA centraliza e o que deixa com o produto, por que a governança que funciona roda no pipeline e não num comitê, o marco regulatório com datas de dezembro de 2026 e, para cada bloco da série, o sinal concreto que pede para rever a decisão.'
date: 2026-12-19
tags: ['IA', 'Staff Engineering', 'Arquitetura', 'Liderança']
series: system-design-era-ia
cover: ../../assets/blog/cultura-e-governanca-o-papel-do-staff.jpeg
---

Volte uma última vez à plataforma de reservas para pousadas que atravessa esta série (o cenário continua hipotético). É dezembro, um ano depois do protótipo de uma tarde. A empresa tem agora três produtos com modelo no caminho: o assistente de hóspedes, do time de atendimento; a extração de cláusulas dos contratos, do time de dados; e o resumo noturno que cada dono de pousada recebe por e-mail, do time de parcerias. Um quarto time quer lançar em fevereiro um agente que lê os e-mails dos donos de pousada e responde com ações sobre as reservas.

Na reunião de planejamento do ano, a diretora de tecnologia propõe o que parece prudente: um comitê de IA, com uma pessoa de cada área, que se reúne a cada quinze dias e aprova todo modelo novo, toda ferramenta nova e toda mudança relevante de instruções. Antes de dizer sim, a engenheira staff que acompanha os três produtos faz uma lista do que deu errado no ano, ou está dando errado agora, e pergunta, item por item, se o comitê teria visto.

- A gerente de atendimento, que decidia o que era uma resposta certa do assistente, mudou de área em outubro. Desde então ninguém lê conversas. O juiz automático (o modelo que dá nota às respostas) continua dando nota toda noite, mas o modelo do juiz foi trocado em novembro e ninguém recalibrou.
- Os três times têm três scripts de avaliação, três formatos de registro e três jeitos de guardar o conteúdo das conversas. Um deles guarda o texto inteiro por um ano, e ninguém sabe dizer por quê.
- O agente do quarto time vai ler e-mails de fora (conteúdo não confiável), consultar reservas (dado privado) e enviar e-mails (saída para fora). É a combinação que [Segurança por arquitetura](/blog/seguranca-por-arquitetura/) chama de trifeta letal, e não é trabalho de ninguém perceber isso.
- Depois do incidente dos cachorros, contado em [Degradação silenciosa e observabilidade](/blog/degradacao-silenciosa-e-observabilidade/), imagine que a reunião desta empresa tenha começado por "quem subiu aquela configuração?". Desde então o time de infraestrutura pede aprovação por escrito para qualquer mudança no gateway, e mudanças pequenas esperam dias.
- Todos os times dizem que as instruções novas ficaram melhores. Nenhum comparou com a versão anterior nos mesmos casos.

O comitê teria visto o terceiro item, se alguém o levasse à pauta. Não teria visto o primeiro, que é uma ausência; nem o segundo, que está espalhado em três repositórios; e teria piorado o quarto, que já é uma fila. O quinto ele não teria como julgar, porque ninguém mediu.

A ideia que este artigo defende, e que fecha a série:

**Governança de um sistema com modelo no caminho do valor não é um comitê que aprova mudanças. É um critério de qualidade com dono humano nomeado, um instrumento que mede esse critério e que só vira plataforma compartilhada quando o número de produtos pede, e as regras sem exceção legítima conferidas pela máquina no pipeline. O que sobra para as pessoas é o que só pessoas julgam: a meta, o risco aceito e a leitura das conversas. E cada decisão de arquitetura da série é uma aposta com um sinal de revisão escrito ao lado, não com uma data no calendário. Desenhar esse arranjo e manter a lista de sinais viva é o trabalho do staff.**

## O que já está em outro artigo

Quatro assuntos vizinhos já têm casa no site, e este artigo os usa sem repetir. A mecânica de política como código (onde a regra roda, aviso com data para virar bloqueio, exceção que vence, FinOps e a linha de tokens na fatura) está em [Governança que roda no pipeline](/blog/governanca-no-pipeline-e-finops/). A política de IA para times que *constroem software* com agentes, e o que o DORA mediu sobre postura clara, está em [Política para times](/blog/politica-para-times/), da série [Trabalhando com IA na Engenharia](/series/ia-na-engenharia/); aqui o assunto é o modelo dentro do produto. O debate entre o relatório do DORA e o estudo da METR, em detalhe, está em [Não existe oráculo](/blog/nao-existe-oraculo/). E o postmortem de um incidente de qualidade, com impacto estimado e linha do tempo do sinal à ação, está no artigo de [degradação silenciosa](/blog/degradacao-silenciosa-e-observabilidade/#o-postmortem-de-qualidade-sem-culpa). Influência sem autoridade formal, que é como o staff põe isto em prática, é assunto da série [Engenharia Staff+ Hoje](/series/engenharia-staff-hoje/).

## Três trade-offs que são um problema só

A cena tem cinco sintomas, mas eles vêm de três tensões, e as três têm a mesma raiz: gerar ficou barato, e conferir não.

**Velocidade de geração contra entendimento.** Mudar as instruções de um assistente leva minutos. Um agente de código escreve o roteador, o script de avaliação e o esquema da tabela de traços numa tarde. O que não ficou mais rápido é alguém entender por que o sistema respondeu o que respondeu. O artigo [Entender o que você entrega](/blog/entender-o-que-voce-entrega/) trata disso no código com o nome que circula desde o começo de 2026, dívida de compreensão (Addy Osmani e Margaret-Anne Storey escreveram sobre ela em março): a distância entre quanto do sistema existe e quanto dele alguém entende de verdade. O [Radar de abril de 2026](https://www.thoughtworks.com/about-us/news/2026/combat-ai-cognitive-debt-radar-v34) da Thoughtworks pôs o assunto no centro, falando em dívida cognitiva que cresce à medida que a IA gera mais código. Num produto com modelo, ela tem uma forma a mais: o comportamento não está só no código, está no artefato inteiro (modelo, instruções, contexto, juiz), e ninguém lê o artefato inteiro numa revisão de PR. O teste prático que eu usaria é perguntar a alguém que não escreveu as instruções por que o assistente recusa uma pergunta específica. Se a resposta for "teria que rodar para ver", o time está acumulando a dívida.

**Comitê de arquitetura contra arquitetura declarativa.** A resposta instintiva à velocidade é pôr uma porta na frente dela. O problema é que a porta enxerga o que alguém decide levar até ela, cobra a mesma espera da mudança trivial e da perigosa, e não vê nada que mude por fora. A alternativa, que Kyle Howard e coautores chamaram de [arquitetura declarativa](https://www.infoq.com/articles/architectural-governance-ai-speed/) num artigo publicado pela InfoQ em março de 2026, é transformar as decisões em declarações que uma máquina lê e confere no caminho da entrega. Uma frase da conclusão deles resume a tese: código ficou abundante, alinhamento não. E uma frase do texto resume o risco: governança que vive fora do pipeline de entrega vai ser contornada.

**Percepção contra medição.** O time sente que a resposta melhorou; só a avaliação pareada nos mesmos casos diz se melhorou, e a seção própria mais adiante mostra por que a sensação não decide.

As três tensões pedem a mesma coisa: decidir o que só uma pessoa pode julgar, dar dono a isso, e entregar todo o resto para a máquina conferir. As próximas seções fazem isso em quatro frentes: a cultura de avaliação, a medida, a governança no pipeline e a plataforma.

## Cultura de avaliação: o critério tem dono

O sintoma mais grave da cena é o que não aparece em painel nenhum: ninguém decide mais o que é uma resposta certa. O juiz noturno continua produzindo um número, e o número continua com cara de medida, mas ele mede um critério que ninguém revisa desde outubro, com um juiz que ninguém recalibrou desde novembro. O instrumento roda; o dono saiu.

### Quem é dono do critério

O artigo [Evals como CI](/blog/evals-como-ci/#quem-é-dono) separou três donos: o critério e a meta são do produto, o instrumento é da plataforma quando ela existe, e rodar a avaliação é de quem muda. A cultura começa por levar o primeiro a sério, e ele tem três propriedades que vale escrever.

É **uma pessoa**, não um grupo. O [FAQ de avaliação de Hamel Husain e Shreya Shankar](https://hamel.dev/blog/posts/evals-faq/), atualizado em novembro de 2026, recomenda para empresas pequenas e médias uma única pessoa do domínio como "ditador benevolente" do critério, e observa que, se são precisos cinco especialistas para julgar uma única interação, o escopo do produto talvez esteja largo demais. Grupo decide por consenso quando consegue se reunir; uma pessoa decide na terça-feira.

É **alguém do domínio**, não quem escreve as instruções. Na pousada, quem sabe se omitir o prazo de cancelamento é falha grave é alguém de atendimento, não o engenheiro do prompt. O mesmo FAQ chama de grande erro, na maior parte dos casos, terceirizar a análise de erro, porque quem rotula de fora perde o conhecimento que não está escrito em lugar nenhum.

E é **um papel com nome e substituto**, porque pessoas mudam de área. A troca do dono do critério é uma mudança de arquitetura: o critério escrito, a tabela de falhas nomeadas e a última calibração do juiz precisam passar de mão com data, como passa o plantão de um serviço. Na cena, a gerente de atendimento saiu e o critério ficou órfão sem que nenhum alarme tocasse. A trava barata para isso cabe num arquivo: o critério de cada produto declara o dono, e o pipeline falha se o dono não estiver na lista de pessoas ativas (no time pequeno, uma lista de nomes mantida à mão; não precisa de integração com o RH).

### Ler conversas, toda semana

O segundo pilar é um ritual, e é fácil de perder quando a empresa cresce, porque não produz artefato visível. Ler conversas reais é a única fonte de sinal que acha a falha que ninguém nomeou: o juiz só mede o que alguém já descreveu, e o painel só mostra o que alguém já pôs nele.

As fontes convergem no ritmo. O FAQ recomenda, entre as análises de erro maiores, revisar de 10 a 20 traços por semana, olhando os pontos fora da curva, refazer a análise depois de mudanças significativas (funcionalidade nova, troca de instruções ou de modelo) e olhar pelo menos uma centena de traços novos a cada ciclo de revisão, que o FAQ põe em duas a quatro semanas. A [Anthropic, no texto de janeiro de 2026 sobre avaliação de agentes](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), diz que lê as transcrições regularmente e que não há como saber se os avaliadores automáticos funcionam sem ler as transcrições e as notas que eles deram. O LinkedIn, num relato de [abril de 2024](https://www.linkedin.com/blog/engineering/generative-ai/musings-on-building-a-generative-ai-product) (anterior aos modelos de hoje, citado como marco), montou com linguistas internos ferramentas e processo para avaliar até 500 conversas por dia.

O que separa o ritual do teatro são três detalhes. A leitura tem **ordem**: primeiro as conversas com sinal ruim (reformulação, escalonamento, polegar para baixo), depois uma amostra sorteada, porque a seleção por sinal ruim só acha a falha que o usuário percebeu; a que ele não percebeu está nas conversas que pareciam boas. A leitura **produz uma linha** numa tabela de falhas, com contagem, e não uma impressão; uma semana sem nenhuma linha nova é dado também. E a leitura **roda entre pessoas**: o dono do critério lê sempre, e a cada semana lê junto alguém de engenharia diferente. É um antídoto barato para a dívida cognitiva da seção anterior: quem leu vinte conversas reais do produto sabe por que ele recusa aquela pergunta.

### Incidente de qualidade é incidente

O terceiro pilar é decidir, antes do primeiro caso, que uma resposta errada em escala é um incidente, com severidade, plantão e postmortem, e não um "ajuste de prompt". Sem essa decisão, o incidente de qualidade vira conversa de corredor, e a correção vira uma edição silenciosa das instruções.

A severidade precisa de uma régua própria, porque o incidente de qualidade não derruba nada. Uma régua possível, escrita pelo dono do critério junto com quem cuida de incidentes: uma classe de falha grave (dinheiro, dado de outra pessoa, promessa que a empresa vai ter que cumprir) vira incidente a partir da primeira ocorrência confirmada em produção; as outras, quando a taxa estimada passa do orçamento de acerto combinado. A tabela de falhas da leitura semanal é o lugar natural para essa régua morar.

O postmortem segue o processo de sempre, que [Incidentes graves e postmortems sem teatro](/blog/incidentes-graves-e-postmortems-sem-teatro/) detalha, e o artigo de degradação mostrou o que muda nele quando o incidente é de qualidade. O que interessa aqui é a cultura, e a cena mostra o atalho que a destrói: a pergunta "quem subiu aquela configuração?". O nome certo do que se procura é **mudança causadora**, e a pergunta útil é por que o processo deixou aquela mudança chegar à produção sem passar pelo portão de avaliação e por que nenhum sinal a ligou às reclamações. Quando o postmortem procura uma pessoa, o risco é de duas coisas: quem viu uma resposta estranha deixar de reportar, e o time apontado responder com aprovação manual para tudo, que foi exatamente o quarto sintoma da cena. A fila de aprovações do gateway não é excesso de zelo; é o custo de um postmortem que procurou uma pessoa em vez da mudança causadora.

A ação de um postmortem de qualidade é uma trava, não uma promessa. "Vamos acompanhar a qualidade mais de perto" não muda nada; "toda mudança na configuração do gateway roda o conjunto de avaliação contra a configuração nova antes do merge" muda, e é conferida pela máquina. É a ponte para a seção sobre o pipeline.

## Percepção contra medição

A pesquisa de produtividade com IA deu ao setor um exemplo didático de por que a sensação não decide. O [relatório do DORA de 2025](https://blog.google/technology/developers/dora-report-2025/) (o programa de pesquisa do Google sobre desempenho de entrega de software), com quase 5 mil profissionais, mostra 90% de adoção, mais de 80% dizendo que a IA aumentou a produtividade e 30% confiando pouco ou nada na IA; o resumo do próprio relatório é que a IA funciona como espelho e multiplicador da organização em volta. É um questionário: mede o que as pessoas dizem. Em julho de 2025, a [METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), uma organização independente que avalia capacidades de IA, mediu tempo num ensaio controlado e viu desenvolvedores experientes levarem 19% mais tempo com IA enquanto achavam ter ganhado. Até 19 de dezembro de 2026, o DORA não publicou um relatório de 2026, segundo a [página de pesquisa](https://dora.dev/research/).

A continuação é o que torna o caso útil para governança, e não só para debate. Ao tentar repetir o estudo, a METR [anunciou em fevereiro de 2026](https://metr.org/blog/2026-02-24-uplift-update/) que o desenho deixou de dar uma leitura confiável: de 30% a 50% dos participantes disseram deixar de enviar tarefas que não queriam fazer sem IA, e a organização chamou o próprio dado de evidência muito fraca, embora ache provável que o ganho hoje seja maior que em 2025. Em maio, uma [pesquisa da METR com 349 profissionais técnicos](https://metr.org/blog/2026-05-11-ai-usage-survey/) encontrou mediana autodeclarada de 1,4 a 2 vezes no valor do trabalho, com o aviso explícito dos autores de que resultado de questionário não está necessariamente ancorado na realidade. Até a data deste artigo, o estudo redesenhado não tem resultado publicado.

A lição não é escolher um lado sobre produtividade ([Não existe oráculo](/blog/nao-existe-oraculo/) faz essa discussão). É dupla: a sensação já errou de sinal num estudo controlado, e medir direito é difícil a ponto de quem mediu ter refeito o desenho.

Traduzida para o assistente das pousadas, a regra que eu adotaria é esta: **percepção dispara investigação; medida decide.** "Os hóspedes estão gostando mais" e "o time acha que ficou melhor" são motivos ótimos para rodar a comparação pareada nos mesmos casos, com a margem que [Evals como CI](/blog/evals-como-ci/#quantos-casos-provam-o-quê) ensinou a calcular. Não são motivo para liberar. E o inverso também vale: uma medida que contradiz a percepção de todo mundo merece desconfiança do instrumento antes de qualquer decisão, porque o juiz pode estar descalibrado, como estava na cena.

## Governança que vive no pipeline, não em comitê

A proposta do comitê de IA tem uma objeção empírica antiga. Em 2019, o DORA concluiu que aprovação pesada de mudanças, por um comitê externo ao time, [tem impacto negativo no desempenho de entrega](https://dora.dev/capabilities/streamlining-change-approval/) e não encontrou evidência de que uma revisão externa formal reduza a taxa de falha das mudanças. A recomendação foi revisão entre pares registrada na plataforma de código, automação, controles na plataforma e escrutínio extra só para a mudança de alto risco, marcada cedo. É um achado de antes dos modelos de linguagem, citado aqui como marco, e é sobre mudança de software em geral. Mas o mecanismo que ele descreve (a fila produz lotes maiores, e lote maior falha mais) piora quando a mudança custa minutos para ser gerada.

O comitê não some; muda de função. A mesma página do DORA sugere que ele deixe de ser porteiro e passe a desenhar o processo. Em termos desta série: o grupo que se reuniria a cada quinze dias para aprovar prompts passa a se reunir uma vez por trimestre para revisar as regras do pipeline, a lista de sinais da última seção e os riscos aceitos.

### O que a máquina confere num produto com modelo

A pergunta para cada regra é a de [Da prosa à máquina](/blog/da-prosa-a-maquina/): ela não tem exceção legítima, é detectável com precisão e estável? Se sim, vai para o pipeline. A tabela aplica isso às decisões que a série tomou.

| Decisão da série | Quem decide | O que a máquina confere, e onde | O que fica para julgamento |
|---|---|---|---|
| Que modelos podem rodar em cada ambiente | Plataforma, ou o dono da política enquanto não houver plataforma | No *pull request* (PR, o pedido de integração de código): o artefato de cada funcionalidade só aponta para modelos da lista do ambiente | Se o modelo é bom o bastante para aquela tarefa |
| Toda chamada a modelo passa pela função ou pelo gateway | Plataforma | No PR: nenhuma chave de fornecedor no código nem em variável literal; na rede, saída para o fornecedor só a partir do gateway | Se a política do gateway é a certa |
| Artefato fixado junto (modelo, versão da API, parâmetros, instruções, esquema, juiz), como em [O modelo é uma dependência versionada](/blog/o-modelo-e-uma-dependencia-versionada/) | Time do produto | No PR: mudança em qualquer linha do artefato roda o conjunto de avaliação; o portão bloqueia o que o instrumento mede com folga | Se a meta de acerto continua certa |
| Critério, conjunto de casos e juiz | Dono do critério | No PR: mudança nesses arquivos exige aprovação do dono declarado (o arquivo `CODEOWNERS`, que diz quem aprova cada pasta); dono fora da lista de pessoas ativas faz o pipeline falhar | O que é uma resposta certa |
| Retenção do conteúdo das conversas | Produto, com quem responde por dados pessoais | Na configuração: prazo declarado por produto e conferido contra o máximo da política | Se o prazo cobre o tempo de detecção |
| Ferramenta nova com saída para fora (e-mail, webhook, chamada a terceiro) | Revisão de risco | No PR: a lista de ferramentas do agente só ganha uma com saída para fora se houver um registro de revisão com data | Se a combinação de dado privado, conteúdo não confiável e saída para fora foi quebrada |

Duas coisas na tabela merecem destaque. A primeira é a última linha: ela é o único portão humano no PR que eu poria como obrigatório para todo produto, e ele é estreito de propósito. Não aprova instruções, modelo ou contexto; aprova a entrada de uma capacidade de agir no mundo, que é onde o erro deixa de ser desfeito com uma reversão. A confirmação humana por ação, em tempo de execução, é outra coisa: é a das faixas de risco de [Segurança por arquitetura](/blog/seguranca-por-arquitetura/), que também explica por que a combinação das três pernas numa mesma sessão é a perigosa.

A segunda é a coluna da direita, que nunca fica vazia. A máquina confere presença, forma e origem; não julga qualidade. Os próprios autores do artigo da InfoQ de 2026 admitem que a ferramenta determinística só aplica o que lhe disseram e que o julgamento acumulado não cabe numa regra de verificação automática de código. Uma regra que tenta julgar ("as instruções devem ser claras") volta a ser uma reunião, agora com um robô na frente.

### Como a regra entra

A mecânica de levar cada linha da tabela do aviso ao bloqueio, com data marcada, exceção com dono e vencimento e um teste negativo que precisa ser recusado, está em [Governança que roda no pipeline](/blog/governanca-no-pipeline-e-finops/), e vale sem mudança. Há um ajuste que um produto com modelo pede: a regra mais importante da tabela (o portão de avaliação) depende de um instrumento que pode estar errado. Por isso o portão de qualidade convive com uma válvula que regra de segredo não tem: o dono do critério pode liberar uma mudança que o portão barrou, por escrito, com motivo, e a liberação vira um caso novo no conjunto. Se as liberações se acumulam, o problema é o instrumento, não o time.

## Time de plataforma de IA: o que centralizar e o que deixar

O segundo sintoma da cena (três scripts, três formatos, três políticas de retenção) é o argumento clássico para um time de plataforma. A conta que justifica qualquer plataforma, que [Engenharia de plataforma enxuta](/blog/engenharia-de-plataforma-enxuta/) faz com cuidado, é trabalho repetido vezes número de times, menos o custo de manter a versão compartilhada. Com modelos, a conta tem um termo a mais: o que não é compartilhado também não é comparável. Três scripts de avaliação dão três números que ninguém consegue pôr lado a lado, e três formatos de traço tornam impossível responder "quantos clientes foram afetados" quando o problema é do gateway que os três usam.

### O que centraliza

A linha que eu traçaria segue a pergunta de [Política para times](/blog/politica-para-times/), aplicada ao produto: se um time errar aqui, quem paga, e dá para desfazer? Centraliza-se o que vaza para os outros ou o que precisa ser igual para ser comparável.

- **O ponto de saída para os modelos**: a função ou o gateway, com identidade, cota, retirada de dado pessoal, fornecedores permitidos e registro, como em [Gateway e roteamento de modelos](/blog/gateway-e-roteamento-de-modelos/). Se um time contorna, a política inteira passa a valer pela metade.
- **O instrumento de avaliação**: o executor que roda conjuntos no CI, o formato do caso, a ferramenta de anotação, a calibração do juiz como procedimento. É o que a Anthropic descreve no texto de janeiro de 2026: times dedicados donos da infraestrutura de avaliação, com especialistas e times de produto contribuindo a maior parte das tarefas e rodando as avaliações eles mesmos.
- **O traço e a observabilidade**: o formato do registro de cada resposta, com as versões que a produziram, e as fatias que [Degradação silenciosa](/blog/degradacao-silenciosa-e-observabilidade/) pediu em toda métrica de qualidade.
- **A política conferida**: a lista de modelos por ambiente, a retenção máxima, o catálogo de artefatos com as datas de aposentadoria, a revisão de ferramentas com saída para fora.

### O que fica com o produto

E fica com cada time o que define o produto, porque é ali que mora o conhecimento que não se transfere:

- **o critério, a meta e o conjunto de casos**, com o dono do critério do próprio domínio;
- **as instruções e o contexto**: que fontes o modelo lê, com que frescor e com que permissão, como em [Contexto é um pipeline de dados](/blog/contexto-e-um-pipeline-de-dados/);
- **o que o usuário vê quando o modelo erra**: o degrau, a pessoa para quem escala, a fonte na tela;
- **a escolha do modelo dentro da lista**, com a avaliação que a sustenta.

O LinkedIn, no relato de 2024, montou exatamente essa divisão com outros nomes: um grupo horizontal pequeno, dono da hospedagem, das ferramentas de avaliação, dos modelos globais de instruções (identidade do agente, histórico, defesa contra tentativa de burlar as regras) e dos componentes de interface; e grupos verticais com autonomia sobre cada agente. O post registra o preço sem rodeio: ganharam velocidade e pagaram em fragmentação, porque agentes com modelos, instruções e ferramentas diferentes tornaram difícil manter uma experiência uniforme. É o equilíbrio que nenhuma divisão elimina, só escolhe onde pagar.

O erro na direção oposta é a plataforma que vira dona do critério. Quando o time central passa a decidir se a resposta do assistente de hóspedes está boa, ele decide sem conhecer hóspedes, e o time de produto passa a otimizar a nota da plataforma em vez do produto. O sinal é fácil de ver: a pergunta "isso está certo?" passa a ser respondida por quem não fala com cliente.

### Quando criar, e de que tamanho

Os limiares a seguir são estimativa minha, calibrada pela leitura dos sinais de troca dos artigos da série e não por medição; ajuste ao seu contexto.

Com um ou dois produtos, não há plataforma. Há uma biblioteca, um arquivo de política e uma pessoa que cuida dos dois como parte do trabalho. Criar um time aqui é o impulso de [A bazuca e o carro básico](/blog/a-bazuca-e-o-carro-basico/).

O primeiro sinal de plataforma é o segundo time reinventando a mesma peça: o segundo script de avaliação, a segunda tabela de traços, a segunda lista de modelos. Os artigos da série chegaram a esse sinal por caminhos diferentes ([gateway](/blog/gateway-e-roteamento-de-modelos/#do-tamanho-do-seu-problema), [evals](/blog/evals-como-ci/#do-tamanho-do-seu-problema), [observabilidade](/blog/degradacao-silenciosa-e-observabilidade/#do-tamanho-do-seu-problema)), e tem a vantagem de não depender de opinião: é só contar. Nesse ponto, uma pessoa com metade ou todo o tempo dedicado, dona da biblioteca, do executor de avaliação e do formato de traço, resolve. Ela ainda não é um time; é um dono.

O time propriamente dito, com três a cinco pessoas, faz sentido quando três coisas acontecem juntas: vários produtos (eu diria a partir de uns cinco) dependem das peças compartilhadas, o gateway passou a ser caminho crítico com objetivo de disponibilidade próprio, e as migrações de modelo começaram a se sobrepor no mesmo trimestre. Abaixo disso, o time de três pessoas corre o risco que [Engenharia de plataforma enxuta](/blog/engenharia-de-plataforma-enxuta/) descreve: construir o portal antes de ter o problema.

E o critério de sucesso não é adoção. Uma plataforma de IA medida pelo número de times que a usam aprende a obrigar. A medida que eu usaria é o tempo que um produto novo leva da primeira chamada ao modelo até ter avaliação no CI, traço com versões e um dono do critério declarado; e, do lado do risco, quanto tempo a empresa leva para responder "estamos expostos?" quando um fornecedor anuncia a aposentadoria de um modelo ou sai um caso público de injeção de instruções.

## O marco regulatório, em alto nível

Esta seção não interpreta lei. Diz o que está em vigor e o que está em discussão, com as datas conferidas em 19 de dezembro de 2026, para que o staff saiba quando a conversa com o jurídico precisa acontecer.

**União Europeia.** O AI Act, o regulamento europeu de IA, entrou em aplicação em camadas. Segundo a [página da Comissão Europeia](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), as práticas proibidas e a obrigação de letramento em IA valem desde 2 de fevereiro de 2025; as obrigações dos modelos de propósito geral, desde 2 de agosto de 2025; o regulamento se aplica em geral desde 2 de agosto de 2026, com exceções, e as regras de transparência começaram a valer em agosto de 2026, com prazos próprios para alguns itens (confira com o jurídico). A proibição mais recente, a de sistemas que geram conteúdo sexual explícito sem consentimento (os aplicativos de "nudificação") e material de abuso infantil, vale desde 2 de dezembro de 2026. Em julho de 2026, o pacote de simplificação conhecido como Omnibus Digital de IA [entrou em vigor](https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force) (27 de julho) e adiou as obrigações dos sistemas de alto risco: as dos usos listados no Anexo III (como biometria, educação e emprego) passam a valer em **2 de dezembro de 2027**; as dos sistemas embarcados em produtos já regulados (Anexo I), em 2 de agosto de 2028. Se ele se aplica a uma empresa brasileira é pergunta para o jurídico (a Comissão e o texto do regulamento definem o alcance), não para este texto.

**Brasil.** O PL 2338/2023, o marco legal da IA, foi aprovado pelo Senado em dezembro de 2024 e está na Câmara. Em 16 de dezembro de 2026, o plenário [aprovou a urgência](https://www.camara.leg.br/noticias/1330391-plenario-aprova-urgencia-para-cinco-projetos-de-lei-acompanhe), o que permite votar direto em plenário; em 17 de dezembro, a [Agência Câmara](https://www.camara.leg.br/noticias/1331185-camara-pode-votar-na-segunda-feira-projeto-que-regulamenta-a-inteligencia-artificial) informou que a votação do mérito deve ficar para segunda-feira, 21 de dezembro (a data foi anunciada pelo presidente do Senado, e a matéria não confirma a sessão). Na votação da urgência, o relator, deputado Aguinaldo Ribeiro, ainda não havia divulgado o parecer, e parte dos deputados reclamou de não conhecer as mudanças ao texto. Isso é previsão de pauta, consultada em 19 de dezembro de 2026, não fato consumado. Se a Câmara alterar o texto do Senado, o projeto volta ao Senado antes de ir à sanção. Ou seja: na data deste artigo não há lei, e o texto que vier pode ser diferente do que circulou ao longo de 2025 e 2026. Confira a situação antes de citar qualquer obrigação.

Na minha leitura, que não é parecer jurídico, o que interessa à arquitetura não depende do texto final. As obrigações do AI Act e do texto que o Senado aprovou em 2024 (registro do que o sistema fez, documentação de como foi avaliado, supervisão humana proporcional ao risco, transparência para quem interage com ele) pedem evidência, e evidência é o que a série construiu: o artefato fixado com versões, o traço de cada resposta, o conjunto de avaliação versionado com o critério e o dono, a revisão registrada da ferramenta com saída para fora. Um time que tem isso entra na conversa com o jurídico mostrando o que já existe. Um time que não tem vai descobrir que reconstruir a evidência de seis meses atrás é a parte cara, e às vezes impossível, quando o conteúdo já foi apagado pelo prazo de retenção. Isso não é argumento para guardar tudo: o que se guarda por mais tempo é a camada de metadados (versões, caminho, resultados das verificações, o critério e o conjunto de avaliação), não o texto das conversas, que segue o prazo curto decidido com quem responde por dados pessoais. A responsabilidade, nas palavras de um [artigo da InfoQ de dezembro de 2025](https://www.infoq.com/articles/architects-ai-era/) sobre o papel do arquiteto, continua humana.

## Quando usar e quando evitar

**Use** o arranjo inteiro (dono do critério, leitura semanal, incidente de qualidade declarado, regras no pipeline) a partir do momento em que a saída do modelo chega a alguém fora do time sem revisão humana. Antes disso, o dono do critério e a leitura semanal bastam, e já são o que separa um protótipo de um produto.

**Evite** duas coisas que não aparecem em outro lugar deste artigo. Escrever a política antes de ter o inventário: que modelos estão em uso, com que chaves, guardando o quê, por quanto tempo; política sem esse mapa é opinião. E nomear como dono do critério quem não tem tempo para ler conversas: um dono sem horas reservadas é um nome num arquivo, e o pipeline vai conferir o nome, não a leitura.

## Como falha em produção

Estas falhas são de organização, mas aparecem como sintomas técnicos, e é por eles que o staff as encontra.

**1. O critério órfão.** Sintoma técnico: a última calibração do juiz é mais antiga que a última troca do modelo do juiz, ou a tabela de falhas não ganha linha há semanas. Defesa: calibração com data, que o pipeline compara com a versão do juiz.

**2. O comitê contornado.** Sintoma técnico: a fatura do fornecedor maior que a soma do registro do gateway; a diferença é o tamanho da política que você acha que aplica e não aplica. Defesa: saída de rede para os fornecedores só a partir do gateway, e a comparação mensal que [Gateway e roteamento](/blog/gateway-e-roteamento-de-modelos/#como-decidir-visão-staff) já pedia.

**3. A plataforma que mede adoção.** O painel da plataforma mostra quantos produtos usam o gateway e quantos conjuntos de avaliação existem. Os dois sobem; nenhum diz se as respostas estão certas. Sintoma técnico: conjuntos de avaliação com poucos casos que nunca crescem e portões que nunca barram. Defesa: medir o tempo até o primeiro portão útil de um produto novo e a idade média do caso mais novo de cada conjunto.

**4. A leitura que vira teatro.** Sintoma técnico: nenhuma linha nova na tabela de falhas e nenhum caso novo no conjunto, semana após semana. Defesa: a leitura só termina com uma linha, nem que seja "nada novo, 20 conversas, estas fatias".

**5. O postmortem que procura a pessoa.** Sintoma técnico: mudanças nas instruções logo depois de reclamações, sem caso novo no conjunto e sem incidente associado. Defesa: toda correção de qualidade em produção leva para o conjunto o caso que a motivou.

**6. A regra que confere presença e é lida como qualidade.** O pipeline exige que todo produto tenha um conjunto de avaliação, e todo produto tem um, com dez casos escritos no primeiro dia. Sintoma técnico: um portão que passa sempre. Defesa: a regra confere presença; a qualidade do conjunto é pergunta da revisão trimestral, feita por gente, com o número de falhas nomeadas que ele cobre.

**7. O sinal sem dono.** Cada artigo da série terminou com sinais de troca. Se ninguém é dono de olhar para eles, a arquitetura congela na versão do primeiro trimestre, e a decisão de usar uma biblioteca em vez de um gateway, correta com dois times, continua de pé com doze. Sintoma técnico: nenhum dos sinais da tabela final tem um painel, um alerta ou um item recorrente na revisão. Defesa: a tabela da última seção, que tem uma coluna de quem olha cada sinal.

## Do tamanho do seu problema

Os custos aqui são quase todos de gente. Para pôr número, uso a mesma hipótese de [Da curva ao chão](/blog/da-curva-ao-chao/#do-tamanho-do-seu-problema): uma hora de especialista a US$ 30 (troque pelo valor da sua casa). Ferramentas, com preços consultados em 19 de dezembro de 2026, como ordem de grandeza.

**Time pequeno, um ou dois produtos, sem plataforma.** Três peças.

- **Uma pessoa dona do critério por produto**, do domínio, com o nome e um substituto escritos no repositório.
- **Um arquivo de política** no repositório principal, curto e estruturado o bastante para o CI ler: modelos permitidos por ambiente, que dado pode ir para qual fornecedor, prazo máximo de retenção do conteúdo, lista de ferramentas com saída para fora e a data da revisão de cada uma. O texto em prosa explica o porquê; o CI confere as listas.
- **Uma revisão semanal de uma hora com duas pessoas**: o dono do critério e uma pessoa de engenharia discutem as 20 conversas lidas, atualizam a tabela de falhas e olham os sinais da tabela final que se aplicam. O resto das horas do dono do critério é a leitura individual e a manutenção da tabela.

Custo: umas duas a três horas por semana do dono do critério e uma hora de engenharia (três a quatro horas por semana no total), umas 14 a 16 horas por mês, uns US$ 420 a US$ 480 na hipótese. Ferramenta nova: nenhuma, se os traços estão numa tabela do banco, como em [Degradação silenciosa](/blog/degradacao-silenciosa-e-observabilidade/#do-tamanho-do-seu-problema). O sinal de troca é o segundo time reinventando uma peça, ou a pergunta "estamos expostos?" levando mais de um dia para ter resposta.

**Três a quatro produtos: um dono das peças compartilhadas.** Tudo acima, mais uma pessoa com metade ou todo o tempo dona da biblioteca de chamada ao modelo, do executor de avaliação, do formato de traço e do arquivo de política, que agora é configuração distribuída com versão. Os critérios continuam com os produtos. Custo: de 80 a 160 horas por mês dessa pessoa, uns US$ 2.400 a US$ 4.800 na mesma hipótese, mais, se a empresa preferir uma ferramenta hospedada de traço e anotação, algo entre US$ 29 e US$ 199 por mês de entrada no [Langfuse](https://langfuse.com/pricing) antes do excedente por volume. O sinal de troca é o gateway virar caminho crítico de vários produtos ou duas migrações de modelo caírem no mesmo trimestre.

**Muitos produtos e times: o time de plataforma de IA.** Três a cinco pessoas donas do gateway como serviço, do instrumento de avaliação, da observabilidade, do catálogo de artefatos com as datas de aposentadoria e da revisão das ferramentas com saída para fora; um grupo trimestral (o comitê, com a função nova) que revisa regras, sinais e riscos aceitos. Custo dominante: salários, umas 500 a 800 horas por mês, uns US$ 15 mil a US$ 24 mil na hipótese, que precisa ser trocada pelo custo real de engenharia da sua casa, provavelmente maior. Ferramentas comerciais entram por consulta de preço. O sinal de que esse arranjo quebrou é a fila: pedidos de exceção ou de revisão esperando mais que uns poucos dias úteis, ou produtos montando peças por fora da plataforma.

A conta que eu faria antes de escolher: some, no último ano, as horas gastas em incidentes de qualidade, em migrações de modelo feitas às pressas e em perguntas de auditoria ou de cliente que exigiram arqueologia. Se a soma for menor que as horas da opção seguinte, fique onde está.

## Como decidir (visão staff)

Numa revisão de fim de ano como a da cena, eu não discutiria primeiro o comitê. Faria cinco perguntas.

A primeira é **quem decide o que é uma resposta certa, produto por produto, e quando essa pessoa leu conversas pela última vez**. Se a resposta for um time ou um cargo, não há dono. Se for um nome que não lê há um mês, há um dono no papel.

A segunda é **o que a máquina já confere, e o que depende de alguém lembrar**. Passe pelas linhas da tabela de governança. Cada uma que depende de memória é candidata a regra no pipeline; cada uma que exige julgamento é candidata à revisão trimestral. Nenhuma é candidata a uma reunião quinzenal.

A terceira é **o que é compartilhado porque precisa ser comparável, e o que é compartilhado só porque alguém centralizou**. Gateway, instrumento, traço e política precisam ser iguais. Critério, instruções e contexto precisam ser do produto.

A quarta é **qual é a evidência que existiria se alguém de fora perguntasse amanhã como uma resposta de três meses atrás foi produzida e avaliada**. É a pergunta que o regulador, o cliente corporativo e o jurídico vão fazer, cada um com o seu vocabulário.

E a quinta, que fecha a série: **cada decisão de arquitetura tomada até aqui tem o sinal que pede para revê-la, com dono?** As decisões da série foram escritas no tamanho do problema de hoje, de propósito. A garantia de que continuam certas não é uma revisão anual; é um sinal observável, escrito ao lado da decisão, que alguém olha.

### Os sinais que pedem para rever cada decisão

A tabela amarra a série. Para cada bloco, a decisão no tamanho pequeno, por onde os artigos recomendaram começar, e os sinais concretos que pedem revisão. Os sinais vêm dos próprios artigos (os de troca de cada "Do tamanho do seu problema" e os alertas de "Como decidir" e "Como falha"); o que este artigo acrescenta são as colunas de onde o sinal aparece e de quem olha, porque sinal que não aparece em lugar nenhum, ou que ninguém olha, não é sinal. A lista é um recorte: cada artigo tem outros.

| Bloco | A decisão de hoje | O sinal que pede revisão | Onde o sinal aparece | Quem olha |
|---|---|---|---|---|
| [Da curva ao chão](/blog/da-curva-ao-chao/) | Um modelo com versão fixa, função fina com registro, planilha de 50 a 100 casos e meta de acerto escrita | A saída passa a chegar ao cliente sem revisão humana; um segundo produto ou fornecedor; modelo, instruções ou contexto mudando mais de uma vez por mês sem a planilha acompanhar; "qual é a taxa de erro?" levando mais de um dia | Mudança de produto; inventário; pergunta do jurídico ou do negócio | Dono do produto |
| [O sistema composto](/blog/o-sistema-composto/) | Roteador por regra, contexto montado por código, guardrails determinísticos, função fina no lugar do gateway | A revisão de amostras mostra uma fatia reconhecível que a regra manda para o lugar errado; uma decisão que está com o modelo tem resposta certa conhecida ou se repete em volume (sai do modelo); "por que respondeu isso?" leva mais de uma hora | Leitura semanal; revisão de amostras | Dono do critério |
| [Confiabilidade composta](/blog/confiabilidade-composta/) | Fluxo em código, uma tabela de execuções no banco | Execuções esperando pessoa ou sistema por mais de alguns minutos, fluxos com mais de uma dezena de etapas, ou um segundo time reinventando a tabela | Tabela de execuções; inventário de times | Dono das peças compartilhadas |
| [Orçamento de tokens](/blog/orcamento-de-tokens/) | Esforço e limite de saída explícitos; contador no banco | Segundo produto chamando modelos, ou "quanto custou o cliente X ontem?" sem resposta em minutos; uma classe de pergunta em que pensar mais muda o resultado | Painel de custo por conversa, inclusive o 1% mais caro | Dono do produto |
| [Gateway e roteamento](/blog/gateway-e-roteamento-de-modelos/) | Biblioteca caseira com uma tabela de rotas | Segundo time em outra linguagem, auditoria pedindo ponto de saída único, ou fatura do fornecedor maior que o registro | Comparação mensal fatura contra registro | Dono das peças compartilhadas |
| [Cache semântico](/blog/cache-semantico/) | Nenhum cache de resposta no começo; cache exato e catálogo de intenções quando a repetição aparecer no traço | O modo sombra mostra uma cauda grande de perguntas repetidas fora do catálogo, com precisão por faixa acima do equilíbrio da categoria; se já houver cache livre, precisão amostrada abaixo do equilíbrio ou troca do modelo de vetores ou do gerador | Traço; modo sombra; amostragem contínua do cache | Dono do critério |
| [Contexto é um pipeline de dados](/blog/contexto-e-um-pipeline-de-dados/) | Postgres com busca híbrida; atraso aceitável escrito por fonte | Atraso de indexação passando do combinado, ou "por que o assistente ainda diz o prazo antigo?"; índice que não cabe na memória que você aceita pagar, ou reconstrução que trava a troca do modelo de vetores | Métrica de atraso por fonte; suporte; banco | Dono do produto |
| [Evals como CI](/blog/evals-como-ci/) | Planilha de 50 a 100 casos e um script no CI | Mais de um produto ou time reinventando o script; concordância do juiz com os rótulos humanos caindo ou troca do modelo do juiz; conjunto que não ganha caso desde o lançamento | Inventário; calibração com data; histórico do conjunto | Dono do critério |
| [O modelo é uma dependência versionada](/blog/o-modelo-e-uma-dependencia-versionada/) | Arquivo de artefato por funcionalidade, lembrete na data de aposentadoria | Duas migrações no mesmo trimestre; aviso de aposentadoria ou data mínima a menos de 90 dias; modelo servido diferente do pedido | Caixa de e-mail com dono; calendário; registro de cada chamada | Dono das peças compartilhadas |
| [Degradação silenciosa](/blog/degradacao-silenciosa-e-observabilidade/) | Traços numa tabela; uma métrica implícita; leitura semanal | "Quantos foram afetados?" levando mais de um dia, ou o tempo entre o primeiro sinal e a ação maior que o tempo de correção | Postmortem de qualidade | Quem cuida de incidentes |
| [Segurança por arquitetura](/blog/seguranca-por-arquitetura/) | Cada sessão sem pelo menos uma das três pernas (dado privado, conteúdo não confiável, saída para fora) | A primeira sessão que precisa das três pernas, a primeira ação irreversível automática, ou ferramenta nova com saída para fora ou fonte nova de conteúdo não confiável num agente que já lê dado privado | Revisão obrigatória no PR que muda a lista de ferramentas | Revisão de risco |
| Este artigo | Dono do critério, arquivo de política, revisão semanal, sem plataforma | O segundo time reinventando uma peça, o dono do critério sem horas para ler, ou exceções esperando mais que uns poucos dias | Inventário de peças; fila de exceções | Staff que acompanha os produtos |

Repare no que a tabela não tem: nenhuma linha diz "revisar em 2027". O calendário é o pior gatilho de revisão para um sistema assim, porque chega cedo demais para a decisão que ainda está certa e tarde demais para a que quebrou na semana passada. As datas fixas que vale anotar são externas: 2 de dezembro de 2027 (alto risco do Anexo III), 2 de agosto de 2028 (Anexo I) e a votação do PL 2338 no Brasil.

Na cena da abertura, a engenheira staff não precisava de um comitê. Precisava devolver um dono ao critério do assistente, transformar seis decisões que dependiam de memória em linhas que o pipeline confere, pôr um único portão humano na frente da ferramenta que envia e-mail, trocar a pergunta "quem subiu aquilo?" pela pergunta "que trava faltou?", e escrever ao lado de cada decisão da série o sinal que pede para revê-la e quem olha. Tudo isso cabe numa página e em umas três ou quatro horas por semana. O que não cabe em página nenhuma, e é por isso que o trabalho é de staff, é a disciplina de continuar olhando: a organização em volta do modelo precisa das ferramentas clássicas (dono, revisão entre pares, automação, postmortem sem culpa), e ainda de alguém que decida, por escrito e com nome, o que é uma resposta certa.

## Para aprofundar

- Kyle Howard e outros, [Architectural Governance at AI Speed](https://www.infoq.com/articles/architectural-governance-ai-speed/), InfoQ, março de 2026: arquitetura declarativa, com os limites que os próprios autores admitem.
- Hamel Husain e Shreya Shankar, [AI Evals FAQ](https://hamel.dev/blog/posts/evals-faq/), atualizado em novembro de 2026: o dono único do critério, a revisão semanal de traços e por que não terceirizar a análise de erro.
- Anthropic, [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), janeiro de 2026: quem é dono da infraestrutura de avaliação e quem contribui com as tarefas.
- METR, [We are Changing our Developer Productivity Experiment Design](https://metr.org/blog/2026-02-24-uplift-update/), fevereiro de 2026, e a [pesquisa autodeclarada de maio de 2026](https://metr.org/blog/2026-05-11-ai-usage-survey/): por que medir é difícil e por que a sensação não basta.
- Thoughtworks, [Technology Radar vol. 34](https://www.thoughtworks.com/about-us/news/2026/combat-ai-cognitive-debt-radar-v34), abril de 2026: dívida cognitiva e a volta aos princípios.
- Dave Holliday, João Carlos Gonçalves e Manoj Kumar Yadav, [Where Architects Sit in the Era of AI](https://www.infoq.com/articles/architects-ai-era/), InfoQ, dezembro de 2025: os três modos de participação do arquiteto e os riscos de cada um.
- Google, [Inside our 2025 DORA report](https://blog.google/technology/developers/dora-report-2025/), setembro de 2025, e DORA, [Streamlining change approval](https://dora.dev/capabilities/streamlining-change-approval/) (achado de 2019, marco histórico): IA como amplificador e por que a aprovação pesada não reduz falha.
- LinkedIn, [Musings on building a Generative AI product](https://www.linkedin.com/blog/engineering/generative-ai/musings-on-building-a-generative-ai-product), abril de 2024 (marco): um grupo horizontal, grupos verticais e o preço da fragmentação.
- Comissão Europeia, [página do AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) e [entrada em vigor do Omnibus de IA](https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force) (julho de 2026); Câmara dos Deputados, [situação do PL 2338/2023](https://www.camara.leg.br/noticias/1331185-camara-pode-votar-na-segunda-feira-projeto-que-regulamenta-a-inteligencia-artificial) (dezembro de 2026). Documentação viva: confira antes de citar.
