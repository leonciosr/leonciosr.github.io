# 01. Do código ao problema

Série 8, artigo 1. Nível: **S** (com camadas S+ e Staff).

## Pergunta

Por que engenheiros maduros começam pelo problema, e não pela solução?

## Tese (visão staff)

**Código é custo; o valor está no problema resolvido.** Quando gerar código fica barato, o diferencial passa a ser enquadrar bem o problema e verificar se ele foi de fato resolvido (**análise própria**, coerente com o relato da LeadDev sobre a verificação virar o gargalo).

## O que muda por nível

- **S:** antes de codar, responder três perguntas. Qual problema? Para quem? Como vou saber que resolveu?
- **S+:**
  - Separar sintoma de causa.
  - Definir critério de sucesso mensurável antes da solução.
  - Considerar alternativas sem código: mudar um processo, uma configuração, ou não fazer.
- **Staff:**
  - Enquadrar problemas que atravessam times.
  - Escrever o problema antes da solução e fazer o time concordar com ele.
  - Escolher explicitamente quais problemas o time **não** vai resolver agora.
  - Conectar o problema à estratégia do negócio.

## Ferramenta prática: o enunciado do problema

Uma página, antes de qualquer desenho de solução (**análise própria**):

1. Quem sofre o problema.
2. Qual é a dor, com evidência (dado, relato, incidente).
3. Impacto se nada for feito.
4. Critério de sucesso.
5. Restrições.
6. Não-objetivos: o que fica de fora.

## Trade-offs

- **Investigar demais atrasa a entrega.** O ponto de parada é quando o critério de sucesso está claro e as alternativas foram consideradas.
- **Fronteira com produto.** Entender o problema não é tomar o papel de quem decide produto. É chegar à conversa com perguntas melhores.
- **Custo de oportunidade.** Todo problema escolhido tira tempo de outro.

## Como falha

- Solução procurando problema: a tecnologia escolhida antes do porquê.
- "O cliente pediu X" tratado ao pé da letra.
- Critério de sucesso que mede atividade (entregamos), não resultado (resolveu).
- Requisito tratado como verdade, sem pergunta.
- Overengineering para um problema que não existe.

## Análise crítica das fontes

- As fontes sobre "foco no problema" são ensaios e blogs de empresa (Intercom, Pragmatic Engineer, PostHog), não pesquisa. Úteis como ilustração, fracas como evidência.
- O alerta da Intercom é bom: não se apaixonar nem pela primeira solução nem pelo primeiro enunciado do problema.
- Técnicas conhecidas como "5 porquês", Working Backwards (Amazon) e Jobs to be Done ajudam, mas não foram verificadas aqui. Se entrarem no artigo, ler a fonte primária antes e apontar os limites (os 5 porquês simplificam causas múltiplas).

## Referências

| Fonte | Selo |
|---|---|
| [Pragmatic Engineer, The Product-Minded Software Engineer](https://blog.pragmaticengineer.com/the-product-minded-engineer/) | Não lido |
| [Intercom, Start with the problem](https://www.intercom.com/blog/intercom-product-principles-start-with-the-problem/) | Não lido |
| [LeadDev, How AI is changing my work as a staff engineer](https://leaddev.com/ai/how-ai-is-changing-my-work-as-a-staff-engineer) | Não lido |
| Tanya Reilly, *The Staff Engineer's Path*, parte "Big Picture" | Não lido |

Próximo passo da curadoria: ler as três primeiras fontes inteiras e o capítulo de Reilly.

## Ilustração

Diagrama de dois espaços: **problema** e **solução**. Uma seta mostra o atalho comum (pular direto para a solução) e outra o caminho maduro (abrir o problema, convergir no enunciado, só então abrir alternativas de solução).

## Perguntas para a sua vivência

O artigo ganha força com um caso seu, anonimizado. Pense em:

1. Uma vez em que o time construiu a coisa certa do jeito errado, ou a coisa errada do jeito certo.
2. Uma pergunta que você fez e mudou o rumo de um projeto.
3. Um problema que vocês decidiram **não** resolver, e o que isso evitou.
4. Como você, como gerente e staff, pede a um engenheiro que traga o problema antes da solução.

## Esqueleto do artigo

1. Caso real: o projeto que resolveu o problema errado.
2. Por que isso acontece (o código como resposta-padrão).
3. As três perguntas do sênior.
4. O enunciado do problema, com modelo.
5. Como falha.
6. **Como decidir:** o que o staff faz diferente.
7. Para aprofundar.
