# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Unreleased]

### Added
- Séries "System Design: o método" e "Redis em Sistemas Distribuídos" criadas como rascunho, com os primeiros artigos revisados criticamente: O que a entrevista de System Design avalia, Estimativa de guardanapo e O buffer de IDs, parte 1 (com diagrama em passos e simulador). O simulador agora conta os IDs perdidos no modo de dois comandos.
- Roteiro em rascunho da série "Bancos de Dados para Quem Decide" (18 artigos, com mapa de referências verificado: SQL ou NoSQL, Postgres com JSONB ou MongoDB, DynamoDB, Cassandra, índices, isolamento, analítico, distribuído, backup e custo) e temas novos propostos no plano editorial.
- Roteiro em rascunho da série "Multi-região e recuperação de desastre" (14 artigos, de RPO e RTO por capacidade ao plano de uma página, com mapa de referências e postmortems verificados).
- Roteiro em rascunho da série "Multi-tenancy em SaaS" (14 artigos, do tenant como conceito à decisão de arquitetura, com mapa de referências e incidentes entre clientes verificados).
- Artigos em rascunho com revisão crítica da série Bancos de Dados para Quem Decide: O que um banco promete quando a energia cai e SQL ou NoSQL: a pergunta errada (com a tag nova "Bancos de Dados"); Por dentro: B-tree, LSM e o preço de cada escrita; Índices de verdade e o plano de execução (seletividade, índice composto e parcial, criar em produção e perceber quando o plano muda); Isolamento e anomalias (lost update, write skew e fantasma no Postgres e no MySQL, e a defesa certa para cada regra); Escalar o relacional (qual recurso acabou: réplica, pooler, instância maior, partição e wraparound).
- Artigos em rascunho com revisão crítica da série Trabalhando com IA na Engenharia: Não existe oráculo, o seu contexto decide (abertura, com o quadro de custo de detectar e de desfazer); Antes do prompt, o problema (o impacto que a mudança gera e o que ela recebe, com uma ficha de 7 perguntas); Menos código, menos padrão (a abstração errada para o problema, o caso de Sandi Metz e onde a IA ajuda a apagar); Testes como rede de segurança e como sinal para o agente (o verde e o vermelho que mentem, e quantas rodadas antes de chamar uma pessoa); Da prosa à máquina (a escada da regra escrita à CI, com o script de tokens deste site e os seus pontos cegos); Revisor com contexto limpo (o que um segundo agente pega e não pega, com estudos de 2026 e o processo deste site como caso); Contexto como produto (o que vai no AGENTS.md, com o arquivo deste site como caso); Especificar antes de gerar (requisitos, regras e critérios de aceite, com a evidência que existe e a que falta); O caminho triste (os cenários de exceção que a IA não pergunta, com o estorno como exemplo); Revisão de PR na era da IA, parte 1: o volume quebrou o modelo antigo (com a tag nova "Revisão de Código"), e parte 2: revisão por risco (as seis camadas de um PR revisado por IA).
- Artigo em rascunho com revisão crítica da série Engenharia Staff+ Hoje: FDE, o engenheiro que mora no problema (papel novo ou nome novo?, com o ciclo do FDE contra o da consultoria).
- Roteiro da série Engenharia Staff+ Hoje ganha o item "FDE, o engenheiro que mora no problema: papel novo ou nome novo?".
- Roteiros em rascunho das séries Mensageria e eventos, Arquitetura do tamanho certo, System Design na era da IA, Trabalhando com IA na engenharia e Projetos clássicos. Novos artigos em rascunho com revisão crítica: Comunicar o desenho e pedir revisão; Lock distribuído com Redis; Latência e vazão; Por que um thread só é a vantagem (Redis).
- Mais artigos em rascunho com revisão crítica: Do enunciado aos requisitos, O primeiro desenho que funciona de ponta a ponta, Aprofundar sem esperar ser levado e Consistência por operação, não por banco (mesmo caso, a rede de clínicas, com números coerentes entre eles); Os erros que reprovam; Entrevista na era da IA, partes 1 e 2; Simulação comentada de ponta a ponta; Atômico não é transacional, Estruturas como primitivas de coordenação, Rate limiting de verdade, O que o Redis promete quando cai, O buffer de IDs, parte 2, Idempotência e dinheiro, Cluster na prática, Postmortems que ensinam e Redis, Valkey ou outro em 2026 (Redis); Síncrono ou assíncrono, Fila, tópico e log, Comando, evento e documento, Os três sabores de evento, Semânticas de entrega, Idempotência e deduplicação, Ordenação, partições e chave , Falhas: retry, backoff, DLQ e backpressure , Publicar sem perder: dual write, Outbox e CDC , SQS, SNS e EventBridge, RabbitMQ: exchanges, quorum queues e streams, Kafka, parte 1: o log e os consumer groups, Kafka, parte 2: retenção, compactação e share groups, Como escolher o broker, Esquemas, compatibilidade e schema registry, Versionar eventos e comandos, Coreografia ou orquestração, Consistência eventual na experiência do usuário, Observar sistemas assíncronos e Quando não usar eventos (Mensageria e eventos); Filas no Redis; A bazuca e o carro básico; Subir na nuvem pela primeira vez; API Gateway: quando vale a pena; Assíncrono com pouco dinheiro, partes 1 (fila no Postgres) e 2 (Redis, SQS e a hora do Kafka); Postgres para quase tudo: busca, vetores e cache; Gerenciado, autogerenciado ou serverless; Monolito primeiro, e como ele cresce; Como sistemas famosos começaram pequenos (Arquitetura do tamanho certo).
- Diagramas e simuladores: `ui/StepDiagram` (diagrama em passos com Anterior/Próximo; sem JavaScript mostra tudo em lista), classes `.dg-*` para SVG em preto e branco e o simulador `sim/IdBufferSim` (buffer de IDs no Redis: retirada atômica vs. dois comandos, gatilho e tempo de recarga), com lógica testada em `src/lib/id-buffer.ts`. Vitrine em `/design-system/`.
- Plano editorial: séries técnicas propostas (Mensageria e eventos, Entrega segura, APIs, System Design método e projetos clássicos, Redis) e mapas de referências em `docs/curadoria/`.
- Posts: "Neste artigo" no início (seções do texto, quando há 3 ou mais) e link por seção nos títulos, para ler em partes e compartilhar trechos.
- Página da série termina com outras séries ou, se não houver, com "Continue lendo" (posts fora da série), no lugar do link "Todas as séries".
- Série "Engenharia Staff+ Hoje" criada como rascunho (roteiro de 16 artigos), com dossiês de curadoria. Rascunhos com casos reais do autor e revisão crítica: Do código ao problema, Pensar como produto (com "Quando não há PM"), Decidir sob incerteza, Escrever para decidir, Conversas difíceis (partes 1 e 2), Alinhamento de expectativas, Tornar o trabalho visível e Liderança técnica dentro do time.
- Convenção de divulgação: pasta local `divulgacao/` (não versionada) com prompt de imagem e texto de LinkedIn por artigo.
- Plano editorial e curadoria em `docs/` (séries 1 a 7, mapa de referências e dossiê piloto da série de agentes de IA).
- Séries: conjuntos de artigos com roteiro, nível (Sênior, Sênior+, Staff), progresso, "Parte N de M" e navegação anterior/próximo. O menu e a home só mostram Séries quando existe ao menos uma.
- Novo site em Astro (substitui o Jekyll): início com hero, séries e últimos posts; blog; séries; tags; sobre; contato; 404; RSS e sitemap.
- Post "Decidi criar um Blog" migrado do site antigo, com a capa exibida no topo do post.
- Rascunhos (`draft: true`) de "Conecte-se consigo mesmo" e "O que é Prioridade em sua Vida", para revisão.
- Página de post no estilo do Hilton: cabeçalho centralizado, capa larga, texto corrido, imagens mais largas que a coluna, citação em destaque e, no fim, "Continue lendo" com posts relacionados (por tags). Sem índice lateral.
- Design System: tokens (`src/styles/tokens.css`), componentes em `src/components/ui/`, página `/design-system/` e conferência automática (`npm run check`).
- Rodapé no estilo do Hilton: autor, redes em ícones, navegação e botão de voltar ao topo.
- Fontes do Hilton: Darker Grotesque nos títulos e Inter no texto.
- Cabeçalho que some ao rolar para baixo e barra de progresso de leitura nos posts.
- Capas dos três posts migrados (`cover`, com `coverPosition` para o enquadramento) e grade de cartões no estilo Hilton.
- Escala tipográfica igual à do Hilton (hero e páginas 60px, seções 48px, cartões 32px; 36px no celular).
- Item atual do menu marcado por uma bolinha discreta.
- Visual minimalista em preto e branco, sem cor de destaque.
- Tema claro e escuro, transições entre páginas, índice lateral nos posts e destaque de sintaxe nos dois temas.
- Deploy pelo GitHub Actions (`.github/workflows/deploy.yml`).
- `AGENTS.md` e `CLAUDE.md` com o contexto do projeto para agentes de IA.

### Changed
- `AGENTS.md`: o `build` também roda os testes, e o `StepDiagram` entra na lista de primitivos e a linha de `src/components/` troca a lista de nomes (citava o `ProjectCard`, já apagado) por um ponteiro para a pasta e cita os simuladores (desgastes achados ao escrever o artigo Contexto como produto).
- Texto dos posts justificado, estilo livro, com hifenização em pt-BR (links e código não são hifenizados; a legenda dos diagramas em passos fica à esquerda, porque nomes técnicos longos abririam buracos); no celular fica alinhado à esquerda, porque a coluna estreita abriria buracos entre as palavras.
- Roteiro da série Mensageria: sai o item "Redis como fila", já coberto por "Filas no Redis" na série Redis.
- Roteiro da série Trabalhando com IA na Engenharia ampliado para 17 itens, sem tom de oráculo: entram "Não existe oráculo", "Antes do prompt, o problema" (impacto gerado e recebido), "O caminho triste" (cenários de exceção), "Revisor com contexto limpo", "Menos código, menos padrão" (padrões de projeto em excesso), "Revisão de PR na era da IA" em duas partes (volume e revisão por risco), "Com calma e atenção" (foco contra sessões em paralelo e pressão por produtividade) e "Um jeito de trabalhar, examinado" (regras reais avaliadas como exemplo, não modelo); "Especificar antes de gerar" passa a tratar requisitos, regras e critérios de aceite. A introdução liga a série a Engenharia Staff+ Hoje e a Arquitetura do Tamanho Certo.
- `ui/StepDiagram`: título de passo que já termina em pontuação (ex.: pergunta) não ganha ponto extra.
- "Síncrono ou assíncrono" e "A bazuca e o carro básico": ressalva de que o Solid Queue, por padrão, fica num banco separado (sem o mesmo `COMMIT` do dado), com link para "Fila no Postgres".
- "A bazuca e o carro básico": situação do Kong aberto atualizada (ramo 3.9, correções até a 3.9.5); o artigo da série sobre gateway passa a se chamar "API Gateway: quando vale a pena", com o Kong como um exemplo entre vários.
- `ui/StepDiagram`: elemento só com `data-to` passa a valer do passo 1 até o passo indicado (antes nunca sumia).
- `ui/StepDiagram`: ao avançar ou voltar, o leitor de tela ouve o número e o texto do passo (antes só o contador era anunciado).
- `ui/StepDiagram`: sem JavaScript, o desenho mostra só o estado final (grupos com `data-to` somem), em vez de sobrepor todos os passos.
- Foto do autor (início, sobre e rodapé) trocada pela ilustração `src/assets/images/profile.png`, com texto alternativo descrevendo a ilustração.

### Removed
- Seção Projetos, substituída por Séries.
- Site Jekyll (tema Lokmont), com os posts e projetos placeholder. O conteúdo antigo continua no histórico da `main`.
