# FDE, o engenheiro que mora no problema: papel novo ou nome novo?

Série 8 (Engenharia Staff+ Hoje), artigo sobre o *forward deployed engineer* (FDE). Público: sênior a staff.

Pesquisa feita em **11 de dezembro de 2026**. Vagas mudam e fecham rápido: conferir cada link de vaga antes de publicar e citar a data da consulta.

Selos (regras em `docs/curadoria/README.md`):
- **Lido:** a página foi aberta e lida por ferramenta que extrai o texto e responde perguntas sobre ele. Antes de citar entre aspas, conferir o trecho literal na fonte.
- **Abstract:** leitura parcial (trecho de busca, página truncada ou fonte secundária que resume a primária). Números assim são "segundo a fonte".
- **Não lido:** citada, mas não aberta (ou a página bloqueou o acesso).

Tipo da fonte: **oficial** (empresa falando de si: blog, vaga, comunicado), **relato** (quem exerce ou exerceu), **imprensa**, **vagas/dados** (agregador ou índice de vagas), **opinião** (investidor, analista, newsletter).

Conclusões do dossiê aparecem como **análise**.

## Pergunta

O FDE é um papel novo na engenharia ou um nome novo para trabalho que já existia (consultor de implantação, engenheiro de soluções)? E o que ele exige e cobra de quem pensa em seguir esse caminho?

## Tese provisória (análise)

**O nome é velho e, no começo, foi literalmente um nome novo; o que pode ser novo é o laço com o produto.** A própria origem conta isso: segundo a a16z, em 2011 a Palantir pegou engenheiros de soluções e de integração e deu a eles outro título. O que separa FDE de consultoria, segundo quase todas as fontes, não é o título nem o código no cliente: é se o que se aprende no cliente muda o que a empresa constrói depois. Onde esse laço existe (Palantir virando Foundry; OpenAI dizendo que produtos nasceram de implantações), há um papel com identidade própria. Onde não existe (vagas de modernização de legado em consultorias, times de "professional services" renomeados), é consultoria com título melhor. Para o leitor sênior, a pergunta útil não é "FDE é real?", e sim "nesta vaga, o que eu aprender no cliente volta para o produto?".

## 1. Origem: Palantir, "Delta" e "Echo"

**[a16z, Tom Hollands, "Forward-deployed Job Titles"](https://a16z.com/forward-deployed-job-titles/), 27/01/2026. Opinião. Lido.**
- "In 2011, Palantir did something funny." A Palantir pegou "solutions engineers and integration engineers — typically among the lower-status roles in any engineering org" e deu a eles "a new title: forward-deployed engineer". "They even called them 'Deltas,' like Delta Force."
- Chama isso de "title arbitrage" (renomear de propósito para ganhar prestígio e talento) e separa de "title inflation" (mudar o nome sem mudar o trabalho). Teste proposto: "does the new title describe work that would have been unrecognizable five years ago?"
- "Today, there are hundreds of companies hiring FDEs."
- Cautela: é a fonte mais direta para o ano (2011), mas é de investidor, sem citar documento da Palantir. Tratar o ano como "segundo a a16z". O próprio texto é o melhor argumento para o lado "nome novo".

**[Pragmatic Engineer, Gergely Orosz, "What are Forward Deployed Engineers, and why are they so in demand?"](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers), 12/08/2025 (aberto ao público em nov. 2026). Opinião/imprensa especializada, com entrevistas. Lido.**
- Papel criado na Palantir no início dos anos 2010, chamado "Delta". Até cerca de 2016 a Palantir tinha mais FDEs que engenheiros de produto; com o lançamento do Foundry, muitos voltaram para engenharia de produto.
- Cita a distinção da Palantir: "You can think of a Dev's focus as 'one capability, many customers,' while a Delta's focus is 'one customer, many capabilities'."
- Não menciona "Echo".
- Trilha na Palantir: FDEs viraram liderança de produto, gestão de vertical, liderança de conta ou IC especialista.

**[Palantir, "Dev versus Delta: demystifying engineering roles at Palantir"](https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87). Oficial. Não lido (HTTP 403 no blog e no espelho do Medium).**
- É o texto oficial que as vagas da Palantir indicam para explicar a diferença. A frase "one capability, many customers / one customer, many capabilities" chega via Pragmatic Engineer e outras fontes secundárias. Tentar abrir no navegador antes de publicar; data e autor não confirmados.

**[Palantir, vaga "Forward Deployed Software Engineer" (Chicago)](https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37), consultada em 11/12/2026. Oficial (vaga). Lido.**
- Rótulo de time na página: "Delta". Título da seção: "The Original Forward Deployed Software Engineer".
- "FDSEs work side by side with our customers, rapidly understanding their toughest issues". Responsabilidades: decisões de arquitetura, dados em grande escala, aplicações sob medida, contato direto com stakeholders "from technical teams to executives", levar projetos "from ideation to deployment".
- Requisito: "1+ years of relevant, post-college work experience". Viagem "up to 25%". Faixa: "$135,000 - $200,000/year".
- Outras vagas da Palantir (resultados de busca, Abstract) falam em "We pioneered this unique position" e, numa vaga OTAN, viagem de 70–90%.

**[Palantir, vaga "Deployment Strategist" (Londres)](https://jobs.lever.co/palantir/79c3f906-622b-4261-8fc6-8af0028caa27), consultada em 11/12/2026. Oficial (vaga). Lido.**
- Rótulo "Echo" na página da vaga (ao lado da localização; não fica claro se é nome de time). Ir ao cliente, entender as perguntas críticas dos analistas, trabalhar "with Forward Deployed Engineers" para montar pipelines de dados estáveis, treinar usuários, apresentar resultados até o C-level. Viagem: "25 – 75% required".
- Confirma, por fonte oficial, que hoje "Delta" é o FDSE e "Echo" é o Deployment Strategist (par de negócio e relação com o cliente). Desde quando o nome "Echo" existe: **não confirmado** por nenhuma fonte lida.

**[Nabeel S. Qureshi, "Reflections on Palantir"](https://nabeelqu.substack.com/p/reflections-on-palantir), 15/10/2024. Relato (oito anos na Palantir, entrou em 2015 como FDE). Lido.**
- FDEs eram os engenheiros voltados ao cliente; engenheiros de produto (PD) "rarely visited customers". Times de cliente de 4–5 pessoas, autônomos; PD generalizava o que eles aprendiam.
- No cliente 3–4 dias por semana; "get on a plane first, ask questions later". Primeiro projeto: um ano em Toulouse, quatro dias por semana na fábrica da Airbus (A350), software descrito como "Asana, but for building planes".
- O laço com o produto: FDEs faziam trabalho manual repetitivo ("cruft work") e PD construía ferramentas para automatizá-lo (Magritte, Contour, Workshop), que viraram o Foundry, "50%+ of the company's revenue".
- Sobre a crítica de consultoria: em 2016, chamar a Palantir de empresa de serviços "were not totally off the mark"; em 2024, "deeply off the mark" (margem bruta de 80% em 2023 contra 32% da Accenture). Registra que críticos a chamavam de "consulting company masquerading as software".
- Não usa "Delta" nem "Echo".
- Carreira: "more ex-Palantir founders than there are ex-Googlers in each YC batch"; salário abaixo do mercado.

**Fontes secundárias sobre a origem, não usadas como base:** [InterviewBit](https://www.interviewbit.com/varsity/blog/palantir-fde/), [fde.academy](https://fde.academy/blog/how-palantir-invented-the-forward-deployed-engineer-model), [Simpliaxis](https://www.simpliaxis.com/resources/palantir-origin-of-the-fde). Blogs de curso e carreira; um atribui o papel a Shyam Sankar sem fonte. Abstract (trechos de busca).

## 2. A onda 2025–2026: quem contrata e o que dizem

### Posts e documentos oficiais

**[OpenAI, Colin Jarvis, "What FDE means at OpenAI"](https://openai.com/index/forward-deployed-engineering-means/), 22/10/2026. Oficial. Lido.**
- Time fundado no início de 2025 para fechar "the deployment gap": "the distance between what models appear capable of and what people can reliably use to do their work".
- Escolha de cliente: problemas mais difíceis. Onde o modelo já resolve, trabalhar com Produto para tornar repetível; onde não resolve, levar o gap à Pesquisa.
- Laço com o produto: o OpenAI Presence (agente de voz e chat) nasceu de implantações que começaram com Swarm e viraram Agents API; um modelo de voz para telecom foi melhorado pela Pesquisa e serve outros clientes.
- Números: ~15 FDEs com um cliente de semicondutores em mais de 10 casos de uso (meados de 2025); reconstrução com Codex removeu "roughly 90%" do código sob medida por projeto.
- FDEs "don't need to know the industry on day one but it is their responsibility to learn it". Não compara com consultoria nem com solutions architect; não fala de carreira.

**[The Next Web, Ana Maria Constantin, "OpenAI's Colin Jarvis says enterprise AI is stuck on deployment, not models"](https://thenextweb.com/news/openai-colin-jarvis-enterprise-ai-deployment-fde-humanx), 23/09/2026. Imprensa (fala do executivo). Lido.**
- Em ~80% dos casos o problema é implantação (governança, confiança, rollout); em ~20% o modelo ainda não faz.
- O time migrou de engenheiros de software para especialistas de domínio (ex-banqueiro de investimento, cientistas, engenheiro de verificação de chips).
- "From OpenAI's side, we should always be temporary."
- Trabalho sob medida por projeto caiu de ~90% para ~50% com ferramentas como Codex. **Divergência** com o post oficial ("roughly 90% of custom code was removed"): conferir as duas frases literais antes de citar número.
- Tamanho do time: cobertura do Business Insider (via resultado de busca, Abstract) fala em 39 engenheiros com plano de 52; não verificado.

**[OpenAI, vaga "Forward Deployed Engineer (FDE)", San Francisco](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/), consultada em 11/12/2026. Oficial (vaga). Lido.**
- "lead complex end-to-end deployments of frontier models in production": descoberta, escopo técnico, desenho de sistema, construção, produção.
- "Turn repeatable patterns into tools, playbooks, or reusable building blocks"; feedback de campo para Pesquisa e Produto que "changes product and model roadmaps".
- "5+ years of engineering or technical deployment experience that includes customer-facing work". "Travel up to 50% is required." Faixa: **US$ 185K–300K + equity**.

**[Anthropic, vaga "Forward Deployed Engineer, Applied AI"](https://builtin.com/job/forward-deployed-engineer/7698230) (cópia no Built In; removida em 18/06/2026). Oficial (vaga, via agregador). Lido.**
- "embeds directly with our most strategic customers"; entrega MCP servers, subagentes e *skills* de agente em produção; "Identify and codify repeatable deployment patterns and contribute insights back to our Product and Engineering teams".
- "3+ years of experience in a technical, customer facing role". Viagem estimada em 25%. Faixa: **US$ 200K–300K**.
- O link oficial no Greenhouse (4985877008) hoje redireciona para a lista geral: vaga fechada.

**[Anthropic, vaga "Staff Forward Deployed Engineer"](https://jobs.generalcatalyst.com/companies/anthropic-2-329084eb-3341-4fee-bf5f-ca45f33adaab/jobs/97105001-staff-forward-deployed-engineer), publicada em 15/10/2026 (cópia no quadro da General Catalyst). Oficial (vaga, via agregador). Lido.**
- Parte do time de GTM (*go-to-market*, a área comercial). "you decide what should be built, and then make sure it gets built well." Dono da estratégia técnica de uma conta ou vertical; revisa desenhos e destrava outros FDEs; representa a Anthropic para VPs e C-level; entrega sistemas que o cliente consegue operar.
- Faixa: **US$ 280K–320K**. Viagem 25%.
- Útil para o artigo: mostra a versão staff do papel, que é quase a descrição de um staff engineer, só que com o cliente como "organização".

**[Anthropic, "Building a new enterprise AI services company with Blackstone, Hellman & Friedman, and Goldman Sachs"](https://www.anthropic.com/news/enterprise-ai-services-company), 04/05/2026. Oficial. Lido.**
- Nova empresa de serviços de IA para empresas médias (bancos regionais, indústrias médias, sistemas de saúde regionais). Engenheiros dessa empresa trabalham com o time de Applied AI da Anthropic.
- Justificativa: implantar Claude no núcleo da operação exige "hands-on engineering" e conhecimento profundo de cada negócio; os integradores parceiros não dão conta. Krishna Rao: "Enterprise demand for Claude is significantly outpacing any single delivery model."
- Análise: um laboratório de IA criando uma empresa de **serviços** é o argumento mais forte de que a integração profunda é real, e também de que parte dela é, assumidamente, serviço.

**[Salesforce, Lydia Dishman, "How Forward Deployed Engineers Are Proving AI Makes Tech Jobs More Human"](https://www.salesforce.com/news/stories/forward-deployed-engineers-making-ai-jobs-more-human/), 18/03/2026. Oficial. Lido.**
- FDEs do Agentforce, muitas vezes no cliente, medidos pelo resultado do cliente. Time triplicou em seis meses, vindo de engenharia, *professional services* e *customer success*; 40–50% da movimentação é interna. Onboarding de seis semanas desde set. 2025.
- Sem número absoluto de pessoas.
- Análise: a origem interna (serviços e sucesso do cliente) apoia a leitura de renomeação parcial.

**[Databricks, vaga "AI Engineer – Forward Deployed Engineering (AI FDE)"](https://www.databricks.com/company/careers/professional-services-operations/ai-engineer---fde-forward-deployed-engineer-8546367002), consultada em 11/12/2026. Oficial (vaga). Lido.**
- A URL fica sob `professional-services-operations`; o texto diz que o time "delivers professional services engagements".
- Constrói GenAI (RAG, multiagente, Text2SQL, *fine-tuning*), leva a produção, influencia o roadmap com produto e engenharia. Viagem "once every 4-8 weeks". Faixa: **US$ 182.000–250.208**.
- Análise: a própria empresa classifica o FDE como serviço profissional. Bom contraponto concreto.

**Scale AI ([quadro no Greenhouse](https://job-boards.greenhouse.io/scaleai/jobs/4597399005)). Oficial (vagas). Abstract (resultados de busca).** Títulos: Forward Deployed AI Engineer (Enterprise), Frontier Agent Engineer (FDE), FDE Agent Oversight, FDE GenAI, Director FDE (Londres). Uma faixa de US$ 180–225K aparece em trecho de busca; o Pragmatic Engineer cita US$ 286K de remuneração total para nível médio. Não abertas individualmente.

**Outras empresas citadas como contratantes (Abstract, via imprensa):** Microsoft, Meta, Google, Nvidia (Fortune); Ramp, Commure (Pragmatic Engineer); Google Cloud, Brex, Taktile, McKinsey/QuantumBlack (vagas em São Paulo, ver seção 6).

### Números de crescimento (todos de agregador ou imprensa; nenhum é contagem de pessoas)

| Número | Janela | Fonte original | Como chegou aqui | Selo |
|---|---|---|---|---|
| +800% em vagas | jan.–set. 2025 | Indeed, análise do Financial Times | [Salesforce](https://www.salesforce.com/news/stories/forward-deployed-engineers-making-ai-jobs-more-human/) e [Distrito](https://www.distrito.me/blog/forward-deployed-engineer) citam; [Fast Company](https://www.fastcompany.com/91435680/postings-for-this-ai-job-are-up-800) deu 403 | Abstract |
| +1.165% | jan.–out. 2025 vs. 2024, ~1.000 vagas | Bloomberry com dados da Revealera | [KDnuggets](https://kdnuggets.com/forward-deployed-engineer-ais-hottest-new-career-or-consulting-with-a-better-title) | Abstract (original não aberto) |
| 0% das vagas com cota de vendas; mediana base US$ 173.816; 70% citam equity | 2025, ~1.000 vagas | Bloomberry | KDnuggets | Abstract |
| Mais de 10x em vagas | 2025 vs. 2024 | Indeed, via Wall Street Journal | [Pragmatic Engineer, mar. 2026](https://newsletter.pragmaticengineer.com/p/is-the-fde-role-becoming-less-desirable) | Abstract (WSJ não localizado) |
| Transcrições de empresas abertas citando o papel: de 8 para 50 | não informada | AlphaSense, via WSJ | Pragmatic Engineer | Abstract |
| 5.330 vagas em abr. 2026 vs. 643 em abr. 2025 (+729%) | abr./abr. | Indeed, via Business Insider | só resultados de busca: **a página do KDnuggets não traz esta conta** (revisão de 11/12/2026); não usar | Abstract |
| +350% | 1º tri 2025 → 1º tri 2026 | Paraform (recrutadora) | KDnuggets | Abstract |
| +1.000% (e +4.600% vs. 2023); tecnologia em geral +13% | jan.–ago. 2026 vs. 2025 | Lightcast | [Fortune, 03/09/2026](https://www.fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/) | Lido (Fortune); dado Lightcast Abstract |
| Índia: ~19x | jun. 2025 → jun. 2026 | Indeed | [Analytics India Mag](https://analyticsindiamag.com/ai-news/forward-deployed-engineer-job-postings-in-india-grew-nearly-19x-in-a-year-report) e outros | Abstract |
| 224 vagas abertas em 39 empresas | 30/05/2026 | JobsByCulture | KDnuggets | Abstract |
| OpenAI: 22 de 311 vagas abertas eram FDE ou solutions engineering | jun. 2025 | a16z | [a16z, Schmidt](https://a16z.com/services-led-growth/) | Lido (a16z); contagem dela |

Ressalvas que o artigo deve carregar: o KDnuggets lembra que percentual alto pode descrever mercado pequeno; um economista do Indeed teria dito que o total "remained only in the thousands" (Abstract, sem fonte primária). As duas páginas do Indeed Hiring Lab encontradas (jul. 2026) **não** tratam de FDE (Lido). Nenhuma fonte primária do Indeed sobre FDE foi aberta.

### Faixas salariais publicadas (base, EUA, vagas oficiais lidas)

| Empresa e vaga | Faixa | Selo |
|---|---|---|
| Palantir, FDSE (Chicago) | US$ 135–200K | Lido |
| OpenAI, FDE (SF) | US$ 185–300K + equity | Lido |
| Anthropic, FDE Applied AI | US$ 200–300K | Lido (via Built In) |
| Anthropic, Staff FDE | US$ 280–320K | Lido (via General Catalyst) |
| Databricks, AI FDE (EUA) | US$ 182.000–250.208 | Lido |
| Palantir, Deployment Strategist (EUA) | US$ 110–170K | Abstract |

Medianas de mercado: Fortune/Lightcast dá mediana anunciada acima de US$ 188K contra ~US$ 145K de engenheiro de software tradicional (Lido na Fortune). O Pragmatic Engineer diz que a remuneração é "about the same as or slightly lower than SWE pay" (Lido). As duas afirmações não se contradizem necessariamente (uma compara anúncios no mercado todo, a outra dentro das mesmas empresas), mas o artigo deve escolher uma e dizer a base. Números de remuneração total de US$ 600K a 1,2M (Perspective AI, via KDnuggets) vêm de quem vende recrutamento: não usar.

## 3. Por que agora, e as críticas

**[a16z, Joe Schmidt, "Trading Margin for Moat: Why the Forward Deployed Engineer Is the Hottest Job in Startups"](https://a16z.com/services-led-growth/), 04/06/2025. Opinião (investidor). Lido.**
- Tese a favor: produto de IA corporativo precisa de implantação "mão na massa"; integrações leves "too often see their agents break or fail outright". "Enterprises buying AI are like your grandma getting an iPhone: they want to use it, but they need you to set it up."
- Aceitar margem bruta menor no começo para virar o "system of work" do cliente, como Salesforce, ServiceNow e Workday (margem bruta no IPO: ServiceNow 63,2%, Workday 54,1%).
- Reconhece que "the forward deployed role is often filled by a professional services employee", às vezes renomeado.
- Condições: começar pequeno, sem cota para quem implanta, bibliotecas comuns, automatizar a implantação, ciclo curto entre campo e produto, presença física; mais útil no começo, enquanto os fluxos se formam.

**[a16z, Marc Andrusko, "The Palantirization of everything"](https://a16z.com/the-palantirization-of-everything/), 16/01/2026. Opinião (investidor). Lido.**
- A crítica mais completa, vinda do mesmo fundo que chamou o FDE de "hottest job". A Palantir é "category of one": plataforma integrada de verdade, engenheiros embutidos e clientes de missão crítica com alta disposição a pagar e capital paciente.
- Quem copia só a metade dos engenheiros embutidos vira "Accenture for X with a nicer front-end" e corre o risco de ser "expensive services businesses with a software valuation multiple and no compounding competitive advantage". "The problem is pretending you're SaaS when you're really services with a platform."
- Talento não generaliza: startups renomeiam engenheiros de pré-venda ou sobrecarregam juniores.
- Quatro critérios para saber quando faz sentido: criticidade do problema, concentração de clientes, fragmentação do domínio, complexidade regulatória e de dados. FDE como andaime temporário sobre primitivas de produto reutilizáveis.

**[Thomas Otter, "WTF is a forward-deployed engineer?"](https://thomasotter.substack.com/p/wtf-is-a-forward-deployed-engineer), 21/04/2025. Opinião (ex-SAP, investidor). Lido.**
- Subtítulo: "Other than fancy words for a technical implementation consultant."
- O que importa é a contabilidade: trabalho específico de cliente é serviço (custo), não P&D nem receita recorrente. "If you call it Annual Recurring Revenue (ARR), you are deluding yourself and your investors." "Support isn't R&D, no matter how technical it gets."
- "After a few years you will realize that you have dozens of projects but not much standard product."
- Precedente: consultores da SAP embutidos em ICI e John Deere desde o R/1. Elogia aproximar engenheiros do cliente.

**[CRV, "Forward Deployed Engineer: When This Role Makes Sense"](https://www.crv.com/content/forward-deployed-engineer), 18/05/2026. Opinião (investidor). Lido.**
- "Professional Services Trap": quando o produto não é modular, o FDE constrói sistemas únicos por cliente. Diagnóstico: se o trabalho sob medida por cliente não cai com o tempo, "the model is masking a product problem, not solving one".
- Três falhas: deriva para serviço; esgotamento e saída (técnica profunda + gestão de cliente + viagem + troca de contexto); aprendizado de campo que nunca chega ao produto.
- Condição: o fundador fez trabalho embutido com 3 a 5 clientes pagantes antes da primeira contratação dedicada.

**[First Round Review, "So You Want to Hire a Forward Deployed Engineer"](https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/), 24/02/2026. Opinião com relatos (ex-FDE e recrutadora da Palantir, fundadores de Serval, Genera/Ironclad, Looker). Lido.**
- FDE constrói a "última milha" do produto em produção; só implantação ou configuração: "...that's not forward deployed engineering" (Shilpa Balaji, ex-FDE da Palantir; texto literal conferido em 11/12/2026).
- Três pré-requisitos: movimento de clientes grandes ("definitionally an upmarket motion"), visão de produto não prescritiva, clientes heterogêneos.
- Tiffany Siu (ex-recrutadora da Palantir): pedidos de "FDE" às vezes são vagas de implantação ou pós-venda; "they probably want someone closer to sales, not an FDE". FDEs da Palantir passavam pelo mesmo processo técnico que engenheiros de software.
- James Honsa: "Forward deployed engineering is being framed as a panacea right now." Risco: iteração sem teto e sem ganho de software.

**[KDnuggets, Matthew Mayo, "Forward Deployed Engineer: AI's Hottest New Career, or Consulting With a Better Title?"](https://kdnuggets.com/forward-deployed-engineer-ais-hottest-new-career-or-consulting-with-a-better-title), 02/10/2026. Imprensa especializada (compilação). Lido.**
- Teste: "An FDE is defined by whether what they learn at the customer changes what the company builds next." Sem esse laço, é consultoria com outro nome.
- Útil pela tabela de números com fonte e pela ressalva de que boa parte dos dados salariais vem de recrutadoras interessadas na tendência.

**Outras análises não abertas:** [TSIA, "Organizational friction points of forward deployed engineering"](https://www.tsia.com/research/organizational-friction-points-of-forward-deployed-engineering) (fala em "Utilization Trap"), [Forrester, "FDEs are the training wheels for AI reinvention"](https://www.forrester.com/blogs/forward-deployed-engineers-are-the-training-wheels-for-ai-reinvention/), [Verdantix](https://www.verdantix.com/insights/blog/frontier-model-builders-spend-big-on-forward-deployed-engineers---should-saas-vendors-follow-suit), [Crunchbase News, "FDE bubble"](https://news.crunchbase.com/venture/fde-bubble-enterprise-agentic-ai-gurtu-airrived/). Não lidos.

## 4. Diferenças com papéis vizinhos

Síntese das fontes lidas (Pragmatic Engineer, First Round, KDnuggets, Distrito, vagas). Fontes de cursos e recrutadoras ([Exponent](https://www.tryexponent.com/blog/forward-deployed-engineer-vs-solutions-architect), [Paraform](https://www.paraform.com/insights/forward-deployed-engineer-vs-solutions-engineer-vs-customer-engineer), [Educative](https://www.educative.io/courses/openai-forward-deployed-engineer-interview/fde-vs-solutions-architects-and-other-customer-facing-engineers)) ficam como Não lido.

| Papel | Quando atua | Escreve código de produção? | Cota de vendas? | Leva aprendizado ao produto? |
|---|---|---|---|---|
| Sales engineer / pré-venda | antes do contrato | demo e protótipo | frequentemente sim | às vezes |
| Solutions engineer / architect | antes e em torno do contrato; aconselha | pouco; na OpenAI, SA trabalha com dados anonimizados ou fora do ambiente do cliente (Pragmatic) | varia por empresa | às vezes |
| Consultor de TI / implantação | projeto com escopo fechado, por hora | às vezes; "o consultor recomenda e entrega um plano" (Distrito) | não | não, por desenho |
| Customer engineer (Google Cloud e outros) | pré e pós-venda técnico | varia | varia | sem fonte lida que defina |
| FDE | depois do contrato, dentro do ambiente do cliente, até produção | sim (OpenAI, Anthropic, Palantir, First Round) | 0% das vagas segundo Bloomberry (Abstract) | é o que deveria definir o papel (KDnuggets, OpenAI, Anthropic, CRV) |
| Tech lead de produto | dentro da empresa, para muitos clientes | sim | não | é o próprio produto |

- "One capability, many customers" (dev, tech lead de produto) contra "one customer, many capabilities" (FDE), segundo a Palantir via Pragmatic Engineer.
- Pragmatic Engineer: FDE é às vezes confundido com consultor, mas o consultor faz recomendação pontual e o FDE fica com o cliente no longo prazo. Em mar. 2026, o mesmo autor diz que, na prática, o papel está mais perto de solutions engineering que de desenvolvimento de software.
- **Análise:** a fronteira honesta é uma só, a da coluna final. Código no cliente e ausência de cota não bastam: consultor de implantação também escreve código e também não tem cota.

## 5. O que o papel exige e cobra

**Exige (vagas e relatos lidos):**
- Generalismo técnico em produção: front, back, dados, nuvem, LLM, avaliação (*evals*) (OpenAI, Anthropic, Databricks, CI&T).
- Negócio e requisitos: descoberta com usuários, tradução em requisitos e plano, apresentação a executivos (OpenAI, Anthropic Staff, CI&T, Palantir Echo).
- Aprender o domínio: "it is their responsibility to learn it" (OpenAI). O time da OpenAI passou a contratar especialistas de domínio (TNW).
- Viagem: 25% (Palantir FDSE, Anthropic), até 50% (OpenAI; Commure, via Pragmatic), 3–4 dias por semana no cliente (Qureshi, Palantir de 2015), 70–90% (vaga OTAN da Palantir, Abstract), a cada 4–8 semanas (Databricks).
- Experiência pedida: de "1+ years" (Palantir) a "5+ years" (OpenAI); Staff na Anthropic pede passagem como FDE ou tech lead sênior voltado ao cliente.

**Cobra:**
- Troca de contexto e esgotamento: CRV lista burnout e saída como uma das três falhas estruturais.
- Risco de virar faz-tudo de engajamento: relato no Pragmatic Engineer (mar. 2026) de um desenvolvedor que saiu em quatro semanas: "The company wanted to use me more on the engagement lead side, and nothing on software development." Recrutador citado pelo WSJ (via Pragmatic), Patrick Kellenberger, da Betts Recruiting; "10% of the market" se refere à parcela de engenheiros que querem o papel: "Everyone wants them and there's only maybe 10% of the market that wants that role." (Abstract para o WSJ.)
- Prestígio: historicamente visto como menos prestigioso que engenharia de produto (Pragmatic Engineer, mar. 2026; a16z, Hollands, diz que soluções e integração eram "lower-status roles").
- Escopo sem teto: First Round (Honsa) e CRV.

**Trilha de carreira (para onde vão):**
- Palantir: liderança de produto, gestão de vertical, liderança de conta, IC especialista (Pragmatic Engineer). A Palantir só fazia PMs a partir de quem tinha provado valor como FDE (Qureshi, via resultado de busca, Abstract).
- Fundadores: "more ex-Palantir founders than there are ex-Googlers in each YC batch" (Qureshi, Lido). Ramp espera permanência de "2-4 years" antes de muitos abrirem empresa (Leo Mehr, via Pragmatic, Lido).
- Escada: Ramp usa a mesma escada de engenharia de software (Pragmatic). Anthropic já tem Staff FDE e gerente de FDE (vagas lidas e resultados de busca). OpenAI tem "Deployment Lead" e "Manager, FDE" (resultados de busca, Abstract).
- Lacuna: nenhum dado de onde FDEs da onda 2025 estão dois anos depois; é cedo.

**Relatos de quem exerce:**

**[Rennan Silva, "De arquiteto a FDE: como está sendo meu dia a dia aplicando Spec Driven Development com Kiro"](https://www.linkedin.com/pulse/de-arquiteto-fde-como-est%C3%A1-sendo-meu-dia-aplicando-spec-rennan-silva-o610f), LinkedIn, 11/12/2026. Relato de praticante, opinião, **cerca de um mês no papel** (começou em novembro). Lido.**
- Antes: arquiteto/tech lead, "programei pouco nos últimos 6 anos" (Terraform, esteiras, automações).
- Dia a dia: perto do negócio; boa parte do dia em reuniões com negócio, refinamento de regras, demonstrações, conversas com infraestrutura e segurança, pedidos de acesso. A IA acelerou a escrita de código, mas a complexidade "mudou de lugar" para requisito, contexto, revisão e testes.
- Processo com Kiro (*spec-driven*): requisitos em formato EARS com ID e origem; ADRs; tarefas pequenas ligadas a requisitos e testes; *steering* (regras que o agente lê sempre); *hooks*; nada avança sem aprovação humana. Claude Code como apoio na revisão. Exemplo: achou uma trigger no banco num desenho gerado pela IA e transformou em regra global "o banco guarda tabelas, chaves e índices; nada de triggers, funções ou views com comportamento."
- "Contexto é o novo gargalo: se não está escrito, para o agente não existe." "A IA acelera, mas não decide por você."
- Para arquitetos, chance de "voltar a construir". Lacuna que ele mesmo aponta: design de interface.
- Uso no artigo: ilustra a tese de que o FDE "mora no problema" e de que a IA desloca o trabalho para requisito e contexto. Limites: um mês, um relato, sem dizer empresa nem se o que aprende volta ao produto. Não generalizar.

**Nabeel Qureshi** (seção 1): o relato mais rico de FDE na Palantir, de 2015 a 2023.

**Pragmatic Engineer, mar. 2026** (seção 3 e acima): dois engenheiros decepcionados com o papel; o autor diz que entrevistas na OpenAI e na Ramp confirmaram a descrição original.

**Não lidos:** [Het Trivedi, "What I Learned As A Forward Deployed Engineer Working At An AI Startup"](https://medium.com/@het.trivedi05/what-i-learned-as-a-forward-deployed-engineer-working-at-an-ai-startup-6046e0c7e1fe) (Medium, Baseten, desde jan. 2024; HTTP 403); [Insight Partners, "A day in the life: How four companies run FDE motions"](https://www.insightpartners.com/?p=28590); [PostHog, "WTF is a forward deployed engineer?"](https://posthog.com/blog/forward-deployed-engineer); post no Blind "Forward deployed engineer worst job so far" (anônimo, não usar).

## 6. Brasil

**Vagas com o título no Brasil (consultadas em 11/12/2026; status de abertura não confirmado em todas):**

- **[Getnet (grupo Santander), "Forward Deployed Engineer | FDE Nation"](https://job-boards.eu.greenhouse.io/fdeaihardcore/jobs/5047574101).** São Paulo ou Porto Alegre, híbrido. Oficial (vaga). Lido. Empresa brasileira; **FDE interno**: entra no time interno de AI Engineering e atua em "missions across different business areas". O "cliente" é a própria área de negócio. Dono do problema "from understanding the problem to designing the architecture, building, and delivering"; "accountability for outcomes, not just code".
- **[CI&T, "Senior Forward Deployed Engineer (AI & Data), Brazil"](https://jobs.lever.co/ciandt/a9eb53d3-23e1-4a4d-8b54-09eaecb881bb).** Remoto. Oficial (vaga). Lido. Consultoria brasileira; atende "a global enterprise client": descoberta, RAG e agentes em Databricks/Azure, APIs e front em React e .NET do cliente; inglês fluente obrigatório; sem faixa.
- **[CI&T, "Principal FDE"](https://jobs.lever.co/ciandt/d8b6d150-edcf-4eca-a7ee-27a1676632b6).** Remoto. Oficial (vaga). Lido. Liderar modernização de legado, inclusive stored procedures e "legacy Microsoft IE5 HTCs and DHTML architectures", com ferramentas de IA (Cursor). **Análise:** é o exemplo mais claro do título aplicado a trabalho clássico de consultoria (modernização de sistema de cliente), sem produto próprio para onde o aprendizado volte.
- **CI&T, "Master FDE (React/.NET)"** ([link](https://jobs.lever.co/ciandt/d9139f32-6ba9-4d1d-878b-16c4b5be092c)). Abstract.
- **Estrangeiras com vaga em São Paulo ou remota no Brasil** (Abstract, resultados de busca): Google Cloud (FDE Gen AI, inglês e português, set. 2026), Taktile, Brex ("Forward Deployed Agent Builder"), Clara (LatAm), Handoff (SP, híbrido), WSO2 (Associate FDE, SP), McKinsey/QuantumBlack (Senior e Principal FDE em SP; página não abriu), Databricks (remoto no Brasil), Accenture e Exadel (citadas pela Alura).
- Não foram encontradas vagas com o título em Nubank, iFood, Stone, Zup, Itaú, Hotmart ou CloudWalk (busca, não exaustiva).

**Textos em português:**
- [Distrito, "Forward deployed engineer (FDE): o que é e por que importa para a IA na empresa"](https://www.distrito.me/blog/forward-deployed-engineer), nov. 2026. Opinião/conteúdo de empresa. Lido. Sem dados do Brasil. "O consultor recomenda e entrega um plano"; o FDE "escreve código no ambiente do cliente". Ressalva útil: parte das vagas pode ser consultoria de implantação com outro nome; para quem compra, "o título diz pouco".
- [Alura, Daniel Nogueira, "O que é Forward Deployed Engineer (FDE) e como se tornar um"](https://www.alura.com.br/artigos/forward-deployed-engineer-fde), nov. (ano não informado; provável 2026). Conteúdo educacional. Lido. "Ainda não existe uma referência salarial pública e consolidada que represente especificamente o cargo de FDE no país." Só traz médias gerais de engenheiro de software (CAGED via Portal Salário: média R$ 14.630,60/mês em 2026; Levels.fyi: mediana R$ 15.570/mês).
- [Forbes Brasil, "Engenheiro de IA: o que faz, quanto ganha"](https://forbes.com.br/carreira/2026/02/engenheiro-de-ia-o-que-faz-quanto-ganha-profissao-mais-cresce-brasil/), fev. 2026. Imprensa. Abstract. Diz que o engenheiro de IA "evoluiu para" o FDE; cita Robert Half com R$ 19.500–27.100 para engenheiro de IA (não é faixa de FDE).
- [TI Inside, "Forward Deployed Engineer: hype ou peça-chave para colocar a IA em produção?"](https://tiinside.com.br/en/04/09/2026/forward-deployed-engineer-hype-ou-peca-chave-para-colocar-a-ia-em-producao/), set. 2026. Imprensa. Não lido (HTTP 403).
- [Databricks Brasil, "Forward deployed engineering: delivering business outcomes with AI"](https://www.databricks.com/br/blog/forward-deployed-engineering-delivering-business-outcomes-ai). Oficial. Não lido.

**Análise:** no Brasil o título aparece em três formas: (1) multinacional de IA ou nuvem contratando aqui o mesmo papel de fora; (2) consultoria (CI&T, Accenture, McKinsey) usando o título para alocação em cliente; (3) empresa usando FDE para dentro (Getnet), que é quase o "engenheiro de plataforma de IA embutido nas áreas". Nenhum dado de volume de vagas ou de salário específico de FDE no Brasil foi encontrado.

## Síntese para o artigo: papel novo ou nome novo?

- **Nome novo, sim, e desde a origem.** A Palantir renomeou engenheiros de soluções e integração em 2011 (a16z). O trabalho de engenheiro embutido no cliente existe pelo menos desde a SAP dos anos 1970 (Otter).
- **Papel com identidade própria, quando há laço com o produto.** Palantir (Foundry), OpenAI (Presence, voz para telecom) e as vagas da Anthropic e OpenAI descrevem o retorno ao produto e à pesquisa como parte do trabalho. É isso que nenhuma consultoria faz por desenho.
- **O que é de fato novo em 2025–2026:** quem contrata (laboratórios de modelo vendendo uma capacidade ainda instável, cujo limite precisa ser descoberto no cliente) e o fato de a IA mudar a própria economia do papel (custom de ~90% para ~50% segundo Jarvis; Rennan Silva dizendo que a complexidade "mudou de lugar" para requisito e contexto).
- **Para o leitor sênior/staff:** a versão Staff FDE da Anthropic descreve o trabalho de staff (decidir o que construir, revisar desenhos, destravar outros, falar com C-level), só que tendo o cliente como organização. Isso conecta com o resto da série.

## Lacunas e contrapontos

**O que parece moda ou marketing:**
- Os percentuais (800%, 1.165%, 729%, 1.000%) partem de bases pequenas, vêm de agregadores com métodos diferentes e são repetidos em cadeia por blogs de curso e recrutadoras. Nenhuma fonte primária do Indeed foi aberta; o WSJ não foi localizado. Usar no máximo um número, com fonte e janela, e a ressalva de que o total absoluto está na casa dos milhares.
- Faixas de remuneração total muito altas (US$ 600K a 1,2M) vêm de quem vende recrutamento ou curso de FDE. Usar só faixas de vagas oficiais.
- O próprio texto da a16z sobre títulos defende "title arbitrage" como estratégia: o nome foi criado para atrair talento a um trabalho de baixo prestígio. É marketing assumido.
- Consultorias (CI&T, Accenture, McKinsey) e áreas de *professional services* (Databricks) adotaram o título para trabalho que já faziam.

**O que parece mudança real:**
- Laboratórios (OpenAI, Anthropic) estruturaram times, escadas (Staff, Manager, Deployment Lead) e até empresas de serviço (Anthropic com Blackstone e outros, mai. 2026; "OpenAI Deployment Company", só em fontes secundárias, Abstract) em torno da implantação.
- Executivo da OpenAI diz que ~80% dos bloqueios são de implantação, não de modelo. É fala de quem vende o modelo, mas coincide com a a16z e a CRV.

**Contrapontos fortes:**
- A crítica de "Palantirização" (a16z, Andrusko) e a de contabilidade (Otter) vêm de investidores, não de engenheiros; falam da empresa, não da carreira de quem exerce. Para o leitor, a pergunta é outra: o que esse cargo faz com a minha trilha?
- O relato de Qureshi é de sobrevivente: a Palantir deu certo; não há relato equivalente de quem foi FDE em empresa que virou consultoria.
- O lado "papel novo" é sustentado quase todo por fontes oficiais das empresas que contratam (interesse em atrair candidatos).

**Lacunas:**
- Texto oficial "Dev versus Delta" da Palantir não abriu (403); data e autor desconhecidos.
- Desde quando existe o nome "Echo": nenhuma fonte.
- Contagem de FDEs por empresa: só a OpenAI tem número (via Business Insider, não verificado) e nenhuma série histórica.
- Para onde vão os FDEs da onda 2025: cedo demais; só há dados da Palantir e expectativas (Ramp).
- Brasil: sem volume de vagas, sem salário específico, sem relato além do de Rennan Silva (um mês no papel).
- Relatos de quem saiu do papel: só trechos (Pragmatic) e posts anônimos.

## Perguntas ao autor (antes do esqueleto)

1. Quer usar o relato de Rennan Silva nominalmente? Ele é público, mas tem um mês no papel; o artigo pode citá-lo como ilustração do deslocamento para requisito e contexto, sem tratá-lo como prova.
2. Já trabalhou ao lado de alguém com papel parecido (consultor embutido, engenheiro de implantação, time de serviços de fornecedor)? Um caso real anonimizado ajudaria na seção "como falha".
3. Ângulo de carreira: o artigo deve terminar com um teste para o leitor avaliar uma vaga de FDE (o que volta para o produto? quem decide o escopo? qual a escada?) ou ficar na análise do papel?
