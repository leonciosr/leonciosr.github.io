# Impacto e negócio

Série 8, item "Impacto e negócio" (slug `impacto-e-negocio`). Nível: **Staff**.

## Pergunta

Como o staff traduz uma decisão técnica para a língua de quem decide o dinheiro (receita, custo, risco, prazo, opção) sem inventar precisão, sem falar só de tecnologia e sem prometer o que a engenharia não controla?

## Tese

Traduzir uma decisão técnica para o negócio não é produzir um ROI: é mostrar a quem decide o que se compra, quanto custa, que risco muda e quanto custa não fazer, em ordem de grandeza honesta e com as premissas à vista. Feita direito, a tradução muda a própria proposta técnica (no exemplo do artigo, a reescrita grande perde para a correção pequena).

## O que as fontes dizem

**Ward Cunningham, "The WyCash Portfolio Management System", relato de experiência na OOPSLA '92 (26/03/1992), c2.com/doc/oopsla92.html. Lido.**
- Sistema de gestão de carteiras de títulos de curto prazo, em Smalltalk, da Wyatt Software, crescido de forma incremental a partir de um protótipo.
- Trecho da dívida: entregar código de primeira viagem é como contrair dívida; um pouco acelera o desenvolvimento, desde que paga logo com uma reescrita; cada minuto gasto em código "não muito certo" conta como juros; organizações inteiras podem parar sob o peso de uma implementação não consolidada.

**Ward Cunningham, vídeo "Debt Metaphor" (YouTube pqeJFYwnkjE; 2009, data pela apresentação de slides que o transcreve, 15/02/2009). Transcrição comunitária no C2 wiki (espelho), Lido; o vídeo em si, Não lido.**
- Pegar dinheiro emprestado permite fazer algo antes; os juros correm até a dívida ser paga com refatoração que leve ao código o que se aprendeu.
- Corrige a leitura comum: muitos blogueiros confundiram a metáfora com escrever código mal com a intenção de melhorar depois. "I'm never in favor of writing code poorly"; ele defende escrever código que reflita o entendimento atual, mesmo parcial, e limpo o bastante para ser refatorado.
- Programa que só cresce por funcionalidades, sem reorganização, não contém entendimento, e o progresso para.
- Limite: as transcrições variam em detalhes de redação; no artigo, paráfrase e uma citação curta que coincide nas três fontes vistas na busca.

**Martin Fowler, "Technical Debt Quadrant" (bliki, 14/10/2009). Lido.**
- Eixos prudente/imprudente e deliberada/inadvertida. A distinção útil não é dívida ou não dívida, mas prudente ou imprudente.
- A dívida prudente e inadvertida é inevitável mesmo para ótimos times: só depois se aprende qual seria o desenho certo.
- Discorda de Uncle Bob (para quem bagunça não é dívida): a pergunta "é dívida?" é a errada, porque é metáfora; o útil é que ela ajuda a conversar com quem não é técnico.

**Stripe, "The Developer Coefficient" (setembro de 2018), PDF. Lido.**
- Pesquisa feita com a Harris Poll: mais de 1.000 desenvolvedores e mais de 1.000 executivos de alto escalão (C-level) em EUA, Reino Unido, França, Alemanha e Singapura (a metodologia lista cinco países; a introdução fala em seis).
- Média de 41,1 h/semana; 17,3 h com manutenção (depuração, refatoração, código ruim); 13,5 h com "dívida técnica" e 3,8 h com "código ruim". Os US$ 85 bilhões por ano são conta da Stripe: horas vezes salário médio por país. Os US$ 300 bilhões vêm de 31,6% de "perda de eficiência" vezes um PIB por desenvolvedor estimado.
- Limites: pesquisa encomendada por empresa que vende para desenvolvedores; respostas autodeclaradas, e a pergunta das horas de dívida é "quanto você acha que o desenvolvedor médio da sua empresa gasta", estimativa sobre os outros; a conta em dólares multiplica uma estimativa por outra. Serve como indício de que o tema pesa, não como número para pôr na proposta.

**Uptime Institute, "Annual Outage Analysis 2026" (relatório 201, maio de 2026), página de apresentação. Abstract (prévia pública; o relatório completo exige cadastro).**
- 57% dos respondentes da pesquisa anual de 2025 dizem que a última grande queda custou mais de US$ 100 mil; um em cinco, mais de US$ 1 milhão, pelo segundo ano seguido. Edição 2025 (dados de 2024): 54% acima de US$ 100 mil.
- Limites: pesquisa autodeclarada, do setor de data centers, sobre a "última queda significativa" (seleciona as piores), método e amostra não visíveis na prévia. Serve para lembrar que a cauda existe, não para estimar o custo do seu minuto.

**Número que circula: "US$ 5.600 por minuto de indisponibilidade", atribuído a um post de Andrew Lerner no blog do Gartner (16/07/2014). Não lido.**
- O endereço original hoje redireciona para a página geral de insights do Gartner. Há atribuições conflitantes em fontes secundárias. No artigo, só como exemplo de número sem fonte primária acessível.

**DORA, "Accelerate State of DevOps Report 2024" (Google Cloud), PDF. Lido (capítulos citados e metodologia).**
- Quase 3.000 respondentes em 2024 (39 mil ao longo de dez anos). Desempenho organizacional é um índice de questionário: lucratividade, participação de mercado, total de clientes, eficiência operacional, satisfação do cliente, qualidade, cumprimento de metas.
- Times centrados no usuário têm o maior desempenho organizacional; "organizations can be successful even without high levels of software velocity and stability, as long as they are user-focused". Em 2023, 40% a mais de desempenho organizacional para times centrados no usuário.
- O relatório de 2014 ligou desempenho de entrega a crescimento de valor de mercado (citado no histórico do relatório de 2024).
- Limites: dados de questionário, autodeclarados; o relatório discute inferência causal com modelos, mas continua sendo dado observacional.

**Will Larson, "Present to executives" (staffeng.com). Lido.**
- Abrir com SCQA (situação, complicação, pergunta, resposta); conclusão antes dos detalhes (Barbara Minto); conversar antes (nemawashi); ir para entender prioridades, não para convencer; não brigar com o retorno na sala; trazer uma resposta proposta junto com o problema; não existe decisão permanente; mandar um rascunho cedo para um executivo que estará na reunião.
- Pré-conversa já tratada em `influencia-sem-autoridade`; aqui só o formato da página e da reunião.

**Kent Beck, *Tidy First?* (O'Reilly, outubro de 2023), capítulos 25 a 27, e post "Options" (newsletter, 19/09/2022). Não lido (livro); post Lido só no trecho aberto.**
- Do trecho aberto: o valor de um sistema como soma de fluxos de caixa futuros descontados, e uma segunda fonte de valor, às vezes conflitante, a opcionalidade, que ele trouxe do trabalho com software de opções financeiras.
- O resto (um real hoje vale mais que um real amanhã; arrumar antes compensa se o valor das opções criadas superar o de gastar antes e com certeza) vem de resumos e prévias dos capítulos. No artigo, a ideia aparece atribuída ao livro em paráfrase geral, com o limite dito.

**Lei 13.709/2018 (LGPD), art. 52, II (planalto.gov.br). Lido.**
- Multa simples de até 2% do faturamento da pessoa jurídica, grupo ou conglomerado no Brasil no último exercício, excluídos tributos, limitada a R$ 50 milhões por infração.

## Análise crítica

- **Não há medida pública confiável do custo de indisponibilidade que sirva para outra empresa.** Os números de pesquisa (Uptime, Gartner) são autodeclarados, de fornecedor ou de setor específico. O artigo ensina a conta com premissas do próprio leitor e usa as pesquisas só como alerta de cauda.
- **A metáfora da dívida é usada ao contrário do que o autor quis.** Cunningham falava de entregar com entendimento parcial e refatorar ao aprender, não de licença para código ruim. Fowler amplia para a bagunça como dívida imprudente. O artigo usa as duas leituras e diz qual é qual.
- **A conta de dívida técnica em dinheiro (Stripe) é a mais citada e a mais frágil.** Estimativa sobre os colegas, multiplicada por salário médio. Fica no artigo como contraexemplo do que não levar a um executivo.
- **DORA ajuda a conter a promessa de receita.** O próprio relatório diz que organizações podem ir bem sem alta velocidade de entrega, se forem centradas no usuário: a engenharia move capacidade e risco; a receita depende de mais coisas.
- **Fontes antigas como marcos.** Cunningham (1992, 2009) e Fowler (2009) são a origem da metáfora; não há substituto. As fontes de custo e de resultado organizacional são de 2023 a 2026.
- **O exemplo numérico é hipotético por inteiro.** Receita, margem, contratos, custo por pessoa e histórico de incidentes são premissas, ditas como tal, para o leitor trocar pelas suas.

## Ajustes após a revisão (rodada 1, 2026-12-19)

- Stripe: os US$ 85 bilhões saem só das ~3,8 h/semana de "código ruim" (9,25% de 41,1 h; 17,3 h de manutenção menos 13,5 h de dívida), vezes salário médio por país, conferido no PDF. As 13,5 h não entram nessa conta.
- VPL da reescrita (12% ao ano, fator de anuidade de 5 anos = 3,6048): caso provável (R$ 300 mil, R$ 80 mil/ano) = 288,4 − 300 = −R$ 11,6 mil; melhor par (R$ 200 mil, R$ 95 mil/ano) = +R$ 142 mil; pior par (R$ 500 mil, R$ 70 mil/ano) = −R$ 248 mil. Empata no caso provável, não no melhor.
- Sensibilidade ao horizonte (caso provável): 6 anos, fator 4,1114, +R$ 29 mil; 10 anos, fator 5,6502, +R$ 152 mil. Com 6 meses de atraso até o ganho começar e horizonte de 5 anos: entre −R$ 40 mil e −R$ 50 mil, conforme a convenção de contagem do meio ano (o revisor chegou a −R$ 43 mil). Horizonte passou a constar como premissa na página.
- Premissa mais incerta (chance de perder o cliente) testada em 0%: correção rende R$ 46 mil/ano (payback de uns 13 meses), reescrita R$ 57,5 mil/ano (uns 5,2 anos). Recomendação não muda. Na página, "mais incerta" em vez de "maior peso" (os créditos, R$ 24 mil, pesam mais no total).
- Conta ingênua: com o minuto médio, 240 × R$ 228 = R$ 55 mil; com o do horário comercial, R$ 110 mil. A proximidade entre R$ 110 mil e o total completo (R$ 81 mil a R$ 105 mil) é coincidência e está dita.
- Gartner: descrito como sem fonte primária, atribuição conflitante nas secundárias (média geral de TI ou estimativa para empresa grande, segundo a verificação do revisor).
- Uptime: "método fora da página pública", não "atrás de cadastro".
- Simplificações declaradas: ganhos proporcionais ao número de incidentes (créditos de SLA não são lineares), payback contado a partir do fim da obra.
- Unificado o prazo da reescrita (quatro meses, podendo virar seis ou sete); retiradas frases de frequência sem fonte; ROI, payback, cauda, SLA e PR explicados; DORA como "fator associado", não causa.

## Perguntas ao autor

1. Como fundador, qual foi a primeira decisão técnica que você só conseguiu tomar depois de pôr em reais (onde hospedar, que serviço contratar)? A conta mudou a escolha? (Se a resposta couber, entra como link ou complemento a `a-bazuca-e-o-carro-basico`, sem recontar.)
2. Já levou a um executivo uma proposta técnica com número? O que ele perguntou primeiro: custo, prazo, risco ou "o que acontece se não fizermos"?
3. No seu time, como se mede o "juro" da dívida técnica hoje, se é que se mede? Tempo de mudança numa área, incidentes, alguma outra coisa?
4. Já viu uma proposta morrer por ROI inventado (número preciso demais, ou ganho que ninguém conferiu depois)? Sem identificar empresa.
5. Quem, na sua empresa atual (sem nomeá-la), assina a decisão de dinheiro de uma iniciativa técnica: o gestor do time, a diretoria, um comitê? Isso muda o formato da página.
