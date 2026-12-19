# Dossiê: Política para times, contexto compartilhado como ativo

Série 7, último item (Staff). Pesquisa em 19 de dezembro de 2026. Artigo: `src/content/blog/politica-para-times.mdx`.

Escopo: o que padronizar na organização e o que deixar com cada time (quem decide, como a política evolui, como não vira burocracia); medir o efeito da IA sem métrica de vaidade; pôr o custo de tokens na conta. Fecha a série amarrando à tese (erro barato de detectar e de desfazer) e ao mapa de habilidades. O que os irmãos já ensinam (formato e precedência dos arquivos de contexto, travas na CI, permissões e segredos, revisão por risco, mecânica de orçamento e gateway de modelos) entra por link, não repetido.

## Fontes externas

| Fonte | Uso no artigo | Marca | Limite |
|---|---|---|---|
| DORA, [State of AI-assisted Software Development 2025](https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf) (v. 2025.2), Google Cloud | Sumário executivo (IA como amplificador; 90% usam IA, mais de 80% acham que ganharam produtividade, 30% confiam pouco ou nada no código gerado; vazão sobe e instabilidade continua subindo); capítulo do modelo de capacidades de IA (15 candidatas, 7 com interação; postura clara e comunicada mede clareza e conhecimento, não conteúdo; entrevistas: falta de clareza leva a uso conservador demais ou permissivo demais; lotes pequenos reduzem o ganho de eficácia individual e aumentam o de produto; "a eficácia individual não deveria ser buscada como objetivo em si"; foco no usuário: sem ele, a adoção piora o desempenho do time; plataforma: mais atrito, hipótese de barrar uso indevido); capítulo de plataforma (cautela para não padronizar demais práticas, ferramentas e métodos de IA); capítulo de métricas (dados autodeclarados e de log, os dois com viés; PDCA); metodologia (questionário de 13 de junho a 21 de julho de 2025, recrutamento orgânico mais painel, quatro fluxos sorteados, um deles o de capacidades de IA; nota 20: "falamos em comparações, não em efeitos"). Definição de taxa de retrabalho e distribuições autodeclaradas | Lido (texto extraído do PDF oficial: sumário executivo, capítulo do modelo de capacidades, trecho de plataforma, capítulo de métricas, início da metodologia e notas do capítulo de resultados) | Questionário, autodeclarado, correlacional; os autores escrevem "proven to amplify" no sumário e "comparações, não efeitos" na metodologia; patrocinado por empresas (página de patrocinadores no próprio relatório) e publicado pelo Google, que vende IA. O modelo de capacidades vem de um dos quatro fluxos sorteados, logo de uma parte dos quase 5 mil respondentes. Sem tamanho de efeito legível no texto extraído (só faixas "pequeno, médio, grande") |
| Storer e DeBellis, [Introducing DORA's inaugural AI Capabilities Model](https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model), set. 2025 | Link de entrada para o modelo | Lido (dossiê do mapa; conferido contra o relatório) | Post de divulgação |
| DORA, [guia das métricas](https://dora.dev/guides/dora-metrics/), atualizado em 5 de janeiro de 2026 | Cinco métricas e definições (taxa de falha de mudança; taxa de retrabalho de deploy); armadilhas: métrica como meta (Goodhart), uma métrica só, comparar aplicações diferentes, competir entre times, medir em vez de melhorar | Lido (página conferida em 19/12/2026) | Guia de quem criou as métricas |
| Anthropic, [preços da API](https://platform.claude.com/docs/en/about-claude/pricing), conferido em 19/12/2026 | Opus 5.5: US$ 4 entrada, US$ 5 gravação no cache de 5 min, US$ 0,20 leitura do cache, US$ 20 saída por milhão; Sonnet 5.5: US$ 2, 2,50, 0,10, 10. Janela de 1 milhão a preço padrão nos modelos 4.6 em diante (exceto Haiku 5.5). Tokenizador dos modelos 4.7 em diante gera cerca de 30% mais tokens para o mesmo texto. Recomendação de comparar custo por tarefa concluída | Lido | Preço de tabela; contrato e desconto mudam o número |
| OpenAI, [preços da API](https://developers.openai.com/api/docs/pricing), conferido em 19/12/2026 | gpt-6.3-astra: US$ 8 entrada, US$ 0,40 entrada em cache, US$ 10 gravação de 30 min, US$ 40 saída; acima de 272 mil tokens de entrada, tarifa longa (US$ 16 e US$ 60) para a requisição inteira. gpt-6.2-sol: US$ 2, 0,10, 2,50, 10 (longo: 4 e 15) | Lido (linhas da tabela copiadas por ferramenta de leitura; a página não tem data) | Lido por ferramenta que resume a página; os valores foram pedidos literalmente duas vezes e bateram |
| Anthropic, [Manage costs effectively](https://code.claude.com/docs/en/costs) (Claude Code), conferido em 19/12/2026 | Média de cerca de US$ 13 por desenvolvedor por dia ativo e US$ 150 a 250 por mês em implantações corporativas, abaixo de US$ 30 por dia para 90% dos usuários; times de agentes usam cerca de 7 vezes mais tokens em modo de plano; raciocínio estendido cobrado como saída; sessão longa e cache frio depois de pausa encarecem; painel do Console mostra "gasto e linhas aceitas por membro"; recomenda piloto pequeno para linha de base | Lido | Fornecedor falando do próprio produto; média sem método publicado |
| Faros AI, [The AI Productivity Paradox Report 2025](https://www.faros.ai/blog/ai-productivity-paradox-report-2025), jul. 2025 | Cada time comparado consigo mesmo entre os trimestres de menor e de maior adoção: +98% PRs mergeados, +91% tempo de revisão, PR 154% maior, +9% bugs por desenvolvedor; no nível da empresa, sem correlação significativa com vazão ou qualidade | Lido (dossiê `00-referencias.md`, seção 4) | Fornecedor de métricas; correlação |
| METR, [Task Substitution and Uplift](https://metr.org/blog/2026-05-08-task-substitution-and-uplift/), mai. 2026 | "Tarefas Cadillac": feitas só porque ficaram baratas; a alocação de tempo segue o ganho percebido | Lido (dossiê `00-referencias.md`, seção 15) | Argumento teórico, sem dado novo |
| METR [2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) e [2026](https://metr.org/blog/2026-02-24-uplift-update/) | Só por remissão, como descritos nos irmãos (percepção contra medida; página de 2025 marcada como desatualizada) | Lido (dossiês dos irmãos) | Ver irmãos |
| Atlassian State of DevEx 2026, [cobertura da InfoQ](https://infoq.com/news/2026/10/atlassian-devex-2026) | 60% dizem que uso de IA é tratado como sinal de produtividade; só 42% dos líderes dizem ter métrica para separar ganho real de atividade | Lido (cobertura; dossiê `com-calma-e-atencao.md`) | Fornecedor, autodeclarado |
| Spotify, tempo até o décimo PR | Só por link ao irmão `engenharia-de-plataforma-enxuta` | Lido (dossiê da série de plataforma) | Sem amostra nem comparação |

## Fontes internas

- Irmãos lidos para não repetir: `contexto-como-produto` (hierarquia por pasta, dono do arquivo), `contexto-apodrece` (precedência por ferramenta, dono por camada, "o que precisa vencer, imponha"), `contexto-e-codigo-executavel` (inventário, permissões, ciclo de vida), `da-prosa-a-maquina` (escada da prosa à CI), `revisao-de-pr-na-era-da-ia-parte-2` (regra por caminho, taxa de escape, amostragem), `com-calma-e-atencao` (conversa com quem cobra produção), `um-jeito-de-trabalhar-examinado` (registrar o que escapou), `governanca-no-pipeline-e-finops` (exceção com prazo, orçamento por time, limites de gasto, gateway, chave de produção separada), `engenharia-de-plataforma-enxuta` (métricas de vaidade em plataforma, DORA 2025 sobre plataforma).

## O que ficou de fora, e por quê

- Ranking de ferramentas e modelos: envelhece em meses (mesma decisão do mapa).
- Frameworks SPACE e DevEx em detalhe: o irmão de plataforma já cita; aqui só a ideia de juntar medida de log e de percepção.
- Números de produtividade de fornecedores de ferramenta (DX, GitHub): sem leitura na fonte nesta rodada.
- Salário ou custo-hora de engenheiro: sem fonte que sirva a todos os mercados; o artigo ensina a conta com a variável.

## Análise crítica

1. O achado mais útil do DORA para uma política é metodológico e pouco citado: a capacidade "postura clara e comunicada" mede se as pessoas sabem qual é a regra, não qual é a regra. Isso sustenta a tese de padronizar pouco e comunicar bem; não sustenta nenhum conteúdo específico de política.
2. O próprio relatório se contradiz no tom: "proven" no sumário, "comparações, não efeitos" na metodologia. O artigo usa o segundo registro.
3. Sobre custo, o número da fatura é pequeno perto do custo que não aparece nela (revisão, retrabalho), mas o artigo não tem fonte para o custo-hora; usa Faros (tempo de revisão) como sinal e ensina a conta com variável.
4. A comparação de preço por token entre fornecedores engana: tokenizadores diferentes e regras de contexto longo diferentes. A unidade honesta é custo por tarefa concluída que não voltou.

## Contas do artigo (refeitas na revisão de 19/12/2026)

Perfil hipotético da tarefa: 40 chamadas × 60 mil tokens = 2,4 M de entrada; 90% do cache = 2,16 M lidos; 0,24 M novos gravados; 40 × 1.500 = 60 mil de saída. Preços por milhão. Na Anthropic, gravação de 5 minutos; na OpenAI, a coluna "30m write" (a página não define as colunas de escrita; o artigo diz isso).

- Opus 5.5: 0,24 × 5 = 1,20; 2,16 × 0,20 = 0,432; 0,06 × 20 = 1,20; total US$ 2,832.
- Opus 5.5 com gravação de 1 h (US$ 8, TTL que aparece no exemplo de `/usage` do Claude Code): 0,24 × 8 = 1,92 + 0,432 + 1,20 = US$ 3,552.
- Opus 5.5 sem cache: 2,4 × 4 = 9,60 + 1,20 = US$ 10,80 (3,8 vezes).
- Sonnet 5.5: 0,24 × 2,5 = 0,60; 2,16 × 0,10 = 0,216; 0,06 × 10 = 0,60; total US$ 1,416.
- gpt-6.3-astra: 0,24 × 10 = 2,40; 2,16 × 0,40 = 0,864; 0,06 × 40 = 2,40; total US$ 5,664.
- gpt-6.2-sol: 0,60 + 0,216 + 0,60 = US$ 1,416.
- Volume: 5 tarefas por pessoa por dia, 21 dias úteis.
  - 5 pessoas: 525 tarefas → 525 × 1,416 = US$ 743; 525 × 2,832 = US$ 1.487.
  - 20 pessoas: 2.100 tarefas → US$ 2.974 (Sonnet) e US$ 5.947 (Opus).
  - 50 pessoas: 5.250 tarefas → US$ 7.434 e US$ 14.868.
  - 500 pessoas: 52.500 tarefas → US$ 74.340 e US$ 148.680.
- Comparação com a média do fornecedor: 20 × US$ 150 a 250 = US$ 3.000 a 5.000 por mês.
- Limiar da revisão: a tarefa mais cara da tabela custa US$ 5,66; dez minutos de revisão superam isso se a hora custar mais que 6 × 5,66 = US$ 33,96, arredondado para US$ 35 no texto.
- A tabela supõe a mesma contagem de tokens em todos os modelos; o texto avisa que, por causa dos tokenizadores, ela mede sensibilidade ao preço, não ranking.
