---
title: Segurança, Autorização e Privacidade na Arquitetura
description: Decisões arquiteturais de acesso, permissão distribuída (RBAC, ABAC e Zanzibar), delegação segura para agentes de IA, confiança entre serviços e dados pessoais sob a LGPD onde a exclusão é difícil.
cover: ../../assets/series/seguranca-autorizacao-e-privacidade.jpeg
draft: true
items:
  - title: 'Sessão, token e o problema real de revogar acesso'
    level: S+
    summary: 'O preço escondido do token sem estado, janelas curtas, rotação e o que fazer quando uma conta precisa cair agora.'
    slug: sessao-token-e-revogacao-de-acesso
  - title: 'Autorização em sistemas distribuídos: RBAC, ABAC e ReBAC (Zanzibar)'
    level: S+
    summary: 'Papel, atributo ou grafo de relações, onde a decisão mora, cache de permissão e a permissão revogada que continua valendo.'
    slug: autorizacao-distribuida-rbac-abac-e-zanzibar
  - title: 'Quando um agente age pelo usuário: delegação, escopo curto e auditoria'
    level: Staff
    summary: 'Por que o agente nunca pode ter mais poder que quem pediu, credenciais por tarefa e o rastro de quem autorizou cada ação.'
    slug: agente-pelo-usuario-delegacao-escopo-e-auditoria
  - title: 'Confiança zero entre serviços: identidade, segredos e cadeia de suprimentos'
    level: S+
    summary: 'Sair da rede interna confiável, girar credenciais sem queda e conter dependências maliciosas no pipeline.'
    slug: confianca-zero-entre-servicos
  - title: 'LGPD na arquitetura real, parte 1: eliminar onde tudo foi feito para não apagar'
    level: Staff
    summary: 'Mapa por fluxo, minimização, o livro de eliminações contra o backup que ressuscita, apagamento criptográfico e seus limites, pseudonimizado contra anonimizado.'
    slug: lgpd-na-arquitetura-real-parte-1
  - title: 'LGPD na arquitetura real, parte 2: o log, a fronteira, o prazo e o prompt'
    level: Staff
    summary: 'O registro que a lei manda guardar e o log que vira depósito, residência de dados por chamada, direitos do titular como fluxo, incidente em três dias úteis e as cópias que a IA cria.'
    slug: lgpd-na-arquitetura-real-parte-2
  - title: 'Modelagem de ameaças em 45 minutos: achar o caminho do estrago antes do código'
    level: Staff
    summary: 'Um roteiro prático para revisar um desenho técnico, achar fronteiras de confiança furadas e decidir qual controle paga o custo.'
    slug: modelagem-de-ameacas-em-45-minutos
---

Segurança e privacidade costumam falhar na arquitetura muito antes de falharem na criptografia: um token que ninguém consegue revogar durante um incidente, uma checagem de permissão espalhada em quinze serviços que diverge no cache, um agente de IA executando ferramentas com uma credencial administrativa compartilhada ou o CPF de um cliente gravado num tópico imutável de eventos e enviado num prompt externo. Esta série deixa de lado introduções básicas e foca nas escolhas estruturais que definem quem pode fazer o quê, como limitar o raio de dano entre serviços e agentes, e como honrar obrigações reais de privacidade e retenção sem inviabilizar a operação do sistema.
