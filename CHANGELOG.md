# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Unreleased]

### Added
- Novo site em Astro (substitui o Jekyll): início com hero, grade de projetos e últimos posts; blog; projetos; tags; sobre; contato; 404; RSS e sitemap.
- Post "Decidi criar um Blog" migrado do site antigo, com a capa exibida no topo do post.
- Rascunhos (`draft: true`) de "Conecte-se consigo mesmo" e "O que é Prioridade em sua Vida", para revisão.
- Capas dos três posts migrados (`cover`, com `coverPosition` para o enquadramento) e grade de cartões no estilo Hilton.
- Escala tipográfica calibrada em relação ao Hilton (hero 48px, seções 36px, cartões 24px).
- Item atual do menu marcado por uma bolinha discreta.
- Visual minimalista em preto e branco, sem cor de destaque.
- Tema claro e escuro, transições entre páginas, índice lateral nos posts e destaque de sintaxe nos dois temas.
- Deploy pelo GitHub Actions (`.github/workflows/deploy.yml`).
- `AGENTS.md` e `CLAUDE.md` com o contexto do projeto para agentes de IA.

### Removed
- Site Jekyll (tema Lokmont), com os posts e projetos placeholder. O conteúdo antigo continua no histórico da `main`.
