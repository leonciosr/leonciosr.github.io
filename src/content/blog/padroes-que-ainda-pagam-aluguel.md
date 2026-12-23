---
title: 'Padrões de projeto que ainda pagam aluguel em 2027 (e os que viraram peso morto com IA)'
description: 'O catálogo clássico de 1994 envelheceu num mundo onde a IA gera abstrações em segundos. O que realmente protege produção e reduz custo de mudança em 2027 são padrões que eliminam estados impossíveis e contenção de falha.'
date: 2026-12-22
tags: ['Arquitetura', 'Design Patterns', 'Engenharia Staff']
series: modelagem-de-dominio-e-padroes-2027
---

Um engenheiro abre o pedido de revisão (*pull request*) gerado por um agente para enviar um e-mail de boas-vindas ao usuário. Para um único provedor de envio e um único formato de mensagem, a diferença de código (*diff*) traz sete arquivos: uma fábrica abstrata, um registro de estratégias, uma cadeia de decoradores, uma interface com implementação única e um adaptador preparado para "trocar de fornecedor no futuro". Tudo compila, segue o catálogo clássico de padrões de projeto de 1994 à risca e parece impressionante numa olhada rápida. Na prática, esse desenho apenas multiplicou por sete o custo de ler, depurar e mudar algo simples.

Quando o catálogo clássico da *Gang of Four* (GoF, o livro seminal de 1994 de Erich Gamma e coautores) nasceu, fazia um papel histórico importante: oferecia vocabulário comum para contornar limitações de linguagens orientadas a objetos verbosas daquela época, onde funções não circulavam com facilidade e sistemas de tipos raramente expressavam alternativas fechadas. Mais de trinta anos depois, boa parte desse esforço manual virou cerimônia — e os modelos de linguagem, treinados em milhões de exemplos didáticos, adoram empilhar esses padrões mesmo onde o problema não pede nenhum.

A tese que abre esta série é direta: **em 2027, o valor de um padrão de projeto não está na elegância do diagrama de classes; está em impedir uma falha cara em produção ou eliminar uma classe inteira de bugs por construção.**

Este artigo dialoga com [Menos código, menos padrão](/blog/menos-codigo-menos-padrao/) e [A bazuca e o carro básico](/blog/a-bazuca-e-o-carro-basico/). Lá o foco é evitar excesso no processo e na infraestrutura. Aqui o foco é escolher **quais padrões estruturais de software merecem continuar na sua caixa de ferramentas**.

## O que mudou de peso: abstrações especulativas × invariantes reais

| Família de padrão | Exemplo concreto | Veredito em 2027 | Por quê |
| --- | --- | --- | --- |
| **Fábricas e hierarquias especulativas** | Fábrica abstrata, construtores encadeados em camadas, interface com uma única implementação | **Peso morto na maioria dos casos** | A IA gera isso em segundos e torna fácil criar dez arquivos onde um só bastava. Se houver um segundo provedor real no futuro, extrair a fronteira naquele dia é barato |
| **Indireção por costume (Visitor, Singleton global, herança profunda)** | Estado global disfarçado de instância única (*Singleton*), separação artificiosa de operações via *Visitor*, árvore de classes para regras simples | **Risco ativo** | Esconde dependências reais, dificulta testes isolados e confunde tanto humanos quanto agentes que leem apenas um trecho do código |
| **Contenção de falha e consistência** | **Idempotência**, **caixa de saída transacional (*outbox*)**, **estrangulador (*Strangler Fig*)** | **Pagam aluguel alto** | Resolvem problemas físicos da rede, do banco e de migrações vivas — nenhum modelo de IA novo remove o fato de que uma chamada HTTP pode repetir |
| **Fronteira estreita e modelagem fechada** | **Portas e adaptadores enxutos**, **máquinas de estado explícitas**, **interpretar e tipar na entrada (*parse, don't validate*)** | **Pagam aluguel altíssimo** | Reduzem drasticamente o espaço de erros possíveis: o compilador e o teste passam a barrar atalhos alucinados por agentes e descuidos humanos |

Repare no critério que separa as duas metades da tabela: **o que sobrevive protege contra uma verdade que não muda** (falha parcial, mensagem duplicada, transição ilegal, dado sujo na borda, acoplamento com legado). O que morre tenta adivinhar futuros que raramente chegam.

## Os seis padrões que realmente diferenciam um Principal em 2027

1. **Idempotência nas bordas que têm efeito colateral.** Repetir a mesma operação (clique duplo, reenvio de fila, retomada de agente) devolve o mesmo resultado em vez de cobrar, criar ou apagar duas vezes. Detalhado em [Idempotência e deduplicação](/blog/idempotencia-e-deduplicacao/).
2. **Caixa de saída transacional (*outbox*).** Em vez de gravar no banco e publicar num barramento de mensagens (*broker*) como dois atos independentes que falham pela metade, grava o fato na mesma transação do negócio e entrega de forma confiável depois. Detalhado em [Publicar sem perder: dual write, Outbox e CDC](/blog/outbox-e-cdc/).
3. **Máquinas de estado explícitas.** Troca um monte de booleanos soltos e checagens espalhadas por um conjunto fechado de estados e transições válidas. Tema central do terceiro artigo desta série.
4. **Interpretar e tipar na entrada (*parse, don't validate*).** Dados externos chegam crus e não confiáveis; na borda do sistema eles são convertidos uma única vez em tipos do domínio que carregam garantias (valor monetário positivo, período com início antes do fim, e-mail normalizado). Do portão para dentro, o núcleo não repete validações defensivas em cada função.
5. **Portas e adaptadores apenas onde há fronteira real.** Não para "todo serviço ter uma interface", mas exatamente nos limites caros ou instáveis: gateway de pagamento, modelo de linguagem, fila, relógio do sistema e banco externo. Facilita testar comportamento real sem simular metade do universo.
6. **Estrangulador (*Strangler Fig*).** Substituir sistema legado pedaço por pedaço desviando o tráfego real com segurança, sem congelar entregas por um ano. Aprofundado em [Strangler Fig na trincheira e os últimos 10%](/blog/strangler-fig-na-trincheira-e-os-ultimos-10-por-cento/).

> **Um trade-off honesto:** até os seis padrões acima viram peso morto se aplicados fora de hora. Caixa de saída transacional para um evento que pode ser perdido sem dor é sobre-engenharia. Máquina de estado formal para uma preferência simples de "ativo/inativo" é cerimônia. Padrão só entra quando a falha que ele evita dói mais do que o código que ele acrescenta.

## Por que a geração barata piora o excesso de padrões

Antes da IA, o próprio esforço manual servia de freio natural: pensar duas vezes antes de digitar sete arquivos evitava metade das abstrações especulativas. Hoje, pedir "aplique boas práticas e padrões de projeto" remove esse freio. Um engenheiro menos experiente olha a estrutura cheia de interfaces e acha que o código está "profissional" — quando na verdade ele está criando o terreno perfeito para [dívida cognitiva](/blog/contra-a-rendicao-cognitiva/) e dificultando a navegação descrita em [Arquitetura e código legíveis por agentes](/blog/arquitetura-legivel-por-agentes/).

## Do tamanho do seu problema

- **Produto inicial ou serviço pequeno:** comece com funções claras, módulos coesos, interpretação estrita dos dados na borda e idempotência apenas onde há dinheiro, envio externo ou escrita irreversível. Extraia adaptadores apenas quando o segundo provedor ou a dificuldade real de teste bater à porta.
- **Sistema crítico com múltiplos times:** padronize o pequeno conjunto que garante segurança sistêmica (idempotência, *outbox* onde há evento de negócio, máquinas de estado em fluxos de ciclo de vida e contratos explícitos) e barre abstrações especulativas na revisão.

## Como decidir (visão staff)

Na revisão de qualquer desenho novo — feito por humano ou por agente — faça três perguntas rápidas:

1. **Qual falha concreta este padrão impede?** Se a resposta for "caso um dia precisemos trocar X", adie. Se for "se a rede cair entre o débito e o aviso, perdemos dinheiro", mantenha.
2. **Quantos arquivos eu preciso abrir para mudar uma regra de negócio simples?** Se cada ajuste exige pular por cinco camadas de repasse vazio, o padrão está cobrando aluguel de você — não pagando.
3. **Este desenho torna um erro ilegal ou apenas mais escondido?** Padrões que restringem estados e contratos aumentam a confiança do time; padrões que apenas embrulham lógica em camadas extras escondem bugs.

## Para aprofundar

- **Contraste histórico — *Design Patterns* (Gamma et al., 1994):** útil hoje sobretudo para reconhecer o vocabulário em sistemas legados e entender quais problemas de linguagens antigas já não exigem cerimônia.
- **InfoQ — Architecture & Design Trends** ([infoq.com](https://www.infoq.com/)): acompanhamento de 2025–2026 sobre arquitetura ancorada em contratos, funções de aptidão e simplificação na era da IA.
- **Martin Fowler — artigos de arquitetura e design** ([martinfowler.com](https://martinfowler.com/)): referência viva sobre padrões pragmáticos de integração, evolução e fronteiras.
- **Na série:** [Fronteiras de domínio pragmáticas sem teatro de DDD](/blog/fronteiras-de-dominio-sem-teatro/) e [Máquinas de estado explícitas](/blog/maquinas-de-estado-explicitas/).
