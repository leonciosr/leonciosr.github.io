// Lógica pura do check de referências do AGENTS.md (scripts/check-context-refs.mjs).
// O arquivo de instruções dos agentes cita caminhos, comandos e listas de componentes;
// quando o código muda e a linha não, o agente passa a seguir uma instrução falsa.
// Aqui não há acesso a disco: o script entrega o texto e o retrato do repositório.

/** Trecho em crase que parece caminho de arquivo ou pasta (sem espaço, padrão <...> nem glob). */
export function isPathRef(token) {
  if (/[\s<>*?[\]{}()=:,;"'`|\\]/.test(token)) return false; // espaço, padrão, glob, código
  if (token.startsWith('/')) return false; // rota do site (/blog/...), não arquivo
  if (/^\.[a-z]/i.test(token) && !token.includes('/')) return false; // classe CSS (.prose) ou extensão (.md)
  if (token.includes('/')) return /[a-z0-9]/i.test(token);
  return /^[\w.-]*\w\.[a-z][a-z0-9]{0,4}$/i.test(token); // nome de arquivo com extensão (tokens.css)
}

/**
 * Uma referência existe se algum caminho do repositório termina nela, segmento a segmento.
 * Assim `src/lib/nav.ts` precisa existir a partir da raiz, e `tokens.css` ou `ui/`
 * (citados no contexto de uma pasta) precisam existir em algum lugar.
 * `paths`: caminhos relativos à raiz, com "/"; pastas terminam em "/".
 */
export function refExists(ref, paths) {
  const r = ref.replace(/^\.\//, '');
  const wantsDir = r.endsWith('/');
  return paths.some((p) => {
    if (wantsDir ? !p.endsWith('/') : p.endsWith('/')) return false;
    return p === r || p.endsWith('/' + r);
  });
}

/** Entradas simples do .gitignore (sem glob nem negação), sem a barra final. */
export function ignoredRoots(gitignore) {
  return gitignore
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('!') && !/[*?[\]\\]/.test(l))
    .map((l) => l.replace(/^\//, '').replace(/\/$/, ''));
}

const lineOf = (text, index) => text.slice(0, index).split('\n').length;

/**
 * Confere o texto de um arquivo de instruções.
 * - paths: retrato do repositório (veja refExists);
 * - scripts: o objeto "scripts" do package.json;
 * - ignored: pastas e arquivos locais, fora do Git (não existem na CI, então não são conferidos);
 * - listDir(dir): nomes dos arquivos de uma pasta, ou null se ela não existe.
 * Devolve mensagens "arquivo:linha  problema: o que corrigir".
 */
export function checkContextRefs({ file = 'AGENTS.md', text, paths, scripts = {}, ignored = [], listDir = () => null }) {
  const errors = [];
  const report = (index, message) => errors.push({ line: lineOf(text, index), message });

  // 1. Caminhos entre crases.
  for (const m of text.matchAll(/`([^`\n]+)`/g)) {
    const ref = m[1].trim();
    if (!isPathRef(ref)) continue;
    const root = ref.replace(/^\.\//, '').split('/')[0];
    if (ignored.includes(root) || ignored.includes(ref.replace(/\/$/, ''))) continue;
    if (!refExists(ref, paths)) {
      report(m.index, `cita "${ref}", que não existe no repositório: corrija o caminho ou apague a referência`);
    }
  }

  // 2. Comandos npm contra os scripts do package.json.
  for (const m of text.matchAll(/\bnpm (?:run(?:-script)? ([\w:.-]+)|(test|start)\b)/g)) {
    const name = m[1] ?? m[2];
    if (!Object.hasOwn(scripts, name)) {
      report(m.index, `cita "${m[0]}", mas o package.json não tem o script "${name}": corrija o comando ou crie o script`);
    }
  }

  // 3. Lista de nomes entre parênteses logo depois de uma pasta citada, como
  //    "`src/components/ui/` (Button, Card, ...)": confere com os arquivos da pasta, nos dois sentidos.
  for (const m of text.matchAll(/`([^`\s<*]+\/)`[^()\n]*\(([^)\n]*)\)/g)) {
    const [, dir, list] = m;
    const listed = list.split(',').map((s) => s.trim()).filter((s) => /^[A-Z]\w*$/.test(s));
    if (listed.length < 3) continue; // só é lista de componentes se tiver vários nomes
    const entries = listDir(dir);
    if (!entries) continue; // pasta inexistente já foi acusada na checagem 1
    const names = entries.map((f) => f.replace(/\.[^.]+$/, '')).filter((n) => /^[A-Z]/.test(n));
    for (const name of listed) {
      if (!names.includes(name)) report(m.index, `a lista de ${dir} cita "${name}", que não está na pasta: tire da lista ou corrija o nome`);
    }
    for (const name of names) {
      if (!listed.includes(name)) report(m.index, `${dir} tem "${name}", que a lista não cita: acrescente à lista`);
    }
  }

  return errors.sort((a, b) => a.line - b.line).map((e) => `${file}:${e.line}  ${e.message}`);
}
