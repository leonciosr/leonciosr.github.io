# Dossiê — Passo 5 (Onda 3): Economia da Inferência (Série 16) e Pensamento Científico sob Incidente (Série 20)

Criado em **2026-12-22** como base verificada para os dois artigos cirúrgicos do **Passo 5** do anexo [plano-editorial-onda-3-principal-2027.md](../../plano-editorial-onda-3-principal-2027.md):

1. `modelos-abertos-e-economia-da-inferencia` (Série 16 — `system-design-era-ia`, nível `Staff`)
2. `pensamento-cientifico-e-falhas-de-segunda-ordem` (Série 20 — `capacidade-e-gargalos-em-producao`, nível `Staff`)

---

## 1. Fontes e selos

| Fonte | Data | Selo | O que sustenta e limites |
| --- | --- | --- | --- |
| **Thoughtworks Technology Radar Vol. 35** (`thoughtworks.com/radar`) | Nov. 2026 | Resumo de busca | Temas *beyond frontier models* (modelos menores, locais e especializados) e economia de rodar IA em escala (tokens tratados como infraestrutura real). |
| **Debate de *FinOps* de inferência (API de fronteira × pesos abertos)** | 2025–2026 | Resumo de busca | Custo real de hospedar GPU própria (ociosidade fora do pico, tempo de inicialização, atualização e plantão) vs. preço marginal por token em APIs gerenciadas; soberania e residência de dados (LGPD e cláusulas contratuais). |
| **Bronson et al. — *Metastable Failures in Distributed Systems*** (HotOS) | 2021 (marco conceitual) | Conhecimento clássico | Definição precisa de **falha metastática**: gatilho transitório → amplificação por realimentação (retentativas, reconstrução de cache, filas) → sistema preso em colapso mesmo depois que o gatilho original sumiu. |
| **Prática de depuração científica (busca binária de hipóteses)** | 2020–2026 | Conhecimento clássico | Formulação de hipóteses falsificáveis e medições baratas que cortam grande parte do espaço de busca antes de tentar mitigações destrutivas. |

---

## 2. Fronteiras com artigos existentes

- **Série 16 (`system-design-era-ia`):** `orcamento-de-tokens` trata do custo por conversa e latência até o primeiro token; `gateway-e-roteamento-de-modelos` trata da peça de roteamento; `o-modelo-e-uma-dependencia-versionada` trata da aposentadoria e migração. O novo artigo aprofunda a **decisão econômica e regulatória entre API de fronteira e modelos menores/abertos (hospedados ou dedicados)**.
- **Série 20 (`capacidade-e-gargalos-em-producao`):** `diagnostico-sob-fogo` traz o roteiro dos primeiros 15 minutos (quatro perguntas na ordem); `autoscaling-na-vida-real` e `concorrencia-sem-teto-e-backpressure` tratam de cada mecanismo. O novo artigo fecha a série com a lente Principal: **método científico de hipóteses falsificáveis e loops de realimentação de segunda ordem (falhas metastáticas)**.
