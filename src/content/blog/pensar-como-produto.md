---
title: 'Pensar como produto'
description: 'Por que valor, experiência e métricas fazem parte do trabalho de engenharia, e como trazê-los para as decisões técnicas sem virar um segundo PM.'
date: 2026-12-02
tags: ['Carreira', 'Staff Engineering', 'Produto']
series: engenharia-staff-hoje
draft: true
---

Imagine um cenário hipotético, mas comum: um time lança o agendamento de pagamentos num aplicativo. No prazo, sem bugs graves, dashboards verdes. Três meses depois, pouca gente usa. Quem tentou abriu chamado por não entender uma mensagem de erro, ou agendou duas vezes porque o primeiro agendamento demorou a aparecer. Na retrospectiva, a engenharia diz: "entregamos o que foi pedido". É verdade.

O cenário é inventado, mas o padrão não é. Ronny Kohavi e colegas, do time de experimentação da Microsoft, relataram em [2009](https://ai.stanford.edu/~ronnyk/ExPThinkWeek2009Public.pdf) que só cerca de um terço das ideias testadas melhorava a métrica que deveria melhorar; outro terço piorava, e o resto não mudava nada. Na Amazon, segundo o mesmo texto, a taxa de sucesso ficava abaixo de 50%. Os autores admitem um viés (só se testa o que é incerto), mas o recado fica: entregar sem bugs não diz se a entrega funcionou.

Um cuidado com um número que circula muito: "45% das funcionalidades nunca são usadas", atribuído ao Standish Group. Ele vem de uma palestra de 2002 baseada em [quatro aplicações internas](https://www.mountaingoatsoftware.com/blog/are-64-of-features-really-rarely-or-never-used), nenhum produto comercial. Não serve como estatística da indústria.

O [artigo anterior](/blog/do-codigo-ao-problema/) tratou de começar pelo problema. Este dá o passo seguinte: com o problema claro, a engenharia continua responsável pelo que a pessoa vive ao usar a solução, e por saber se ela funcionou.

## Toda decisão técnica é uma decisão de produto

Marty Cagan, da SVPG, organiza o que pode dar errado num produto em [quatro riscos](https://www.svpg.com/four-big-risks/): **valor** (as pessoas vão querer usar?), **usabilidade** (vão conseguir usar?), **viabilidade técnica** (conseguimos construir com o tempo, as habilidades e a tecnologia que temos?) e **viabilidade de negócio** (funciona para a empresa: vendas, parceiros, jurídico, custo de aquisição, monetização, marca?). Cada risco tem um dono, mas as decisões técnicas mexem nos quatro:

| Risco | Dono, para Cagan | Onde a decisão técnica pesa |
|---|---|---|
| Valor | PM | Construir o fluxo completo, com recorrência e edição, antes de saber se alguém agenda o primeiro pagamento. |
| Usabilidade | Designer | Consistência eventual: o agendamento demora a aparecer e a pessoa agenda de novo. |
| Viabilidade técnica | Tech lead (engenheiro líder do produto) | O banco parceiro só processa agendamentos em lote, de madrugada, e isso muda o que dá para prometer na tela. |
| Viabilidade de negócio | PM | Custo por requisição de uma arquitetura que consulta o parceiro a cada abertura da tela. |

O último exemplo é uma extensão minha: Cagan não lista custo de operação, mas ele afeta a margem, e a margem está na mesma conta.

Pensar como produto, para um engenheiro, é enxergar os quatro riscos mesmo respondendo por um só. Quem vê essas consequências primeiro costuma ser quem escreve o código. Se o engenheiro não as leva para a conversa, é provável que ninguém leve.

Essa divisão de donos é o modelo de time empoderado de Cagan, que supõe PM e designer dedicados. Num time assim, a fronteira é clara, e os engenheiros sabem disso porque há uma pessoa exercendo o papel. Pensar como produto não é ocupar o lugar do PM nem se colocar no lugar dele. É chegar à conversa também como gente de produto. A troca deixa de ser a tecnologia conversando com o produto e passa a ser engenheiros que trazem perspectivas diferentes, subsídios e ideias para o PM analisar. Na minha experiência, é isso que enriquece a conversa: o PM continua decidindo, e decide com mais material na mesa.

Há casos em que a fronteira some. Vivo um agora: o PM do time em que atuo saiu da empresa, e a vaga ainda não foi preenchida. Enquanto isso, faço o papel de produto: escrevo os pitches (as propostas de produto, com o problema, o valor e o detalhe que o time técnico usa para desenhar a solução) e conduzo a descoberta. Numa startup pequena ou num time sem PM, o conselho muda: deixa de ser "informe a decisão" e passa a ser "decida, sabendo que é decisão de produto". Um limite das fontes deste artigo: são relatos de praticantes, e o HEART, adiante, é uma nota curta de conferência, sem avaliação comparativa.

## Como aplicar

### 1. Os quatro riscos no refinamento

Antes de estimar, passe a demanda pelos quatro riscos, olhando o que só a engenharia sabe: onde vai ser lento, o que o usuário vê quando uma dependência cai, quanto custa por mês. Não é para decidir sozinho; é para que PM e design decidam sabendo disso.

Latência parece um assunto só técnico, e é um dos exemplos mais bem medidos de decisão técnica que vira experiência. Em [2009](https://research.google/blog/speed-matters/), o Google atrasou de propósito a página de resultados de parte dos usuários, de 100 a 400 milissegundos, por quatro a seis semanas. As buscas por usuário caíram de 0,2% a 0,6%. Dois detalhes ensinam mais que o número: com 400 ms, a queda passou de 0,44% nas três primeiras semanas para 0,76% nas três seguintes, ou seja, piorou com o tempo; e, depois que o atraso foi retirado, esses usuários ainda buscaram 0,21% menos nas cinco semanas seguintes. A pessoa aprende que o produto é lento e demora a desaprender.

O número que costuma circular é outro: "meio segundo a mais derrubou o tráfego em 20%", atribuído ao Google em 2006. No [relato original](http://glinden.blogspot.com/2006/11/marissa-mayer-at-web-20.html), o teste também mudou a página de 10 para 30 resultados; a lentidão veio junto com outra mudança, e não dá para separar uma da outra. Vale como lembrete de ler a fonte antes de citar o número.

### 2. Ouvir o usuário em primeira mão

Teresa Torres defende que [engenheiros participem da descoberta de produto](https://www.producttalk.org/2018/12/engineers-and-discovery/), porque:

- **Ouvem coisas diferentes** numa entrevista com cliente, e a leitura deles complementa a do PM e a do designer.
- **Fazem perguntas que desconfirmam.** Ela sugere um pre-mortem: o time imagina que o lançamento fracassou e explica por quê.
- **Sabem quando código é o melhor teste**, como um protótipo descartável com dados reais.
- **Leem experimento com rigor.** Ferramentas despejam dados; não dizem o que significam. O próprio HEART traz um exemplo: depois de um redesenho, a satisfação caiu e se recuperou com o tempo. Era, provavelmente, aversão à mudança, e parar a leitura cedo levaria à decisão errada.

Não precisa ser toda entrevista. Ler chamados de suporte e acompanhar uma conversa com cliente por mês já mudam a qualidade das decisões técnicas.

A 37signals, empresa do Basecamp, levou isso ao suporte. Em [2013](https://signalvnoise.com/posts/3676-everyone-on-support), designers e programadores passaram a fazer plantões de atendimento, cada um com um colega do suporte ao lado; um programador corrigiu um bug depois de falar com um cliente. O relato mais útil é o de [2019](https://signalvnoise.com/svn3/everybody-helps-the-evolution-of-all-hands-support/), porque conta a falha. No primeiro formato, um dia por mês para cada pessoa, quem vinha de fora se sentia inútil, e a equipe de suporte, sem tempo para orientar, viu o volume de e-mails ir de cerca de 60 para 150 por dia. A empresa pausou o programa e o relançou com guia, sem cota de chamados e com liberdade para escolher o que atacar. Em 2018, saíram dele 30 melhorias, entre elas um cadastro no iOS redesenhado por um desenvolvedor durante o plantão. A lição vale para qualquer prática de proximidade: sem preparo de quem recebe, ela vira carga para o suporte e frustração para o engenheiro.

Hoje, com geração de código por IA, o protótipo descartável ficou muito mais barato. Na minha leitura, isso reforça o argumento de Torres: o gargalo deixa de ser construir o teste e passa a ser saber o que ele precisa responder.

### 3. Definir a métrica antes do código

Kerry Rodden e colegas, no Google, publicaram em 2010 o [framework HEART](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/). O ponto de partida: as métricas mais comuns (visualizações de página, uptime, latência, usuários ativos, receita) importam, mas medem a experiência de forma indireta. Mais visualizações de página podem significar sucesso ou um usuário perdido, clicando sem achar a saída.

O HEART propõe cinco categorias: **satisfação**, **engajamento**, **adoção**, **retenção** e **sucesso na tarefa**. Não é preciso usar todas; o valor está em decidir, de forma explícita, quais entram. Mais útil que as categorias é o processo, aplicado aqui ao agendamento:

1. **Objetivo:** a pessoa consegue agendar um pagamento sem ajuda.
2. **Sinal:** às vezes a falha é mais visível que o sucesso. Desistência no passo de confirmação, agendamentos duplicados, chamados sobre o tema.
3. **Métrica:** taxa de conclusão entre quem abriu o fluxo; percentual de agendamentos duplicados. Prefira taxas e médias por usuário a contagens brutas, que sobem só porque a base cresceu.

O YouTube mostra o que acontece quando o sinal não acompanha a experiência. Segundo o [vice-presidente de engenharia da empresa](https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/), o time aprendeu em 2011 que clicar num vídeo não significa assistir a ele. Em 2012, passou a considerar o tempo de exibição nas recomendações, e as visualizações caíram 20% de imediato: o time aceitou piorar o número que todos olhavam para medir melhor o que importava. Depois, percebeu que nem todo tempo assistido vale o mesmo e passou a valorizar o tempo gasto em vídeos que o próprio espectador avalia bem em pesquisas. É um relato retrospectivo da própria empresa, mas o ponto é geral: nenhuma métrica é definitiva, e trocá-la é decisão de produto.

O sinal precisa variar quando a experiência muda, e não por outros motivos. E métrica não anda sozinha: é cruzada com pesquisa qualitativa e avalia o que foi lançado, sem substituir a descoberta.

### 4. Instrumentar junto com a funcionalidade

Aqui a engenharia tem um papel que não pode terceirizar: sem o evento, a métrica não existe. No agendamento, isso é registrar início do fluxo, cada passo, conclusão e desistência, no mesmo pull request da funcionalidade. As métricas técnicas e de custo funcionam como métricas de proteção: uma melhora de conversão que dobra a latência ou o custo não é melhora.

## Quando não vale (ou custa demais)

- **Baixo volume e B2B.** O HEART nasceu em produtos com milhões de usuários. Com poucas dezenas de clientes, métricas de comportamento têm pouco sinal estatístico, e o próprio artigo admite que engajamento pode não fazer sentido quando o uso faz parte do trabalho. Ali, conversa e sucesso na tarefa dizem mais.
- **Instrumentar tem custo.** Qualidade dos eventos, manutenção do esquema, análise. Nem toda entrega justifica métrica própria; uma correção pequena pode viver só com as métricas que já existem.
- **Privacidade.** Gravações de sessão e eventos de comportamento envolvem dados pessoais. Exigem cuidado legal (LGPD), consentimento e minimização: registrar o necessário para a pergunta, não tudo.
- **Time sem fôlego.** Se o time mal dá conta da entrega, descoberta vira reunião sem atenção. Melhor uma prática pequena e constante.

## Como falha

- **O segundo PM.** O engenheiro passa a disputar a decisão de produto em vez de informá-la, num time em que há PM.
- **Métrica de vaidade.** Contagem bruta que só sobe, escolhida porque é fácil de medir.
- **Otimizar o número e piorar a experiência.** O HEART alerta: receita no curto prazo pode afastar usuários no longo.
- **Descoberta obrigatória.** Torres é clara: não se força engenheiro a participar; convida-se.
- **Instrumentação para depois.** A funcionalidade vai para produção sem evento, e ninguém sabe dizer se funcionou.

## O que muda por nível

- **Sênior:** entende como sua funcionalidade é usada, leva as consequências técnicas para o refinamento, define o sinal de sucesso e instrumenta junto com o código.
- **Sênior maduro:** propõe alternativas de experiência a partir dos trade-offs técnicos, participa da descoberta e ajuda a ler experimentos.
- **Staff:** cuida do sistema de medição de vários times, não de uma métrica.

O trabalho do staff aqui é concreto. Toda métrica importante tem um dono nomeado. Os eventos seguem uma taxonomia comum, tratada como contrato: mudar o nome de um evento quebra análises de outros times, como mudar uma API quebra clientes. Métricas de proteção valem na organização inteira, para que um time não melhore o seu número piorando o do outro; é a lei de Goodhart entre times, em que a medida que vira meta deixa de medir. No dia a dia, isso significa revisar a métrica no ritual do time, perguntar o que se decidiu com ela e remover dashboards sem dono.

## Como decidir: o que o staff faz diferente

O sênior pergunta se a sua entrega gera valor. O staff pergunta se o jeito de decidir do time favorece isso.

Torres propõe uma regra para o planejamento: quando alguém objeta sobre o que construir, a pergunta é qual evidência sobre o cliente sustenta a opinião; se não há, o convite é participar da próxima rodada de descoberta. A regra vale para opinião sobre o que construir, não para objeção de viabilidade técnica. Estendê-la ao papel de staff é leitura minha, e tem um risco: virar barreira para calar uma objeção técnica legítima. O staff aplica a regra a todos, inclusive a si mesmo, e nunca a usa para encerrar um alerta sobre o que pode quebrar.

O staff também protege a simplicidade. Muitas vezes a melhor decisão de produto é a solução técnica menor, que resolve o caso principal. Ela só vale se o time sabe o que vai medir para descobrir se faltou algo.

Perguntas para levar ao seu time na próxima entrega:

1. O que o usuário vê quando isso fica lento ou falha?
2. Qual é a menor versão que dá para medir?
3. Que eventos não conseguimos extrair hoje e deveríamos?
4. Se o número melhorar, qual métrica técnica ou de custo não pode piorar?

O time do cenário não tinha evento de desistência. Sabia que poucos agendavam, mas não onde as pessoas paravam. Seria o primeiro evento a pedir.

## Para aprofundar

- [Marty Cagan: The Four Big Risks](https://www.svpg.com/four-big-risks/)
- [Teresa Torres: Why Engineers Should Participate in Discovery](https://www.producttalk.org/2018/12/engineers-and-discovery/)
- [Kerry Rodden, Hilary Hutchinson e Xin Fu: Measuring the User Experience on a Large Scale (HEART)](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/)
- [Ron Kohavi e colegas: Online Experimentation at Microsoft](https://ai.stanford.edu/~ronnyk/ExPThinkWeek2009Public.pdf)
- [Google Research: Speed Matters](https://research.google/blog/speed-matters/)
- [YouTube: On YouTube's recommendation system](https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/)
- [37signals: Everybody helps, the evolution of all-hands support](https://signalvnoise.com/svn3/everybody-helps-the-evolution-of-all-hands-support/)
