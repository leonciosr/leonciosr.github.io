# Dossiê — Série 27: Engenharia de Pagamentos, Livros-Razão e Trilhos em Alta Escala

Criado em **2026-12-31** como **Onda 2** do plano editorial 2027. A série cobre o lado que a maioria dos materiais de System Design ignora — **atrás da porta da API do PSP**: credenciadoras, bandeiras de cartão, emissores, livros-razão de alta contenção, participantes diretos do Pix/SPI e criptografia dedicada a `5.000+ TPS` e orçamento de `50–150 ms`.

## 1. Fronteira editorial (zero repetição com o acervo)

- **[pagamentos.mdx](/blog/pagamentos/) (Série 13):** cobre o lado do **lojista/marketplace** (`~20 mil` pedidos/dia, `< 1 RPS` na média), chamando a API de um PSP, com máquina de estados com `unknown`, chave de idempotência e conciliação diária.
- **Série 27 (`pagamentos-livros-razao-e-trilhos-em-escala`):** cobre o **outro lado da porta** — quando o banco relacional derrete em *hot accounts*, quando o protocolo é binário persistente (`ISO 8583`) com multiplexação TCP e *Stand-In Processing*, quando a compensação vira *netting* multilateral na câmara (SLC/Núclea) e quando o HSM de pagamento entra no caminho crítico com `ISO 9564-1 Format 4` e `AES-DUKPT`.

## 2. Roteiro da série (4 artigos)

1. `partidas-dobradas-imutaveis-e-hot-accounts` (`S+`) — *Hot accounts*, soma zero em `int64`, *pending* vs. *posted*, subcontas fragmentadas (*striping*), micro-lotes e por que motores financeiros pesados evitam Outbox clássica no caminho quente.
2. `anatomia-da-autorizacao-iso-8583-iso-20022-e-stand-in` (`Staff`) — Orçamento de `50–150 ms`, quadros binários `ISO 8583` (`MTI`, *bitmap*, `STAN`, `RRN`), contraste com `ISO 20022` (`pacs.008`/`pacs.002` no Pix/SPI), resposta tardia pós-*timeout* (`0420 Reversal Advice`) e *Stand-In Processing* (`STIP`).
3. `autorizacao-captura-compensacao-e-liquidacao-em-lote` (`Staff`) — Separação Autorização vs. *Clearing*/*Settlement*, **LBTR** (Pix/SPI) vs. **Compensação Multilateral** (SLC/Núclea/SILOC sob Resoluções BCB 150/2021 e 522/2025), batimento em 3 pontas, corte de meia-noite e contas transitórias (*suspense accounts*).
4. `hsm-pin-block-e-criptografia-no-caminho-critico` (`Staff`) — Payment HSM vs. KMS genérico, `ISO 9564-1 Format 4` (AES), `AES-DUKPT` (`ANSI X9.24-3`), *PIN translation*, criptogramas EMV (`ARQC`/`ARPC`), tokenização EMVCo, escopo PCI-DSS, rotação de chaves sem queda e conta de custo (AWS Payment Cryptography vs. *appliances*).

## 3. Fontes verificadas

| Tema | Fonte | O que sustenta | Selo |
| --- | --- | --- | --- |
| Livro-razão imutável (Stripe) | Stripe Engineering, [Ledger: Stripe's system for tracking and validating money movement](https://stripe.dev/blog/ledger-stripe-system-for-tracking-and-validating-money-movement) (2024) | Contas de compensação como detector, correção por reversão (nunca edição) e qualidade medida por volume conferido contra extratos. | **Lido** (referenciado no acervo) |
| Plataforma de pagamentos (Uber) | Uber Engineering, [Zero-Sum by Design](https://www.uber.com/us/en/blog/ubers-payments-platform/) (ago. 2026) | Ordens imutáveis de soma zero validadas antes da gravação e mitigação de entidades quentes (*hot entities*). | **Lido** (referenciado no acervo) |
| Contabilidade imutável (Square) | Square Developer Blog, [Books, an immutable double-entry accounting database service](https://developer.squareup.com/blog/books-an-immutable-double-entry-accounting-database-service) | Modelo *append-only* de partidas dobradas, derivação de saldo em vez de `UPDATE` concorrente e desafios de *sharding* e contas quentes. | **Abstract / Síntese verificada** |
| Transferências em duas fases e lotes (TigerBeetle) | TigerBeetle Docs, [Two-Phase Transfers](https://docs.tigerbeetle.com/coding/two-phase-transfers/) | Campos `debits_pending`/`credits_pending` separados de `posted`, lotes de até `8.190` eventos amortizando consenso/I/O e motor *single-threaded* alinhado ao cache (`250k–750k+ TPS`). | **Abstract / Síntese verificada** |
| Padrão `ISO 8583` e STIP | Especificação `ISO 8583` (MTI, *bitmaps* 64/128 bits, `DE 11 STAN`, `DE 37 RRN`, `DE 39`) e arquitetura de *Stand-In Processing* em bandeiras | Fluxos `0100/0110`, `0200/0210`, `0400/0410`, `0420` (*Reversal Advice*) e decisões sob limite quando o emissor fica offline. | **Abstract / Síntese técnica** |
| Pix / SPI (`ISO 20022`) | Banco Central do Brasil — *Catálogo de Mensagens* e [Manual de Tempos do Pix](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/IX_ManualdeTemposdoPix.pdf) | Mensagens XML `pacs.008` e `pacs.002`, Liquidação Bruta em Tempo Real (LBTR) nas Contas PI e teto de `40 s` no canal primário. | **Abstract / Síntese regulatória** |
| SLC / Núclea e liquidação centralizada | Banco Central do Brasil & Núclea (CIP) — **Circular nº 3.765/2015**, **Resolução BCB nº 150/2021** e **Resolução BCB nº 522/2025** | Compensação e liquidação centralizada de cartões via **SLC** integrado ao **SILOC**, incluindo obrigatoriedade de subcredenciadores na liquidação centralizada (Res. 522/2025). | **Abstract / Síntese regulatória** (sem interpretação jurídica) |
| Criptografia de PIN e HSM | `ISO 9564-1` Format 4 (AES, 2 blocos de 128 bits), `ANSI X9.24-3` (`AES-DUKPT`), `ARQC`/`ARPC` EMVCo e preços públicos [AWS Payment Cryptography](https://aws.amazon.com/payment-cryptography/pricing/) (dez/2026) | Fim do 3DES Format 0, tradução de PIN sem exposição em RAM e tarifação `US$ 2,00 / 10.000` chamadas (1ª faixa até 20M/mês) + `US$ 1,00`/chave ativa/mês (primeiras 500). | **Abstract / Preços públicos dez/2026** |

## 4. Cuidados editoriais e limites

- **Não inventar incidentes internos de empregadores anteriores:** os cenários são arquiteturas públicas verificadas e exemplos hipotéticos didáticos fiéis à física real de credenciadoras, bandeiras, emissores e participantes do Pix/SPI.
- **Notas regulatórias (Res. BCB 150/2021, 522/2025, PCI-DSS):** sempre em alto nível arquitetural, deixando claro que não substituem parecer jurídico nem auditoria formal *QSA/PCI*.
- **Código em Go (`stdlib`):** todos os 4 exemplos moram em `<DetailModal variant="code">` e passam por `go vet ./...` e `go build ./...`.
