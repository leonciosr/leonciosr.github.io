---
title: Multi-região e recuperação de desastre
description: 'RPO e RTO por capacidade do produto, a escada de estratégias de recuperação, dados entre regiões, células, plano de controle e o caso do Brasil, com o custo de cada nove e como os planos falham.'
cover: ../../assets/series/multi-regiao-e-dr.jpeg
draft: true
items:
  - title: 'Disponibilidade é decisão de produto: RPO e RTO por capacidade'
    level: S+
    summary: Quanto dado cada função pode perder, quanto tempo pode ficar fora e quem assina o número.
    slug: rpo-e-rto-por-capacidade
  - title: O custo de cada nove
    level: Staff
    summary: A conta dos noves, a regra do nove extra das dependências e a redundância que custa mais do que dá.
    slug: o-custo-de-cada-nove
  - title: Backup, replicação e recuperação de desastre não são a mesma coisa
    level: S+
    summary: Contra o que cada mecanismo protege e o desastre que passa por todos eles ao mesmo tempo.
    slug: backup-replicacao-e-dr-nao-sao-a-mesma-coisa
  - title: 'A escada: backup, pilot light, warm standby, ativo-passivo e ativo-ativo'
    level: S+
    summary: O que cada degrau entrega, quanto custa em espera e o que precisa ser verdade no dia.
    slug: a-escada-de-estrategias-de-recuperacao
  - title: 'Estabilidade estática: o sistema que não precisa mudar para sobreviver'
    level: Staff
    summary: Folga por zona, fallback que nunca rodou e por que uma região bem feita vem antes de duas.
    slug: estabilidade-estatica
  - title: 'O plano de controle que cai junto: IAM, DNS e serviços globais'
    level: Staff
    summary: Os passos do runbook que dependem de uma API fora do ar, às vezes em outra região.
    slug: plano-de-controle-que-cai-junto
  - title: 'Dados entre regiões, parte 1: replicação assíncrona, perda e conflito'
    level: Staff
    summary: As escritas que ficam para trás, o failover que diverge e a reconciliação na volta.
    slug: dados-entre-regioes-parte-1
  - title: 'Dados entre regiões, parte 2: consenso geográfico e o preço da consistência'
    level: Staff
    summary: Quando RPO zero vale os milissegundos em toda escrita, e o que isso custa no Brasil.
    slug: dados-entre-regioes-parte-2
  - title: 'Failover de tráfego: DNS, health check e as armadilhas'
    level: S+
    summary: Quanto tempo o último cliente leva para seguir e se a região de destino aguenta quando ele chega.
    slug: failover-de-trafego
  - title: Células e raio de impacto
    level: Staff
    summary: Limitar quantos clientes sentem a falha, o roteador simples e o deploy que anula a célula.
    slug: celulas-e-raio-de-impacto
  - title: 'Brasil: São Paulo, Virgínia e onde o dado pode morar'
    level: S+
    summary: Uma região por nuvem no país, a segunda região, latência, preço e o dado que cruza a fronteira.
    slug: brasil-onde-o-dado-pode-morar
  - title: 'Game day e teste de recuperação: provar antes do dia'
    level: S+
    summary: Restaurar, trocar de região e desligar dependências de propósito, com pessoas e calendário.
    slug: game-day-e-teste-de-recuperacao
  - title: Como planos de recuperação falham
    level: Staff
    summary: 'Seis classes de falha nos grandes incidentes públicos: o que as cópias compartilhavam, da mudança que chega a todas à cópia nunca restaurada.'
    slug: como-planos-de-recuperacao-falham
  - title: 'Como decidir: o plano de recuperação de uma página'
    level: Staff
    summary: As perguntas com número e dono que levam do "precisamos de multi-região?" a um plano testável.
    slug: como-decidir-o-plano-de-recuperacao
---

"Precisamos de multi-região" costuma ser a primeira frase de uma conversa que deveria começar em outro lugar: quanto dado cada parte do produto pode perder, e quanto tempo ela pode ficar fora. Login, pagamento e relatório não valem o mesmo, e um número só para o sistema inteiro encarece tudo ou protege mal o que importa. Nesta série eu parto desse número, subo a escada de estratégias com o custo de cada degrau e mostro onde cada uma falha. Uma surpresa aparece cedo: nos grandes incidentes públicos que a série analisa, o que derrubou tudo foi menos a perda de uma região e mais uma mudança que chegou a todo lugar ao mesmo tempo, uma dependência escondida ou um backup que ninguém tinha restaurado. Também trato do que os guias em inglês ignoram: no Brasil, AWS e Google têm uma região só, e a segunda região do Azure no país não está aberta a qualquer cliente. A ideia é que você saia com um plano que o negócio entende e que o seu time consegue provar antes do dia ruim.
