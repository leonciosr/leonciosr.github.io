# Dossiê: Concorrência sem teto e backpressure na aplicação (série 20)

Complementa a seção 1 de `00-referencias.md`. Pesquisa e verificação em **14 de dezembro de 2026**.

## 1. Escopo e pergunta central

O que acontece dentro da aplicação e no banco de dados quando o código dispara trabalho concorrente sem teto (`Promise.all` aberto, `go func()` solto, stream ignorando `drain`), por que trocar isso por um semáforo com fila interna infinita na memória só troca a queda rápida pela morte lenta sob sobrecarga, e onde colocar o limite de concorrência, a contrapressão (*backpressure*) e o descarte rápido (*load shedding*)?

## 2. Tese em uma frase (visão staff)

Limitar concorrência sem limitar a fila de espera só muda onde o sistema morre: num lote finito você freia quem produz (*backpressure*); num servidor aberto à internet você limita quantos trabalham ao mesmo tempo, mantém uma fila rasa com prazo de validade e rejeita o excesso na porta (*load shedding*), porque processar consulta cujo cliente já desistiu por timeout derruba a vazão útil (*goodput*) a zero.

## 3. O que muda por nível

- **Sênior (S):** reconhece que `Promise.all` num array de tamanho variável ou `go func()` dentro de um laço pode esgotar o pool do banco ou a memória, e aplica `p-limit` ou `errgroup.SetLimit`.
- **Sênior+ (S+):** distingue **trabalho em lote finito** (onde bloquear o produtor com `errgroup.Go` ou `stream.pipeline` basta) de **servidor HTTP aberto** (onde `p-limit` ou `semaphore.Acquire(context.Background(), 1)` acumula fila ilimitada na memória e faz todas as requisições vencerem o timeout antes de chegar ao banco). Propaga cancelamento/prazo (`AbortSignal` / `context.WithTimeout`).
- **Staff:** desenha o orçamento de capacidade ponta a ponta entre frota e banco (`réplicas × concorrência por pod ≤ conexões úteis do banco`), separa rejeição comercial por cliente (*rate limiting*, `429`) de autodefesa global do serviço (*load shedding*, `503` por prioridade de rota), cuida da interação perigosa entre *load shedding* e autoscaling por CPU e sabe quando 25 linhas estáticas bastam contra quando um limitador adaptativo de plataforma (estilo Netflix/Uber) se paga.

## 4. As 6 perguntas dos Engineering Blogs nos casos reais usados

1. **Stripe (*Scaling your API with rate limiters*, Paul Tarjan, 2017 — Lido):**
   - *Limite que quebrou:* clientes com *retry* agressivo batendo em endpoints caros de CPU geravam contenção; picos ou incidentes parciais ameaçavam derrubar a API críticas de criação de cobrança junto com consultas secundárias.
   - *Alternativas e desenho:* separaram 4 camadas — limite de taxa por cliente (milhões/mês), **limitador de requisições concorrentes por usuário** (ex.: teto de 20 chamadas simultâneas em rotas caras, ~12.000 rejeições/mês), *load shedder* global da frota no Redis (reservando ex. 20% da capacidade para rotas vitais como criar cobrança) e *load shedder* por utilização local do worker (~100 rejeições/mês, 4 níveis de prioridade).
   - *Preço aceito:* recusar tráfego menos prioritário com `503`/`429` rápido durante saturação em troca de preservar o caminho do dinheiro.
   - *Como validaram antes de virar a chave:* **lançamento escuro (*dark launch*)** rodando a regra apenas em modo de registro para calibrar falsos positivos antes de bloquear de verdade, além de política *fail-open* e *kill switch* (chave de desligamento imediato).
   - *Tradução "Do tamanho do seu problema":* o próprio autor avisa para não construir as 4 camadas cedo; um semáforo local com fila curta no processo já entrega a maior parte do ganho para um time enxuto.
2. **Amazon Builders' Library (*Using load shedding to avoid overload*, David Yanacek, 2019 — Lido):**
   - *Limite que quebrou:* quando a carga passa da capacidade e a latência mediana encosta no timeout do cliente, metade do que o servidor termina já foi abandonado pelo chamador (*wasted work*), e as retentativas empurram o *goodput* para perto de zero.
   - *Como validaram:* testes de sobrecarga muito além do ponto de quebra (ou mantendo tráfego fixo e removendo nós da frota) até ver a curva de *goodput* virar um platô horizontal em vez de despencar.
   - *O que mudou depois na própria AWS:* o Classic Load Balancer enfileirava surtos (*surge queue*) e descartava quando enchia; no Application Load Balancer (ALB), a AWS mudou o comportamento para **rejeitar conexões excedentes de imediato**, evitando fila velha na borda.
3. **Uber (*Cinnamon*, 22/11/2023 — Lido em 19/12/2026):**
   - *O que mudou na 2ª geração:* tinham um shedder de 1ª geração (QALM, baseado em CoDel) que exigia ajuste manual em milhares de microsserviços e oscilava sob sobrecarga extrema. Trocaram por auto-ajuste inspirado em TCP Vegas + controlador PID (~1 µs por chamada). No teste reportado pela Uber, um serviço de ~1.300 RPS (2 backends de ~650) morre acima de 3.000 RPS sem proteção ("no requests go through"); com Cinnamon, os gráficos mostram *goodput* perto da capacidade a 2.000 RPS (1.302) e 4.000 RPS. **Correção 19/12:** o número "6.500 RPS" das versões anteriores deste dossiê não aparece no relato e foi removido do artigo.

## 5. Ilustração e interação

1. **`<StepDiagram>` (Nível 2, zero dependência de JS para leitura):** contraste visual em 4 passos entre a cascata sem teto (frota disparando dezenas de consultas → contenção no banco → cliente desiste no timeout → banco segue gastando CPU em consulta zumbi) e a admissão controlada na porta (semáforo + fila curta com prazo + `503` rápido).
2. **`<ConcurrencyPoolSim />` (Nível 3, `src/components/sim/ConcurrencyPoolSim.astro`):** simulador em passos discretos onde o leitor alterna ao vivo entre (1) sem teto, (2) semáforo + fila infinita e (3) semáforo + fila curta + *load shedding*, ajustando taxa de chegada, capacidade do banco e prazo de timeout para ver o colapso do *goodput* e o contador de trabalho desperdiçado.

## 6. Revisão de 19/12/2026 (fontes relidas)

- **Node.js Backpressuring (Lido):** 87,81 MB vs 1,52 GB (RSS máximo; ~17x é conta nossa). Coletor de lixo: varreduras de 4 a 8 ms (com) vs 21 a 35 ms (sem), mas 75 ciclos/min contra 36: cada varredura fica 4 a 5x mais longa, o total não quadruplica. O "sem backpressure" é um binário modificado para `.write()` sempre devolver `true`.
- **p-limit README (Lido):** documenta `pendingCount`, `clearQueue()` e o aviso de deadlock; não fala em teto de fila. O artigo afirma só que a biblioteca limita execução, não espera.
- **Stripe (Lido):** descartador da frota (reserva de exemplo de 20% para críticos; não críticos acima de 80% recebem 503) e descartador por utilização de worker (4 categorias: críticos, POST, GET, modo de teste; corta o teste primeiro, de forma gradual) são camadas distintas.
- **Simulador (rodado):** padrão (chegada 6, 4 vagas de 2 passos, prazo 5, fila 6), 40 passos: sem teto 4 no prazo, 219 em voo, orçamento 1; fila sem limite 12 no prazo (estaciona no passo 5), fila 156; fila curta 6: 46 no prazo, 34 desperdiçados; fila 4 ou 2: 80 no prazo, 0 desperdiçado. Lição adotada no texto: a fila tem de caber no prazo (espera ≈ fila ÷ vazão, Lei de Little). Padrão do simulador mantido em 6 de propósito.
- **Preços (dez/2026):** Fargate ARM confirmado na página oficial pelo revisor; `db.t4g.medium` Multi-AZ US$ 0,129/h confirmado em agregador (Sparecores), página da AWS é dinâmica; `r7g.large`/`xlarge` e RDS Proxy (US$ 0,015 por vCPU-hora, mínimo de 2 vCPUs) não conferidos na página oficial: tratados como ordem de grandeza.
