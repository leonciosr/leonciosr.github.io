# 03. Decidir sob incerteza

Série 8, artigo 3. Nível: **S+** (com camada Staff).

## Pergunta

Como tomar boas decisões técnicas sem ter toda a informação, e como saber quanto cuidado cada decisão merece?

## Tese (visão staff)

**O cuidado com uma decisão deve ser proporcional ao custo de voltar atrás.** A maioria das decisões é reversível e deve ser rápida e simples; poucas são portas de uma via e merecem análise, consulta e registro. O erro mais comum não é decidir mal, é tratar tudo com o mesmo peso: devagar demais no reversível e, pior, complexidade demais "para garantir" no que nem precisava.

## O que as fontes dizem (lidas por inteiro)

**Jeff Bezos, carta aos acionistas de 2015 (Amazon, arquivada na SEC).**
- Decisões **Tipo 1**: consequentes e irreversíveis ou quase, portas de uma via. Devem ser tomadas "metodicamente, com cuidado, devagar, com muita deliberação e consulta".
- Decisões **Tipo 2**: mutáveis, reversíveis, portas de duas vias. Uma decisão Tipo 2 ruim não obriga a conviver com as consequências por muito tempo. Devem ser tomadas rápido, por pessoas de bom julgamento ou grupos pequenos.
- Organizações grandes tendem a usar o processo pesado do Tipo 1 em quase tudo. Resultado: lentidão, aversão a risco sem reflexão, pouca experimentação, menos invenção.
- Nota de rodapé: o inverso (processo leve para decisão Tipo 1) é menos discutido por viés de sobrevivência; empresas que fazem isso "se extinguem antes de crescer".

**Jeff Bezos, carta aos acionistas de 2016 ("Day 1"), seção "High-Velocity Decision Making".**
- Nunca usar um processo único para todas as decisões.
- A maioria das decisões deveria ser tomada com cerca de **70% da informação** desejada; esperar 90% costuma ser lento demais.
- Ser bom em **reconhecer e corrigir rápido** decisões ruins; errar o rumo pode custar menos que ser lento.
- **Discordar e se comprometer** (disagree and commit): quem tem convicção sem consenso pergunta "você aposta comigo?". "If you're the boss, you should do this too." Exemplo: ele discordou de um original da Amazon Studios e aprovou mesmo assim.
- A carta lista "portas de duas vias, processo leve" e "70%" como pontos separados. Ler os 70% como válidos para decisões Tipo 2 e condicionados a corrigir rápido (deploy frequente, rollback, observabilidade) é **análise própria**, coerente com a carta de 2015.
- Desalinhamento fundamental não se resolve com mais reuniões; escalar cedo, senão vence quem tem mais fôlego.

**Michael Nygard, "Documenting Architecture Decisions" (Cognitect, 2011).**
- Problema: quem chega depois não sabe o motivo de uma decisão e fica entre aceitar às cegas (mantendo premissas vencidas) ou reverter às cegas (quebrando requisitos esquecidos).
- ADR: arquivo curto (1 a 2 páginas) no repositório, numerado e nunca renumerado, para decisões "arquiteturalmente significativas" (estrutura, características não funcionais, dependências, interfaces, técnicas de construção).
- Seções: **título**, **contexto** (forças em tensão, técnicas, políticas, sociais, descritas de forma neutra), **decisão** ("Nós vamos..."), **status** (proposta, aceita, depreciada, substituída), **consequências** (positivas, negativas e neutras).
- Decisão revertida não se apaga: fica marcada como substituída, apontando a nova.
- Relato: 6 a 10 desenvolvedores em poucos meses valorizaram o contexto; útil para registrar intenções de longo prazo e evitar que mudanças de curto prazo dificultem a mudança futura.

**Oxide, "RFD 1: Requests for Discussion" (Jess Frazelle e Bryan Cantrill).**
- RFD = Request for Discussion. Modelo nas RFCs da IETF; cita o RFC 3: "Notes are encouraged to be timely rather than polished" (a frase é do RFC 3, não da Oxide, e é encorajamento, não regra). O registro serve tanto para discutir ideias cruas quanto como repositório permanente das estabelecidas.
- Quando usar: processo da empresa, decisões de arquitetura e design, mudanças de API ou CLI, desenho de testes.
- Conteúdo: opções viáveis com prós e contras, descartando o que der; raciocínio com dados e referências; a decisão tomada; fatores de custo, cliente, desempenho e segurança.
- Rigor e urgência: "Some have more sense of urgency and therefore might not be as rigorous as others" e "weigh rigor and urgency to your best judgement". A página **não** diz que o rigor deve acompanhar a urgência; deixa a ponderação ao julgamento do autor.
- Ciclo: rascunho, discussão em pull request (sugere 3 a 5 dias úteis de comentários), publicado, implementado (committed) ou abandonado. "In general, RFDs shouldn't be merged if no one else has read or commented on it."
- Conclusão do artigo, não da fonte (**análise própria**): uma proposta de dois meses para decisão reversível é processo Tipo 1 no lugar errado.

## O que muda por nível

- **S:** decidir o que é do seu escopo sem pedir permissão para o reversível; explicar o porquê em uma linha.
- **S+:**
  - Classificar a decisão: quanto custa voltar atrás, e quem é afetado.
  - Colocar na mesa pelo menos duas alternativas, incluindo "não fazer nada" e a mais simples.
  - Nomear as consequências negativas, não só as positivas.
  - Registrar a decisão significativa em um ADR.
- **Staff:**
  - Calibrar o processo da organização: tornar barato o reversível e caro (com consulta) o irreversível.
  - Transformar portas de uma via em duas vias por desenho (feature flags, migrações em etapas; previsão em dados e contratos, não abstração em código interno): **análise própria**.
  - Destravar decisões paradas: definir quem decide, quando, e com que informação basta.
  - Discordar e se comprometer, e escalar desalinhamento cedo.

## Classificar a decisão (análise própria, base para o artigo)

- **Sinais de porta de uma via:** dado persistido (migração), contrato externo (API pública, eventos), fornecedor ou contrato comercial, segurança e compliance, contratação.
- **Terceiro fator, além de custo e impacto:** tempo até perceber o erro. Feedback lento torna a decisão praticamente irreversível.
- **Reversibilidade não é fixa:** deriva com dados migrados, contratos, hábito do time e dependência de fornecedor.
- **Simplicidade × flexibilidade:** onde desfazer é barato (código interno, biblioteca, ferramenta), simplicidade; onde dado ou contrato persiste, comparar custo da migração futura com custo da flexibilidade hoje. Exemplos: abstração "para trocar o banco" (não compensa); id de tenant no modelo, chave de idempotência, data com fuso horário (compensam).
- **Incerteza:** separar o que dá para descobrir barato (medição, conversa, teste de carga) do que é aposta; tornar a aposta barata (spike, protótipo descartável, flag para parte do tráfego); prazo para decidir. "Último momento responsável" é conceito da literatura lean (Poppendieck), citado sem leitura.
- **Destravar decisão parada:** decisor nomeado, prazo, informação mínima, o que acontece se não houver decisão.
- **Disagree and commit, condições:** discordância de fato ouvida, decisor e prazo, compromisso sem sabotagem silenciosa; risco de virar imposição.

## Ferramenta prática: ADR curto

Baseado em Nygard, com campos a mais (**análise própria**): decidido por, revisar em, alternativas e reversibilidade. Critério para escrever: "alguém vai perguntar por que fizemos assim daqui a um ano?".

1. Título (frase nominal) e número.
2. Status, decidido por, data e revisar em.
3. Contexto: forças em tensão, restrições, o que não sabemos.
4. Alternativas consideradas, incluindo "não fazer nada".
5. Decisão: "Nós vamos...".
6. Consequências: o que ganhamos, o que pagamos, o que fica mais difícil.
7. Reversibilidade e sinal de revisão.

## Trade-offs

- **Velocidade × cuidado.** Os 70% de Bezos são uma heurística sem dado; o número importa menos que a ideia de que o custo de esperar também é custo.
- **Registro × burocracia.** ADR para toda decisão vira cerimônia; para nenhuma, vira arqueologia. Critério de Nygard: o que é "arquiteturalmente significativo".
- **Discussão × consenso.** RFD amplia a consulta, mas pode virar comitê e travar. Oxide sugere alguns dias de comentário e deixa ao autor decidir que feedback aceitar.
- **Reversível na teoria, caro na prática** (**análise própria**): dados migrados, contratos públicos, hábitos do time e dependência de fornecedor tornam "duas vias" em "uma via" com o tempo.
- **Complexidade como seguro × previsão onde persiste** (**análise própria**, alinhada à visão do autor): abstração antecipada em código interno raramente compensa; em dados e contratos, um pouco de previsão costuma ser a opção barata. A pergunta não é "qual o mais simples", é "quanto custa mudar depois, aqui".

## Como falha

- Toda decisão vira Tipo 1: análise infinita, comitê, ninguém decide.
- Decisão Tipo 1 tomada no corredor, sem registro (banco de dados, modelo de dados, fornecedor).
- Alternativas de fachada: o documento já nasce com a resposta e as outras opções são espantalhos.
- Consequências só positivas.
- ADR escrito depois, para justificar, e nunca revisitado.
- Discussão que vence pelo cansaço, em vez de escalar.
- Excesso de complexidade justificado por incerteza ("e se precisarmos escalar?").

## Análise crítica das fontes

- Bezos fala de uma empresa gigante e bem-sucedida, com viés de sobrevivência que ele próprio admite. Os "70%" são retórica, não medida.
- Nygard é de 2011, com relato de poucos meses e um time pequeno. O formato virou padrão de fato, mas o texto não traz evidência de resultado além da percepção dos desenvolvedores.
- A Oxide é uma empresa pequena e muito orientada a escrita; o processo com pull request e prazos pode não caber em times com menos cultura de escrita.
- Nenhuma das fontes é pesquisa sobre decisão sob incerteza (ex.: Kahneman, Annie Duke). A base é de praticantes.
- O artigo traz essas ressalvas em duas frases no fim (Bezos: empresa onde desfazer é barato, viés de sobrevivência; Oxide: empresa pequena com cultura de escrita).
- **Falta um caso real do autor.** A abertura é um cenário típico. Responder às perguntas 1 ou 3 abaixo e substituir.

## Referências

| Fonte | Selo |
|---|---|
| [Michael Nygard, Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) | **Lido** |
| [Jeff Bezos, carta aos acionistas de 2015 (SEC)](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm) | **Lido** |
| [Jeff Bezos, carta aos acionistas de 2016 (SEC)](https://www.sec.gov/Archives/edgar/data/1018724/000119312517120198/d373368dex991.htm) | **Lido** |
| [Oxide, RFD 1: Requests for Discussion](https://rfd.shared.oxide.computer/rfd/0001) | **Lido** |
| Oxide, RFD 5 (como registrar a decisão), citada no RFD 1 | Não lido |
| Tanya Reilly, *The Staff Engineer's Path* | Não lido (bloqueado) |
| Annie Duke, *Thinking in Bets* | Não lido |
| Mary e Tom Poppendieck, "último momento responsável" (Lean Software Development) | Não lido |

## Ilustração

Matriz 2×2: eixo horizontal **reversibilidade** (fácil ↔ difícil voltar atrás), eixo vertical **impacto** (local ↔ amplo). Em cada quadrante, o processo adequado: decida e siga; decida e avise; ADR; discussão com consulta (RFC/RFD). Já está no artigo como tabela markdown. Versão visual futura: uma seta mostrando o trabalho do staff, mover decisões do "difícil de voltar" para o "fácil" por desenho.

## Perguntas para a sua vivência

1. Uma decisão que o time tratou como irreversível e era reversível (e o tempo que isso custou).
2. Uma porta de uma via atravessada sem perceber: banco, fornecedor, contrato de API.
3. Um caso em que a solução simples, depois de colocar os trade-offs na mesa, venceu a proposta complexa.
4. Você usa ADR ou RFC nos seus times? O que funcionou e o que virou burocracia?
5. Como você, como gerente e staff, destrava uma decisão parada há semanas.

### Respostas do autor (2026-12-03)

1. Não lembra de caso. Onde trabalhou, o time sempre pensou em rollback do que sobe e em soluções flexíveis, que aceitam mudança "regressiva ou progressiva".
2. Também não viveu. Atribui isso à discussão e ao detalhamento, hoje com apoio da IA: mais fácil levantar dados, pontos de atenção, trade-offs e cenários de uso. Para ele, desfazer decisão é cada vez mais raro quando o planejamento é bem estruturado.
3. É comum: o dev chega com proposta pensada em tecnologia e complexidade enorme; ao discutir integrações, variáveis e efeito no contexto, surge caminho mais simples, muitas vezes com menos recursos. Depende muito da experiência do engenheiro com aquele tipo de problema. (Sem caso específico.)
4. Usa ADR, hoje padrão no time. Sentiu falta ao chegar: sem clareza do porquê das decisões, das opções analisadas e do que foi considerado; precisou perguntar às pessoas, para entender, não para criticar. Hoje toda decisão, de produto ou técnica, é registrada com opções, trade-offs e o contexto do momento, "porque o contexto pode mudar com o tempo". Não respondeu o que virou burocracia.
5. Não deixa decisão parar: prazo para a pessoa explorar opções e trazer parecer, e decide a partir dele. Se o dev tem dificuldade para estruturar a proposta, aproxima-se, conversa e pede apoio de outros engenheiros. Reuniões com foco: traz de volta ao tema quando dispersa; tema novo ganha outra agenda; análise pendente vai para um responsável, com nova agenda já marcada para fechar.

**No artigo:** 1 (rollback como hábito) em "O processo certo"; 3 em "Simplicidade ou flexibilidade"; 2 (IA) em "Decidir com informação incompleta"; 4 em "Registrar a decisão"; 5 em "Destravar". Ressalvas minhas no texto, a confirmar com o autor: rollback desfaz implantação, não decisão (migração, contrato, fornecedor); análise com IA que parece completa pode dar confiança que os dados não sustentam. A abertura continua cenário típico (não há caso real do autor para 1 ou 3).

## Esqueleto do artigo

1. Cenário típico: a discussão de semanas sobre uma decisão reversível, e a decisão irreversível tomada no corredor.
2. Ideia central: o cuidado proporcional ao custo de voltar atrás (portas de uma e duas vias).
3. Como reconhecer uma porta de uma via: sinais, tempo até perceber o erro, reversibilidade que deriva.
4. Matriz reversibilidade × impacto.
5. Simplicidade ou flexibilidade: onde cada uma compensa.
6. Decidir com informação incompleta: 70% (Tipo 2, com rede de proteção), descobrir × apostar, prazo, discordar e se comprometer.
7. Registrar: ADR curto (modelo) e quando subir para discussão (RFD), remetendo ao artigo 4.
8. Destravar decisão parada.
9. Como falha, com remédio.
10. O que muda por nível; **Como decidir:** o staff, perguntas para o time; limites das fontes.
11. Para aprofundar.
