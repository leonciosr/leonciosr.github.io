# Dossiê: Como decidir, o plano de recuperação de uma página (série 19, item 14)

Artigo: `src/content/blog/como-decidir-o-plano-de-recuperacao.mdx` (rascunho, 19/12/2026).

Pergunta central: que perguntas, com número e dono, levam do "precisamos de multi-região?" a um plano que o negócio entende e o time consegue testar?

Tese: o plano que serve no dia cabe numa página porque registra decisões, não arquitetura; cada linha tem número, dono, preço e a data do ensaio que a provou, e a linha sem os quatro é desejo, dito na página. "Precisamos de multi-região?" sai no fim, como consequência; para muitos produtos e capacidades a resposta é "não, ainda", com os sinais que reabrem a pergunta.

Fronteiras: artigo de fechamento, sem técnica nova. Cada pergunta da página remete ao irmão que a aprofunda (itens 1 a 13). A página preenchida usa só números já publicados nos irmãos; os únicos elementos novos são de decisão (critério de troca com espera de 5 minutos, espera zero na semana da Black Friday, delegação ao comandante de plantão, linhas abertas com prazo), todos marcados como parte do exemplo hipotético.

## Fontes

Selos: **Lido** (página aberta e lida nas partes usadas; as frases no artigo são paráfrases, sem aspas); **Abstract** (só busca); **Não lido**; **Lido (série)** (lido e registrado em outro dossiê desta série ou em artigo irmão, não relido nesta rodada).

| Tema | Fonte | O que foi usado | Selo |
|---|---|---|---|
| Plano conciso e executável por quem não o conhece; sete passos; critérios de ativação; revisão | NIST, [SP 800-34 Rev. 1](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf), maio de 2010 (texto extraído do PDF com `pdftotext`) | Sete passos (política, BIA, controles preventivos, estratégias, plano, teste/treino/exercício, manutenção); "Plans should be clear, concise, and easy to implement in an emergency"; direções para "personnel unfamiliar with the plan or the systems"; critério de ativação inclui "Expected duration of the outage lasting longer than the RTO"; "the designated authority should activate the plan"; revisão em frequência definida pela organização "or whenever significant changes occur", listas de contato mais frequentes. Busca não achou Rev. 2 (página CSRC lista a Rev. 1 como atual). | Lido |
| Continuidade em instituições financeiras | Banco Central, [Resolução CMN nº 4.557/2017](https://normativos.bcb.gov.br/Lists/Normativos/Attachments/50344/Res_4557_v13_P.pdf), texto consolidado v13 (extraído com `pdftotext`) | Art. 2º: S1 a S4 seguem os arts. 5º a 60 (S5 tem estrutura simplificada, art. 3º); art. 1º, parágrafo único (desde 1º/1/2025, Res. 5.194): exclui instituições de pagamento, consórcios, corretoras e distribuidoras; art. 20: BIA com processos críticos e efeitos da interrupção, estratégias, planos com procedimentos e prazos estimados de reinício e recuperação e ações de comunicação, testes e revisões com periodicidade adequada; § 1º serviços de terceiros; § 2º resultados nos relatórios gerenciais. | Lido |
| Nuvem no setor financeiro | Resolução CMN 4.893 e 5.274 | Só remissão aos artigos `brasil-onde-o-dado-pode-morar` e `rpo-e-rto-por-capacidade`. | Lido (série) |
| Plano de DR no Azure | Microsoft, [RE:09 Architecture strategies for disaster recovery](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery), atualizado em 20/08/2026 | Faixas de criticidade; "DR activation criteria"; limites que separam desastre de incidente pelo impacto no usuário e no negócio; donos para declarar o desastre, operar, comunicar, retrospectiva; revisão "ideally every six months"; plano, scripts e credenciais acessíveis em queda regional, cópia offline ou impressa; failback separado. | Lido |
| Automação, papéis e parada | AWS, [REL13-BP05 Automate recovery](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp05.html) | Decidir quais falhas se recuperam sozinhas e quais exigem pessoa; antipadrão: automação que inicia recuperação com risco alto de perda de dado; mecanismo de parada ("andon cord or a big red button"); papéis, autoridade de decisão e condições de início; não depender do site primário. | Lido |
| Teste | AWS, [REL13-BP03](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp03.html) | Poucos caminhos de recuperação, testados com frequência, inclusive em produção; resultados que não voltam aos runbooks como antipadrão. Só em "Para aprofundar". | Lido |
| Três motivos para multi-região | AWS, [Multi-Region Fundamentals](https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-multi-region-fundamentals/aws-multi-region-fundamentals.html), John Formento | "Most AWS users can achieve their resilience objectives for a workload in a single Region"; três motivos (recuperação com tempo limitado, soberania, desempenho); mal construída, a disponibilidade pode diminuir. | Lido |
| Plano de DR no Google Cloud | [DR planning guide](https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide) | "Make each task in your DR plan consist of one or more concrete, unambiguous commands or actions"; recuperação de ponta a ponta; testar regularmente. Data de atualização não exibida. | Lido |
| Comandante do incidente | Google, [SRE Book, Managing Incidents](https://sre.google/sre-book/managing-incidents/) | O comandante "holds the high-level state about the incident"; passagem explícita do posto na troca de turno; condições escritas para declarar incidente. | Lido |
| ISO 22301 | ISO 22301:2019 e Amd 1:2024 (mudança climática), pela busca (BSI, SIS, iso.org) | Só a existência, o ano e a emenda; página da ISO recusou (403). O artigo diz que nada se apoia no texto da norma. | Abstract |
| Preços do Region switch e do Resilience Hub | [ARC pricing](https://aws.amazon.com/application-recovery-controller/pricing/), [Resilience Hub pricing](https://aws.amazon.com/resilience-hub/pricing/) | US$ 70 por plano por mês; US$ 15 por aplicação ou serviço por mês (dezembro de 2026). Números dos irmãos `plano-de-controle-que-cai-junto` e `game-day-e-teste-de-recuperacao`. | Lido (série) |
| Números do cenário | Irmãos da série (itens 1 a 13) | Reserva morna US$ 645/mês; reserva da Black Friday ≈ US$ 110/ano; cópias US$ 230/mês; folga por zona US$ 570/mês; reserva quente +US$ 475/mês; quatro máquinas reservadas US$ 476/mês; R$ 43 mil/ano do degrau; hora parada R$ 570 (comum) e R$ 11 mil (pico) de margem; ensaios de junho (9 min, cauda estourou), agosto (9 min, cauda de 6), setembro (38 min; 11 detectar, 9 decidir; 3 canário; 41 pedidos em 2 h); registro de intenção Virgínia, Ohio, Oregon; raio 5% por 10 min; célula piloto R$ 6,2 mil/mês; 20 h/ano de mesa e 128 h/ano de trocas. | Lido (série) |

## Contas feitas para o artigo

- Infraestrutura da página: 645 + 230 + 570 = US$ 1.445/mês; × 12 = 17.340, + 110 = ≈ US$ 17.450/ano; × 5,50 ≈ R$ 96 mil.
- Parte multi-região: 645 × 12 + 110 ≈ US$ 7.850/ano ≈ R$ 43 mil (igual à escada). Menos da metade de 1.445/mês.
- Equilíbrio do degrau: 43.000 ÷ 570 ≈ 75 horas comuns por ano; 43.000 ÷ 11.000 ≈ 3,9 horas de pico.
- Gente: 20 h (mesa) + 128 h (trocas) ≈ 150 h/ano.

## Decisões de redação

- O cenário dos irmãos é a **varejista online**, não um SaaS (o pedido do coordenador falava em SaaS); o artigo segue os irmãos.
- Tempo da cena: fim da revisão de `como-planos-de-recuperacao-falham`, antes do ensaio de outubro. O resultado de outubro não é inventado; a página o trata como próximo ensaio e decisão condicionada.
- Reaplicação do registro de intenção (parte 2 marcou ensaio): sem resultado publicado nos irmãos; entra como linha aberta "sem resultado nesta página".
- Pilot light de acompanhamento e nota fiscal: os irmãos não registram ensaio; a página os lê como backup até prova, pela regra da escada.
- Delegação da troca e assinatura do "fornecedor não coberto" ficam pendentes na página e são assinadas pelo diretor-geral no fechamento.
- Sem experiência do autor (DR e multi-região: nenhuma); opinião só como "na minha leitura" e "eu faria".

## Análise crítica

- As referências convergem no esqueleto (BIA, estratégia, plano, teste, revisão, comunicação, terceiros); o que nenhuma obriga é a linha carregar número, dono, preço e evidência juntos. Essa é a contribuição do artigo, apresentada como leitura do autor.
- O NIST põe controles preventivos antes das estratégias de recuperação, o que sustenta "uma região bem feita antes de duas" com fonte normativa, e não só com a AWS.
- O critério de ativação do NIST (duração esperada maior que o RTO) transforma "parece grave" em pergunta com número; é a ponte entre RTO e decisão humana, a parcela que o ensaio de setembro mostrou maior.
- Risco do artigo: a página preenchida é longa para "uma página". O texto assume que "uma página" é densidade de decisão (uma folha frente e verso), não contagem literal; vale o autor julgar.
- Limite: ISO 22301 não lida; NIST de 2010 sem revisão nova encontrada; Resolução 4.557 lida no consolidado v13 sem conferir data da versão.

## No laboratório

Nenhuma confirmação própria nesta rodada (o artigo não traz afirmação técnica nova que peça medição).

## Decisões da revisão (rodada 1)

Nota 7 (Fidelidade 1, Estrutura 1, Voz 1). Aplicado:

- **CPF:** o CPF dos compradores continua no banco do pedido e atravessa com a réplica; só o CPF do log de aplicação foi retirado (irmão do Brasil).
- **Porta 4:** Azure tem segunda região no Rio com acesso restrito; Oracle tem duas (São Paulo e Vinhedo).
- **Dinheiro com recorte explícito:** reserva viva (645 × 12 + 110 = US$ 7.850/ano) ≈ 45% de US$ 17.450/ano; somando a replicação dos backups para a Virgínia (≈ US$ 120/mês, do irmão de backup), ≈ 53%. O resto (folga por zona, cofre) protege dentro de São Paulo.
- **Frequências** removidas (descrição, tese, pergunta 6, pergunta 1 com o aviso de recorte de casos noticiados, tipologia dos três planos como leitura minha).
- **Donos como papéis** nomeados; nenhum time na coluna de quem assina.
- **Numeração única:** blocos da página usam o número das dez perguntas; o diagrama fala em "portas".
- **Página enxugada:** sem blocos de Ensaios e Revisão (viraram cabeçalho e coluna "Último ensaio"); "uma página" definida como folha frente e verso, com anexos por link. Ficou com ~1.150 palavras contadas, a maior parte em células de tabela; ver discordância abaixo.
- **Gatilhos** com número e quem observa; regras de bolso declaradas como minhas.
- **Glosas** para registro de intenção, pagamento sintético, reconciliação, plano de controle, orçamento de erro, lease, onda de funcionários.
- **Soma do relógio:** 5 + 5 + 18 = 28 min (18 min da decisão a 95%, setembro); substituto chamado só após 5 min levaria a 33; por isso comandante e substituto são chamados juntos. Espera zero na semana do pico é decisão deste exemplo.
- **Repetições** cortadas ("degrau sem ensaio vale o de baixo", "20 dos 38", "dinheiro não encurta detectar e decidir").
- **Linha nova:** rotina de reaplicação do registro de intenção, com o ensaio que a parte 2 deixou marcado.

Discordância parcial: a meta de 600 a 700 palavras para a página. Com sete capacidades, seis cenários e nove linhas abertas, cortar mais tiraria colunas (dono, último ensaio) que são o argumento do artigo. Uma folha frente e verso comporta as quatro tabelas.

## Decisões da revisão (rodada 2)

Nota 8. Aplicadas as 7 obrigatórias e as BAIXA: a varejista passa pelas cinco portas (sim condicionado a cofre restaurado, delegação assinada e ensaio de outubro); "evento raro" trocado por "evento que não consegue medir"; critério de troca com "mais da metade das tentativas" e "o mesmo teste passa na Virgínia" (igual a `failover-de-trafego`); gatilho do orçamento de erro apagado; gatilhos com "número ou evento"; "diretor financeiro"; delegação de quem responde pela empresa; líder de plataforma dono da página e do calendário; glosas de RTO/RPO, reserva morna, pilot light, fora do voto (definição da parte 2), não gracioso (definição do `game-day`), cauda; "retrospectivas de incidente"; custo da página; versão de início de outubro; "página" definida na tese; SRE como marco e depois da 4.557; "uns 75"; porta 4 reescrita. Blocos 6 e Preço enxugados em prosa, sem mexer nas colunas; cópias marcadas como piso; os 18 min como "uma medição só".
