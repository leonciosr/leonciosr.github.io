# Dossiê — Passo 3 (Série 8): O Salto de Staff para Principal em 2027

Criado em **2026-12-22** como base verificada para os três artigos do **Passo 3** do anexo [plano-editorial-onda-3-principal-2027.md](../../plano-editorial-onda-3-principal-2027.md), inseridos em `engenharia-staff-hoje`:

1. `estrategia-tecnica-e-fichas-de-inovacao` (`Staff`)
2. `construir-comprar-ou-alugar-na-era-da-ia` (`Staff`)
3. `arquitetura-socio-tecnica-e-carga-cognitiva` (`Staff`)

> **Honestidade de leitura:** fontes consultadas via síntese de pesquisa estão marcadas como **Resumo de busca**. Conceitos clássicos (Dan McKinley, Ruth Malan, Lei de Conway) são creditados explicitamente como **Conhecimento clássico**.

---

## 1. Fontes e selos

| Fonte | Data | Selo | O que sustenta e limites |
| --- | --- | --- | --- |
| **Dan McKinley — *Choose Boring Technology*** | 2015 (marco clássico) | Conhecimento clássico | Metáfora das **fichas de inovação** (*innovation tokens*): cada organização consegue absorver poucas tecnologias desconhecidas ao mesmo tempo; o restante deve usar opções conhecidas e previsíveis. |
| **Richard Rumelt (*Good Strategy Bad Strategy*) / Will Larson (*Engineering Strategy*)** | 2011 / 2021–2024 | Conhecimento clássico | Núcleo de uma estratégia real: **diagnóstico honesto**, **política orientadora** (o que se recusa a fazer) e **ações coerentes**. Sem renúncia explícita, vira apenas lista de desejos. |
| **Thoughtworks Technology Radar Vol. 35** (`thoughtworks.com/radar`) | Nov. 2026 | Resumo de busca | Alerta sobre **TI paralela acelerada por IA** (*AI-accelerated shadow IT*): facilidade de criar microaplicações sem governança de dados, controle de acesso ou auditoria. |
| **Debate *Build vs. Buy vs. Rent* na era da IA** | 2025–2026 | Resumo de busca | Queda do custo inicial de prototipagem frente ao custo contínuo de manutenção, segurança e operação (que domina o custo total de propriedade ao longo de 3 anos). Modelo das **três zonas**: comprar infraestrutura comoditizada, configurar camada intermediária com guardrails e construir apenas o núcleo diferenciador. |
| ***Team Topologies* (Skelton & Pais) e Ruth Malan** | 2019–2026 | Conhecimento clássico / Resumo de busca | **Manobra de Conway inversa**, três tipos de **carga cognitiva** (intrínseca, de domínio e estranha) e quatro formatos de time (alinhado ao fluxo, habilitador, subsistema complexo e plataforma). Princípio de Ruth Malan: se arquitetura do sistema e organização divergem, a organização vence. |

---

## 2. Fronteiras com artigos existentes da Série 8

- `decidir-sob-incerteza` e `escrever-para-decidir` → formato de RFC/ADR e decisão pontual.
  - Novo `estrategia-tecnica-e-fichas-de-inovacao` → **decisão de portfólio ao longo de 2–3 anos** (quais 1 ou 2 apostas recebem risco técnico e o que fica conservador).
- `impacto-e-negocio` → linguagem financeira (custo, risco, retorno, *payback*).
  - Novo `construir-comprar-ou-alugar-na-era-da-ia` → **critério estrutural de *Build vs. Buy vs. Rent*** quando construir ficou barato e a TI paralela cresceu com IA.
- `lideranca-tecnica-entre-times` → influência e fóruns entre equipes.
  - Novo `arquitetura-socio-tecnica-e-carga-cognitiva` → **como desenhar fronteiras de software e de times juntas** (Conway inversa e orçamento de carga cognitiva).

## Curadoria verificada (2026-12-26 — Onda H, aprofundamento L6+)

- **Dan McKinley — *Choose Boring Technology*** ([mcfunley.com/choose-boring-technology](https://mcfunley.com/choose-boring-technology)) — **Lido**: orçamento finito (~3 fichas de inovação), *known unknowns* de ferramentas maduras vs. *unknown unknowns* de novidades, otimização global vs. local e custo dobrado de manter tecnologia velha e nova vivas em paralelo.
- **Will Larson — *Writing engineering strategy*** ([staffeng.com/guides/engineering-strategy/](https://staffeng.com/guides/engineering-strategy/)) — **Lido**: construir estratégia de baixo para cima a partir de cinco documentos de design/decisão reais e sintetizar políticas que realmente impõem escolhas e renúncias.
- **Team Topologies — *Key Concepts*** ([teamtopologies.com/key-concepts](https://teamtopologies.com/key-concepts)) — **Lido**: quatro tipos fundamentais de time (*stream-aligned*, *enabling*, *complicated-subsystem*, *platform*), três modos explícitos de interação (*collaboration*, *X-as-a-Service*, *facilitating*) e carga cognitiva como restrição primária de arquitetura.
- **Martin Fowler — *ConwaysLaw*** ([martinfowler.com/bliki/ConwaysLaw.html](https://martinfowler.com/bliki/ConwaysLaw.html)) — **Lido**: relação entre estrutura de comunicação organizacional, arquitetura e manobra de Conway inversa.
