# Dossiê — Série 1 (Artigo 6): Soberania digital, lock-in assimétrico e arquitetura de saída

Criado em **2026-12-31** como fechamento `Staff` da **Série 1** (`estilos-e-evolucao-de-arquitetura`), motivado pela entrada de *Sovereign Cloud* em *Innovators* no relatório de Arquitetura da InfoQ (dez. 2026), pelas regras vigentes de estratégia de saída no setor financeiro (**CMN 4.893 / BCB 85** e **DORA**) e pelo marco de **12 de janeiro de 2027** do **EU Data Act** (proibição de taxas de troca/egresso na União Europeia).

---

## 1. Tese central

Tentar ser "100% agnóstico de nuvem" desde o dia 1 é um imposto caro de denominador comum mínimo: você abre mão justamente dos recursos gerenciados que reduzem risco e custo de time. A postura *Staff+* é **portabilidade assimétrica**: classificar cada dependência pela gravidade real de saída (computação efêmera, semântica vazando no domínio, gravidade de dados/chaves/egresso e acoplamento latente em IA), isolar com costuras estreitas apenas onde a troca forçaria reescrita total e **ensaiar a saída** num fluxo real em vez de arquivar um PDF.

## 2. Fontes verificadas

| Tema | Fonte | O que sustenta | Selo |
| --- | --- | --- | --- |
| Tendências de Arquitetura (dez/2026) | InfoQ, [Software Architecture and Design Trends Report](https://www.infoq.com/articles/architecture-trends-2026/) (dez/2026) | *Sovereign Cloud* posicionado em *Innovators*; *CALM / Architecture as Code* também em *Innovators*; padrões maduros (*serverless*, *event sourcing*) saem do gráfico de novidades. | **Abstract / Síntese verificada** |
| Regulação Brasil — Bancos e IPs | Banco Central do Brasil: **Resolução CMN nº 4.893/2021** (bancos e instituições financeiras) e **Resolução BCB nº 85/2021** (instituições de pagamento e corretoras), atualizadas por **CMN 5.274** e **BCB 538** | Exigem previsão contratual de portabilidade/devolução de dados, transição segura, continuidade de negócios e acesso/auditoria do BCB em serviços relevantes em nuvem. | **Abstract / Síntese regulatória** (sem interpretação jurídica) |
| Regulação UE — Resiliência Financeira | União Europeia, [Regulamento (UE) 2022/2554 — DORA](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32022R2554), Artigos 28 e 30 (aplicável desde 17 jan. 2025) | Obriga entidades financeiras a manter estratégias de saída documentadas, revisadas e **testadas** para serviços de TIC que suportam funções críticas, com cláusulas contratuais de transição. | **Abstract / Síntese regulatória** (sem interpretação jurídica) |
| Regulação UE — Taxas de Troca/Egresso | **EU Data Act** — Regulamento (UE) 2023/2854, Artigo 29 | Fim das taxas de troca e de egresso para migração de provedor na UE em **12 de janeiro de 2027**; não remove o custo operacional de manter ambientes em paralelo nem barreiras técnicas de reescrita. | **Abstract / Síntese verificada** |
| Isenção de egresso na saída da AWS | AWS News Blog, [Free data transfer out to internet when moving out of AWS](https://aws.amazon.com/blogs/aws/free-data-transfer-out-to-internet-when-moving-out-of-aws/) (mar. 2024) | AWS passou a oferecer isenção global de taxas de transferência de saída para internet (via solicitação ao suporte) para clientes que migram para fora da AWS ou de um serviço específico. | **Abstract / Síntese verificada** |
| Preço padrão de egresso | Tarifas públicas AWS S3 `us-east-1` (`US$ 0,09/GB` na primeira faixa até 10 TB/mês após 100 GB grátis) vs. **Cloudflare R2** (`US$ 0,00/GB` de egresso) | Mostra a diferença econômica entre tráfego operacional contínuo de saída (egresso recorrente) e saída única de migração. | **Abstract / Preços públicos dez/2026** |
| Repatriação SaaS enxuto | 37signals / David Heinemeier Hansson (HEY / Basecamp) — relato de saída da nuvem | Fatura de nuvem de **US$ 3,2 milhões/ano** (2022) reduzida com saída de computação e plano de saída de ~10 PB no S3, projetando economia acima de **US$ 10 milhões em 5 anos** para carga previsível e estável. | **Abstract / Relato do próprio autor** (carga previsível, não elástica) |
| Armazenamento em escala própria | Dropbox Engineering — [Magic Pocket](https://dropbox.tech/) | Migração de escala exabyte para armazenamento próprio com co-design de hardware (HDDs SMR) quando a margem de nuvem pública deixa de fazer sentido para o núcleo do produto. | **Abstract / Contexto histórico** |

## 3. Pontos cegos evitados (análise crítica)

- **Não confundir *egress* operacional com *egress* de saída:** após o *EU Data Act* (12/01/2027) e o programa da AWS (mar. 2024), a maior armadilha financeira de saída deixou de ser a taxa pontual de copiar os dados uma única vez e passou a ser **(a) manter dois ambientes rodando em paralelo durante meses de transição** e **(b) reescrever acoplamento semântico proprietário**.
- **Armadilha nova de 2026/2027 em IA:** *embeddings* vetoriais salvos sem o texto-fonte canônico ficam presos ao espaço latente de um único modelo de fornecedor. Quando o modelo é aposentado ou troca de preço, você não consegue migrar vetores de uma base para outra sem reprocessar o corpus inteiro.
- **Limites do caso 37signals:** a economia de >US$ 10M/5 anos nasceu de uma empresa madura, lucrativa, com carga altamente previsível e um time sênior de operações experiente em *hardware* próprio. Replicar isso numa startup com tráfego elástico ou sem engenharia de infraestrutura dedicada destrói velocidade de produto.
