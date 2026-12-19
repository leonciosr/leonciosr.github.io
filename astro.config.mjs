// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import externalLinksPlugin from './src/lib/external-links.mjs';

export default defineConfig({
  site: 'https://leonciosr.github.io',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/design-system/') })],
  redirects: {
    '/about/': '/sobre/',
    '/contact/': '/contato/',
  },
  markdown: {
    processor: satteri({
      hastPlugins: [externalLinksPlugin()],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
