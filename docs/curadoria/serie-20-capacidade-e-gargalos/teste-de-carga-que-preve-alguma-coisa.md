# Dossiê: Teste de carga que prevê alguma coisa (Série 20, artigo 4, S+)

Pesquisa em 19/12/2026. Artigo: `src/content/blog/teste-de-carga-que-preve-alguma-coisa.mdx`.

**Pergunta central:** por que o teste dá "tudo verde a 2.000 RPS" na sexta e o sistema cai a 900 RPS na segunda, e como desenhar um teste cujo resultado seja uma previsão (capacidade útil por instância, recurso que satura primeiro, margem para o pico).

**Tese:** um teste de carga só prevê o pico se reproduzir três coisas da produção (como as requisições chegam, quanto cada uma custa de verdade e o que está atrás da aplicação) e se o resultado for lido como saturação em degraus, não como latência num ponto. O número que um gerador fechado reporta é consequência da latência (Lei de Little no próprio gerador), não a carga que você pediu.

**Fronteiras:** `latencia-e-vazao` (Série 12) já explica omissão coordenada com os números do README do `wrk2` (6,04 ms vs 1,27 s) e o texto de Brooker de 2023; aqui não se repete, só se linka e se avança (gerador como sistema de Little, modelo parcialmente aberto, retentativas, `dropped_iterations`). `escrita-dupla-trafego-espelhado-e-batimento` (Série 21) cobre tráfego espelhado e o risco de escrita duplicada; aqui só o ângulo de capacidade. `redis-postmortems-que-ensinam` define game day; aqui só link.

## Fontes

| Fonte | O que usamos | Selo |
|---|---|---|
| [How we prepare Shopify for BFCM (2025)](https://shopify.engineering/bfcm-readiness-2025), Kyle Petroski e Matthew Frail, Shopify Engineering, 20/11/2025 | Pico de 2024 (284 M req/min na borda, 80 M nos servidores de aplicação); cinco testes de escala de abril a outubro; teste 4 com 146 M req/min e mais de 80 mil checkouts/min; último a 200 M req/min (premissa p99 de tráfego); Genghis com fluxos roteirizados, rampa gradual, três regiões do GCP, rajadas de venda relâmpago sobre a base; Toxiproxy; aborto por painéis; testes 1 e 2 acharam erros em operações centrais e fila de checkout; teste 4 disparou failover não planejado; checkout autenticado incluído no meio do programa expôs caminhos de limite de taxa que a navegação anônima não tocava; game days com cache-busting; simulações bimestrais a 150% do pico do ano anterior. | **Lido** (via extração da página) |
| [Validating production failovers](https://www.uber.com/blog/validating-production-failovers/), Johan Mena, Tony He, Jingyu Cai et al., Uber Engineering, 03/12/2026 | Muttloader: concentra tráfego real em menos instâncias pela malha (Muttley), controlador PID, alvo geralmente em % de CPU; critérios de aborto (latência da fila de requisições como sinal precoce, CPU/memória, latência contra linha de base, limiares mais apertados que os alertas); carga sintética descartada; incidente de out/2020 (failover sobrecarregou a região restante); ~2.000 testes/mês em ~500 serviços; fim de 2025: 39 serviços críticos que não aguentariam o failover de fim de ano; resultados alimentam o autoscaler, 125 mil+ núcleos devolvidos desde 2025; o próprio Muttloader causou incidente; sistemas com estado fora. | **Lido** (via extração da página) |
| [Open Versus Closed: A Cautionary Tale](https://www.usenix.org/legacy/event/nsdi06/tech/full_papers/schroeder/schroeder.pdf), Schroeder, Wierman e Harchol-Balter, NSDI 2006 | Marco. Princípio (i): para a mesma carga, tempo médio de resposta bem menor no fechado (diferença de uma ordem de grandeza ou mais); (ii) fechado converge para aberto devagar com o MPL (diferença ainda significativa com MPL 1000); variabilidade pesa muito no aberto e pouco no fechado; modelo parcialmente aberto; princípio (vii): sessão com até ~5 requisições se comporta como aberto, com 10 ou mais como fechado; maioria dos geradores da época era fechada. | **Lido** (PDF extraído com `pdftotext`) |
| [Open and Closed, Omission and Collapse](https://brooker.co.za/blog/2023/05/10/open-closed/), Marc Brooker, 10/05/2023 | Retentativa após 15 ms no sistema bimodal a 80% de utilização faz a fila crescer sem limite; retentativas e timeouts tornam o sistema "mais aberto" do que parece; subestimação do p99 de pelo menos 25× no fechado. | **Lido** |
| [Open and closed models](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/) e [Dropped iterations](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/dropped-iterations/), documentação do k6 (viva) | Fechado: iteração nova só quando a anterior termina, alvo lento reduz a taxa; cita omissão coordenada; abertos: `constant-arrival-rate` e `ramping-arrival-rate`; `dropped_iterations` conta iterações não enviadas por falta de VU livre; no começo do teste é configuração, mais tarde costuma ser o alvo ficando lento; sugere limiar sobre a métrica. | **Lido** |
| [Injection](https://docs.gatling.io/concepts/injection/), documentação do Gatling (viva) | Aberto por taxa de chegada (`constantUsersPerSec`, `rampUsersPerSec`, degraus), fechado por concorrência (`constantConcurrentUsers`); não se misturam no mesmo cenário. | **Lido** |
| [Using load shedding to avoid overload](https://builder.aws.com/content/3Eun1EEyX6p2e3VYNyRLSJzLuMV/using-load-shedding-to-avoid-overload), David Yanacek, Amazon Builders' Library (2019) | Testar até quebrar e muito além; goodput deve virar platô; manter carga e remover servidores para medir a vazão por instância (não substitui o teste de ponta a ponta); medir disponibilidade e latência vistas pelo cliente. | **Lido** |
| [Designing Realistic Test Scenarios](https://docs.aws.amazon.com/solutions/latest/performance-testing/designing-realistic-test-scenarios.html), AWS Solutions (Distributed Load Testing), documentação viva | "Se todo usuário virtual busca o mesmo ID, você está testando o cache"; rodar com e sem dados parametrizados e comparar o p99; excluir aquecimento; stubs para terceiros; meta de concorrência em usuários virtuais (1,5× a 2× o pico de sessões). Uso crítico: a meta em VUs é modelo fechado. | **Lido** |
| [Load testing with fidelity](https://www.honeycomb.io/blog/load-testing-with-fidelity), Liz Fong-Jones, Honeycomb (atualizado em abr/2022) | Marcar tráfego de teste (cabeçalho e atributo no span raiz), amostrar forte, tirar dos SLIs/SLOs; folga fora do pico não garante o pico. | **Lido** (fora da janela 2023-2026; entra só como prática de higiene) |
| Preços Fargate (ARM) e RDS `db.r7g.large` | Do `00-referencias.md` da série (dez/2026). | **Lido** (série 20) |

## Protocolo das 6 perguntas

**Shopify (BFCM 2025)**
1. Limite com número: pico de 2024 em 284 M req/min na borda; testes 1 e 2 deram erros em operações centrais e fila de checkout acumulando; teste 4 (146 M req/min) disparou failover não planejado.
2. Alternativas descartadas: o post contrasta teste de escala da plataforma inteira com testes de carga por componente; não descreve alternativas descartadas explicitamente (minha leitura: teste por componente não acha failover, roteamento e limites de taxa entre sistemas).
3. Preço: sete meses de programa, testes noturnos coordenados, risco real (o failover não planejado), um ensaio em horário comercial.
4. Como provaram: rampa gradual, três regiões, aborto por painéis, ensaio geral (teste 5), premissa p99 de tráfego no último.
5. Anos depois: o programa mudou no meio (checkout autenticado) e virou rotina anual com simulações bimestrais a 150%. Não achei post de revisão posterior.
6. Tradução: ensaiar o pico real com o fluxo autenticado e os limites de terceiros, em degraus e com aborto, mesmo que seja só um teste por trimestre.

**Uber (Muttloader, 2026)**
1. Limite: incidente de out/2020 em que o failover sobrecarregou a região restante; fim de 2025, 39 serviços críticos sem capacidade para o failover previsto.
2. Descartado: carga sintética (não representa o tráfego real).
3. Preço: o próprio Muttloader causou incidente; cobertura menor (só serviços elegíveis, sem estado).
4. Como provam: PID em passos com imersão, aborto mais apertado que os alertas, latência da fila de requisições como sinal precoce.
5. Anos depois: ~5 anos, ~2.000 testes/mês, resultados alimentando o autoscaler com folgas menores (125 mil+ núcleos devolvidos).
6. Tradução: drenar uma instância de três no horário de pico (ou tirar instâncias do balanceador) e olhar a saturação das restantes é a versão manual e barata.

## Análise crítica

1. **O erro mais comum não é a ferramenta, é o modelo.** Toda ferramenta moderna oferece o modo aberto; o padrão de muitos roteiros (e até de guias oficiais, como o da AWS ao converter sessões em usuários virtuais) ainda é concorrência fixa. A Lei de Little aplicada ao próprio gerador (λ = N ÷ (W + Z)) é o jeito mais curto de mostrar por que o RPS do relatório é consequência. Análise própria.
2. **Schroeder (2006) é marco, não manual.** Os números são de servidores e cargas de 2006; o que sobrevive são os princípios (diferença de ordem de grandeza, convergência lenta, modelo parcialmente aberto com a regra de 5 a 10 requisições por sessão). O artigo usa assim, rotulado.
3. **Os casos são de escala que quase ninguém tem.** Shopify e Uber testam em produção porque nenhum ambiente reproduz o deles. Para time enxuto, a tradução é: ambiente efêmero com banco restaurado de snapshot, dados com a distribuição real, stub com latência real, degraus abertos, e um ensaio de "perder uma instância no pico" em produção. A infraestrutura do teste custa poucos dólares; o custo real é gente e risco.
4. **Regra do degrau estável (análise própria):** num degrau abaixo da capacidade, o contador em voo oscila em torno de λ × W; acima, ele sobe ao longo do degrau. Isso decide o joelho melhor que o p99 instantâneo.

## O que ficou fora

- Teste de carga de LLM/streaming (tokens/s, tempo até o primeiro token): tema da Série 16.
- Comparativo de ferramentas (k6, Gatling, Locust, JMeter, Vegeta): o artigo cita só o que muda a decisão (aberto vs fechado, métrica de iterações perdidas).
- Autoscaling durante o teste: artigo 5 da série.
- Números de experimentos do AWS FIS no Prime Day (2025: 6.800+; 2026: 44.000+ segundo resumo): **Abstract**, marketing de fornecedor, não usados.

## Correções após a revisão crítica (19/12/2026)

Revisão: nota 9 (Fidelidade 1). Aplicado:

1. **Entrevista:** removida a resposta atribuída a candidatos ("fazemos teste de carga"), que não está entre as observações relatadas pelo autor. Agora a frase parte da observação real (candidatos que não se perguntam como saber se o sistema está saudável) e propõe a pergunta "como você sabe que isso aguenta o pico?" como termômetro.
2. **Tabela do joelho:** a coluna "Mediana" virou "Latência média de todas" (incluindo timeouts), e entrou a coluna "Timeouts de 2 s". As contas de Little fecham: 400 × 0,025 = 10; 800 × 0,033 ≈ 26 (798 a uns 28 ms mais 2/s a 2 s); 900 × 0,065 ≈ 59, dentro de 52 → 64, com os timeouts saindo do contador; 1.000 vai até o teto de 1.000 × 2 s. Entrou também a tolerância na regra do joelho: descartar o começo do degrau e comparar as duas metades.
3. **Antifraude:** o desenho foi declarado (4 instâncias, um terço das requisições chama o antifraude, pool de 12 por instância). Com isso: no pico planejado de 1.200, 100 chamadas/s por instância; com o dublê, 0,5 em voo (4%); com o real, 15 (> 12). A 900, 11,25 de 12 (94%). Teto do pool: 48 ÷ 0,15 = 320 chamadas/s, ou cerca de 960 req/s na API, o que fecha com o joelho e com a linha de 1.000 (950 concluídas). O exemplo da rampa passou a 950 contra 1.000.
4. **Brooker 2023:** o exemplo de 15 ms deixou de ser recontado; o texto só aponta para `latencia-e-vazao` e usa a ideia de que a retentativa é uma chegada nova.
5. **Uber:** os motivos para descartar a carga sintética em homologação foram conferidos na fonte (custo de montar as dependências, sincronia entre homologação e produção impossível com milhares de serviços, ferramentas difíceis, baixa fidelidade com tráfego e cache variáveis, efeito colateral das escritas). Entrou também a inversão da conta para um time enxuto. A falha 5 agora descreve coordenação contra testes simultâneos na mesma cadeia de dependências e a expiração obrigatória de cada movimento de tráfego, com alerta; "pequenos" saiu.
6. **Custos:** link do preço do RDS para PostgreSQL. O `db.r7g.large` aparece como banco de produção de porte médio, e há uma conta para um banco quatro vezes maior (perto de US$ 12 por tarde, porque o preço é linear dentro da família, com `xlarge` = 2 × `large` no CSV de dez/2026). O sinal de "três vezes o tráfego normal" está marcado como regra de bolso.
7. **Datas:** Yanacek aparece como texto de 2019 na primeira citação e no "Para aprofundar"; Honeycomb, como 2022 no corpo.
8. **Termos:** a Lei de Little é enunciada com L, λ e W; "usuários virtuais" foi definido; o SVG diz "200 usuários" em vez de "VUs"; "RPS" virou "requisições por segundo". A frase "Little pede 800" virou "pediria 800; não há regime estável".
9. **Atribuições:** sobre Yanacek, a separação entre sucesso e erro agora é recomendação minha. Sobre o Toxiproxy, o texto diz que a Shopify o mantém e cita injeção de latência e falhas de rede nos ensaios, sem afirmar que ele foi a ferramenta usada. Entrou a nota de que os testes da Shopify usaram a previsão p90 e o último a p99.
10. **Vocabulário interno e narração:** saíram "lido pelo protocolo", "que encontrei" e "não achei". Os rótulos dos casos foram reescritos em linguagem comum.

Não recusei nenhum item. Também não verifiquei: o preço do `db.r7g.large` direto na página da AWS (a tabela não renderiza; vem do CSV usado no `00-referencias.md` da série).
