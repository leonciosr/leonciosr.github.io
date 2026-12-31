# Dossiê — Série 20 (Artigo 9): Contenção Interna, pprof, Continuous Profiling e Flight Recorder

Criado em **2026-12-31** como fechamento `Staff` da **Série 20** (Onda 3 do plano editorial 2027). Cobre o "tempo escuro" dentro do processo quando o OpenTelemetry mostra dependências rápidas mas a requisição leva centenas de milissegundos parada *off-CPU*.

## Fontes verificadas

| Tema | Fonte | O que sustenta | Selo |
| --- | --- | --- | --- |
| `GOMAXPROCS` ciente de contêiner | Go 1.25 Release Notes (`https://go.dev/doc/go1.25`) | Runtime lê limites de CPU de *cgroups* no Linux por padrão e ajusta `GOMAXPROCS` dinamicamente. | **Abstract / Síntese verificada** |
| `runtime/trace.FlightRecorder` | Go 1.25.6 local (`go doc runtime/trace.FlightRecorder`, `FlightRecorderConfig`) | API exata verificada: `FlightRecorderConfig{MinAge time.Duration, MaxBytes uint64}`, `NewFlightRecorder`, `Start()`, `Stop()`, `WriteTo(io.Writer)` — no máximo um *flight recorder* ativo por processo. | **Lido (stdlib Go 1.25.6 local)** |
| Diagnósticos e `pprof` | Go Docs (`https://go.dev/doc/diagnostics`, `runtime/pprof`) | Diferença entre perfis de CPU (`100 Hz`, só *on-CPU*), `allocs`, `inuse_space`, `mutex` (`SetMutexProfileFraction`), `block` e `goroutine`, e uso de `-diff_base`. | **Lido / Síntese verificada** |
| `eBPF` e *Continuous Profiling* | Práticas de observabilidade Linux/Go (Parca, Pyroscope, Google-wide profiling) | Amostragem contínua de pilha em produção com custo típico de `~1%–2%` de CPU, permitindo correlacionar regressões a deploys. | **Abstract / Síntese técnica** |

## Fronteira editorial

- `diagnostico-sob-fogo` cobre a triagem ampla em 15 minutos entre serviços, rede e banco.
- Este artigo fecha a ponta de baixo: **como olhar para dentro do processo Go sem chute** usando os 5 perfis do `pprof`, `eBPF` contínuo e `runtime/trace.FlightRecorder` com janela de resfriamento (*cooldown*).
