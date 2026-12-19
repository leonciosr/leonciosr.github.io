# Dossiê: Localização e corridas

Artigo: `src/content/blog/localizacao-e-corridas.mdx`. Pesquisa e verificações em 19/12/2026. Complementa a seção 8 de `00-referencias.md` (H3, Ringpop, Lyft RedisConf17, S2).

**Tese:** um app de corridas guarda três dados de naturezas opostas (posição do motorista livre, descartável; trajeto da corrida, registro em lote; oferta, transacional) e o pareamento é decisão em lote pelo tempo de chegada, onde estão a qualidade e boa parte do custo.

## Fontes

| Fonte | O que sustenta no artigo | Selo |
|---|---|---|
| [InfoQ, reconstrução do despacho da DoorDash](https://infoq.com/news/2026/11/doordash-dispatch-redesign), 25/11/2026 | Algoritmos quase quadráticos; demanda no pico perto de 4× a capacidade; coordenador com estado + workers sem estado com fatia regional; grupos geográficos e reconciliação; tráfego duplicado e depois switchback; 10× vazão; >99,96% das rodadas em até 20 s; >99,99% no Super Bowl | Lido |
| [DoorDash, "How DoorDash built a next-generation real-time dispatch platform"](https://careersatdoordash.com/blog/how-doordash-built-a-next-generation-real-time-dispatch-platform/) | Fonte primária do item acima | Não lido (403) |
| [DoorDash, "Next-Generation Optimization for Dasher Dispatch"](https://careersatdoordash.com/blog/next-generation-optimization-for-dasher-dispatch-at-doordash/), 2020 | Algoritmo húngaro lento demais e sem rotas com várias entregas (visto só em resumo de busca) | Não lido (403); não usado |
| [Grab, "Grab doesn't always assign the nearest driver to you"](https://www.grab.com/sg/inside-grab/stories/matching-driver-partners-and-riders-allocation/), 21/08/2026 | Mais de 40 fatores; ETA; fraude (mesma pessoa nos dois celulares); rodízio de placas em Jacarta; agrupamento de pedidos | Lido |
| [Uber, página "Matching"](https://www.uber.com/us/en/marketplace/matching/), sem data (© 2026) | Lote de alguns segundos; começo com o mais próximo; "closest doesn't always mean quickest". Os números da página são ilustrativos e não foram usados | Lido |
| [Grab, "Using real-world patterns to improve matching in theory and practice"](https://engineering.grab.com/using-real-world-patterns-to-improve-matching), 22/11/2021 | Grafo bipartido com tempo da rota mais rápida; húngaro; matriz domina até m ≈ 2.500; lotes reais < 1.500; localidade espacial do emparelhamento ótimo | Lido |
| [Grab, "Pharos: Searching Nearby Drivers on Road Network at Scale"](https://engineering.grab.com/pharos-searching-nearby-drivers-on-road-network-at-scale), 22/12/2020 | Haversine leva a ETA longo; busca no grafo de ruas, em memória; p99 10 ms atualização e 50 ms busca; vazão acima de consistência; >20 m/s, envio "por segundo" | Lido |
| [Uber, "DeepETA"](https://www.uber.com/blog/deepeta-how-uber-predicts-arrival-times/), 10/02/2022 | Motor de rotas + modelo que prevê o resíduo; usos do ETA; modelo de maior QPS da Uber; poucos milissegundos | Lido |
| [Uber, "Ringpop"](https://www.uber.com/blog/ringpop-open-source-nodejs-library/), 04/02/2016 | Marco histórico: banco inútil para dado tão passageiro; sistema anterior varria todos os carros | Lido |
| [Uber, "H3"](https://www.uber.com/blog/h3/), 27/06/2018 | 16 resoluções; distância única aos vizinhos; preço dinâmico por hexágono; filhos só aproximadamente contidos | Lido |
| [H3, tabela de resoluções](https://h3geo.org/docs/core-library/restable/) | Áreas res 7/8/9; 12 pentágonos por resolução | Lido |
| [Hochman (Lyft), RedisConf17](https://www.slideshare.net/slideshow/redisconf17-lyft-geospatial-at-scale-daniel-hochman/77087313) | Marco histórico: 2012 envio a cada 5 s, lock global; região como chave → shard quente; expiração em massa bloqueou Redis; sorted set por geohash 5 pontuado por hora, limpeza de > 30 s com `ZREMRANGEBYSCORE`; 1 cluster/3 instâncias (2015) → 50 clusters/750 instâncias (2017) | Lido (texto extraído dos slides) |
| [Redis, GEOADD](https://redis.io/docs/latest/commands/geoadd/) e [GEOSEARCH](https://redis.io/docs/latest/commands/geosearch/) | Geohash de 52 bits no score; 1 + 8 áreas; esfera e erro até 0,5% | Lido |
| [PostgreSQL 19, Heap-Only Tuples](https://www.postgresql.org/docs/current/storage-hot.html) | HOT só se nenhuma coluna indexada muda | Lido |
| [PostGIS, ST_DWithin](https://postgis.net/docs/ST_DWithin.html) | `geography` em metros; usa índice no recorte | Lido |
| [Android, location and battery](https://developer.android.com/develop/sensors-and-location/location/battery) | Precisão, frequência e latência gastam bateria; intervalos de segundos só em primeiro plano; entrega em lote | Lido |
| [Google Maps Platform, preços](https://developers.google.com/maps/billing-and-pricing/pricing) e [Routes, uso e cobrança](https://developers.google.com/maps/documentation/routes/usage-and-billing) | Route Matrix: elementos = origens × destinos; Pro com trânsito; faixas de US$ 10 a 0,75 (Pro) e 5 a 0,38 (Essentials) por mil; franquias 5 mil e 10 mil. A página não traz data de vigência | Lido |
| [OSRM, API v5.24](https://project-osrm.org/docs/v5.24.0/api/) | Serviço `table`; velocidades por segmento via arquivo | Lido |
| [ElastiCache, preços](https://aws.amazon.com/elasticache/pricing/) | `cache.r7g.large` a US$ 0,1752/h no exemplo da página (Virgínia); Valkey 20% mais barato em nós | Lido (preço vem de exemplo da página, não de tabela) |
| [Uber, aeroporto de Zurique, informação ao motorista](https://www.uber.com/global/en/r/airports/zrh/driver-information) | Fila virtual FIFO, zona de até 1 km, offline perde o lugar | Lido |
| [Mobile Time, iFood lança Rotas Disponíveis](https://www.mobiletime.com.br/noticias/08/04/2026/ifood-lanca-ferramenta/), 08/04/2026 | Entregador escolhe de uma lista filtrada; 29 cidades; tempo de alocação −7% (dado da empresa) | Lido (imprensa, não engenharia) |
| [S2, hierarquia de células](http://s2geometry.io/devguide/s2cell_hierarchy) | Seis faces de cubo, quadtree até o nível 30, curva que percorre a esfera; ids próximos implicam células próximas, não o inverso | Lido |
| [PostgreSQL, CREATE TABLE (UNLOGGED)](https://www.postgresql.org/docs/current/sql-createtable.html) | Sem WAL, bem mais rápida, esvaziada após queda, não replicada | Lido |
| [PostgreSQL, isolamento de transações](https://www.postgresql.org/docs/current/transaction-iso.html) | Read committed: espera a trava e reavalia o WHERE na versão nova; repeatable read: erro `could not serialize access due to concurrent update`, tentar de novo | Lido |
| [PostgreSQL, WITH que modifica dados](https://www.postgresql.org/docs/current/queries-with.html) | Instruções de modificação no `WITH` executam uma vez e até o fim, leia ou não a consulta principal | Abstract (conferido pelo revisor; comportamento reproduzido no laboratório) |

## Verificações próprias

- **Geohash (scratchpad, `geo/test.mjs`):** a função do artigo confere com a biblioteca `ngeohash` em 10 mil pontos aleatórios. Perto de Congonhas (-23,6267, -46,6554): célula de 5 caracteres ≈ 4,5 × 4,9 km; 6 ≈ 1,12 km × 0,61 km; 7 ≈ 140 × 152 m. Pontos a 2,04 m caem em `6gycd6` e `6gycdd`; ponto a 1.229 m cai na mesma célula. Distâncias do centro aos centros vizinhos (geohash 6): 611, 1.119 e 1.275 m. Equador: `dbnb58` × `6zyzgx`.
- **H3 (h3-js 4):** resolução 8 em Congonhas = 0,744 km², vizinhos a 900–947 m; `gridDisk` 1/2/3 = 7/19/37 células.
- **Reserva atômica (Postgres 17 em contêiner próprio, removido ao fim):** 50 `UPDATE ... WHERE state = 'available'` concorrentes → 1 vencedor. Aceite com oferta vencida → 0 linhas. **Armadilha confirmada:** aceite feito com CTE que modifica dados deixou o motorista em `en_route` para corrida cancelada (o UPDATE do `WITH` executa mesmo se o de fora não casa); transação explícita com conferência de cada passo recusou corretamente.
- **Rodada 2 (contêiner próprio `postgres:17-alpine`, removido):** reserva com condição `available OR (offered AND vencida)`: 50 sessões concorrentes em read committed → 1 vencedor; oferta vencida pode ser reservada de novo. Em repeatable read, 20 sessões via `docker exec` deram 1 vencedor e 19 zeros, sem erro de serialização, porque as sessões começaram depois do commit; o erro de serialização do texto vem da documentação, não do laboratório.
- **Contas:** 30 mil/4 s = 7.500/s; 12 mil × 21.600 = 259 mi/dia; 250 mil × 20 × 15 = 75 mi pontos/dia; 75 mi elementos Pro = US$ 71,65 mil; Essentials = US$ 36,15 mil; 37,5 mi Pro = US$ 43,5 mil; 450 mil Pro = US$ 3,75 mil; 270 mil Pro = US$ 2,31 mil; 270 mil Essentials = US$ 1,13 mil. Bytes por ponto (110 em linha + índice, 30 comprimido) são suposições declaradas no texto.

## Análise crítica

- O "achar o mais próximo" dos cursos é a parte fácil. As fontes recentes (Grab 2026, DoorDash 2026, página da Uber) convergem: a decisão é em lote, por tempo de chegada, com muitos fatores, e o gargalo é a matriz de ETA e a otimização, não o índice geográfico. Nenhuma fonte primária atual da Uber descreve o despacho por dentro; a página de produto é o que há.
- A fatura de ETA por API é a linha dominante num app regional e quase nunca aparece nos desenhos de livro. O número depende de quantos candidatos se avaliam com trânsito; é uma decisão de produto mensurável (erro de estimativa).
- A parte que gera incidente de cliente é a oferta. A literatura de entrevista quase não trata a reserva atômica nem o aceite que mexe em dois registros; o teste da CTE mostra uma armadilha real e pouco conhecida.
- Correções da revisão (rodada 1): exemplo do lote trocado (3/4/5/10 min, sem repetir a ilustração da Uber); DoorDash sem "por região" e sem a negativa sobre banco e índice; Lyft 5 s descrito como o laço do diagrama; Grab e iFood sem extrapolação; alavancas UNLOGGED e índice por célula grossa antes de sair do Postgres.
- Lacunas: o texto primário da DoorDash não abriu (403), então os números vêm da InfoQ; nenhum blog de engenharia de 99 ou iFood sobre despacho foi encontrado; preço de hardware para OSRM próprio não foi levantado (o artigo fala em ordem de grandeza qualitativa).
