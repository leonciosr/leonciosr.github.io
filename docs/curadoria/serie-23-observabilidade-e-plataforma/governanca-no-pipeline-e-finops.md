# Dossiê: Governança que roda no pipeline: regras automáticas e FinOps sem comitê (série 23, artigo 6)

Complementa a seção "5 e 6" de `00-referencias.md`. Pesquisa em **19 de dezembro de 2026**. "Lido" = página aberta e lida; "Abstract" = só resultado de busca ou resumo de terceiro.

## 1. Escopo e pergunta central

Como o contrato mínimo de todo serviço (definido em `engenharia-de-plataforma-enxuta`) vira verificação automática que vale para dezenas de times e pipelines, sem virar fila de aprovação, e como custo (nuvem e tokens de IA) entra no mesmo fluxo?

**Fronteiras:**
- Escada prosa → lint → hook → CI, fitness function, catraca, falso positivo e desligamento local, no nível do repositório → `da-prosa-a-maquina` (série 7). Só link.
- Verificação de assinatura na admissão, OIDC sem curinga, cadeia de suprimentos → `confianca-zero-entre-servicos` (série 22). Aqui só como cláusula do contrato.
- Catraca em migração → `migracoes-em-massa-com-ast-codemods-e-agentes` (série 21). Link.
- Trava de rótulos de métrica e showback de telemetria → `fatura-de-observabilidade-cardinalidade-e-amostragem` (promessa cumprida: a trava vira cláusula "telemetria padrão").
- Orçamento de tokens como requisito de produto, gateway e roteamento de modelos → série 16 (itens ainda sem slug). Aqui só o ângulo de alocação e teto por time.

## 2. Tese

Governança que funciona é o contrato transformado em poucas verificações em duas portas (PR e admissão, esta última pegando quem saiu do caminho pavimentado), que nascem como aviso com data para virar bloqueio e convivem com exceções que vencem. Custo é mais uma cláusula: estimado no PR, atribuído por time, mostrado antes de cobrado. Mede-se pelo que deixa passar rápido.

## 3. Fontes

| Fonte | O que sustenta | Selo |
|---|---|---|
| OPA, [nota dos criadores](https://www.openpolicyagent.org/blog/note-from-teemu-tim-and-torin-to-the-open-policy-agent-community-2dbbfe494371) (20/8/2025) | Criadores do OPA e parte da Styra foram para a Apple; governança e licença sem mudança; OPA segue graduado na CNCF. Não diz que a Apple "comprou" a Styra | Lido |
| OPA, [anúncio da 1.0](https://www.openpolicyagent.org/blog/announcing-opa-1-0-a-new-standard-for-policy-as-code-a6d8427ee828) (20/12/2024) | Rego v1 como padrão | Lido |
| Conftest, [site](https://www.conftest.dev/), [opções](https://www.conftest.dev/options/), [exceções](https://www.conftest.dev/exceptions/) | Formatos lidos; `warn` não falha (só com `--fail-on-warn`); exceção é regra Rego, sem vencimento | Lido |
| Gatekeeper, [violations](https://open-policy-agent.github.io/gatekeeper/website/docs/violations/), [enforcement points](https://open-policy-agent.github.io/gatekeeper/website/docs/enforcement-points), [audit](https://open-policy-agent.github.io/gatekeeper/website/docs/audit/) | `deny`/`dryrun`/`warn`; ações por ponto (webhook, gator, audit, VAP); auditoria a cada 60 s | Lido |
| CNCF, [graduação do Kyverno](https://www.cncf.io/announcements/2026/03/24/cloud-native-computing-foundation-announces-kyvernos-graduation/) (24/3/2026) | Graduado; citação do LinkedIn (230+ clusters, 20 mil admissões/min, não usada no artigo por ser citação sem método) | Lido |
| Kyverno, [upgrading](https://kyverno.io/docs/installation/upgrading/), [1.17 na CNCF](https://www.cncf.io/blog/2026/02/18/announcing-kyverno-1-17/), [1.14](https://main.kyverno.io/blog/2025/04/25/announcing-kyverno-release-1.14), [exceptions](https://kyverno.io/docs/exceptions/) | 1.20 não executa mais ClusterPolicy/Policy/exceção antiga (depreciados na 1.17); ValidatingPolicy/ImageValidatingPolicy desde a 1.14; PolicyException desligada por padrão e sem vencimento | Lido |
| CNCF blog, [Temporary policy exceptions with Kyverno](https://www.cncf.io/blog/2023/03/01/temporary-policy-exceptions-in-kubernetes-with-kyverno/) (1/3/2023) | Padrão de exceção temporária via política de limpeza (hoje sobre tipos legados) | Lido |
| Kubernetes, [ValidatingAdmissionPolicy](https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/) | Estável desde 1.30; `Deny`/`Warn`/`Audit`; `failurePolicy: Fail` padrão | Lido |
| HashiCorp, [policy sets](https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement/manage-policy-sets), [preços](https://www.hashicorp.com/en/pricing); IBM, [conclusão da compra](https://newsroom.ibm.com/2025-02-27-ibm-completes-acquisition-of-hashicorp,-creates-comprehensive,-end-to-end-hybrid-cloud-platform) | Níveis advisory/soft/hard; Standard US$ 0,47 por recurso/mês; IBM desde 27/2/2025. A página de planos se contradiz sobre política no plano Free (não usado) | Lido |
| Checkov, [CLI](https://www.checkov.io/2.Basics/CLI%20Command%20Reference.html), [supressão](https://www.checkov.io/2.Basics/Suppressing%20and%20Skipping%20Policies.html) | `--soft-fail`, linha de base, comentário de supressão com motivo opcional | Lido |
| Block, [Kube-Policies](https://developer.squareup.com/blog/kube-policies-guardrails-for-apps-running-in-kubernetes) (28/1/2025) | Caso 1 | Lido |
| Nirmata, [Chase UK com Kyverno](https://nirmata.com/2026/10/22/how-chase-uk-made-kubernetes-audit-ready-with-kyverno/) (22/10/2026) | Caso 2 (blog de fornecedor, resumo de palestra KubeCon EU 2026) | Lido |
| Jetstack, [webhook que derrubou cluster](https://jetstack-website.pages.dev/blog/gke-webhook-outage) (5/9/2019, espelho) | Modo de falha 1, marco fora do recorte | Lido |
| InfoQ, [Architectural Governance at AI Speed](https://www.infoq.com/articles/architectural-governance-ai-speed/) (26/3/2026) | "Governance that lives outside the delivery pipeline will be bypassed"; sem números | Lido |
| Thoughtworks Radar, [Continuous compliance](https://www.thoughtworks.com/radar/techniques/continuous-compliance) | Adopt em nov/2025 | Lido |
| FinOps Foundation, [Framework](https://www.finops.org/framework/), [revisão 2025](https://www.finops.org/insights/2025-finops-framework/), [revisão 2026](https://www.finops.org/insights/2026-finops-framework/), [Governance, Policy & Risk](https://www.finops.org/framework/capabilities/policy-governance/), [Invoicing & Chargeback](https://www.finops.org/framework/capabilities/invoicing-chargeback/), [Unit Economics](https://www.finops.org/framework/capabilities/unit-economics/) | Fases, domínios, renomeação para Governance, Policy & Risk (2026), maturidade do padrão de tags ao pipeline; showback e chargeback sem hierarquia de maturidade | Lido |
| [State of FinOps 2026](https://data.finops.org/) e [2025](https://data.finops.org/2025-report/) | 1.192 respondentes; 98% gerenciam IA (63% em 2025); estimativa pré-deploy é a 2ª capacidade mais pedida; em 2025, governança e política em escala como prioridade dos 12 meses seguintes | Lido |
| FOCUS [1.0](https://www.finops.org/insights/focus-1-0-available/), [1.5](https://www.finops.org/insights/introducing-focus-1-5/), [lista de adotantes](https://focus.finops.org/) | 1.0 em jun/2024; 1.5 (dez/2026) com AI Model Billing; OpenAI e Anthropic fora da lista | Lido (1.1 só Abstract) |
| FinOps Foundation, [FinOps for AI](https://www.finops.org/wg/finops-for-ai-overview/) (atualizado 2/12/2026) | Showback antes de chargeback; chave por time; métricas unitárias | Lido |
| Infracost, [docs](https://www.infracost.io/docs/), [preços](https://www.infracost.io/pricing/), [uso](https://www.infracost.io/docs/features/usage_based_resources/) | CI grátis até 1.000 execuções/mês; Cloud US$ 1.000/mês para 10 assentos; recursos por uso podem aparecer sem custo | Lido |
| AWS, [tag policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html), [tags exigidas no IaC](https://aws.amazon.com/about-aws/whats-new/2025/11/validate-enforce-required-tags-cloudformation-terraform-pulumi/) (20/11/2025), [ativação](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html), [backfill](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html), [Budgets preços](https://aws.amazon.com/aws-cost-management/aws-budgets/pricing/), [Budgets doc](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) | Recurso sem tag não é avaliado; backfill não etiqueta o passado; orçamentos de alerta grátis; ação US$ 0,10/dia após 2; dados até 3x/dia | Lido |
| Azure [tag policies](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-policies), [Cost Management](https://azure.microsoft.com/en-us/pricing/details/cost-management/); Google [billing pricing](https://cloud.google.com/billing/v1/pricing), [budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets) | Deny/modify; orçamentos grátis; orçamento de alerta não limita gasto | Lido |
| Anthropic, [workspaces](https://platform.claude.com/docs/en/manage-claude/workspaces), [rate limits](https://platform.claude.com/docs/en/api/rate-limits), [preços](https://platform.claude.com/docs/en/about-claude/pricing), [custos do Claude Code](https://code.claude.com/docs/en/costs) | Limite por workspace recusa requisições; Sonnet 5.5 US$ 2/10, Haiku 5.5 US$ 0,10/0,50 por milhão; ~US$ 13 por dia ativo | Lido |
| OpenAI, [spend limits](https://developers.openai.com/api/docs/guides/spend-limits) | Limites por organização, projeto e chave recusam (429); aplicação não instantânea | Lido (relatos de fórum de maio/2026 dizem que a interface só mostrava alertas: inconsistência não usada) |
| GitHub, [Copilot budgets](https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/budgets) | Orçamento por usuário sempre para; os demais só param com a opção ligada (desligada por padrão) | Lido |
| AWS, [Bedrock tags em inference profiles](https://aws.amazon.com/about-aws/whats-new/2024/11/amazon-bedrock-cost-allocation-tags-inference-profiles) (1/11/2024); Microsoft, [Foundry costs](https://learn.microsoft.com/en-us/azure/foundry/concepts/manage-costs) | Atribuição por tag; Azure: orçamento não bloqueia, bloqueio em prévia | Lido |
| LiteLLM, [team budgets](https://docs.litellm.ai/docs/proxy/team_budgets), [aviso de segurança](https://docs.litellm.ai/blog/security-update-march-2026) | Orçamento por time bloqueia; versões 1.82.7 e 1.82.8 ~40 min no PyPI (oficial); outras fontes falam em ~3 h | Lido |
| Uber, [Running a Software Factory Efficiently](https://www.uber.com/blog/efficient-software-factory/) (27/8/2026); VentureBeat, [Uber blew through its AI budget](https://venturebeat.com/infrastructure/uber-blew-through-its-ai-budget-then-dialed-back-context-and-reasoning-in-its-ai-coding-tools) (19/11/2026) | Caso 4 | Lido (a fala do CTO vem da VentureBeat citando The Information; o original pago não foi lido) |
| Duolingo, [reducing cloud spending](https://blog.duolingo.com/reducing-cloud-spending) (30/10/2024) e [FinOps](https://blog.duolingo.com/finops) (8/9/2025) | Caso 3 | Lido |
| Discord, [Cost attribution in Discord's API](https://discord.com/blog/cost-attribution-in-discords-api) (30/6/2026) | Custo por rota; alternativas descartadas | Lido |
| Netflix, *Cloud Efficiency at Netflix* (dez/2024) | Atribuição de custo a dono único ou rateio em recurso compartilhado; sem números nem showback/chargeback | Abstract (original deu 403, lido só em espelho); fora do artigo |
| Pinterest, palestra QCon (2022) | Aprovação de capacidade contornável; fora do recorte | Lido; fora do artigo |

## 4. Casos (6 perguntas)

### Caso 1. Block (2025)
1. **Limite:** retirada das Pod Security Policies; plataformas internas diversas demais. Sem número de escala além de ~1 ano em produção.
2. **Descartadas:** K-Rail, Gatekeeper, Kyverno ("none met all requirements"); camada própria sobre OPA.
3. **Preço:** mudar regra exige imagem nova; exceções lentas com várias aprovações.
4. **Prova:** monitorar → avisar → negar; mutação dry-run → patch; ambientes de menor risco primeiro.
5. **Depois:** plano de regras na CI, CLI e autoatendimento de exceções (ainda plano).
6. **Enxuto:** mesmas regras no PR, política nativa para o simples, exceção por autoatendimento desde o início.

### Caso 2. Chase UK (2021–2026), via blog de fornecedor
1. **Limite:** 4 regras em ~4 anos com Gatekeeper (falta de quem soubesse Rego); conformidade por planilha.
2. **Descartadas:** webhooks próprios e outros motores.
3. **Preço:** exceções revisadas no Git; separar fora de escopo de exceção nos relatórios.
4. **Prova:** 4 → 46 regras, ~50 clusters, 2.000 nós, admissão <20 ms; economia estimada de 7–8 meses de engenharia (sem método).
5. **Depois:** relatórios em Prometheus/Grafana; recomendação de bloquear desde o início.
6. **Enxuto:** escolher o motor pela linguagem que mais de uma pessoa mantém.

### Caso 3. Duolingo (2024–2025)
1. **Limite:** conta de milhões por ano; 2,1 bilhões de chamadas desnecessárias por dia.
2. **Descartada:** orçamento rígido ("stifle innovation").
3. **Preço:** time de FinOps de 5 pessoas; scripts de anomalia em 100+ serviços.
4. **Prova:** 20% de economia anualizada em poucos meses; TTL de cache 1 min → 1 h cortou >60% de um tráfego; pico de 10x em OpenAI revertido em horas.
5. **Depois:** cobertura estendida a OpenAI; granularidade horária.
6. **Enxuto:** relatório semanal por time e alerta de anomalia antes de qualquer regra.

### Caso 4. Uber (2026)
1. **Limite:** orçamento anual de IA consumido até abril (VentureBeat/The Information); definições de ferramentas MCP somando 50–70 mil tokens por turno.
2. **Alternativas/alavancas:** compactação em 400 mil tokens, esforço médio, subagentes em modelos baratos, ferramentas por código; orçamento por pessoa, não por ferramenta.
3. **Preço:** cache de 1 h mais caro (2x vs 1,25x); alguma qualidade trocada por custo.
4. **Prova:** modelo fixo de fevereiro a julho; decomposição em adoção, engajamento e carga.
5. **Depois:** requisições semanais 9,4x, custo por mil requisições ~34% abaixo do pico, gasto estável desde abril; próximos passos em roteamento dinâmico (cedo para avaliar).
6. **Enxuto:** limite por pessoa ou chave, custo visível na ferramenta, modelo barato padrão para subagentes, aprovação pelo gestor do time.

## 5. Análise crítica

1. **Quase não há relato público com números de rollout de política como código em empresa grande.** Netflix, Shopify, Stripe e similares não publicaram (a busca não achou, o que não prova inexistência). Os dois casos usados têm limites: Block sem números, Chase via fornecedor. O artigo diz isso nos próprios casos.
2. **Nenhum relato de primeira mão sobre estimativa de custo no PR** (sucesso ou fracasso). A recomendação de limiar é leitura minha, apoiada na documentação do Infracost e no State of FinOps (demanda, não resultado).
3. **Showback antes de chargeback** é recomendação da própria fundação para IA e prática implícita do Duolingo; não há caso público que compare os dois com dados.
4. **Datas de ferramenta mudam rápido:** Kyverno 1.20 tornou obsoleto quase todo tutorial de 2024–2025; o padrão de exceção temporária de 2023 depende de tipos que não rodam mais. Isso virou modo de falha no artigo.
5. **Inconsistência entre artigos (resolvida):** `confianca-zero-entre-servicos` dizia "cerca de 3 horas" para o LiteLLM; ajustado para os ~40 minutos do aviso oficial.

## 6. O que fica fora

- Regras de arquitetura no código (dependency-cruiser, ArchUnit): série 7.
- Evals como portão de liberação de modelos: série 16.
- Ferramentas comerciais de FinOps (CloudZero, Vantage etc.) e seus preços: sem leitura comparativa.
- Kubernetes 1.36 e MutatingAdmissionPolicy: mutação fora do escopo.
- Netflix e Pinterest: fontes antigas ou não lidas no original.

## Correções após a rodada 1 (19/12/2026)

Revisão independente (8/10, Fidelidade 1). Cada fato reconferido na fonte antes de aplicar:
- **Kyverno 1.20:** a página de upgrade diz que o Helm barra a atualização e lista os recursos antigos (seguir exige `upgrade.acknowledgeLegacyPoliciesNotEnforced=true`); por YAML, `ClusterPolicy`/`Policy` ficam `NotReady` com avisos. Modo de falha 3 reescrito ("o aviso existe, mas só ajuda quem o lê"); depreciações da 1.17 limitadas a `ClusterPolicy` e `CleanupPolicy`.
- **Claude Code:** a página de custos dá US$ 13 por dia ativo e US$ 150–250 por mês; o "7x" vale para colegas em modo de plano. A estimativa anterior (~US$ 6) veio de reportagem; tirada a causa "troca de modelo padrão".
- **LiteLLM:** aviso oficial, ~40 min até a quarentena, janela de exposição 10h39–16h00 UTC. Alinhado também em `confianca-zero-entre-servicos.mdx` (tabela e parágrafo "minutos ou horas, não dias"), com autorização do coordenador.
- **AWS Bedrock:** orçamento de custo de IA que bloqueia por SCP (conta de gestão, orçamento de conta, só Bedrock com todos os modelos, não para trabalho já iniciado) lido em `budgets-action-block-bedrock`. Azure: teto de tokens no gateway disponível, bloqueio por orçamento em prévia.
- **FinOps 2026:** categorias corrigidas (nuvem pública, SaaS, data center, plataformas de dados em nuvem, IA); "exatamente" virou "muito parecido".
- **HCP Terraform:** "a partir de" US$ 0,47; até cinco políticas no plano gratuito, citado como dito pela documentação; o framework nativo *Terraform policy* confirmado na página de policy enforcement.
- **Chase UK:** linha do tempo lida (2021: 4; 2023: 6; 2024: 30; 2025: 44; 2026: 46; plano 2027 "Unified time-bound policy exceptions"); o post diz "about four years", e o texto marca a contradição com a própria linha do tempo.
- **Block:** "inconvenient" (aprovação de duas equipes por ambiente), três estágios só para validação, avaliação "at the time": confirmados.
- **Duolingo:** "integrated cloud spending into our existing metrics ecosystem" confirmado; trecho mantido.
- **AWS tags:** "validated and/or enforced" confirmado; redação ajustada.
- Outros: cláusula de reversão explicada como fora da máquina; Jetstack com sonda de saúde e "webhook" no lugar de "política nativa"; limiares marcados como estimativa; MCP, DORA e Collector explicados; Uber com janela fev–ago e inferência marcada; preço de ferramentas comerciais de FinOps sem fonte trocado por "não comparei".
- Poda: recapitulação final, Discord, "Quando usar" e modos de falha 2 e 4 encurtados.

## Correções após a rodada 2 (19/12/2026)

Revisão 9/10 (Fidelidade 1). Reconferido na fonte:
- **Discord:** o post não fala em "validação"; a ressalva é que os números do texto são ilustrativos ("for illustrative purposes only"), os grupos de funcionalidade não pretendem cobrir todo o produto e o rateio depende da amostragem de CPU a 10 Hz. Benefício declarado: estimar melhor o custo de escalar uma funcionalidade. Texto corrigido.
- **Claude Code:** *teammates* são instâncias do Claude Code num time de agentes; o 7x vale quando rodam em modo de plano.
- **Uber:** o peso das definições MCP caiu com busca de ferramentas e resolução pela linha de comando (code mode é outra alavanca); a decomposição é adoção, engajamento, carga de entrada e carga de saída.
- Também: casos "três dos quatro" (Chase começa bloqueando), tese com dois pontos de bloqueio mais varredura, AWS Budgets "do terceiro em diante", erro de limite da Anthropic como erro de requisição no modo de falha 7, janela de 90 dias marcada como escolha do autor, jargões (PR, webhook, Helm, SBOM), tabela de porte encurtada com quebras de linha, frase da 1.17 tirada do mapa.
