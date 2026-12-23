---
title: 'Invariantes e fronteiras transacionais: onde a consistência é inegociável'
description: 'Nem toda regra merece transação global — e nem toda regra sobrevive à consistência eventual. Como identificar as invariantes reais do negócio e desenhar o menor limite transacional que as protege sem travar a escala.'
date: 2026-12-22
tags: ['Arquitetura', 'Bancos de Dados', 'Engenharia Staff']
series: modelagem-de-dominio-e-padroes-2027
---

Num projeto de e-commerce, o time decide "escalar cedo" e transforma reserva de estoque, cobrança e atualização de saldo de pontos em eventos assíncronos independentes. Durante semanas de tráfego tranquilo tudo parece impecável. Na primeira promoção real, cem pessoas compram simultaneamente as últimas cinco unidades do produto estrela: as cem recebem confirmação de pedido antes de o estoque terminar de processar a fila, e noventa e cinco clientes precisam receber e-mail de cancelamento no dia seguinte.

No outro extremo, outro time resolve proteger "tudo com consistência máxima" e coloca cálculo de frete, envio de e-mail, gravação de auditoria, atualização de métricas e baixa de estoque dentro da **mesma** transação gigante de banco de dados. Quando o provedor de e-mail fica lento por quatro segundos, as conexões do banco esgotam e ninguém no país consegue finalizar compra.

Os dois extremos erram no mesmo ponto: **não separam quais regras são invariantes de negócio inegociáveis e quais são efeitos colaterais que podem convergir segundos depois.**

**A tese que fecha esta série é prática: desenhe o menor limite transacional possível ao redor da invariante que realmente não pode ser violada — e empurre todo o resto para fora da transação.**

Este artigo aplica a camada de modelagem de domínio sobre os fundamentos de [Consistência por operação, não por banco](/blog/consistencia-por-operacao/) e [Isolamento e anomalias](/blog/isolamento-e-anomalias/).

## O que é uma invariante (de verdade)

Uma **invariante** é uma verdade que o sistema promete que **nunca** vai ficar falsa depois que uma operação termina — mesmo sob concorrência, falha de rede ou repetição de mensagem.

O erro clássico de arquitetura é tratar *qualquer* requisito de produto como invariante forte. A tabela abaixo ajuda a separar os dois mundos com frieza:

| Regra típica | É invariante forte? | Custo se atrasar ou violar por 2 segundos | Onde deve morar |
| --- | --- | --- | --- |
| Saldo de carteira não fica negativo além do limite autorizado | **Sim** | Prejuízo financeiro direto, difícil ou impossível de desfazer | **Dentro da transação** (ou atualização condicional atômica no registro do saldo) |
| Última unidade de estoque não pode ser vendida duas vezes (se o produto não aceita venda excedente) | **Sim** (ou decisão explícita de negócio) | Cancelamento constrangedor, custo operacional e perda de confiança | **Dentro da transação** da reserva |
| Usuário de uma empresa não pode ler nem editar registro de outra empresa | **Sim** | Incidente grave de segurança e conformidade | **Na camada de autorização e na restrição do banco** |
| Contador de "visualizações" ou ranking de "mais vendidos" | **Não** | Imperceptível para o cliente | **Fora da transação** (atualização assíncrona em lote) |
| E-mail de confirmação, notificação ou índice de busca | **Não** | Chega em segundos; se falhar, repete com segurança | **Fora da transação** (disparado após a confirmação da transação, via fila ou caixa de saída transacional, o *outbox*) |

O teste mais honesto para descobrir se algo exige transação forte não é técnico — é de **negócio**: *"se duas pessoas violarem essa regra ao mesmo tempo agora, quanto custa reconciliar depois?"* Se o custo de reconciliar é baixo (ex.: um assento de cinema? Alto. Uma lista de "curtidas"? Irrelevante. Uma cobrança de assinatura? Alto), não pague o preço de trava e latência de uma transação distribuída.

## O agregado mínimo: nem grande demais, nem picado demais

No vocabulário de modelagem de domínio, o **agregado** é simplesmente a **fronteira transacional** — o menor grupo de dados que precisa mudar junto de forma atômica para que uma invariante nunca seja quebrada.

Dois erros de tamanho dominam os sistemas reais:

1. **Agregado gordo (trava global):** colocar "Cliente" inteiro com todos os pedidos, endereços, cupons e notificações dentro do mesmo bloqueio. Duas ações totalmente independentes (o cliente mudando o telefone enquanto um pagamento é confirmado) brigam pela mesma trava e degradam sob carga.
2. **Agregado picado demais (invariante desprotegida):** separar a linha de saldo do registro do movimento de débito em serviços ou bancos diferentes sem coordenação. É o caminho mais curto para corridas silenciosas — mesmo problema explorado em [Idempotência e deduplicação](/blog/idempotencia-e-deduplicacao/).

A regra de ouro é encolher o agregado até o osso: **mantenha dentro da mesma transação apenas os dados que precisam ser lidos e atualizados juntos para decidir se a regra permite a operação** (e o registro da caixa de saída quando um efeito externo obrigatório precisar ser garantido depois).

> **Trade-off honesto:** quanto mais você encolhe o limite transacional, mais precisa lidar explicitamente com **eventos entre fronteiras, atraso visível na interface e reconciliação**. Nunca há consistência grátis: ou você paga em contenção e latência na escrita (transação maior), ou paga em complexidade operacional e estados intermediários (consistência eventual).

## Nunca coloque uma chamada de rede dentro da transação

Este é um dos conselhos mais repetidos em engenharia de sistemas — e continua sendo violado em produção toda semana: **nenhuma chamada HTTP externa, envio de e-mail, consulta a modelo de linguagem ou operação lenta deve acontecer enquanto uma transação do banco segura travas.**

Se a operação precisa falar com o mundo externo (por exemplo, cobrar um cartão no provedor de pagamentos):

1. Abra uma transação curta apenas para registrar a intenção em estado *Processando* (ligado à [máquina de estado explícita](/blog/maquinas-de-estado-explicitas/)) com uma chave de idempotência. Feche a transação.
2. Faça a chamada externa fora do banco, com prazo curto.
3. Abra uma segunda transação curta para mover o estado para *Confirmado* ou *Falhou* (checando condicionalmente se o estado ainda é *Processando*).
4. Tenha uma rotina simples de reconciliação para pedidos que ficarem presos em *Processando* por queda do processo no meio do caminho.

## Do tamanho do seu problema

- **Time pequeno com um único Postgres:** aproveite a transação local e as restrições do próprio banco (chaves únicas, restrições de checagem e atualização condicional). É a forma mais simples, barata e auditável de proteger invariantes reais sem inventar coordenação distribuída.
- **Sistemas com alto volume ou vários serviços:** isole o caminho quente de escrita (ex.: uma linha de estoque ou carteira com contadores dedicados), separe efeitos secundários com *outbox*, e documente explicitamente quais invariantes são garantidas *na hora* e quais são garantidas *por reconciliação em segundos/minutos*.

## Como decidir (visão staff)

Quando um desenho arquitetural prometer "consistência total" ou "100% orientado a eventos", puxe a conversa para três perguntas concretas:

1. **Quais são as três únicas verdades que nunca podem ficar falsas neste fluxo?** Escreva-as em português simples antes de falar de banco ou fila.
2. **Qual é o custo real de reparar uma violação temporária?** Se é aceitável reconciliar e estornar (como acontece em reservas de passagem aérea e pagamentos reais), um fluxo com estado intermediário e reconciliação costuma escalar muito melhor do que uma trava global.
3. **O que está segurando trava no banco enquanto espera algo lento fora dele?** Qualquer resposta diferente de "nada" é um incidente esperando o próximo pico de latência.

## Para aprofundar

- **InfoQ — Architecture & Design Trends** ([infoq.com](https://www.infoq.com/)): discussões de 2025–2026 sobre fronteiras transacionais e desenho de sistemas que combinam núcleo determinístico com fluxos assíncronos e agentes.
- **Na série:** [Máquinas de estado explícitas](/blog/maquinas-de-estado-explicitas/) e [Contratos primeiro e evolução compatível](/blog/contratos-primeiro-e-evolucao-compativel/).
- **Em séries vizinhas:** [Consistência por operação, não por banco](/blog/consistencia-por-operacao/), [Isolamento e anomalias](/blog/isolamento-e-anomalias/) e [Idempotência e deduplicação](/blog/idempotencia-e-deduplicacao/).
