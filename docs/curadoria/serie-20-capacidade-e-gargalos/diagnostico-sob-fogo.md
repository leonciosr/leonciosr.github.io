# Dossiê: Diagnóstico sob fogo: onde olhar nos primeiros 15 minutos (Série 20, artigo 6, Staff)

Pesquisa feita em **19 de dezembro de 2026**. Selos conforme `00-referencias.md` desta pasta: **Lido** (página primária aberta nesta rodada), **Lido (espelho)** (texto integral lido numa cópia fiel porque a origem recusou a leitura automática), **Abstract** (resumo de busca ou cobertura secundária; números só atribuídos), **Lido (série N)** (fonte já auditada em outro dossiê).

**Pergunta central:** com o alerta de latência tocando, qual sequência de perguntas separa saturação, contenção e dependência lenta, e acha onde a espera começa, sem destruir evidência nem piorar o incidente?

**Tese:** nos primeiros quinze minutos o objetivo não é a causa raiz, é **achar onde a espera começa**. O sintoma aparece em quem chama; a causa mora no primeiro recurso que tem fila. As quatro perguntas, em ordem (o que mudou, onde está a fila, quem está saturado, quem espera quem), levam até ele; a mitigação começa assim que se sabe *onde*, e as três ações reflexas (reiniciar em massa, escalar contra a dependência, repetir chamadas) aumentam a fila no mesmo ponto.

## Fronteiras

- **Série 23** (`incidentes-graves-e-postmortems-sem-teatro`): papéis, comando, comunicação, mitigações genéricas e pós-incidente. Este artigo não repete papéis; cumpre a promessa feita lá ("onde olhar primeiro nesses minutos fica para um artigo futuro sobre diagnóstico sob fogo") e só referencia as mitigações genéricas.
- **Série 23** (`atribuir-em-minutos-...`): a pergunta "o que mudou" em profundidade (carimbo de versão e flag, coorte). Aqui ela é só o primeiro passo, com link.
- **Série 23** (`opentelemetry-e-eventos-largos`): o evento largo como meio de agrupar a população afetada. Aqui ele aparece como ferramenta da pergunta 4.
- **Artigos 1 a 5 desta série:** cada um entrega um sinal (em voo, espera por conexão, `CLOSE_WAIT`, `conntrack`, estrangulamento de CPU, réplicas subindo com λ estável). Este artigo os amarra num roteiro, sem reexplicar.
- **Série 17** (`escalar-o-relacional`): tabela "qual recurso acabou" do lado do banco. Aqui só o uso de `pg_stat_activity` com `wait_event` sob fogo.

## Fontes

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Método USE | [The USE Method](https://www.brendangregg.com/usemethod.html), Brendan Gregg (atualizado 24/08/2017, marco) | Para cada recurso, utilização, saturação e erros. Saturação = trabalho extra que o recurso não atende, em geral enfileirado. Recursos de software (mutex: tempo segurado e threads esperando; pools de threads; descritores de arquivo). "Resolve cerca de 80% dos problemas de servidor com 5% do esforço" (palavras dele). Médias de 5 min com no máximo 80% escondiam segundos a 100% com latência. | **Lido** |
| Método RED | [The RED Method: How to Instrument Your Services](https://grafana.com/blog/the-red-method-how-to-instrument-your-services/), Grafana, ago/2018 (palestra de Tom Wilkie, marco) | Taxa, erros e duração por serviço. Wilkie: RED olha o usuário, USE olha a máquina; complementares. | **Abstract** |
| Quatro sinais dourados | [Google SRE Book, cap. 6](https://sre.google/sre-book/monitoring-distributed-systems/) (2016, marco) | Latência (separando sucesso de erro), tráfego, erros, saturação. | **Lido (série 12)** |
| `pg_stat_activity` | [PostgreSQL: Monitoring Statistics](https://www.postgresql.org/docs/current/monitoring-stats.html) (doc viva) | Colunas `wait_event_type` e `wait_event`; estados `active`, `idle in transaction`; tipos `Lock`, `LWLock`, `IO`, `Client`, `IPC`. | **Lido** |
| `pg_blocking_pids` | Documentação do PostgreSQL, funções de informação do sistema | Retorna os processos que bloqueiam um dado processo. | **Abstract** (função conhecida desde a 9.6; página não reaberta nesta rodada) |
| eBPF e latência de fila de execução | [Noisy Neighbor Detection with eBPF](https://noise.getoto.net/2024/09/10/noisy-neighbor-detection-with-ebpf/), Netflix TechBlog, 10/09/2024 (Fernandez, Dabdoub, Koch, Tkachuk) | Latência da fila de execução por contêiner via `sched_wakeup`, `sched_wakeup_new`, `sched_switch`; preempções classificadas por causa. Exemplo: p99 de outro contêiner de ~83 µs para 131 ms. Custo estimado: menos de 600 ns por gancho. `perf` é caro e chega tarde. Alerta: a latência de fila sozinha engana quando o contêiner é estrangulado pela cota. | **Lido (espelho)**: origem devolveu 403 |
| Perfilamento no OpenTelemetry | [OpenTelemetry Profiles Enters Public Alpha](https://opentelemetry.io/blog/2026/profiles-alpha/) (2026; a cobertura da Datadog data o anúncio em março de 2026) | Sinal de perfis em alfa público; o perfilador eBPF virou receptor do Collector (v0.148.0+); não usar em carga crítica; backends prontos para produção ainda não surgiram. | **Lido** (data por fonte secundária) |
| Preço de perfilamento contínuo | [Datadog pricing list](https://www.datadoghq.com/pricing/list/) (dez/2026) | Continuous Profiler US$ 19 por host/mês no anual, US$ 23 mensal; incluso no APM Enterprise (US$ 40 anual). | **Lido** |
| Preço de perfis no Grafana Cloud | [Grafana pricing](https://grafana.com/pricing/) (dez/2026) | Profiles: gratuito até 50 GB/mês, 14 dias; Pro com taxa de US$ 19/mês e uso a partir de US$ 0,05/GB processado, US$ 0,40/GB escrito, US$ 0,10/GB retido. | **Lido** |
| Fargate e eBPF | [ECS KernelCapabilities](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_KernelCapabilities.html) | No Fargate só se adiciona `SYS_PTRACE`; sem modo privilegiado; ferramentas eBPF do host não rodam. | **Abstract** (resumo de busca com trechos da doc) |
| JEP 491 | [JEP 491](https://openjdk.org/jeps/491) | Entregue no JDK 24 (março de 2025): `synchronized` deixa de prender a thread virtual à carregadora; quadros nativos ainda prendem. | **Abstract** (origem 403; status confirmado por busca e listas do OpenJDK) |

## Casos (6 perguntas)

### Recall.ai, março de 2025: `LISTEN/NOTIFY` serializando `COMMIT`
Fonte: [Postgres LISTEN/NOTIFY does not scale](https://www.recall.ai/blog/postgres-listen-notify-does-not-scale) (01/07/2025, atualizado 08/05/2026). **Lido.**
1. **Limite com número:** dezenas de milhares de escritores simultâneos (robôs de reunião). Três quedas entre 19 e 22 de março de 2025. Carga e sessões em espera disparam; vazão de consultas despenca; **CPU, disco e rede caem juntos**.
2. **Alternativas descartadas:** o post não detalha; julgaram inaceitável um mutex global no `COMMIT`.
3. **Preço aceito:** tirar `LISTEN/NOTIFY` e levar a lógica de notificação para a aplicação (menos de um dia, um caminho crítico).
4. **Como provaram:** `log_lock_waits` ligado mostrou esperas longas em `AccessExclusiveLock on object 0 of class 1262 of database 0`, fila de processos presos em `COMMIT` (esperas de ~1 s nos trechos). Leitura do `async.c` via thread antiga de lista de discussão. Teste de carga com e sem `NOTIFY`: sem ele, o banco usa todos os núcleos e se recupera sozinho.
5. **Depois:** a atualização de maio de 2026 diz que um commit no núcleo do Postgres eliminou o gargalo. **Contestado** (ver correções da rodada 1): o commit 282b1cde (PG 19) barateia o despertar de sessões que não ouvem o canal; DBOS (24/07/2026) e teste no PG 19 RC1 indicam que a trava global no `COMMIT` continua. Coerente com `fila-no-postgres`.
6. **Tradução:** assinatura de contenção (recursos físicos caindo com carga subindo). Ligar registro de esperas por trava antes do incêndio; olhar `wait_event_type = Lock` em `pg_stat_activity`.

### Netflix, julho de 2024: threads virtuais presas no Java 21
Fonte: Netflix TechBlog, *Java 21 Virtual Threads, Dude, Where's My Lock?* (29/07/2024), lido no [espelho](https://noise.getoto.net/2024/07/29/java-21-virtual-threads-dude-wheres-my-lock/); origem netflixtechblog.com devolveu 403. **Lido (espelho)**. Cobertura [InfoQ](https://www.infoq.com/news/2024/08/netflix-performance-case-study) **Abstract**.
1. **Limite com número:** instâncias de 4 vCPUs, logo 4 threads carregadoras; 4 threads virtuais presas a elas esperando a mesma trava (`ReentrantLock` em `brave.RealSpan.finish`, rastreamento), dentro de bloco `synchronized`. Seis disputando: 5 virtuais e 1 de plataforma. Instâncias param de atender com a JVM de pé; sockets em `CLOSE_WAIT` crescem.
2. **Alternativas:** o post não descreve a correção na aplicação; publica um caso reproduzível.
3. **Preço:** quem adota threads virtuais no Java 21 aceita esse risco de impasse e um diagnóstico mais difícil (dumps sem dono de trava).
4. **Como provaram:** `jstack` mostrava JVM ociosa (não lista threads virtuais); `jcmd Thread.dump_to_file` mostrou milhares de threads virtuais em branco, número parecido com o de sockets em `CLOSE_WAIT`; dump de heap no Eclipse MAT mostrou o estado da trava (ninguém dono, ninguém avança). Caso reproduzível publicado.
5. **Depois:** JDK 24 (março de 2025), JEP 491: `synchronized` não prende mais a carregadora; quadros nativos ainda prendem.
6. **Tradução:** saber qual ferramenta de dump enxerga o modelo de concorrência do seu runtime antes do incêndio; `CLOSE_WAIT` subindo é sinal de processo que parou de atender.

### OpenAI, 11 de dezembro de 2024: o plano de controle que não deixava desfazer
Fonte: [status.openai.com, incidente ctrsv3lwd797](https://status.openai.com/incidents/ctrsv3lwd797). **Lido.**
1. **Limite com número:** serviço de telemetria novo fez cada nó de cada cluster rodar operações caras na API do Kubernetes, com custo crescendo com o tamanho do cluster; servidores de API sobrecarregados derrubaram o plano de controle dos maiores clusters; descoberta de serviço por DNS parou. Implantação 14h51–15h20 (PST); alertas 15h13; causa identificada 15h16; impacto máximo 15h40; primeiro cluster de volta 16h36; todos 19h38.
2. **Alternativas descartadas:** reverter, que seria o normal, não era possível: remover o serviço exigia o plano de controle sobrecarregado.
3. **Preço aceito na mitigação:** reduzir o tamanho dos clusters, bloquear acesso de rede às APIs administrativas do Kubernetes, aumentar os servidores de API; desviar tráfego para clusters saudáveis. Alguns clusters seguiram degradados porque muitos serviços baixaram recursos ao mesmo tempo na volta.
4. **Como provaram antes:** não provaram; homologação não tinha cluster do tamanho que exercitava a carga; checagens olhavam CPU e memória, não a carga do servidor de API. Caches de DNS por nó esconderam o impacto por ~20 min, e a implantação seguiu.
5. **Depois:** ações: implantação em fases com saúde do plano de controle, injeção de falha, acesso de emergência ao plano de controle, desacoplar plano de dados do de controle, cache e limite dinâmico para recursos de partida e ensaio de troca de cluster inteiro.
6. **Tradução:** "o que mudou" foi respondido em três minutos; o tempo foi gasto em mitigar sem ferramenta de mitigação. Conferir que o caminho de reversão não depende do componente que pode cair; recuperação a frio com limite de partida.

## Análise crítica

1. **USE, RED e sinais dourados não competem; respondem perguntas diferentes.** RED e sinais dourados dizem *qual serviço* sofre; USE diz *qual recurso* falta. A armadilha comum é aplicar USE só a recursos físicos: os gargalos desta série (pools, travas, carregadoras, laço de eventos, `conntrack`) são recursos de software, e o próprio Gregg os inclui. Análise própria: em sistemas modernos, a saturação que importa quase sempre é de recurso de software, com CPU baixa.
2. **Três assinaturas, não uma métrica.** Saturação física: utilização alta e fila no recurso. Contenção: vazão cai **junto** com a utilização física (Recall.ai, Netflix). Dependência lenta: em voo sobe com λ estável e o tempo se concentra na chamada de saída. Análise própria, derivada dos casos e dos artigos 2, 3 e 5.
3. **Ferramentas de perfilamento contínuo ajudam no gargalo de CPU e quase nada no de espera.** Um perfil de CPU de um serviço preso em trava mostra pouca coisa; para espera, servem dump de threads, perfil de bloqueio ou de mutex, traces e `wait_event`. Importante para não vender perfilamento contínuo como a resposta do diagnóstico.
4. **eBPF tem pré-requisitos que times enxutos não têm.** No Fargate não roda; no Kubernetes gerenciado precisa de DaemonSet privilegiado. O sinal OpenTelemetry de perfis está em alfa (2026) e o próprio projeto desaconselha carga crítica. Não recomendar como primeiro degrau.
5. **Fontes dos números de sintomas:** os números dos casos vêm dos relatos; os números do cenário de abertura são hipotéticos.

## O que fica fora

- Tutorial de `perf`, `bpftrace`, `pprof`, `jcmd`, `pg_stat_activity` (zero código, sem manual de ferramenta).
- Papéis de incidente, comunicação e pós-incidente (Série 23).
- Ajuste fino de coletor de lixo (filtro de baixo retorno), salvo como sinal de pausa.

## Correções após a rodada 1 (19/12/2026)

Revisão crítica (7/10) em `scratchpad/reviews/diagnostico-sob-fogo.md`. Decisão do coordenador: não dividir. Aplicado:

1. **Recall.ai:** removida a afirmação de que um commit eliminou o gargalo; o texto agora diz que a Recall.ai fez essa afirmação e que análises independentes (DBOS, 24/07/2026; teste no PG 19 RC1) indicam a trava global do `COMMIT` ainda presente, com link para `/blog/fila-no-postgres/` (que trata disso com a mesma cautela). "Todo o banco" trocado por "instância inteira"; objeto do banco 0 descrito como sem tabela nem linha.
2. **`log_lock_waits`:** desligado por padrão até o PostgreSQL 18, ligado por padrão no 19 (novembro de 2026), conforme a documentação *current* conferida pelo revisor. Texto orienta conferir versão e parâmetro.
3. **Contenção:** tabela de assinaturas corrigida; contenção por bloqueio deixa CPU baixa, contenção por espera ativa gasta CPU e imita saturação; o desempate é o retrato de esperas.
4. **Netflix eBPF:** os 600 ns por gancho não são mais ligados ao limitador de taxa (o limitador resolveu o consumo de CPU do programa leitor); preempções no exemplo eram de processos do sistema.
5. **Google Cloud:** alinhado com `incidentes-graves-...` (cerca de 2h40 na região).
6. **Voz:** rótulos das 6 perguntas removidos dos casos (prosa corrida); frases sobre o que a fonte não diz cortadas; "Como decidir" sem os rótulos do plano editorial.
7. **Estrutura:** "Como falha" reduzido a três modos novos; "Quando usar" encurtado; "Três métodos" encurtado; repetição de "não faça" concentrada em "Como não piorar".
8. **Acréscimos:** orçamento de tempo das quatro perguntas (opinião marcada); ressalva da regra "fila antes do gargalo" para cadeias síncronas; perfil de tempo de parede e perfis de bloqueio/mutex do Go; defesa barata do cenário (`idle_in_transaction_session_timeout`, `lock_timeout`, backfill em lotes com commit); encerrar sessão desfaz a transação (trabalho precisa ser refazível); `pg_blocking_pids` consultado uma vez; JDK 25 como primeira LTS com a JEP 491.
9. **Jargão explicado:** mutex, antepara (na tabela), fila de execução, preempção, plano de controle e de dados, `CLOSE_WAIT` na tabela, Pyroscope/Parca.
10. **Coerência do cenário:** pool de 20 = 18 esperando `Lock` + 2 executando; backfill como sessão à parte, parado desde 13h58; p99 de 2,4 s no texto e no diagrama; rotas sem banco seguem normais no estoque.
11. **Description** encurtada para duas frases; frase final trocada para "o gargalo é o primeiro recurso com fila".

Não verificado nesta rodada: data de GA do JDK 24 (março de 2025) e do JDK 25 (setembro de 2025, LTS) por fonte primária; nomes exatos do modo *wall-clock* por ferramenta (citado de forma genérica; perfis `block` e `mutex` do Go são conhecidos do `runtime/pprof`).

## Correções após a rodada 2 (19/12/2026)

Revisão rodada 2 (9/10, Fidelidade 1). Aplicado:

1. **Fecho dos casos:** a prova por "quem espera quem" vale para Recall.ai e Netflix; na OpenAI a causa veio da pergunta 1 em 3 minutos e faltou caminho de reversão independente do componente caído.
2. **Recall.ai e PG 19:** "análises independentes" trocado pela proposta de patch na lista pgsql-hackers (25/11/2026), mesmo link e mesma cautela de `fila-no-postgres` ("eu trataria a trava como existente"). DBOS saiu do artigo (fornecedor); fica só no dossiê como sinal secundário. A mensagem da lista não foi aberta nesta rodada; a citação segue o artigo irmão.
3. **Defesas do cenário:** `idle_in_transaction_session_timeout` nas conexões de tarefas manuais e em lote (derruba o backfill parado); `lock_timeout` no caminho de reserva da aplicação (falha rápido em vez de ocupar o pool, com retentativa orçada).
4. **Google Cloud:** reinício por falha da própria frota, não decisão do plantão; analogia explicitada.
5. **Antepara:** explicada na tabela (divisórias de navio, cota por dependência).
6. **Heap dump:** aviso de que pausa a JVM (cresce com a memória) e pode disparar reinício pela sonda; coletar só de instância fora do balanceador. Conhecimento geral, sem número e sem fonte aberta.
7. **Diagrama:** "+1 idle in transaction" e "fora do pool, desde 13h58", para não somar 21.
8. **Glossário e acertos:** `idle in transaction` explicado; span explicado no caso Netflix; título da OpenAI "mais de quatro horas" (15h16 a 19h38 = 4h22); `log_lock_waits` só registra esperas acima de `deadlock_timeout` (1 s); fecho do caso Netflix ligado à sessão do backfill, não a um dump que o cenário não tem.

Não incluído: ferramenta concreta de perfil de tempo de parede por runtime (async-profiler etc.), por não ter sido conferida em fonte.
