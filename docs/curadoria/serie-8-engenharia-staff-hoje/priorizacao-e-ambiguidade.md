# Priorização e ambiguidade

Série 8, item "Priorização e ambiguidade" (slug `priorizacao-e-ambiguidade`). Nível: **S+**.

## Pergunta

Quando tudo chega marcado como urgente e metade dos pedidos nem é um problema bem formado, como o sênior com escopo de time e o staff escolhem o que fazer, o que não fazer e como dizem isso sem queimar a relação?

## Tese

**Priorizar é decidir o que não fazer, e dizer isso em voz alta.** Se não existe uma lista do que ficou de fora, com o porquê e o gatilho para voltar, não houve priorização: houve acúmulo. As ferramentas (custo do atraso, WSJF, RICE, matriz urgente x importante) servem para expor as apostas e as estimativas, que são chutes; não decidem sozinhas. E boa parte do trabalho que mais importa (o de bastidores, formar gente, dar forma ao problema ambíguo) nem entra na planilha.

## O que as fontes dizem

**Will Larson, "Work on what matters" (lethain.com, 10/09/2020; também capítulo de *Staff Engineer*). Lido.**
- O tempo para trabalhar encolhe com a carreira e a expectativa de impacto cresce; é preciso escolher.
- *Snacking*: trabalho fácil e de baixo impacto (termo que ele atribui a Hunter Walk). *Preening*: baixo impacto e alta visibilidade; empresas confundem visibilidade com impacto. *Chasing ghosts*: líder recém-chegado que impõe a estratégia da empresa anterior sem entender a atual.
- Onde focar: problemas existenciais; trabalho que importa e tem espaço (cita ferramentas internas, inclusão, glue work como negligenciados); fazer gente crescer; "editar" (pequenas correções de rumo); terminar coisas; o que só você pode fazer, que se estreita com a carreira.
- A frase "Staff engineers should do the work that only they can do" não aparece literal; a ideia aparece como "what only you can do". No artigo, paráfrase.

**Sean McBride, "RICE: Simple prioritization for product managers" (blog da Intercom; a página exibe 05/01/2018, os arquivos de imagem estão em pastas de 2016). Lido.**
- Reach (pessoas ou eventos por período, um trimestre), Impact (3, 2, 1, 0,5, 0,25), Confidence (100%, 80%, 50%; abaixo disso é aposta), Effort (pessoa-mês). Fórmula R × I × C ÷ E (a fórmula está em imagem; a divisão pelo esforço está no texto).
- Ressalvas do autor: não é regra rígida; dependência ou item obrigatório para um cliente pode passar na frente; se o resultado parece errado, reavaliar e aceitar que a intuição pode estar errada.
- Data: o pedido citava 2016; a página mostra 2018. No artigo, sem ano no texto corrido além do que a página mostra.

**Scaled Agile Framework, página "WSJF" (framework.scaledagile.com). Lido (parte pública; detalhes atrás de login).**
- WSJF = custo do atraso relativo ÷ duração relativa do trabalho. Componentes: valor para usuário e negócio, criticidade de tempo, redução de risco e/ou habilitação de oportunidade; tamanho do trabalho no denominador.
- Credita Reinertsen e a frase "If you only quantify one thing, quantify the Cost of Delay".
- A escala Fibonacci modificada não aparece na parte pública lida; vem de fontes secundárias. No artigo, sem afirmar a escala como texto da SAFe.

**Black Swan Farming (blog associado a Joshua Arnold; as páginas lidas não mostram autor), "SAFe and Weighted Shortest Job First" e "Cost of Delay Divided by Duration". Lido.**
- CD3: custo do atraso ÷ duração; maior pontuação primeiro. Exemplo: A (US$ 1.000/semana, 5 semanas), B (US$ 4.000/semana, 1 semana), C (US$ 5.000/semana, 2 semanas). Ordem de chegada A, B, C: custo do atraso total US$ 69.000; ordem CD3 B, C, A: US$ 27.000 (queda de 61%). Conta conferida.
- "CD3 works perfectly well enough with noisy inputs on the denominator"; "Is it perfect? No, of course not."
- Crítica à SAFe: somar criticidade de tempo ao valor "doesn't make economic sense"; com estimativas relativas "You simply can't make trade-off decisions"; o ganho real de quantificar é expor as suposições ("like sunlight disinfecting our backlogs").

**Donald Reinertsen, *The Principles of Product Development Flow* (Celeritas, 2009). Não lido.**
- O livro não está aberto na web. O que entra no artigo vem de quem o cita (SAFe, Black Swan Farming). O número que circula ("85% dos gerentes de produto não sabem o custo do atraso") aparece só em fontes secundárias com redações diferentes: fica de fora.

**Dwight Eisenhower, discurso à Segunda Assembleia do Conselho Mundial de Igrejas, Evanston, 19/08/1954 (American Presidency Project). Lido (trecho).**
- Ele cita "a former college president": "I have two kinds of problems, the urgent and the important. The urgent are not important, and the important are never urgent."
- A frase não é dele, e não há matriz no discurso. A grade de quatro quadrantes foi popularizada depois, sobretudo por Stephen Covey (*Os 7 hábitos*, 1989; *First Things First*, 1994). Covey: Não lido; a atribuição vem de várias fontes secundárias concordantes.

**Meng Zhu, Yang Yang e Christopher Hsee, "The Mere Urgency Effect", *Journal of Consumer Research* 45(3), 2018, p. 673–690. Abstract.**
- Cinco experimentos: pessoas escolhem tarefas menos importantes e de recompensa objetivamente menor quando elas parecem urgentes (prazo ilusório). Efeito maior em quem se vê como ocupado; lembrar a recompensa no momento da escolha reduz o efeito (moderadores vêm de cobertura secundária, não do texto completo).

**Tanya Reilly, "Being Glue" (palestra; primeira versão em 2019, versão publicada apresentada na LeadDev), noidea.dog/glue. Lido.**
- Glue work: perceber quem está travado e ajudar, entre outras coisas; é liderança técnica. "If you only do glue, you will only get better at glue."
- Já tratado em `tornar-o-trabalho-visivel`. Aqui só o ângulo da priorização: quem distribui esse trabalho.

**Linda Babcock, Maria Recalde, Lise Vesterlund e Laurie Weingart, "Gender Differences in Accepting and Receiving Requests for Tasks with Low Promotability", *American Economic Review* 107(3), 2017, p. 714–747. Abstract.**
- Tarefa que todos preferem que outro faça (relatório, comitê). Mulheres se oferecem mais, são mais solicitadas e aceitam mais; a crença de que mulheres dizem sim é um motor importante.
- AEA Research Highlights (Chris Fleisher, 15/03/2017). Lido: no experimento, grupos de três, dois minutos para clicar e se oferecer; mulheres se ofereceram cerca de 34% das vezes, homens cerca de 23%. Babcock: pode não ser bom conselho dizer às mulheres que recusem, pelo risco de reação negativa. Os autores sugerem que a mudança venha de quem distribui o trabalho (rodízio, sorteio).

**Linda Babcock, Brenda Peyser, Lise Vesterlund e Laurie Weingart, *The No Club* (Simon & Schuster, 2022). Não lido.**
- Anúncio da CMU (2022), Lido: tarefa não promovível beneficia a organização e não rende reconhecimento a quem a faz (notas de reunião, integração de novatos); a solução proposta é distribuir de forma equilibrada.

**Ryan Singer, *Shape Up* (Basecamp, 2019), capítulos 3 ("Set Boundaries") e 7 ("Bets, Not Backlogs"). Lido.**
- Apetite antes da estimativa: "Estimates start with a design and end with a number. Appetites start with a number and end with a design." Tempo fixo, escopo variável.
- Sem backlog central: o que não foi escolhido é solto; quem acredita na ideia guarda a própria lista e a traz de novo; "Really important ideas will come back to you."

## Análise crítica

- **Nenhuma ferramenta de priorização tem evidência de eficácia comparada.** RICE, WSJF e a matriz são relatos de prática. O único resultado experimental do dossiê (urgência ilusória) mostra o viés que elas tentam corrigir, não que corrigem.
- **O valor das fórmulas é expor suposições, não calcular a resposta.** Black Swan Farming e o próprio McBride dizem isso. O artigo deve repetir esse limite sempre que apresentar uma fórmula.
- **A matriz de Eisenhower não é de Eisenhower.** A frase é citação dele de outra pessoa, e diz que o importante nunca é urgente, o oposto de um quadrante "urgente e importante".
- **Datas antigas.** Quase todas as fontes são de 2009 a 2020; não há substituto moderno melhor para Reinertsen, RICE ou Larson. No texto, ditas como marcos.
- **Babcock e outros dizem que "aprenda a dizer não" não é igualmente barato para todos.** O artigo não pode vender o "não" como técnica neutra; quem distribui o trabalho tem a maior alavanca.

## Ajustes após a revisão (rodada 1, 2026-12-19)

- Reinertsen: o artigo atribui a ele só a frase citada pela SAFe; a pergunta "quanto custa, por semana, esperar?" é assumida como enquadramento do artigo.
- Zhu et al. (escolha individual) e Babcock et al. (tarefas de baixa promoção, por gênero) aplicados a times de engenharia aparecem marcados como extrapolação/hipótese.
- Larson: "trabalho que importa e que ninguém está olhando", não "sem dono".
- Ausência de estudo comparativo das ferramentas dita como "não conheço", não como fato.
- CD3: empate quando o custo semanal do longo é proporcional à duração (no exemplo, A a US$ 20.000/semana empata com B); substitui o "quase sempre".
- Acrescentados: quando não usar as ferramentas e os sinais de troca; tabela que fecha a segunda-feira; páginas do Black Swan Farming marcadas "sem data"; Covey 1989; linha dizendo que as fontes de 2009 a 2020 são marcos; "Para aprofundar" agrupado e com anos.
- Experimento de Babcock: "grupos formados ao acaso" vem do resumo da AEA; a redação do paper não foi conferida.

## Perguntas ao autor

1. Lembra de uma semana (sem identificar empresa) em que tudo chegou como urgente? O que você escolheu não fazer, e como avisou quem pediu?
2. Já recebeu um pedido vago do tipo "precisamos melhorar X" e precisou transformá-lo em algo executável? Qual foi a pergunta que destravou?
3. Seus times usam alguma ferramenta de priorização (RICE, WSJF, matriz, outra)? Ela decidiu alguma vez algo diferente do que a intuição dizia, ou servia para justificar?
4. Já disse "não agora" a alguém com mais poder do que você? O que o pedido virou depois?
5. Como você decide o que faz pessoalmente e o que entrega para alguém do time, e já errou nessa escolha?
