# Dossiê: Postmortems que ensinam (Redis como dependência crítica)

Artigo: `src/content/blog/redis-postmortems-que-ensinam.mdx` (nível Staff). Pesquisa feita em 11 de dezembro de 2026. Selos como no `00-referencias.md`: **Lido** (vi o texto integral, ou a ferramenta leu a página inteira e devolveu trechos literais que conferi), **Abstract** (resumo ou trechos de busca), **Não lido**.

Critério de entrada: postmortem público da própria empresa (blog, página de status ou relato de engenharia), com data e link. Relato de blog pessoal sem empresa identificável ficou de fora, mesmo quando "bom demais" (a busca devolveu vários, alguns declaradamente hipotéticos).

## Incidentes novos (contados no artigo)

| Incidente | Fonte | O que diz | Selo | Classe de falha |
|---|---|---|---|---|
| GitHub, 28/01/2016 | [January 28th Incident Report](https://github.blog/news-insights/company-news/january-28th-incident-report/), Scott Sanders, 2016-02-03 | Falha de energia reiniciou pouco mais de 25% dos servidores; discos de uma classe de hardware não voltaram (firmware). Vários clusters Redis perderam membros, alguns todos. Indisponível por 2 h 06 min. "We had inadvertently added a hard dependency on our Redis cluster being available within the boot path of our application code." Mudanças: testes garantindo que os processos sobem com sistemas externos fora; circuit breakers para degradar; ferramentas internas de recuperação com a mesma exigência de disponibilidade; firmware. | Lido | Dependência escondida no boot |
| Grab, 15/02/2019 | [Preventing Pipeline Calls from Crashing Redis Clusters](https://engineering.grab.com/preventing-pipeline-calls-from-crashing-redis-clusters), Michael Cartmell, Jiahao Huang, Sandeep Kumar, 2019-05-06 | ElastiCache em cluster, 3 shards × 2 réplicas. Uma réplica falhou; leituras iam para réplicas (`ReadOnly`, sem `RouteByLatency`); a biblioteca falhava o pipeline inteiro por um erro e só recarregava o estado do cluster uma vez por minuto. "roughly only 1 in 21 calls to Apollo ... succeeded" por cerca de um minuto. "completely breached our intention of having multiple replicas." Correções: cliente separado para pipeline com `RouteByLatency`, erro por comando, recarregar topologia no erro de pipeline. | Lido (trechos literais conferidos) | Cliente: redundância que vira ponto único |
| Discord, 13/10/2017 | [Unavailable Guilds & Connection Issues](https://discordstatus.com/incidents/qk9cdgnqnhcn), Discord, 2017-10-13/16 | Migração automática do GCP derrubou o primário de um Redis usado pela API; o failover aconteceu, mas disparou um defeito conhecido de tratamento de failover nas instâncias da API (correção já agendada). Cache de borda mal configurado, Cassandra não crítico caiu, nós de guilds/sessions/push em pane, reinício total com milhões de clientes reconectando em cerca de 20 min; um ajuste de reconexão estava errado por erro humano. 14:01–16:52 PDT. Ações: priorizar correções de failover, alertas novos. | Lido | Failover do servidor certo, cliente errado; cascata |
| Coinbase, 29/01/2021 | [Incident Post Mortem: January 29, 2021](https://www.coinbase.com/blog/incident-post-mortem-january-29-2021), Coinbase | Reboot de um nó Memcached → falhas de cache simultâneas → manada de consultas ao cluster Redis de cotações (spot rates); 50× mais conexões; CPU a 100%; timeouts impediam Memcached e CDN de reabastecer; o ciclo manteve o Redis sobrecarregado. api.coinbase.com fora das 4:25 às 9:31 PST. Métricas vinham de `INFO commandstats` sem `failed_calls`/`rejected_calls`, e o monitor do cliente não contava timeouts: só se viam chamadas bem-sucedidas, que caíam. Remediação: cluster dimensionado corretamente, auditoria dos outros. | Abstract (página devolveu 403; trechos literais via busca e espelhos; não li o texto inteiro nem a lista completa de ações). Revisão de 11/12: "50×" aparece só em resumo de busca e com outra redação (pools de conexão dos clientes); `commandstats` sem campos de falha e "outros clusters auditados" não confirmados, retirados do artigo. Trechos também dizem: escalar a máquina no lugar não aliviou a CPU, saída foi cluster novo muito maior e ajuste de pools; cluster sem réplicas de leitura; reinício do Memcached descoberto depois. | Manada vinda de outro cache; laço que se sustenta; monitor cego |
| Kenna Security, sem data (contado em 2019) | [What if I called FLUSHALL on your Redis instance?](https://www.honeybadger.io/blog/safeguarding-redis/), Joshua Wood (Honeybadger), 2019-08-05 | Relato de uma SRE da Kenna: mudança de código quebrou valores antigos do cache; em vez de reverter, alguém rodou `Rails.cache.data.flushdb`; o cache também guardava relatórios do Elasticsearch, que "lit up like a Christmas Tree", CPU no máximo em todos os nós. Mudança: consoles de produção somente leitura por padrão. Recomenda `rename-command`. | Lido | Comando humano; carga empurrada para o vizinho |
| Redis Cloud, 08/02/2016 | [February 8th outage – post-mortem](https://redis.io/blog/february-8th-outage-post-mortem/), DevOps Team (Redis Labs), 2016-02-10 | Atualização semanal de componente "não crítico" travou processo de gestão em laço infinito; 1 nó caiu (failover ok), depois mais 4: maioria perdida, recuperação manual. 17:45 → 95% às 19:30 → total às 20:38 UTC. Bancos sem persistência voltaram vazios e imediatos; com persistência, recuperação proporcional ao tamanho. O provedor de DNS limitou as exclusões e as repetições falharam, alongando a queda. Ações: suspender upgrades semanais, revalidar QA, tratar limitação de DNS. | Lido | Serviço gerenciado não é imune; recuperação proporcional ao tamanho |

## Casos já contados na série (citar em uma frase com link)

| Caso | Onde foi contado | Classe |
|---|---|---|
| OpenAI, março de 2023 | `redis-cluster-na-pratica` | Defeito no cliente entrega dado de outro usuário |
| Twilio, julho de 2013 | `redis-atomico-nao-e-transacional`, `redis-quando-cai` | Redis como verdade de cobrança; primário volta sem estado |
| GitHub, março de 2026 | `redis-filas`, `redis-quando-cai` | Failover que deixa o cluster sem primário gravável |
| GitLab, maio de 2026; AppSignal 2018; Slack 2016/17 | `redis-filas`, `fila-topico-e-log`, `sincrono-ou-assincrono` | Memória cheia em fila |
| GitLab 2022 (eviction), GitLab 2020 e Medusa 2026 (varredura) | `redis-um-thread-so` | Um thread saturado |
| PostHog 2025 | `redis-rate-limiting` | Limitador com chave errada |
| redis-operator 2026 | `redis-quando-cai` | Primário vazio apagando réplicas |

## Apoio para a seção staff

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| ACL | [ACL](https://redis.io/docs/latest/operate/oss_and_stack/management/security/acl/), documentação Redis | Segurança operacional como objetivo explícito (worker não precisa de `FLUSHALL`); categoria `@dangerous` inclui `FLUSHALL`, `KEYS`, `CONFIG`, `DEBUG`...; padrão de chave não limita `FLUSHALL`/`FLUSHDB`/`SWAPDB`; exemplo `-flushall -flushdb -swapdb`. | Lido |
| INFO | [INFO](https://redis.io/docs/latest/commands/info/), documentação Redis | `rejected_calls`, `failed_calls` em commandstats; `errorstats`; `evicted_keys`, `keyspace_misses`, `rejected_connections`, `latest_fork_usec`. | Lido (trechos) |
| Toxiproxy | [Shopify/toxiproxy](https://github.com/Shopify/toxiproxy) e [Building and testing resilient Ruby on Rails applications](https://shopify.engineering/building-and-testing-resilient-ruby-on-rails-applications), Simon Eskildsen, 2015-01-29 | Proxy TCP para simular rede; toxics `latency`, `down`, `timeout`, `reset_peer` etc.; README usa Redis como exemplo. O post apresenta a matriz de resiliência (serviço × seção do app, degradado e fora), com testes automatizados. Não cita incidente com Redis. | Lido |
| Game day | [REL12-BP05 Conduct game days regularly](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel_testing_resiliency_game_days_resiliency.html), AWS Well-Architected | Ensaio de resposta a falha simulada em ambiente parecido com produção, testando sistema, processo e pessoas; terminar com lições documentadas. | Abstract |
| Pre-mortem | [Performing a Project Premortem](https://hbr.org/2007/09/performing-a-project-premortem), Gary Klein, HBR, set. 2007 | Supor que o projeto já fracassou e listar por quê, em rodada. | Abstract |
| Falha metaestável | [Metastable Failures in Distributed Systems](https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s11-bronson.pdf), Bronson, Aghayev, Charapko, Zhu, HotOS 2021 | Estado de sobrecarga que persiste depois que o gatilho passa, sustentado por efeitos como repetições; exemplo com cache *look-aside*. | Abstract (PDF não extraiu texto) |

## Fontes descartadas

- Vários "postmortems" em Medium, DEV, sites de ferramentas (sessões despejadas, OOM com 180 mil sessões, FLUSHALL de US$ 1,2 milhão): sem empresa identificável, números não verificáveis, alguns declarados hipotéticos. **Não usar.**
- Moodle (02687.com): relato plausível de `maxmemory` sem política despejando sessões, mas de autor não identificado. Não usado.
- Persistência/fork: não achei postmortem de empresa que ligue queda a `fork`/BGSAVE. O artigo não inventa; o tema já está em `redis-um-thread-so` e `redis-quando-cai`.

## Análise crítica

- **O servidor Redis quase nunca é o culpado principal.** Dos seis incidentes novos, só o Redis Cloud é defeito do lado do servidor (e do software de gestão do fornecedor, não do Redis em si). Nos outros, o Redis fez o que prometia; falhou o cliente (Grab, Discord), o papel que ele assumiu sem decisão (GitHub), a camada acima (Coinbase) ou uma pessoa (Kenna). **Análise própria.** Tese do artigo: o incidente mora na fronteira.
- **"Defeito conhecido" aparece demais.** Discord já tinha a correção agendada; GitHub diz "inadvertently"; Coinbase admite cluster subdimensionado. Postmortem não revela o desconhecido, revela o que ninguém priorizou. Gancho para o pre-mortem.
- **Redundância não protege do cliente.** Grab e Discord tinham réplica e failover funcionando no servidor. Lição de staff: failover é evento do sistema inteiro, e precisa de ensaio com o cliente real.
- **Cache que cai empurra carga para quem está atrás**: Coinbase (Memcached → Redis) e Kenna (Redis → Elasticsearch) são o mesmo mecanismo em camadas diferentes. O Redis pode ser a vítima, não só a causa.
- **Monitorar só sucesso é cegueira** (Coinbase). Alertas mínimos: erros e timeouts do lado do cliente, `failed_calls`/`rejected_calls`, `rejected_connections`, conexões, `evicted_keys`, taxa de misses.
- **Limite:** Coinbase está como Abstract; reler a página na íntegra antes de publicar (a ferramenta devolveu 403). Kenna é relato de segunda mão num blog de outra empresa, sem data do incidente.
