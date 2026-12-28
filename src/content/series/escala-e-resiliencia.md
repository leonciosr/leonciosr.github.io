---
title: 'Escala e Resiliência'
description: 'Proteções práticas do caminho síncrono em sistemas distribuídos: cache e efeito manada, prazos e anteparas, disjuntores adaptativos, balanceamento, malha de serviços e degradação graciosa.'
cover: ../../assets/series/escala-e-resiliencia.jpeg
items:
  - title: 'Cache, CDN, despejo (LRU vs. LFU) e o efeito manada na expiração'
    level: S+
    summary: 'Memória cheia (noeviction vs. allkeys-*), poluição do LRU, LFU, CDN segura e coalescência (singleflight) para evitar derrubar o banco.'
    slug: cache-cdn-e-cache-stampede
  - title: 'Timeouts, retries, bulkhead e load shedding no caminho síncrono'
    level: S+
    summary: 'Prazos em cascata, retentativas seguras com jitter, isolamento por antepara e descarte seletivo sob sobrecarga.'
    slug: timeouts-retries-bulkhead-e-load-shedding
  - title: 'Circuit Breaker e limites adaptativos de concorrência'
    level: S+
    summary: 'Estados do disjuntor clássico e quando limites adaptativos vencem constantes mágicas.'
    slug: circuit-breaker-e-limites-adaptativos
  - title: 'Load Balancing, Service Discovery e a armadilha do health check profundo'
    level: S+
    summary: 'Balanceamento L4/L7, escolha entre duas opções aleatórias e separação entre liveness e readiness.'
    slug: load-balancing-service-discovery-e-health-checks
  - title: 'Service Mesh, Sidecar e Ambassador: quando pagam o custo'
    level: S+
    summary: 'Trade-offs reais de proxies acompanhantes e malha de serviços contra bibliotecas finas.'
    slug: service-mesh-sidecar-e-ambassador
  - title: 'Degradação graciosa e engenharia de resiliência no dia a dia'
    level: Staff
    summary: 'Sacrificar o acessório para salvar o essencial e praticar testes controlados de falha sem teatro.'
    slug: degradacao-graciosa-e-engenharia-de-resiliencia
---

Em sistemas distribuídos, falhas e lentidões não são exceção: são parte do clima normal. A diferença entre um incidente curto e uma queda generalizada costuma estar nas proteções colocadas no caminho síncrono antes do pico chegar. Esta série reúne os seis blocos essenciais de escala e resiliência intra-região — sem repetir o que já está coberto em API Gateway, cache semântico ou falhas regionais.
