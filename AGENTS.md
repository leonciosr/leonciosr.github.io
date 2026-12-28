# AGENTS.md

Site pessoal de Leôncio Rodrigues (https://leonciosr.github.io): blog e séries, em **pt-BR**, com foco em System Design, arquitetura e liderança técnica. Astro estático, publicado no GitHub Pages (user site, `base` = `/`).

## Comandos

Node ≥ 22.

- `npm run dev`: servidor local (mostra rascunhos).
- `npm run build`: testes + regras do Design System + referências do `AGENTS.md` + `astro check` + build (o `build` chama o `check`). Deve passar antes de qualquer commit.
- `npm run check`: testes (`npm test`), regras do Design System, referências deste arquivo e tipos.
- `npm test`: testes unitários da lógica pura em `src/lib/` e dos checks em `scripts/` (Node, sem dependências).
- `npm run preview`: serve o `dist/`.

## Estrutura

- `src/content/blog/` e `src/content/series/`: um `.md`/`.mdx` por item. O nome do arquivo vira a URL (`/blog/<nome>/`, `/series/<nome>/`). Schema em `src/content.config.ts`.
- `src/pages/`: rotas. `src/layouts/Base.astro`: layout único (tema, View Transitions, scripts globais).
- `src/components/`: composições do site (cabeçalho, rodapé, hero e cartões; veja a pasta) e `src/components/sim/`: simuladores interativos de artigos. `src/lib/content.ts`: consultas, tags, tempo de leitura, datas. `src/lib/related.ts`: posts relacionados (testado). `src/lib/series.ts`: roteiro, progresso e navegação das séries (testado). `src/lib/search.ts`: busca estática tolerante a acentos (testada, consumida por `/search-index.json` e `SearchModal`). `src/lib/nav.ts`: menu ("Séries" só aparece se existir série visível).
- `src/data/site.ts`: nome, menu e redes sociais.
- `docs/`: `plano-editorial.md` (séries e artigos, com status) e `curadoria/` (dossiês de estudo com fontes verificadas e análise crítica). Não são publicados. Todo artigo novo parte de um dossiê; fontes levam selo Lido, Abstract ou Não lido.

## Design System

- **Tokens:** `src/styles/tokens.css` é a única fonte de cor, escala de texto, espaçamento, forma, camadas e movimento. `src/styles/global.css`: base, classes de texto (`.t-display`, `.t-title`, `.t-card-title`, `.t-lead`, `.t-meta`) e texto longo (`.prose`).
- **Primitivos:** `src/components/ui/` (Button, IconButton, Icon, Tag, TagList, TextLink, Section, PageHeader, CardGrid, Card, Cover, PostMeta, ArticleToc, Progress, SeriesRoadmap, SeriesNav, SocialLinks, StepDiagram, ThemeToggle, TrackRoadmap, Callout, DetailModal). Tela nova usa esses componentes; só cria um novo em `ui/` se o padrão se repetir.
- **Vitrine:** `/design-system/` (noindex, fora do sitemap) mostra tokens e componentes. Componente novo ou alterado entra lá.
- **Regra automática:** `npm run check` (também no `build`) falha se, em `.css`, `.astro`, `.md` ou `.mdx` (blocos `<style>`, atributo `style` e `fill`/`stroke` de SVG; código de exemplo nos artigos não conta), houver cor literal fora do `tokens.css` (hexadecimal, função ou nome; `currentColor`, `transparent` e `none` passam), tamanho de fonte fora da escala (em `font-size` ou no atalho `font`) ou `var(--x)` sem definição no `tokens.css`, no `global.css`, no próprio arquivo ou valor de reserva. Também falha se este arquivo citar caminho, comando `npm` ou primitivo que não existe, ou se `src/components/ui/` tiver primitivo fora da lista acima.

## Conteúdo

- Frontmatter do post: `title`, `description`, `date`, `tags`, opcionais `updated`, `cover` (+ `coverPosition` para o enquadramento), `draft`, `series` (id da série; o post também precisa estar no roteiro dela).
- Série (`src/content/series/<id>.md`): `title`, `description`, `items` (roteiro em ordem de leitura: `title`, `level` = `S` | `S+` | `Staff`, opcionais `summary` e `slug`) e opcionais `cover`, `draft`. Item sem `slug` aparece como "em breve". O texto do arquivo é a introdução da série. O build falha se post e roteiro se referenciarem de forma quebrada.
- Cada artigo de série segue o molde: problema, padrão, quando usar e evitar, como falha, como decidir (visão staff). Conteúdo didático, objetivo e com trade-offs, para sênior, sênior maduro e staff. **Clareza de termos:** jargão, siglas e traduções literais são explicados na primeira ocorrência ou trocados por português claro (ex.: *glue work* → "trabalho de bastidores"). **Profundidade acima de brevidade:** sem limite de palavras; corte o que não ensina, nunca o que ensina; se o tema pedir, divida em Parte 1 e Parte 2, cada uma com pergunta e fechamento próprios.
- `draft: true` aparece no `dev` e fica fora do build publicado.
- Tags com a mesma grafia sem acento e caixa viram a mesma página (`/tags/<slug>/`).
- Texto em português do Brasil, didático e aprofundado. Código, identificadores e commits em inglês.

## Convenções

- Design próprio, inspirado no tema Hilton (pago). **Não copiar** HTML, CSS ou imagens do Hilton nem de outros temas.
- Tipografia: ao criar ou mudar telas, conferir sempre a escala de textos (leitura atrativa, nunca grande nem pequeno demais). Escala atual no desktop (mesma fonte do Hilton, então mesmos tamanhos): corpo 18px (17 no tablet, 16 no celular), título de página e hero 60px, título de seção 48px, título de cartão 32px, meta e tags 10–12px em maiúsculas. No celular os títulos caem para 36px. Texto corrido (`.prose`) justificado com hifenização em todas as larguras (estilo livro), inclusive no celular.
- Sem JavaScript por padrão. Interatividade e animação só quando ensinam algo (ex.: simulador num post de System Design). Toda animação respeita `prefers-reduced-motion`.
- Estilo minimalista em preto e branco (referência: Uber), **sem cor de destaque**. Cores e fontes só por tokens de `tokens.css`; tema claro e escuro sempre funcionando.
- Acessibilidade: HTML semântico, foco visível, contraste, `alt` real em imagens de conteúdo.
- Imagens em `src/assets/` (otimizadas pelo Astro); `public/` só para arquivos servidos como estão.

## Divulgação (pasta local, não versionada)

`divulgacao/` está no `.gitignore`. **Antes de publicar** cada artigo (e cada série), gerar `divulgacao/<slug>.md` a partir de `divulgacao/_modelo.md`. Se o modelo não existir, recriar com estas seções:

- **Imagem:** prompt para o dono gerar a capa em outra IA, com variação e o que evitar. Formato 2400×1350 px (16:9); série 2000×1600 px (5:4). O site corta as laterais nos cartões (10:7; série 5:4) e mostra a imagem em tons de cinza (cor só no hover), então: assunto no centro, alto contraste, sem texto, sem logotipo, sem rosto de pessoa real, metáfora ligada ao tema. Arquivo final em `src/assets/blog/<slug>.jpeg` (série: `src/assets/series/<id>.jpeg`), apontado em `cover`.
- **Texto para o LinkedIn:** 2 a 3 parágrafos curtos em pt-BR, voz do dono, gancho nas primeiras linhas, resumo do tema sem entregar a conclusão e convite com `[link do artigo]`. Não prometer o que o artigo não tem.

## Entrega

- Push em `main` publica via `.github/workflows/deploy.yml`. Requer *Settings → Pages → Source: GitHub Actions*, ajuste do dono.
- Nunca fazer `git push`, deploy ou publicação sem pedido explícito.
- Não colocar e-mail nem telefone no código ou no conteúdo sem o dono definir qual contato exibir.
- Manter `CHANGELOG.md` (`[Unreleased]`) atualizado junto com o código.
