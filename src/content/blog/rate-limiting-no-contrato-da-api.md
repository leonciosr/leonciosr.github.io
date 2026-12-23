---
title: 'Rate limiting no contrato da API: 429, Retry-After e cotas comerciais'
description: 'O limite de taxa visto por quem integra: como responder com educação para evitar tempestades de retentativas e separar proteção emergencial da infraestrutura de cota comercial do plano.'
date: 2026-12-22
tags: ['APIs e Comunicação', 'Resiliência', 'SaaS']
series: apis-e-comunicacao
---

Um parceiro comercial integra com a sua API e dispara uma sincronização pesada de madrugada. Quando bate no limite de requisições, a API devolve um seco erro `500` sem nenhuma explicação. O script do parceiro conclui que houve uma falha passageira do servidor e **tenta de novo imediatamente em dobro**, agravando o problema até derrubar outros clientes.

Os algoritmos internos (janela fixa, balde de tokens, janela deslizante) e a implementação distribuída estão em [Rate limiting de verdade](/blog/redis-rate-limiting/). Aqui o foco é **o contrato que o cliente enxerga na borda**.

**A tese é direta: um limite de taxa sem resposta clara e tempo de espera indicado transforma clientes bem-intencionados em atacantes acidentais.**

## Separe dois tipos de limite completamente diferentes

| Dimensão | **Proteção de infraestrutura** | **Cota comercial do plano** |
| --- | --- | --- |
| **Objetivo** | Impedir pico súbito, loop de bug ou abuso que degrade todos os clientes | Cobrar e diferenciar pacotes (ex.: 10 mil chamadas/mês no plano básico) |
| **Janela típica** | Segundos ou minutos (rajada) | Hora, dia ou mês |
| **Quando muda** | Ajustado pela engenharia conforme capacidade real | Negociado por produto/comercial |
| **Resposta esperada** | `429 Too Many Requests` + `Retry-After` curto | `429` (ou aviso de cota esgotada) + mensagem apontando upgrade ou renovação |

## Os cabeçalhos que educam o integrador

Quando devolver **HTTP 429**, dê ao cliente tudo o que ele precisa para se comportar bem sem adivinhar:

- **`Retry-After`:** quantos segundos esperar antes de enviar a próxima tentativa. Clientes bem escritos respeitam isso automaticamente e param de martelar.
- **Cabeçalhos de cota restante e reinício** (como o padrão em evolução `RateLimit-Limit`, `RateLimit-Remaining` e `RateLimit-Reset`): permitem que o parceiro desacelere *antes* de bater na parede.
- **Corpo claro e estável:** informe *qual* limite foi atingido (por segundo, por dia, por usuário ou por organização) sem expor detalhes internos da sua infraestrutura.

## Do tamanho do seu problema

- **API enxuta:** devolva sempre `429` (nunca `500` nem `403` genérico) com `Retry-After` quando estourar o limite, separando um limite generoso de segurança do limite comercial do cliente.
- **Plataforma de software por assinatura (SaaS) com múltiplos clientes:** aplique limites em níveis combinados (por chave de API, por empresa/tenant e globalmente no serviço), evitando que um único cliente grande consuma toda a capacidade de um nó.

## Como decidir (visão staff)

1. **Se o próprio serviço de contagem de limites cair**, a API **permite** o tráfego (falha aberta — melhor para disponibilidade) ou **bloqueia** (falha fechada — melhor para proteção rígida de custo ou segurança)? Decida explicitamente por rota.
2. **Nossas bibliotecas clientes (SDKs) oficiais respeitam `Retry-After`?** Não adianta publicar o cabeçalho se o seu próprio código ignora.
3. **Um erro de limite está claramente separado de erro interno?** Assim o cliente sabe não abrir chamado urgente quando só precisa espaçar chamadas.

## Para aprofundar

- **Cloudflare Blog** ([blog.cloudflare.com](https://blog.cloudflare.com/)): experiências reais com limites de taxa e proteção na borda.
- **Em séries vizinhas:** [Rate limiting de verdade](/blog/redis-rate-limiting/) e [O vizinho barulhento](/blog/vizinho-barulhento/).
