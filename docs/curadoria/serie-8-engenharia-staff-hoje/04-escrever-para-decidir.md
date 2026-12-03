# 04. Escrever para decidir

Série 8, artigo 4. Nível: **S+** (com camada Staff).

## Pergunta

Como um documento escrito alinha times e destrava decisões que reuniões sozinhas não destravam?

## Tese (visão staff)

**O documento é a ferramenta da decisão, não o registro dela.** Escrever obriga a deixar explícitos problema, impacto, alternativas e trade-offs; ler e comentar no tempo de cada um permite que vários times concordem sem depender de quem esteve na reunião. O artigo 3 trata do registro (ADR/RFC) e da decisão sob incerteza; este trata da escrita que leva até a decisão.

## O que as fontes dizem (lidas por inteiro)

**Malte Ubl, "Design Docs at Google" (Industrial Empathy, jul. 2020).**
- Design docs são informais, escritos pelos autores principais antes de codar; registram a estratégia de alto nível e as decisões, com ênfase nos trade-offs. "The design doc is the place to write down the trade-offs."
- Funções: achar problemas de design cedo, quando mudar é barato; construir consenso; garantir requisitos transversais; espalhar a experiência dos seniores; memória da organização.
- Estrutura útil, sem formato rígido ("Rule #1: write them in whatever form makes the most sense"): contexto e escopo (curto, com links); objetivos e não-objetivos (não-objetivo é algo que poderia ser objetivo e foi excluído); o desenho (visão geral, depois detalhes, foco em trade-offs); **alternativas consideradas** ("uma das seções mais importantes"); requisitos transversais (segurança, privacidade, observabilidade).
- Tamanho: 10 a 20 páginas em projeto grande; "mini design doc" de 1 a 3 páginas para melhorias incrementais.
- Quando não escrever: manual de implementação sem trade-offs nem alternativas (melhor escrever o código); prototipagem rápida. Checklist: escreva se responder sim a três ou mais (incerteza sobre o desenho; valor da opinião de seniores; desenho ambíguo ou contencioso; time costuma esquecer requisitos transversais; precisa entender um sistema legado).
- Revisão: leve (comentários, lista do time) ou pesada (reunião com seniores); esperar a reunião pode atrasar, então buscar o retorno crucial direto. O valor está em achar problemas **enquanto mudar é barato**.
- Ciclo: o documento é atualizado quando a implementação revela falhas; emendas soltas fragmentam o registro e devem ser ligadas ao original. Revisitar o próprio doc um ou dois anos depois.

**Jeff Bezos, carta aos acionistas de 2017 (publicada em abr. 2018).**
- A Amazon não usa slides: escreve memorandos narrativos de seis páginas, lidos em silêncio no início da reunião.
- A qualidade varia; os bons são difíceis de descrever, mas reconhecíveis. Memorandos fracos vêm de quem acha que um texto de alto padrão sai em um ou dois dias, quando leva uma semana ou mais: escrito e reescrito, revisado por colegas, deixado de lado, editado de novo.
- Alto padrão = reconhecer o que é bom + ter expectativa realista de esforço (escopo).

**Gergely Orosz, "Companies Using RFCs or Design Docs and Examples of These" (Pragmatic Engineer, jun. 2022, atualizado fev. 2024).**
- Abre comparando com testes: quem escreve testes e pede revisão de código tende a entregar código mais fácil de manter; quem escreve design docs e pede revisão tende a entregar arquitetura mais fácil de manter. O ganho citado é esclarecer premissas e circular o plano cedo. ("Achar problemas enquanto mudar é barato" é do Ubl, não do Orosz.)
- Coleção de modelos públicos (Google, Uber, Sourcegraph, HashiCorp, SoundCloud, Monzo, RiskLedger, Stedi etc.); recomenda adaptar, não copiar. Itens recorrentes: resumo, problema/motivação, critérios de sucesso, proposta, alternativas/ideias abandonadas, riscos, "o que ainda não sabemos", fora de escopo.
- Cabeçalhos com aprovadores (Uber) e revisores e data de revisita (SoundCloud).
- Quando: projetos não triviais, médios a grandes, decisões que afetam vários times; ADRs para decisões menores.
- Não recomenda seguir de propósito a cultura de pouca documentação do Facebook, "especialmente na era do trabalho assíncrono e remoto". O artigo **não** discute burocracia nem excesso de documentos.

**Will Larson, "Writing engineering strategy" (StaffEng).**
- Design doc descreve problema, opções consideradas e abordagem escolhida. Escrever quando muitos projetos futuros dependem da capacidade, quando afeta usuários de forma relevante ou quando passa de um mês de engenharia.
- **Comece pelo problema:** problema claro torna a solução óbvia; travou, mostre o problema a cinco pessoas e pergunte o que falta.
- **Modelo simples:** modelos sobrecarregados desestimulam a escrita; detalhe exaustivo só nos projetos mais arriscados.
- **"Gather and review together, write alone":** colete opinião de muitos, um autor escreve.
- **Bom em vez de perfeito**, sobretudo para seniores revisando os outros.
- Estratégia = escrever cinco design docs e extrair o que se repete. "Specific statements create alignment; generic statements create the illusion of alignment."

## O que muda por nível

- **S+:**
  - Escreve o doc do próprio sistema antes de codar, com problema e impacto na frente.
  - Lista alternativas de verdade, inclusive a mais simples, e diz por que perdem.
  - Escolhe o tamanho: mini design doc na maior parte das vezes.
  - Conduz a revisão: quem revisa, o que se espera de cada um, até quando.
- **Staff:**
  - Escreve para vários times e para a liderança; o texto precisa funcionar sem o autor na sala.
  - Escreve para liderança de negócio e não técnicos: o resumo carrega impacto, pedido, custo e risco de não decidir; o técnico vai para anexo (**análise própria**).
  - Define quando vale escrever (checklist do Ubl, 3 ou mais sins) e mantém o modelo leve.
  - Mecanismos para elevar a escrita do time: biblioteca de três documentos bons; revisão em par; checklist curta de revisão (posição no resumo, problema antes da solução, alternativa real, quem decide e prazo) (**análise própria**).
  - Extrai estratégia dos documentos (Larson: cinco design docs, extrair o que se repete). Exemplo no artigo: cinco docs discutindo qual banco usar viram uma orientação curta.
  - Revisa com o critério "bom, não perfeito" nas decisões reversíveis.

## Ferramenta prática: o mini design doc

Ubl: "Rule #1: write them in whatever form makes the most sense". O modelo é um ponto de partida, adaptado de Ubl e dos modelos reunidos por Orosz.

**Cabeçalho:** autor, revisores, quem decide, prazo para comentários, status (rascunho, em revisão, decidido).

**Núcleo obrigatório:**
1. **Resumo:** a decisão pedida e a posição do autor, em três linhas (**análise própria**: conclusão primeiro).
2. **Problema:** o enunciado da parte 1 em um parágrafo, com link (não repetir os sete itens aqui).
3. **Alternativas consideradas**, incluindo não fazer nada.

**Opcional, conforme o risco:** objetivos e não-objetivos; proposta com trade-offs; requisitos transversais (segurança, privacidade, observabilidade, custo, liberação gradual); perguntas em aberto.

## Revisão assíncrona: mecanismos (análise própria)

- Data-limite com padrão explícito: "se ninguém objetar até sexta, seguimos com a opção A".
- Revisores nominais (duas ou três pessoas, cada uma com um foco), em vez de "todo mundo".
- Ponto com mais de duas rodadas de comentários vai para conversa curta; o resultado volta escrito ao documento.
- Onde o documento falha: desacordo político (dono, prioridade) escondido atrás de objeções técnicas; dezenas de comentários não substituem uma conversa.
- Amazon como híbrido: leitura silenciosa dentro da reunião força a leitura e a decisão sai ali.
- Fronteira com a parte 3: lá ficam decisor nomeado, prazo e como destravar decisão parada; aqui, só a forma escrita e a revisão do documento.

## Trade-offs

- **Custo de escrever x custo de errar.** Ubl: o doc evita becos sem saída e custa tempo de escrita e revisão. Escrever quando **três ou mais** respostas da checklist forem sim; com menos, conversa e nota curta bastam.
- **Bezos x Larson.** Bezos: memorando bom leva uma semana ou mais. Larson: bom em vez de perfeito. Reconciliação (**análise própria**): o esforço acompanha o custo de voltar atrás, a régua da parte 3. Porta de uma via merece a semana de reescrita; porta de duas vias, o bom o bastante.
- **Profundidade x leitura.** Mini design doc como padrão; longo só para risco alto.
- **Assíncrono x síncrono.** Comentários escalam e dão voz a quem não fala em reunião, mas se arrastam sem mecanismo.
- **Processo x cultura.** Exigir doc para tudo vira burocracia (**análise própria**; as fontes lidas não medem isso).

## Como falha

- Manual de implementação disfarçado: descreve o como, sem problema, alternativas nem trade-offs.
- Solução na primeira linha e problema em lugar nenhum.
- Doc escrito para provar esforço: longo, genérico, sem pedido claro de decisão.
- Alinhamento ilusório: frases genéricas com as quais todos concordam e ninguém se compromete.
- Revisão sem mecanismo: comentários infinitos, nenhuma conclusão.
- Modelo pesado que desestimula escrever.
- Doc congelado: a implementação muda e o texto não; emendas soltas.
- Com IA: texto longo ficou barato e o custo foi para quem lê. Efeito prático: exigir a posição do autor no resumo, em três linhas (**análise própria**).

## Análise crítica das fontes

- Todas são de praticantes ou empresas grandes; nenhuma mede efeito. Ubl e Larson generalizam da própria experiência; Bezos descreve a própria empresa, numa carta aos acionistas. O artigo diz isso explicitamente.
- O texto do Bezos não explica por que a narrativa é melhor que o slide; diz como é a prática e quanto custa fazer bem. A explicação "a prosa obriga a ligar as ideias" circula em textos secundários (Inc., Slab) que **não foram lidos**. O artigo trata a ideia de expor o raciocínio como opinião do autor.
- Ubl descreve o Google de 2020, com escala e revisão sênior que times pequenos não têm. O mini design doc como padrão é adaptação do autor para times menores.
- Orosz é catálogo, não análise; útil pelos modelos reais. Não discute custos nem burocracia.
- Larson foca em estratégia; a parte de design doc é curta, mas é a mais prática.
- Ausente nas fontes lidas: como escrever para executivos e leitores não técnicos. O trecho do artigo sobre isso é opinião do autor.
- "Texto curto custa mais que longo" é aforismo atribuído a Pascal; foi cortado do artigo.

## Pendências

- **Falta um caso real do autor.** O artigo não tem nenhum; a abertura é um cenário genérico. A pergunta 1 abaixo é a mais útil para preencher.
- Exemplo "5 mil pedidos por minuto até março" é ilustrativo, criado para o artigo.

## Referências

| Fonte | Selo |
|---|---|
| [Malte Ubl, Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/) | **Lido** |
| [Jeff Bezos, 2017 Letter to Shareholders](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders) (trecho sobre memorandos e padrões altos) | **Lido** |
| [Gergely Orosz, Companies Using RFCs or Design Docs](https://blog.pragmaticengineer.com/rfcs-and-design-docs/) | **Lido** |
| [Will Larson, Writing engineering strategy](https://staffeng.com/guides/engineering-strategy/) | **Lido** |
| Inc. e Slab sobre o e-mail de 2004 que baniu o PowerPoint na Amazon | Não lido |
| Tanya Reilly, *The Staff Engineer's Path* | Não lido (bloqueado) |

## Ilustração

Duas linhas do tempo lado a lado. **Sem doc:** reunião, versões divergentes, nova reunião para realinhar, decisão reaberta. **Com doc:** rascunho, revisão assíncrona com data-limite e revisores nominais, conversa curta no ponto travado, decisão escrita, implementação; o doc é atualizado quando a realidade muda.

## Perguntas para a sua vivência

1. Uma decisão entre times que só andou depois que alguém escreveu.
2. Um documento seu que foi ignorado, e por quê (tamanho, público, momento).
3. Como você escreve para a liderança de negócio, diferente de escrever para engenheiros.
4. Que modelo de documento vocês usam hoje e o que você cortaria dele.
5. Como você, como gerente e staff, revisa o doc de um engenheiro sem reescrever por ele.

### Respostas do autor (2026-12-03)

1. Comum. Para devs com dificuldade de comunicar e expor ideias, pede-se, além da documentação, um tech design e às vezes um diagrama ou desenho. Comunicação é sempre trabalhada entre os engenheiros. (Não é caso entre times.)
2. Acontece com frequência de proposta ou tech design ser ignorado: cada um foca 100% na sua demanda. Quando percebe que ocorre muito, reúne o time e diz que é preciso tempo para revisar documentação, PRs e explorar propostas ao longo do dia; quando vê um doc ignorado, chama a atenção de todos.
3. Comunicar de acordo com o público: liderança de negócio, linguagem de produto e negócio, sem detalhe técnico; engenheiros, linguagem técnica. Fazer-se entender, no nível certo.
4. Pitch para produto (ele diz "também conhecido como PRD") e Tech Design para a parte técnica. Cortaria a prolixidade: com a IA, as pessoas querem ler menos, mas um bom documento dosa objetividade e didática e às vezes precisa ser mais extenso para contextualizar; claro, atrativo, agradável de ler.
5. Revisa (os dos outros e os próprios) pensando em quem vai ler: o autor tem mais contexto na cabeça do que escreve, e o leitor muitas vezes está fora. Teste: alguém de outra área entende a proposta, o valor e o impacto? Conhecimento tácito precisa virar contexto escrito.

**Correção do autor sobre 4:** o time não usa PRD (por isso achava que eram a mesma coisa). O pitch deles tem nível de detalhe suficiente para ser o insumo do time técnico na solução (tech design), mais que o pitch curto do Shape Up.

**No artigo:** 1 em "Escrever é pensar em público"; 4 em "O documento curto" (pitch descrito como no time dele, com a origem no Shape Up); 3 e 5 em "Escrever para o leitor"; 2 em "Revisão assíncrona". "Preguiçosas" virou "querem ler cada vez menos".

## Esqueleto do artigo

1. Cenário: a decisão que vive em reuniões e nunca fecha.
2. Por que escrever: pensar em público (Ubl); problema primeiro, remetendo à parte 1.
3. O mini design doc: cabeçalho, núcleo obrigatório, opcionais.
4. Quanto esforço: Bezos x Larson, reconciliados pela reversibilidade (parte 3).
5. Escrever para o leitor, incluindo liderança de negócio.
6. Revisão assíncrona com mecanismos, limites do documento, híbrido da Amazon.
7. Quando não escrever: checklist do Ubl, 3 ou mais sins.
8. Como falha; o que muda por nível.
9. **Como decidir:** mecanismos do staff, ressalva sobre as fontes, transição para a parte 5, perguntas.
10. Para aprofundar.
