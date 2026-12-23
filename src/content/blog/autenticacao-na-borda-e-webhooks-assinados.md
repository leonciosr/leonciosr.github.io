---
title: 'Autenticação na borda e webhooks assinados com HMAC'
description: 'Como desenhar chaves de API fáceis de revogar e rotacionar — e como proteger notificações HTTP (webhooks) contra falsificação e ataques de repetição usando assinatura HMAC e carimbo de tempo.'
date: 2026-12-22
tags: ['APIs e Comunicação', 'Segurança', 'Arquitetura']
series: apis-e-comunicacao
---

Dois erros de segurança acontecem o tempo todo na borda externa de APIs. Primeiro: chaves de API geradas como um texto aleatório sem prefixo, guardadas sem escopo e impossíveis de rotacionar sem derrubar o cliente — quando uma chave vaza num repositório público, ninguém sabe qual sistema parar. Segundo: **notificações HTTP (*webhooks*)** enviadas sem assinatura — qualquer pessoa que descubra a URL do cliente envia um `POST` falso dizendo *"pagamento aprovado"* e libera pedido sem pagar.

Identidade entre serviços internos e revogação de sessões ficam em [Confiança zero entre serviços](/blog/confianca-zero-entre-servicos/) e [Sessão, token e revogação de acesso](/blog/sessao-token-e-revogacao-de-acesso/). Aqui o foco é **a borda externa: chaves de API e webhooks**.

**A tese é simples: na borda externa, toda chave precisa ter escopo mínimo e rotação sem parada — e todo webhook precisa provar origem, integridade e frescor antes de disparar qualquer ação.**

## Chaves de API maduras

1. **Prefixo legível e ambiente claro:** diferenciar visualmente chaves de teste e de produção evita acidentes humanos e permite que varredores automáticos de segredo detectem vazamentos imediatamente.
2. **Armazenamento apenas do resumo (*hash*):** trate chaves de API como senhas — mostre uma única vez na criação e nunca guarde em texto puro no banco.
3. **Escopo mínimo e múltiplos segredos ativos:** permita criar uma chave nova antes de revogar a antiga (rotação sem janela de indisponibilidade) e limite cada chave apenas às operações de que o integrador precisa.

## Protegendo notificações HTTP (*webhooks*) com HMAC

Uma notificação HTTP é só uma requisição entrando no seu servidor vinda da internet pública. Para confiar nela, três travas trabalham juntas:

- **Assinatura HMAC** (*Hash-based Message Authentication Code*, código de autenticação gerado combinando o corpo bruto da mensagem e um segredo compartilhado entre produtor e consumidor): garante que a mensagem veio de quem detém o segredo e não foi alterada no meio do caminho. A comparação da assinatura deve usar **tempo constante** (para evitar vazamento por medição de tempo).
- **Carimbo de tempo (*timestamp*) dentro da assinatura:** o servidor do consumidor rejeita mensagens muito antigas (ex.: fora de uma janela de cinco minutos), bloqueando **ataques de repetição (*replay*)** caso um pacote válido seja capturado e reenviado depois.
- **Idempotência pelo identificador do evento:** mesmo dentro da janela válida, provedores reenviam webhooks quando há lentidão. Responda rápido com sucesso (2xx) após enfileirar o processamento — nunca execute trabalho pesado síncrono antes de responder.

## Do tamanho do seu problema

- **Time pequeno integrando poucos parceiros:** chave de API com resumo salvo no banco, escopo leitura vs. escrita e assinatura HMAC com carimbo de tempo em todo webhook enviado ou recebido.
- **Plataforma aberta de APIs:** autoatendimento de rotação com período de graça, registro de último uso por chave, entrega assíncrona de webhooks com espera crescente e pausa automática para endpoints que falham repetidamente.

## Como decidir (visão staff)

1. **Se uma chave vazar no GitHub agora**, em quantos segundos ela é detectada e revogada sem parar os outros clientes?
2. **Quem valida a assinatura do webhook verifica o corpo bruto exato?** Reformatar o JSON antes de checar o HMAC quebra a assinatura ou abre brechas sutis.
3. **O consumidor responde rápido antes de processar?** Demorar dez segundos dentro da chamada do webhook gera retentativas em duplicidade no provedor.

## Para aprofundar

- **Stripe Engineering** ([stripe.com/blog/engineering](https://stripe.com/blog/engineering)): modelo de referência de chaves com prefixo e verificação de webhooks assinados com carimbo de tempo.
- **Em séries vizinhas:** [Confiança zero entre serviços](/blog/confianca-zero-entre-servicos/) e [Sessão, token e revogação de acesso](/blog/sessao-token-e-revogacao-de-acesso/).
