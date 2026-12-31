# Dossiê — Série 25: Engenharia de Qualidade e Verificação na Era da IA

Série vinculada à Trilha 4 (`engenharia-e-arquitetura-era-ia`), posicionada logo após *Trabalhando com IA na Engenharia* (`ia-na-engenharia`) e antes de *Padrões de Agentes de IA* (`padroes-de-agentes-de-ia`).

## Pergunta central e tese

Na velocidade em que agentes de IA geram código, a qualidade não pode mais depender de uma fila humana de QA no fim do fluxo nem de revisão manual linha a linha. **A tese da série:** gerar código ficou barato; **verificar que o sistema preserva as leis do negócio sob carga, falha e concorrência** virou o verdadeiro gargalo — e, ao mesmo tempo, a IA tornou economicamente viável explorar cenários alternativos e casos de cauda longa que antes ficavam descobertos por parecerem pequenos demais para o negócio, reduzindo continuamente a margem para defeitos em produção.

## Roteiro da série (6 artigos)

1. **`singularidade-do-software-e-a-crise-da-verificacao`** (`S+`) — artigo introdutório-âncora: a singularidade do software (Boris Cherny, dez. 2026), o postmortem real da Anthropic (abr. 2026), a transformação da área tradicional de QA, o abismo 89% vs. 15% e o duplo papel da IA na qualidade (crise de verificação + cobertura de cenários de cauda longa).
2. **`armadilha-da-tautologia-oraculo-e-teste-de-mutacao`** (`S+`) — morte da cobertura de linhas como métrica, problema do oráculo, colusão agente-teste, separação arquitetural da suíte de aceite, teste de mutação e o caso ACH da Meta (set. 2025).
3. **`invariantes-e-testes-baseados-em-propriedades`** (`S+`) — cinco famílias de propriedades, redução automática (*shrinking*), modelo de referência simplificado para máquinas de estado e uso prático de `pgregory.net/rapid` em Go.
4. **`menos-mock-mais-realidade-contratos-e-ambientes-efemeros`** (`S+`) — por que *mocks* gerados por IA mentem, contêineres efêmeros reais (*Testcontainers*), contratos de fronteira (OpenAPI/Protobuf/Pact) e papel enxuto de testes ponta a ponta (E2E) na interface.
5. **`simulacao-deterministica-para-sistemas-concorrentes`** (`Staff`) — princípios de *Deterministic Simulation Testing* (TigerBeetle, Antithesis), controle de relógio/rede/aleatoriedade por semente e `testing/synctest` na biblioteca padrão do Go 1.25+.
6. **`qualidade-depois-do-deploy-trafego-sombra-sinteticos-e-reconciliacao`** (`Staff`) — tráfego sombra isolado (*shadow traffic*), jornadas sintéticas contínuas (*AWS Builders' Library*), reconciliação ativa de invariantes em produção e o volante "toda falha vira trava permanente".

## Fronteiras editoriais (zero repetição com o acervo)

- **Com a Série 7 (`ia-na-engenharia`):** `especificar-antes-de-gerar` cobre Given/When/Then e EARS; `o-caminho-triste` cobre as oito perguntas de exceção e introduz conceitos rápidos; `testes-como-rede-de-seguranca` trata o teste como sinal local do laço do agente (e o caso `reward hacking` do METR); `revisao-de-pr-na-era-da-ia-parte-1` e `parte-2` tratam o volume e o roteamento por risco de PR. Esta Série 25 **aprofunda a arquitetura de engenharia de qualidade** (oráculos isolados, mutação guiada, propriedades com `rapid`, `Testcontainers`, DST + `testing/synctest`, tráfego sombra e reconciliação ativa) e apenas aponta para a Série 7 sem repetir o básico.
- **Com a Série 10 (`entrega-segura-em-producao`):** `slo-e-error-budget-na-liberacao` cobre orçamentos de erro e ondas de canário; o Artigo 6 aqui foca nos **sensores de correção semântica pós-deploy** (comparação sombra, sintéticos transacionais e reconciliação de invariantes).
- **Com a Série 16 (`system-design-era-ia`):** *evals* para saídas probabilísticas de LLMs ficam lá (`degradacao-silenciosa-e-observabilidade` e o artigo de evals); aqui o foco é qualidade de **software e sistemas** construídos com apoio de IA.
- **Com a Série 24 (`modelagem-de-dominio-e-padroes-2027`):** `maquinas-de-estado-explicitas` e `contratos-primeiro-e-evolucao-compativel` cobrem a modelagem; aqui cobrimos a **verificação executável** dessas máquinas e contratos.

## Análise crítica das fontes

- **Conflito de interesse declarado:** Boris Cherny (Anthropic) e o postmortem de 23 de abril de 2026 vêm do próprio fabricante do Claude Code; o número "perto de 100% do código mergeado escrito por Claude" e "10–100x mais saída" refletem o ambiente interno de uma empresa de fronteira em IA, com infraestrutura própria e pouca burocracia de legado regulado — não se transferem diretamente para todo banco ou indústria. A confissão do bug de duas semanas e a análise do postmortem, porém, funcionam como contraprova honesta contra o otimismo ingênuo.
- **Limite do *World Quality Report 2025–26*:** Capgemini e Sogeti vendem consultoria de QA/QE; apenas a página pública e os destaques executivos foram acessados (`Abstract`), pois o PDF completo exige formulário. Usar apenas os números amplamente divulgados nos sumários públicos (`~89%` experimentando vs. `15%` escalados), deixando explícita a origem.
- **Meta ACH (set. 2025):** relato da própria Meta sobre escala e foco em conformidade de privacidade (FSE/EuroSTAR 2025); a força do conceito (mutação guiada por descrição de risco em vez de mutação cega) é aplicável mesmo em times menores sem infra de pesquisa da Meta.
- **Antithesis e TigerBeetle:** fornecedor comercial de simulação determinística e banco financeiro especializado. A técnica é sólida e verificável (inclusive reproduzível em menor escala no Go 1.25+ com `testing/synctest`), mas o custo de um hipervisor determinístico só se justifica em sistemas distribuídos/financeiros críticos — sempre aplicar o filtro "do tamanho do seu problema".
- **AWS Builders' Library (Clare Liguori, jun. 2020):** referência mais antiga mantida deliberadamente como **clássico fundacional** de pipelines *hands-off* com testes sintéticos contínuos e reversão automática, contrastando bem com o ritmo acelerado de 2026–2027.

## Referências verificadas

| Fonte | Selo |
|---|---|
| [Boris Cherny — *We are entering the software singularity* (21 dez. 2026)](https://borischerny.com/ai/2026/12/21/software-singularity.html) | **Lido** |
| [Anthropic — *An update on recent Claude Code quality reports* (23 abr. 2026)](https://www.anthropic.com/research/april-23-postmortem) | **Lido** |
| [METR — *Q4 2026 capability update* (20 nov. 2026, citado por Cherny)](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) | **HTTP 200** (citado via Cherny; não lido na íntegra neste dossiê) |
| [Capgemini & Sogeti — *World Quality Report 2025–26*](https://www.capgemini.com/in-en/mf_form/revamp-world-quality-report-2025-2026/) | **Abstract** (PDF sob formulário) |
| [Mark Harman (Engineering at Meta) — *LLMs Are the Key to Mutation Testing and Better Compliance* (30 set. 2025)](https://engineering.fb.com/2025/09/30/security/llms-are-the-key-to-mutation-testing-and-better-compliance/) | **Lido** |
| [`pgregory.net/rapid` (`v1.3.0`, mar. 2026)](https://pkg.go.dev/pgregory.net/rapid) | **Lido** |
| [Testcontainers — *What is Testcontainers, and why should you use it?*](https://testcontainers.com/guides/introducing-testcontainers/) | **Lido** |
| [Pact Docs — *How Pact works*](https://docs.pact.io/getting_started/how_pact_works) | **HTTP 200** (documentação oficial) |
| [Damien Neil (The Go Blog) — *Testing Time (and other asynchronicities)* (26 ago. 2025)](https://go.dev/blog/testing-time) | **Lido** |
| [Go Standard Library — `testing/synctest` (Go 1.25+)](https://pkg.go.dev/testing/synctest) | **Lido** |
| [TigerBeetle Docs — *Safety*](https://docs.tigerbeetle.com/concepts/safety/) | **Lido** |
| [Antithesis Docs — *How Antithesis works*](https://antithesis.com/docs/introduction/how_antithesis_works/) | **Lido** |
| [Clare Liguori (AWS Builders' Library) — *Automating safe, hands-off deployments* (jun. 2020)](https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments) | **Lido** |
| [PostgreSQL 19 Documentation — *22.3. Template Databases*](https://www.postgresql.org/docs/current/manage-ag-templatedbs.html) | **Lido** |
| [Go Documentation — *Go Fuzzing*](https://go.dev/doc/security/fuzz/) | **Lido** |
| [Martin Fowler — *Test Double* (taxonomia de Gerard Meszaros, jan. 2006)](https://martinfowler.com/bliki/TestDouble.html) | **Lido** (clássico fundacional) |
| [Antithesis Docs — *Sometimes Assertions*](https://antithesis.com/docs/best_practices/sometimes_assertions/) | **Lido** |
| [FoundationDB — *SIGMOD 2021 Paper*](https://www.foundationdb.org/files/fdb-paper.pdf) | **HTTP 200** (citado como contexto histórico de DST) |
| [Valentina Jemuović — *2027 Direction* (Optivem Journal, 30 dez. 2026)](https://journal.optivem.com/p/2027-direction) | **Lido** (parte pública completa; séries pagas não lidas) — ordem de ROI (*pipeline* → cobertura do legado pelas bordas → *ATDD* em novas funcionalidades) e descontinuação de *TDD in Legacy Code* pré-IA; ressalva crítica: testes de aceitação provam o que foi pedido, não substituem oráculo real no legado nem camadas 2 a 6 contra efeitos colaterais. |
