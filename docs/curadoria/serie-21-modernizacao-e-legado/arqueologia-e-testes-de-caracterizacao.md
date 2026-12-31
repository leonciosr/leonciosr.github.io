# Dossiê: Antes de mexer no legado: arqueologia e testes de caracterização

Série 21 — **Modernização de Legado e Migrações sem Parar o Avião** (Artigo 1 de 6). Nível: **S+**. Pesquisa realizada em 14 de dezembro de 2026. Base: seção 1 de [00-referencias.md](./00-referencias.md).

---

## 1. Escopo

**Pergunta que o artigo responde:** quando você herda um módulo crítico em produção — sem documentação confiável, sem testes que inspirem confiança, cheio de ramificações obscuras e efeitos colaterais perigosos (cobrança, mensageria, relógio, banco) — como descobrir o que ele *realmente* faz hoje e travar esse comportamento numa rede de segurança rápida **antes** de refatorar ou extrair a primeira regra?

**O que fica de fora (fronteiras):**
- Roteamento gradual de tráfego na borda e descomissionamento do sistema velho → Artigo 2 (*Strangler Fig na trincheira*).
- Comparação em tempo real em produção (*shadow reads* / *Scientist* / escrita dupla) → Artigo 3 (*Escrita dupla, tráfego espelhado e batimento*).
- Decomposição física de tabelas compartilhadas entre múltiplos serviços → Artigo 4 (*Cortar o banco compartilhado*).
- O laço diário de TDD/verificação para funcionalidades novas com agentes → já coberto em [Testes como rede de segurança e como sinal para o agente](/blog/testes-como-rede-de-seguranca/) (Série 7).

---

## 2. Tese em uma frase (visão Staff)

Em código legado crítico, **a implementação em produção já virou o contrato** (Lei de Hyrum): você não começa limpando nem pedindo para uma IA "escrever testes unitários" ou "modernizar a função", e sim observando as entradas e leitores reais na borda, abrindo a menor costura (*seam*) possível para neutralizar efeitos colaterais irreversíveis e gravando o comportamento atual — defeitos inclusos — num gabarito determinístico (*golden master*) antes de decidir conscientemente o que preservar e o que corrigir.

---

## 3. O que muda por nível (S, S+, Staff)

| Nível | Como costuma agir diante do legado opaco | O salto esperado |
|---|---|---|
| **Sênior (S)** | Lê o código linha a linha tentando entender tudo de cabeça, começa a refatorar para "deixar testável" antes de ter testes ou escreve testes unitários cheios de mocks internos que espelham a implementação atual. | Aprender a diferença entre teste de especificação ("o que deveria fazer") e teste de caracterização ("o que faz hoje"), usando costuras mínimas nas bordas de I/O sem mexer na lógica interna. |
| **Sênior maduro (S+)** | Faz arqueologia dinâmica antes da estática (logs de borda, traces, catálogo de quem lê as tabelas), isola relógio/rede/banco por costura mínima, captura um *golden master* com entradas representativas extraídas da realidade e usa IA como ferramenta de mapeamento de ramificações, nunca como oráculo. | Separar formalmente **refatoração** (mudar estrutura mantendo comportamento 100% idêntico, bug por bug) de **correção de produto** (mudar comportamento observável com alinhamento comercial/fiscal). |
| **Staff** | Trata a Lei de Hyrum como risco sistêmico entre times e clientes externos: identifica contratos implícitos (SLAs acidentais, arredondamentos fiscais, jobs de BI acoplados ao banco), define a fronteira onde o teste offline de caracterização termina e a validação em sombra em produção (Artigo 3) precisa começar, e impede que agentes de código causem *deriva semântica* silenciosa. | Desenhar o protocolo que permite a vários engenheiros (e seus agentes) atacarem o legado sem incidentes financeiros ou quebras silenciosas em consumidores a jusante. |

---

## 4. Extração dos Engineering Blogs — As 6 Perguntas Obrigatórias

Aplicação do protocolo da seção 5.1 do [plano-editorial-onda-2-2027.md](../../plano-editorial-onda-2-2027.md) aos três casos reais lidos integralmente que ancoram o artigo:

### Caso A: Slack — Migração da camada global de WebSockets de HAProxy para Envoy (2021)
Fonte: [Migrating Millions of Concurrent Websockets to Envoy](https://slack.engineering/migrating-millions-of-concurrent-websockets-to-envoy/), Ariane van der Steldt e Radha Kumari (**Lido**).
1. **Qual limite quebrou, com número?** Milhões de usuários conectados simultaneamente em WebSockets de longa duração; cada reload do HAProxy para atualizar listas de backends criava novos processos enquanto mantinha os processos antigos vivos por **muitas horas** drenando conexões, obrigando a limitar a frequência de reloads e manter infraestrutura extra de coleta de processos antigos.
2. **Quais alternativas foram descartadas e por quê?** A Runtime API dinâmica do HAProxy já havia sido tentada em outro cluster e contribuído para um incidente grave anterior (*A Terrible, Horrible, No-Good, Very Bad Day at Slack*).
3. **Qual preço novo aceitaram pagar?** Dobrar o custo de instâncias na AWS da camada de WebSockets durante **6 meses** para manter as duas pilhas (HAProxy e Envoy) em paralelo, além de construir e manter bibliotecas próprias no Chef para gerar e validar `envoy.yaml`.
4. **Como provaram antes de virar 100%?** Validação determinística da configuração gerada (`envoy --mode validate`), testes automatizados que geravam as configurações inteiras de **todos os times** consumidores da biblioteca Chef (um *golden master* de configuração) para ver o diff exato de qualquer mudança, e roteamento DNS ponderado (NS1) por região em degraus (10% → 25% → 50% → 75% → 100%).
5. **O que descobriram na arqueologia (lição central para o Artigo 1)?** A configuração antiga do HAProxy não tinha suíte de testes e crescera organicamente. Serviços que pela regra deveriam responder em apenas um de dois *virtual hosts* estavam expostos nos dois por erro histórico — e **o Slack precisou reproduzir deliberadamente esse erro no Envoy** porque código em produção dependia dele (Lei de Hyrum pura). Mesmo com cuidado, sutilezas não capturadas chegaram a quebrar temporariamente a métrica de DAU (*Daily Active Users*) do Slack e exigiram múltiplos rollbacks parciais de timeouts e headers.
6. **Tradução "Do tamanho do seu problema":** um time menor não precisa duplicar frota global por seis meses, mas enfrenta exatamente a mesma armadilha ao trocar um gateway, ORM ou motor de cálculo sem testes: **gerar e versionar a saída completa atual para um conjunto de entradas reais antes de mexer no gerador** custa uma tarde e evita descobrir o contrato implícito pelo chamado do cliente.

### Caso B: Thoughtworks — Substituição de Middleware de Integração e o Data Warehouse Invisível (2021–2024)
Fonte: [Patterns of Legacy Displacement](https://martinfowler.com/articles/patterns-legacy-displacement/), Ian Cartwright, Rob Horn e James Lewis (**Lido**).
1. **Qual limite quebrou, com número?** Middleware de integração (J2EE/SwiftMQ antigo + banco próprio) fora de suporte, com custo de licença crescente e rigidez que deixava produtos únicos de alto valor fora de venda em certas janelas, num fluxo que movimentava **dezenas de milhões de libras por dia**.
2. **Quais alternativas foram descartadas e por quê?** Programas anteriores de substituição em *Big Bang* com promessa de *Feature Parity* completa (3 a 5 anos paralelos ao BAU) falhavam repetidamente porque o negócio mudava mais rápido que o programa.
3. **Qual preço novo aceitaram pagar?** Construir e sustentar uma **arquitetura de transição** jogada fora ao final: um *Event Router* na fila SwiftMQ antiga e múltiplos adaptadores (*Legacy Mimics*) para falar com o banco mestre via JDBC e com a vitrine SOAP antiga.
4. **Como provaram antes de virar 100%?** Primeiro inseriram o *Event Router* como refatoração pura (consumindo da fila A e republicando inalterado na fila B); depois segmentaram a virada por identificador único de produto e gradualmente por tipo de produto (*Segment by Product*).
5. **O que descobriram tarde demais por falta de arqueologia completa?** Logo após testar a nova implementação em produção, relatórios executivos críticos (KPIs) pararam de fechar — produtos "sumiam" da contabilidade gerencial. Escavando, descobriram que **o banco interno do middleware antigo era replicado silenciosamente para o Data Warehouse da empresa**, onde jobs batch, stored procedures e views alimentavam os relatórios da diretoria. Tiveram de criar *legacy mimics* extras (*Wire Tap* injetando dados nas tabelas do warehouse).
6. **Tradução "Do tamanho do seu problema":** antes de aposentar ou remodelar qualquer tabela/fila de um legado, audite `pg_stat_activity` / usuários de banco, slots de replicação, jobs de cron/BI e logs de acesso por pelo menos um ciclo mensal de fechamento. Ler apenas o repositório da aplicação nunca mostra quem lê o banco por fora.

### Caso C: Thoughtworks — *CodeConcise* (AST + Grafo de Conhecimento + LLM em Legado, 2024)
Fonte: [Legacy Modernization meets GenAI](https://martinfowler.com/articles/legacy-modernization-gen-ai.html), Alessio Ferri, Tom Coggrave e Shodhan Sheth (**Lido**).
1. **Qual limite quebrou, com número?** Em modernização de mainframe (COBOL/IDMS) com ~1.500 módulos de ~10.000 linhas cada, a engenharia reversa manual de um único módulo consumia **6 semanas** (2 engenheiros em tempo integral por 4 semanas + fila e revisão de especialista de domínio, o SME, recurso escasso ocupado mantendo o sistema de pé).
2. **Quais alternativas foram descartadas e por quê?**
   - Alimentar arquivos brutos grandes direto no prompt do LLM: arquivos legados têm baixa coesão, estouram ou poluem a janela de contexto com ruído e fazem o modelo perder desvios condicionais entre arquivos.
   - Tradução algorítmica pura por AST: gera código sintaticamente válido porém não idiomático, isolado de bibliotecas modernas e sujeito a **perda silenciosa de precisão numérica** entre tipos primitivos.
   - Usar GenAI para achar código morto: descartado porque análise estática determinística e telemetria dinâmica (APM) já fazem isso com precisão muito maior.
3. **Qual preço novo aceitaram pagar?** Construir um pipeline determinístico de ingestão que faz parsing do código em ASTs e grava um grafo de conhecimento (Neo4j) com arestas estruturais e de fluxo de controle antes de rodar o pipeline de compreensão com LLM, mantendo validação humana obrigatória por SMEs.
4. **Como provaram?** PoC sobre a base real COBOL/IDMS do cliente e experimentos controlados sobre o repositório aberto *AWS Card Demo*, comparando mapas de capacidade gerados com os extraídos em workshops tradicionais (*Event Storming*).
5. **Resultado e limites honestos:** estimaram queda de 6 para 2 semanas por módulo de 10.000 linhas na PoC (projeção, não programa encerrado), enfatizando que o LLM atua como acelerador de leitura e triagem para analistas e engenheiros — **nunca** em substituição autônoma sem rede de testes e revisão de domínio.
6. **Tradução "Do tamanho do seu problema":** para uma base Node.js/TypeScript, Java ou Python de 50 mil a 500 mil linhas, você não precisa montar Neo4j: usa ferramentas determinísticas que já existem (`ts-morph` / `dependency-cruiser` / cobertura de código / logs e traces OpenTelemetry em produção) para recortar o subgrafo exato de chamadas e entrega ao agente apenas esse recorte para enumerar ramificações e sugerir entradas de teste — enquanto o **valor esperado** do teste vem da execução real do código legado, nunca da imaginação do modelo.

---

## 5. Trade-offs e Modos de Falha em Produção

1. **A armadilha da Lei de Hyrum ("consertei um bug de 2019 e parei o faturamento de três clientes"):**
   - Exemplo concreto de domínio brasileiro: um cálculo legado de rateio de desconto ou imposto trunca a terceira casa decimal em vez de usar arredondamento bancário (*half-even*), ou devolve `status: "OK"` com HTTP 200 mesmo quando há aviso de validação parcial. Um ERP de cliente grande fez um `if` em cima desse centavo ou dessa string há cinco anos. Se você "limpa" a regra durante a refatoração estrutural, quebra a conciliação do cliente silenciosamente.
2. **O paradoxo da refatoração pré-teste (mexer sem rede para criar a costura):**
   - Para testar uma função legada de 400 linhas que instancia `new Date()`, lê `process.env`, grava no Postgres e dispara webhook HTTP no meio do `for`, o desenvolvedor decide primeiro reescrever a função em três classes limpas. Sem teste nenhum, introduz o bug na própria cirurgia de extração. A saída de Feathers é a **costura mínima mecânica**: parâmetro opcional com valor padrão igual ao original (`clock = () => new Date()`, `gateway = defaultGateway`) ou extração puramente sintática da borda, sem alterar uma única expressão condicional do miolo.
3. **Os dois venenos de usar IA para gerar testes de caracterização sem protocolo:**
   - **Veneno 1 — O agente "corrige" o comportamento esperado:** ao ler `calculateLateFee()`, o LLM deduz pelo nome e pelo seu treinamento geral que juros pró-rata em ano bissexto deveriam dividir por 366, ou que desconto negativo não deveria existir, e escreve `expect(result).toBe(10.25)` — ou pior, quando vê o teste falhar contra o código legado que retorna `10.28`, o agente **altera o código legado** para bater com a teoria dele! Em caracterização, **o código atual é o oráculo; o agente nunca escreve o `expected` à mão nem tem permissão de escrita no arquivo de produção durante a fase de captura**.
   - **Veneno 2 — O teste que só testa o mock (*tautological mock mirror*):** diante de uma função difícil de instanciar, o agente faz mock de cinco funções internas e verifica `expect(repo.save).toHaveBeenCalledWith(...)` copiando os argumentos linha por linha da implementação. Esse teste dá 95% de cobertura, fica verde hoje e **quebra no primeiro minuto da refatoração** (vermelho falso porque acoplou na estrutura interna) enquanto **deixa passar erros na query SQL real** que foi mockada (verde falso).
4. **Golden Master poluído por não-determinismo e excesso de volume:**
   - Se o snapshot grava `createdAt: "2026-12-14T15:10:02.194Z"`, `requestId: crypto.randomUUID()` ou a ordem arbitrária de um `SELECT` sem `ORDER BY`, toda execução falha e o time cria o hábito mortal de rodar `--test-update-snapshots` sem ler o diff.
   - Se o time gera 50.000 combinações aleatórias sem curadoria de classes de equivalência, a suíte demora 20 minutos e um diff legítimo toca 14.000 arquivos `.snapshot`, tornando a revisão humana impossível (teatro de aprovação).
5. **Pontos cegos fora do código-fonte (dados sujos em produção e leitores laterais):**
   - Como Jesse Toth documentou no GitHub Scientist: código antigo acumula dados antigos com invariantes violadas (`null` onde a coluna nova não aceita, string vazia em CEP, encoding misto). Um conjunto de inputs inventados no laboratório raramente contém a sujeira histórica da tabela real. Daí coletar amostras anonimizadas das entradas reais na borda antes de gerar a matriz de caracterização.

---

## 6. Análise Crítica das Fontes do Artigo 1

- **Feathers (2004) continua insubstituível no modelo mental, mas o ferramental mudou:** o livro nasceu num mundo dominado por C++ e Java 1.4/1.5 sem lambdas, em que abrir uma costura exigia subclasses de teste (*Extract and Override Call*) e *link seams* pesados. Em TypeScript/Node.js, Go ou Java moderno em 2026, parâmetros padrão com tipos estruturais, injeção de funções puras de borda e *file snapshots* nativos (`node:test` no Node 22+) reduzem a cirurgia mecânica a três linhas — mas a regra de ouro dele (*não misture a abertura da costura com mudança de lógica, e não confunda caracterização com especificação*) permanece intacta.
- **Hyrum Wright dá o fundamento arquitetural para o que antes parecia "gambiarra":** preservar um bug num teste de caracterização costuma causar repulsa estética em engenheiros seniores. A Lei de Hyrum mostra que não se trata de desleixo, e sim de gestão de contratos implícitos: você primeiro **isola e documenta** o comportamento exato (inclusive marcando o teste com `// HYRUM: ERP legado espera truncamento em 2 casas; ver ticket FIN-412`), conclui a refatoração estrutural com risco zero e só depois negocia uma versão nova da API ou migração comercial do bug.
- **Honestidade sobre CodeConcise (Thoughtworks, 2024):** a redução de "6 semanas para 2 semanas" na engenharia reversa de módulos COBOL de 10.000 linhas é uma estimativa saída de uma prova de conceito interna de consultoria, não um experimento controlado revisado por pares. O artigo deve citá-la exatamente com essa qualificação, aproveitando o que realmente ensina tecnicamente: **recortar o grafo determinístico de dependências antes de chamar o modelo**.

---

## 7. Ilustração que Ensina (`<StepDiagram>`)

Um `<StepDiagram>` em 4 passos (SVG 100% em preto e branco usando exclusivamente `.dg`, `.dg-box`, `.dg-box--solid`, `.dg-box--ghost`, `.dg-line`, `.dg-line--dashed`, `.dg-text`, `.dg-text--soft`, `.dg-text--on`, `.dg-text--mono`):

- **Passo 1 — O bloco opaco acoplado:** `calculateInvoice()` mistura regra fiscal com `new Date()`, leitura direta no banco e disparo de cobrança HTTP/e-mail. Qualquer chamada em teste cobra cartão real ou depende do relógio.
- **Passo 2 — Arqueologia na borda + costura mínima (*seam*):** logs de produção e leitores do banco revelam as entradas reais (incluindo dados sujos) e quem consome a saída; uma costura mínima injeta relógio, dados lidos e um coletor inofensivo de efeitos externos sem tocar em nenhum `if` interno.
- **Passo 3 — Captura do gabarito (*Golden Master*):** a matriz de entradas reais + casos de borda sugeridos por IA passa pelo código legado intocado e grava `approved/*.json` (retorno + efeitos capturados, inclusive o arredondamento torto documentado pela Lei de Hyrum).
- **Passo 4 — Refatoração por dentro sob contrato travado:** o miolo espaguete é decomposto em funções puras e módulos limpos; qualquer desvio de um centavo ou efeito colateral extra acusa diff imediato contra o gabarito aprovado.

---

## 8. Esqueleto do Artigo e Conexões Internas

1. **Abertura (cenário real + tese):** sexta-feira de fechamento; um engenheiro bem-intencionado limpa uma função legada de faturamento de 450 linhas, "corrige" um truncamento estranho de IOF/desconto e remove uma coluna "inútil" — quebrando a conciliação de clientes antigos e o relatório financeiro da segunda-feira. Apresenta a tese: antes de mudar legado, você faz arqueologia e trava o que existe.
2. **Por que código feio sobreviveu (Spolsky, Hyrum e o que o repositório não mostra):**
   - Os "pelos" da função são cicatrizes de produção (Spolsky) e todo comportamento observável já virou contrato (Lei de Hyrum + caso real dos *vhosts* duplicados no Slack).
   - **Arqueologia antes do editor:** 3 lugares onde a verdade mora fora do código-fonte (telemetria/logs de borda com payloads reais e rotas mortas; catálogo de quem lê o banco/filas por fora — caso do Data Warehouse da Thoughtworks; dados históricos sujos — alerta do GitHub Scientist).
3. **Costuras (*seams*): como isolar o perigo sem refatorar às cegas:**
   - O paradoxo do ovo e da galinha no legado e a definição de Michael Feathers.
   - Exemplo prático em TypeScript/Node.js: uma função legada acoplada a `Date.now()`, banco e gateway externo → abertura da costura mínima por parâmetro padrão com dependência estrutural (zero mudança para chamadores existentes, zero `if` alterado no miolo).
4. **Testes de caracterização e *Golden Master* na prática:**
   - Diferença entre teste de especificação e teste de caracterização (tabela comparativa clara: Oráculo, O que faz diante de um bug achado, Escopo ideal, Quando morre).
   - Código completo e enxuto usando o executor nativo do Node.js 22+ (`node:test` + `t.assert.fileSnapshot` com serializador determinístico para limpar campos voláteis) capturando retorno **e** efeitos colaterais gravados pela costura.
   - `<StepDiagram>` dos 4 passos do ciclo seguro.
5. **Onde agentes de IA aceleram a arqueologia — e os dois jeitos em que eles destroem a rede:**
   - Onde ajudam muito: cruzar AST/subgrafo de chamadas (lição do *CodeConcise*) para listar todas as ramificações condicionais e gerar uma matriz combinatória de entradas que exercita cada `if/else` obscuro em minutos.
   - Onde destroem a segurança: (1) inferir a especificação pelo nome e "consertar" o bug da Lei de Hyrum; (2) gerar testes tautológicos de mocks internos. Protocolo prático em 3 regras (código de produção *read-only* na fase de captura; agente gera *inputs*, código real gera *outputs*; revisão humana explícita das anomalias marcadas com `// HYRUM:`). Link natural com [Testes como rede de segurança e como sinal para o agente](/blog/testes-como-rede-de-seguranca/) e [Revisão de PR na era da IA, parte 2](/blog/revisao-de-pr-na-era-da-ia-parte-2/).
6. **`## Como falha em produção`** (5 modos concretos: limpar e corrigir no mesmo PR; leitor invisível no banco/DW; snapshot com relógio/UUID que treina o time a aprovar às cegas; mockar a query SQL onde mora a regra; confiar só em dados sintéticos limpos).
7. **`## Do tamanho do seu problema`** (opção simples de 1–2 dias para um módulo legado num monolito vs opção de escala para sistemas grandes com tráfego real/sombra; conta honesta de tempo/custo e sinal claro de quando o teste offline de caracterização não basta e pede validação em produção com *Scientist* / tráfego espelhado, gancho para o Artigo 3). Link com [Monolito primeiro](/blog/monolito-primeiro/) e [Menos código, menos padrão](/blog/menos-codigo-menos-padrao/).
8. **`## Quando usar e quando evitar`** (critérios objetivos: inclusive quando **não** vale caracterizar código morto ou funcionalidade que o negócio aceita aposentar/simplificar, como lembram Fowler e Cartwright).
9. **`## Como decidir (visão staff)`** (5 perguntas de revisão antes de autorizar qualquer refatoração ou extração de legado).
10. **`## Para aprofundar`** (links primários verificados e comentados).

---

## 9. Correções após a revisão crítica (19/12/2026)

Fontes reabertas na web em 19/12/2026 (leitura por ferramenta de página, com trechos literais conferidos). Onde esta seção contradiz as anteriores, vale esta.

- **GitHub Scientist (Jesse Toth, 03/02/2016, atualizado em 2020; Lido):** a fonte diz apenas que, com tempo e volume suficientes, os dados também terão defeitos e os usuários passam a depender do comportamento que veem. Reescreveram o código de permissões de repositórios, times e organizações. **Não há** CEP, encoding, `null` nem regras de validação antigas: esses exemplos (seção 5, item 5) são nossos e entram no artigo marcados como exemplo do autor. O Scientist roda o código antigo e o novo, compara e devolve o resultado do antigo; o post recomenda usá-lo só em leitura.
- **CodeConcise (Ferri, Coggrave e Sheth, 24/09/2024; Lido):** o texto fala em "~10.000 linhas de código, com um total de 1.500 módulos", sem deixar claro se as 10 mil linhas são por módulo (as seções 4 e 6 diziam "cada"). O texto **não** diz que arquivo bruto no prompt "funciona mal": diz que navegar pelo grafo reduz o ruído do contexto, sobretudo em arquivos pouco coesos. Sobre código morto: análise estática e APM são maduras e os autores veem "pouco ou nenhum uso" para GenAI. A queda de 6 para 2 semanas é projeção da PoC.
- **Patterns of Legacy Displacement (20/07/2021, revisado em 05/03/2024; Lido):** o middleware ficava entre o backend e a loja virtual de uma empresa que vendia produtos únicos de alto valor, "dezenas de milhões de libras por dia"; os relatórios gerenciais "não fechavam" e produtos "se perdiam".
- **Joel Spolsky (06/04/2000; Lido, marco):** a imagem é a dos "little hairs" (pelinhos) que são correções de defeitos; não "cabeludos" entre aspas.
- **Hyrum's Law (Lido):** Hyrum Wright é hoje Principal Scientist na Adobe (antes, engenheiro do Google); o nome "Lei de Hyrum" foi dado e popularizado por Titus Winters.
- **Slack (15/03/2021, atualizado em 21/06/2021; Lido):** "usando o dobro de recursos durante a migração", que levou cerca de 6 meses; degraus 10/25/50/75/100% só nas primeiras regiões, as últimas foram mais rápidas; reverteram várias vezes. A seção 4, item 3, falava em "dobrar o custo de instâncias durante 6 meses", formulação mais forte que a fonte.
- **Novas fontes usadas no artigo:** [ApprovalTests](https://approvaltests.com/) (Lido: bibliotecas de teste por aprovação para Java, C#, Python, JavaScript, Go, Ruby e outras); [Shopify, reescrita do renderizador em Rust](https://shopify.engineering/rust) (Logan Martel, 08/12/2026; Lido: mais de 1 bilhão de comparações ao vivo com o Ruby antes da Black Friday); preços AWS sob demanda em us-east-1 conferidos em 19/12/2026 pelo espelho [instances.vantage.sh](https://instances.vantage.sh/aws/rds/db.m7g.large) (a página oficial não renderiza a tabela para leitura automática): `db.m7g.large` RDS ≈ US$ 0,168/h (≈ US$ 123/mês) e EC2 `m7g.large` ≈ US$ 0,0816/h (≈ US$ 60/mês). Conta do degrau 3: 123 + 2 × 60 ≈ US$ 243 por mês, ou US$ 120 a 250 numa janela de 2 a 4 semanas.
- **Sem fonte, mantido como hipótese no artigo:** "reestruturar e corrigir na mesma entrega é a causa mais comum de reversão" (opinião, sem medição pública).

## 10. Correções após a rodada 2 (19/12/2026)

- **Estimativas de esforço** dos degraus 1 e 2 rotuladas como "estimativa minha, não medição".
- **Custo do degrau 3:** acrescentado "só as instâncias, em zona única; armazenamento, transferência e segunda zona somam" e a nota de que sombra de um caminho que grava pede banco gravável próprio, isolado da produção (réplica de leitura não basta), o que dobra a linha do banco. Preço do espelho vantage não confirmado como PostgreSQL zona única na página oficial da AWS.
- **CodeConcise:** "grafo de chamadas" trocado por árvores sintáticas guardadas num grafo de conhecimento, termo da fonte (Thoughtworks, 24/9/2024), no corpo e em "Para aprofundar".
- **Jargão:** *stored procedures* e *views* explicadas; classes de equivalência e valores de fronteira explicados.
- **"Pegam até gente experiente"** (sem fonte) trocado por "que eu esperaria ver (não conheço medição pública da frequência deles)". Revisão por segundo agente agora avisa para não contar concordância de dois modelos como duas confirmações (erro correlacionado, como no artigo de revisão de PR parte 2).
- **Diagrama:** rótulo `ifs + bugs de Hyrum` → `ifs de que alguém depende` (~172 px estimados numa caixa de 212; não renderizado).
- **Não aplicado:** reordenar "Quando usar e evitar" (baixa, opcional).

## 11. Atualização de dezembro/2026 — Valentina Jemuović (*Optivem Journal*)

- **[Lido] Valentina Jemuović, *2027 Direction* (Optivem Journal, 30 de dezembro de 2026, https://journal.optivem.com/p/2027-direction):** anuncia a descontinuação da série pré-IA *TDD in Legacy Code* em favor de *Acceptance Testing in Legacy Code with AI* e *AI SDLC*. A autora defende uma ordem explícita de retorno (ROI): primeiro automatizar a esteira de entrega (*pipeline*) até um ambiente de aceitação, depois cobrir o comportamento existente do legado pelas bordas e só então praticar *ATDD* (*Acceptance Test-Driven Development*) em cada funcionalidade nova — deixando o debate sobre TDD unitário em segundo plano.
- **Ressalva crítica Staff+ (nosso filtro):** no trecho em que resume a abordagem, a autora escreve que *"AI reverse engineers the requirements from the code, and then writes the acceptance tests"*. Em legado real sob a Lei de Hyrum, a engenharia reversa estática feita pela IA produz **apenas hipóteses de intenção e sugestões de cenários de entrada — nunca o oráculo**. Se o modelo definir o valor esperado a partir do que deduziu do código, tende a "corrigir" silenciosamente arredondamentos e efeitos colaterais de que consumidores já dependem. O resultado esperado oficial continua sendo capturado executando o binário real no ambiente automatizado.
