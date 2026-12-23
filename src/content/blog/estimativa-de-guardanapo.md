---
title: 'Estimativa de guardanapo'
description: 'Contas rápidas que decidem o desenho de um sistema: conversões, a tabela de latências de nuvem de 2026, disponibilidade como orçamento, a Lei de Little e um exemplo do número à decisão.'
date: 2026-12-11
tags: ['System Design', 'Entrevistas', 'Performance']
series: system-design-metodo
cover: ../../assets/blog/estimativa-de-guardanapo.jpeg
---

Uma cena comum em entrevista de System Design: a pessoa recebe o enunciado, pega a caneta e passa cinco minutos calculando usuários ativos por dia, requisições por segundo e terabytes por ano. Chega a um número grande, olha para o quadro e diz "ok, é bastante". Depois desenha exatamente o que desenharia sem conta nenhuma.

A Hello Interview, no [Delivery Framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery), o guia dela para conduzir essa entrevista, descreve a cena quase com essas palavras: candidatos que calculam armazenamento, usuários e QPS "only to conclude, 'ok, so it's a lot. Got it.'" E completa que o entrevistador não ganha nada com isso além de saber que você faz aritmética básica.

A conta em si estava certa. Faltou ela servir para alguma coisa. A tese deste artigo:

**Toda estimativa ou muda o desenho, ou confirma em uma frase que o simples basta. Se não faz nenhuma das duas, corte.**

A segunda metade importa tanto quanto a primeira: "a banda é irrelevante, as respostas são minúsculas" também é uma decisão, a de não gastar complexidade ali.

## Para que serve estimar

"Estimativa de guardanapo" é a tradução livre de *back-of-the-envelope calculation*, a conta feita no verso do envelope: rápida, com números redondos, sem planilha. A precisão esperada é a ordem de grandeza (a resposta é 10, 1.000 ou 100.000?), porque é ela que separa um desenho do outro.

Vejo três usos que justificam o esforço. O primeiro, **dimensionar** (máquinas, memória, disco, custo), é o mais conhecido e o que mais se faz por hábito. O segundo é **escolher entre arquiteturas**, e aqui a estimativa brilha. Jeff Dean, numa palestra de 2009 ([LADIS 2009](https://research.cs.cornell.edu/ladis2009/talks/dean-keynote-ladis2009.pdf)), pergunta quanto leva montar uma página com 30 miniaturas de imagem. Lendo do disco uma depois da outra, são 30 buscas de 10 ms mais 30 leituras de 256 KB a 30 MB/s: cerca de 560 ms. Em paralelo, uma busca mais uma leitura: cerca de 18 ms, que o slide corrige para "more like 30-60 ms, probably", porque a conta ignora a variação. Uma ordem de grandeza de diferença, decidida antes de qualquer código.

O terceiro é **descobrir requisito impossível**. Responder a todo usuário do mundo em menos de 100 ms a partir de uma única região não cabe na física. Só a luz na fibra já gasta mais de 100 ms na ida e volta entre os Estados Unidos e Singapura, e transferir 1 MiB entre as duas regiões leva uns 200 ms no p99 (o percentil 99, explicado mais abaixo) medido pelo napkin-math. Ou o sistema passa a existir em mais de uma região, ou o requisito muda.

O [Google SRE Workbook](https://sre.google/workbook/non-abstract-design/), no capítulo sobre desenho "não abstrato" de sistemas grandes, faz da estimativa o centro do método e mesmo assim avisa: "examples of sound reasoning and assumption making are more important than any final values".

## As contas de base

Quase toda estimativa de sistema se apoia em meia dúzia de conversões. Vale tê-las de cabeça: a conta de guardanapo morre quando você precisa de calculadora para dividir por 86.400.

Um termo antes: **QPS** (*queries per second*) é o número de requisições por segundo que o sistema recebe.

| Conversão | Valor exato | Arredondamento útil |
|---|---|---|
| Segundos em um dia | 86.400 | ≈ 10⁵ |
| Segundos em um mês (30 dias) | 2.592.000 | ≈ 2,6 × 10⁶ |
| Segundos em um ano (365 dias) | 31.536.000 | ≈ 3 × 10⁷ |
| 1 milhão de eventos por dia | ≈ 11,6 por segundo | ≈ 12/s |
| 100 milhões por dia | ≈ 1.157 por segundo | ≈ 1.000/s |
| 1 bilhão por mês | ≈ 386 por segundo | ≈ 400/s |

Arredondar 86.400 para 10⁵ deixa o dia 16% "mais longo", e a taxa por segundo sai uns 14% menor do que a real. Para ordem de grandeza, tanto faz. Para capacidade, importa a direção do erro. O SRE Workbook arredonda de propósito para o lado seguro, "aggressively round up", nas palavras do capítulo: cada registro do log de consultas vira 2 KB, e os 86,4 TB por dia resultantes viram 100 TB, folga que também cobre o log de cliques e o overhead de índices.

Com as conversões na mão, as perguntas se repetem. A **taxa de pico** é a que derruba sistemas, e o fator entre pico e média depende do produto; não conheço fonte que dê um número universal. Com sistema parecido em produção, olhe a métrica; sem ele, escolha um fator e diga que é suposição. A **razão leitura/escrita** diz onde mora a complexidade: leitura pede cache e réplicas; escrita pede atenção ao caminho de gravação e ao particionamento. O **armazenamento** é escritas por ano vezes o tamanho do registro, vezes as cópias. A **banda** é requisições por segundo vezes o tamanho da resposta, lembrando que disco se mede em bytes e rede em bits: 10 MB/s são 80 Mbit/s.

O guia do interviewing.io recomenda potências de dez e, na dúvida, o número maior: "it's called margin of safety". Para capacidade, concordo. Mas quando a pergunta é "cabe numa máquina só?", arredondar sempre para cima empurra você para o desenho distribuído sem necessidade. Teste o número nos dois sentidos: se a resposta não muda com a premissa dividida e multiplicada, siga; se muda, a premissa merece conversa.

## Os números de latência: a tabela velha e a de 2026

Quase todo curso traz uma tabela de "números que todo programador deveria saber". A origem mais citada é o ensaio [Teach Yourself Programming in Ten Years](https://norvig.com/21-days.html), de Peter Norvig, com uma tabela de "approximate timing for various operations on a typical PC". A página não data os números; o ensaio é do começo dos anos 2000. Jeff Dean publicou uma versão parecida e ampliada, com o título "Numbers Everyone Should Know", na palestra de 2009 citada acima, e daí ela se espalhou.

Depois veio a página interativa de [Colin Scott](https://colin-scott.github.io/personal_website/research/interactive_latency.html), com um controle que mostra os números "de cada ano". É uma ótima visualização e uma péssima fonte de número atual, porque os valores são extrapolados, não medidos. O código usa curvas ancoradas em números do início dos anos 2000; a memória fica congelada em 100 ns desde 2000, a ida e volta no datacenter fica fixa em 0,5 ms com o comentário "Assume this doesn't change much?", e o controle termina em 2020.

Para números de hoje, a melhor fonte que encontrei é o [napkin-math](https://github.com/sirupsen/napkin-math), de Simon Eskildsen, medido em outubro e novembro de 2026 em máquinas de 48 vCPUs (núcleos virtuais de processador, a unidade em que a nuvem vende CPU) do Google Cloud e da AWS. Duas ressalvas do autor mudam a leitura. Quase toda célula é uma execução por máquina, "so trust the order of magnitude more than the digit". E as latências de disco, rede, armazenamento de objetos e serviços são **p99**: o valor abaixo do qual ficam 99% das medições. Se o p99 é 1 ms, uma operação em cada cem demora mais do que isso.

Lado a lado, sabendo que as metodologias diferem (tamanho da mensagem, percentil, máquina):

| Operação | Norvig e Dean (anos 2000) | napkin-math (2026) |
|---|---|---|
| Leitura aleatória da memória principal | 100 ns | 150 ns |
| Ida e volta dentro do datacenter | 0,5 ms (Dean) | — |
| Rede na mesma zona (32 KiB) | — | 250 µs |
| Rede entre zonas da mesma região (64 KiB) | — | 1 ms |
| Leitura aleatória em disco | 8 a 10 ms (disco magnético) | 200 µs (SSD local, 8 KiB) |
| Leitura em disco de rede (8 KiB) | — | 1 ms |
| Leitura em armazenamento de objetos (128 KiB) | — | 50 a 100 ms |
| Entre regiões, mesmo continente (1 MiB) | — | 50 ms |
| Atravessar o Atlântico | 150 ms (ida e volta de um pacote) | 100 ms (1 MiB) |
| EUA e Singapura (1 MiB) | — | 200 ms |
| Busca por chave primária no MySQL ou Postgres | — | 40 µs + ida e volta da rede |
| Leitura em Redis ou Memcached | — | 25 µs + ida e volta da rede |
| Handshake TLS 1.3 (CPU) | — | 300 µs + ida e volta da rede |

Uma **região** é um conjunto de datacenters numa área geográfica; uma **zona** é um ou mais datacenters isolados dos de outras zonas. **Disco de rede** é o volume que parece local mas mora em outro ponto da zona (o EBS da AWS); **armazenamento de objetos** é o S3, o GCS e parecidos. O **handshake TLS** é a negociação de criptografia que abre uma conexão HTTPS; a última linha da tabela mede só a CPU que ela consome no servidor.

A memória continua na mesma ordem de grandeza de vinte anos atrás; os ganhos vieram de núcleos, banda e SSD. O disco deixou de ser o vilão, e a rede herdou o papel: as linhas que mais pesam num desenho em nuvem hoje (atravessar zonas, ler de disco de rede, ler de armazenamento de objetos) nem existem na tabela velha. Mesmo comparando coisas diferentes (o p99 de uma mensagem de 32 KiB contra a média de uma leitura de 64 bytes), um salto de rede fica umas três ordens de grandeza acima de um acesso à memória, e é essa a distância entre um cache dentro do processo e um Redis do outro lado da rede.

Um cuidado com a soma. Cinco chamadas em sequência entre zonas dão cerca de 5 ms de rede como pior caso razoável (o 1 ms da tabela é para mensagens de 64 KiB), mas somar p99 não dá o p99 da soma. A conta útil é outra: se cada chamada tem 1% de chance de cair na cauda, a chance de pelo menos uma das cinco cair é 1 − 0,99⁵ ≈ 4,9%, um fluxo em cada vinte; o próximo artigo da série trata disso. Atravessar zonas também custa dinheiro: o napkin-math lista US$ 0,01 por GB, e na AWS essa tarifa costuma ser cobrada nos dois sentidos, algo como US$ 0,02 por GB transferido. Confira a tabela do seu provedor.

A Hello Interview, no guia [Numbers to Know](https://www.hellointerview.com/learn/system-design/deep-dives/numbers-to-know), aponta como sinal de conhecimento de livro sem prática calcular escala com números de 2015 "or even 2020!". Na minha leitura, o efeito típico é particionar um banco que caberia folgado numa máquina de hoje.

Decore poucas linhas, as que mudam decisões: memória em ~100 ns, SSD em ~200 µs, mesma zona em ~0,25 ms, outra zona em ~1 ms, armazenamento de objetos em 50 a 100 ms, outra região em 50 a 200 ms.

## Disponibilidade como orçamento

O requisito não funcional (NFR, de *non-functional requirement*, o que descreve como o sistema deve se comportar, não o que ele faz) mais maltratado em entrevista é a disponibilidade. "Altamente disponível" não diz nada; um número com a consequência ao lado diz muito.

O [capítulo "Embracing Risk"](https://sre.google/sre-book/embracing-risk/) do livro de SRE do Google dá o exemplo: "a system with an availability target of 99.99% can be down for up to 52.56 minutes in a year". A mesma conta para outras metas, com um ano de 525.600 minutos e um mês de 30 dias:

| Meta | Indisponibilidade por ano | Por mês (30 dias) |
|---|---|---|
| 99% | 87,6 horas | 7,2 horas |
| 99,9% | ≈ 8,8 horas | 43,2 min |
| 99,95% | ≈ 4,4 horas | 21,6 min |
| 99,99% | 52,56 min | 4,32 min |
| 99,999% | ≈ 5,3 min | ≈ 26 s |

Para serviços distribuídos, que raramente estão "todos fora", o capítulo prefere medir pela taxa de sucesso das requisições: "a system that serves 2.5M requests in a day with a daily availability target of 99.99% can serve up to 250 errors and still hit its target for that given day". Essa folga é o **error budget**, o orçamento de erros: enquanto a medição está acima da meta, o time lança coisas novas; quando o orçamento acaba, a prioridade passa a ser confiabilidade.

A coluna do mês é a que conversa com o desenho. Em 43 minutos, alguém de plantão recebe o alerta e age. Em 4, não: a recuperação precisa ser automática (failover, a troca para uma réplica saudável sem humano no caminho) e as implantações, graduais. O mesmo capítulo lembra o outro lado: cada melhoria incremental "may cost 100x more than the previous increment", e "a user on a 99% reliable smartphone cannot tell the difference between 99.99% and 99.999% service reliability!". Antes de pedir mais um nove, pergunte quem vai sentir a diferença.

## A Lei de Little

Em 1961, John Little publicou a prova de L = λW. Na [retrospectiva que ele escreveu em 2011](https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf), a definição é direta: o número médio de itens no sistema (L) é igual à taxa média de chegada (λ) vezes o tempo médio que cada item passa no sistema (W). No nosso mundo:

**Concorrência = taxa × tempo.**

Mil requisições por segundo que levam 50 ms cada mantêm, em média, 50 em andamento: cinquenta threads, conexões ou slots ocupados. Little diz que a lei "holds under remarkably general conditions": vale para uma fila ou uma rede de filas, independe da ordem de atendimento e tem versão para períodos finitos sem exigir taxa de chegada estável.

O preço da generalidade é que ela fala de médias, e o próprio Little avisa que a lei, exata depois do fato, nos coloca "in the measurement business, not the forecasting business". Para prever, você entra com médias que supôs; por isso, não dimensione um pool de conexões (o conjunto de conexões abertas e reaproveitadas entre a aplicação e o banco, como o Postgres) pela média. Use a taxa de pico e um tempo pessimista, e veja o que acontece quando o tempo piora: com a taxa constante, tempo dez vezes maior é concorrência dez vezes maior. É a conta que justifica timeout em todo chamado remoto.

## Um exemplo do número à decisão: o encurtador de links

Um serviço que recebe uma URL longa, devolve um link curto e redireciona quem acessa o link. O desenho completo (geração dos códigos curtos, API, tipo de redirecionamento) fica para a série de projetos clássicos; aqui entram só as contas e as decisões que elas forçam.

As premissas vêm primeiro e ficam visíveis. Na entrevista, o caminho é escrevê-las num canto do quadro; num design doc, elas abrem a seção de capacidade.

| Premissa | Valor | De onde vem |
|---|---|---|
| Links novos | 100 milhões por mês | Hipótese de produto, a confirmar com quem pediu |
| Leituras por escrita | 100 para 1 | Link criado uma vez e clicado muitas |
| Fator de pico | 5× a média | Suposição; testada abaixo com 10× |
| Tamanho de um registro | 500 bytes | Cerca de 150 bytes úteis, arredondados por causa de índices e overhead |
| Retenção | 5 anos | Hipótese de produto |
| Padrão de acesso | Os cliques se concentram nos links do último mês | Suposição; medir a taxa de acerto em memória |

São seis premissas de produto, e o napkin-math dá o limite: com mais de seis, "you're likely making it harder than it should be". Elas descrevem o uso, e é sobre elas que vale conversar com quem pediu o sistema.

As contas abaixo usam também números de infraestrutura, que são de outra natureza: não se combinam com produto, se medem. Entram com a origem declarada, para que qualquer pessoa saiba qual substituir pela medida do próprio ambiente:

- **Busca por chave primária:** 40 µs no banco mais 250 µs de rede na mesma zona (napkin-math).
- **Handshake TLS:** 300 µs de CPU (napkin-math).
- **Restauração de backup:** 200 MB/s (suposição minha; meça a sua).
- **Taxa de acerto de um cache dedicado:** 90% (suposição; só pesa se o cache entrar no desenho).
- **Preços:** a tabela de referência do napkin-math, usada na seção de custo.

**Taxas.** 100 milhões por mês ÷ 2,6 milhões de segundos ≈ 38, arredondado para 40 escritas por segundo em média e 200 no pico. As leituras são cem vezes isso: 4.000 por segundo em média, 20.000 no pico. Duzentas escritas por segundo não pedem fila nem banco especial; o tempo de desenho vai para o caminho de leitura.

**Armazenamento.** 1,2 bilhão de links por ano × 500 bytes = 600 GB por ano, 3 TB em cinco anos. Cabe numa máquina, e particionar (o *sharding*) no lançamento seria pagar hoje por um problema que talvez não chegue. Com os preços de referência do napkin-math, 3 TB custam uns US$ 450 por mês em SSD e US$ 7.500 em memória, então o disco é a fonte da verdade. Os links do último mês somam 100 milhões × 500 bytes = 50 GB, que cabem, com pouca folga, nos 64 GB de um banco (50 de 64 GB). Se a premissa de acesso valer, quase toda leitura sai da memória do próprio banco, mas a taxa de acerto precisa ser medida.

**Concorrência.** Sem cache dedicado, toda leitura passa pelo pool de conexões do Postgres. Cada consulta por chave primária custa uns 0,3 ms na mesma zona (250 µs de rede mais 40 µs do banco); arredondando para 1 ms, para cobrir a ida a outra zona, o pico dá 20.000 × 0,001 = 20 conexões ocupadas. Pools pequenos bastam.

Agora o banco degrada e cada consulta passa a levar 200 ms: 20.000 × 0,2 = 4.000 conexões. Nenhum pool razoável comporta isso.

O reflexo, aqui, é pôr um cache dedicado na frente. Vale olhar a tabela antes: o Postgres responde por chave em uns 40 µs e o Redis em uns 25 µs, e os dois ficam do outro lado da mesma rede de 250 µs. Com os dados quentes na memória do banco, o cache quase não ganha latência. Ele só se justifica se o teste de carga mostrar que o banco não sustenta o pico. Nesse caso, com 90% de acerto, a mesma degradação ocupa 2.000 × 0,2 = 400 conexões, um problema dez vezes menor (ainda acima dos 150 de três pools de 50). O preço é que o cache vira dependência crítica: o banco que não sustentou o pico passa a receber só 2.000 leituras por segundo, e se o cache cai ou reinicia vazio, as 20.000 voltam para ele de uma vez.

O estrago depende de onde as requisições esperam. Numa fila própria, com tamanho máximo, só as leituras que precisavam do banco ficam lentas. Ocupando threads ou o laço de eventos compartilhado com as outras, atrás de uma fila sem limite, a lentidão do banco vira lentidão de tudo. Timeout curto, fila limitada e falha rápida quando o pool enche mantêm o problema do tamanho dele.

**Conexões, mais que bytes.** 20.000 respostas por segundo × 500 bytes = 10 MB/s, ou 80 Mbit/s, contra os cerca de 30 Gbit/s das máquinas medidas pelo napkin-math: a banda não importa aqui. O que pesa é outra coisa. Um clique em link curto costuma vir de um visitante novo, com conexão nova e, portanto, handshake TLS. A 300 µs de CPU cada, 20.000 handshakes por segundo ocupam uns seis vCPUs só nisso. É essa conta que decide onde terminar o TLS (na aplicação, no balanceador de carga ou numa borda) e quantos vCPUs a aplicação precisa.

**O pico testado a 10×.** Aqui a regra de testar a premissa paga o esforço. Com pico de 10× a média, são 40.000 leituras por segundo. As conexões ao banco vão a 40, o que ainda é pouco. Os handshakes, não: 40.000 × 300 µs = 12 vCPUs, exatamente tudo o que as três instâncias de 4 vCPUs da versão inicial têm, sem sobrar nada para a aplicação. O desenho não mantém a forma, e há dois caminhos: mais instâncias (outras três de 4 vCPUs, uns US$ 360 por mês pelas referências do napkin-math) ou terminar o TLS fora da aplicação, num balanceador que abra o HTTPS ou numa borda. A meta do teste de carga também sobe, de 20.000 para 40.000 buscas por segundo no banco. Se o fator de pico não é conhecido, essa é a conversa a ter com produto antes de fechar o desenho.

**Disponibilidade.** Redirecionar e criar links não valem o mesmo para o usuário, e as metas podem ser separadas. Com 345,6 milhões de redirecionamentos por dia, 99,9% permite 345.600 erros diários (43 minutos por mês); 99,99%, 34.560 erros (4,32 minutos).

### Como isso falha

Componentes em série multiplicam disponibilidade. Mesmo com três instâncias de aplicação e uma réplica em espera, o redirecionamento atravessa três camadas em sequência: o balanceador, a aplicação e o banco com seu failover. Se cada camada entregar 99,99%, o conjunto fica em 0,9999³ ≈ 99,97%, uns 13 minutos por mês contra um orçamento de 4,32.

O failover do banco é o ponto mais frágil: se a troca para a réplica passa por um humano, um único evento consome o orçamento de quatro noves do mês. E a réplica não cobre dado corrompido que se replicou junto; aí é preciso restaurar backup. Com os 200 MB/s de restauração supostos lá em cima, no quinto ano são 3 × 10¹² ÷ 2 × 10⁸ = 15.000 segundos, mais de quatro horas.

Se o cache dedicado entrar, ele traz um modo de falha novo. Se o banco foi dimensionado contando com 90% das leituras absorvidas pelo cache e o cache cai ou reinicia vazio, as 20.000 leituras do pico caem num banco preparado para 2.000, dez vezes a carga prevista e justamente a que ele já não tinha sustentado no teste.

A primeira versão, então, sustenta 99,9%: em 43 minutos por mês cabem um alerta, um humano e um failover. Quatro noves pedem failover automático e testado, restauração rápida e implantação gradual, e por isso viram sinal de troca, não promessa do primeiro dia. A pergunta de produto decide: perder redirecionamentos por 43 minutos num mês custa mais do que o trabalho de reduzir isso para 4? Para links de campanha paga, talvez; para uso interno, quase certamente não.

## Do tamanho do seu problema

Os custos abaixo usam a tabela de referência do napkin-math (preços on demand, consultada em dezembro de 2026). Servem para comparar opções, não para orçar, e deixam de fora backups e a saída para a internet. Esta última pesa mais do que o tráfego entre zonas discutido abaixo: as respostas somam 5,2 TB por mês, e a US$ 0,10 por GB isso dá uns US$ 520, cerca de um terço dos US$ 1.600 da versão inicial. Num encurtador as respostas são minúsculas; num serviço que devolve imagens ou vídeo, essa linha manda na conta.

**A versão inicial.** Três instâncias de aplicação, um Postgres primário e uma réplica em espera em outra zona, sem cache dedicado:

| Item | Conta | US$/mês |
|---|---|---|
| 3 instâncias de aplicação de 4 vCPUs | 12 vCPUs × US$ 30 | 360 |
| 2 bancos de 8 vCPUs (primário e réplica) | 16 vCPUs × US$ 30 | 480 |
| Memória dos bancos | 2 × 64 GB × US$ 2,50 | 320 |
| SSD dos bancos | 2 × 1.000 GB × US$ 0,15 | 300 |
| Tráfego entre zonas (teto) | 4.000 leituras/s × 500 bytes ≈ 5,2 TB/mês × US$ 0,02 | ≈ 100 |
| Balanceador L4 | US$ 0,005/GB × 5,2 TB (só respostas) ou ≈ 10 TB (com requisições) | 26 a 50 |
| **Total** | | **≈ 1.600** |

A memória das instâncias de aplicação ficou fora, por ser pequena perto do resto; o teto do tráfego entre zonas supõe que toda leitura cruzasse zonas. O balanceador é de camada 4 (L4): repassa as conexões TCP sem abrir o conteúdo e, portanto, não termina TLS; por isso as instâncias terminam o próprio TLS, e os seis vCPUs de handshake do pico de 5× ocupam metade dos doze. A pergunta que fica aberta, se esse banco aguenta 20.000 buscas por chave primária por segundo (ou 40.000, se o pico for de 10×), se responde com um teste de carga de uma tarde.

**A versão de escala** não é um plano para o quinto ano: cada peça entra quando o seu gatilho dispara.

- **Disco acima de 80%** (por volta do 16º mês): 4 TB em cada banco, para os 3 TB do quinto ano ocuparem 75%. Mais 6.000 GB × US$ 0,15 = US$ 900.
- **Banco abaixo de 20.000 buscas por segundo** no teste de carga ou em produção: um par de nós de cache de 4 vCPUs e 64 GB, um réplica do outro. Mais 2 × (US$ 120 + US$ 160) = US$ 560.
- **p99 de outro continente acima do requisito** (de 100 a 200 ms só de rede): em cada uma de duas regiões, uma réplica de leitura do tamanho do primário (8 vCPUs, 64 GB e 4 TB, uns US$ 1.000) e três instâncias de aplicação de 4 vCPUs (US$ 360), sem as quais a réplica não encurta o caminho do usuário. Mais 2 × US$ 1.360 = US$ 2.720.

Com tudo acionado, 1.600 + 900 + 560 + 2.720 ≈ US$ 5.800 por mês, antes do tráfego entre regiões. Particionamento só bem depois disso, a menos que o gatilho seja crescimento: a 10× o tráfego (1 bilhão de links por mês), são 6 TB por ano, que lotam um disco de 4 TB em uns oito meses.

**Os sinais de troca**, escritos no design doc desde o primeiro dia:

- **Leitura:** pico de leituras no banco acima de metade da capacidade medida no teste de carga, ou taxa de acerto na memória do banco abaixo do previsto. É o sinal para o cache dedicado, sabendo que ele entra como dependência crítica.
- **Escrita:** pico de escritas acima de metade do que o primário sustentou no teste. Com 200 por segundo, deve estar longe; é o sinal para estudar particionamento.
- **CPU da aplicação:** acima de 70% no pico. A folga nasce pequena, porque só o TLS já ocupa metade dos vCPUs no pico de 5×; é o primeiro recurso a apertar e o sinal para mais instâncias ou para terminar o TLS fora delas.
- **Recuperação:** tempo de restauração acima do RTO (*recovery time objective*, o tempo máximo aceitável para voltar a funcionar). A 200 MB/s, cada hora restaura uns 720 GB; com RTO de uma hora, esse limite chega no começo do segundo ano.
- **Disco:** ocupação acima de 80%. A 600 GB por ano (50 GB por mês), o SSD de 1 TB passa desse ponto por volta do 16º mês; é o sinal para crescer o disco.
- **Disponibilidade:** produto decidindo que 43 minutos por mês custam caro demais. É o sinal para failover automático testado e restauração mais rápida.
- **Latência:** p99 dos usuários de outro continente acima do requisito. É o sinal para as réplicas regionais.

## Erros comuns

**Precisão falsa.** "Precisamos de 37,4 servidores", com premissas que podem errar por um fator de dois, passa uma confiança que a conta não tem. O napkin-math define o padrão com números "rounded for memorization, not faux precision". Um número redondo com a premissa ao lado ensina mais que três casas decimais.

**Contar só o caminho feliz.** No exemplo, os 150 bytes do registro viraram 500, a banda irrelevante escondia seis vCPUs de criptografia, e as contas que mais mexeram no desenho foram as do dia ruim: banco lento, failover, restauração, cache que cai. O [Delivery Framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery) da Hello Interview dá a regra da entrevista, calcular "only if they will directly influence your design", e as contas do dia ruim estão entre as que mais influenciam.

**Estimar para uma máquina só.** Nas entrevistas técnicas que conduzo, vejo com frequência o desenho nascer para rodar numa máquina, a de quem desenha. Quando a conversa chega à produção, muitas vezes a imagem é a de uma instância. A estimativa é justamente o que desfaz essa imagem, desde que a conta seja feita por instância. No exemplo, os seis vCPUs de TLS do pico nem cabem numa instância de 4 vCPUs; divididos entre três, ocupam metade de cada uma. E cada instância tem o seu pool de conexões: quando o banco fica lento, são 4.000 conexões disputando três pools que, com 50 cada, somam 150. Com uma instância só na cabeça, nada disso aparece. E muitos não se perguntam como saberiam, em produção, que o sistema está saudável. Os sinais de troca da seção anterior são essa resposta escrita antes do lançamento: cada um é uma métrica com um limite.

**Não voltar ao problema.** Também é comum a conta fechar e a conversa seguir, sem conferir se o desenho resolve o que foi pedido. Vale parar um minuto e voltar ao enunciado com os números na mão: os componentes em série entregam a disponibilidade prometida? O requisito de latência vale também para quem está em outro continente? No exemplo, essa volta mostrou que três camadas de quatro noves não entregam quatro noves.

## Como decidir (visão staff)

No trabalho de quem tem escopo de staff, a estimativa vira um compromisso escrito, que outras pessoas usam para aprovar orçamento e planejar capacidade.

**Premissas com origem e sensibilidade.** No design doc, cada premissa leva a origem ("métrica do sistema atual", "hipótese do produto", "suposição minha") e, para as que mais pesam, a pergunta: e se estiver errada por dez vezes? Se a decisão sobrevive, siga, como no teste do pico a 10×. Se inverte, essa premissa merece conversa com produto ou um experimento antes do compromisso.

**Capacidade em recursos, não em QPS.** O capítulo [Handling Overload](https://sre.google/sre-book/handling-overload/) do livro de SRE explica que requisições por segundo enganam como medida de capacidade, porque o custo de cada requisição muda com o tempo: "a moving target makes a poor metric". A recomendação é medir a capacidade nos recursos disponíveis, e na maioria dos casos o consumo de CPU funciona bem como sinal. A estimativa em QPS serve para o primeiro desenho; o plano de capacidade de um sistema que já roda se faz com recursos medidos.

**Conferir contra a produção e saber parar.** Depois do lançamento, volte às premissas e compare com as métricas: um time que confere as próprias contas aprende em que direção costuma errar. A estimativa é ótima para descartar opções e fraca para escolher entre duas próximas; aí, um teste de carga responde melhor. O próprio Dean, depois do slide das miniaturas, emenda com "Write Microbenchmarks!".

**Pedir a conta antes da solução.** Estimativa que aparece depois de a proposta estar pronta quase sempre foi ajustada para caber.

O sênior faz as contas certas, com premissas declaradas, e liga cada número a uma decisão. O staff escolhe quais contas importam, escreve os sinais de troca junto com o desenho e transforma "alta disponibilidade" em minutos, custo e tempo de recuperação antes do compromisso com o cliente.

## Para aprofundar

- [Google SRE Workbook: Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/) (estimativa como centro do método, com hardware real)
- [Google SRE Book: Embracing Risk](https://sre.google/sre-book/embracing-risk/) (disponibilidade por requisição e error budget)
- [Google SRE Book: Handling Overload](https://sre.google/sre-book/handling-overload/) (por que QPS engana como medida de capacidade)
- [Simon Eskildsen: napkin-math](https://github.com/sirupsen/napkin-math) (números medidos em 2026, custos de referência e problemas para praticar)
- [Jeff Dean: Designs, Lessons and Advice from Building Large Distributed Systems, LADIS 2009](https://research.cs.cornell.edu/ladis2009/talks/dean-keynote-ladis2009.pdf) (a tabela clássica e o exemplo das miniaturas)
- [Peter Norvig: Teach Yourself Programming in Ten Years](https://norvig.com/21-days.html) (a origem da tabela)
- [Colin Scott: Latency Numbers Every Programmer Should Know](https://colin-scott.github.io/personal_website/research/interactive_latency.html) (boa visualização; os números são extrapolados)
- [John D. C. Little: Little's Law as Viewed on Its 50th Anniversary](https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf) (a lei explicada pelo autor, com casos práticos)
- [Hello Interview: Delivery Framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery) e [Numbers to Know](https://www.hellointerview.com/learn/system-design/deep-dives/numbers-to-know)
- [interviewing.io: System Design Interview Guide, parte 3](https://interviewing.io/guides/system-design-interview/part-three)
