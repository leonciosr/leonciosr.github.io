// Lógica pura do check de Design System (scripts/check-design-tokens.mjs).
// Sem acesso a disco: recebe o texto de cada arquivo e devolve os problemas,
// para poder ser testada com casos pequenos (scripts/check-design-tokens.test.mjs).
//
// Regras:
//  1. cor literal (hexadecimal, função de cor ou cor por nome) só em src/styles/tokens.css;
//  2. tamanho de fonte só da escala (var(--fs-*)), em, % ou inherit, em font-size e no atalho font;
//  3. todo var(--x) precisa de definição alcançável: num .css global, no próprio arquivo
//     ou de um valor de reserva (var(--x, valor)).
// Onde procura: arquivos .css inteiros; em .astro, .md e .mdx, os blocos <style>, o atributo
// style="..." e os atributos de cor e tamanho do SVG (fill, stroke, stop-color, font-size...).

/** Variáveis que outra ferramenta injeta no HTML gerado (o Shiki, realçador de código). */
export const EXTERNAL_VARS = /^--shiki-/;

/** As 148 cores por nome do CSS (CSS Color 4). */
export const NAMED_COLORS = new Set(
  (
    'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown ' +
    'burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan ' +
    'darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred ' +
    'darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink ' +
    'deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold ' +
    'goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush ' +
    'lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey ' +
    'lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime ' +
    'limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen ' +
    'mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin ' +
    'navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise ' +
    'palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue ' +
    'saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow ' +
    'springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'
  ).split(' '),
);

/** Propriedades que aceitam cor; cor por nome só é procurada nelas (e em --custom). */
const COLOR_PROPERTY = /^--|color|background|border|outline|fill|stroke|shadow|decoration|column-rule|caret|accent|scrollbar/i;

/** Atributos de apresentação do SVG que recebem cor. */
const COLOR_ATTRIBUTES = new Set(['fill', 'stroke', 'color', 'stop-color', 'flood-color', 'lighting-color']);

const FONT_KEYWORDS = /^(inherit|initial|unset|revert|revert-layer|caption|icon|menu|message-box|small-caption|status-bar)$/i;
const SIZE_KEYWORDS = /^(xx-small|x-small|small|medium|large|x-large|xx-large|xxx-large|larger|smaller)$/i;

/** Troca cada caractere do trecho por espaço, mantendo as quebras de linha (e as posições). */
const blank = (s) => s.replace(/[^\n\r]/g, ' ');

/** Aplica blank() a cada ocorrência de `re`; com `group`, só ao grupo indicado. */
function maskMatches(text, re, group = 0) {
  return text.replace(re, (...args) => {
    const match = args[0];
    if (group === 0) return blank(match);
    const inner = args[group];
    if (inner === undefined) return match;
    const at = match.indexOf(inner);
    return match.slice(0, at) + blank(inner) + match.slice(at + inner.length);
  });
}

export const maskCssComments = (text) => maskMatches(text, /\/\*[\s\S]*?\*\//g);
const maskHtmlComments = (text) => maskMatches(text, /<!--[\s\S]*?-->/g);
const maskJsxComments = (text) => maskMatches(text, /\{\/\*[\s\S]*?\*\/\}/g);
const maskFrontmatter = (text) => maskMatches(text, /^---\r?\n[\s\S]*?\r?\n---(?=\r?\n|$)/);
const maskScripts = (text) => maskMatches(text, /<script\b[^>]*>([\s\S]*?)<\/script>/gi, 1);

/** Código em Markdown (bloco cercado e trecho em crase) é exemplo, não estilo do site. */
export function maskMarkdownCode(text) {
  const fenced = maskMatches(text, /^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^ {0,3}\1[ \t]*\r?$|(?![\s\S]))/gm);
  return maskMatches(fenced, /(?<!`)(`+)(?!`)[^\n]*?(?<!`)\1(?!`)/g);
}

/** Número da linha (a partir de 1) de uma posição do texto. */
export const lineOf = (text, index) => text.slice(0, index).split('\n').length;

/** Fim de uma expressão {…} que começa em `start` (posição do "{"), com chaves aninhadas. */
function braceEnd(text, start) {
  let depth = 0;
  let quote = null;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i + 1;
  }
  return text.length;
}

/** Atributos com valor entre aspas de cada tag HTML/SVG do texto: { name, start, end } do valor. */
export function tagAttributes(text) {
  const attrs = [];
  for (const tag of text.matchAll(/<([a-zA-Z][\w:.-]*)/g)) {
    let i = tag.index + tag[0].length;
    while (i < text.length) {
      while (/\s/.test(text[i] ?? '')) i++;
      const c = text[i];
      if (c === undefined || c === '>' || c === '<') break;
      if (c === '/') { i++; continue; }
      if (c === '{') { i = braceEnd(text, i); continue; } // {...props}
      const name = /^[^\s=>/"'{}<]+/.exec(text.slice(i))?.[0];
      if (!name) { i++; continue; }
      i += name.length;
      let j = i;
      while (/\s/.test(text[j] ?? '')) j++;
      if (text[j] !== '=') continue; // atributo sem valor
      j++;
      while (/\s/.test(text[j] ?? '')) j++;
      const q = text[j];
      if (q === '"' || q === "'") {
        const close = text.indexOf(q, j + 1);
        const end = close === -1 ? text.length : close;
        attrs.push({ name: name.toLowerCase(), start: j + 1, end });
        i = end + 1;
      } else if (q === '{') {
        i = braceEnd(text, j); // expressão: valor só se conhece ao montar a página
      } else {
        const end = j + (/^[^\s>]*/.exec(text.slice(j))?.[0].length ?? 0);
        attrs.push({ name: name.toLowerCase(), start: j, end });
        i = end;
      }
    }
  }
  return attrs;
}

/**
 * Trechos de um arquivo que valem como estilo, com posições no texto original.
 * kind: 'css' (folha ou bloco <style>), 'decl' (atributo style), 'color' e 'font-size' (atributo do SVG).
 * Devolve também o texto mascarado (comentários e código de exemplo em branco), do mesmo tamanho do original.
 */
export function styleSegments(text, ext) {
  if (ext === '.css') {
    const masked = maskCssComments(text);
    return { masked, segments: [{ kind: 'css', start: 0, end: text.length }] };
  }
  let masked = maskFrontmatter(text);
  if (ext === '.md' || ext === '.mdx') masked = maskMarkdownCode(masked);
  masked = maskScripts(maskJsxComments(maskHtmlComments(masked)));

  const segments = [];
  let template = masked;
  for (const m of masked.matchAll(/(<style\b[^>]*>)([\s\S]*?)<\/style>/gi)) {
    const start = m.index + m[1].length;
    const end = start + m[2].length;
    masked = masked.slice(0, start) + maskCssComments(m[2]) + masked.slice(end);
    template = template.slice(0, start) + blank(m[2]) + template.slice(end);
    segments.push({ kind: 'css', start, end });
  }
  for (const a of tagAttributes(template)) {
    if (a.name === 'style') segments.push({ kind: 'decl', start: a.start, end: a.end });
    else if (COLOR_ATTRIBUTES.has(a.name)) segments.push({ kind: 'color', start: a.start, end: a.end, attr: a.name });
    else if (a.name === 'font-size') segments.push({ kind: 'font-size', start: a.start, end: a.end, attr: a.name });
  }
  return { masked, segments };
}

/** Apaga (em branco) strings e url(...) de um valor CSS, onde "#id" e nomes não são cor. */
const maskNonColor = (value) =>
  maskMatches(maskMatches(value, /"[^"]*"|'[^']*'/g), /url\(([^)]*)\)/gi, 1);

/**
 * Cores literais num valor CSS: [{ index, text }].
 * `named`: também procura cor por nome (só faz sentido em propriedade que recebe cor).
 */
export function findColorLiterals(value, { named = true } = {}) {
  const v = maskNonColor(value);
  const found = [];
  for (const m of v.matchAll(/#([0-9a-fA-F]+)(?![\w-])/g)) {
    if ([3, 4, 6, 8].includes(m[1].length)) found.push({ index: m.index, text: m[0] });
  }
  for (const m of v.matchAll(/(?<![\w-])(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch|color)\(/gi)) {
    found.push({ index: m.index, text: m[0] });
  }
  if (named) {
    for (const m of v.matchAll(/(?<![\w#.(-])[a-zA-Z]+(?![\w(-])/g)) {
      if (NAMED_COLORS.has(m[0].toLowerCase())) found.push({ index: m.index, text: m[0] });
    }
  }
  return found.sort((a, b) => a.index - b.index);
}

const withoutImportant = (value) => value.replace(/\s*!\s*important\s*$/i, '').trim();

/** font-size aceito: token da escala, em, % ou inherit. */
export const isScaleFontSize = (value) =>
  /^(var\(--fs-[a-z0-9-]+\)|inherit|[\d.]+em|[\d.]+%)$/i.test(withoutImportant(value));

/** Divide um valor em palavras, sem quebrar o que está entre parênteses. */
function words(value) {
  const out = [];
  let depth = 0;
  let cur = '';
  for (const c of value) {
    if (c === '(') depth++;
    if (c === ')') depth--;
    if (/\s/.test(c) && depth === 0) {
      if (cur) out.push(cur);
      cur = '';
    } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
}

/** O tamanho dentro do atalho `font:` ("700 13px/1 sans-serif" → "13px"); null se não der para saber. */
export function fontShorthandSize(value) {
  const v = withoutImportant(maskNonColor(value));
  if (FONT_KEYWORDS.test(v) || /^var\([^()]*\)$/.test(v)) return null;
  for (const word of words(v)) {
    const size = word.split('/')[0];
    if (/^[+-]?(\d*\.)?\d+([a-z]+|%)$/i.test(size) || SIZE_KEYWORDS.test(size)) return size;
    if (/^var\(--fs-/i.test(size) || /^(calc|clamp|min|max)\(/i.test(size)) return size;
  }
  return null;
}

/** Declarações "propriedade: valor" de um trecho CSS, ignorando seletores (o que termina em "{"). */
export function declarations(css) {
  const out = [];
  const re = /(?<![\w-])(--[\w-]+|[a-zA-Z-]+)\s*:\s*([^;{}]*?)\s*(?=;|\}|$)/g;
  for (const m of css.matchAll(re)) {
    out.push({ property: m[1], value: m[2], index: m.index, valueIndex: m.index + m[0].indexOf(m[2], m[1].length + 1) });
  }
  return out;
}

const DEFINITION = /(?<![\w-])(--[\w-]+)\s*:/g;
const USE = /var\(\s*(--[\w-]+)\s*(,)?/g;

/**
 * Analisa um arquivo. Devolve:
 *  - problems: cor e tamanho fora da regra ({ line, message }), vazio para o tokens.css;
 *  - defines: variáveis definidas no arquivo;
 *  - uses: variáveis usadas ({ name, line, fallback }).
 */
export function analyzeFile({ text, ext, isTokens = false }) {
  const { masked, segments } = styleSegments(text, ext);
  const problems = [];
  const defines = new Set();
  const uses = [];
  const at = (index) => lineOf(text, index);
  const where = (seg) =>
    seg.kind === 'decl' ? ' no atributo style' : seg.kind === 'css' ? '' : ` no atributo ${seg.attr}`;

  for (const seg of segments) {
    const body = masked.slice(seg.start, seg.end);

    for (const m of body.matchAll(USE)) {
      uses.push({ name: m[1], line: at(seg.start + m.index), fallback: Boolean(m[2]) });
    }

    if (seg.kind === 'color' || seg.kind === 'font-size') {
      if (isTokens) continue;
      if (seg.kind === 'color') {
        for (const c of findColorLiterals(body)) {
          problems.push({ line: at(seg.start + c.index), message: `cor literal "${c.text}"${where(seg)}: use um token de cor (var(--...) de src/styles/tokens.css) ou currentColor` });
        }
      } else if (!isScaleFontSize(body)) {
        problems.push({ line: at(seg.start), message: `font-size "${body.trim()}"${where(seg)}: tire o tamanho do atributo e use var(--fs-*) no CSS` });
      }
      continue;
    }

    for (const m of body.matchAll(DEFINITION)) defines.add(m[1]);
    if (isTokens) continue;

    for (const d of declarations(body)) {
      const property = d.property.toLowerCase();
      for (const c of findColorLiterals(d.value, { named: COLOR_PROPERTY.test(property) })) {
        problems.push({ line: at(seg.start + d.valueIndex + c.index), message: `cor literal "${c.text}"${where(seg)}: use um token de cor (var(--...) de src/styles/tokens.css)` });
      }
      if (property === 'font-size' && !isScaleFontSize(d.value)) {
        problems.push({ line: at(seg.start + d.index), message: `font-size "${d.value}"${where(seg)}: use var(--fs-*)` });
      }
      if (property === 'font') {
        const size = fontShorthandSize(d.value);
        if (size && !isScaleFontSize(size)) {
          problems.push({ line: at(seg.start + d.index), message: `tamanho "${size}" no atalho font${where(seg)}: use var(--fs-*) (ou separe em font-size)` });
        }
      }
    }
  }
  return { problems, defines, uses };
}

/**
 * Confere um conjunto de arquivos: [{ rel, text, ext }], com `rel` relativo a src/ e "/" como separador.
 * Variáveis definidas em .css valem para todos; as de um componente, só para ele.
 * Devolve as mensagens no formato "arquivo:linha  problema".
 */
export function checkFiles(files, { tokensFile = 'styles/tokens.css' } = {}) {
  const results = files.map((f) => ({ ...f, ...analyzeFile({ text: f.text, ext: f.ext, isTokens: f.rel === tokensFile }) }));
  const globals = new Set();
  for (const r of results) if (r.ext === '.css') for (const name of r.defines) globals.add(name);

  const errors = [];
  for (const r of results) {
    for (const p of r.problems) errors.push(`${r.rel}:${p.line}  ${p.message}`);
    for (const u of r.uses) {
      if (u.fallback || EXTERNAL_VARS.test(u.name) || globals.has(u.name) || r.defines.has(u.name)) continue;
      errors.push(
        `${r.rel}:${u.line}  var(${u.name}) não está definido: defina em src/styles/tokens.css, no próprio arquivo, ou dê um valor de reserva, var(${u.name}, valor)`,
      );
    }
  }
  return errors.sort((a, b) => {
    const [fa, la] = a.split(/:(\d+)\s/);
    const [fb, lb] = b.split(/:(\d+)\s/);
    return fa === fb ? Number(la) - Number(lb) : fa < fb ? -1 : 1;
  });
}

/** Extensões conferidas. .ts fica de fora: não há estilo em .ts neste site. */
export const CHECKED_EXTENSIONS = ['.astro', '.css', '.md', '.mdx'];
