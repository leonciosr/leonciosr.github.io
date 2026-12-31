# Dossiê — Série 1: Estilos e Evolução de Arquitetura

Criado em **2026-12-22** e aprofundado em **2026-12-26** (Onda A do plano de aprofundamento) para os cinco artigos da **Série 1** (`estilos-e-evolucao-de-arquitetura`), respeitando as fronteiras de [plano-editorial-onda-2-2027.md](../../plano-editorial-onda-2-2027.md):

1. `camadas-hexagonal-e-clean-sem-cerimonia` (`S+`)
2. `monolito-modular-fronteiras-e-testes` (`S+`)
3. `microsservicos-sem-monolito-distribuido` (`S+`)
4. `serverless-modelo-de-execucao-e-limites` (`S+`)
5. `como-escolher-o-estilo-de-arquitetura` (`Staff`)
6. `soberania-lock-in-assimetrico-e-estrategia-de-saida` (`Staff`, adicionado em 2026-12-31 — dossiê próprio em `06-soberania-lock-in-assimetrico-e-estrategia-de-saida.md`)

## Fronteiras aplicadas (Onda 2)
- `N-Layer`, Hexagonal e `Clean Architecture` fundidos num único artigo focado em direção de dependência e corte de cerimônia.
- Arquitetura orientada a eventos removida (coberta pela Série 9).
- `Strangler Fig` detalhada na Série 21 (`modernizacao-e-migracoes-em-escala`).
- `Serverless` focado no modelo de execução efêmera (a conta financeira fica em `gerenciado-autogerenciado-ou-serverless`, Série 15; pools de conexão em `pools-keep-alive-e-esgotamento-silencioso`).
- `Fitness functions` / governança contínua no pipeline linkadas à Série 23 (`governanca-no-pipeline-e-finops`).

## Fontes primárias verificadas (26/12/2026)

Selos: **Lido** (seção principal aberta e verificada diretamente), **Abstract** (só resumo), **Não lido**.

| Tema | Fonte | O que sustenta na série | Selo |
| --- | --- | --- | --- |
| Camadas | Martin Fowler, [Presentation Domain Data Layering](https://martinfowler.com/bliki/PresentationDomainDataLayering.html) (2015) | Separar apresentação, lógica de domínio e acesso a dados serve para **reduzir o escopo de atenção**, permitindo evoluir regra de negócio ignorando detalhes de interface e persistência. | **Lido** |
| Regra de dependência | Robert C. Martin, [The Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) (2012) | *The Dependency Rule*: código de círculos internos não pode mencionar nomes nem formatos de dados de frameworks externos; separa entidades (regras de negócio), casos de uso (fluxos da aplicação) e adaptadores de interface. | **Lido** |
| Visibilidade `internal/` no Go | Go Documentation, [Go 1.4 Release Notes — Internal packages](https://go.dev/doc/go1.4#internalpackages) | Pacotes sob um diretório `internal` só podem ser importados dentro da subárvore do diretório pai; regra imposta pelo próprio compilador `go` em qualquer repositório a partir do Go 1.5. | **Lido** |
| Monólito primeiro | Martin Fowler, [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) (2015) | Quase todos os casos bem-sucedidos de microsserviços começaram como um monolito que cresceu; sistemas iniciados como microsserviços do zero costumam pagar o *Microservice Premium* cedo demais e errar fronteiras enquanto o domínio ainda muda. | **Lido** |
| Lei de Conway | Martin Fowler, [Conway's Law](https://martinfowler.com/bliki/ConwaysLaw.html) (2022) | Formulação de Melvin Conway (1968): organizações produzem sistemas cuja estrutura copia a estrutura de comunicação delas; lutar contra essa dinâmica sem alinhar times costuma fracassar. | **Lido** |
| Ciclo de vida Lambda (2026) | AWS Lambda Developer Guide, [Understanding the Lambda execution environment lifecycle](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html) (conferido em dez/2026) | Fases de inicialização (`Init`), execução (`Invoke`) e **congelamento** do ambiente quando o runtime e extensões encerram sem eventos pendentes; `Event Functions` rodam até 30 minutos; `Durable Functions` até 1 ano com *checkpointing* e espera sem perder estado; `Lambda Managed Instances` suportam invocações concorrentes em infraestrutura do cliente. | **Lido** |
| Concorrência Lambda (2026) | AWS Lambda Developer Guide, [Understanding Lambda Event Function scaling](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html) (conferido em dez/2026) | Concorrência = requisições em voo simultâneas; no modelo padrão de *Event Function*, cada requisição concorrente exige uma instância separada do ambiente; cota regional padrão de `1.000` execuções simultâneas entre todas as funções da conta na região; controle por concorrência reservada e provisionada. | **Lido** |
| Contexto Shopify / Packwerk | Referência de ecossistema citada no acervo | Monolito modular em escala com fronteiras impostas por ferramenta estática. *(Página direta sofreu timeout/login wall em 26/12/2026 — não citar números específicos.)* | **Não lido** (não citar métricas) |
| Soberania e estratégia de saída (dez/2026) | InfoQ [Architecture Trends 2026](https://www.infoq.com/articles/architecture-trends-2026/), CMN 4.893 / BCB 85, [DORA (UE) 2022/2554](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32022R2554), EU Data Act (Art. 29, 12/01/2027), AWS Free DTO (mar. 2024), 37signals e Dropbox Magic Pocket | Detalhados em `06-soberania-lock-in-assimetrico-e-estrategia-de-saida.md`. | **Abstract / Síntese verificada** |
