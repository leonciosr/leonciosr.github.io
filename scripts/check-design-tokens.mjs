// Confere as regras do Design System nos arquivos de src/ (.css, .astro, .md, .mdx):
//  1. cor literal (hexadecimal, função de cor ou cor por nome) só em src/styles/tokens.css,
//     inclusive em atributo style="..." e em fill/stroke de SVG;
//  2. tamanho de fonte só da escala (var(--fs-*)), em, % ou inherit, em font-size e no atalho font;
//  3. todo var(--x) precisa de definição alcançável: num .css global, no próprio arquivo
//     ou de um valor de reserva (var(--x, valor)).
// A lógica fica em scripts/lib/design-tokens.mjs (testada em check-design-tokens.test.mjs).
// Uso: node scripts/check-design-tokens.mjs [pasta-src]
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHECKED_EXTENSIONS, checkFiles } from './lib/design-tokens.mjs';

const srcDir = resolve(process.argv[2] ?? fileURLToPath(new URL('../src', import.meta.url)));

const paths = [];
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (CHECKED_EXTENSIONS.includes(extname(entry.name))) paths.push(path);
  }
})(srcDir);

if (paths.length === 0) {
  console.error(`Design System: nenhum arquivo encontrado em ${srcDir}; confira a pasta passada ao script.`);
  process.exit(1);
}

const files = paths.map((path) => ({
  rel: relative(srcDir, path).split(sep).join('/'),
  ext: extname(path),
  text: readFileSync(path, 'utf8'),
}));

const errors = checkFiles(files);
if (errors.length > 0) {
  console.error(`Design System: ${errors.length} problema(s)\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`Design System: ${files.length} arquivos conferidos, nenhum problema.`);
