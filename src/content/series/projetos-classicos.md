---
title: 'System Design na Prática: Projetos Clássicos'
description: Os casos clássicos de System Design resolvidos com método, da versão inicial com pouco recurso à versão em escala, com números, modos de falha e casos reais de quem construiu.
cover: ../../assets/series/projetos-classicos.jpeg
draft: true
items:
  - title: Encurtador de URL
    level: S
    summary: Geração de códigos, leitura muito maior que escrita e o redirecionamento que decide o custo.
    slug: encurtador-de-url
  - title: Rate limiter distribuído
    level: S
    summary: Onde o limite mora, o erro entre decidir local e global e o que fazer quando o limitador cai.
    slug: rate-limiter-distribuido
  - title: Sistema de notificações
    level: S+
    summary: Vários canais, preferências, entrega garantida e o usuário que não quer ser incomodado.
    slug: sistema-de-notificacoes
  - title: Chat
    level: S+
    summary: Conexões persistentes, ordem das mensagens, presença e entrega em vários aparelhos.
    slug: chat
  - title: Feed de notícias
    level: S+
    summary: Fan-out na escrita ou na leitura, celebridades e ranqueamento.
    slug: feed-de-noticias
  - title: Busca e autocompletar
    level: S+
    summary: Índice invertido, trie e o orçamento de latência de cada tecla.
    slug: busca-e-autocompletar
  - title: Streaming de vídeo
    level: S+
    summary: Transcodificação, CDN, bitrate adaptativo e o custo de banda.
    slug: streaming-de-video
  - title: Localização e corridas
    level: S+
    summary: Índice geoespacial, atualizações de posição em massa e o pareamento motorista e passageiro.
    slug: localizacao-e-corridas
  - title: Métricas e alertas
    level: S+
    summary: Séries temporais, cardinalidade e o alerta que acorda alguém por um bom motivo.
    slug: metricas-e-alertas
  - title: Armazenamento chave-valor distribuído
    level: Staff
    summary: Particionamento, replicação, quórum e o que o Dynamo ensinou.
    slug: armazenamento-chave-valor-distribuido
  - title: Pagamentos
    level: Staff
    summary: Idempotência, livro-razão, conciliação e o dinheiro que não pode sumir nem duplicar.
    slug: pagamentos
  - title: Aplicação com LLM em produção
    level: S+
    summary: Contexto, custo por conversa, avaliação e o que fazer quando o modelo erra.
    slug: aplicacao-com-llm-em-producao
---

Cada caso aplica o método da série "System Design: o método": entender o problema, pôr número no que importa, desenhar a versão inicial que funciona com pouco recurso e só então a versão em escala, sempre com os modos de falha e o sinal de troca. Os casos usam os blocos das séries de dados, escala, mensageria e APIs, e trazem relatos públicos de quem construiu esses sistemas de verdade.
