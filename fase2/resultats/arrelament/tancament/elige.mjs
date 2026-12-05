// The instrument, closed (exploratory; the note, README.md): the window rule (AUD-248), chosen on the test worlds by the rule the note
// fixed before, from one run. The chains of the worlds where a lineage is detected before (entry 32's d, auditor 1's A, B with the variant
// and B with R22, as ../herencia/prova.mjs builds them, with their seeds) are made once with entry 32's rule (16 of 16), and every look at a
// window is logged with the most bytes of a window found among the bytes looked at (cadena4.mjs). A looser rule (15, 14, 13 or 12 of 16)
// changes nothing before its first such look with that many bytes or more, where the chain would end as an earlier lineage: so each rule's
// ends are known from the one run, exactly.
//
// The rule fixed before (the note): among the rules under which no chain of A, of B with the variant or of B with R22 ends at the earlier
// lineage (they do not descend from it), the one under which the fewest chains of d end at the replicator's planting (its lineage missed:
// entry 32 had 3 of 150 there, that only the origin rule gives back to it); a tie, the larger number (the stricter rule). It writes the rule
// chosen to tria.json, which prova2.mjs and relectura.mjs read.
//
//   node fase2/resultats/arrelament/tancament/elige.mjs [--short] > fase2/resultats/arrelament/tancament/elige-sortida.txt
//
// --short: 8 chains a world, and no tria.json (the short test before the long run)
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { PROGRAM_SIZE, OPCODES } from '../../../../fase1/bff.js';
import { makeRng } from '../../../../fase1/soup.js';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { ROOT } from '../registre-copies/dades.mjs';
import { createWorld, createReplayer } from '../regla-corregida/mon2.mjs';
import { createHeritability, createHistory, createRawTest, createCarries, chain } from './cadena4.mjs';
import { OLD, CANDIDATES, TRIA } from './comu.mjs';

const P = PROGRAM_SIZE;
const out = (s = '') => console.log(s);
const R1 = Uint8Array.from([140,221,0,221,20,164,126,32,105,126,78,173,241,242,207,220,199,45,213,101,52,91,155,79,44,60,2,125,93,71,65,217,65,5,71,141,93,141,15,5,65,217,15,71,93,125,2,60,44,79,155,91,52,101,213,45,0,0,62,82,0,77,77,0]);
const INSTR = new Set([...OPCODES].map((c) => c.charCodeAt(0)));
const R2 = R1.map((b) => { if (b === 0 || INSTR.has(b)) return b; let v = b; do { v = (v + 1) & 255; } while (v === 0 || INSTR.has(v) || v === b); return v; });
const OLDREC = gunzipSync(readFileSync(join(ROOT, OLD, 'registres/7037-shuffle-all-natural.jsonl.gz'))).toString().trim().split('\n').map((l) => JSON.parse(l));
const R22 = Uint8Array.from(OLDREC.find((l) => l.type === 'appearance' && l.id === '11000:1').cells[0].chain.hops.at(-1).states.partnerBefore.match(/../g), (x) => parseInt(x, 16));
const her = createHeritability();
const raw = createRawTest();
const carries = createCarries(raw);
const t0 = Date.now();
const SHORT = process.argv.includes('--short');
if (process.argv.slice(2).some((a) => a !== '--short')) { console.error('usage: node elige.mjs [--short]'); process.exit(2); }
out(`The instrument, closed: the window rule, chosen on the test worlds (exploratory). The code: ${codeVersion()}, ${process.version}.`);
out(`The rules tried: ${CANDIDATES.map((c) => `${c} of 16`).join(', ')}; the run, with 16 of 16 (entry 32's), every look at a window logged.${SHORT ? ' THE SHORT TEST: 8 chains a world, no tria.json.' : ''}`);

const testSoup = (W, H, seed) => { const r = makeRng(seed, 'v2'); return Uint8Array.from({ length: W * H * P }, () => (r() * 256) | 0); };
const plantAt = (cells, prog) => cells.flatMap((c) => Array.from(prog, (v, j) => [c * P + j, v]));
const ixOf = (...progs) => { const ix = new CarrierIndex(); progs.forEach((p, i) => ix.add([p], i + 1)); return ix; };
const block = (Z, k, W) => Array.from({ length: k * k }, (_, i) => Z + ((i / k) | 0) * W + (i % k));

// The chains of one test world, as ../herencia/prova.mjs's testChains, with each chain's looks at a window logged
function testChains({ W, H, seed, E, w0, inject, earlier, mutation = 0, heads: pickHeads, limit = SHORT ? 8 : 150 }) {
  const soup = testSoup(W, H, seed);
  const world = createWorld({ soup, width: W, height: H, radius: 2, mutation, seed: seed + 1, inject: inject ? (e) => inject(e, soup) : null });
  const cps = new Map();
  if (w0 === 0) cps.set(0, world.checkpoint());
  for (let e = 1; e <= E; e++) { world.step(); if (e >= w0 && (e - w0) % 50 === 0) cps.set(e, world.checkpoint()); }
  const atE = soup.slice();
  const cand = pickHeads ? pickHeads(atE) : Array.from({ length: W * H }, (_, c) => c);
  let heads = cand.filter((c) => her(atE.subarray(c * P, c * P + P)));
  const all = heads.length;
  if (heads.length > limit) { const r = makeRng(seed + 7, 'v2'), a = heads.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; const x = a[i]; a[i] = a[j]; a[j] = x; } heads = a.slice(0, limit).sort((x, y) => x - y); }
  const { replay } = createReplayer(world, cps);
  const h = createHistory({ replay, width: W, height: H, radius: 4, step: 50 });
  const t1 = Date.now();
  const chains = heads.map((c) => { const looks = []; const ch = chain(h, her, carries, { cell: c, e: E, ph: 'I' }, w0, earlier, { winMin: 16, log: (x) => looks.push(x) }); return { appearanceCell: c, looks, ...ch }; });
  out(`      (${heads.length} chains of ${all} heritable cells; ${((Date.now() - t1) / 1000).toFixed(0)} s; ${chains.reduce((s, ch) => s + ch.looks.length, 0)} looks at a window)`);
  h.clear(); her.clear(); carries.clear();
  return chains;
}
// a chain's end under the rule of `min` bytes: the first look with that many or more, else its end as made
const endUnder = (ch, min) => { const i = ch.looks.findIndex((x) => x.cover >= min); return i < 0 ? { end: ch.end, cell: ch.cell, epoch: ch.epoch, step: ch.step } : { end: 'earlier lineage', where: ch.looks[i].where, hop: ch.looks[i].hop }; };

const worlds = [];
{
  const W = 64, H = 64, X = 64 * 20 + 40;
  out('   d. the replicator, a lineage detected before (entry 32\'s d)');
  const chains = testChains({ W, H, seed: 3500000304, E: 200, w0: 0, earlier: ixOf(R1), inject: (e) => (e === 10 ? plantAt([X], R1) : null) });
  worlds.push({ name: 'd', kind: 'd', chains, planting: (x) => x.end === 'birth' && x.cell === X && x.epoch === 10 && x.step === 'mutation' });
}
const onlyR1 = ixOf(R1), both = ixOf(R1, R2);
const r2Heads = (s) => Array.from({ length: 64 * 64 }, (_, c) => c).filter((c) => both.bits(s, c * P) === 2);
for (const [name, mutation, E, seed] of [['no mutations, 200 epochs', 0, 200, 3500000307], ['the pilot\'s mutations (0.00024), 400 epochs', 0.00024, 400, 3500000307], ['the pilot\'s mutations, 400 epochs, another seed', 0.00024, 400, 3500000317]]) {
  const W = 64, H = 64, X = 64 * 32 + 24, Y = 64 * 32 + 40;
  out(`   A (auditor 1), ${name}`);
  const chains = testChains({ W, H, seed, E, w0: 0, mutation, earlier: onlyR1, inject: (e) => (e === 10 ? [...plantAt([X], R2), ...plantAt([Y], R1)] : null), heads: r2Heads });
  worlds.push({ name: `A, ${name}`, kind: 'not', chains });
}
const bCases = (prog) => {
  const ix = ixOf(R1, prog);
  const heads = (s) => Array.from({ length: 64 * 64 }, (_, c) => c).filter((c) => ix.bits(s, c * P) === 2);
  return [
    ['no mutations; 4 cells (2 × 2) beside the replicator\'s planting, at epoch 150', 0, 3500000401, 3, 2, 150],
    ['no mutations; 4 cells far from it, at 150', 0, 3500000402, 20, 2, 150],
    ['the pilot\'s mutations; 4 cells beside, at 150', 0.00024, 3500000403, 3, 2, 150],
    ['no mutations; 36 cells (6 × 6) far, at 150, when the replicator is there', 0, 3500000404, 20, 6, 150],
    ['the control: the same 36 cells, at 30, before the replicator reaches them', 0, 3500000404, 20, 6, 30],
  ].map((c) => [...c, heads]);
};
for (const [label, prog] of [['B (auditor 1), the variant', R2], ['B with R22 written instead of the variant', R22]]) {
  for (const [name, mutation, seed, dx, k, Tw, heads] of bCases(prog)) {
    const W = 64, H = 64, X = 64 * 32 + 20, cells = block(X + dx, k, W);
    out(`   ${label}, ${name}`);
    const chains = testChains({ W, H, seed, E: 300, w0: 0, mutation, earlier: onlyR1, heads, inject: (e) => (e === 10 ? plantAt([X], R1) : e === Tw ? plantAt(cells, prog) : null) });
    worlds.push({ name: `${label}, ${name}`, kind: 'not', chains });
  }
}

out('\nUnder each rule (the ends of the same chains):');
const table = CANDIDATES.map((min) => {
  const row = { winMin: min, falseEnds: 0, dLost: 0, dEarlier: 0, dOther: 0, hops: 0, worlds: [] };
  for (const w of worlds) {
    const e = w.chains.map((ch) => endUnder(ch, min));
    row.hops += w.chains.reduce((s, ch, i) => s + (e[i].hop ?? ch.hops.length), 0);
    if (w.kind === 'd') {
      row.dEarlier = e.filter((x) => x.end === 'earlier lineage').length;
      row.dLost = e.filter((x) => x.end !== 'earlier lineage' && w.planting(x)).length;
      row.dOther = e.length - row.dEarlier - row.dLost;
    } else {
      const f = e.filter((x) => x.end === 'earlier lineage').length;
      row.falseEnds += f;
      row.worlds.push({ name: w.name, chains: e.length, earlier: f });
    }
  }
  out(`   ${min} of 16: d, of ${worlds[0].chains.length} chains, ${row.dEarlier} at the earlier lineage, ${row.dLost} at the planting (the lineage missed), ${row.dOther} elsewhere; A and B, chains at the earlier lineage (they do not descend from it): ${row.falseEnds}${row.falseEnds ? ` (${row.worlds.filter((x) => x.earlier).map((x) => `${x.name}: ${x.earlier} of ${x.chains}`).join('; ')})` : ''}; hops, all worlds: ${row.hops}`);
  return row;
});
const ok = table.filter((r) => r.falseEnds === 0);
const best = ok.length ? ok.reduce((a, b) => (b.dLost < a.dLost || (b.dLost === a.dLost && b.winMin > a.winMin) ? b : a)) : table[0];
out(`\nThe rule chosen (the fewest chains of d at the planting among the rules with no chain of A or B at the earlier lineage; a tie, the larger number): ${best.winMin} of 16${ok.length ? '' : ' (no rule passes: entry 32\'s stays)'}.`);
if (!SHORT) writeFileSync(join(ROOT, TRIA), JSON.stringify({ winMin: best.winMin, code: codeVersion(), node: process.version, table: table.map(({ worlds: w, ...r }) => r) }, null, 2) + '\n');
out(`${SHORT ? 'tria.json not written (the short test).' : 'tria.json written.'} (${raw.tests()} census tests of kept and inert bytes, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
