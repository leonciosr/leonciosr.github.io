---
title: 'Engenharia de Pagamentos, Livros-Razão e Trilhos em Alta Escala'
description: 'O outro lado da API do PSP: partidas dobradas imutáveis sob contas quentes, mensageria binária ISO 8583 e ISO 20022 (Pix/SPI), Stand-In Processing, compensação multilateral (SLC/Núclea) e HSMs de pagamento a milhares de TPS.'
items:
  - title: 'Partidas dobradas imutáveis e hot accounts: quando a conta do grande lojista derrete o banco'
    level: S+
    summary: 'Soma zero em inteiros, saldo pendente vs. efetivado, subcontas fragmentadas, micro-lotes e por que motores de alta vazão evitam a tabela de Outbox clássica.'
    slug: partidas-dobradas-imutaveis-e-hot-accounts
  - title: 'Por trás da maquininha e do Pix: mensageria ISO 8583, ISO 20022, multiplexação TCP e Stand-In'
    level: Staff
    summary: 'Orçamento de 50–150 ms, quadros binários com bitmap, correlação fora de ordem, desfazimento automático (0420) em resposta tardia e Stand-In Processing.'
    slug: anatomia-da-autorizacao-iso-8583-iso-20022-e-stand-in
  - title: 'Autorização não é dinheiro na conta: captura, compensação multilateral, liquidação e batimento contínuo'
    level: Staff
    summary: 'LBTR (Pix/SPI) contra compensação multilateral (SLC/Núclea), matemática de soma zero das tarifas, corte de meia-noite e reconciliação em três pontas.'
    slug: autorizacao-captura-compensacao-e-liquidacao-em-lote
  - title: 'Criptografia a 5.000 TPS: HSMs de pagamento, PIN blocks, DUKPT, tokenização e rotação sem queda'
    level: Staff
    summary: 'ISO 9564-1 Format 4 (AES), AES-DUKPT, tradução atômica de PIN no HSM, escopo PCI-DSS, rotação com janela dupla de chaves e a conta AWS Payment Cryptography vs. appliance.'
    slug: hsm-pin-block-e-criptografia-no-caminho-critico
---

Na série de projetos clássicos, o artigo [Pagamentos](/blog/pagamentos/) mostrou como construir um checkout confiável **consumindo a API de um PSP** a menos de uma requisição por segundo na média. Esta série enxuta atravessa a porta e entra no motor que sustenta credenciadoras, bandeiras, emissores e participantes diretos do Pix/SPI sob **milhares de transações por segundo** e orçamentos de dezenas de milissegundos.

Aqui não há dogma de livro didático: discutimos onde a trava de linha derrete o banco em contas quentes (*hot accounts*), por que muitos transacionais pesados dispensam a tabela clássica de *Outbox*, como evitar limite bloqueado por resposta tardia sobre *sockets* multiplexados, como fechar o ciclo contábil na câmara de compensação sem editar o passado e como proteger senhas e criptogramas em *hardware* dedicado sem perder disponibilidade.
