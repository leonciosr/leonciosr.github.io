---
title: 'Load Balancing, Service Discovery e a armadilha do health check profundo'
description: 'Como distribuir tráfego sem sobrecarregar instâncias lentas, encontrar serviços dinâmicos e evitar o erro clássico de checagem de saúde que derruba todo o cluster quando o banco pisca.'
date: 2026-12-22
tags: ['Resiliência', 'Infraestrutura', 'Sistemas Distribuídos']
series: escala-e-resiliencia
---

Um serviço web roda saudável em trinta instâncias atrás de um balanceador. Para "ser rigoroso", o time programa a rota de checagem de saúde (*health check*) para fazer uma consulta de teste no banco de dados principal e checar a conexão com o Redis. Um dia, o banco fica três segundos lento durante uma manutenção rápida. Todas as trinta instâncias falham no teste de saúde ao mesmo tempo. O orquestrador conclui que as trinta estão quebradas, tira todas do balanceador e começa a reiniciá-las em massa — transformando uma lentidão de três segundos numa queda total de vinte minutos.

**A tese deste artigo é simples: balanceamento de carga, descoberta de serviços e checagem de saúde parecem configuração trivial até o primeiro dia de degradação parcial — quando um critério mal desenhado derruba o cluster inteiro por engano.**

## Balanceamento de carga: escolha simples que bate rodízio cego

Num mundo onde algumas requisições levam dez milissegundos e outras levam dois segundos, o simples **rodízio fixo (*round-robin*)** manda trabalho pesado igualmente para instâncias já ocupadas.

- **Camada 4 (L4 — transporte):** rápido e leve, balanceia conexões TCP sem ler o conteúdo da requisição. Bom para alto volume bruto e conexões curtas; sofre com conexões persistentes longas (*keep-alive* ou gRPC) que ficam presas num único servidor.
- **Camada 7 (L7 — aplicação):** enxerga rotas, cabeçalhos e requisições individuais; permite roteamento inteligente, mas custa um pouco mais de CPU e latência.
- **Menor fila / escolha de duas opções aleatórias (*power of two choices*):** em vez de perguntar o estado de cem instâncias (caro), sorteia duas ao acaso e manda a requisição para a que tem menos trabalho em voo. Técnica simples e surpreendentemente eficaz contra desequilíbrio de carga.

## Descoberta de serviços (*Service Discovery*)

Num ambiente dinâmico onde servidores sobem, morrem e trocam de endereço IP o tempo todo, ninguém fixa endereços em configuração manual. Duas famílias dominam:

- **Pelo lado do servidor (padrão mais comum):** o cliente chama um nome estável (DNS interno ou serviço gerenciado do orquestrador) e o balanceador resolve para uma instância saudável. Mais simples porque a aplicação não precisa entender registro nem lista de instâncias.
- **Pelo lado do cliente:** a aplicação consulta um registro central e escolhe o destino diretamente. Reduz um salto de rede e permite lógica fina de roteamento, mas exige atualizar a biblioteca em todas as linguagens do time.

## A regra de ouro da checagem de saúde (*health check*)

Separe **sempre** dois sinais que respondem perguntas diferentes:

| Tipo de sonda | Pergunta que responde | O que deve testar | O que acontece se falhar |
| --- | --- | --- | --- |
| **Vivo (*liveness*)** | "Este processo travou e precisa ser morto?" | Apenas que o próprio processo responde (zero dependência externa) | Orquestrador **reinicia** a instância |
| **Pronto (*readiness*)** | "Esta instância consegue receber tráfego útil agora?" | Inicialização concluída e capacidade local pronta; **cuidado extremo** ao incluir banco ou fila compartilhada | Balanceador **tira do tráfego** temporariamente |

Se o banco de dados cair, **reiniciar a aplicação nunca conserta o banco** — só piora o cenário ao perder caches e gerar uma tempestade de novas conexões quando todos os processos subirem ao mesmo tempo.

## Do tamanho do seu problema

- **Tecnologia padrão em nuvem ou Kubernetes:** fique na descoberta de serviços nativa do orquestrador/balanceador (nada de montar registro próprio no dia 1), use sonda de *liveness* totalmente local e evite acoplar *readiness* a dependências compartilhadas que derrubariam todas as réplicas juntas.
- **Alto volume com gRPC ou conexões longas:** avalie balanceamento L7 ou no cliente para não concentrar metade do tráfego num punhado de instâncias antigas depois de um deploy.

## Como decidir (visão staff)

1. **Se o banco ficar indisponível por dez segundos agora**, o orquestrador reinicia todas as instâncias da API? Se sim, corrija a sonda de saúde antes do próximo incidente.
2. **Quando escalamos de duas para dez instâncias**, o tráfego realmente se divide entre todas ou fica grudado nas antigas por causa de conexões persistentes?
3. **As instâncias novas começam frias e lentas?** Use período de aquecimento e liberação gradual no balanceador em vez de despejar carga total no primeiro milissegundo.

## Para aprofundar

- **Amazon Builders' Library** ([aws.amazon.com/builders-library/](https://aws.amazon.com/builders-library/)): estratégias seguras de *health checks* e balanceamento sem falhas correlacionadas.
- **Cloudflare Blog** ([blog.cloudflare.com](https://blog.cloudflare.com/)): artigos práticos sobre balanceamento L4/L7 e *power of two choices*.
- **Na série:** [Service Mesh, Sidecar e Ambassador quando pagam o custo](/blog/service-mesh-sidecar-e-ambassador/).
