---
title: Capacidade e Gargalos Reais em Produção
description: Onde aplicações modernas em Node.js, Go e nuvem realmente travam sob carga. Concorrência sem teto, esgotamento de conexões, latência de cauda, teste de carga que não mente e autoscaling que reage a tempo.
cover: ../../assets/series/capacidade-e-gargalos-em-producao.jpeg
items:
  - title: 'Concorrência sem teto e backpressure na aplicação'
    level: S+
    summary: 'O Promise.all aberto, as goroutines sem limite e o serviço rápido que afoga o próprio banco quando o tráfego sobe.'
    slug: concorrencia-sem-teto-e-backpressure
  - title: 'Pools de conexão, keep-alive e o esgotamento silencioso'
    level: S+
    summary: 'Por que sockets, conexões de banco e resolução de DNS no cluster acabam muito antes da CPU.'
    slug: pools-keep-alive-e-esgotamento-silencioso
  - title: 'Latência de cauda, fan-out e a Lei de Little na prática'
    level: S+
    summary: 'Por que o p99 explode quando uma requisição chama dez serviços, e como a fila cresce antes do erro aparecer.'
    slug: latencia-de-cauda-fan-out-e-lei-de-little
  - title: 'Teste de carga que prevê alguma coisa'
    level: S+
    summary: 'Modelo aberto contra fechado, o teste que só mede cache quente e como achar o joelho da curva antes do pico real.'
    slug: teste-de-carga-que-preve-alguma-coisa
  - title: 'Autoscaling na vida real: por que escalar por CPU chega atrasado'
    level: Staff
    summary: 'Tempo de subida, aquecimento, escalar por fila ou requisições em voo e quando o próprio autoscaler derruba o banco.'
    slug: autoscaling-na-vida-real
  - title: 'Diagnóstico sob fogo: onde olhar nos primeiros 15 minutos'
    level: Staff
    summary: 'Separar saturação, contenção e dependência lenta sem sair reiniciando pod nem dobrando instância no escuro.'
    slug: diagnostico-sob-fogo
  - title: 'Pensamento científico sob incidente: hipóteses falsificáveis e loops de segunda ordem'
    level: Staff
    summary: 'Cortar o espaço de busca com perguntas que refutam suspeitas e quebrar falhas metastáticas quando o remédio alimenta a queda.'
    slug: pensamento-cientifico-e-falhas-de-segunda-ordem
  - title: 'Por dentro do binário sob carga: escape analysis, pressão de GC e latência p99 em Go'
    level: Staff
    summary: 'Pilha vs. heap, Mark Assist, GOGC e GOMEMLIMIT sem espiral de morte, Green Tea GC (Go 1.26) e sync.Pool com teto de capacidade.'
    slug: memoria-gc-e-alocacao-no-caminho-quente-em-go
  - title: 'Quando banco e rede estão saudáveis e o p99 explode: contenção interna, pprof e Flight Recorder'
    level: Staff
    summary: 'Tempo escuro off-CPU, GOMAXPROCS ciente de cgroups (Go 1.25+), os 5 perfis do pprof, eBPF contínuo e FlightRecorder em anel com resfriamento.'
    slug: contencao-interna-e-continuous-profiling-em-producao
---

Quando um sistema moderno fica lento ou cai num pico de tráfego, quase nunca o primeiro suspeito deve ser o coletor de lixo: na maioria dos incidentes, o que derruba serviços em produção está na fronteira — concorrência disparada sem limite dentro do código, pool de conexões esgotado esperando uma dependência lenta, amplificação de latência de cauda entre serviços ou um autoscaling configurado para reagir quando a fila já transbordou. Esta série começa exatamente por esses gargalos de fronteira, mostra como provar limites reais num teste de carga honesto e, nos dois artigos finais de nível *Staff*, abre a tampa do *runtime* em Go para diagnosticar o que sobra quando banco e rede estão folgados mas o `p99` explode dentro do próprio processo.
