---
title: 'Escrever para decidir'
description: 'Como um documento do tamanho certo, escrito para quem vai ler, alinha times e destrava decisões que as reuniões sozinhas não fecham.'
date: 2026-12-02
tags: ['Carreira', 'Staff Engineering', 'Escrita técnica']
cover: ../../assets/blog/escrever-para-decidir.jpeg
series: engenharia-staff-hoje
---

Uma mudança que afeta três times começa numa reunião. Cada pessoa sai com uma versão diferente do que foi combinado. Duas semanas depois, vem outra reunião para realinhar, agora com quem faltou na primeira, e a decisão volta para a mesa. Ninguém está errado. Só que ninguém escreveu.

No artigo anterior da série, falei de decidir sob incerteza. Este é sobre a forma escrita: como montar um documento que leve à decisão e como conduzir a revisão dele.

## Escrever é pensar em público

Malte Ubl, em [Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/), parte de uma ideia central: o trabalho do engenheiro é resolver problemas, não produzir código, e no início de um projeto o texto costuma ser a ferramenta melhor. Para ele, um design doc (o documento que descreve a solução técnica antes de construí-la) serve para achar problemas de desenho cedo, quando mudar ainda é barato, construir consenso, garantir que segurança e observabilidade não fiquem de fora e espalhar a experiência dos mais seniores.

Na minha visão, escrever expõe o raciocínio. Na conversa, uma lacuna passa despercebida porque alguém a preenche de cabeça. No texto, ela fica visível para quem lê, e todos passam a discutir a mesma coisa.

Escrever também dá voz a quem tem dificuldade de expor as próprias ideias. Quando isso acontece no meu time, pedimos, além da documentação, um tech design (o nosso nome para o design doc) e, às vezes, um diagrama ou desenho da ideia. Comunicação é algo que trabalhamos sempre entre os engenheiros, e o documento é uma das ferramentas para isso.

O ponto de partida é o mesmo da [primeira parte da série](/blog/do-codigo-ao-problema/): problema e impacto antes da solução. Will Larson, no guia sobre [estratégia de engenharia](https://staffeng.com/guides/engineering-strategy/), diz que um problema claro torna a solução óbvia; se travou, mostre o problema a cinco pessoas e pergunte o que falta.

## O tamanho certo do documento

Ubl sugere 10 a 20 páginas para projetos grandes e um mini design doc de 1 a 3 páginas para melhorias menores. E faz questão de dizer que não há formato obrigatório: a regra número um é escrever na forma que fizer mais sentido para o projeto. O modelo que proponho é o mini design doc, com base no de Ubl e nos modelos públicos reunidos por [Gergely Orosz](https://blog.pragmaticengineer.com/rfcs-and-design-docs/).

**Cabeçalho:** autor, revisores, quem decide, prazo para comentários e status (rascunho, em revisão, decidido).

**Núcleo obrigatório:**

1. **Resumo:** a decisão pedida e a posição do autor, em três linhas.
2. **Problema:** o enunciado da parte 1, em um parágrafo, com link para o detalhe.
3. **Alternativas consideradas**, incluindo não fazer nada, e por que perdem. Ubl chama esta de uma das seções mais importantes.

**Opcional, conforme o risco:** objetivos e não-objetivos; a proposta (visão geral primeiro, com os trade-offs); requisitos transversais, como segurança, privacidade, observabilidade, custo e liberação gradual; perguntas em aberto.

Larson faz um alerta para quem desenha o modelo: modelos sobrecarregados desestimulam a escrita. Deixe o autor escolher as seções úteis e exija detalhe exaustivo só nos projetos de maior risco.

No meu time, usamos dois documentos: o pitch, do lado de produto, e o tech design, do lado técnico. O nome pitch vem do [Shape Up](https://basecamp.com/shapeup/1.5-chapter-06), o método da 37signals, em que ele tem cinco partes: o problema, o apetite (quanto tempo vale investir), a solução em traços gerais, as armadilhas a evitar e o que fica de fora. O nosso traz mais detalhe: é o insumo que o time técnico usa para desenhar a solução no tech design.

O que eu cortaria nos nossos documentos não é uma seção: é a prolixidade. Sinto que, com a IA, as pessoas querem ler cada vez menos. Só que um bom documento precisa dosar objetividade e didática, e às vezes isso pede um texto mais extenso, para dar o contexto que o leitor não tem. Por isso, o tamanho vem do contexto que falta ao leitor, não de um limite de páginas. As 1 a 3 páginas de Ubl são o ponto de partida para melhorias pequenas, e o padrão que recomendo; quando falta contexto, vá além, cortando o que se repete ou não ensina, nunca o contexto.

## Quanto esforço o documento merece

Aqui duas fontes parecem se contradizer. Na [carta aos acionistas de 2017](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders), Jeff Bezos diz que um bom memorando leva uma semana ou mais: escrito, reescrito, revisado por colegas, deixado de lado e editado de novo. Larson, pensando em quem revisa o trabalho dos outros, propõe outra régua: prefira bom a perfeito.

As duas cabem juntas se o esforço acompanhar o custo de voltar atrás, a mesma régua da parte 3. Uma porta de uma via, difícil de desfazer, como um modelo de dados compartilhado ou um contrato de API pública, merece a semana de reescrita. Uma porta de duas vias, fácil de reverter, merece um documento bom o bastante, escrito numa tarde.

## Escrever para o leitor

Um documento existe para alguém decidir. Antes de escrever, vale perguntar: quem vai ler, o que essa pessoa já sabe e o que precisa decidir?

- **Seja específico.** Larson escreve que afirmações específicas criam alinhamento e afirmações genéricas criam a ilusão de alinhamento. "Melhorar a escalabilidade" ninguém contesta; "suportar 5 mil pedidos por minuto até março" gera a discussão certa.
- **Um autor, vários revisores.** Outra regra de Larson: colete e revise junto, escreva sozinho. Texto de comitê fica sem posição.
- **Ajuste ao público.** Para a liderança de negócio e para leitores não técnicos, falo de produto e de negócio, sem entrar em detalhe técnico; para engenheiros, falo a língua deles. A régua é a mesma: ser entendido, no nível certo para quem lê. Uma sugestão para a liderança: o resumo abre com o pedido e a posição, em três linhas; o impacto no negócio, o custo e o risco de não decidir vêm logo abaixo; o detalhe técnico vai para o fim ou para um anexo.
- **Escreva para quem não tem o contexto.** Quem escreve tem na cabeça muito mais do que põe no papel; quem lê, muitas vezes, está fora. É o conhecimento tácito, aquele que o autor nem percebe que tem. O teste que uso, nos meus documentos e nos dos outros: se alguém de outra área ler, entende com clareza qual é a proposta, qual é o valor e qual é o impacto?

## Revisão assíncrona, com mecanismo

Orosz abre o texto dele com uma comparação: engenheiros que escrevem testes e pedem revisão de código tendem a entregar código mais fácil de manter; os que escrevem design docs e pedem revisão tendem a entregar arquitetura mais fácil de manter.

A revisão assíncrona escala porque cada pessoa lê no seu tempo, e quem não fala em reunião tem voz. Mas comentário sem mecanismo vira discussão infinita. Três mecanismos ajudam:

- **Data-limite com padrão explícito.** "Se ninguém objetar até sexta, seguimos com a opção A." O silêncio passa a ter um significado combinado.
- **Revisores nominais.** Duas ou três pessoas, cada uma com o que se espera dela (segurança, o time vizinho, operação), em vez de "todo mundo, por favor, comente".
- **Duas rodadas, depois conversa.** Um ponto que passou de duas rodadas de comentários vai para uma conversa curta, e o resultado volta escrito para o documento.

Antes dos mecanismos, um pré-requisito: alguém precisa ter tempo para ler. A data-limite só funciona se houver tempo reservado para a leitura. É comum um tech design ou uma proposta serem ignorados, porque cada pessoa está focada na sua demanda e esquece de olhar o resto. Quando percebo que isso está acontecendo muito, reúno o time e deixo explícito: é preciso tempo, ao longo do dia, para revisar documentos, revisar pull requests (os pedidos de revisão de código) e explorar propostas. E quando vejo um documento parado, chamo a atenção de todos para ele.

O documento também tem limites. Dezenas de comentários não substituem uma conversa, e um desacordo político, sobre quem é dono do quê ou de quem é a prioridade, costuma se esconder atrás de objeções técnicas que nunca acabam. Quando isso aparece, o texto não resolve sozinho.

A Amazon resolveu parte disso com um híbrido. Bezos conta que a empresa não usa slides: escreve memorandos narrativos de seis páginas, lidos em silêncio no começo da reunião. A leitura dentro da reunião garante que todos leram; na minha leitura, é por isso que a decisão pode sair ali mesmo.

## Quando não escrever

Ubl é direto: se o documento só descreve como algo será construído, sem alternativas nem trade-offs, é melhor escrever o código. A checklist dele tem cinco perguntas, e ele recomenda escrever quando três ou mais respostas forem sim:

1. Há dúvida sobre o desenho certo?
2. A opinião de engenheiros seniores, que não revisam toda mudança, faria diferença?
3. O desenho é ambíguo ou contencioso?
4. O time costuma esquecer privacidade, segurança, logs ou outros requisitos transversais?
5. É preciso entender um sistema legado em alto nível?

Com menos de três, uma conversa e uma nota curta no pull request costumam bastar.

## Como falha

- **Manual de implementação disfarçado:** descreve o como, sem problema nem alternativas.
- **Solução na primeira linha:** o problema não aparece em lugar nenhum.
- **Documento para provar esforço:** longo, genérico, sem um pedido claro de decisão.
- **Revisão sem mecanismo:** dezenas de comentários e nenhuma conclusão.
- **Documento congelado:** a implementação muda e o texto não. Ubl recomenda atualizar o original e ligar a ele as emendas.
- **Volume no lugar de posição:** com IA, texto longo e bem formatado ficou barato, e o custo passou para quem lê. A defesa é exigir a posição do autor declarada no resumo; se ela não cabe em três linhas, o documento ainda não está pronto.

## O que muda por nível

O **sênior** escreve o documento do próprio sistema antes de codar, com o núcleo obrigatório e o tamanho certo, e conduz a revisão até a conclusão.

O **staff** escreve para vários times e para a liderança, e o texto precisa funcionar sem ele na sala. Além disso, cuida de como o time escreve.

## Como decidir: o que o staff faz diferente

- **Mantém uma biblioteca de exemplos.** Três documentos bons do próprio time, de tamanhos diferentes, ensinam mais que qualquer modelo.
- **Revisa em par.** Revisa junto com um engenheiro o documento de outra pessoa, para que o critério de revisão se espalhe.
- **Usa uma checklist curta de revisão:** o resumo traz a posição? O problema aparece antes da solução? Há alternativa real? Está claro quem decide e até quando?
- **Revisa com o critério "bom, não perfeito"** nas decisões reversíveis. Cobrar de todo documento o padrão do seu melhor trabalho atrasa o time e desestimula a escrita.
- **Extrai estratégia dos documentos.** Larson propõe escrever cinco design docs e extrair o que se repete. Se cinco documentos seguidos discutem qual banco usar para cada caso, a resposta vira uma orientação curta, e o sexto documento não precisa reabrir o tema.

Uma ressalva honesta: as fontes deste artigo vêm de big tech e de praticantes, e nenhuma mede efeito. O mini design doc como padrão é a minha adaptação para times menores.

Escrever bem é metade do caminho. O próximo artigo da série olha para o outro lado dessa escrita: [A coragem da própria voz](/blog/a-coragem-da-propria-voz-na-era-da-ia/), sobre vencer a insegurança de escrever sem muleta e não soar como todo mundo quando a IA entra na rotina diária.

Perguntas para levar ao seu time no próximo documento:

1. Esta decisão passa na checklist do Ubl, com três ou mais sins?
2. Alguém de outra área entende a proposta, o valor e o impacto só lendo o resumo?
3. Se ninguém comentar até a data-limite, o que acontece?
4. O que, no nosso documento, é repetição que não ensina nada?

## Para aprofundar

- [Malte Ubl: Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/)
- [Will Larson: Writing engineering strategy](https://staffeng.com/guides/engineering-strategy/)
- [Gergely Orosz: Companies Using RFCs or Design Docs and Examples of These](https://blog.pragmaticengineer.com/rfcs-and-design-docs/)
- [Jeff Bezos: 2017 Letter to Shareholders](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders)
- [Ryan Singer: Shape Up, capítulo 6 (Write the Pitch)](https://basecamp.com/shapeup/1.5-chapter-06)
