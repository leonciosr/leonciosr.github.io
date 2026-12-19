import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test } from 'node:test';
import { checkFiles } from './lib/design-tokens.mjs';

const TOKENS = { rel: 'styles/tokens.css', ext: '.css', text: ':root {\n  --bg: #ffffff;\n  --text: black;\n  --fs-300: 0.875rem;\n  --fw-bold: 700;\n}\n' };

/** Confere um arquivo junto do tokens.css. */
const check = (rel, text) => checkFiles([TOKENS, { rel, ext: rel.slice(rel.lastIndexOf('.')), text }]);

describe('cor literal', () => {
  test('hexadecimal e função de cor em .css', () => {
    assert.deepEqual(check('a.css', '.a { color: #333; }\n.b { background: rgb(0 0 0); }\n').map((e) => e.split('  ')[0]), ['a.css:1', 'a.css:2']);
  });

  test('tokens.css pode ter cor literal', () => {
    assert.deepEqual(checkFiles([TOKENS]), []);
  });

  test('cor por nome em propriedade de cor', () => {
    const errors = check('a.css', '.a { color: red; border: 1px solid White; --x: tomato; }\n');
    assert.equal(errors.length, 3);
    assert.match(errors[0], /cor literal "red"/);
  });

  test('aceita currentColor, transparent, inherit e none, e nomes que não são cor', () => {
    const css = '.a { color: currentColor; background: transparent; border-color: inherit; outline: none;\n' +
      'font-family: Inter, system-ui; transition: color 0.2s, background-color 0.2s; }\n';
    assert.deepEqual(check('a.css', css), []);
  });

  test('atributo style="..." em .astro', () => {
    const astro = '---\nconst x = 1;\n---\n<div style="color: #f00; margin: 0">x</div>\n<p style="color: var(--text)">ok</p>\n';
    const errors = check('components/A.astro', astro);
    assert.equal(errors.length, 1);
    assert.match(errors[0], /^components\/A\.astro:4 {2}cor literal "#f00" no atributo style/);
  });

  test('fill e stroke de SVG com cor literal', () => {
    const svg = '<svg><path fill="#00f" /><rect stroke="red" /><circle fill="rgb(0,0,0)" /></svg>\n';
    assert.equal(check('components/A.astro', svg).length, 3);
  });

  test('fill e stroke aceitos: currentColor, none, var() e url(#id)', () => {
    const svg = '<svg><path fill="currentColor" stroke="none" /><rect fill="var(--text)" /><line stroke="url(#add)" marker-end="url(#seta)" /></svg>\n';
    assert.deepEqual(check('components/A.astro', svg), []);
  });

  test('tag com expressão {...} antes do atributo não esconde o fill', () => {
    const astro = '<svg class={`a ${b}`} {...rest} fill="#123456"></svg>\n';
    assert.equal(check('components/A.astro', astro).length, 1);
  });
});

describe('.md e .mdx', () => {
  test('SVG inline num artigo .mdx é conferido', () => {
    const mdx = '---\ntitle: x\n---\n\nTexto.\n\n<svg viewBox="0 0 10 10"><rect fill="#ff0000" /></svg>\n';
    const errors = check('content/blog/a.mdx', mdx);
    assert.equal(errors.length, 1);
    assert.match(errors[0], /^content\/blog\/a\.mdx:7 /);
  });

  test('SVG inline num .md também', () => {
    assert.equal(check('content/blog/a.md', '<svg><rect stroke="blue" /></svg>\n').length, 1);
  });

  test('exemplo em código (crase ou bloco cercado) não é estilo do site', () => {
    const mdx = 'Um atributo `fill="#00f"` ou `style="color: red"` passa.\n\n```html\n<div style="color: #f00"></div>\n```\n';
    assert.deepEqual(check('content/blog/a.mdx', mdx), []);
  });
});

describe('tamanho de fonte', () => {
  test('font-size fora da escala falha, da escala passa', () => {
    assert.equal(check('a.css', '.a { font-size: 13px; }').length, 1);
    assert.deepEqual(check('a.css', '.a { font-size: var(--fs-300); } .b { font-size: 0.9em; } .c { font-size: 80%; }'), []);
  });

  test('!important não muda o veredito', () => {
    assert.deepEqual(check('a.css', '.a { font-size: var(--fs-300) !important; }'), []);
    assert.equal(check('a.css', '.a { font-size: 13px !important; }').length, 1);
  });

  test('tamanho dentro do atalho font', () => {
    const errors = check('a.css', '.a { font: 700 13px/1 sans-serif; }');
    assert.equal(errors.length, 1);
    assert.match(errors[0], /tamanho "13px" no atalho font/);
    assert.deepEqual(check('a.css', '.a { font: var(--fw-bold) var(--fs-300)/1.2 sans-serif; } .b { font: inherit; }'), []);
  });

  test('font-size em atributo de SVG', () => {
    assert.equal(check('components/A.astro', '<svg><text font-size="12">a</text></svg>').length, 1);
  });
});

describe('falsos positivos', () => {
  test('seletor de id que parece hexadecimal (#add) não é cor', () => {
    assert.deepEqual(check('a.css', '#add { color: var(--text); }\n.x:not(#bad) a:hover { margin: 0; }\n'), []);
  });

  test('# dentro de string ou url() não é cor', () => {
    assert.deepEqual(check('a.css', '.a { content: "#fff"; mask: url(#add); }'), []);
  });

  test('modificador BEM (.botao--primario:hover) não define variável', () => {
    const errors = check('a.css', '.botao--primario:hover { color: var(--primario); }');
    assert.equal(errors.length, 1);
    assert.match(errors[0], /var\(--primario\) não está definido/);
  });
});

describe('número da linha', () => {
  test('.css com comentário de várias linhas antes do erro', () => {
    const css = '/*\n * um\n * dois\n * tres\n */\n.a { color: #333; }\n';
    assert.match(check('a.css', css)[0], /^a\.css:6 /);
  });

  test('.astro: linha do arquivo, não do bloco <style>', () => {
    const astro = '---\nconst a = 1;\n---\n<!--\n  comentário\n-->\n<div>a</div>\n<style>\n  /* nota\n     longa */\n  .a { color: #333; }\n</style>\n';
    assert.match(check('components/A.astro', astro)[0], /^components\/A\.astro:11 /);
  });
});

describe('variáveis', () => {
  test('definida no tokens.css vale para todos', () => {
    assert.deepEqual(check('components/A.astro', '<style>.a { color: var(--bg); }</style>'), []);
  });

  test('definida no próprio componente vale para ele', () => {
    assert.deepEqual(check('components/A.astro', '<style>.a { --gap: 1rem; margin: var(--gap); }</style>'), []);
  });

  test('definida só em outro componente não vale', () => {
    const errors = checkFiles([
      TOKENS,
      { rel: 'components/A.astro', ext: '.astro', text: '<style>.a { --gap: 1rem; }</style>' },
      { rel: 'components/B.astro', ext: '.astro', text: '<style>\n.b { margin: var(--gap); }</style>' },
    ]);
    assert.deepEqual(errors.map((e) => e.split('  ')[0]), ['components/B.astro:2']);
  });

  test('valor de reserva e variáveis do Shiki passam', () => {
    assert.deepEqual(check('a.css', '.a { margin: var(--nada, 0); color: var(--shiki-light); }'), []);
  });

  test('variável inexistente falha, também em tokens.css', () => {
    assert.equal(check('a.css', '.a { margin: var(--nada); }').length, 1);
    assert.equal(checkFiles([{ ...TOKENS, text: ':root { --a: var(--b); }' }]).length, 1);
  });

  test('definida no atributo style do próprio componente', () => {
    assert.deepEqual(check('components/A.astro', '<div style="--d: 1s"></div><style>.a { transition-delay: var(--d); }</style>'), []);
  });
});

describe('script', () => {
  const script = fileURLToPath(new URL('./check-design-tokens.mjs', import.meta.url));
  const run = (dir) => spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });

  test('pasta sem arquivos falha em vez de dizer "nenhum problema"', () => {
    const dir = mkdtempSync(join(tmpdir(), 'dt-'));
    try {
      const r = run(dir);
      assert.equal(r.status, 1);
      assert.match(r.stderr, /nenhum arquivo encontrado/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test('sai com 1 e mostra arquivo:linha quando há problema', () => {
    const dir = mkdtempSync(join(tmpdir(), 'dt-'));
    try {
      mkdirSync(join(dir, 'styles'));
      writeFileSync(join(dir, 'styles', 'tokens.css'), TOKENS.text);
      writeFileSync(join(dir, 'A.astro'), '<p style="color: red">a</p>\n');
      const r = run(dir);
      assert.equal(r.status, 1);
      assert.match(r.stderr, /A\.astro:1 {2}cor literal "red" no atributo style/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
