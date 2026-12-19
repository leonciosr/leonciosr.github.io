---
title: Redis em Sistemas Distribuídos
description: Muito além do GET e do SET. Atomicidade, coordenação, filas, locks e o que o Redis promete, e não promete, quando algo falha.
cover: ../../assets/series/redis-sistemas-distribuidos.jpeg
draft: true
items:
  - title: Por que um thread só é a vantagem
    level: S
    summary: Execução serial, atomicidade de graça e o comando lento que trava todo mundo.
    slug: redis-um-thread-so
  - title: Atômico não é transacional
    level: S+
    summary: MULTI/EXEC, WATCH, Lua, Functions e o que acontece sem rollback.
    slug: redis-atomico-nao-e-transacional
  - title: Estruturas como primitivas de coordenação
    level: S
    summary: INCR, SPOP, sorted sets, HyperLogLog e bitmaps resolvendo problemas de sistema.
    slug: redis-estruturas-como-primitivas
  - title: Filas no Redis
    level: S+
    summary: List, Stream ou Pub/Sub, e o que cada um perde ou duplica.
    slug: redis-filas
  - title: Rate limiting de verdade
    level: S+
    summary: Token bucket, janela deslizante e GCRA, e o que fazer quando o limitador cai.
    slug: redis-rate-limiting
  - title: Lock distribuído
    level: Staff
    summary: Eficiência ou correção, Redlock, a pausa que quebra o lock e o fencing token.
    slug: redis-lock-distribuido
  - title: 'O buffer de IDs, parte 1: o desenho'
    level: S+
    summary: Um pool de IDs consumido por muitos pods, com retirada atômica e recarga no gatilho.
    slug: redis-buffer-de-ids
  - title: 'O buffer de IDs, parte 2: como falha'
    level: Staff
    summary: Failover que devolve IDs, recarga em dobro, lacunas e como se defender.
    slug: redis-buffer-de-ids-parte-2
  - title: Idempotência e dinheiro
    level: S+
    summary: Onde o Redis ajuda e onde só o banco garante.
    slug: redis-idempotencia-e-dinheiro
  - title: O que o Redis promete quando cai
    level: S+
    summary: RDB, AOF, replicação assíncrona, WAIT e a janela de perda.
    slug: redis-quando-cai
  - title: Cluster na prática
    level: S+
    summary: Hash slots, hash tags, chaves quentes e o que se perde ao escalar.
    slug: redis-cluster-na-pratica
  - title: Postmortems que ensinam
    level: Staff
    summary: Incidentes reais com Redis e o que eles dizem sobre dependência crítica.
    slug: redis-postmortems-que-ensinam
  - title: Redis, Valkey ou outro em 2026
    level: Staff
    summary: Licenças, forks e serviços gerenciados na hora de escolher.
    slug: redis-valkey-ou-outro-em-2026
---

O Redis costuma entrar no sistema como cache e ficar como peça de coordenação: contadores, filas, locks, limites de taxa, reservas. Esta série mostra por que ele é tão bom nisso, onde estão as arestas e como decidir quando ele basta e quando não.
