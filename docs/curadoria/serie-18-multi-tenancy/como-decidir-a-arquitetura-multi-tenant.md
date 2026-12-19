# Dossiê: Como decidir a arquitetura multi-tenant (série 18, artigo 14)

Pesquisa de 19/12/2026. Complementa a seção 14 do `00-referencias.md`. Selos: **Lido** (texto aberto e lido nas partes usadas), **Abstract** (só trecho de busca, resumo ou leitura parcial), **Não lido**. **Lido (artigo X)**: fonte lida e registrada no dossiê de outro artigo da série; não relida aqui.

**Pergunta central:** com que perguntas e números escolher o modelo, em que ordem investir em isolamento, e quais sinais mandam revisar?

**Tese do artigo:** arquitetura multi-tenant é uma sequência de nove perguntas em ordem fixa, e a ordem vem do custo de mudar de ideia. As primeiras (fronteira, imposição, "onde mora" no catálogo, tenant na telemetria) são de mão única: custam dias no primeiro esquema e meses depois. As últimas (silo, célula, chave própria, banco dedicado) são de mão dupla: caras em qualquer momento, mas baratas de adicionar se as primeiras existem. Responder as primeiras cedo; adiar as últimas com o gatilho numérico escrito.

## Fontes de decisão (lidas nesta rodada)

| Tema | Fonte (link, autor, data) | O que diz (só o que foi usado) | Selo |
|---|---|---|---|
| Lista de decisões | [Multitenancy checklist on Azure](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/checklist), Vladimirskiy, Cherchyk e Downs, Microsoft, atualizada 16/11/2026 | Definir tenant, modelo de preço alinhado ao consumo, tiers, customização sem fork, modelos de tenancy por parte da solução, hospedagem; "Continuously test your isolation model"; "don't overengineer for unrealistic growth"; antipadrões de custo (precisão desnecessária, tempo real, monitoramento como cobrança) e de implantação (versão por tenant, configuração fixa no código, deploy manual); monitorar a saúde do sistema e de cada tenant. | Lido |
| Modelos | [Tenancy models for a multitenant solution](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/considerations/tenancy-models), John Downs, Microsoft, atualizada 16/11/2026 | "isn't only a technical decision. It's also a commercial decision"; "consider it a spectrum"; nível de isolamento por camada; definir tenant em B2B e B2C (famílias, grupos); exemplo do software jurídico com infraestrutura dedicada desde o início; vertical partitioning exige planejar a migração do compartilhado para o dedicado; "If a single tenant requires a specific infrastructure cost, 100 tenants probably require 100 times that cost"; modelos de hospedagem; "Avoid creating permanent product forks"; testar o isolamento qualquer que seja o modelo. | Lido |
| Stamps | [Deployment Stamps pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/deployment-stamp), Microsoft, atualizado 21/11/2026 | "deploy at least two stamps"; "moving tenants between stamps can be difficult"; não usar quando dá para escalar dentro de uma instância ou só alguns componentes precisam escalar; stamps contêm o raio de impacto, não são redundantes entre regiões por si. | Lido |
| Princípios | [SaaS Lens, general design principles](https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/general-design-principles.html), AWS (sem data na página; lente revisada em 04/04/2023, ver `00-referencias.md`) | "There's no one-size-fits-all SaaS architecture"; "Decompose each service based on its multi-tenant load and isolation profile"; "Bind user identity to tenant identity"; "Limit developer awareness of multi-tenant concepts"; "Measure the cost impact of individual tenants" (os do plano básico custam mais que os do premium?); "Create tenant-aware operational views". | Lido |
| Silo, pool, ponte | [SaaS Lens, silo, pool and bridge models](https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html), AWS | Ponte como modo misto; "The regulatory profile of a service's data and its noisy neighbor attributes might steer a microservice to a silo model"; silo ainda com identidade, onboarding e operação compartilhados. | Lido |
| Misto por plano | [SaaS Architecture Fundamentals, full stack silo and pool](https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/full-stack-silo-and-pool.html), AWS, 2022, marcado "for historical reference only" | Básico no pool, premium em silo; "isn't all that atypical"; silos "don't allow any one-off variation", mesma configuração e versão. O artigo cita como histórico, pela regra que continua valendo. | Lido |
| Células no GitLab | [Cells design document](https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/engineering/architecture/design-documents/cells/_index.md), GitLab, criado 07/09/2022, status "Ongoing" | Objetivo principal: aliviar o banco da célula legada com escala horizontal; "Organizations are the unit of isolation for all GitLab features and data"; célula como fronteira física que hospeda várias organizações; funcionalidades globais "strongly discouraged"; pendentes: usuário com organizações em células diferentes (depende de autenticação ainda não implantada) e mover organizações públicas (ainda não realista, por depender de recursos do mesmo cluster); iteração atual "Protocells". A página HTML do handbook só devolveu o menu; lido o markdown bruto do repositório. | Lido (markdown bruto) |

## Fontes reaproveitadas dos artigos irmãos (não relidas)

| Uso no artigo | Onde está a fonte | Selo |
|---|---|---|
| Custos do pool (≈ US$ 395), banco dedicado (≈ US$ 372), instância mínima (US$ 28 a 99), lista RDS us-east-1 de 18/12/2026 | `silo-pool-ou-ponte.md`, `isolar-dados-parte-2-schema-banco-cluster.md` | Lido (artigos 2 e 4) |
| Margens (77%, 64%, 67%, −86%), banco dedicado levando a rede a ~33% | `quanto-custa-cada-cliente` (laboratório próprio, valores hipotéticos) | Lido (artigo 8) |
| Gatilho de 20% a 25% de um recurso; incidente com limitador verde | `vizinho-barulhento` (análise própria do artigo) | Lido (artigo 6) |
| Observabilidade abaixo de US$ 10/mês; métricas de ~US$ 64 a 300 | `observabilidade-por-tenant` | Lido (artigo 9) |
| KMS: US$ 2.000 para 2.000 chaves, US$ 20 a 60 para duas dezenas | `entrar-e-sair-ciclo-de-vida-do-tenant`, `isolamento-por-conformidade` | Lido (artigos 10 e 12) |
| Shopify, quase 4× de diferença entre fatias (2021); Slack, troca da chave de espaço para canal; whitepaper AWS de células, migração desde o primeiro dia | `mover-um-tenant.md` | Lido (artigo 11) |
| "Físicos ou lógicos" (Banco Central) | `isolamento-por-conformidade.md` | Lido (artigo 12) |
| Cinco classes de falha, conferência do dono, mudança causadora fora da segurança | `como-o-isolamento-falha.md` | Lido (artigo 13) |

## Não lidas

| Fonte | Por que não | Selo |
|---|---|---|
| Página HTML do design doc de Cells no handbook | A ferramenta só extraiu o menu (229 mil caracteres de navegação); substituída pelo markdown bruto | Não lido (HTML) |
| Builders' Library (shuffle sharding, células) | Já usada nos artigos 6 e 11; não citada diretamente aqui | Lido (artigo 6) |

## No laboratório

Nenhuma conferência própria nesta rodada. As contas do artigo são somas e citações de contas feitas nos artigos irmãos; conferi à mão:
- 2.000 × US$ 28 ≈ US$ 56 mil por mês (instância dedicada mínima para todos), igual ao artigo 4.
- US$ 395 / 95 ≈ US$ 4,16 por cliente no pool (artigo 2: "pouco mais de US$ 4").
- 180 falhas em 30 mil ≈ 0,6% (artigo 9).

## Análise crítica

- Nenhuma fonte oficial dá **ordem** de decisão: AWS e Microsoft listam o que decidir, por pilar ou por princípio. A ordem por custo de reversão (mão única antes de mão dupla) é **análise própria**, apoiada em `decidir-sob-incerteza` e nos "fazer cedo" de cada artigo irmão.
- A Microsoft está mais viva que a AWS: checklist, modelos e stamps atualizados em novembro de 2026; os whitepapers da AWS estão marcados como históricos, e o SaaS Lens não mostra data por página. Citar a AWS pelos princípios, não por números.
- O GitLab é o caso atual de "fronteira introduzida em produção", com objetivo declarado de aliviar o banco da célula legada (não de corrigir uma fronteira errada, como o Slack). O documento é de desenho em andamento, não relato de resultado; o artigo cita só o que ele define, desencoraja e deixa pendente.
- Revisão (rodada 1): perguntas reordenadas pelo custo de reversão (1 a 4 de mão única; silo/pool/ponte em 8, porque consome as respostas de 2, 5, 6 e 7). Números reconferidos contra a premissa de origem: US$ 4 por cliente é do exemplo de 100 clientes; quatro células custam pelo menos 4 × US$ 395; métricas com teto US$ 64 a 300 (o < US$ 10 é eventos + contagem); quatro células isolam três quartos de um deploy ruim; o vizinho barulhento gerou quarenta chamados, não quarenta lojas; a rede está a caminho do banco próprio, e o congelamento de segundos só foi feito no laboratório do artigo 11.
- As estimativas de engenharia ("semanas", "alguns meses de uma pessoa") são somas de estimativas dos irmãos, todas sem medição; o artigo diz isso.
- A regra "subir de degrau quando dois sinais aparecerem na mesma direção no mesmo trimestre" é opinião minha, marcada no texto como tal; não tem fonte.
