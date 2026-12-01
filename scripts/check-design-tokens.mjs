// Confere as regras do Design System nos estilos de src/:
//  1. cores literais (hex, rgb, hsl...) só em src/styles/tokens.css;
//  2. font-size só com tokens da escala (var(--fs-*)), em ou %;
//  3. todo var(--x) usado precisa estar definido em algum lugar.
// Uso: node scripts/check-design-tokens.mjs [pasta-src]
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, resolve, sep } from 'node:path';

const srcDir = resolve(process.argv[2] ?? new URL('../src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const TOKENS_FILE = ['styles', 'tokens.css'].join(sep);
const EXTERNAL_VARS = /^--shiki-/; // definidas pelo Shiki, inline no HTML gerado

const files = [];
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (['.astro', '.css'].includes(extname(entry.name))) files.push(path);
  }
})(srcDir);

const stripComments = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');

/** Só o CSS: arquivo .css inteiro, ou os blocos <style> de um .astro. */
function cssOf(file, text) {
  if (extname(file) === '.css') return text;
  return [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
}

const sources = files.map((file) => {
  const raw = stripComments(readFileSync(file, 'utf8'));
  return { file, rel: relative(srcDir, file), raw, css: cssOf(file, raw) };
});

const defined = new Set();
for (const { raw } of sources) {
  for (const m of raw.matchAll(/(--[a-z0-9-]+)\s*:/gi)) defined.add(m[1]);
}

const errors = [];
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

for (const { rel, css } of sources) {
  const isTokens = rel === TOKENS_FILE;

  if (!isTokens) {
    for (const m of css.matchAll(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/g)) {
      errors.push(`${rel}:${lineOf(css, m.index)}  cor literal "${m[0]}": use um token de cor`);
    }
    for (const m of css.matchAll(/font-size\s*:\s*([^;}]+)/g)) {
      const value = m[1].trim();
      const ok = /^(var\(--fs-[a-z0-9-]+\)|inherit|[\d.]+em|\d+%)$/.test(value);
      if (!ok) errors.push(`${rel}:${lineOf(css, m.index)}  font-size "${value}": use var(--fs-*)`);
    }
  }

  for (const m of css.matchAll(/var\(\s*(--[a-z0-9-]+)/gi)) {
    const name = m[1];
    if (!defined.has(name) && !EXTERNAL_VARS.test(name)) {
      errors.push(`${rel}:${lineOf(css, m.index)}  var(${name}) não está definido`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Design System: ${errors.length} problema(s)\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`Design System: ${sources.length} arquivos conferidos, nenhum problema.`);
