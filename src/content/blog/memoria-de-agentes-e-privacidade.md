---
title: 'Memória de agentes: sessão, episódica, compartilhada e privacidade'
description: 'Guardar tudo na memória do agente não o deixa mais inteligente — deixa-o confuso, caro e perigoso. As quatro camadas de memória e os três modos reais de falha: envenenamento, obsolescência e vazamento entre clientes.'
date: 2026-12-22
tags: ['Agentes de IA', 'Segurança', 'Arquitetura']
series: padroes-de-agentes-de-ia
---

Um assistente interno de atendimento ganha "memória de longo prazo" para parecer mais esperto: tudo que acontece numa conversa é resumido e salvo automaticamente para influenciar respostas futuras. Duas semanas depois, dois incidentes aparecem. No primeiro, durante uma conversa confusa, o agente deduziu errado que um cliente tinha direito a isenção de multa — gravou isso na memória e passou a oferecer a mesma isenção falsa em toda conversa seguinte. No segundo, um funcionário perguntou sobre condições comerciais e recebeu um trecho memorizado de **outra empresa cliente** porque a chave de busca não isolava o identificador do cliente.

**"Memória" virou uma palavra-guarda-chuva perigosa.** Ela mistura quatro mecanismos completamente diferentes, com tempos de vida, custos e riscos distintos.

**A tese deste artigo é simples: memória de agente é um banco de dados com risco de escrita probabilística — portanto, precisa de política explícita de quem escreve, quanto tempo vive, como apaga e quem pode ler.**

Este artigo conversa diretamente com [Contexto é um pipeline de dados](/blog/contexto-e-um-pipeline-de-dados/) (busca e permissão em RAG — geração aumentada por recuperação) e [LGPD na arquitetura real, parte 2](/blog/lgpd-na-arquitetura-real-parte-2/) (dados pessoais no prompt e no histórico).

## As quatro camadas de memória (não misture)

| Camada | O que guarda | Tempo de vida | Quem deve escrever |
| --- | --- | --- | --- |
| **1. Janela da sessão** | Mensagens, chamadas de ferramenta e retornos da tarefa atual | Minutos (só aquela execução) | O próprio ciclo do agente |
| **2. Resumo / compactação** | Síntese curta dos turnos antigos quando a janela enche | Uma sessão longa | Processo controlado — **sempre com perda** de detalhes sutis |
| **3. Memória episódica (preferências/fatos do usuário)** | Preferências declaradas, histórico relevante daquela pessoa ou conta | Semanas ou meses | Apenas com filtro rígido ou confirmação — nunca gravar dedução sem base |
| **4. Base compartilhada / conhecimento** | Políticas oficiais, documentação, contratos, catálogo (fonte da verdade) | Controlado pelo dono do conteúdo | Pipelines curados e versionados — **nunca o agente livremente** |

O erro mais comum é permitir que a saída não verificada do próprio agente (camada 1) seja despejada automaticamente na memória compartilhada (camada 4) ou na memória durável (camada 3) sem nenhuma curadoria.

## Os três modos de falha em produção

1. **Envenenamento de memória:** uma alucinação, uma interpretação ruim ou uma tentativa de injeção de instrução presente num documento externo entra na memória persistente hoje e vira "fato confiável" para dezenas de execuções futuras.
2. **Obsolescência silenciosa:** o agente lembra de uma regra de preço ou limite antigo de três meses atrás e aplica com total segurança hoje porque ninguém definiu prazo de validade (*TTL* — tempo de vida) nem estratégia de atualização quando a fonte oficial mudou.
3. **Vazamento entre usuários ou empresas (*multi-tenant*):** em sistemas que atendem vários clientes na mesma plataforma, uma única consulta de memória sem filtro obrigatório de proprietário (`tenant_id` e `user_id`) basta para cruzar informações sigilosas entre concorrentes.

## Como blindar a escrita e a leitura

- **Separe memória proposta de memória aprovada:** o que o agente "acha que aprendeu" entra apenas como sugestão com origem e data — não como verdade soberana.
- **Permissão antes da busca, nunca depois:** o filtro de cliente e usuário é aplicado **na consulta ao armazenamento**, nunca no prompt pedindo para o modelo "ignorar o que não pertence a este usuário".
- **Validade e exclusão reais:** toda entrada memorizada carrega data de criação, fonte de origem e data de expiração; quando um cliente pede exclusão pela Lei Geral de Proteção de Dados (LGPD), apagar só o banco principal e esquecer a memória vetorial deixa o vazamento aberto.
- **Injeção mínima e transparente:** não carregue vinte lembranças soltas em toda pergunta; puxe apenas o que é diretamente relevante e deixe visível em auditoria *qual* lembrança influenciou a resposta.

## Do tamanho do seu problema

- **Primeiro agente em produção:** comece **sem** memória de longo prazo automática. Resolva com a janela da sessão + busca em base oficial curada + preferências explícitas salvas numa tabela relacional comum (que o usuário pode ver, editar e apagar).
- **Assistente recorrente de alto uso:** adicione memória episódica apenas com escopo estrito por usuário/cliente, prazo de validade, registro da fonte que gerou cada nota e limite claro de quantos itens entram na janela.

## Como decidir (visão staff)

Antes de ligar "memória automática" num agente, responda quatro perguntas:

1. **Quem ganha o direito de gravar ali — o usuário, um sistema curado ou o próprio modelo?** Se for o modelo sozinho, como você detecta e desfaz um envenenamento?
2. **Se um dado mudar na fonte oficial hoje**, a memória velha some sozinha ou continua contradizendo a verdade por meses?
3. **O usuário consegue ver e apagar o que o agente lembra sobre ele?** Além de obrigação legal em muitos cenários, é a válvula de escape quando uma memória errada atrapalha a experiência.
4. **O isolamento entre clientes é garantido na camada de dados** ou por uma instrução no prompt? Só a primeira protege de verdade.

## Para aprofundar

- **Anthropic Engineering — gestão de contexto e memória em agentes** ([anthropic.com/engineering](https://www.anthropic.com/engineering)).
- **Na série:** [Anatomia de um repositório de agentes em produção](/blog/anatomia-de-repositorio-de-agentes/) e [Execução durável e idempotência de efeitos colaterais](/blog/execucao-duravel-e-idempotencia-em-agentes/).
- **Em séries vizinhas:** [Contexto é um pipeline de dados](/blog/contexto-e-um-pipeline-de-dados/) e [LGPD na arquitetura real, parte 2](/blog/lgpd-na-arquitetura-real-parte-2/).
