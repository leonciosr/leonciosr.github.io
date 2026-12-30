---
title: Trabalhando com IA na Engenharia
description: A IA escreve código; o time decide o que ela precisa saber, o que a máquina confere e o que um humano revisa. Contexto, especificação, cenários de exceção, revisão e simplicidade, com evidência e um caso real, sem receita de oráculo.
cover: ../../assets/series/ia-na-engenharia.jpeg
items:
  - title: 'Não existe oráculo: o seu contexto decide'
    level: S
    summary: Por que a receita de quem ensina IA na rede social não se transfere, e o que vale em qualquer contexto.
    slug: nao-existe-oraculo
  - title: O que fica mais valioso quando gerar é barato
    level: S
    summary: 'Sete habilidades que ganham peso quando a IA escreve o código: especificar, verificar, ler e entender, conhecer o domínio, simplificar, cuidar de permissão e registrar a intenção. Por que cada uma pesa mais, a evidência e como praticar.'
    slug: o-que-fica-mais-valioso-quando-gerar-e-barato
  - title: 'Antes do prompt, o problema: o impacto que você gera e o que você recebe'
    level: S
    summary: Gerar ficou fácil; entender o que se resolve, quem sente a mudança e de quem ela depende continua sendo o trabalho.
    slug: antes-do-prompt-o-problema
  - title: 'Contexto como produto: o que vai no AGENTS.md'
    level: S
    summary: Cada linha custa atenção em toda tarefa; só compensa o que o agente não descobre sozinho.
    slug: contexto-como-produto
  - title: 'Especificar antes de gerar: requisitos, regras e critérios de aceite'
    level: S+
    summary: O guardrail que vem antes do código, e quando a especificação fica maior que ele.
    slug: especificar-antes-de-gerar
  - title: 'O caminho triste: os cenários de exceção que a IA não pergunta'
    level: S+
    summary: O agente resolve o caso principal; falha, concorrência, dado inválido e volta atrás são trabalho seu.
    slug: o-caminho-triste
  - title: 'Da prosa à máquina: regras que se conferem sozinhas'
    level: S+
    summary: Da regra escrita ao lint, ao hook e à CI, com um caso real deste site.
    slug: da-prosa-a-maquina
  - title: Testes como rede de segurança e como sinal para o agente
    level: S+
    summary: Verificador rápido e determinístico, o teste visto falhando e quantas rodadas antes de chamar um humano.
    slug: testes-como-rede-de-seguranca
  - title: 'Arquitetura e código legíveis por agentes'
    level: S+
    summary: Como organizar módulos, contratos, nomes e notas locais para que agentes e humanos novos achem a regra certa sem criar pastas cerimoniais no dia 1.
    slug: arquitetura-legivel-por-agentes
  - title: 'Harness Engineering na prática: o arreio vale mais que o modelo'
    level: Staff
    summary: Guias proativos merecidos, sensores computacionais e inferenciais, worktree isolado, permissões, sandbox e rastros para conter o raio de estrago.
    slug: harness-engineering-na-pratica
  - title: 'Loop Engineering e orquestração de sessões longas com IA'
    level: Staff
    summary: Turno somente-leitura, especificação curta, ciclo de verificação com teto de passos, subagentes de contexto limpo e compactação com perda.
    slug: loop-engineering-e-sessoes-longas
  - title: 'Revisor com contexto limpo: o segundo agente que não leu o rascunho'
    level: S+
    summary: O que um revisor sem o histórico pega, o que ele não pega e por que ele também erra.
    slug: revisor-com-contexto-limpo
  - title: 'Revisão de PR na era da IA, parte 1: o volume quebrou o modelo antigo'
    level: S+
    summary: PR pequeno e revisão linha a linha nasceram para o ritmo humano; com agentes abrindo dezenas por dia, a atenção humana sobe para a especificação, os cenários e as regras que a máquina confere.
    slug: revisao-de-pr-na-era-da-ia-parte-1
  - title: 'Revisão de PR na era da IA, parte 2: revisão por risco'
    level: Staff
    summary: O que os guardrails garantem, o que nenhuma especificação cobre (o que o código faz além do pedido) e onde o humano ainda lê o código, como dinheiro, dado sensível e mudança irreversível.
    slug: revisao-de-pr-na-era-da-ia-parte-2
  - title: 'Menos código, menos padrão: simplicidade, refatoração e dívida quando gerar é barato'
    level: S+
    summary: A IA empilha camadas e padrões de projeto que o problema não pede; gerar ficou barato, ler, manter e apagar continuam caros.
    slug: menos-codigo-menos-padrao
  - title: 'Entender o que você entrega: dívida de compreensão'
    level: S+
    summary: O código que ninguém formou na cabeça e que chama no plantão; explicar a mudança antes do merge, pedir explicação e não só geração no núcleo crítico, e fazer sem IA de vez em quando.
    slug: entender-o-que-voce-entrega
  - title: 'Contra a rendição cognitiva: pensamento crítico e direcionamento quando executar é barato'
    level: S+
    summary: Da economia da execução à economia do direcionamento, o duplo paradoxo da confiança (Wharton 2026 + Microsoft/CMU 2025) e um protocolo socrático para manter o julgamento afiado.
    slug: contra-a-rendicao-cognitiva
  - title: 'A IA está nos deixando mais burros? Persistência cognitiva, o áudio da Meta e o músculo da dificuldade'
    level: S+
    summary: O aviso de casa e o áudio vazado de Alexandr Wang no NYT (dez. 2026) revelam como a profecia do "sifão" se cumpre dez minutos por vez — e como usar dificuldades desejáveis e o Modo Andaime para não perder o tutano.
    slug: a-ia-nos-deixa-mais-burros-persistencia-e-dificuldade
  - title: 'O mito do último programador: por que a IA não vai pular direto para o binário e aparência não é prova'
    level: S+
    summary: Dijkstra, Fred Brooks e o caso FLAMINGONE explicam por que código formal tipado, auditoria determinística e proveniência ficam mais valiosos em 2027 — e por que ideia nunca foi o gargalo.
    slug: o-mito-do-ultimo-programador-codigo-formal-e-realidade
  - title: 'Contexto apodrece: manutenção, conflito e precedência'
    level: S+
    summary: Arquivo completo contra arquivo atual, e regras que brigam entre si.
    slug: contexto-apodrece
  - title: O arquivo de contexto é código executável
    level: Staff
    summary: Segurança, segredos e a trifeta letal no dia a dia do agente.
    slug: contexto-e-codigo-executavel
  - title: Quando não usar IA
    level: S+
    summary: Velocidade percebida contra medida, a tarefa em que verificar custa mais que fazer, e onde a IA rende mais para entender (legado, incidente) do que para gerar.
    slug: quando-nao-usar-ia
  - title: 'Com calma e atenção: foco, sessões em paralelo e a pressão por produtividade'
    level: S+
    summary: Gerar mais rápido é bom; trocar de contexto entre várias sessões e conversar com a IA pela metade custa profundidade. Paralelizar a execução, não o julgamento.
    slug: com-calma-e-atencao
  - title: 'Um jeito de trabalhar, examinado: o que funciona, o que não e o que eu mudaria'
    level: Staff
    summary: Um conjunto real de regras de trabalho com IA e o processo deste site, avaliados com evidência; exemplo, não modelo.
    slug: um-jeito-de-trabalhar-examinado
  - title: 'Política para times: contexto compartilhado como ativo'
    level: Staff
    summary: Padronizar regras e verificação sem matar a autonomia de cada time, medir o efeito da IA sem métrica de vaidade e pôr o custo de tokens na conta.
    slug: politica-para-times
---

A IA produz código rápido. O que ela não sabe sozinha é como o seu time trabalha, o que importa no seu ecossistema e o que não pode quebrar. E não existe um jeito certo de trabalhar com ela que sirva para todo mundo: o que funciona depende do problema, do time e do ambiente. Esta série não vende receita. Trata do que vale em qualquer contexto: entender o problema antes de gerar, especificar regras e critérios de aceite, explorar os cenários de exceção, deixar a máquina conferir o que pode ser conferido, revisar com olhos que não leram o rascunho e manter o código simples. Por baixo de tudo, uma ideia: trabalhar seguro com IA não é confiar que ela acerta, é montar o trabalho para que o erro seja barato de detectar e barato de desfazer. Com evidência de pesquisa e o caso real deste próprio site.

A série conversa com outras duas. A pergunta "qual problema estou resolvendo?" vem de [Do código ao problema](/blog/do-codigo-ao-problema/) e [Pensar como produto](/blog/pensar-como-produto/), da série Engenharia Staff+ Hoje. E o excesso que a IA gera em minutos, camada sobre camada e padrão sobre padrão, é o mesmo que a série Arquitetura do Tamanho Certo discute desde [A bazuca e o carro básico](/blog/a-bazuca-e-o-carro-basico/): só que agora ele chega mais rápido e com cara de código bem feito.
