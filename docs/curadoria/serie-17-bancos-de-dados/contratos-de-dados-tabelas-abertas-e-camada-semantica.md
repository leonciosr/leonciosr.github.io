# Dossiê — Série 17 (Novo Artigo `Staff`): Contratos de dados, tabelas abertas e camada semântica

Criado em **2026-12-31** para a **Série 17** (`bancos-de-dados`), posicionado logo após `transacional-ou-analitico`. Motivo: o relatório *InfoQ AI, ML and Data Engineering Trends Report* (out/2026) evidencia que a base de dados analíticos e a base de contexto/métricas de IA convergiram nos mesmos três pilares: **Contratos de Dados** (com observabilidade semântica), **formatos de tabela abertos (`Apache Iceberg`)** e **Camada Semântica governada**.

---

## 1. Tese central

O incidente mais destrutivo depois que você tira relatórios do banco principal não é um erro de sintaxe SQL que deixa o painel vermelho: é a **quebra semântica silenciosa na origem** — um campo que passa a gravar valor líquido onde gravava bruto, ou um novo status não mapeado. Com pipelines analíticos e agentes de IA bebendo da mesma água em 2027, um dado corrompido gera **ao mesmo tempo** erro no fechamento financeiro e *Context Pollution* (respostas inventadas com confiança) nos assistentes. A defesa estrutural exige três camadas separadas: **Contrato de Dados na borda do produtor**, **Tabelas Abertas (`Apache Iceberg`) desacoplando armazenamento de motor** e **Camada Semântica única** impedindo que humanos e agentes consultem tabelas físicas cruas por conta própria.

## 2. Fontes verificadas

| Tema | Fonte | O que sustenta | Selo |
| --- | --- | --- | --- |
| Especificação Apache Iceberg | Apache Software Foundation, [Iceberg Table Spec](https://iceberg.apache.org/spec/) | Hierarquia `Catalog → Metadata JSON → Manifest List → Manifest Files → Data Files (Parquet/ORC/Avro)`, *snapshots* imutáveis com isolamento ACID por *commit* atômico no catálogo, *time travel*, *hidden partitioning* e evolução de esquema por IDs inteiros imutáveis de coluna. HTTP 200 verificado em 31/12/2026. | **Abstract / Especificação oficial verificada** |
| Padrão aberto de Contratos de Dados | Bitol (Linux Foundation AI & Data), [Open Data Contract Standard (`ODCS`)](https://bitol-io.github.io/open-data-contract-standard/) | Formato aberto em YAML/JSON unindo esquema físico, semântica de negócio, regras de qualidade, SLAs de frescor, classificação de privacidade e propriedade entre produtor e consumidor. HTTP 200 verificado em 31/12/2026. | **Abstract / Especificação oficial verificada** |
| Tendências de Dados & IA (out/2026) | InfoQ, [AI, ML and Data Engineering Trends Report](https://www.infoq.com/articles/ai-ml-data-engineering-trends-2026) (out/2026) | *Lakehouses* abertos (`Iceberg`), *Data Contracts*, *Data Observability* e *Context/Knowledge Architecture* consolidados como fundação de dados confiável para análise e IA. | **Abstract / Síntese verificada** |
| Contratos na origem (prática) | Andrew Jones, *Driving Data Quality with Data Contracts* (conceito de contrato como interface de API para dados) | Tratar tabelas/eventos analíticos com o mesmo rigor de contrato e versionamento de uma API de produção, com validação automática no CI do produtor. | **Abstract / Referência de mercado** |
| Contraexemplo de alta taxa de `UPDATE` | Notion Engineering (já citado em `transacional-ou-analitico.mdx`, jul. 2024) | 90% de *updates* em 200 bilhões de linhas exigem cuidado específico com amplificação de escrita e arquivos de exclusão (*delete files*) em formatos de lago. | **Abstract / Já verificado no acervo** |

## 3. Pontos cegos evitados (análise crítica)

- **Contrato que valida só tipo físico:** validar que `amount_cents` continua sendo `BIGINT` não impede alguém de passar a subtrair desconto ou imposto ali dentro. Um contrato útil valida **invariantes semânticas entre colunas**, domínio fechado de estados, nulos inesperados, distribuição anômala e frescor.
- **Iceberg não é grátis operacionalmente:** ele resolve `Parquet` solto (concorrência, evolução de esquema e *time travel*), mas cobra **compactação periódica** contra explosão de arquivos pequenos (*small files*), expiração de *snapshots* e limpeza de arquivos órfãos (*orphan files*), além do custo de mesclar *delete files* na leitura (*merge-on-read*) em tabelas com muitos `UPDATE`/`DELETE`.
- **Colisão entre *time travel* e LGPD:** se um cliente pede exclusão definitiva de dados pessoais, apagar só no *snapshot* atual deixa os dados vivos nos *snapshots* históricos até o prazo de expiração. É preciso combinar pseudonimização/*crypto-shredding* ou expiração/reescrita explícita controlada.
- **Ilusão do `Text-to-SQL` direto no banco físico:** dar um conector `MCP` com `SELECT` livre sobre 60 tabelas normalizadas garante erros de *join*, fuso horário e competência contábil. A IA precisa consumir métricas e dimensões governadas numa **camada semântica** — e qualquer ferramenta SQL genérica deve ficar fechada para o caminho final de usuário.
