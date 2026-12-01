# AGENTS.md

Site pessoal de Leôncio Rodrigues (https://leonciosr.github.io): blog e projetos, em **pt-BR**, com foco em System Design, arquitetura e liderança técnica. Astro estático, publicado no GitHub Pages (user site, `base` = `/`).

## Comandos

Node ≥ 22.

- `npm run dev`: servidor local (mostra rascunhos).
- `npm run build`: `astro check` + build. Deve passar antes de qualquer commit.
- `npm run preview`: serve o `dist/`.

## Estrutura

- `src/content/blog/` e `src/content/projects/`: um `.md`/`.mdx` por item. O nome do arquivo vira a URL (`/blog/<nome>/`, `/projetos/<nome>/`). Schema em `src/content.config.ts`.
- `src/pages/`: rotas. `src/layouts/Base.astro`: layout único (tema, View Transitions, scripts globais).
- `src/components/`: componentes. `src/lib/content.ts`: consultas, tags, tempo de leitura, datas.
- `src/data/site.ts`: nome, menu e redes sociais. `src/styles/global.css`: tokens de cor, tipografia e estilo de texto.

## Conteúdo

- Frontmatter do post: `title`, `description`, `date`, `tags`, opcionais `updated`, `cover`, `draft`. Projeto: além disso `category`, opcionais `repo`, `url`.
- `draft: true` aparece no `dev` e fica fora do build publicado. Os arquivos `exemplo-*` são rascunhos de demonstração: apagar quando houver conteúdo real.
- Tags com a mesma grafia sem acento e caixa viram a mesma página (`/tags/<slug>/`).
- Texto em português do Brasil, didático e aprofundado. Código, identificadores e commits em inglês.

## Convenções

- Design próprio, inspirado no tema Hilton (pago). **Não copiar** HTML, CSS ou imagens do Hilton nem de outros temas.
- Tipografia: ao criar ou mudar telas, conferir sempre a escala de textos (leitura atrativa, nunca grande nem pequeno demais). Escala atual no desktop: corpo 18px (17 no tablet, 16 no celular), título do hero ≤ 48px, título de seção 36px, título de cartão 24px, meta e tags 10–12px em maiúsculas. O Hilton usa fonte mais compacta (Darker Grotesque), então copiar os mesmos px deixa o nosso maior.
- Sem JavaScript por padrão. Interatividade e animação só quando ensinam algo (ex.: simulador num post de System Design). Toda animação respeita `prefers-reduced-motion`.
- Estilo minimalista em preto e branco (referência: Uber), **sem cor de destaque**. Cores e fontes só por variáveis de `global.css`; tema claro e escuro sempre funcionando.
- Acessibilidade: HTML semântico, foco visível, contraste, `alt` real em imagens de conteúdo.
- Imagens em `src/assets/` (otimizadas pelo Astro); `public/` só para arquivos servidos como estão.

## Entrega

- Push em `main` publica via `.github/workflows/deploy.yml`. Requer *Settings → Pages → Source: GitHub Actions*, ajuste do dono.
- Nunca fazer `git push`, deploy ou publicação sem pedido explícito.
- Não colocar e-mail nem telefone no código ou no conteúdo sem o dono definir qual contato exibir.
- Manter `CHANGELOG.md` (`[Unreleased]`) atualizado junto com o código.
