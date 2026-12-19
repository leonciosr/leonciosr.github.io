// Confere se o que o AGENTS.md cita existe de verdade:
//  1. caminhos de arquivo e pasta entre crases (ignora padrões com <...>, glob e o que está no .gitignore);
//  2. comandos `npm run <x>` e `npm test` contra os scripts do package.json;
//  3. a lista de componentes entre parênteses depois de uma pasta (ex.: `src/components/ui/` (Button, ...)),
//     nos dois sentidos: nome citado sem arquivo e arquivo sem citação.
// A lógica fica em scripts/lib/context-refs.mjs (testada em check-context-refs.test.mjs).
// Uso: node scripts/check-context-refs.mjs [raiz-do-repositório]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkContextRefs, ignoredRoots } from './lib/context-refs.mjs';

const root = resolve(process.argv[2] ?? fileURLToPath(new URL('..', import.meta.url)));
const FILE = 'AGENTS.md';
const SKIP = new Set(['.git', 'node_modules', 'dist', '.astro']);

const paths = [];
(function walk(dir, prefix) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const rel = prefix + entry.name;
    if (entry.isDirectory()) {
      paths.push(rel + '/');
      walk(join(dir, entry.name), rel + '/');
    } else paths.push(rel);
  }
})(root, '');

const read = (name) => (existsSync(join(root, name)) ? readFileSync(join(root, name), 'utf8') : null);
const text = read(FILE);
if (text === null) {
  console.error(`Referências do ${FILE}: arquivo não encontrado em ${root}.`);
  process.exit(1);
}

const errors = checkContextRefs({
  file: FILE,
  text,
  paths,
  scripts: JSON.parse(read('package.json') ?? '{}').scripts ?? {},
  ignored: ignoredRoots(read('.gitignore') ?? ''),
  listDir: (dir) => (existsSync(join(root, dir)) ? readdirSync(join(root, dir)) : null),
});

if (errors.length > 0) {
  console.error(
    `Referências do ${FILE}: ${errors.length} problema(s)\n` +
      errors.map((e) => `  - ${e}`).join('\n') +
      `\nO ${FILE} é lido pelos agentes como verdade: corrija a linha (ou troque a lista por um ponteiro para a pasta).`,
  );
  process.exit(1);
}
console.log(`Referências do ${FILE}: tudo o que ele cita existe.`);
