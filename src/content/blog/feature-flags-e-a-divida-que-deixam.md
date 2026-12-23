---
title: 'Feature flags e a dívida que elas deixam'
description: 'Separar deploy de liberação destrava entregas seguras e reversão em segundos — mas sem dono e data de validade, bandeiras de funcionalidade viram um labirinto de ramificações mortas.'
date: 2026-12-22
tags: ['Entrega Segura', 'Arquitetura', 'Engenharia Staff']
series: entrega-segura-em-producao
---

Na sexta-feira à tarde, o time precisa corrigir um bug de cálculo de desconto. O engenheiro abre o arquivo principal e encontra quatro condicionais aninhadas consultando bandeiras de funcionalidade (*feature flags*) criadas em 2024: `novo_desconto_v2`, `checkout_rapido_beta`, `campanha_natal_flag` e `fallback_imposto_legado`. Ninguém lembra quais estão ligadas em 100% dos clientes, quais ainda protegem um experimento abandonado e qual combinação quebrou o cálculo agora.

**A tese deste artigo é simples: feature flags são uma das ferramentas mais baratas para tornar erros fáceis de desfazer — mas toda bandeira é um empréstimo técnico com data de vencimento.**

Como conectar bandeiras à telemetria para identificar a causadora de uma regressão em minutos está detalhado em [Atribuir em minutos: deploy, feature flag e telemetria](/blog/atribuir-em-minutos-deploy-feature-flag-e-telemetria/).

## Nem toda bandeira tem o mesmo tempo de vida

| Tipo de bandeira | Para que serve | Tempo de vida esperado | Risco se esquecida |
| --- | --- | --- | --- |
| **Liberação (*release flag*)** | Subir código pronto ainda desligado e liberar gradualmente (1% → 10% → 100%) | Dias a poucas semanas | Acumula código morto e testa dois caminhos diferentes para sempre |
| **Interruptor operacional (*kill switch*)** | Desligar uma integração pesada ou funcionalidade secundária durante um incidente | Permanente (enquanto o risco existir) | Precisa ser **testado**; interruptor enferrujado falha no dia da queda |
| **Experimento (A/B)** | Comparar duas variações de produto com métricas reais | Semanas | Viés de manutenção se ninguém encerrar e remover a perdedora |
| **Permissão / plano (*entitlement*)** | Liberar recursos conforme o contrato comercial do cliente | Longo prazo (regra de negócio) | Não deveria morar misturada em ferramenta de deploy; é regra de domínio |

Misturar essas quatro categorias na mesma ferramenta sem rótulo e sem dono é o caminho mais curto para o caos.

## O custo oculto da combinação exponencial

Dez bandeiras ativas ao mesmo tempo no mesmo fluxo criam, em teoria, mais de mil combinações possíveis de comportamento — nenhuma suíte de testes cobre todas. Por isso, **a melhor prática não é proibir bandeiras, é cobrar limpeza**:

- **Dono e data de expiração obrigatórios** na criação de qualquer bandeira de liberação ou experimento.
- **Teto de bandeiras ativas por área:** ao passar do limite, o próximo deploy precisa remover uma bandeira antiga antes de adicionar outra.
- **Teste no caminho padrão desligado e ligado** para as bandeiras críticas de operação (*kill switches*).

## Do tamanho do seu problema

- **Time enxuto:** comece com configuração simples versionada ou tabela leve no próprio banco para *kill switches* e liberações graduais, com um aviso simples no calendário/fila de tarefas (*backlog*) para remover cada bandeira assim que atingir 100%.
- **Múltiplos times entregando todo dia:** ferramenta dedicada com avaliação rápida em memória (sem chamada de rede por requisição), registro de mudança integrado à observabilidade e regra automática alertando bandeiras vencidas.

## Como decidir (visão staff)

1. **Se a bandeira falhar e o serviço de flags cair agora**, o sistema assume o comportamento seguro? (Falha fechada para permissão; comportamento estável para liberação.)
2. **Quem é o responsável por apagar essa bandeira em trinta dias?** Sem nome, ela vira permanente.
3. **Estamos usando bandeira onde deveria haver uma regra real de plano ou de domínio?** Separe entrega de negócio.

## Para aprofundar

- **Martin Fowler — *Feature Toggles*** ([martinfowler.com](https://martinfowler.com/)): taxonomia clássica de vida útil e gestão de dívida.
- **Na série:** [Rolling, blue-green e canary](/blog/rolling-blue-green-e-canary/) e [Rollback ou roll forward](/blog/rollback-ou-roll-forward/).
- **Em séries vizinhas:** [Atribuir em minutos: deploy, feature flag e telemetria](/blog/atribuir-em-minutos-deploy-feature-flag-e-telemetria/).
