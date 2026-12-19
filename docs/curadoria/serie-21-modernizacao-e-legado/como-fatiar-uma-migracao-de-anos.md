# Dossiê: Como fatiar uma migração de anos entregando valor por trimestre

Série 21, **Modernização de Legado e Migrações sem Parar o Avião** (Artigo 6 de 6, fechamento). Nível: **Staff**. Pesquisa realizada em 19 de dezembro de 2026. Base: seção 6 de [00-referencias.md](./00-referencias.md) somada a casos públicos de 2023 a 2026.

## 1. Escopo

**Pergunta:** por que programas de migração de vários anos perdem patrocínio e morrem na metade, e como fatiá-los para que cada trimestre deixe algo que o negócio sente e que continua valendo se o programa parar no dia seguinte?

**Fica de fora (já coberto na série ou em outras séries):**
- Catraca, critério de desligamento, cauda longa e as fases de Will Larson → Artigo 2 (`strangler-fig-na-trincheira-e-os-ultimos-10-por-cento`). Aqui só se cita.
- Mecânica de escrita dupla, espelho e batimento → Artigo 3. Mecânica de corte do banco → Artigo 4. Pipeline de codemods e agentes → Artigo 5.
- Métricas de plataforma e métrica de vaidade em geral → Série 23 (`engenharia-de-plataforma-enxuta`).
- Portas de uma via e de duas vias, ADR → Série 8 (`decidir-sob-incerteza`); documento de decisão → `escrever-para-decidir`; narrar trabalho para quem decide → `tornar-o-trabalho-visivel`.
- Relato de fundador (padaria, Kong) → `a-bazuca-e-o-carro-basico`; não recontar.

## 2. Tese

Migração de anos não morre por falta de técnica; morre porque é financiada por fé, entrega valor só no fim e cansa quem a carrega. A saída é fatiar por valor entregue e risco retirado (nunca por camada técnica), com o teste "se pararmos depois desta fatia, a empresa ficou melhor?", marcos que o negócio entende, um painel que mostra o que já saiu do legado e o custo trimestral de manter dois mundos, critérios de parada escritos antes de começar e um staff que é dono do mapa, não do código.

## 3. Fontes

| Fonte | O que sustenta | Selo |
|---|---|---|
| [Our cloud exit savings will now top ten million over five years](https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd), David Heinemeier Hansson, out. 2024 | Conta de US$ 3,2 milhões/ano caiu para US$ 1,3 milhão (só S3); hardware Dell de ~US$ 700 mil recuperado em 2023; quase US$ 2 milhões/ano de economia; estimativa de 5 anos subiu de US$ 7 milhões para mais de US$ 10 milhões; mesmo time. | Lido |
| [It's five grand a day to miss our S3 exit](https://world.hey.com/dhh/it-s-five-grand-a-day-to-miss-our-s3-exit-b8293563), DHH, 26/03/2025 | Contrato de S3 vence em 30/06; quase 6 PB a mover; US$ 5 mil por dia de atraso; Pure Storage ~US$ 1,5 milhão + menos de US$ 1 milhão em 5 anos de suporte; 18 PB em dois data centers; economia de quase US$ 5 milhões em 5 anos. | Lido |
| [Moving Mountains of Data off S3](https://dev.37signals.com/moving-mountains-of-data-off-s3/), 37signals Dev (Jeremy Daer), 08/01/2026 | ~10 PB agregados, ~5 PB únicos, ~5 bilhões de objetos; menos de 10 dias de transferência; sem parada; apps pequenos e representativos primeiro como ensaio; escrita dupla, inventário, cópia, reconciliação por checksum, revogação de escrita na origem. | Lido (transcrição) |
| [Beating the odds: Khan Academy's successful monolith→services rewrite](https://blog.khanacademy.org/beating-the-odds-khan-academys-successful-monolith%e2%86%92services-rewrite), Marta Kosarchyn, 09/12/2021 | Marco MVE (parte do site que precisava ser portada) atingido em 30/08/2021 com 95% do tráfego no backend novo, dentro de 4 meses da estimativa feita 20 meses antes; ~80 engenheiros; aprovação pessoal para código Python novo; refatorações e funcionalidades adiadas; métricas de burndown, burnup, tráfego antigo × novo. | Lido |
| [Go + Services = One Goliath Project](https://blog.khanacademy.org/go-services-one-goliath-project), Kevin Dangoor, 20/12/2019 | Motivo: fim de vida do Python 2 (01/01/2020). Python 3 descartado (ganho de 10–15% não pagava o esforço); Kotlin descartado (Go usa menos memória, compila mais rápido); porte direto, sem redesenho. | Lido (marco) |
| [Slaying the Goliath](https://leaddev.com/wp-content/uploads/2023/07/Slaying-the-Goliath.pdf), Brian Genisio (Khan Academy), slides de 17/10/2023 | 3,5 anos, 40 pessoas-ano, 1.038.733 linhas de Python, 1.151.473 de Go, mais de 3.000 tarefas, mais de 100 engenheiros, concluído 4 dias antes do prazo contratual. O que foi mal: trabalho de produto parou, perdas grandes de SEO, PM e design não ficaram, muita saída de gente. Burndown com linhas original, real, comprometida e extrapolada. | Lido (slides) |
| [The evolution of Figma's mobile engine: Compiling away our custom programming language](https://www.figma.com/blog/figmas-journey-to-typescript-compiling-away-our-custom-programming-language/), Brandon Lin, 01/05/2024 | Skew → TypeScript com transpilador; reescrita manual descartada por interromper a velocidade; protótipo de 2020 mostrava Safari quase 2× mais lento; três fases (escreve Skew/compila Skew → escreve Skew/compila TS → escreve TS); bundle TS precisa passar todos os testes; rollout com portão desligável; até 25% de ganho ao tirar desestruturação de array. | Lido |
| [The bridge to agent-scale Git infrastructure](https://blog.github.com/engineering/architecture-optimization/the-bridge-to-agent-scale-git-infrastructure/), Eleanor White e Victoria Dye (GitHub), 21/10/2026 | Teto de energia do data center com tráfego Git crescendo; mover dados primeiro e mudar arquitetura depois (mudar os dois juntos era risco demais); primeira cópia em Azure Central US em ago. 2025; hoje a maioria dos repositórios tem 2 de 5 réplicas no Azure e o Azure atende cerca de metade do tráfego Git; 25 ms de ida e volta, réplicas a ~1.000 milhas. Não fala de custo dos dois mundos. | Lido (resumo via ferramenta; reler antes de publicar) |
| [Microsoft moves GitHub to Azure servers](https://www.techzine.com//news/devops/135324/microsoft-moves-github-to-azure-servers/), Techzine, 09/10/2025, e cobertura de The New Stack sobre memorando do CTO Vladimir Fedorov (reportado primeiro por The Verge) | Capacidade limitada no norte da Virgínia; 24 meses (18 de execução + 6 de folga); funcionalidades novas despriorizadas; preocupação com clusters MySQL em bare metal. | Abstract (The Verge e The New Stack bloquearam leitura; números de reportagem, não de post oficial) |
| [The Empirical Reality of IT Project Cost Overruns: Discovering A Power-Law Distribution](https://arxiv.org/abs/2210.01573), Flyvbjerg, Budzier et al., JMIS 2022 | 5.392 projetos de TI; estouro de custo segue lei de potência (cauda gorda); gestor que supõe distribuição normal subestima o extremo. | Abstract |
| [Why Your IT Project May Be Riskier Than You Think](https://papers.ssrn.com/abstract=2229735), Flyvbjerg e Budzier, HBR 2011 | 1.471 projetos; um em seis com estouro médio de 200% de custo e quase 70% de prazo. | Abstract (marco) |
| [Birmingham City Council's Oracle ERP fiasco now £144M](https://www.theregister.com/2026/01/29/birmingham_oracle_latest/), Lindsay Clark, The Register, 29/01/2026 | Troca de SAP por Oracle: estimativa de £19 milhões (+£1 milhão de contingência) para £144,4 milhões até 2027/28; entrou no ar sem condições; mais de £5 milhões em contornos manuais; reimplantação do zero atrasada. | Lido |
| [Sonos Can't Release Old App](https://www.macrumors.com/2024/08/20/sonos-not-rereleasing-old-app/), MacRumors, 20/08/2024, e cobertura da teleconferência de 07/08/2024 ([Engadget](https://www.engadget.com/audio/speakers/sonos-is-delaying-two-product-launches-until-it-fixes-its-buggy-app-213743460.html)) | App novo lançado em maio de 2024; voltar ao antigo pioraria porque caixas e nuvem já tinham mudado; US$ 20 a 30 milhões para corrigir; dois lançamentos adiados; CEO saiu em jan. 2025. | Lido (MacRumors) / Abstract (valor via cobertura) |
| [Patterns of Legacy Displacement](https://martinfowler.com/articles/patterns-legacy-displacement/), Cartwright, Horn e Lewis, rev. 2024 | Tecnologia é no máximo metade do problema; acordar os resultados antes; evitar escolhas que não possam ser refeitas em 2–3 anos; quantificar o valor da mitigação de risco contra o custo da arquitetura de transição; Extract Product Lines / Value Streams. | Lido |
| [Guia Salarial 2026 da Robert Half via Canaltech](https://canaltech.com.br/mercado/salario-de-r-19-mil-guia-mostra-as-profissoes-de-tecnologia-em-alta-em-2026/), 28/12/2025 | Dev full-stack sênior: R$ 12,4 mil / 16,2 mil / 20,9 mil (p25/p50/p75), sem benefícios. | Lido |
| instances.vantage.sh ([m7g.large](https://instances.vantage.sh/aws/ec2/m7g.large), [db.m7g.large](https://instances.vantage.sh/aws/rds/db.m7g.large)), consulta 19/12/2026 | US$ 0,0816/h (≈ US$ 60/mês) e US$ 0,168/h (≈ US$ 123/mês) em us-east-1, sob demanda. | Lido |
| *The Staff Engineer's Path*, Tanya Reilly (O'Reilly, 2022) | Metáfora de mapas para o trabalho do staff. | Não lido (não citado no artigo; a expressão "dono do mapa" é do brief e fica como análise própria) |

## 4. Casos pelas 6 perguntas

**37signals (saída da nuvem, 2022–2026).** (1) Limite: conta de US$ 3,2 milhões/ano para produtos maduros e estáveis; não foi um limite técnico, foi econômico. (2) Alternativas: o relato não detalha; o S3 só chegou ao preço com contrato de quatro anos, ou seja, a alternativa era continuar pagando com desconto preso a prazo. (3) Preço: comprar e operar hardware (US$ 700 mil em Dell; US$ 1,5 milhão em Pure + suporte), dois data centers, e ficar sem a elasticidade. (4) Prova: apps pequenos e representativos primeiro como ensaio, checklist repetível, depois os críticos; escrita dupla, cópia, reconciliação por checksum, escrita revogada na origem. (5) Depois: economia revista para cima (US$ 7 milhões → mais de US$ 10 milhões em 5 anos); S3 esvaziado em menos de 10 dias de transferência; jan. 2026 já em fase de apagar. (6) Tradução: não é "saia da nuvem"; é fatiar por perna que paga a si mesma e usar datas de contrato como marcos duros.

**Khan Academy (Goliath, 2019–2023; marco).** (1) Limite: fim de vida do Python 2 e porte com ganho de desempenho. (2) Alternativas: Python 3 (ganho pequeno), Kotlin (mais memória). (3) Preço: produto parado, SEO, saída de PM/design, rotatividade; 40 pessoas-ano. (4) Prova: teste lado a lado no gateway GraphQL comparando Python e Go antes de virar cada campo. (5) Depois: marco em 08/2021 com 95% do tráfego dentro de 4 meses da estimativa de 20 meses; conclusão em 3,5 anos, 4 dias antes do prazo contratual. (6) Tradução: escopo fixo e porte direto funcionam com prazo externo duro, mas o preço humano precisa entrar na conta desde o início.

**Figma (Skew → TypeScript, 2020–2024).** (1) Limite: linguagem própria sem ecossistema, difícil para contratar; bloqueio anterior de desempenho no Safari (quase 2×). (2) Reescrita manual descartada. (3) Preço: construir e manter um transpilador; caçar diferenças semânticas (desvirtualização, ordem de inicialização). (4) Prova: bundle TS passando todos os testes; rollout com portão que desliga; quebra no Smart Animate pega no rollout. (5) Depois: post recente, não há relato posterior. (6) Tradução: a fase do meio ("escreve no velho, roda no novo") mantém o produto andando.

**GitHub (para o Azure, 2025–2026).** (1) Limite: capacidade/energia no norte da Virgínia, tráfego Git crescendo. (2) Descartado: mudar armazenamento e hospedagem juntos. (3) Preço: funcionalidades despriorizadas (reportagem), latência entre regiões. (4) Prova: testes com tráfego realista; tráfego segue o dado réplica a réplica. (5) Depois: out. 2026, cerca de metade do tráfego Git no Azure; o resto (repositórios mais quentes) em quóruns por referência. (6) Tradução: separar "mover" de "mudar" é fatiar por risco.

**Contraste: Sonos (2024)** e **Birmingham (2022–2026)**: virada única sem volta e custo afundado que vira recomeço.

## 5. Análise crítica

- Os casos de sucesso têm viés de sobrevivência: quem publica é quem terminou. Khan e GitHub tinham prazo externo, o que disciplina e justifica congelar produto; a maioria das migrações não tem, e por isso morre por falta de urgência.
- 37signals é um caso de redução de custo com números do próprio fundador, que é parte interessada na tese de sair da nuvem; os números são do relato, não auditados. O ponto do artigo é o fatiamento, não a tese.
- O número de Flyvbjerg é sobre projetos de TI em geral, não sobre migrações; uso só como argumento para não prometer data pontual.
- A regra "teste da parada segura" e os critérios de parada são proposta minha (análise própria), não de uma fonte.
- Custo de pessoa: salário do Guia Robert Half 2026; o fator 2 para custo total é hipótese de trabalho, declarada no texto.
- GitHub: o post oficial não fala do custo dos dois mundos nem do congelamento; o congelamento vem de reportagem (Abstract).

## 6. Correções após a rodada 1 (19/12/2026)

- **Memorando do GitHub:** atribuído à imprensa (Techzine, que cita o Neowin; o The Verge revelou). Retirado o "18 de execução + 6 de folga" (só no The New Stack, não lido); fica "cerca de dois anos". URL do Techzine corrigida (sem barra dupla). A notícia de capacidade adicional da AWS para o GitHub (jun. 2026) ficou fora por não ter sido lida.
- **Parar não encerra o custo de dois mundos:** "parar custa pouco" reescrito (parar congela o custo, exige catraca e dono do legado residual). Regra final trocada por comparação entre grandezas comparáveis (custo da próxima fatia em pessoas-trimestre × retorno por trimestre), uma recomendação por condição. Quarto critério de parada ajustado e marcado como limiar meu.
- **Birmingham:** deixou de ser apresentado como custo afundado; ficou só como ordem de grandeza de virada sem volta, em contexto público. A falha 4 virou exemplo hipotético.
- **GitHub, 25 ms:** reescrito como custo por ida e volta de uma réplica a ~1.600 km, que pesa mais nos repositórios movimentados.
- **Khan:** refatorações "mantidas no mínimo" (não "adiadas"); aprovação de funcionalidades novas em Python atribuída a Marta Kosarchyn; as "quatro linhas" do burndown retiradas (os slides só dizem que o modelo mudou cedo e houve repriorização); ~1 milhão de linhas atribuído aos números de 2023; lista do preço humano mantida só na causa 3, as outras menções viraram referência curta.
- **37signals:** só a primeira perna se pagou (2023); a segunda é projeção do próprio Hansson. Custo de dois mundos lá era o S3 (~US$ 375 mil/trimestre), agora citado no texto, e saiu da célula "Grande" da tabela, que passou a trazer a conversão das 160 pessoas-trimestre da Khan. Acrescentada a janela de 90 dias sem taxa de saída.
- **Diagrama:** legenda e T4 coerentes com a abertura (6 trimestres; T4 = telas sem cliente; virada só no T5/T6).
- **Nome:** "teste da parada segura" → "teste do cancelamento amanhã", para não colidir com "critérios de parada".
- **Flyvbjerg:** 2022 mede custo; prazo só no estudo de 2011; a extensão para prazo está marcada como inferência.
- **Robert Half:** data passou a ser a do Canaltech (28/12/2025). "Passa de 4 trimestres" marcado como limiar meu.
- **Figma:** "motor móvel que exibe protótipos"; WebAssembly explicado; mantidos só pontos do post (fases, TS gerado no repositório na fase 1, testes antes do rollout, portão desligável, Smart Animate, até 25%).
- **Sonos:** "CEO" e link para o comunicado da Sonos sobre a saída de Spence (13/01/2025, não lido; dado confirmado pela revisão).

## 7. Correções após a rodada 2 (19/12/2026)

- **Diagrama × texto:** T3 e T4 da coluna por valor suavizados ("primeiras contas migradas", "contas médias migradas"); a legenda diz que os dois planos são hipotéticos e terminam por volta do sexto trimestre, coerente com "a coluna da direita não é mais rápida".
- **Birmingham:** cortado por inteiro (frontmatter, seção de parada, falha 5). A falha 4 ficou com um exemplo hipotético; a falha 5, só com a Sonos. A linha de Birmingham na tabela de fontes continua no dossiê só como registro de pesquisa, fora do artigo.
- **Figma:** as três razões do post (WebAssembly maduro, time maior, automação), e o efeito do WebAssembly (trocar partes do motor em Skew pelas do motor em C++). Explicados "chave liga e desliga" e "desestruturação de arrays".
- **GitHub:** "a capacidade que sobrava" dava tempo para migrar com segurança (não "o crescimento"); "funcionalidades novas em segundo plano / despriorizar", nunca "congelar"; preço do caso remete ao memorando citado antes.
- **Khan:** marco "definido pelo que o usuário precisa" e "um marco central" (não "definido pelo negócio" nem "primeiro"); "dá um sinal de que rever o modelo cedo ajuda"; repetição do preço humano no caso removida.
- **37signals:** S3 usado com um só número e fonte datada (quase US$ 1,5 milhão/ano, post de março de 2025 → ~US$ 375 mil/trimestre); "7 milhões (a estimativa original)" sem ano; janela de 90 dias com nota sobre os 60 do post de 2025; os US$ 5 mil/dia saíram do painel (ficam em Marcos).
- **Regra final × 4º critério:** horizontes explicitados (retorno em 4 a 6 trimestres para acelerar; dois trimestres como sinal de alerta), ambos marcados como limiar meu.
- **Sonos:** "software das caixas e da nuvem (que o aplicativo novo usa)".
