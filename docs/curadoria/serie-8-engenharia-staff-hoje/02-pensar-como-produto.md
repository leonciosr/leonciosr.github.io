# 02. Pensar como produto

Série 8, artigo 2. Nível: **S** (com camadas S+ e Staff).

## Pergunta

Depois que o problema está claro, por que valor, experiência e métricas continuam sendo trabalho de engenharia, e como trazê-los para as decisões técnicas?

## Tese (visão staff)

**Toda decisão técnica é uma decisão de produto.** O engenheiro responde pela viabilidade técnica, mas é quem primeiro vê como suas escolhas afetam valor, usabilidade e negócio; e, sem a instrumentação que ele escreve, ninguém sabe se a entrega funcionou.

## O que as fontes dizem (lidas por inteiro)

**Marty Cagan, "The Four Big Risks" (SVPG, dez. 2017).**
- Quatro riscos: **valor** (vão querer usar?), **usabilidade** (vão conseguir?), **viabilidade técnica** (conseguimos construir com tempo, habilidades e tecnologia disponíveis?) e **viabilidade de negócio** (vendas, parceiros, jurídico, custo de aquisição, monetização, marca).
- Donos: PM (valor e negócio, e o resultado como um todo), designer (usabilidade e experiência), engenheiro líder (viabilidade técnica e entrega).
- Bons times atacam os riscos cedo, resolvem juntos (não em sequência de passagens) e focam em resolver problemas, não em funcionalidades ou roadmap.

**Teresa Torres, "Why Engineers Should Participate in Discovery" (Product Talk, dez. 2018).**
- Cita Cagan: usar engenheiros só para codar aproveita cerca de metade do valor deles.
- Seis argumentos: ouvem coisas diferentes nas entrevistas; costumam gerar as melhores soluções por conhecerem o que a tecnologia permite; evitam testes que não testam nada e sabem quando código (protótipo descartável com dados reais) é o melhor teste; fazem perguntas que desconfirmam (pre-mortem); trazem rigor a experimentos; a entrega flui melhor porque o tech lead passa a responder dúvidas que hoje param no PM.
- Não forçar participação. Incentivo proposto: conhecimento do cliente como pré-requisito para opinar ("que evidência sobre o cliente sustenta isso?").

**Kerry Rodden, Hilary Hutchinson e Xin Fu, "Measuring the User Experience on a Large Scale" (Google, CHI 2010).** Lido o PDF completo.
- **PULSE** (page views, uptime, latência, usuários ativos em 7 dias, receita): importantes, mas indiretas e ambíguas para avaliar experiência. Page views podem subir por usuário perdido; 7DAU pode subir mesmo com 100% de troca da base; receita de curto prazo pode piorar a experiência e afastar usuários.
- **HEART:** Happiness, Engagement, Adoption, Retention, Task success. Categorias, não métricas; não é preciso usar todas, mas decidir explicitamente.
- **Goals → Signals → Metrics.** Times discordam dos objetivos, e o processo ajuda a chegar a consenso. Sinais sensíveis e específicos; a falha às vezes é mais fácil de ver (abandono, "desfazer"). Contagens brutas crescem com a base: preferir taxas e médias por usuário. Garantir que as ações estão sendo registradas.
- Métricas não andam sozinhas: triangular com pesquisa qualitativa; servem para avaliar o lançado, não substituem pesquisa inicial.

**Gergely Orosz, "The Product-Minded Software Engineer"** (lido no dossiê 01). Usado aqui só como continuidade; os traços já foram explorados no artigo 1.

## O que muda por nível

- **S:** entende o uso da sua funcionalidade; leva consequências técnicas (latência, falha, estados intermediários) ao refinamento; define o sinal de sucesso e instrumenta junto com o código.
- **S+:** propõe alternativas de experiência a partir de trade-offs técnicos; participa de descoberta; desenha e lê experimentos com rigor.
- **Staff:** cuida do sistema de medição: dono nomeado por métrica; taxonomia de eventos tratada como contrato; métricas de proteção na organização (Goodhart entre times); revisar a métrica no ritual do time e remover dashboards sem dono; cultura de opinar com evidência sobre o usuário, sem calar objeção técnica.

## Ferramenta prática

1. Os quatro riscos de Cagan como roteiro de refinamento, do ponto de vista do que só a engenharia sabe.
2. Contato direto com o usuário em dose pequena e regular (suporte, gravações de sessão, uma conversa por mês). **Análise própria**, inspirada em Torres.
3. Objetivo → sinal → métrica na especificação; instrumentação no mesmo pull request; revisão do número semanas depois; métricas técnicas (PULSE) como guarda. A ideia de "guarda" é **análise própria** apoiada no alerta do paper sobre receita de curto prazo.

## Trade-offs

- **Fronteira com PM e design.** Ver os quatro riscos não é ser dono deles. O risco é o engenheiro virar um segundo PM.
- **Premissa do modelo.** A divisão de donos de Cagan supõe time empoderado, com PM e designer dedicados. Em startup ou time sem PM, o engenheiro faz o papel de produto e o conselho vira "decida, sabendo que é decisão de produto" (**análise própria**).
- **Tempo de descoberta contra entrega.** Torres reconhece a tensão, mas não dá número. A dose pequena é **análise própria**.
- **Medir custa.** Instrumentação, qualidade de eventos, manutenção do esquema e análise têm custo; nem toda entrega justifica métrica própria (**análise própria**).
- **Escala.** O HEART nasceu em produtos com milhões de usuários. Em B2B ou baixo volume, métricas comportamentais têm pouco sinal estatístico; o próprio paper diz que engajamento pode não fazer sentido quando o uso faz parte do trabalho.
- **Privacidade.** Gravações de sessão e eventos de comportamento envolvem dados pessoais: LGPD, consentimento, minimização (**análise própria**, sem fonte jurídica lida).
- **Regra da evidência (Torres).** Vale para opinião sobre o que construir, quando alguém objeta no planejamento; não para objeção de viabilidade técnica. A extensão ao staff é **análise própria**, com o risco de virar barreira para calar objeção técnica legítima.

## Extensões do autor marcadas no artigo

- Custo por requisição como viabilidade de negócio (afeta margem): Cagan não lista custo de operação.
- Protótipo descartável mais barato com IA reforça Torres.
- Métricas de proteção em nível de organização, taxonomia de eventos como contrato, dono de métrica, Goodhart entre times: prática corrente, **sem fonte lida** neste dossiê.
- Exemplo do iGoogle (queda e recuperação da satisfação, provável aversão à mudança) vem do paper do HEART e ilustra "ler experimento com rigor".

## Como falha

- Engenheiro disputando a decisão de produto em vez de informá-la.
- Métrica de vaidade (contagem bruta que só sobe).
- Otimizar o número e piorar a experiência.
- Dashboard sem objetivo nem ação associada.
- Descoberta imposta, que vira reunião sem interesse.
- Funcionalidade em produção sem evento registrado.

## Análise crítica das fontes

- Todas são anteriores à IA generativa (2010, 2017, 2018). O núcleo é estável, mas não discute o efeito de gerar código barato sobre experimentação (protótipos ficam ainda mais baratos, o que reforça o argumento de Torres; **análise própria**).
- Cagan e Torres são consultores de produto; escrevem a partir de experiência, sem dados de resultado. A divisão de donos de Cagan descreve o modelo de "time empoderado", que muitas empresas não praticam.
- O paper do HEART é uma nota curta de conferência, com exemplos internos do Google e sem avaliação comparativa. Os próprios autores pedem mais pesquisa sobre quais métricas refletem melhor a experiência.
- Lacuna: nenhuma fonte trata de engenharia de plataforma, em que o "usuário" é outro time. O raciocínio se aplica (sucesso na tarefa, adoção), mas é **análise própria**.

## Referências

| Fonte | Selo |
|---|---|
| [Marty Cagan, The Four Big Risks](https://www.svpg.com/four-big-risks/) | **Lido** |
| [Teresa Torres, Why Engineers Should Participate in Discovery](https://www.producttalk.org/2018/12/engineers-and-discovery/) | **Lido** |
| [Rodden, Hutchinson e Fu, Measuring the User Experience on a Large Scale (CHI 2010)](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/) | **Lido** (PDF) |
| [Gergely Orosz, The Product-Minded Software Engineer](https://blog.pragmaticengineer.com/the-product-minded-engineer/) | **Lido** (dossiê 01); retirado do artigo 2 para não repetir o 1 |
| [Kerry Rodden, How to choose the right UX metrics for your product (GV Library)](https://library.gv.com/how-to-choose-the-right-ux-metrics-for-your-product-5f46359ab5be) | Não lido (inacessível) |
| [PostHog, Traits of product engineers](https://posthog.com/product-engineer/traits) | Não lido (conteúdo não carregou) |
| Marty Cagan, *Inspired* e *Empowered* | Não lido (citado por Torres) |
| [Kohavi et al., Online Experimentation at Microsoft (2009)](https://ai.stanford.edu/~ronnyk/ExPThinkWeek2009Public.pdf) | **Lido** (PDF). ~1/3 das ideias melhora a métrica-alvo, ~1/3 piora, resto neutro; Amazon abaixo de 50%; seção 6.4: +1 s no Live Search → −1% buscas, −1,5% cliques em anúncio. Viés admitido: só se testa o incerto |
| [Google Research, Speed Matters (Brutlag, 2009)](https://research.google/blog/speed-matters/) | **Lido** (post; PDF anexo não). 100–400 ms → −0,2% a −0,6% buscas/usuário; 400 ms: −0,44% → −0,76%; −0,21% nas 5 semanas após retirar o atraso |
| [Greg Linden, Marissa Mayer at Web 2.0 (2006)](http://glinden.blogspot.com/2006/11/marissa-mayer-at-web-20.html) | **Lido**. "500 ms = −20%" é confundido: teste mudou de 10 para 30 resultados. Citado só como mito corrigido |
| [Mountain Goat Software, Are 64% of features really rarely or never used?](https://www.mountaingoatsoftware.com/blog/are-64-of-features-really-rarely-or-never-used) | **Lido**. Standish (keynote 2002) vem de quatro aplicações internas, nenhum produto comercial. O "45%" aparece só em fontes secundárias |
| [YouTube, On YouTube's recommendation system (Goodrow, 2021)](https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/) | **Lido**. 2011: clique ≠ assistir; 2012: tempo de exibição, −20% de visualizações imediatas; depois "valued watchtime" (pesquisa de 4–5 estrelas). Relato retrospectivo da própria empresa; "clickbait" é interpretação, não palavra do texto |
| [37signals, Everyone on support (2013)](https://signalvnoise.com/posts/3676-everyone-on-support) e [Everybody helps (2019)](https://signalvnoise.com/svn3/everybody-helps-the-evolution-of-all-hands-support/) | **Lido**. 2019 conta a falha (1 dia/mês; atendentes de ~60 para 150 e-mails/dia), a pausa, o relançamento e 30 melhorias em 2018. Fonte da própria empresa |
| [Pendo, 2019 Feature Adoption Report](https://www.pendo.io/resources/the-2019-feature-adoption-report/) | **Lido** (página). ~80% "rarely or never used". Fora do artigo: conflito de interesse e "rarely" sem definição |
| [Pinterest, Driving user growth with performance improvements (2017)](https://medium.com/pinterest-engineering/driving-user-growth-with-performance-improvements-cfc50dafadd7) | Não lido (403). Números divergem entre fontes secundárias; fora do artigo |
| [Facebook, Bringing people closer together (2018)](https://about.fb.com/news/2018/01/news-feed-fyi-bringing-people-closer-together/) | **Lido**. Troca voluntária de métrica (−50 mi h/dia); não é caso de métrica enganosa; fora do artigo |
| [PostHog, papel do PM](https://posthog.com/handbook/product/product-manager-role) | **Lido** (via ferramenta de leitura; conferir citações). Estágios iniciais: engenheiros donos das decisões de produto; líder do time como "product owner"; PM entra após receita e não é dono do roteiro. Material de marca empregadora |
| [PostHog, How to do product, as an engineer](https://posthog.com/handbook/engineering/product-engineering) | **Lido** (idem). Mensagem curta, pergunta aberta, sinal de ação já tomada, registrar toda entrevista. A página cita PMs que fazem entrevistas: não diz que a PostHog não tem PM |
| [Shape Up, cap. 2 e 6](https://basecamp.com/shapeup/1.1-chapter-02) | **Lido**. Shaping junta design, técnica e negócio; pitch = problem, appetite, solution, rabbit holes, no-gos. Define função, não cargo |
| [Orosz, The Story of Linear as told by its CTO (2022)](https://newsletter.pragmaticengineer.com/p/linear) | **Lido**. 30 pessoas, 18 no produto (15 eng., 3 design), sem menção a PM; engenheiros escolhem o próximo trabalho; dogfooding. Versão da empresa |
| [Linear Method, Build with users](https://linear.app/method/build-with-users) | **Lido**. Visão demais × reativo demais ("Frankenstein"); devolver perguntas ao pedido |
| [John Cutler, 12 Signs You're Working in a Feature Factory (2016)](https://cutle.fish/blog/12-signs-youre-working-in-a-feature-factory) | **Lido**. Ensaio, sem dados |
| [Paul Graham, Do Things That Don't Scale (2013)](https://paulgraham.com/ds.html) | **Lido**. Viés de investidor |
| [CB Insights, Top 12 Reasons Startups Fail (2021, PDF)](https://cdn.shopify.com/s/files/1/1707/0685/files/CB-Insights_Top-Reasons-Startups-Fail.pdf) | **Trecho**. 111 post-mortems; "no market need" 35% (2ª causa). Amostra autosselecionada; % do item 1 não lido (não citar 38%); versão nova (431 empresas) não lida |
| [TechCrunch, YC W25 e código gerado por IA (2025)](https://techcrunch.com/2025/03/06/a-quarter-of-startups-in-ycs-current-cohort-have-codebases-that-are-almost-entirely-ai-generated) | **Lido**. ~1/4 do lote com ~95% de código gerado; fundadores "highly technical"; Tan: modelos depuram mal. YC promove a narrativa |
| [Fortune, Altman e o unicórnio de uma pessoa (2024)](https://fortune.com/2024/02/04/sam-altman-one-person-unicorn-silicon-valley-founder-myth/) | **Lido**. Previsão, nenhum caso real |
| Carta, Founder Ownership Report 2025 (fundadores solo) | Não lido (403); só resumo secundário. Fora do artigo; o relatório não atribui a alta à IA |
| [Amazon, Working Backwards (2006)](https://www.allthingsdistributed.com/2006/11/working_backwards.html) | **Lido**. Processo sem dado de resultado; reserva para o artigo 4 ou 1 |

## Ilustração

Um diagrama com a decisão técnica no centro e quatro setas para os riscos de Cagan (valor, usabilidade, viabilidade técnica, negócio), cada uma com um exemplo: consistência eventual → experiência; timeout genérico → usabilidade; custo por requisição → negócio; caso de borda cortado → valor. Segunda opção: a cadeia objetivo → sinal → métrica, com a instrumentação no mesmo pull request.

## Perguntas para a sua vivência

**Falta caso real.** A abertura (agendamento de pagamentos) é um cenário hipotético, declarado como tal no texto e usado como exemplo contínuo. Um caso seu, anonimizado, deveria substituí-lo ou complementá-lo.

1. Uma decisão técnica que pareceu neutra e mudou a experiência do usuário (para melhor ou pior).
2. Uma entrega "pronta" que ninguém usou, e o que teria mostrado isso antes.
3. Uma métrica que enganou o time (subia enquanto a experiência piorava).
4. Como você leva engenheiros para perto do usuário: suporte, entrevistas, dados?
5. Onde fica, para você, a fronteira entre o engenheiro que pensa como produto e o que tenta ser PM?

### Respostas do autor (2026-12-03)

- **1 a 4:** não lembra de bons casos próprios. Pediu casos públicos documentados, pesquisados e com fonte (nunca atribuídos a ele). Entraram: Kohavi (1/3 das ideias) e o mito do Standish na abertura; Google "Speed Matters" e o mito dos 500 ms no refinamento; 37signals no "ouvir o usuário"; YouTube na definição de métrica. O cenário hipotético segue como fio condutor.
- **Pedido do autor (2026-12-03):** explorar times sem pessoa de produto (como conduzem, maturidade para explorar com o negócio) e o engenheiro que empreende (vários papéis: produto, design, experiência do cliente; despertar empreendedor impulsionado pela IA). Virou a seção "Quando não há PM". Respostas sobre a experiência dele como fundador:
  1. Mais difícil: vendas e marketing (precificar, tornar atrativo no mercado); "não sou um bom vendedor".
  2. Não construiu algo sem validar, mas diz que todo empreendedor passa por funcionalidade sem a aderência esperada; maturidade para encerrar e partir para outra; nem sempre há bons dados, às vezes se arrisca.
  3. IA como parceira além do código: ideias, propostas, estudo de mercado, marketing, técnicas de venda. Não seguir o que ela manda: discutir e provocá-la; o empreendedor precisa estudar e ter visão de mercado para conduzir boas discussões.
  4. Engenheiros com visão fechada em código; empreender leva a pensar nas áreas conectadas e a entender impacto e conexões do próprio trabalho; dá muita maturidade.
  5. Autorizou citar que trabalha no próprio empreendimento e é apaixonado por empreendedorismo (sem nomear a empresa).
- **5:** em time bem estruturado, com PM, a fronteira é clara, e os engenheiros sabem disso porque há alguém exercendo o papel. Pensar como produto não é ocupar o lugar do PM nem se colocar no lugar dele. Os engenheiros passam a pensar como produto ajudando o PM: a troca deixa de ser só "tecnologia conversando com produto" e passa a ser gente de tecnologia se posicionando como produto, com perspectivas distintas, subsídios para o PM analisar, insights e ideias na mesa. Isso enriquece as conversas. Há casos em que ocupar o papel é necessário: hoje o time em que ele atua está sem PM (o PM saiu da empresa e a vaga não foi preenchida), e ele faz pitches, descoberta e todo o processo de produto.

## Esqueleto do artigo

1. Cenário hipotético: agendamento de pagamentos entregue sem bugs que pouca gente usa.
2. Toda decisão técnica é uma decisão de produto: tabela dos quatro riscos (dono e exemplo técnico); premissa do time empoderado e o caso sem PM; limite das fontes.
3. Como aplicar: riscos no refinamento; ouvir o usuário (Torres) e o protótipo barato com IA; definir a métrica (HEART, objetivo → sinal → métrica no cenário); instrumentar junto, com métricas de proteção.
4. Quando não vale (ou custa demais).
5. Como falha.
6. O que muda por nível, com parágrafo de prática do staff.
7. **Como decidir:** regra da evidência e seu limite; a solução menor só vale se o time sabe o que mede; perguntas; fecha o ciclo do cenário (faltava o evento de desistência).
8. Para aprofundar.
