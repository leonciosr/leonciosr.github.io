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

## Ilustração

Um diagrama com a decisão técnica no centro e quatro setas para os riscos de Cagan (valor, usabilidade, viabilidade técnica, negócio), cada uma com um exemplo: consistência eventual → experiência; timeout genérico → usabilidade; custo por requisição → negócio; caso de borda cortado → valor. Segunda opção: a cadeia objetivo → sinal → métrica, com a instrumentação no mesmo pull request.

## Perguntas para a sua vivência

**Falta caso real.** A abertura (agendamento de pagamentos) é um cenário hipotético, declarado como tal no texto e usado como exemplo contínuo. Um caso seu, anonimizado, deveria substituí-lo ou complementá-lo.

1. Uma decisão técnica que pareceu neutra e mudou a experiência do usuário (para melhor ou pior).
2. Uma entrega "pronta" que ninguém usou, e o que teria mostrado isso antes.
3. Uma métrica que enganou o time (subia enquanto a experiência piorava).
4. Como você leva engenheiros para perto do usuário: suporte, entrevistas, dados?
5. Onde fica, para você, a fronteira entre o engenheiro que pensa como produto e o que tenta ser PM?

## Esqueleto do artigo

1. Cenário hipotético: agendamento de pagamentos entregue sem bugs que pouca gente usa.
2. Toda decisão técnica é uma decisão de produto: tabela dos quatro riscos (dono e exemplo técnico); premissa do time empoderado e o caso sem PM; limite das fontes.
3. Como aplicar: riscos no refinamento; ouvir o usuário (Torres) e o protótipo barato com IA; definir a métrica (HEART, objetivo → sinal → métrica no cenário); instrumentar junto, com métricas de proteção.
4. Quando não vale (ou custa demais).
5. Como falha.
6. O que muda por nível, com parágrafo de prática do staff.
7. **Como decidir:** regra da evidência e seu limite; a solução menor só vale se o time sabe o que mede; perguntas; fecha o ciclo do cenário (faltava o evento de desistência).
8. Para aprofundar.
