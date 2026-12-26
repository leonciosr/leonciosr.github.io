# 01. Do código ao problema

Série 8, artigo 1. Nível: **S** (com camadas S+ e Staff).

## Pergunta

Por que engenheiros maduros começam pelo problema, e não pela solução?

## Tese (visão staff)

**Código é custo; o valor está no problema resolvido.** Com a IA barateando a geração de código, o diferencial passa a ser enquadrar o problema, especificar o que é "correto" e verificar se foi resolvido.

## O que as fontes dizem (lidas por inteiro)

**Intercom, "Start with the problem" (Stephen Forbes, 2022).**
- A qualidade da solução depende da compreensão do problema. Equipes pulam para uma solução que passam a amar e descobrem tarde que ninguém se importa.
- Por que o problema é negligenciado: sistemas grandes tornam o diagnóstico ambíguo; as pessoas descrevem a solução que querem, e o problema real fica camadas abaixo; soluções são mais atraentes que pesquisa; stakeholders valorizam progresso visível.
- Prática: cerca de um terço do esforço vai para entender e refinar o problema antes de qualquer design. Pode levar de uma hora a 10 semanas, conforme a escala.
- O enunciado define quem tem o problema, a lacuna entre o esperado e o vivido, a severidade (quantos, quão forte) e as métricas de sucesso **antes** de começar. Enunciado vago não serve.
- Ir e voltar entre problema e solução é aceito; o erro é se apegar a qualquer um dos dois. A compreensão é revista durante e depois do lançamento.

**Gergely Orosz, "The Product-Minded Software Engineer" (2019, atualizado em 2022).**
- Nove traços. Os mais ligados a este artigo: perguntar "por quê" e buscar a resposta antes de perguntar; oferecer trade-offs de produto e engenharia cedo, inclusive outra funcionalidade de impacto parecido e esforço muito menor; tratar edge cases com pragmatismo, às vezes com soluções sem código (suporte, retry do usuário); considerar o trabalho concluído só quando o efeito aparece nas métricas, semanas depois do lançamento.
- Conselhos: entender como a empresa ganha dinheiro, aproximar-se do PM, participar de pesquisa com usuários e de suporte.

**Maxime Najim, "How AI is changing my work as a staff+ engineer" (LeadDev, mar. 2026).** Distinguished engineer na Target.
- A execução deixou de ser escassa; a **verificação** virou o gargalo humano. A especificação vira o produto: o que não pode mudar, o que precisa continuar verdadeiro quando algo falha, o que é proibido por compliance e o que significa "pronto" em produção (monitoramento, alertas, rollback, SLOs).
- O staff passa da influência pela proposta para a influência pela demonstração: levar um protótipo funcionando ao time dono, que continua revisando e sendo dono do código.

## O que muda por nível

- **S:** antes de codar, responder: qual problema, para quem e como saberei que resolveu.
- **S+:**
  - Separar sintoma de causa.
  - Medir severidade e definir a métrica de sucesso antes da solução.
  - Propor alternativas mais baratas, inclusive sem código.
  - Acompanhar o efeito depois do lançamento.
- **Staff:**
  - Enquadrar problemas que atravessam times e fazer o time concordar com o enunciado antes da solução.
  - Escolher o que **não** resolver agora.
  - Proteger o tempo de entender o problema contra a pressão por progresso visível.
  - Na era da IA, escrever a especificação como sistema de restrições e garantir que dá para verificar o resultado.

## Ferramenta prática: o enunciado do problema

Uma página, antes de qualquer desenho de solução. Combina a Intercom com a "definição de pronto" de Najim:

1. **Quem** tem o problema.
2. **Lacuna:** o que esperam e o que vivem hoje.
3. **Evidência e severidade:** quantos são afetados e quão forte.
4. **Impacto** se nada for feito.
5. **Sucesso:** que mudança de comportamento ou métrica prova que resolveu.
6. **Restrições:** o que não pode mudar; compliance.
7. **Não-objetivos:** o que fica de fora.

## Trade-offs

- **Entender demais atrasa.** A Intercom afirma que o investimento inicial acelera a entrega, mas não mostra dados. Ponto de parada sugerido (**análise própria**): enunciado específico, severidade estimada e métrica de sucesso definida.
- **Fronteira com produto.** Entender o problema não é tomar a decisão de produto; é chegar à conversa com perguntas melhores.
- **Contexto de Orosz:** produtos voltados ao usuário com PM. Em plataforma e infraestrutura, o "usuário" é outro time, e o enunciado vale do mesmo jeito (**análise própria**).
- **Custo de oportunidade:** todo problema escolhido tira tempo de outro.

## Como falha

- Solução procurando problema.
- "O cliente pediu X" construído ao pé da letra, sem chegar ao problema real.
- Métrica que mede atividade (entregamos), não resultado (resolveu).
- Enunciado tão vago que não orienta solução nenhuma.
- Declarar pronto no deploy, sem olhar o efeito depois.
- Com IA: gerar muita solução rápido sobre um problema mal definido e sem como verificar.

## Análise crítica das fontes

- As três são de praticantes, não pesquisa. Nenhuma traz dado de resultado: a Intercom descreve a si mesma; Orosz generaliza de experiência; Najim relata um caso pessoal (2 a 3 dias contra cerca de um mês), sem comparação controlada.
- Orosz é de 2019; o núcleo segue válido, mas não considera IA. Najim complementa esse ponto.
- Najim admite que "enviar código sem ler" só é razoável com testes, guardrails e observabilidade sólidos, e que a média das empresas ainda não chegou lá. O artigo deve repetir essa ressalva.
- **Reilly (*The Staff Engineer's Path*) não pôde ser lido:** as páginas da O'Reilly bloqueiam leitura automática. Se você tiver o livro, o capítulo sobre a visão do todo (big picture) enriqueceria a camada staff.

## Referências

| Fonte | Selo |
|---|---|
| [Intercom, Start with the problem](https://www.intercom.com/blog/intercom-product-principles-start-with-the-problem/) | **Lido** |
| [Pragmatic Engineer, The Product-Minded Software Engineer](https://blog.pragmaticengineer.com/the-product-minded-engineer/) | **Lido** |
| [LeadDev, How AI is changing my work as a staff+ engineer](https://leaddev.com/ai/how-ai-is-changing-my-work-as-a-staff-engineer) | **Lido** |
| Tanya Reilly, *The Staff Engineer's Path*, parte "Big Picture" | Não lido (bloqueado) |
| *Bulletproof Problem Solving* (Conn e McLean), citado pela Intercom | Não lido |

## Ilustração

Diagrama de dois espaços, **problema** e **solução**. Uma seta mostra o atalho comum (direto para a solução); outra, o caminho maduro: abrir o problema, convergir no enunciado e só então abrir alternativas, com ida e volta permitida entre os dois.

## Perguntas para a sua vivência

1. Uma vez em que o time construiu a coisa certa do jeito errado, ou a coisa errada do jeito certo.
2. Uma pergunta que você fez e mudou o rumo de um projeto.
3. Um problema que vocês decidiram **não** resolver, e o que isso evitou.
4. Como você, como gerente e staff, pede a um engenheiro que traga o problema antes da solução.

## Esqueleto do artigo

1. Caso real: o projeto que resolveu o problema errado.
2. Por que isso acontece: as quatro razões (sistemas grandes, pedidos que já vêm como solução, solução é mais atraente, pressão por progresso visível).
3. As três perguntas do sênior.
4. O enunciado do problema, com o modelo de sete itens.
5. Como falha, incluindo o risco novo com IA.
6. **Como decidir:** o que o staff faz diferente, e a especificação como produto.
7. Para aprofundar.

## Aprofundamento (2026-12-26 — Onda H)

Convertido para `.mdx` preservando `date: 2026-12-02`, `cover: ../../assets/blog/do-codigo-ao-problema.jpeg` e a voz autoral original, adicionando:
- `<StepDiagram>` contrastando o atalho prematuro para código com o ciclo *Espaço do Problema × Espaço da Solução* (`Sintoma bruto → Diagnóstico e severidade → Enunciado com não-objetivos → Solução mínima e medição pós-deploy`).
- Aplicação explícita a times de **Plataforma, SRE e Infraestrutura** (cliente interno; medir atrito em minutos perdidos, incidentes e *lead time* antes de construir portal ou abstração).
- Prática **Trabalhar de Trás para Frente (*Working Backwards*)**: escrever resultado esperado e critérios objetivos de verificação/SLO antes do repositório.
- `<Callout>` sobre ponto de parada contra paralisia por análise (porta reversível vs. irreversível) e `<DetailModal>` com exemplo preenchido de enunciado de 1 página transformando *"precisamos de um microsserviço de cache"* num enunciado real.
