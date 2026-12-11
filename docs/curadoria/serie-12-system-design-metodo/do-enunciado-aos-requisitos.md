# Do enunciado aos requisitos: fontes complementares

Complementa `00-referencias.md` (seções 3 e 4) com as fontes usadas no artigo `do-enunciado-aos-requisitos` que não estavam no mapa da série. Pesquisa em dezembro de 2026.

| Tema | Fonte | O que diz | Selo |
|---|---|---|---|
| Tempo e perguntas da fase de requisitos | [Alex Xu, A Framework for System Design Interviews](https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews) | Passo 1 de 3 a 10 minutos; "giving out an answer quickly without thinking gives you no bonus points"; perguntas de exemplo (features, usuários, crescimento). | Lido |
| Requisitos na entrevista | [Hello Interview, Delivery Framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery) | Requisitos em ~5 min; priorizar os 3 funcionais principais; 3 a 5 não funcionais quantificados; "Having a long list of requirements will hurt you more than it will help you". | Lido |
| Não-objetivos | [Malte Ubl, Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/), 6 jul. 2020 (a página não diz o vínculo do autor com o Google; o artigo não afirma) | Não-objetivos são coisas que "could reasonably be goals, but are explicitly chosen not to be goals"; exemplo: ACID ao desenhar um banco. | Lido |
| SLI, SLO e como escolher metas | [Google SRE Book, cap. 4](https://sre.google/sre-book/service-level-objectives/) | Começar pelo que o usuário sente; "Don't pick a target based on current performance"; ter o mínimo de SLOs; percentis em vez de médias. | Lido |
| NFR real com dono | [Banco Central, Manual de Tempos do Pix, v7.0](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/IX_ManualdeTemposdoPix.pdf) | Limite de 40 s com rejeição; experiência do pagador p50 6 s e p99 10 s (de t0' a t6a); PSP do pagador p50 0,9 s e p95 1,5 s; disponibilidade mensal, 24x7, com exclusões; metas 99,5% (cat. A) a 95% (cat. D). | Lido (texto extraído do PDF) |
| LGPD | [Lei 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) | Art. 5º II (saúde é dado sensível), 6º III (necessidade), 16 (eliminação e exceção por obrigação legal), 18 VI, 46, 48. | Lido (artigos citados) |
| Prazo de incidente | [Resolução CD/ANPD nº 15/2024 (DOU)](https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024); texto lido no espelho [LegisWeb](https://www.legisweb.com.br/legislacao/?id=458235) | Art. 6º e 9º: três dias úteis para comunicar ANPD e titulares, contados do conhecimento de que o incidente afetou dados pessoais; art. 6º §8º e 9º §6º: prazos em dobro para agentes de pequeno porte. LGPD art. 48: só incidente que possa acarretar risco ou dano relevante. | Lido, via espelho (a página do DOU não abriu) |
| Restrição de exclusão | [PostgreSQL, Range Types 8.17.10](https://www.postgresql.org/docs/current/rangetypes.html) | `EXCLUDE USING GIST (room WITH =, during WITH &&)` com `btree_gist` recusa intervalos sobrepostos para a mesma chave. | Lido |
| Preço do WhatsApp | [Meta, Pricing on the WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) | Cobrança por mensagem de modelo entregue desde 1º jul. 2025. Preço por mensagem no Brasil não confirmado em fonte primária; terceiros falam em cerca de US$ 0,007 (uns R$ 0,04) por mensagem de utilidade; 10 a 12 milhões de mensagens dão US$ 70 a 85 mil por mês. | Lido (modelo de cobrança); preço Não lido |
| Custos de referência | [napkin-math](https://github.com/sirupsen/napkin-math) | US$ 30/vCPU/mês, US$ 2,50/GB de memória, US$ 0,15/GB de SSD (sob demanda); rede entre zonas 1 ms. A tabela de custos não tem data explícita. | Lido |

## Análise crítica

- Os cursos (Hello Interview, Alex Xu) dizem quantos requisitos listar, mas não como distinguir o que muda o desenho do que não muda. **Análise própria:** o teste "se a resposta for X ou Y, o desenho muda?" é o critério que falta, e serve para perguntas e para requisitos.
- Nenhum curso de entrevista trata o dono do requisito. O Manual de Tempos do Pix é o contraexemplo público: número, percentil, pontos de medida, janela, exclusões e consequência, com um regulador como dono. Vale mais que qualquer exemplo inventado.
- O Pix tem metas de disponibilidade mais baixas do que o folclore de entrevista sugere (99,5% para os maiores participantes), o que reforça que "quatro noves" recitado não é sinal de maturidade.
- A interpretação de que a especialidade médica num agendamento já é dado de saúde é leitura minha, não parecer jurídico; o artigo a marca assim e devolve a decisão ao encarregado de dados.
- O manual do Pix não fala de manutenção; a leitura de que a janela 24x7 faz a manutenção programada contar como indisponibilidade (99,5% deixa ~3,6 h/mês) é minha e está marcada assim no artigo.
- Limite: o texto da Resolução 15/2024 foi lido em espelho (LegisWeb), não na página do DOU, que não abriu.
