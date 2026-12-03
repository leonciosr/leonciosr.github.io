---
title: 'Decidir sob incerteza'
description: 'Como tomar boas decisões técnicas sem ter toda a informação, dando a cada uma o cuidado proporcional ao custo de voltar atrás.'
date: 2026-12-02
tags: ['Carreira', 'Staff Engineering', 'Arquitetura']
series: engenharia-staff-hoje
draft: true
---

Um cenário típico: o time passa três semanas discutindo qual biblioteca de validação adotar, com comparativos, reuniões e votação. No mesmo trimestre, alguém escolhe o banco de dados de um serviço novo numa conversa de corredor, e ninguém registra o porquê. A biblioteca, se estiver isolada atrás de poucos pontos do código, pode ser trocada em uma tarde. O banco vai acompanhar o time por anos.

O problema não é falta de cuidado. É cuidado no lugar errado. Este artigo é sobre como decidir quando não dá para saber tudo, e sobre como distribuir a atenção entre as decisões.

## Portas de uma via e de duas vias

Em sua [carta aos acionistas de 2015](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm), Jeff Bezos separa as decisões em dois tipos:

- **Tipo 1, portas de uma via:** consequentes e irreversíveis, ou quase. Se você atravessa e não gosta do outro lado, não volta para onde estava. Merecem método, calma e consulta.
- **Tipo 2, portas de duas vias:** reversíveis. Se a escolha foi ruim, você reabre a porta e volta. Devem ser tomadas rápido, por uma pessoa de bom julgamento ou um grupo pequeno.

A observação mais útil vem depois: organizações grandes tendem a usar o processo pesado do Tipo 1 em quase tudo, e o resultado é lentidão e pouca experimentação. O erro oposto, processo leve para decisão Tipo 1, é mais raro de ver porque essas empresas não chegam a crescer.

A ideia central: **o cuidado com uma decisão deve ser proporcional ao custo de voltar atrás.**

## Como reconhecer uma porta de uma via

Sinais de que voltar atrás vai sair caro:

- **Dado persistido:** esquema, identificadores, formato de armazenamento. Mudar exige migração.
- **Contrato externo:** API pública, formato de evento consumido por outros times, integração com cliente.
- **Fornecedor ou contrato comercial:** licença, prazo de fidelidade, dependência de recursos proprietários.
- **Segurança e compliance:** dado exposto ou retido indevidamente não volta.
- **Pessoas:** contratar para uma tecnologia, ou montar um time em torno dela.

Há um terceiro fator além de custo e impacto: **o tempo até perceber o erro.** Se uma escolha só mostra o problema seis meses depois, com dados acumulados, ela é praticamente irreversível, mesmo que tecnicamente dê para desfazer.

E a reversibilidade não é fixa. Ela se perde com o tempo: os dados são migrados, outros times passam a depender do contrato, o time cria hábito, o fornecedor vira peça central. Uma porta de duas vias no primeiro mês pode virar de uma via no décimo segundo.

## O processo certo para cada decisão

Cruzando reversibilidade e alcance do impacto:

| | Fácil de voltar atrás | Difícil de voltar atrás |
|---|---|---|
| **Impacto local** | Decida e siga | Registre em ADR (registro de decisão, explicado adiante) |
| **Impacto amplo** | Decida e avise | Discuta antes, com consulta |

Boa parte do trabalho técnico sênior está em mover decisões da coluna da direita para a da esquerda, quando isso compensa.

Nos times por onde passei, isso virou hábito: o que sobe para produção é pensado com o caminho de volta, o rollback, e a solução é desenhada para aceitar mudança, seja para voltar à versão anterior, seja para evoluir. Não me lembro de ter visto o time tratar como irreversível algo que era reversível. Mas vale separar duas coisas que costumam ser confundidas: rollback desfaz uma implantação; não desfaz, sozinho, uma migração de dados que já rodou, um contrato que outro time passou a consumir ou um fornecedor que virou peça central. A reversibilidade do deploy ajuda, mas não responde pela reversibilidade da decisão.

## Simplicidade ou flexibilidade?

No [primeiro artigo da série](/blog/do-codigo-ao-problema/) defendi que a solução simples costuma bastar. Isso não quer dizer "sempre o mais simples". O critério depende de onde a decisão mora.

Onde desfazer é barato, como código interno, biblioteca ou ferramenta, flexibilidade antecipada é desperdício. Uma camada de abstração "para o caso de trocar o banco", criada sem motivo, custa agora, com certeza, para proteger de um futuro que raramente chega do jeito previsto; se um dia for preciso, refatorar código interno custa pouco. Essa complexidade parece segura, mas é aposta, e pode virar ela mesma uma porta de uma via.

Onde dado ou contrato persiste, a conta muda: compare o custo da migração futura com o custo da flexibilidade hoje. Colocar o identificador do cliente (tenant) no modelo de dados desde o início custa uma coluna; acrescentá-lo depois, em tabelas com milhões de linhas e consultas espalhadas, é um projeto. O mesmo vale para chave de idempotência numa API pública (o identificador que impede que a mesma requisição, repetida, seja processada duas vezes) e para gravar datas com fuso horário. Aqui, um pouco de previsão é a opção barata.

Na prática, o excesso costuma vir do outro lado. Na minha experiência, isso acontece com frequência nos times: a proposta chega partindo da ferramenta, não do problema, com uma complexidade enorme. Quando o time para e discute as integrações, as variáveis envolvidas e o efeito da solução no contexto real, aparece um caminho mais simples, muitas vezes com menos recursos. O quanto isso acontece depende muito da experiência do engenheiro com aquele tipo de problema. O simples que vale é o que sai do contexto real; em dados e contratos, ele inclui a pequena previsão do parágrafo anterior.

## Decidir com informação incompleta

Na [carta de 2016](https://www.sec.gov/Archives/edgar/data/1018724/000119312517120198/d373368dex991.htm), Bezos diz que a maioria das decisões deveria ser tomada com cerca de 70% da informação que você gostaria de ter; esperar 90% costuma ser lento demais. Em troca, é preciso ser bom em perceber e corrigir rápido uma decisão ruim.

O número é retórica, não medida. A carta não liga os 70% aos tipos de decisão; a meu ver, eles valem para portas de duas vias: só funciona com capacidade real de corrigir rápido, ou seja, deploy frequente, rollback e observabilidade (a capacidade de ver, por métricas e logs, o que o sistema está fazendo). E, como vimos, rollback só corrige o que se desfaz com uma nova implantação. Sem isso, decidir com 70% é só decidir no escuro.

A IA baixou o custo de levantar informação. Hoje é bem mais fácil levantar dados, pontos de atenção, trade-offs e cenários de uso que antes ficavam de fora da análise, e no meu time isso tem tornado as decisões mais bem fundamentadas. Ainda assim, mais análise nem sempre reduz a incerteza: parte dela só aparece com o sistema rodando, e uma análise que parece completa pode dar uma confiança que os dados não sustentam. Por isso, separe:

- **O que dá para descobrir barato:** uma medição, uma conversa com o time dono, um teste de carga. Descubra antes de decidir.
- **O que é aposta:** o comportamento dos usuários, o crescimento da carga. Torne a aposta barata: um spike com prazo (uma investigação curta, só para aprender), um protótipo descartável, uma feature flag (um interruptor que liga a mudança só para parte do tráfego).

E defina **até quando** decidir. Adiar até o último momento responsável, quando não decidir passa a eliminar opções, preserva informação; além disso, é decidir por omissão.

Na mesma carta, Bezos propõe **discordar e se comprometer** (disagree and commit): quem tem convicção sem consenso pede aos colegas que apostem junto. Ele frisa que vale para o chefe também, e conta ter aprovado assim um projeto do qual discordava. A prática funciona com condições: a discordância foi de fato ouvida, há um decisor e um prazo, e o compromisso é real, sem sabotagem silenciosa depois. Sem isso, vira imposição com nome bonito.

## Registrar a decisão: o ADR

Decisões pequenas e reversíveis podem viver sem documento. As significativas precisam de registro. Um critério prático: **alguém vai perguntar por que fizemos assim daqui a um ano?**

Michael Nygard, no texto que popularizou o [ADR (Architecture Decision Record)](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), descreve o problema de quem chega depois: sem saber o motivo, a pessoa aceita às cegas, mantendo premissas vencidas, ou reverte às cegas, quebrando um requisito esquecido. A proposta é um arquivo curto, de uma a duas páginas, numerado, no repositório. Decisão revertida não é apagada: fica marcada como substituída.

Senti esse problema na pele. Quando cheguei ao time em que estou hoje, não havia registro de por que certas decisões tinham sido tomadas, quais opções tinham sido analisadas nem o que tinha sido levado em conta. Precisei perguntar às pessoas por que tinham feito daquele jeito. Não para dizer que estava ruim, mas para entender o que tinha levado àquela escolha.

Hoje o ADR é padrão no time, e ficamos com a regra mais simples: toda decisão, de produto ou técnica, é registrada, com as opções analisadas, os trade-offs de cada uma e o contexto daquele momento, porque o contexto muda com o tempo. Registrar tudo poupa o time de julgar, na hora, o que é significativo, um julgamento cujo erro só aparece um ano depois. Quem ainda não tem o hábito pode começar pelo critério acima.

O modelo abaixo parte do de Nygard e acrescenta campos de responsabilidade e incerteza:

```markdown
# ADR <número>: <decisão em uma frase nominal>

Status: proposta | aceita | substituída por ADR <n>
Decidido por: <pessoa ou grupo>
Data: <data> · Revisar em: <data>

## Contexto
Forças em tensão, restrições e o que ainda não sabemos.

## Alternativas consideradas
Inclusive "não fazer nada".

## Decisão
Nós vamos...

## Consequências
O que ganhamos, o que pagamos, o que fica mais difícil.

## Reversibilidade
Quanto custa voltar atrás e que sinal nos faria revisar.
```

Um título, por exemplo: "ADR 7: Fila no próprio Postgres para os e-mails transacionais". Dê atenção às consequências negativas: uma decisão sem custo declarado não foi analisada, foi vendida.

Quando a decisão atravessa times ou é claramente uma porta de uma via, o registro vem antes, como proposta aberta a comentários. A Oxide chama isso de RFD (Request for Discussion) e descreve o processo no [RFD 1](https://rfd.shared.oxide.computer/rfd/0001): opções com prós e contras, discussão em pull request e, em geral, nada é publicado sem que outra pessoa tenha lido. O texto cita o RFC 3 da IETF, que encoraja notas oportunas em vez de polidas, e pede que cada autor pondere rigor e urgência com o próprio julgamento. A conclusão que tiro disso: uma proposta que leva dois meses para uma decisão reversível é o processo pesado do Tipo 1 no lugar errado. A escrita desses documentos fica para o próximo artigo.

## Destravar uma decisão parada

Para destravar uma decisão sem dono, quatro coisas: **quem decide**, com nome; **até quando**; **qual informação mínima** basta; e **o que acontece se não houver decisão** (em geral, segue a opção padrão). Bezos acrescenta: desalinhamento de fundo não se resolve com mais reuniões; sem escalar, vence quem tem mais fôlego.

Melhor ainda é não deixar a decisão parar. No meu time, quem recebe o tema ganha um prazo para explorar as opções e trazer um parecer, e decidimos a partir dele. Quando percebo que alguém está com dificuldade para estruturar a proposta, eu me aproximo, converso e chamo outros engenheiros para apoiar, até que haja uma proposta para analisarmos juntos.

O outro lugar onde decisão trava é a reunião sem foco. É comum num refinamento técnico começar pelo tema A, abrir B, C e D, e terminar falando de Z sem ter fechado A. O que faço:

- **Trago a conversa de volta** ao tema da pauta assim que ela começa a se dispersar.
- **Tema novo ganha outra agenda.** Se o assunto que surgiu merece exploração, marcamos uma reunião própria para ele.
- **Análise pendente sai com dono e data.** Se faltar informação, o responsável sai da reunião sabendo o que levantar, e a nova agenda para fechar o tema já fica marcada.

## Como falha

- **Tudo vira Tipo 1:** ninguém decide. Remédio: classificar pela reversibilidade antes de discutir.
- **Porta de uma via atravessada no corredor:** banco ou fornecedor escolhidos sem registro.
- **Alternativas de fachada:** o documento já nasce com a resposta. Remédio: incluir uma opção que alguém defenda de verdade.
- **ADR escrito depois**, para justificar. Remédio: escrever com a decisão em aberto e marcar a revisão.
- **70% sem rede de proteção:** decidir rápido sem rollback nem observabilidade, ou contar com o rollback para o que ele não desfaz.
- **Vitória pelo cansaço.** Remédio: decisor e prazo.

## O que muda por nível

- **Sênior:** decide o que é do seu escopo sem pedir licença para o reversível e explica o porquê em uma linha.
- **Sênior com escopo de time (S+):** classifica a decisão pelo custo de voltar atrás, coloca na mesa pelo menos duas alternativas, nomeia os custos e registra em ADR o que é significativo.
- **Staff:** cuida do processo de decisão da organização, não só das próprias decisões.

## Como decidir: o que o staff faz diferente

- **Calibra o processo:** barato para o reversível, consulta e registro para o irreversível.
- **Move decisões para o lado reversível** por desenho (feature flags, migrações em etapas), quando isso custa menos que o risco evitado.
- **Antecipa a flexibilidade onde ela compensa:** dados e contratos, não código interno.
- **Discorda e se compromete**, e escala desalinhamento cedo.

Perguntas para levar ao seu time na próxima decisão:

1. Se estivermos errados, quanto custa voltar atrás, e em quanto tempo vamos perceber?
2. O que dá para descobrir antes, e o que é aposta?
3. O que estamos pagando com esta escolha?
4. Quem decide, e até quando?
5. Que sinal nos faria rever esta decisão?

Um aviso sobre as fontes: Bezos fala de uma empresa grande e bem-sucedida, onde desfazer costuma ser barato, e ele mesmo admite o viés de sobrevivência. A Oxide é uma empresa pequena, com cultura forte de escrita. As ideias viajam bem; os processos, nem sempre.

## Para aprofundar

- [Jeff Bezos: carta aos acionistas de 2015](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm) (decisões Tipo 1 e Tipo 2)
- [Jeff Bezos: carta aos acionistas de 2016](https://www.sec.gov/Archives/edgar/data/1018724/000119312517120198/d373368dex991.htm) (decisões em alta velocidade)
- [Michael Nygard: Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
- [Oxide: RFD 1, Requests for Discussion](https://rfd.shared.oxide.computer/rfd/0001)
