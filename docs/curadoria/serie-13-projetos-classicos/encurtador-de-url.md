# Dossiê: Encurtador de URL

Artigo: `src/content/blog/encurtador-de-url.mdx`. Pesquisa em 19/12/2026; links conferidos nessa data.

## Fontes

| Fonte | O que sustenta no artigo | Selo |
|---|---|---|
| [Google Cloud Blog, "From MySQL to NoSQL: Bitly's big move to Bigtable"](https://cloud.google.com/blog/products/databases/bitly-migrates-link-data-from-mysql-to-bigtable-for-scalability), Zoe McCormick (Bitly), 19/07/2023 | ~40 bi links ativos; ~360 mi cliques e QR por dia; 6-7 mi links/dia; MySQL autogerenciado particionado à mão; backup de quase um dia; restauração de dias com duas pessoas; escolha por chave única sem semântica relacional; escrita dupla, comparação a cada clique, virada por porcentagem; 80 bi linhas percorridas, ~40 bi migradas, 26 TB, seis dias | Lido |
| [Bitly, "Why We Write Everything in Go"](https://bitly.com/blog/why-we-write-everything-in-go/), Michael Richman, 10/03/2022 | Dezenas de bilhões de redirecionamentos por mês (não citado no artigo, só confirma ordem de grandeza) | Lido |
| [High Scalability, "Bitly: Lessons Learned..."](https://highscalability.com/bitly-lessons-learned-building-a-distributed-system-that-han/), 2014 | Redirecionamento síncrono, métricas assíncronas via NSQ; "métricas fora do ar nunca afetam o encurtamento"; "ponha numa máquina se couber". Fonte secundária de palestra; marco histórico | Lido |
| [Google Developers Blog, "Google URL Shortener links will no longer be available"](https://developers.googleblog.com/en/google-url-shortener-links-will-no-longer-be-available/), 18/07/2024, atualização 01/08/2025 | >99% sem atividade no mês; página intermediária desde 23/08/2024; fim em 25/08/2025; recuo para manter links ativos; links de apps do Google preservados | Lido |
| [Google Developers Blog, "Transitioning Google URL Shortener to Firebase Dynamic Links"](https://developers.googleblog.com/en/transitioning-google-url-shortener-to-firebase-dynamic-links/), 30/03/2018 | Fim da criação no goo.gl; motivo (conteúdo migrou para apps); recomendação do FDL | Lido |
| [Firebase Dynamic Links FAQ](https://firebase.google.com/support/dynamic-links-faq) e [cópia de 11/01/2025 no Wayback](http://web.archive.org/web/20250111025226/https://firebase.google.com/support/dynamic-links-faq) | Desligamento em 11/01/2027 (antes 25/08/2025); links respondem 404; `page.link` não transferível | Lido |
| [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), seções 15.4.2, 15.4.3, 15.4.8, 15.4.9 | 301 e 308 cacheáveis por heurística salvo controle explícito; 302 não; troca de POST por GET | Lido |
| Cabeçalhos de bit.ly, t.co, tinyurl.com e is.gd, consultados com `curl` em 19/12/2026 | bit.ly `301` + `private, max-age=90` e TinyURL `301` + `no-store` com e sem agente de navegador; t.co `301` + `private,max-age=300` só para `curl` e, com agente de navegador (Chrome), `200` com HTML que redireciona por JavaScript e `meta refresh`, mesmo `Cache-Control` | Lido (observação direta, refeita na rodada 2) |
| [Google Search Central, redirecionamentos](https://developers.google.com/search/docs/crawling-indexing/301-redirects) | 301/308 como sinal de canônico; 302/307 não | Lido |
| [Cloudflare, default cache behavior](https://developers.cloudflare.com/cache/concepts/default-cache-behavior/) | Cache por extensão, HTML não; TTL padrão 301 120 min, 302 20 min, 404 3 min | Lido |
| [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) | US$ 5/mês, 10 mi req, US$ 0,30/mi; KV 10 mi leituras, US$ 0,50/mi; 1 mi escritas, US$ 5/mi; 1 GB, US$ 0,50/GB | Lido (19/12/2026) |
| [Cloudflare KV, how KV works](https://developers.cloudflare.com/kv/concepts/how-kv-works/) | Propagação de 60 s ou mais; a ausência de chave também fica em cache ("negative lookups ... are also cached") | Lido |
| [Cloudflare KV pricing](https://developers.cloudflare.com/kv/platform/pricing/) | Toda operação é cobrada, inclusive leitura de chave inexistente (a varredura custa dinheiro) | Lido |
| [Cloudflare Workers context, `waitUntil`](https://developers.cloudflare.com/workers/runtime-apis/context/) | Até 30 s depois da resposta | Lido |
| [Sqids FAQ](https://sqids.org/faq) | Códigos decodificáveis; embaralhar não protege; lista de palavrões | Lido |
| [Cofense, "The 6 URL Shorteners You Didn't Know Were Helping Hackers"](https://cofense.com/blog/the-6-url-shorteners-you-didn-t-know-were-helping-hackers), 19/11/2025 | Jul/2024 a jun/2025; 28% das campanhas com malware; recursos usados no golpe; suspensão depende de denúncia; prévia do t.ly com `+`. Números de fornecedor, autorreportados | Lido |
| [Krebs on Security, "Prolific Puma"](https://krebsonsecurity.com/2023/10/us-harbors-prolific-malicious-link-shortening-service/), 31/10/2023 | Encurtador criado só para golpes; dezenas de domínios .US por dia. Pesquisa primária da Infoblox não lida | Lido (secundária) |
| [Google Safe Browsing](https://developers.google.com/safe-browsing) | Só uso não comercial; Web Risk para comercial | Lido |
| [CITP, "Gone In Six Characters"](https://blog.citp.princeton.edu/?p=11871), Georgiev e Shmatikov, 14/04/2016 | 42% dos códigos de 6 caracteres do bit.ly válidos; 1,1 mi documentos OneDrive na varredura de 100 mi códigos de 7 caracteres (227 mil na de 6 com travessia de pastas); 7% das pastas graváveis; 23,9 mi links goo.gl/maps; respostas de Google e Microsoft | Lido (post dos autores; artigo completo no arXiv não lido) |
| [AWS, DynamoDB TTL](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/howitworks-ttl.html) | Itens vencidos apagados tipicamente em alguns dias | Lido |
| [LGPD na arquitetura real, parte 2](/blog/lgpd-na-arquitetura-real-parte-2/) (artigo do site) | IP e horário como registro de acesso do Marco Civil (6 meses) separado da métrica; IP no evento de clique é dado pessoal | Lido (interno) |
| [Linkly, robot clicks](https://linklyhq.com/support/robot-clicks) | Prévias e scanners geram cliques; sinais de detecção | Lido (fornecedor) |
| [Interisle, Phishing Landscape 2025](https://interisle.net/PhishingLandscape2025) | Procurado dado sobre encurtadores; o relatório de 2025 não traz seção sobre eles. Não usado | Lido (sem dado útil) |
| Suporte da Bitly, artigo 230897368 (diz usar 301) | Página bloqueada (403); substituída pela observação dos cabeçalhos | Não lido |

## Análise crítica

- O debate "301 contra 302" dos cursos está mal posto: a RFC deixa o código de status decidir só quando não há `Cache-Control`, e os três maiores encurtadores observados mandam 301 com cache explícito e curto (ou nenhum). A decisão real é o tempo de cache, ligado a medição, edição de destino e desativação por abuso. **Análise própria**, apoiada na RFC e nos cabeçalhos.
- O limite que quebrou na Bitly foi operacional (backup, restauração, particionamento manual, multirregião), não de vazão. Bom contraponto ao foco de entrevista em QPS.
- A proporção leitura/escrita real da Bitly (~55:1) difere do 100:1 de livro; mais importante é a cauda (>99% dos goo.gl sem atividade no mês).
- Lacunas: nenhum post primário recente de engenharia sobre o caminho de redirecionamento da Bitly (cache, borda); dados quantitativos de abuso vêm de fornecedores de segurança (Cofense) e não de operadores de encurtador; não há fonte primária sobre domínios de encurtador bloqueados em massa (o risco é análise própria).

## Revisão (rodada 1, 19/12/2026)

Corrigido após revisão crítica: 1,1 mi do OneDrive atribuído só à varredura de 7 caracteres; conta da borda refeita (US$ 3.000 + 5.000 + 500 ≈ US$ 8.500 para 10 bi cliques e 100 mi links) com a divisão do cruzamento à vista (2,0 a 2,6 bi cliques/mês); "desligou dois" trocado (goo.gl só desativou links inativos; em 2018 parou de criar; Firebase recomendado a desenvolvedores); motivos da Bitly sem fonte marcados como leitura própria (cache de 90 s, preço do Bigtable, "limite de operação"); ressalva de amostra nos números da Cofense; SSRF e esquema do destino, IP do clique como dado pessoal e cobrança da varredura no KV acrescentados.

## Revisão (rodada 2, 19/12/2026)

t.co corrigido (status varia por cliente, lição incorporada ao texto); 404 de propagação do KV condicionado e com o cache da ausência; armazenamento da borda no cruzamento (3 TB no 5º ano ≈ US$ 1.500/mês contra ≈ US$ 450 de SSD; cruzamento de 2 a 3 bi cliques/mês só no primeiro ano, antes depois); CPU estimada (≈ US$ 200 por 10 bi cliques a 1 ms); regra da Bitly de 2014 restrita ao encurtamento; ressalva de que trocar o gerador não protege códigos antigos; Marco Civil (art. 15) nomeado; Prolific Puma removido do texto (fonte mantida aqui); repetições sobre "só interno", goo.gl/Firebase e a técnica de escrita dupla enxugadas.
