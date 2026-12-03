// Tests of the paper's script (eines/article.mjs): its exact tests against known values, its readers of the pilot's output against
// lines built by hand, and its figures against the series' decision (the counts of established branches) and against the files kept in
// docs/paper/figures (the same bytes: the figures are made again by the script, never by hand). Run: node test/article.mjs
import assert from 'assert';
import { mkdtempSync, readFileSync, rmSync, readdirSync } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { fisher, powerGivenTotal, powerPoisson, pilotEstablishments, pilotRates } from '../eines/article.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const tests = {
  'Fisher\'s exact test, two-sided: a symmetric table gives 1, and 15 of 60 against 7 of 60 gives 0.0972': () => {
    assert.ok(Math.abs(fisher(5, 10, 5, 10) - 1) < 1e-12);
    assert.strictEqual(fisher(15, 60, 7, 60).toFixed(4), '0.0972');
    assert.strictEqual(fisher(15, 60, 7, 60).toFixed(10), fisher(7, 60, 15, 60).toFixed(10));
  },
  'the power conditional on the total: 11 gives 0.075 (only 10 or 11 of 11 reject), and 72 is the smallest total with 80%': () => {
    assert.strictEqual(powerGivenTotal(11).toFixed(3), '0.075');
    assert.ok(powerGivenTotal(72) >= 0.8);
    for (let n = 2; n < 72; n++) assert.ok(powerGivenTotal(n) < 0.8, `total ${n}`);
  },
  'the unconditional Poisson power: 0.199 for 5.5 and 11, 0.802 for 25 and 50 (auditor 2\'s numbers, audit 49)': () => {
    assert.strictEqual(powerPoisson(5.5).toFixed(3), '0.199');
    assert.strictEqual(powerPoisson(25).toFixed(3), '0.802');
  },
  'the readers of the pilot\'s output: the three soups in order, or an error': () => {
    const t = '   continue     x; 15 establiments de 60\n   shuffle-all  x; 15 establiments de 60\n   reinit       x; 7 establiments de 60\n';
    assert.deepStrictEqual(pilotEstablishments(t).reinit, { soup: 'reinit', k: 7, n: 60 });
    assert.throws(() => pilotEstablishments(t.split('\n').slice(0, 2).join('\n')));
    const r = '   G1       0.03 [0.01, 0.05] n=240   0.06 [0.03, 0.09] n=240   0.12 [0.07, 0.17] n=240\n   G1x9     0.10 [0.06, 0.14] n=240   0.32 [0.26, 0.38] n=240   0.65 [0.60, 0.70] n=240   0.08 [0.04, 0.13] n=120\n   G4       0.21 [0.16, 0.26] n=240   0.18 [0.13, 0.23] n=240   0.19 [0.14, 0.25] n=240\n';
    const rows = pilotRates(r);
    assert.deepStrictEqual(rows.G1x9.reinit, { p: 0.65, lo: 0.6, hi: 0.7, n: 240 });
    assert.throws(() => pilotRates(r.replace(/^ {3}G4.*$/m, '')));
  },
  'the figures, made again: the counts of the decision, and the bytes of the files kept': () => {
    const dir = mkdtempSync(join(tmpdir(), 'article-'));
    try {
      execFileSync(process.execPath, [join(root, 'eines/article.mjs'), 'figures', dir], { cwd: root });
      const f2 = readFileSync(join(dir, 'fig2-establishment.svg'), 'utf8');
      for (const s of ['64 of 300', '82 of 300', '40 of 300']) assert.ok(f2.includes(s), s);
      assert.ok(readFileSync(join(dir, 'fig3-taking-root.svg'), 'utf8').includes('G1 × 9'));
      const kept = join(root, 'docs/paper/figures');
      for (const f of readdirSync(dir)) assert.strictEqual(readFileSync(join(dir, f), 'utf8'), readFileSync(join(kept, f), 'utf8'), f);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  },
};
let failed = 0;
for (const [name, fn] of Object.entries(tests)) {
  try { fn(); console.log(`  ok   ${name}`); } catch (e) { failed++; console.log(`  FAIL ${name}\n       ${e.message}`); }
}
console.log(failed ? `${failed} tests failed` : 'All the tests passed');
process.exit(failed ? 1 : 0);
