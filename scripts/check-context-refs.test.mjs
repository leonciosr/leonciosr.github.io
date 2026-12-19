import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test } from 'node:test';
import { checkContextRefs, ignoredRoots, isPathRef, refExists } from './lib/context-refs.mjs';

const PATHS = [
  'src/', 'src/lib/', 'src/lib/nav.ts', 'src/styles/', 'src/styles/tokens.css',
  'src/components/', 'src/components/ui/', 'src/components/ui/Button.astro', 'src/components/ui/Card.astro', 'src/components/ui/Tag.astro',
  'docs/', 'docs/plano-editorial.md', 'CHANGELOG.md',
];
const UI = ['Button.astro', 'Card.astro', 'Tag.astro'];
const SCRIPTS = { dev: 'astro dev', check: 'npm test', test: 'node --test' };

const check = (text, extra = {}) =>
  checkContextRefs({ text, paths: PATHS, scripts: SCRIPTS, listDir: (d) => (d === 'src/components/ui/' ? UI : null), ...extra });

describe('caminhos entre crases', () => {
  test('caminho que existe passa; o que não existe falha com a linha', () => {
    assert.deepEqual(check('Menu em `src/lib/nav.ts` e tokens em `tokens.css`.'), []);
    const errors = check('linha 1\nMenu em `src/lib/menu.ts`.\n');
    assert.deepEqual(errors, ['AGENTS.md:2  cita "src/lib/menu.ts", que não existe no repositório: corrija o caminho ou apague a referência']);
  });

  test('pasta citada precisa ser pasta', () => {
    assert.deepEqual(check('`docs/` e `src/components/ui/`'), []);
    assert.equal(check('`docs/plano-editorial.md/`').length, 1);
  });

  test('ignora padrões, rotas, classes, extensões e código', () => {
    for (const t of ['src/content/series/<id>.md', 'src/**/*.ts', '/blog/<nome>/', '/design-system/', '.prose', '.md', 'var(--x)', 'npm run dev', 'draft: true']) {
      assert.equal(isPathRef(t), false, t);
    }
    assert.equal(isPathRef('.github/workflows/deploy.yml'), true);
    assert.equal(isPathRef('CHANGELOG.md'), true);
  });

  test('o que está no .gitignore é local e não é conferido', () => {
    const ignored = ignoredRoots('# comentário\ndivulgacao/\n*.log\n!keep\ndist/\n');
    assert.deepEqual(ignored, ['divulgacao', 'dist']);
    assert.deepEqual(check('gerar `divulgacao/_modelo.md`; serve o `dist/`', { ignored }), []);
  });

  test('refExists casa segmento inteiro, não pedaço de nome', () => {
    assert.equal(refExists('nav.ts', PATHS), true);
    assert.equal(refExists('av.ts', PATHS), false);
  });
});

describe('comandos npm', () => {
  test('script existente passa, inexistente falha', () => {
    assert.deepEqual(check('Rode `npm run check` e `npm test`.'), []);
    const errors = check('Rode `npm run lint`.');
    assert.deepEqual(errors, ['AGENTS.md:1  cita "npm run lint", mas o package.json não tem o script "lint": corrija o comando ou crie o script']);
  });

  test('npm test sem script test falha', () => {
    assert.equal(check('`npm test`', { scripts: { dev: 'x' } }).length, 1);
  });
});

describe('lista de componentes da pasta', () => {
  test('lista igual à pasta passa', () => {
    assert.deepEqual(check('- **Primitivos:** `src/components/ui/` (Button, Card, Tag). Use-os.'), []);
  });

  test('citado e inexistente falha', () => {
    const errors = check('- `src/components/ui/` (Button, Card, Tag, ProjectCard).');
    assert.deepEqual(errors, ['AGENTS.md:1  a lista de src/components/ui/ cita "ProjectCard", que não está na pasta: tire da lista ou corrija o nome']);
  });

  test('existente e não citado falha', () => {
    const errors = check('- `src/components/ui/` (Button, Card, Tag).', { listDir: () => [...UI, 'StepDiagram.astro'] });
    assert.deepEqual(errors, ['AGENTS.md:1  src/components/ui/ tem "StepDiagram", que a lista não cita: acrescente à lista']);
  });

  test('parênteses com poucos nomes não são lista de componentes', () => {
    assert.deepEqual(check('`src/components/` (cabeçalho, rodapé; veja a pasta)'), []);
  });
});

describe('script', () => {
  const script = fileURLToPath(new URL('./check-context-refs.mjs', import.meta.url));

  test('passa num repositório coerente e falha, com o que corrigir, quando o caminho some', () => {
    const root = mkdtempSync(join(tmpdir(), 'cr-'));
    try {
      mkdirSync(join(root, 'src', 'lib'), { recursive: true });
      writeFileSync(join(root, 'src', 'lib', 'nav.ts'), '');
      writeFileSync(join(root, 'package.json'), JSON.stringify({ scripts: { test: 'x' } }));
      writeFileSync(join(root, '.gitignore'), 'divulgacao/\n');
      writeFileSync(join(root, 'AGENTS.md'), '- `npm test`\n- Menu em `src/lib/nav.ts`; modelo em `divulgacao/_modelo.md`.\n');
      const ok = spawnSync(process.execPath, [script, root], { encoding: 'utf8' });
      assert.equal(ok.status, 0, ok.stderr);

      rmSync(join(root, 'src', 'lib', 'nav.ts'));
      const fail = spawnSync(process.execPath, [script, root], { encoding: 'utf8' });
      assert.equal(fail.status, 1);
      assert.match(fail.stderr, /AGENTS\.md:2 {2}cita "src\/lib\/nav\.ts", que não existe no repositório: corrija o caminho/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
