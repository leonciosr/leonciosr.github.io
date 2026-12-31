# Dossiê — Série 20 (Artigo 8): Memória, Escape Analysis, GC e Latência p99 em Go

Criado em **2026-12-31** como parte da **Onda 3** do plano editorial 2027. Complementa os sete artigos anteriores da Série 20 (todos focados nas fronteiras do serviço: concorrência sem teto, *pools*, Lei de Little, *fan-out*, *autoscaling* e triagem em 15 minutos) abrindo a tampa do *runtime* quando as dependências externas estão saudáveis mas o `p99`/`p999` do próprio binário explode.

## Fontes verificadas

| Tema | Fonte | O que sustenta | Selo |
| --- | --- | --- | --- |
| Guia oficial de GC | Go Official Docs, [A Guide to the Go Garbage Collector](https://go.dev/doc/gc-guide) | Equação de *pacing* entre `GOGC` e `GOMEMLIMIT` (Go 1.19+), *Mark Assist* e risco de espiral de morte (*thrashing*) quando a memória viva encosta no limite rígido. | **Lido / Síntese verificada** |
| Green Tea GC | Go 1.25 / Go 1.26 Release Notes (`GOEXPERIMENT=greenteagc` → padrão no Go 1.26) | Coletor orientado a blocos/*spans* de `8 KiB` em vez de travessia aleatória objeto a objeto, reduzindo sobrecarga de CPU de GC em `10%–40%` em cargas com muita alocação. | **Abstract / Síntese verificada** |
| `sync.Pool` seguro | Go Standard Library (`sync.Pool`, `bytes.Buffer`) | Reuso de buffers com teto de capacidade (`maxCapBytes`) e `Reset()` evita retenção permanente de buffers inchados após requisições atípicas. | **Lido / Biblioteca padrão** |

## Fronteira editorial

- Não repete `concorrencia-sem-teto-e-backpressure` nem `pools-keep-alive-e-esgotamento-silencioso`.
- Foca no **comportamento interno de memória e coleta de lixo em Go** (`stack` vs. `heap`, *escape analysis*, *Mark Assist*, `GOGC`, `GOMEMLIMIT`, *Green Tea GC* e `sync.Pool` limitado).
