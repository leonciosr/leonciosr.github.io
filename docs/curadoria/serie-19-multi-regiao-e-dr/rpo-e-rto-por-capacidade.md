# Dossiê: Disponibilidade é decisão de produto, RPO e RTO por capacidade

Artigo: `src/content/blog/rpo-e-rto-por-capacidade.mdx` (série "Multi-região e recuperação de desastre", item 1, S+). Pesquisa em 19/12/2026. Complementa a seção 1 do mapa `00-referencias.md`.

Selos: **Lido** (texto aberto e lido nas partes usadas; via ferramenta com resumidor, salvo indicação), **Abstract** (só busca ou fonte secundária), **Não lido**.

## Fontes

| Tema | Fonte | O que sustenta no artigo | Selo |
|---|---|---|---|
| Definições, anti-padrões, faixas, dependências, dado derivado, pico, quem decide | [AWS REL13-BP01](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html) | RTO/RPO; "can tolerate a long RTO but a short RPO, or the reverse"; impacto não linear; "zero downtime or zero data loss are often unachievable and always expensive"; dependências para baixo e para cima; dado derivado; objetivos mais rígidos no pico; negócio e técnico "must agree" | Lido |
| Fluxos, criticidade, dono de processo, dependências compartilhadas, custo | [Azure WAF RE:02](https://learn.microsoft.com/en-us/azure/well-architected/reliability/identify-flows) (atualizado 21/08/2026) | Catálogo de fluxos; alta/média/baixa; "process owner"; documentar identidade, rede, mensageria; stakeholders entendem o aumento de custo; revisar criticidade | Lido |
| Metas, SLO x SLA, tabela de noves, recuperação não testada sem SLA | [Azure WAF RE:04](https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics) (atualizado 21/08/2026) | 43,2 min/mês para 99,9%; oficinas com negócio; exemplo Contoso: SLO composto 99,45%, SLA 99,9% fixado por jurídico e financeiro; fluxos não testados não deveriam ter SLA garantido | Lido |
| Política por tipo de interrupção, zero | [AWS Resilience Hub, resiliency policies](https://docs.aws.amazon.com/resilience-hub/latest/userguide/resiliency-policies.html) | RTO/RPO por software, hardware, zona, região; faixas; zero resulta em "Policy breached" | Lido |
| Preço do Resilience Hub | [Pricing](https://aws.amazon.com/resilience-hub/pricing/) | US$ 15 por aplicação/mês, 6 meses grátis para 3 aplicações; modelo novo (28/05/2026) US$ 15 por serviço/mês. Região e data da tabela não exibidas | Lido |
| Custo marginal, orçamento de erro, fatores | [SRE Book cap. 3](https://sre.google/sre-book/embracing-risk/) | "may cost 100x more"; orçamento de erro por trimestre | Lido |
| MTD, RTO < MTD, RPO fora do MTD | [NIST SP 800-34 Rev. 1](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf), mai/2010 (atualizado 11/11/2010) | Definições lidas no PDF inteiro (extraído com pdftotext): "Because the RTO must ensure that the MTD is not exceeded, the RTO must normally be shorter than the MTD"; "Unlike RTO, RPO is not considered as part of MTD" | Lido (status "ainda vigente": página do CSRC lista como Final, sem revisão nova visível) |
| Nome ISO (MTPD) | Busca (fontes secundárias) | Equivalente ISO do MTD | Abstract |
| Google Cloud 12/06/2025 | [Incidente ow5i3PPK96RduMcb1SsW](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW) | Início 10:51 PDT; primeiro aviso ~1 h depois; status caiu junto | Lido |
| Atlassian 2022 | [PIR, Sri Viswanath, 29/04/2022](https://www.atlassian.com/blog/it-teams/post-incident-review-april-2022-outage) | "we missed our RTO but met our RPO"; RPO de 1 h; 5 min de perda máx. (exceto 57 clientes); 883 sites, 775 clientes; 05 a 18/04; sem capacidade de restaurar lote grande. O valor do RTO não é informado | Lido |
| GitHub 2018 | [Post-incident analysis, 30/10/2018](https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/) | 43 s; escritas não replicadas; "prioritize data integrity over site usability and time to recovery"; 24h11min | Lido |
| Resend 2024 | [Incident report, 22/02/2024](https://www.resend.com/blog/incident-report-for-february-21-2024) | 05:01 a 17:05 UTC; "Create redundancy to preserve sending function even during a database outage." | Lido |
| Bacen | [Resolução CMN 4.893/2021](https://www.bcb.gov.br/content/about/legislation_norms_docs/CMN_Resolution_No_4,893_2021.pdf) (versão em inglês do BCB, PDF extraído) | Art. 19 e 20: continuidade de negócios; art. 20, II: prazo para reinício ou normalização; testes de continuidade com cenários | Lido (versão em inglês; texto consolidado em português não conferido) |
| Bacen, alteração | [Resolução CMN 5.274/2025](https://www.legisweb.com.br/legislacao/?id=488277), 18/12/2025 (espelho do DOU) | Relatório anual com resultados de testes de continuidade; isolamento do ambiente Pix; adaptação até 01/03/2026 | Lido (espelho, não o DOU) |
| ANPD | [Resolução CD/ANPD nº 15/2024](https://www.legisweb.com.br/legislacao/?id=458235) (espelho do DOU) | Incidente inclui violação de disponibilidade; 3 dias úteis | Lido (espelho; mesmo espelho usado em `lgpd-na-arquitetura-real-parte-2`) |

## Análise crítica

- Os guias de 2026 (REL13-BP01 reescrito e Azure RE:02/RE:04) já convergem no método por fluxo e com negócio na mesa; o que nenhum deles diz com clareza é que **a classificação só economiza se a infraestrutura separa as capacidades**. A AWS lista o conflito com dependências como anti-padrão, mas não tira a consequência de custo. Essa é a contribuição própria do artigo (análise própria).
- O MTD do NIST é de 2010 e vem do mundo de continuidade de negócios, mas é o único lugar que explica por que o RTO precisa ser menor que o tolerável (tempo de reprocessar). Usado como marco, dito no texto.
- A conta de custo de hora parada é hipotética e de propósito: números agregados de mercado ("custo médio de downtime por minuto") são médias de pesquisas com metodologia fraca e não ajudam ninguém a decidir. Não foram usados.
- Bacen e ANPD ficam no nível "existe regra"; nenhuma interpretação de aplicabilidade.
- Casos: nenhum relato usa a expressão "por capacidade"; os três foram lidos pelo ângulo de número sem cenário (Atlassian), decisão de RPO contra RTO tomada no incidente (GitHub) e capacidade principal presa à secundária (Resend).

## Revisão 1 (19/12/2026): correções aplicadas

- **Atlassian:** a "uma hora" do PIR é o **RPO** ("We met our Recovery Point Objective (RPO) of one hour"); o valor do RTO não é publicado, só que foi perdido. Texto corrigido. Caso rotulado como marco (2022), assim como o GitHub (2018).
- **NIST:** o MTD é aceito pelo "system owner/authorizing official", não pelo dono do processo de negócio; texto ajustado à definição lida.
- **Herança x modo degradado:** o banco só herda os 15 min do pagamento porque, no exemplo, o modo degradado grava nele; se o pedido degradado tiver caminho próprio, o banco herda as 2 h do modo pleno. Texto, passo 3 e parágrafo depois do diagrama dizem isso (análise própria).
- **Tabela:** degraus revistos para ficarem depois do RTO (regra explicitada também para o modo degradado); cenário declarado (máquina, zona, serviço; região fora).
- **Conta do checkout:** os US$ 1.270/mês são do agendador de cobranças de `simulacao-comentada` (preços de dezembro de 2026), usados só como ordem de grandeza; a região em espera só cobre perda de região. Pico: ~20× (10× movimento, ninguém voltando: 10 × 5.707 × 20% ≈ R$ 11,4 mil).
- "Conflito típico" e "um terço" marcados como leitura/regra própria, sem fonte.

## Revisão 2 (19/12/2026)

- Cenários separados: a tabela vale para máquina, zona ou serviço; erro lógico (restauração do banco) e perda de região são linhas à parte da assinatura.
- RTO pleno justificado linha a linha pelo segundo degrau (quando o modo degradado passa a custar caro); análise própria, números hipotéticos.
- Exemplo do MTD alinhado à linha da nota fiscal (tolera 6 h, 2 h de fila, RTO 4 h).
- Resilience Hub, modelo novo: US$ 15 por serviço/mês de base; US$ 0,10 por recurso acima de 150 por avaliação; complemento opcional de US$ 10 por serviço/mês (Automated Dependency Assessment). Página de preços lida em 19/12/2026.
- Custo de região em espera dito como piso (o número emprestado é de um produto menor).
