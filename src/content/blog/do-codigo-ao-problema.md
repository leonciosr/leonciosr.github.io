---
title: 'Do código ao problema'
description: 'Por que engenheiros maduros começam pelo problema, e não pela solução, e o que muda quando gerar código fica barato.'
date: 2026-12-02
tags: ['Carreira', 'Staff Engineering', 'Produto']
cover: ../../assets/blog/do-codigo-ao-problema.jpeg
series: engenharia-staff-hoje
draft: true
---

Um padrão que vejo se repetir em times de engenharia: uma demanda chega, alguém já tem uma solução em mente, e em pouco tempo o time está discutindo filas, cache, um novo serviço, uma biblioteca da moda. Semanas depois, o sistema está mais complexo e o problema, muitas vezes, continua lá. Ou foi resolvido, mas criou outro.

Não é falta de competência. É o reflexo natural de quem sabe construir: diante de um problema, a resposta que vem primeiro é código. Este artigo é sobre inverter essa ordem.

## Código é custo

Cada linha escrita precisa ser lida, testada, mantida, monitorada e, um dia, removida. O valor não está no código; está no problema que ele resolve. Quando a solução é mais complexa do que o problema exige, o time paga juros por anos.

Na maior parte das vezes em que vi um time adicionar complexidade demais, não faltou habilidade técnica. Faltou clareza sobre o problema e sobre o cenário. Com o problema bem definido e os trade-offs colocados na mesa, a solução simples costuma aparecer, e costuma bastar.

## Por que pulamos o problema

A Intercom descreve bem as razões em seu princípio [Start with the problem](https://www.intercom.com/blog/intercom-product-principles-start-with-the-problem/):

- **Sistemas grandes tornam o diagnóstico ambíguo.** Uso baixo de uma funcionalidade pode ser problema de experiência, de entendimento do usuário ou de algo que falta.
- **As pessoas pedem a solução que imaginaram.** O problema real fica algumas camadas abaixo do pedido.
- **Soluções são mais atraentes que entendimento.** Um protótipo empolga mais que um parágrafo bem escrito.
- **A pressão é por progresso visível.** Quem está longe do problema se contenta com qualquer entrega.

Para equilibrar isso, a Intercom dedica cerca de um terço do esforço a entender e refinar o problema antes de qualquer design. Não é uma regra universal, mas é um bom contraponto ao hábito de começar pelo editor de código.

## A pergunta que muda o rumo

Se eu tivesse que escolher uma única pergunta, seria: **por que estamos fazendo isso?**

Muitas demandas nascem de necessidades pontuais, legítimas para quem pediu, que, olhadas de forma ampla, não trazem o impacto esperado. Perguntar o porquê não é resistência ao trabalho; é a forma mais barata de garantir que o esforço vai valer a pena.

Na prática, desdobro essa pergunta em três, antes de qualquer linha de código:

1. **Qual problema estamos resolvendo, e para quem?**
2. **Qual impacto esse problema causa hoje?**
3. **Como vamos saber que ele foi resolvido?**

Se o time não consegue responder à terceira, ainda não entendeu a primeira.

## O enunciado do problema

Uma página, escrita antes do desenho da solução, resolve boa parte disso. O modelo que uso combina a prática da Intercom com o que hoje se espera de uma boa especificação:

1. **Quem** tem o problema.
2. **Lacuna:** o que essas pessoas esperam e o que vivem hoje.
3. **Evidência e severidade:** quantos são afetados e com que intensidade.
4. **Impacto** se nada for feito.
5. **Sucesso:** que mudança de comportamento ou métrica prova que resolvemos.
6. **Restrições:** o que não pode mudar; exigências de segurança e compliance.
7. **Não-objetivos:** o que, deliberadamente, fica de fora.

Um enunciado vago ("melhorar a performance", "modernizar o sistema") não orienta solução nenhuma. O teste é simples: duas pessoas do time leem e chegam à mesma ideia do que é sucesso.

Também não precisa ser definitivo. É normal ir e voltar entre problema e solução à medida que se aprende; o erro é se apegar a qualquer um dos dois.

## O engenheiro que olha para o produto

Em muitos times, o problema chega pelo time de produto. Isso não tira do engenheiro a responsabilidade de entendê-lo. Gergely Orosz descreve o [engenheiro com mentalidade de produto](https://blog.pragmaticengineer.com/the-product-minded-engineer/) com alguns traços que valem para qualquer nível:

- Quer entender o porquê das decisões e busca a resposta antes de perguntar.
- Propõe trade-offs de produto e de engenharia cedo, inclusive uma alternativa de impacto parecido e esforço muito menor.
- Resolve alguns casos sem código: um ajuste de processo, uma mensagem melhor, o time de suporte.
- Só considera o trabalho pronto quando vê o efeito nas métricas, semanas depois do lançamento.

É isso que procuro estimular nos times. Quando um engenheiro pergunta "qual é o problema e qual impacto ele tem causado?", a conversa com produto melhora, e a solução costuma ficar menor.

## Como falha

- **Solução procurando problema:** a tecnologia escolhida antes do porquê.
- **O pedido ao pé da letra:** "o cliente pediu X" construído sem chegar ao problema real.
- **Métrica de atividade:** medir o que foi entregue, não o que foi resolvido.
- **Pronto no deploy:** declarar sucesso sem olhar o efeito depois.
- **Resolver um problema criando outro:** a solução atende ao pedido, mas não ao cerne, e gera efeitos colaterais.

## O que muda com a IA

Gerar código ficou barato. Isso torna o tema mais urgente, não menos. Maxime Najim, distinguished engineer na Target, descreve em [um artigo na LeadDev](https://leaddev.com/ai/how-ai-is-changing-my-work-as-a-staff-engineer) que a execução deixou de ser o recurso escasso: o gargalo virou a **verificação**, e a especificação virou o produto. Para ele, uma boa especificação diz o que não pode mudar, o que precisa continuar verdadeiro quando algo falha e o que significa "pronto" em produção.

O próprio Najim faz a ressalva: isso só funciona com testes, guardrails e observabilidade sólidos, e a maioria das empresas ainda não chegou lá. O risco novo é gerar muita solução, muito rápido, sobre um problema mal definido e sem como verificar o resultado.

## Como decidir: o que o staff faz diferente

O sênior responde às três perguntas para a sua demanda. O staff faz isso em uma escala maior:

- **Enquadra problemas que atravessam times** e consegue que todos concordem com o enunciado antes de discutir a solução.
- **Escolhe o que não resolver agora.** Dizer não, com argumento, é parte do trabalho.
- **Protege o tempo de entender o problema** contra a pressão por progresso visível.
- **Conecta o problema à estratégia** do produto e do negócio.
- **Escreve a especificação como um conjunto de restrições** e garante que o resultado pode ser verificado.

Perguntas para levar ao seu time na próxima demanda:

1. Por que estamos fazendo isso, e para quem?
2. O que acontece se não fizermos nada?
3. Qual é a solução mais simples que resolveria o problema?
4. Como saberemos, daqui a um mês, que deu certo?

## Para aprofundar

- [Intercom: Start with the problem](https://www.intercom.com/blog/intercom-product-principles-start-with-the-problem/)
- [Gergely Orosz: The Product-Minded Software Engineer](https://blog.pragmaticengineer.com/the-product-minded-engineer/)
- [Maxime Najim: How AI is changing my work as a staff+ engineer](https://leaddev.com/ai/how-ai-is-changing-my-work-as-a-staff-engineer)
- Tanya Reilly, *The Staff Engineer's Path* (O'Reilly, 2022)
