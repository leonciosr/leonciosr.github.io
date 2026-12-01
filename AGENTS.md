# AGENTS.md

Site pessoal de Leôncio Rodrigues (https://leonciosr.github.io): blog e projetos, em **pt-BR**, com foco em System Design, arquitetura e liderança técnica. Astro estático, publicado no GitHub Pages (user site, `base` = `/`).

## Comandos

Node ≥ 22.

- `npm run dev`: servidor local (mostra rascunhos).
- `npm run build`: regras do Design System + `astro check` + build. Deve passar antes de qualquer commit.
- `npm run check`: testes (`npm test`), regras do Design System e tipos.
- `npm test`: testes unitários da lógica pura em `src/lib/` (Node, sem dependências).
- `npm run preview`: serve o `dist/`.

## Estrutura

- `src/content/blog/` e `src/content/projects/`: um `.md`/`.mdx` por item. O nome do arquivo vira a URL (`/blog/<nome>/`, `/projetos/<nome>/`). Schema em `src/content.config.ts`.
- `src/pages/`: rotas. `src/layouts/Base.astro`: layout único (tema, View Transitions, scripts globais).
- `src/components/`: composições do site (Header, Footer, Hero, PostCard, ProjectCard). `src/lib/content.ts`: consultas, tags, tempo de leitura, datas. `src/lib/related.ts`: posts relacionados (testado).
- `src/data/site.ts`: nome, menu e redes sociais.

## Design System

- **Tokens:** `src/styles/tokens.css` é a única fonte de cor, escala de texto, espaçamento, forma, camadas e movimento. `src/styles/global.css`: base, classes de texto (`.t-display`, `.t-title`, `.t-card-title`, `.t-lead`, `.t-meta`) e texto longo (`.prose`).
- **Primitivos:** `src/components/ui/` (Button, IconButton, Icon, Tag, TagList, TextLink, Section, PageHeader, CardGrid, Card, Cover, PostMeta, SocialLinks, ThemeToggle). Tela nova usa esses componentes; só cria um novo em `ui/` se o padrão se repetir.
- **Vitrine:** `/design-system/` (noindex, fora do sitemap) mostra tokens e componentes. Componente novo ou alterado entra lá.
- **Regra automática:** `npm run check` (também no `build`) falha se houver cor literal fora do `tokens.css`, `font-size` fora da escala ou `var(--x)` indefinido.

## Conteúdo

- Frontmatter do post: `title`, `description`, `date`, `tags`, opcionais `updated`, `cover` (+ `coverPosition` para o enquadramento), `draft`. Projeto: além disso `category`, opcionais `repo`, `url`.
- `draft: true` aparece no `dev` e fica fora do build publicado. Os arquivos `exemplo-*` são rascunhos de demonstração: apagar quando houver conteúdo real.
- Tags com a mesma grafia sem acento e caixa viram a mesma página (`/tags/<slug>/`).
- Texto em português do Brasil, didático e aprofundado. Código, identificadores e commits em inglês.

## Convenções

- Design próprio, inspirado no tema Hilton (pago). **Não copiar** HTML, CSS ou imagens do Hilton nem de outros temas.
- Tipografia: ao criar ou mudar telas, conferir sempre a escala de textos (leitura atrativa, nunca grande nem pequeno demais). Escala atual no desktop (mesma fonte do Hilton, então mesmos tamanhos): corpo 18px (17 no tablet, 16 no celular), título de página e hero 60px, título de seção 48px, título de cartão 32px, meta e tags 10–12px em maiúsculas. No celular os títulos caem para 36px.
- Sem JavaScript por padrão. Interatividade e animação só quando ensinam algo (ex.: simulador num post de System Design). Toda animação respeita `prefers-reduced-motion`.
- Estilo minimalista em preto e branco (referência: Uber), **sem cor de destaque**. Cores e fontes só por tokens de `tokens.css`; tema claro e escuro sempre funcionando.
- Acessibilidade: HTML semântico, foco visível, contraste, `alt` real em imagens de conteúdo.
- Imagens em `src/assets/` (otimizadas pelo Astro); `public/` só para arquivos servidos como estão.

## Entrega

- Push em `main` publica via `.github/workflows/deploy.yml`. Requer *Settings → Pages → Source: GitHub Actions*, ajuste do dono.
- Nunca fazer `git push`, deploy ou publicação sem pedido explícito.
- Não colocar e-mail nem telefone no código ou no conteúdo sem o dono definir qual contato exibir.
- Manter `CHANGELOG.md` (`[Unreleased]`) atualizado junto com o código.
