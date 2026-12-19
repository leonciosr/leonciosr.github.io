# Dossiê: Strangler Fig na trincheira e os últimos 10% que não morrem

Série 21 — **Modernização de Legado e Migrações sem Parar o Avião** (Artigo 2 de 6). Nível: **Staff**. Pesquisa realizada em 14–15 de dezembro de 2026. Base: seção 2 de [00-referencias.md](./00-referencias.md) somada a busca complementar de casos recentes.

---

## 1. Escopo

**Pergunta que o artigo responde:** como interceptar chamadas e eventos na borda para substituir um sistema legado fatia por fatia sem transformar a própria camada de roteamento num "gateway legado", como escolher a primeira fatia que realmente destrava risco e como impedir que a migração estacione nos 80–90% deixando dois sistemas vivos por anos?

**O que fica de fora (fronteiras):**
- Arqueologia prévia, costuras (*seams*) e testes de caracterização antes de mexer no legado → já coberto no **Artigo 1** ([Antes de mexer no legado: arqueologia e testes de caracterização](/blog/arqueologia-e-testes-de-caracterizacao/)).
- Mecânica detalhada de escrita dupla, tráfego espelhado (*shadow reads*) e batimento contínuo para provar equivalência de dados → **Artigo 3** (*Escrita dupla, tráfego espelhado e batimento*).
- Separação física de tabelas compartilhadas entre vários serviços → **Artigo 4** (*Cortar o banco compartilhado*).
- Estratégia executiva de fatiamento trimestral e defesa de orçamento para programas multi-ano → **Artigo 6** (*Como fatiar uma migração de anos*).
- Decisão inicial entre monolito modular e API Gateway em sistema novo → já coberta na Série 15 em [Monolito primeiro, e como ele cresce](/blog/monolito-primeiro/) e [API Gateway: quando vale a pena](/blog/api-gateway-quando-vale-a-pena/).

---

## 2. Tese em uma frase (visão Staff)

Um *Strangler Fig* só merece o nome quando termina na morte da árvore hospedeira: se você começa pelas bordas fáceis, coloca regra de negócio dentro da camada de interceptação e não inicia a migração com catraca no legado e plano de descomissionamento datado, não está estrangulando um sistema antigo — está construindo um segundo sistema acoplado ao primeiro para pagar os dois durante anos.

---

## 3. O que muda por nível (S, S+, Staff)

| Nível | Como costuma conduzir um Strangler Fig | O salto esperado |
|---|---|---|
| **Sênior (S)** | Coloca um proxy ou API Gateway na frente do monolito, extrai primeiro um cadastro simples sem acoplamento e vai migrando rotas fáceis para mostrar avanço rápido. | Entender que extrair borda fácil deixando o núcleo acoplado no banco legado não reduz risco: só cria um monolito distribuído e esconde a dificuldade real para o fim. |
| **Sênior maduro (S+)** | Escolhe entre abstração interna (*Branch By Abstraction*) e interceptação de rede na borda; mantém o roteador burro (só encaminha tráfego e observa); segmenta a virada por fatia de negócio ou cliente e prevê reversão sem novo deploy. | Tratar a camada de interceptação e os adaptadores como **arquitetura de transição descartável**, com data e critério para serem apagados, nunca como peça permanente. |
| **Staff** | Desenha a ordem das fatias pelo risco e acoplamento (atacando o agregador crítico ou fluxo de maior atrito cedo), instala catracas (*ratchets*) no dia 1 para impedir novo código no legado, negocia o corte da paridade cega com Produto/Comercial e assume a cauda final (*finish it yourself*) até o desligamento físico dos 100%. | Medir sucesso pelo **descomissionamento concluído**, não pela porcentagem de código novo em produção — evitando o limbo eterno dos 90%. |

---

## 4. Extração dos Engineering Blogs — As 6 Perguntas Obrigatórias

Aplicação do protocolo da seção 5.1 do [plano-editorial-onda-2-2027.md](../../plano-editorial-onda-2-2027.md) às fontes lidas na série e ao caso complementar verificado via resumo oficial:

### Caso A: Thoughtworks — *Patterns of Legacy Displacement* (Cartwright, Horn e Lewis, 2021–2024)
Fonte: [Patterns of Legacy Displacement](https://martinfowler.com/articles/patterns-legacy-displacement/), atualizado em 05/03/2024 (**Lido**).
1. **Qual limite quebrou, com número?** Programas anteriores de substituição em lote único (*Big Bang*) com meta de paridade completa duravam **3 a 5 anos** em paralelo à operação normal (BAU) e eram derrotados antes do fim porque os requisitos de negócio mudavam mais rápido que a reescrita ("Legacy Replacement Treadmill"). Num dos casos relatados, um middleware J2EE/SwiftMQ fora de suporte movia **dezenas de milhões de libras por dia** e bloqueava vendas de produtos únicos.
2. **Quais alternativas foram descartadas e por quê?**
   - Reescrever tudo em paralelo prometendo paridade 100% antes do corte (descartado pela corrida perdida contra a evolução do produto e pelo risco de corte único).
   - Deixar o **Agregador Crítico** (*Critical Aggregator*, componente altamente invasivo que lê direto vários bancos de origem) por último: ao congelar todas as fontes a montante, ele trava a modernização inteira.
3. **Qual preço novo aceitaram pagar?** Construir e operar uma **arquitetura de transição** explícita — roteadores de eventos (*Event Interception*), adaptadores mimetizadores (*Legacy Mimics*) para alimentar vitrines SOAP e tabelas antigas de *data warehouse* — sabendo que tudo isso seria descartado ao final.
4. **Como provaram antes de virar 100%?** Primeiro inseriram a interceptação sem mudar o conteúdo (consumir e republicar inalterado); depois segmentaram a virada por identificador único e por categoria de produto (*Segment by Product*), subindo o percentual de tráfego aos poucos.
5. **O que mudou na estratégia de fatiamento?** Em vez de empurrar o componente mais acoplado para os últimos 10%, aplicaram **Desviar o Fluxo (*Divert the Flow*)**: substituíram o agregador crítico primeiro por uma versão desacoplada, destravando todas as mudanças a montante.
6. **Tradução "Do tamanho do seu problema":** num monolito de médio porte, não comece extraindo a tela administrativa de usuários só porque é fácil; mapeie qual rotina central trava dez outras (precificação, fechamento fiscal, consolidação de pedidos) e planeje como desviar o fluxo dela nas primeiras fases.

### Caso B: Shopify — Reescrita do Storefront Renderer de Ruby para Rust em 90 dias via Envoy
Fonte: [Making the internet faster: Shopify's 90-day Storefront Renderer rewrite in Rust](https://shopify.engineering/making-the-internet-faster-shopifys-90-day-storefront-renderer-rewrite-in-rust) (**Abstract** — verificado por resumo de busca em 15/12/2026; atribuir explicitamente como relato da equipe da Shopify, sem inventar números além dos citados no resumo).
1. **Qual limite quebrou?** Necessidade de substituir o motor de renderização de vitrines (*Storefront Renderer*) de Ruby para Rust dentro de uma janela rígida de **90 dias** antes da Black Friday, sem interromper lojas ativas nem correr risco de corte irreversível.
2. **Quais alternativas foram descartadas?** Corte único de todo o tráfego ou troca acoplada a deploy de código da aplicação.
3. **Qual preço novo aceitaram pagar?** Operar os dois renderizadores (Ruby legado e Rust novo) simultaneamente em produção atrás da camada de roteamento Envoy, mantendo compatibilidade de estado compartilhado (sessão e carrinho) para que o comprador pudesse ser atendido por qualquer um dos dois sem quebra.
4. **Como provaram antes de virar 100%?** Aplicaram *Strangler Fig* na camada de roteamento Envoy, deslocando tráfego **caminho por caminho e loja por loja** com regras de roteamento publicadas de forma independente de deploy de código. Realizaram inclusive troca ao vivo de Rust de volta para Ruby e novamente para Rust durante teste de escala da empresa inteira.
5. **Lição arquitetural para o artigo:** o Envoy cumpriu exclusivamente o papel de **roteador fino e reversível** (sem regra de negócio embutida no proxy), e o compartilhamento limpo de estado na transição permitiu reversão imediata por regra de roteamento.
6. **Tradução "Do tamanho do seu problema":** mesmo sem Envoy dedicado, separar a chave de roteamento (por rota, conta ou cliente piloto) do deploy do binário garante que você volte para o caminho legado em segundos sem esperar nova compilação ou pipeline.

### Caso C: Slack — Migração da borda de WebSockets (HAProxy → Envoy) (2021)
Fonte: [Migrating Millions of Concurrent Websockets to Envoy](https://slack.engineering/migrating-millions-of-concurrent-websockets-to-envoy/), Ariane van der Steldt e Radha Kumari (**Lido**).
1. **Qual limite quebrou?** Milhões de conexões WebSocket concorrentes em que recargas do HAProxy deixavam processos antigos drenando conexões por horas.
2. **Qual preço novo aceitaram pagar?** **Dobrar a frota de máquinas na AWS por 6 meses** para rodar HAProxy e Envoy lado a lado com DNS ponderado por região (10% → 25% → 50% → 75% → 100%).
3. **Por que é crucial para o Artigo 2?** Mostra de forma concreta o **custo financeiro da coexistência**: dois caminhos vivos dobram conta de infraestrutura e carga operacional — custo aceitável por uma janela fechada (6 meses) para garantir retorno instantâneo, mas destrutivo se a migração estacionar nos 90% por anos.

### Caso D: Will Larson — *Migrations: the sole scalable fix to tech debt* (2018)
Fonte: [Migrations: the sole scalable fix to tech debt](https://lethain.com/migrations/), Will Larson (**Lido**).
1. **Qual tese central?** Migrações são o único remédio escalável para dívida técnica sistêmica, porque ferramentas internas sobrevivem a cerca de uma ordem de grandeza de crescimento. O método divide-se em três fases: *Derisk*, *Enable* e *Finish*.
2. **O que garante que os últimos 10% morram (*Finish*)?**
   - **Estancar o sangramento (*stop the bleeding*) via catracas (*ratchets*):** travas automatizadas (linters, verificações na integração contínua) que proíbem novo código no padrão antigo. Assim, o tempo passa a jogar a favor da migração.
   - **Visibilidade executiva:** acompanhamento simples e público do que falta desligar para manter patrocínio após a novidade passar.
   - **"Finish it yourself":** nos últimos 5–10% (casos raros, sem dono ou com integrações estranhas), esperar que times de produto priorizem a limpeza fracassa. O time líder da migração entra diretamente nesses cantos e fecha o trabalho.
   - **Celebrar nos 100% (descomissionamento), nunca no lançamento de 80%:** se o time recebe reconhecimento e muda de projeto aos 80%, os últimos 20% viram dívida eterna.

### Marco histórico: Martin Fowler — *Strangler Fig* (2004, rev. 2024) e *Branch By Abstraction* (2014)
Fontes: [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html) (**Lido**, atualizado 22/08/2024) e [Branch By Abstraction](https://martinfowler.com/bliki/BranchByAbstraction.html) (**Lido**, 2014).
- Fowler cunhou a metáfora botânica em 2004 (observando figueiras-estranguladoras na Austrália que crescem em torno da árvore hospedeira até ela morrer e apodrecer por dentro) e a formalizou em quatro atividades: criar o novo valor em volta das bordas, manter a coexistência com **arquitetura de transição** descartável, redirecionar consumidores gradualmente e **desligar o sistema antigo**.
- Alertou também para a **Lei de Conway**: sem reorganizar propriedade e incentivos, o sistema novo reproduz a mesma estrutura acoplada do legado.
- *Branch By Abstraction* (creditado a Paul Hammant e Stacy Curl) lembra que nem todo *Strangler Fig* exige rede e proxy HTTP: quando o código mora no mesmo processo, uma interface interna com alternância controlada substitui módulos inteiros sem pagar latência de rede nem construir um gateway antes da hora.

---

## 5. Trade-offs e Modos de Falha em Produção

1. **Começar pela fatia fácil ("vitória rápida" enganosa) vs atacar o acoplamento real:**
   - Extrair cadastro ou rotas de leitura simples cria um gráfico bonito de "12 de 20 endpoints migrados" no trimestre 1, mas deixa o miolo transacional preso no banco legado. Pior: os novos serviços passam a chamar o legado por trás dos panos, somando latência de rede ao mesmo acoplamento.
2. **O "gateway legado" (lógica de negócio na camada de interceptação):**
   - A camada de interceptação nasce para rotear. Quando o time começa a colocar nela tradução complexa de campos, combinação de respostas de três serviços, regras de exceção por cliente antigo ou consultas ao banco para decidir para onde mandar a requisição, o roteador temporário vira o componente mais frágil e temido da empresa — uma nova camada legada no caminho crítico de todas as requisições.
3. **A esteira da paridade completa (*Feature Parity Trap*):**
   - Prometer "100% dos recursos do sistema antigo antes de desligar" ignora que parte relevante do legado atende fluxos mortos, exceções de clientes que já saíram ou relatórios substituíveis. Tentar reimplementar cada desvio obscuro multiplica o prazo pelo dobro e garante que o produto continue evoluindo no legado enquanto você tenta alcançá-lo.
4. **A matemática real dos últimos 10%:**
   - Os primeiros 85–90% das rotas costumam ser homogêneos (custo unitário baixo e previsível). Os últimos 10% reúnem: (a) acoplamentos não documentados (rotina mensal de fechamento, leitura direta no banco, webhooks de parceiro antigo); (b) exceções de Lei de Hyrum; e (c) **vácuo de incentivo** (quem entregou os primeiros 85% já mudou de time ou de meta trimestral). Se cada item da cauda custa de 5× a 10× o esforço de uma rota comum, 10% dos itens consomem ~35% a 50% do esforço total.
5. **Dois caminhos vivos sem catraca:**
   - Sem regra determinística no pipeline bloqueando novas rotas ou dependências no sistema antigo, times de produto continuam adicionando funcionalidades no legado "porque ali já está pronto e é mais rápido para bater a meta da sexta-feira". A linha de chegada recua enquanto você corre.

---

## 6. Análise Crítica das Fontes do Artigo 2

- **Contexto temporal de Fowler (2004 → 2024):** o texto original de 2004 é a origem do nome do padrão e o artigo deve apresentá-lo explicitamente como **marco histórico fundador** (atualizado por Fowler em 2024 com foco em arquitetura de transição e Lei de Conway). Para decisões operacionais em 2026–2027, os textos recentes da Thoughtworks (2024), Shopify (Rust/Envoy), Slack (2021) e Larson (2018) entregam a mecânica concreta que faltava ao conceito original.
- **Selo `Abstract` no caso Shopify:** como o relato do *Storefront Renderer* em Rust/Envoy foi verificado via resumo de busca na sessão sem leitura do HTML integral da página original, qualquer número ali citado (janela de 90 dias antes da Black Friday, roteamento por caminho e por loja no Envoy, failover ao vivo no teste de escala) deve vir **explicitamente atribuído ao relato da equipe da Shopify**, sem extrapolar métricas de latência ou percentual de economia que não constam do resumo verificado.
- **Escala comparada:** Slack dobrando frota global na AWS e Shopify mantendo dois renderizadores globais em Envoy dispõem de times dedicados de plataforma e tráfego. Em times de 5 a 25 pessoas, o mesmo princípio se traduz em escala menor: uma regra de roteamento no proxy reverso já existente (ou *Branch By Abstraction* dentro do monolito modular) e um orçamento explícito de alguns meses de convivência com data de corte marcada, nunca uma frota extra perpétua.

---

## 7. Ilustração que Ensina (`<StepDiagram>`)

Um `<StepDiagram>` em 4 passos (SVG estritamente em preto e branco com classes `.dg-*`, zero cores hex literais):
- **Passo 1 — Interceptação fina + catraca no dia 1:** o tráfego entra por uma borda fina de roteamento sem regra de negócio; uma catraca no pipeline já bloqueia novas funcionalidades e dependências no sistema legado.
- **Passo 2 — Primeira fatia com estado próprio (não só fachada):** a fatia escolhida (desviando fluxo crítico ou segmentando por produto/loja) assume o próprio dado e para de consultar o banco antigo — enquanto o roteador só escolhe o destino.
- **Passo 3 — A zona morta dos 90% (onde o projeto trava):** a maior parte do volume já migrou, mas 10% de exceções raras, rotinas mensais e clientes órfãos mantêm os dois sistemas, dois bancos e duas escalas de plantão vivos indefinidamente.
- **Passo 4 — Descomissionamento real (100%):** corte de paridade negociado com o produto, limpeza direta da cauda final pelo time da migração, remoção da camada de transição e desligamento físico do legado.

---

## 8. Esqueleto do Artigo e Conexões Internas

1. **Abertura (cenário realista + tese):** o erro clássico de comemorar "85% migrados" com três serviços novos no ar e três anos depois continuar pagando o monolito inteiro por causa dos últimos 10% de fechamento fiscal e integrações esquecidas. Conexão direta com o [Artigo 1](/blog/arqueologia-e-testes-de-caracterizacao/). Apresenta a tese: Strangler Fig só funciona se terminar com a morte do hospedeiro — o que depende de escolher a fatia certa, manter o roteador burro e desenhar o descomissionamento no dia 1.
2. **Escolher a primeira fatia certa: borda fina enganosa vs onde a regra mora:**
   - A armadilha de começar pelas rotas mais fáceis (CRUD sem acoplamento) e a ilusão de progresso.
   - O papel do *Agregador Crítico* e dos padrões *Desviar o Fluxo* e *Segmentar por Produto* (Cartwright, Horn e Lewis, 2024).
   - Quando interceptar na rede vs dentro do mesmo processo (*Branch By Abstraction*, evitando pagar fronteira distribuída antes da hora — link para [Monolito primeiro](/blog/monolito-primeiro/)).
3. **Camada de interceptação sem construir um "gateway legado":**
   - O que a camada de transição pode fazer (terminar conexão, rotear por caminho/cabeçalho/conta, desviar com reversão independente de deploy) e o que **nunca** deve fazer (traduzir regras fiscais, enriquecer payload consultando bancos, compor múltiplos chamados).
   - Casos reais: Shopify (Storefront Renderer Ruby → Rust via Envoy, segundo relato da equipe, selo Abstract) e Slack (HAProxy → Envoy com DNS ponderado e custo explícito de 6 meses de dupla frota). Link para [API Gateway: quando vale a pena](/blog/api-gateway-quando-vale-a-pena/).
   - Arquitetura de transição (*Transitional Architecture*) nasce com data de morte.
4. **Manter dois caminhos vivos: a esteira da reescrita e o custo composto da coexistência:**
   - A armadilha da paridade completa (*Legacy Replacement Treadmill*): o produto segue evoluindo no legado enquanto você tenta alcançá-lo.
   - Os três impostos silenciosos de dois caminhos vivos (plantão duplicado, regra duplicada, infraestrutura/licença travadas).
5. **A matemática dos últimos 10% — e o plano de descomissionamento desde o dia 1:**
   - Por que a curva não é linear: 85–90% homogêneos vs 10% com densidade 5–10× maior de acoplamentos ocultos, exceções da Lei de Hyrum e perda de patrocínio.
   - `<StepDiagram>` em 4 passos mostrando o ciclo completo até o desligamento.
   - Os quatro mecanismos práticos para fechar os 100% (baseados em Will Larson e Cartwright/Horn/Lewis): catraca no pipeline desde o dia 1; plano de descomissionamento com critérios objetivos antes da primeira fatia; corte negociado da paridade cega com Produto ([Menos código, menos padrão](/blog/menos-codigo-menos-padrao/)); e o time condutor entrando para fechar a cauda longa (*finish it yourself*), celebrando apenas no desligamento.
6. **`## Como falha em produção`** (4 modos concretos: gateway legado que vira monolito de configuração; serviço novo lendo o banco antigo por trás; migração sem catraca onde o legado cresce mais rápido que a extração; celebração aos 85% seguida de abandono do descomissionamento).
7. **`## Do tamanho do seu problema`** (tabela prática: módulo interno num monolito usando abstração no código; sistema de médio porte com proxy reverso simples; plataforma crítica de alta vazão com roteamento dinâmico na borda e orçamento explícito de coexistência — mais sinal claro de quando só rotear não basta e exige validação em sombra com escrita dupla, gancho direto para os Artigos 3 e 4).
8. **`## Quando usar e quando evitar`**
9. **`## Como decidir (visão staff)`** (5 perguntas objetivas antes de aprovar qualquer Strangler Fig).
10. **`## Para aprofundar`** (fontes recentes/vivas no topo; marco original de Martin Fowler 2004/2024 explicitamente enquadrado como origem histórica do padrão).

---

## Correções após a revisão crítica (19/12/2026)

Fontes reabertas na web em 19/12/2026 (leitura por ferramenta de página, com trechos literais conferidos). Onde esta seção contradiz as anteriores, vale esta.

- **Shopify:** a URL longa citada antes dá 404. Endereço correto: [shopify.engineering/rust](https://shopify.engineering/rust), Logan Martel, 08/12/2026 (Lido). Traz: Strangler Fig no Envoy; regras de roteamento por rota, conjunto de lojas e fração de sessões, publicadas num plano de controle; interruptor de emergência das regras validado antes; mais de 50 milhões de requisições espelhadas (expuseram disjuntores, autoscaling e retentativas); hash da sessão fixa o comprador num renderizador; carrinho e sessão compartilhados; na semana 11, failover deliberado Rust → Ruby → Rust; quase 20 mil PRs; mais de 34 mil specs; mais de 1 bilhão de comparações ao vivo com o Ruby; ~60 bi req/dia antes do fim de semana e 80 bi na Black Friday; menos da metade da CPU e mediana de resposta 48% menor. **Não diz** "reversível em segundos" nem "independente de deploy" (implícito pelas regras no plano de controle), nem se o Ruby foi desligado; diz que foram "all-in" em Rust para não manter vários modos lado a lado.
- **Patterns of Legacy Displacement (20/07/2021, rev. 05/03/2024; Lido):** o catálogo **não** fala em "começar pelas fatias fáceis"; isso é leitura do autor e o artigo agora diz isso. "Legacy Replacement Treadmill" é título de seção, não padrão; os 3 a 5 anos são de uma organização específica. "Segment by Product" não é padrão definido, só aparece no exemplo do middleware (por ID de produto, depois por tipo).
- **Critical Aggregator (19/01/2022; Lido):** é o componente que junta dados de várias partes do negócio para decisões e que, no legado, lê direto as entranhas dos outros sistemas; o congelamento se espalha para as fontes. Fechamento contábil ou motor de elegibilidade (transacionais) não são o exemplo deles.
- **Divert the Flow (20/01/2022; Lido):** o novo agregador pode ser alimentado por Event Interception a partir do legado **ou** direto das fontes (Revert to Source); na prática, uma mistura.
- **Slack (15/03/2021, atualizado em 21/06/2021; Lido):** "o dobro de recursos durante a migração", que levou cerca de 6 meses (não "dobrar a frota por seis meses"); degraus 10/25/50/75/100% só nas primeiras regiões, as últimas em dois dias; reverteram várias vezes; quebraram a métrica de DAU por um tempo. Motivação: recargas do HAProxy mantinham processos antigos por horas drenando WebSockets. Sem número de custo nem atualização posterior.
- **Larson (15/04/2018; Lido, marco):** fases Derisk, Enable, Finish; catraca no linter ("stop the bleeding"); "finish it yourself" na cauda longa; "easy ninety-percent" por ferramenta; celebração reservada à conclusão. **Não** fala em 5 a 10% nem em critério de desligamento ou corte de paridade (proposta do autor no artigo).
- **Branch By Abstraction (07/01/2014; Lido):** o nome é de Paul Hammant, que credita a técnica a Stacy Curl; Fowler descreve.
- **Fowler, Strangler Fig:** a página mostra só 22/08/2024; não cita 2004. O artigo diz "revisão de 2024".
- **Números sem fonte, agora hipótese com conta no artigo:** se cada item da cauda custa k vezes uma rota comum e a cauda tem 10% dos itens, a fração do esforço é 0,1k ÷ (0,9 + 0,1k): 36% (k = 5) a 53% (k = 10). A frase "10% do tráfego economiza 20% a 30% do custo fixo" saiu (sem fonte).
- **Preços (Lido, 19/12/2026, AWS sob demanda us-east-1 via instances.vantage.sh, que espelha a tabela da AWS; a página oficial não renderiza para leitura automática):** EC2 `m7g.large` ≈ US$ 0,0816/h (≈ US$ 60/mês); RDS `db.m7g.large` ≈ US$ 0,168/h (≈ US$ 123/mês). Segunda pilha mínima: 2 × 60 + 123 ≈ US$ 243/mês; 3 a 6 meses ≈ US$ 720 a 1.450.

## Correções após a rodada 2 (19/12/2026)

Conferido de novo na fonte (shopify.engineering/rust, Logan Martel, 8/12/2026; páginas Critical Aggregator e Feature Parity do catálogo):

- **Shopify, motivo da reescrita (pergunta 1 do protocolo):** acrescentado o limite que quebrou: o time "had nearly run out of ways to make the Ruby renderer faster"; quase metade do tempo de CPU no modelo de objetos do Ruby e em disputa por travas; otimização anterior cortou mais de 20% da latência da frota, com ganhos achatando.
- **Shopify, espelhamento:** removido "antes de qualquer loja migrar" (o post não data o espelhamento). Agora: testes de carga e primeiro ensaio de escala nas semanas 7 e 8, antes das primeiras lojas; espelhamento de cópias de requisições **de leitura** ("copies of read-only requests").
- **Shopify, 90 dias e cauda:** os 90 dias iam até a Black Friday, não até o desligamento ("Most of the traffic had moved before Black Friday week began"; escopo "will continue to expand"). Texto agora diz que isso reforça a tese (fica "a maior parte", não "tudo"). Mantida a frase "going all-in on Rust was the safest move: a single system to manage rather than multiple modes side by side", parafraseada.
- **Shopify, agentes e especificações (pergunta 6):** frota de agentes implementando especificações conhecidas e descobrindo novas, abrindo PR ao fazer a especificação passar, coordenados por quadro de mensagens; mais de 34 mil especificações. O post não atribui um número dos ~20 mil PRs aos agentes; o texto diz isso. Lição para time enxuto: ter o gabarito antes de acelerar.
- **Slack:** a métrica de DAU quebrada passou para a lista de sutilezas da pilha antiga, desligada das reversões.
- **Agregador crítico:** a página diz que o caminho "more common" é deixar o agregador no lugar e alimentá-lo com Legacy Mimic. O artigo assume a divergência com argumento (agregadores legados ficam "frozen"; cada imitador é mais transição para desmontar na cauda) e condiciona a aposta a ler da fonte original ou de eventos, nunca do banco legado. A desvantagem "preso às estruturas e ao ritmo do legado", sugerida pela revisão, não está na página e não foi usada.
- **Coerência:** abertura passou a 90% migrado e "últimos 10%"; celebração em "não nos 90%".
- **Feature Parity:** "a pattern that we don't recommend"; "Overwhelmingly ... a tale of frustration"; no exemplo de comércio eletrônico, "the only option was to move everything all at once". Texto corrigido.
- **Larson:** celebrar no caminho e guardar o reconhecimento maior para a conclusão; a comemoração no desligamento virou opinião minha.
- **Custos:** US$ 1.450 → US$ 1.440 (3 a 6 × US$ 240); rótulo "só instâncias, em zona única; armazenamento e transferência somam"; esforço do degrau 1 rotulado como estimativa minha.
- **Jargão:** disjuntores, plano de controle e linter explicados na primeira ocorrência.
- **Arquitetura de transição:** "feito para ser removido depois" deixou de ser atribuído ao catálogo (vira leitura minha).
- **Não aplicado:** reordenar "Quando usar e evitar" para antes de "Como falha" (baixa; a ordem atual lê bem e mexer agora arrisca quebrar as referências internas entre seções). Diagrama não renderizado; `exceções + 2x plantão` estimado em ~145 px numa caixa de 166.
