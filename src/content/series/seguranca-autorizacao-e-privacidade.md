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
  - title: 'LGPD na arquitetura real: o dado pessoal no evento, no log, no backup e no prompt'
    level: Staff
    summary: 'Como excluir ou isolar dados pessoais onde tudo foi feito para não apagar, do log imutável ao apagamento criptográfico.'
  - title: 'Modelagem de ameaças em 45 minutos: achar o caminho do estrago antes do código'
    level: Staff
    summary: 'Um roteiro prático para revisar um desenho técnico, achar fronteiras de confiança furadas e decidir qual controle paga o custo.'
---

Segurança e privacidade costumam falhar na arquitetura muito antes de falharem na criptografia: um token que ninguém consegue revogar durante um incidente, uma checagem de permissão espalhada em quinze serviços que diverge no cache, um agente de IA executando ferramentas com uma credencial administrativa compartilhada ou o CPF de um cliente gravado num tópico imutável de eventos e enviado num prompt externo. Esta série deixa de lado introduções básicas e foca nas escolhas estruturais que definem quem pode fazer o quê, como limitar o raio de dano entre serviços e agentes, e como honrar obrigações reais de privacidade e retenção sem inviabilizar a operação do sistema.
