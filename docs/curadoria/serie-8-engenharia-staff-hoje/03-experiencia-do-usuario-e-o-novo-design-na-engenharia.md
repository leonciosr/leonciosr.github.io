# 03. Zelar pela experiência: engenharia, produto e a reinvenção do design

Série 8, artigo 3. Nível: **S+** (com camadas S, S+ e Staff/Principal).

## Pergunta

Com o encolhimento das vagas tradicionais de UX/UI e o avanço da IA na geração de interfaces, como a responsabilidade pela experiência do usuário migra para a dupla Engenharia + Produto até 2027 — e onde o *product design* especialista continua insubstituível?

## Tese (visão staff)

**O que está morrendo não é o cuidado com a experiência; é a linha de montagem de telas estáticas e o repasse (*handoff*) formal como intermediário obrigatório.** Em times enxutos até 2027, a experiência real em produção — estados fora do caminho feliz, latência percebida, carga cognitiva, acessibilidade e interfaces probabilísticas de IA — deixa de ser território alheio e vira responsabilidade cotidiana de Engenharia e Produto, sustentada por sistemas de design codificados e travas automáticas.

## Fronteiras editoriais

- **Com `do-codigo-ao-problema` (item 1 da Série 8):** cobre o enquadramento do problema antes da solução. Aqui não se repete *Working Backwards* nem a separação problema vs. solução; apenas conecta-se a sequência lógica da série.
- **Com `pensar-como-produto` (item 2 da Série 8):** cobre os quatro riscos de Marty Cagan, a descoberta contínua de Teresa Torres e o framework *HEART*. **Não repetir** esses blocos; referenciar com link direto.
- **Com `consistencia-eventual-na-experiencia-do-usuario` (Série 9):** cobre a mecânica assíncrona e consistência eventual na interface. Linkar em uma frase ao tratar latência percebida.
- **Com `mcp-e-desenho-de-ferramentas-para-agentes` (Série 5):** cobre o desenho de contratos e ferramentas MCP. Linkar em uma frase ao tratar *Agent Experience*.

## O que as fontes dizem

**Kate Moran e Sarah Gibbons, *The UX Reckoning: Prepare for 2025 and Beyond* (Nielsen Norman Group, 10 jan. 2025).** Selo: **Lido**.
- Em 2023, as vagas de UX caíram para cerca de **70% dos níveis de 2021**, segundo dados do Indeed citados pelo NN/g.
- Cortes e congelamentos de contratação atingiram pesquisa e design cedo porque lideranças frequentemente os tratam como "bom ter" (*nice-to-have*) em ciclos de aperto orçamentário.
- Profissionais de entrada (*entry-level*) enfrentaram o mercado mais duro; muitos passaram a migrar para funções adjacentes com mais vagas, como gestão de produto.
- Aviso central: *"Shallow UX Will Suffer"* — o trabalho raso apoiado apenas em *toolkits* e produção de artefatos perde espaço, enquanto julgamento profundo de valor e agência ganham peso.

**Kate Moran, Raluca Budiu e Sarah Gibbons, *State of UX 2026: Design Deeper to Differentiate* (Nielsen Norman Group, 16 jan. 2026).** Selo: **Lido**.
- Após a queda de 2023–2024, o mercado começou a estabilizar em um patamar mais enxuto e competitivo; papéis sênior e generalistas se recuperam antes das vagas de entrada.
- Times menores passaram a comprimir em menos pessoas responsabilidades antes divididas entre vários especialistas, exigindo amplitude e julgamento de negócio em vez de entregáveis.
- Diagnóstico explícito: *"UI: No Longer a Differentiator"* isoladamente; a produção superficial de interface ficou comoditizada.
- Destaca a chegada da **"fadiga de IA" (*AI fatigue*)** e a proliferação de **"lixo de IA" (*AI slop*)**: funcionalidades de IA colocadas às pressas em qualquer tela que viram ruído e não se integram ao fluxo real, além do custo operacional real de manter IA (deriva, segurança, revisão humana, complexidade).

**The Experts at NN/G, *Top 10 UX Articles of 2026* (Nielsen Norman Group, 18 dez. 2026).** Selo: **Lido** (índice comentado; artigos internos não lidos integralmente).
- Consolida cinco vetores que definem a entrada em 2027:
  1. *Design Process Isn't Dead, It's Compressed* — a IA acelera a execução, mas não elimina a necessidade de pensar estrutura e validação.
  2. *UX-Context Design* — a saída de UX migra de documentos feitos só para humanos para **contexto curado** (tokens, regras e restrições) que guia interfaces geradas por IA.
  3. *The Custodial Era of UX* — times constroem com IA mais rápido do que um time isolado de UX consegue revisar, exigindo julgamento compartilhado.
  4. *Experience Design: Dropping the "User" from "User Experience"* — a experiência se expande para além do humano e inclui agentes agindo em nome de pessoas.
  5. *Humanizing AI Is a Trap* — modelos humanizam por padrão; adicionar personalidade artificial amplifica risco. O caminho saudável é desenhar ferramentas reais, não falsos amigos.

**Glenn Hitchcock, Henry Heffernan, John Phamous, Rauno Freiberg e Yasmin Pessoa, *Design Engineering at Vercel: What we do and how we do it* (Vercel, 29 mar. 2024).** Selo: **Lido**.
- Elimina o repasse (*handoff*) tradicional: em vez de entregar um design fechado, o designer esboça o início e itera com um *Design Engineer* no Figma ou direto no código — e, em entregas menores ou dores pontuais (dias a semanas), o engenheiro conduz do rascunho ao lançamento.
- Lista preocupações concretas que ficam "atrás dos pixels bonitos": interações e pistas visuais (*affordances*), primitivos reutilizáveis, velocidade de página, compatibilidade entre navegadores, modos inclusivos de entrada (toque, ponteiro, teclado), respeito às preferências do usuário e acessibilidade para tecnologias assistivas.
- Prototipação direta em código quando animação, teclado e toque são mais fáceis e fiéis de validar fora do Figma.
- Consulta constante de **custo de implementação vs. impacto na experiência** (recusar animações supérfluas que não servem ao foco principal).

**Karri Saarinen e Yann-Edern Gillet, *How we redesigned the Linear UI (part II)* (Linear, 28 mar. 2024).** Selo: **Lido**.
- A empresa operava web e desktop com apenas **3 product designers** no total, sem *workshops* infinitos nem processos em loop.
- No redesenho, decidiram explicitamente **deixar a navegação de fora do escopo** quando perceberam que ela exigiria grande esforço de engenharia e mudaria hábitos consolidados dos usuários — um exemplo concreto de trade-off de experiência guiado por risco e custo.
- Testaram protótipos contra estados reais da aplicação antes de implementar, evitando que o escopo explodisse.

**PostHog, *What is a product engineer? — The Product Engineer Handbook* (2025–2026).** Selo: **Lido**.
- Quando código funcional fica barato, times menores liderados por engenheiros de produto superam estruturas fragmentadas.
- Define o *product engineer* como alguém que fala com usuários, faz suporte direto, decide o que construir e **toma decisões de design de forma independente** para entregar boas experiências.
- Cita Lee Robinson (Cursor): trabalhar de trás para frente a partir da experiência desejada (*working backwards from the desired product experience*), olhando frontend, backend, design e tudo no meio.

**Figma, *Figma's 2025 AI Report* (2025).** Selo: **Abstract** (página pública lida; relatório completo restrito por formulário — não citar percentuais internos do PDF).
- Pesquisa anual com 2.500 construtores de produto em sete países sobre como designers e desenvolvedores incorporam IA nos fluxos de trabalho e como desenham IA agêntica.

## Análise crítica das fontes

- **Evitar caricatura.** Dizer que "UX morreu 100%" distorce os dados: o próprio NN/g mostra que o que colapsou foi a abundância pós-pandemia e o trabalho raso focado em artefatos estáticos, não a necessidade de entender usuários e estruturar fluxos complexos.
- **Convergência apesar de interesses opostos.** Vercel e PostHog promovem abertamente suas culturas (*Design Engineer* e *Product Engineer*), enquanto o NN/g vive de treinamento e consultoria em UX. O fato de lados com incentivos comerciais distintos convergirem no mesmo diagnóstico — fim do *handoff* estático, compressão de papéis, queda do valor isolado de UI superficial e risco de *AI slop* — fortalece a tese.
- **Limite temporal das fontes.** Os dados do Indeed citados pelo NN/g referem-se à queda de 2023 contra o pico de 2021; não existe estatística global única para 2027 porque os títulos de vaga estão mudando (*Product Designer*, *Design Engineer*, *UX Strategist*, *Product Engineer*). O texto deve deixar essa limitação explícita.
- **Exemplo real próprio (verificável no repositório).** Este próprio site usa `src/styles/tokens.css` como fonte única de cor, escala tipográfica e espaçamento, com checagem automática em `npm run check` (`scripts/check-design-tokens.mjs`) que barra cores literais e fontes fora da escala — materialização prática do que o NN/g chama de *UX-Context Design*.

## O que muda por nível

- **Sênior:** para de entregar só o caminho feliz; implementa estados vazios, carregamentos, degradação parcial e erros acionáveis; testa teclado e tela móvel real; aponta fricção óbvia ao PM antes de codificar.
- **Sênior+:** prototipa direto em código sobre tokens reais; conecta decisões de arquitetura de backend (consistência, filas, cache, *streaming*) à latência percebida; mede fricção pós-lançamento.
- **Staff / Principal:** constrói a infraestrutura que faz dezenas de engenheiros e agentes acertarem a experiência por padrão (tokens, primitivos acessíveis, governança federada com janela de desativação, travas no CI incluindo orçamentos de *Core Web Vitals* e acessibilidade, telemetria de erro recuperável no cliente e diretrizes de *UX-Context* no repositório) e sabe diagnosticar quando um problema exige trazer um *product designer* especialista.

## Referências

| Fonte | Selo |
|---|---|
| [NN/g — The UX Reckoning: Prepare for 2025 and Beyond (jan. 2025)](https://www.nngroup.com/articles/ux-reset-2025/) | **Lido** |
| [NN/g — State of UX 2026: Design Deeper to Differentiate (jan. 2026)](https://www.nngroup.com/articles/state-of-ux-2026/) | **Lido** |
| [NN/g — Top 10 UX Articles of 2026 (dez. 2026)](https://www.nngroup.com/articles/top-articles-2026/) | **Lido** (índice comentado) |
| [Vercel — Design Engineering at Vercel (mar. 2024)](https://vercel.com/blog/design-engineering-at-vercel) | **Lido** |
| [Linear — How we redesigned the Linear UI, part II (mar. 2024)](https://linear.app/now/how-we-redesigned-the-linear-ui) | **Lido** |
| [PostHog — What is a product engineer? (Product Engineer Handbook)](https://posthog.com/product-engineer/what-is-a-product-engineer) | **Lido** |
| [Figma — Figma's 2025 AI Report (2025)](https://www.figma.com/reports/ai-2025/) | **Abstract** (página pública; PDF sob formulário) |
