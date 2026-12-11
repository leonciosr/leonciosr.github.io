# Série 13: mapa de referências

**System Design na Prática: Projetos Clássicos.** Doze estudos de caso para sênior, sênior maduro e staff. A régua é ir além do curso de entrevista: cada caso se apoia em textos de engenharia reais, postmortems e lições aprendidas, não só no desenho de livro.

Pesquisa feita em 11/12/2026. Links e datas conferidos nessa data.

## Selos

- **Lido:** a página foi aberta e processada por inteiro (via ferramenta de leitura, que devolve resumo; números citados abaixo vieram dessa leitura e devem ser reconferidos no original antes de entrar num artigo).
- **Abstract:** só o resumo, a página do evento ou um trecho foi lido. Resultados são os que os autores reportam.
- **Não lido:** citado, mas a página não abriu (bloqueio 403, conexão recusada) ou só se viu por fontes secundárias. Nenhum número dessas fontes entra num artigo sem leitura do original.

Conclusões minhas estão marcadas como **análise própria**.

Observação sobre fontes secundárias: os textos do High Scalability resumem palestras (Twitter, WhatsApp, Bitly). Estão como **Lido** porque a página foi lida, mas a fonte primária é a palestra; vale assistir antes de citar números.

---

## 1. Encurtador de URL

**Trade-off central:** geração de identificador sem coordenação (rápido e disponível) contra ordenação, colisão e previsibilidade do código; e a promessa de "link para sempre" contra o custo de manter isso por décadas.

| Fonte | O que ensina | Selo |
|---|---|---|
| [High Scalability, "Bitly: Lessons Learned Building a Distributed System that Handles 6 Billion Clicks a Month"](https://highscalability.com/bitly-lessons-learned-building-a-distributed-system-that-han/), 14/07/2014 (resume palestra de Sean O'Connor) | Redirecionamento síncrono, métricas assíncronas; eventos em vez de comandos; filas (NSQ) e backoff. ~6 bi cliques/mês, ~600 mi encurtamentos/mês, ~400 servidores. | Lido |
| [Twitter Snowflake, README (branch snowflake-2010)](https://github.com/twitter-archive/snowflake/tree/snowflake-2010) | ID de 64 bits sem coordenação: 41 bits de tempo, 10 de máquina, 12 de sequência; k-ordenado; recusa gerar ID se o relógio voltar. Motivo: saída do MySQL para Cassandra. | Lido |
| [Google Developers Blog, "Google URL Shortener links will no longer be available"](https://developers.googleblog.com/en/google-url-shortener-links-will-no-longer-be-available/), 18/07/2024, atualizado 01/08/2025 | Desligamento do goo.gl: só links sem atividade no fim de 2024 deixam de funcionar após 25/08/2025; >99% dos links não tinham atividade no mês anterior ao primeiro anúncio. | Lido |
| [Instagram Engineering, "Sharding & IDs at Instagram"](https://instagram-engineering.com/sharding-ids-at-instagram-1cf5a71e5a5c), 2012 | Geração de ID dentro do Postgres por shard (tempo + shard + sequência). | Não lido (conexão recusada) |
| [Discord, "How Discord Stores Billions of Messages"](https://discord.com/blog/how-discord-stores-billions-of-messages), 13/01/2017 | Uso do Snowflake como chave de clustering ordenável (ver caso 4). | Lido |

**Lições aprendidas reais**
- O caminho crítico é o redirecionamento; analytics nunca pode atrasá-lo. A Bitly separa os dois por fila (Bitly/High Scalability).
- Relógio que volta quebra a geração de IDs ordenados; o Snowflake prefere parar a gerar duplicado (README do Snowflake).
- "Link curto é para sempre" é uma promessa de produto com custo contínuo. O Google precisou recuar parcialmente do desligamento total do goo.gl e preservar links ativos (Google Developers Blog).
- **Análise própria:** a escolha entre redirecionamento 301 (cacheado pelo navegador, some do analytics) e 302 (toda visita passa pelo servidor) é uma decisão de produto sobre medição, não só de desempenho. Não achei fonte primária de uma empresa explicando a escolha; tratar como argumento do artigo.

**Simulador:** contador de colisões. O leitor escolhe o tamanho do código (6, 7, 8 caracteres base62) e a taxa de criação; a animação mostra a probabilidade de colisão (paradoxo do aniversário) crescendo com o tempo, comparada a um gerador tipo Snowflake que nunca colide mas expõe ordem e volume.

---

## 2. Rate limiter distribuído

**Trade-off central:** precisão global (estado centralizado, latência e ponto único de falha) contra contagem local aproximada (rápida, barata, levemente injusta).

| Fonte | O que ensina | Selo |
|---|---|---|
| [Stripe, "Scaling your API with rate limiters"](https://stripe.com/blog/rate-limiters), Paul Tarjan, 30/03/2017 | Quatro limitadores em produção: por taxa, por concorrência, load shedder por uso da frota (reserva para tráfego crítico) e por uso de workers. Token bucket em Redis; falhar aberto; lançar no escuro antes de aplicar. | Lido |
| [GitHub, "How we scaled the GitHub API with a sharded, replicated rate limiter in Redis"](https://blog.github.com/engineering/infrastructure/how-we-scaled-github-api-sharded-replicated-rate-limiter-redis/), Robert Mosolgo, 05/04/2021 | Saída do Memcached (despejava contadores); Redis com sharding no cliente e Lua para atomicidade. Bugs reais: horário de reset "tremendo" por misturar relógios; réplica serve janela expirada. | Lido |
| [Cloudflare, "How we built rate limiting capable of scaling to millions of domains"](https://blog.cloudflare.com/counting-things-a-lot-of-different-things/), 07/06/2017 | Janela deslizante aproximada com dois contadores; contagem por PoP (anycast leva o mesmo IP ao mesmo PoP). Em 400 mi de requisições, 0,003% de decisões erradas. | Lido |
| [Shopify, "10 Tips for Building Resilient Payment Systems"](https://shopify.engineering/building-resilient-payment-systems), Bart de Water, 28/07/2022 | Lei de Little para estimar capacidade; filas crescem por volta de 70 a 80% de utilização; limitar trabalho de entrada (ver caso 11). | Lido |

**Lições aprendidas reais**
- O limitador não pode derrubar a API: a Stripe recomenda falhar aberto se o Redis cair (Stripe).
- Limitar por taxa não basta; endpoints caros pedem limite de concorrência, e incidentes pedem descarte por prioridade, começando pelo tráfego de teste (Stripe).
- Réplicas não expiram chaves sozinhas: ler da réplica devolveu janela velha e rejeitou quem deveria passar (GitHub).
- Exatidão é negociável: a aproximação da Cloudflare errou em 0,003% das requisições e nunca bloqueou indevidamente uma origem no teste dela (Cloudflare).
- **Análise própria:** o problema real raramente é o algoritmo (token bucket, janela deslizante); é onde o estado mora e o que acontece quando esse estado some.

**Simulador:** três algoritmos lado a lado (janela fixa, janela deslizante aproximada, token bucket) recebendo a mesma rajada; o leitor arrasta a rajada para a borda da janela e vê a janela fixa deixar passar o dobro. Segundo modo: desligar o Redis e escolher "falhar aberto" ou "falhar fechado".

---

## 3. Sistema de notificações

**Trade-off central:** entregar tudo, rápido, contra entregar o que importa: frequência, canal e horário certos, com deduplicação e ordem aceitáveis.

| Fonte | O que ensina | Selo |
|---|---|---|
| [Uber, "Uber's Real-Time Push Platform"](https://www.uber.com/blog/real-time-push-platform/), 18/12/2020 | RAMEN: polling chegou a 80% das chamadas ao gateway. Separação entre quando (Fireball), o quê (gateway) e entrega (conexões persistentes). SSE com número de sequência, ack, entrega at-least-once, TTL e prioridade. 1,5 mi de conexões simultâneas, 250 mil mensagens/s. | Lido |
| [LinkedIn, "Air Traffic Controller: Member-First Notifications at LinkedIn"](https://www.linkedin.com/blog/engineering/messaging-notifications/air-traffic-controller-member-first-notifications-at-linkedin), Changji Shi, 01/03/2018 | Plataforma que decide se, como e quando notificar (não envia). Samza + RocksDB particionado por membro; agregação, escolha de canal, horário ótimo, filtro de duplicatas. Push de mensagem P90 de ~12 s para ~1,5 s; reclamações caíram pela metade. | Lido |
| [Netflix, "Rapid Event Notification System at Netflix"](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1), 2022 | RENO: híbrido push e pull, filas por prioridade. | Não lido (403) |
| [InfoQ, "From On-Demand to Live: Netflix Streaming to 100 Million Devices in under 1 Minute"](https://www.infoq.com/news/2025/12/netflix-live-streaming-pipeline), 05/12/2025 | Atualização para 100 mi de dispositivos em menos de 1 minuto: pré-busca antecipada mais broadcast de sinal pequeno para evitar thundering herd. | Lido |

**Lições aprendidas reais**
- Notificação demais é defeito de produto: o LinkedIn centralizou a decisão porque times diferentes inundavam o membro (LinkedIn ATC).
- Separar gatilho, conteúdo e entrega deixou times evoluírem cada parte de forma independente (Uber).
- Reordenação leve e duplicata por replay de checkpoint são aceitas e tratadas, não evitadas a qualquer custo (LinkedIn ATC).
- Para avisar milhões ao mesmo tempo, mande um sinal pequeno e deixe o cliente buscar, espalhando a carga no tempo (Netflix, via InfoQ).

**Simulador:** "evento viral". Um evento gera notificações para N usuários; o leitor liga e desliga agregação, deduplicação e janela de silêncio noturno e vê quantas notificações cada pessoa recebe e o pico de carga nos provedores de push.

---

## 4. Chat e mensageria

**Trade-off central:** conexões persistentes com estado em memória (latência baixa) contra a dor de reequilibrar, reconectar e armazenar histórico que só cresce.

| Fonte | O que ensina | Selo |
|---|---|---|
| [Discord, "How Discord Stores Billions of Messages"](https://discord.com/blog/how-discord-stores-billions-of-messages), Stanislav Vishnevskiy, 13/01/2017 | MongoDB saiu do RAM com ~100 mi de mensagens; Cassandra com chave `((channel_id, bucket), message_id)`; problemas reais com tombstones e corrida entre edição e remoção. | Lido |
| [Discord, "How Discord Stores Trillions of Messages"](https://discord.com/blog/how-discord-stores-trillions-of-messages), Bo Ingram, 06/03/2023 | Partições quentes, compaction atrasada e pausas de GC no Cassandra. Serviço de dados em Rust com coalescência de requisições. Migração para ScyllaDB: 177 nós para 72; p99 de leitura de 40-125 ms para 15 ms; migração travou em 99,9999% por tombstones. | Lido |
| [Discord, "How Discord Scaled Elixir to 5,000,000 Concurrent Users"](https://discord.com/blog/how-discord-scaled-elixir-to-5-000-000-concurrent-users), 06/07/2017 | Fan-out em guilds grandes: publicar um evento levava 0,9 a 2,1 s no pico; Manifold agrupa envios por nó. Semáforo para proteger o registro. | Lido |
| [High Scalability, "The WhatsApp Architecture Facebook Bought For $19 Billion"](https://highscalability.com/the-whatsapp-architecture-facebook-bought-for-19-billion/), 26/02/2014 (palestra de Rick Reed, 2012) | Erlang em FreeBSD; ~2 mi de conexões por servidor; 32 engenheiros para ~450 mi de usuários. Medição pesada de filas de mensagens por processo. | Lido |
| [Slack, "Real-time Messaging"](https://slack.engineering/real-time-messaging/), Sameera Thangudu, 11/04/2023 | Channel servers com hash consistente, gateway servers por região, presença separada. Troca de channel server em menos de 20 s; entrega global em ~500 ms. | Lido |
| [Slack, "Slack's Outage on January 4th 2021"](https://slack.engineering/slacks-outage-on-january-4th-2021/), Laura Nolan, 01/02/2021 | Postmortem: Transit Gateway da AWS sobrecarregado na primeira segunda-feira pós-feriado, caches frios; autoscaling reduziu e depois tentou subir 1.200 servidores; o monitoramento dependia da mesma rede. | Lido |

**Lições aprendidas reais**
- Trocar de banco não resolve partição quente; a Discord precisou de uma camada que junta pedidos iguais (Discord 2023).
- Tombstone é custo escondido: travou consultas em 2017 e travou a migração em 2022 (Discord 2017 e 2023).
- Fan-out para grupos enormes é o gargalo, não a mensagem individual (Discord Elixir).
- Na volta de feriado, cache frio mais pico de reconexão derrubou o Slack; o autoscaling por CPU leu a lentidão de rede como ociosidade (Slack 2021).
- Monitoramento que depende da rede monitorada some junto com ela (Slack 2021; o mesmo aparece em Roblox, caso 10).

**Simulador:** "segunda-feira depois do feriado". Milhões de clientes reconectando; o leitor ajusta jitter de reconexão, backoff e tamanho do cache e vê a curva de carga virar uma parede ou uma rampa.

---

## 5. Feed de notícias

**Trade-off central:** fan-out na escrita (leitura barata, escrita cara para quem tem muitos seguidores) contra fan-out na leitura (escrita barata, leitura cara), e o híbrido que quase todo mundo acaba usando.

| Fonte | O que ensina | Selo |
|---|---|---|
| [High Scalability, "The Architecture Twitter Uses To Deal With 150M Active Users..."](https://highscalability.com/the-architecture-twitter-uses-to-deal-with-150m-active-users/), 08/07/2013 (palestra "Timelines at Scale", Raffi Krikorian) | Fan-out na escrita para timelines no Redis, limitadas a 800 itens, só usuários ativos em RAM. 300 mil QPS de leitura contra ~6 mil escritas/s. Lady Gaga (31 mi seguidores): fan-out leva minutos; resposta pode aparecer antes do tweet; solução é mesclar contas grandes na leitura. | Lido (fonte secundária da palestra) |
| [InfoQ, "Timelines at Scale"](https://www.infoq.com/presentations/Twitter-Timeline-Scalability/), Raffi Krikorian, 03/04/2013 | Palestra original. | Abstract (só a página; vídeo não assistido) |
| [Nishtala et al., "Scaling Memcache at Facebook", NSDI 2013](https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/nishtala) | Cache como peça central de leitura em escala de bilhões de requisições/s; semântica fraca aceita por desempenho. Leases e thundering herd estão no artigo, não verificados. | Abstract |
| [Bronson et al., "TAO: Facebook's Distributed Data Store for the Social Graph", USENIX ATC 2013](https://www.usenix.org/conference/atc13/technical-sessions/presentation/bronson) | Modelo de objetos e associações com conjunto fixo de consultas; ~1 bi de leituras/s e milhões de escritas/s. | Abstract |
| [X Engineering, "Twitter's Recommendation Algorithm"](https://blog.x.com/engineering/en_us/topics/open-source/2023/twitter-recommendation-algorithm), 2023 | Pipeline de candidatos, ranqueamento e filtros do feed "Para você". | Não lido (403) |

**Lições aprendidas reais**
- Fan-out na escrita é O(seguidores); contas gigantes quebram a premissa e viram exceção tratada na leitura (Twitter, via High Scalability).
- Limitar a timeline (800 itens) e manter em RAM só quem está ativo é decisão de custo assumida, não detalhe (Twitter).
- Entrega desigual gera incoerência visível: respostas antes do original (Twitter).
- No Facebook, o cache virou armazenamento primário de fato: sem ele o serviço não roda (Memcache, página do NSDI).
- **Análise própria:** cursos param em "push vs pull". A realidade de 2023 em diante é ranqueamento: o feed é um pipeline de candidatos e modelos, e o fan-out vira só uma das fontes de candidatos. Confirmar com a leitura do post do X antes de afirmar.

**Simulador:** controle deslizante de seguidores (10 a 100 milhões). Mostra o custo de escrita do fan-out na escrita, o custo de leitura do fan-out na leitura e o ponto em que o híbrido compensa; um segundo controle define o limiar "conta celebridade".

---

## 6. Busca e autocompletar (typeahead)

**Trade-off central:** latência por tecla (dezenas de milissegundos) contra relevância e personalização; índice pré-computado contra atualização em tempo real.

| Fonte | O que ensina | Selo |
|---|---|---|
| [Facebook Engineering, "The Life of a Typeahead Query"](https://engineering.fb.com/2010/05/17/web/the-life-of-a-typeahead-query/), Keith Adams, 17/05/2010 | Pré-carregar no navegador os dados de primeiro grau ao focar a caixa; agregador sem índice faz fan-out para serviços folha; meta de 100 ms, acima disso a experiência "engasga". | Lido |
| [LinkedIn, "Cleo: the open source technology behind LinkedIn's typeahead search"](https://www.linkedin.com/blog/engineering/open-source/cleo-open-source-technology-behind-linkedins-typeahead-search), Jingwei Wu, 01/03/2012 | Typeahead genérico contra de rede (1º e 2º grau); índice invertido de prefixos, filtro de Bloom e índice direto para remover falsos positivos. ~20 ms sobre 150 mi de membros. | Lido |
| [LinkedIn, "Did you mean Galene?"](https://www.linkedin.com/blog/engineering/search/did-you-mean-galene), Sankar e Makhani, 05/06/2014 | Índice base semanal (Hadoop) mais buffer de atualização em memória; rank estático para parar cedo; mais de 2x mais rápido com um terço do hardware. | Lido |
| [Elastic, "You Complete Me"](https://www.elastic.co/blog/you-complete-me), Alexander Reelsen, 22/08/2013 | Completion suggester com FST em memória por segmento: 0,72 ms contra 4,41 ms de prefix query, ao custo de memória (82 MB, 166 MB com payload). | Lido |
| [X Engineering, "Building a complete Tweet index"](https://blog.x.com/engineering/en_us/a/2014/building-a-complete-tweet-index), 2014 | Índice em tempo real separado do índice histórico. | Não lido (403) |

**Lições aprendidas reais**
- O cliente faz parte da arquitetura: o Facebook pré-carrega no navegador o que é pessoal e consulta o servidor só para o resto (Facebook 2010).
- Personalização muda o problema: typeahead "de rede" pede outra estrutura de dados que o genérico (LinkedIn Cleo).
- Base imutável mais camada de atualização ao vivo é o padrão que se repete (LinkedIn Galene).
- Velocidade se paga em memória (Elastic).

**Simulador:** o leitor digita e vê, tecla a tecla, de onde vem cada sugestão (cache do navegador, cache de consultas, índice), com o relógio de latência; um controle de "debounce" mostra quantas requisições se economiza e quanto a experiência piora.

---

## 7. Streaming de vídeo

**Trade-off central:** qualidade de imagem contra rebuffer; e custo de codificação (CPU, chip) contra custo de banda.

| Fonte | O que ensina | Selo |
|---|---|---|
| [Netflix Open Connect](https://openconnect.netflix.com/en/) | Appliances dentro do provedor de internet, pré-carregados antes de enviar e atualizados por cargas noturnas; peering gratuito; mais de 1.000 parceiros. | Lido |
| [Huang et al., "Using the Buffer to Avoid Rebuffers" (arXiv 1401.2209, 2014; versão SIGCOMM 2014 "A Buffer-Based Approach to Rate Adaptation")](https://arxiv.org/abs/1401.2209) | Escolher a taxa pelo nível do buffer em vez de estimar a banda; testado em milhões de usuários da Netflix; 20% menos rebuffer com a mesma taxa média, segundo os autores. | Abstract |
| [YouTube, "Reimagining video infrastructure to empower YouTube"](https://blog.youtube/inside-youtube/new-era-video-infrastructure/), 21/04/2021 | Chip próprio de transcodificação (Argos VCU); VP9 exige muito mais computação que H.264; ganho de 20 a 33x em eficiência de computação; >500 horas enviadas por minuto. | Lido |
| [InfoQ sobre a série "Behind the Streams" da Netflix](https://www.infoq.com/news/2025/12/netflix-live-streaming-pipeline), 05/12/2025 | Ao vivo: ingestão na nuvem, origem própria, segmentos empurrados à borda, pipelines redundantes entre regiões, centro de controle. | Lido |
| [Netflix, "Behind the Streams: Live at Netflix. Part 1"](https://netflixtechblog.com/behind-the-streams-live-at-netflix-part-1-d23f917c2f40), 2025 | Fonte primária da série sobre ao vivo. | Não lido (Medium bloqueia) |
| Netflix, "Per-Title Encode Optimization", dez/2015 | Escada de bitrate por título, não fixa. Conhecido só por fontes secundárias (Streaming Media, Fortune). | Não lido |

**Lições aprendidas reais**
- A rede do provedor é parte do sistema: a Netflix leva o cache para dentro do ISP e enche fora do horário de pico (Open Connect).
- Estimar banda é frágil; olhar o buffer, que é o estado que importa, reduziu rebuffer (Huang et al.).
- Codec mais eficiente desloca custo de banda para custo de computação, a ponto de justificar hardware próprio (YouTube).
- Ao vivo não tem pré-carga: a Netflix construiu origem e pipeline próprios e redundância entre regiões (InfoQ/Netflix).
- **Atenção:** a luta Tyson x Paul (15/11/2024) teve problemas de buffering amplamente noticiados, mas não encontrei postmortem oficial da Netflix. Explicações específicas que circulam (por exemplo, limitação do S3) vêm de blogs não confirmados. Não usar como fato.

**Simulador:** player com controle de banda oscilante; o leitor alterna entre algoritmo por estimativa de banda e por buffer e vê qualidade e pausas no gráfico. Segundo modo: escada fixa contra escada por título para um desenho animado e um filme de ação.

---

## 8. Localização e corridas (indexação geoespacial)

**Trade-off central:** grade simples e rápida (geohash, quadrados) contra grade com vizinhança uniforme (hexágonos, esfera), e estado efêmero em memória contra persistência.

| Fonte | O que ensina | Selo |
|---|---|---|
| [Uber, "H3: Uber's Hexagonal Hierarchical Spatial Index"](https://www.uber.com/blog/h3/), Isaac Brodsky, 27/06/2018 | Hexágono tem a mesma distância a todos os vizinhos; 16 resoluções; usado para oferta e demanda por célula (preço dinâmico). Filhos só aproximadamente contidos no pai. | Lido |
| [Uber, "Ringpop: Open Source Library for Scalable, Fault-Tolerant Applications"](https://www.uber.com/blog/ringpop-open-source-nodejs-library/), 04/02/2016 | Membership por gossip (SWIM), hash consistente, encaminhamento de requisição. Nasceu porque o serviço geoespacial buscava em todos os carros a cada pedido. | Lido |
| [Daniel Hochman (Lyft), "Geospatial Indexing at Scale: The 15 Million QPS Redis Architecture Powering Lyft", RedisConf17](https://www.slideshare.net/DanielHochman/geospatial-indexing-at-scale-the-15-million-qps-redis-architecture-powering-lyft) | Lock global no banco original; região como chave criou shard quente; expiração em massa travou o Redis; sorted sets por geohash com score de tempo; Redis GEO bom para protótipo. | Lido (slides) |
| [S2 Geometry, overview](http://s2geometry.io/about/overview) | Células na esfera evitam as distorções de projeções planas (Mercator, polos, meridiano 180°). | Lido (página curta) |

**Lições aprendidas reais**
- A chave de shard óbvia (região, cidade) concentra carga onde há demanda: shard quente (Lyft).
- Localização é estado efêmero: o problema difícil é expirar motoristas inativos em escala, não guardar pontos (Lyft).
- Hexágonos simplificam vizinhança e suavização, com preço na hierarquia imperfeita (Uber H3).
- **Análise própria:** cursos tratam "achar o motorista mais próximo" como o problema. Na prática, matching considera tempo de chegada pela malha viária, não distância em linha reta; não encontrei fonte primária recente da Uber ou Lyft sobre o dispatch atual. Lacuna para buscar antes do artigo.

**Simulador:** mapa com motoristas se movendo; o leitor troca entre grade quadrada (geohash) e hexagonal e vê os erros de borda (dois carros a 1 metro em células diferentes) e o número de células consultadas para um raio.

---

## 9. Métricas e alertas

**Trade-off central:** consistência e completude contra disponibilidade e dados recentes. Monitoramento prefere perder pontos a atrasar um alerta.

| Fonte | O que ensina | Selo |
|---|---|---|
| [Pelkonen et al., "Gorilla: A Fast, Scalable, In-Memory Time Series Database", VLDB 2015](https://www.vldb.org/pvldb/vol8/p1816-teller.pdf) | Dados recentes valem mais; aceita perder pequenas quantidades de dados na escrita para ficar disponível; delta-of-delta e XOR reduzem 10x o armazenamento; 73x menos latência e 14x mais vazão que o HBase. Lição: "alta disponibilidade vence eficiência de recursos". | Abstract (resumo e trechos lidos; resumo de Adrian Colyer também lido) |
| [Adams et al., "Monarch: Google's Planet-Scale In-Memory Time Series Database", VLDB 2020](https://www.vldb.org/pvldb/vol13/p3181-adams.pdf) | Troca consistência por disponibilidade; descarta escritas atrasadas e devolve dados parciais; mantém tudo em memória para não depender de Bigtable/Spanner, que dependem dele (dependência circular). Zonas regionais autônomas com consulta global. | Abstract (resumo, introdução e seção 2 lidos) |
| [Prometheus, "Storage"](https://prometheus.io/docs/prometheus/latest/storage/) | Blocos de 2 h, WAL, compaction; armazenamento local não é clusterizado nem replicado; 1 a 2 bytes por amostra; cortar séries ajuda mais que aumentar o intervalo. | Lido |
| [Google SRE Book, "Monitoring Distributed Systems"](https://sre.google/sre-book/monitoring-distributed-systems/), Rob Ewaschuk | Quatro sinais de ouro; alertar no sintoma; todo alerta deve ser acionável; latência em histograma, não média. | Lido |
| [Datadog, "2023-03-08 incident: A deep dive into our incident response"](https://www.datadoghq.com/blog/2023-03-08-multiregion-infrastructure-connectivity-issue/), 16/05/2023 | Atualização automática do systemd apagou rotas do Cilium em dezenas de milhares de nós, em várias regiões ao mesmo tempo (mesma janela de atualização). Lição: priorizar dados em tempo real e alertas sobre histórico ao degradar. | Lido |

**Lições aprendidas reais**
- O sistema de alerta não pode depender do que ele vigia: o Monarch fica em memória para não depender do armazenamento do Google (Monarch); Slack e Roblox perderam o monitoramento junto com a rede/Consul (casos 4 e 10).
- Degradar bem é escolher o que sobrevive: dados recentes e alertas antes do histórico (Datadog; Gorilla).
- Regiões "independentes" ficam acopladas por detalhes como janela de atualização do sistema operacional (Datadog).
- Cardinalidade é o custo real: menos séries rende mais que coletar com menos frequência (Prometheus).

**Simulador:** dois painéis com o mesmo incidente: um banco consistente que espera todas as réplicas e um que descarta pontos atrasados. O leitor vê qual dispara o alerta primeiro e o que cada um mostra durante uma partição.

---

## 10. Banco chave-valor distribuído

**Trade-off central:** disponibilidade e latência previsível (quórum relaxado, resolução de conflito) contra consistência forte; e automação de operação contra o raio de explosão dela.

| Fonte | O que ensina | Selo |
|---|---|---|
| [DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007](https://www.allthingsdistributed.com/2007/10/amazons_dynamo.html) | Hash consistente, vector clocks, quórum relaxado com hinted handoff, Merkle trees, gossip. SLA no percentil 99,9 (ex.: 300 ms). | Abstract (post de 02/10/2007 com resumo) |
| [Elhemali et al., "Amazon DynamoDB: A Scalable, Predictably Performant, and Fully Managed NoSQL Database Service", USENIX ATC 2022](https://www.usenix.org/conference/atc22/presentation/elhemali) | Dez anos de operação: previsibilidade acima de pico, tráfego desigual entre partições, justiça entre clientes. Pico de 89,2 mi req/s no Prime Day 2021. | Abstract |
| [Lakshman e Malik, "Cassandra: A Decentralized Structured Storage System", LADIS 2009](https://www.cs.cornell.edu/projects/ladis2009/papers/lakshman-ladis2009.pdf) | Nasceu para a busca na caixa de entrada do Facebook: bilhões de escritas por dia, falha como norma. | Abstract (resumo e introdução) |
| [AWS, "Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia (US-EAST-1) Region"](https://aws.amazon.com/message/101925/), evento de 19-20/10/2025 | Corrida latente entre dois "DNS Enactors" deixou o endpoint regional do DynamoDB com registro DNS vazio; efeito cascata em EC2 (colapso congestivo no gerenciador de leases) e NLB (health checks oscilando). | Lido |
| [Roblox, "Roblox Return to Service 10/28-10/31 2021"](https://about.roblox.com/newsroom/2022/01/roblox-return-to-service-10-28-10-31-2021/), 20/01/2022 | 73 horas fora: recurso de streaming do Consul com contenção e freelist do BoltDB crescendo; um único cluster Consul para descoberta, agendamento e segredos; monitoramento dependia do Consul. | Lido |
| [GitHub, "October 21 post-incident analysis"](https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/), 2018 | Partição de rede de 43 s levou o Orchestrator a promover primários na costa oeste; escritas divergentes; 24 h 11 min degradado; escolha por integridade de dados sobre velocidade. | Lido |

**Lições aprendidas reais**
- O ponto fraco de um banco "altamente disponível" costuma ser a automação em volta dele (DNS, failover), não o protocolo de replicação (AWS 2025; GitHub 2018).
- 43 segundos de partição custaram 24 horas porque o failover automático cruzou região e criou escritas conflitantes (GitHub).
- Um KV de configuração compartilhado por tudo vira ponto único de falha da empresa (Roblox).
- Recuperação também precisa de limite de velocidade: AWS passou a limitar quanta capacidade um failover por health check pode remover (AWS 2025); Roblox religou tráfego aos poucos (Roblox).
- Para o cliente, previsibilidade vale mais que pico (DynamoDB 2022; Dynamo mede no p99,9).

**Simulador:** anel de hash consistente com N, R e W ajustáveis. O leitor derruba nós, cria partição e vê leituras obsoletas, hinted handoff e conflitos; um botão "failover automático entre regiões" reproduz o cenário do GitHub.

---

## 11. Pagamentos

**Trade-off central:** exatamente uma vez para o usuário, sobre redes que só garantem "pelo menos uma vez": idempotência, livro-razão imutável e conciliação contra simplicidade e latência.

| Fonte | O que ensina | Selo |
|---|---|---|
| [Stripe, "Designing robust and predictable APIs with idempotency"](https://stripe.com/blog/idempotency), Brandur Leach, 22/02/2017 | Chave de idempotência no cabeçalho; retry com backoff exponencial e jitter; servidor devolve resultado guardado se só a resposta se perdeu. | Lido |
| [Brandur Leach, "Implementing Stripe-like Idempotency Keys in Postgres"](https://brandur.org/idempotency-keys), 27/10/2017 | Fases atômicas entre chamadas externas, pontos de recuperação, jobs só liberados após o commit, "completer" e "reaper" (chaves ~72 h). | Lido |
| [Airbnb, "Avoiding Double Payments in a Distributed Payments System"](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb), Jon Chew, abr/2019 | Biblioteca Orpheus: fases pré-RPC, RPC, pós-RPC; erros retentáveis e não retentáveis; leitura no primário. | Não lido (403; só resumos secundários) |
| [Shopify, "10 Tips for Building Resilient Payment Systems"](https://shopify.engineering/building-resilient-payment-systems), Bart de Water, 28/07/2022 | Timeouts curtos (1 s conexão, 5 s leitura), circuit breaker por país, Lei de Little, idempotência (chaves de ~24 h), conciliação com parceiros, teste de carga. | Lido |
| [Stripe, "Ledger: Stripe's system for tracking and validating money movement"](https://stripe.dev/blog/ledger-stripe-system-for-tracking-and-validating-money-movement), Ilya Ganelin, 16/02/2024 | Log imutável de dupla entrada; contas de compensação devem zerar; ~5 bi de eventos/dia; correção por reversão e reprocessamento com revisão. | Lido |
| [Square, "Books, an immutable double-entry accounting database service"](https://developer.squareup.com/blog/books-an-immutable-double-entry-accounting-database-service/), 16/10/2019 | Lançamentos que somam zero; só acrescentar; corrigir com lançamento de correção; Spanner; três pessoas mantinham. | Lido |
| [Banco Central, Relatório Anual do SPI 2025](https://www.bcb.gov.br/content/estabilidadefinanceira/relatorios_SPI/relatorio_anual_spi_2025.pdf) e [Manual de Tempos do Pix](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/IX_ManualdeTemposdoPix.pdf) | SPI liquida cada transação em tempo real, bruta, 24x7, em moeda de banco central; prazos máximos por etapa. Visto só por trechos na busca. | Não lido (PDF não legível pela ferramenta) |

**Lições aprendidas reais**
- Idempotência é desenho de ponta a ponta: chave do cliente, estado no servidor, fases atômicas e processo que termina o que ficou pela metade (Stripe; Brandur).
- O problema não é o banco local, é a mutação externa que não volta atrás (Brandur).
- Em pagamentos, erro raro acontece várias vezes por dia; timeouts padrão de 60 s são perigosos (Shopify).
- Livro-razão imutável troca "corrigir o dado" por "registrar a correção": auditoria grátis, correção cara e revisada (Stripe Ledger; Square Books).
- Conciliação com o parceiro é parte do sistema, não relatório de fim de mês (Shopify; Stripe Ledger).
- **Lacuna:** Nubank e Pix do lado de uma instituição participante não têm texto público de engenharia que eu tenha lido. Se o artigo quiser um caso brasileiro, ler o Manual de Interfaces do SPI/DICT e procurar palestras da Nubank (Datomic) antes.

**Simulador:** "o timeout no meio do pagamento". O leitor cobra, corta a rede em pontos diferentes (antes, durante, depois da chamada ao adquirente) e tenta de novo com e sem chave de idempotência; o livro-razão ao lado mostra cobranças duplicadas ou a conta de compensação que não zera.

---

## 12. Aplicação com LLM em produção

**Trade-off central:** qualidade e flexibilidade do modelo contra custo, latência e previsibilidade; e avaliação automatizada contra o que o usuário de fato percebe.

| Fonte | O que ensina | Selo |
|---|---|---|
| [Anthropic, "A postmortem of three recent issues"](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues), 17/09/2025 | Três bugs de infraestrutura degradaram respostas por semanas: roteamento para servidores de contexto longo (até 16% das requisições do Sonnet 4 numa hora), configuração de TPU corrompendo saída, bug de compilador no top-k aproximado. Avaliações existentes não pegaram; privacidade limita a reprodução. | Lido |
| [Anthropic, "Building effective agents"](https://www.anthropic.com/engineering/building-effective-agents), 19/12/2024 | Workflow (caminho predefinido) contra agente (modelo decide); começar simples; agentes trocam latência e custo por desempenho. | Lido |
| [Claude Docs, "Prompt caching"](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | Cache por prefixo exato (ferramentas, sistema, mensagens); TTL de 5 min ou 1 h; escrita custa mais, leitura bem menos; mudar ferramentas invalida tudo. | Abstract (lidos ~100 mil de ~157 mil caracteres) |
| [GitHub, "The architecture of today's LLM applications"](https://blog.github.com/ai-and-ml/llms/the-architecture-of-todays-llm-applications/), Nicole Choi, 30/10/2023 (atualizado 07/02/2024) | Componentes: enriquecimento de entrada, embeddings e banco vetorial, cache de LLM, classificador de conteúdo, telemetria; avaliar offline e online. | Lido |
| [Hamel Husain, "Your AI Product Needs Evals"](https://hamel.dev/blog/posts/evals/), 29/03/2024 | Três níveis: testes unitários, avaliação humana e por modelo, teste A/B; olhar os dados; caso Rechat. | Lido |
| [Uber, "QueryGPT – Natural Language to SQL Using Generative AI"](https://www.uber.com/blog/query-gpt/), 19/09/2024 | RAG simples degradou com mais tabelas; agentes estreitos (intenção, tabela, poda de colunas); tabelas alucinadas seguem sem solução; ~78% dos usuários do piloto disseram economizar tempo. | Lido |
| [Shopify, "Building production-ready agentic systems: Lessons from Shopify Sidekick"](https://shopify.engineering/building-production-ready-agentic-systems), Andrew McNamara, 26/08/2025 | Acima de ~50 ferramentas o comportamento fica imprevisível; instruções sob demanda preservam o cache; conjuntos de verdade a partir de conversas reais; juiz LLM calibrado com humanos (Kappa 0,02 para 0,61 contra 0,69 humano); reward hacking no treino. | Lido |
| [DoorDash, "Path to high-quality LLM-based Dasher support automation"](https://careersatdoordash.com/blog/large-language-modules-based-dasher-support-automation/), 17/09/2024 | RAG com guardrail em dois níveis (similaridade semântica, depois LLM) e juiz LLM para monitorar; 90% menos alucinação e 99% menos problemas graves de conformidade, segundo a empresa. | Não lido (403; só trechos na busca) |

**Lições aprendidas reais**
- Degradação de qualidade pode vir da infraestrutura, não do modelo, e passar pelas avaliações; o conserto inclui avaliação contínua em produção (Anthropic 2025).
- Modelo funciona melhor com tarefas estreitas; decompor ajudou mais que um prompt gigante (Uber QueryGPT; Shopify).
- Juiz automático só vale depois de calibrado com humanos; a concordância humana é o teto (Shopify).
- Cache de prompt é decisão de arquitetura: ordem do prompt e estabilidade das ferramentas definem custo (Claude Docs; Shopify, instruções sob demanda).
- **Análise própria:** o "rate limiter" aqui se mede em tokens, não em requisições, e o fornecedor também limita você. É o caso 2 de novo, com custo variável por requisição.

**Simulador:** calculadora de custo e latência por conversa. O leitor move blocos do prompt (ferramentas, sistema, documentos, mensagem) e vê o que entra no cache; liga "timestamp no prompt de sistema" e vê o cache zerar.

---

## Postmortems transversais (servem a vários casos)

| Fonte | Casos | Selo |
|---|---|---|
| [Cloudflare, "Cloudflare outage on November 18, 2025"](https://blog.cloudflare.com/18-november-2025-outage/) | 2, 9, 12: arquivo de configuração gerado internamente dobrou de tamanho após mudança de permissão no ClickHouse, passou do limite de 200 features e derrubou o proxy (~5h45). Lição: validar configuração interna como entrada de usuário; kill switches globais. | Lido |
| Slack 2021, AWS us-east-1 2025, GitHub 2018, Roblox 2021, Datadog 2023 | já listados nos casos 4, 9 e 10 | Lido |

---

## Contagem

Fontes únicas (três aparecem em dois casos: Discord 2017, Shopify 10 tips e InfoQ/Netflix ao vivo):

- Lido: 45
- Abstract: 10
- Não lido: 9
- Total: 64

## Análise crítica

Onde os cursos de entrevista simplificam e onde a realidade dói (**análise própria**, apoiada nas fontes acima):

1. **O algoritmo raramente é o problema; o estado e a operação são.** Cursos gastam tempo em token bucket contra janela deslizante, geohash contra quadtree. As falhas reais vieram de réplica servindo janela velha (GitHub), shard quente por chave óbvia (Lyft), tombstones (Discord), expiração em massa (Lyft).
2. **A automação em volta derruba mais que o núcleo.** AWS 2025 (DNS automatizado), GitHub 2018 (failover automático), Slack 2021 (autoscaling lendo sinal errado), Cloudflare 2025 (arquivo de configuração gerado). Curso de entrevista quase nunca desenha o plano de controle.
3. **Dependências circulares no monitoramento se repetem.** Slack, Roblox e o desenho do Monarch apontam o mesmo: quem alerta não pode depender de quem é vigiado. Raramente aparece em entrevista.
4. **"Exatamente uma vez" não existe na rede; existe no desenho.** Pagamentos reais combinam idempotência, livro-razão imutável e conciliação. Cursos costumam parar na chave de idempotência.
5. **Números de 2013 envelhecem.** Twitter, Facebook typeahead e WhatsApp são de 2010 a 2014. Servem para o raciocínio (fan-out, pré-carga, conexões por servidor), não como retrato atual. Feeds hoje são pipelines de ranqueamento.
6. **Recuperação é um modo de operação com projeto próprio.** Volta de feriado (Slack), religar tráfego aos poucos (Roblox), limite de capacidade removida em failover (AWS). Cursos tratam só o estado estável.
7. **Viés das fontes.** Engenharia publica vitórias e postmortems maduros; não publica o que ainda dói. Números de blog são autorreportados (DoorDash, Shopify). Fontes de Medium (Netflix, Airbnb) ficaram bloqueadas: a cobertura de Netflix aqui é mais fraca do que deveria.
8. **Lacunas a fechar antes de escrever:** dispatch atual de Uber/Lyft (caso 8), post original do feed do X (caso 5), Airbnb Orpheus original e caso brasileiro de Pix (caso 11), Netflix RENO e Behind the Streams originais (casos 3 e 7), artigos completos de Memcache/TAO (leases, consistência entre regiões).

## Ordem de leitura sugerida

1. Google SRE Book, monitoramento (vocabulário comum para todos os casos).
2. Dynamo 2007, depois DynamoDB 2022 (dez anos de lições entre um e outro).
3. Stripe rate limiters, depois GitHub rate limiter (algoritmo, depois operação).
4. Stripe idempotency, Brandur, Shopify 10 tips, Stripe Ledger.
5. Discord 2017, Discord Elixir 2017, Discord 2023 (a mesma empresa em três momentos).
6. Twitter timelines (High Scalability), Memcache NSDI 2013, TAO.
7. Facebook typeahead, LinkedIn Cleo, Galene.
8. Uber H3, Ringpop, slides da Lyft.
9. Gorilla, Monarch, Prometheus storage.
10. Open Connect, Huang et al., YouTube Argos, InfoQ sobre ao vivo.
11. Uber RAMEN, LinkedIn ATC.
12. Building effective agents, Hamel evals, Uber QueryGPT, Shopify Sidekick, postmortem da Anthropic.
13. Postmortems em bloco, como fechamento: GitHub 2018, Slack 2021, Roblox 2021, Datadog 2023, AWS 2025, Cloudflare 2025.
