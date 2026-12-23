---
title: 'Rollback ou roll forward: como decidir sob pressão'
description: 'Nem sempre voltar à versão anterior é o caminho mais seguro. Quando o rollback resolve em segundos e quando corrigir para frente (roll forward) evita multiplicar o estrago.'
date: 2026-12-22
tags: ['Entrega Segura', 'Confiabilidade', 'Engenharia Staff']
series: entrega-segura-em-producao
---

Um deploy acabou de entrar em produção e a taxa de erro disparou de 0,1% para 8%. Na sala de crise, surgem duas vozes imediatas: *"volta o deploy agora!"* e *"é só uma linha errada, já vou subir a correção rápida"*. Nos próximos dez minutos, escolher errado custa caro: tentar um "ajuste rápido" com pressa frequentemente introduz um segundo bug por cima do primeiro — ou tentar voltar uma versão que já gravou dados em formato incompatível derruba tudo de vez.

**A tese deste artigo é simples: voltar atrás (*rollback*) deve ser o reflexo padrão — desde que seja realmente reversível. Quando a mudança é uma porta de mão única (dados ou contratos alterados), corrigir para frente (*roll forward*) é a única saída segura.**

O conceito de revisão por risco em portas de mão única conversa diretamente com [Revisão de PR na era da IA, parte 2](/blog/revisao-de-pr-na-era-da-ia-parte-2/).

## Matriz de decisão rápida

| Situação | Melhor caminho | Por quê |
| --- | --- | --- |
| Bug de código puro, sem mudança de dado nem contrato | **Rollback imediato** | Restaura um estado já conhecido e testado em segundos; depure com calma depois |
| Funcionalidade nova protegida por bandeira (*feature flag*) | **Desligar a bandeira** | Ainda mais rápido e cirúrgico que rollback — não desfaz outras mudanças saudáveis |
| Versão nova já gravou registros em formato que a antiga não lê | **Roll forward** (ou compatibilidade) | Voltar o código faria a versão antiga quebrar lendo os dados novos já gravados |
| Migração destrutiva (ex.: apagou coluna ou sobrescreveu valor) | **Roll forward + recuperação de dados** | Reverter binário não ressuscita dado apagado |
| Problema severo de segurança corrigido no último deploy | **Roll forward** | Reverter reabriria a vulnerabilidade imediatamente |

## Por que o "conserto rápido para frente" costuma dar errado

Engenheiros adoram corrigir para frente porque sentem controle: *"já achei o erro, em três minutos resolvo"*. O perigo é que o processo inteiro de empacotamento (*build*), testes, revisão e propagação raramente leva três minutos — e sob adrenalina a chance de acertar de primeira cai. Se o rollback está pronto e seguro, **estanque o sangramento primeiro e conserte depois em tempo de paz.**

## O segredo: tornar o rollback chato e testado

Um rollback que nunca foi ensaiado costuma falhar no pior momento — por causa de cache antigo, dependência removida, sessão incompatível ou pipeline de entrega lento demais. Duas práticas evitam surpresas:

- **Mudanças pequenas e frequentes:** quanto menor o pacote, menor a chance de conflito ao reverter e mais rápido atribuir o culpado.
- **Portas de mão única sempre separadas:** se uma entrega precisa mudar código *e* destruir/alterar dados irreversivelmente, separe em deploys distintos (como em [expand/contract](/blog/migracao-de-banco-expand-contract/)).

## Do tamanho do seu problema

- **Time pequeno:** garanta que o último artefato compilado continue disponível para reimplantação imediata em um clique e que nenhuma migração destrutiva viaje junto com código de funcionalidade.
- **Operação crítica em alto volume:** ensaie rollback periodicamente, mantenha reversão automática ligada às métricas do canário e separe um procedimento rápido para desligar bandeiras operacionais sem novo build.

## Como decidir (visão staff)

1. **A reversão desta mudança é testada e segura para os dados já gravados agora?** Se sim, volte atrás primeiro — sempre.
2. **Em quanto tempo recuperamos o serviço pelos dois caminhos (incluindo build e propagação)?** Conte o relógio inteiro, não apenas o tempo de digitar a correção.
3. **Se o erro envolveu dado corrompido**, lembre-se: nem *rollback* nem *roll forward* consertam o passado — será preciso um roteiro separado de reparo e reconciliação.

## Para aprofundar

- **Google SRE Book** ([sre.google/sre-book/](https://sre.google/sre-book/)): boas práticas de resposta rápida e mitigação segura antes da causa raiz.
- **Na série:** [Rolling, blue-green e canary](/blog/rolling-blue-green-e-canary/) e [Migração de banco sem parar: expand/contract](/blog/migracao-de-banco-expand-contract/).
- **Em séries vizinhas:** [Revisão de PR na era da IA, parte 2](/blog/revisao-de-pr-na-era-da-ia-parte-2/).
