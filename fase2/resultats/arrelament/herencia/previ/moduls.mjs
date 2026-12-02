// The instrument, decided by heredity (exploratory): the modules the note's scripts import, followed through their own imports and
// re-exports, as paths from the repository's root, one per line (the note's own files included). For previ/executa.sh: the exploration
// lane hashes them all (the agreement of the three at audit 46). It follows `import ... from`, `import '...'` and `export ... from`: the
// registry of the last note missed a module that was only re-exported (AUD-246, audit 48).
//
//   node fase2/resultats/arrelament/herencia/previ/moduls.mjs
import { readFileSync, readdirSync, existsSync } from 'fs';
import { join, dirname, resolve, relative } from 'path';
import { fileURLToPath } from 'url';

const here = dirname(fileURLToPath(import.meta.url));
const note = resolve(here, '..');
const root = resolve(note, '..', '..', '..', '..');
const seen = new Set();
const todo = [];
for (const d of [note, here]) for (const f of readdirSync(d)) if (f.endsWith('.mjs')) todo.push(join(d, f));
const patterns = [/^\s*import\s[^'"]*['"](\.{1,2}\/[^'"]+)['"]/gm, /^\s*export\s[^'";]*\sfrom\s*['"](\.{1,2}\/[^'"]+)['"]/gm];
while (todo.length) {
  const f = todo.pop();
  if (seen.has(f)) continue;
  seen.add(f);
  const text = readFileSync(f, 'utf8');
  for (const re of patterns) for (const m of text.matchAll(re)) {
    const g = resolve(dirname(f), m[1]);
    if (!existsSync(g)) throw new Error(`moduls: ${relative(root, f)} imports ${m[1]}, which is not there`);
    todo.push(g);
  }
}
console.log([...seen].map((f) => relative(root, f).split('\\').join('/')).sort().join('\n'));
