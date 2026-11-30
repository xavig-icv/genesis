// The chain's rule, corrected (exploratory): a diagnosis, run before the note through previ/executa.sh (never on a pilot branch). It builds
// one test world of prova.mjs again (auditor 1's B, the control: the variant written at 36 cells at epoch 30) and prints, for the cells
// asked for, the whole chain: every hop with its point, its material and its holders, and the end.
//
//   node fase2/resultats/arrelament/regla-corregida/previ/diag.mjs CELL...
import { PROGRAM_SIZE, OPCODES } from '../../../../../fase1/bff.js';
import { makeRng } from '../../../../../fase1/soup.js';
import { CarrierIndex } from '../../registre-copies/traca.mjs';
import { createWorld, createReplayer } from '../mon2.mjs';
import { createHeritability, createHistory, chain } from '../cadena2.mjs';

const P = PROGRAM_SIZE;
const R1 = Uint8Array.from([140,221,0,221,20,164,126,32,105,126,78,173,241,242,207,220,199,45,213,101,52,91,155,79,44,60,2,125,93,71,65,217,65,5,71,141,93,141,15,5,65,217,15,71,93,125,2,60,44,79,155,91,52,101,213,45,0,0,62,82,0,77,77,0]);
const INSTR = new Set([...OPCODES].map((c) => c.charCodeAt(0)));
const R2 = R1.map((b) => { if (b === 0 || INSTR.has(b)) return b; let v = b; do { v = (v + 1) & 255; } while (v === 0 || INSTR.has(v) || v === b); return v; });
const her = createHeritability();
const testSoup = (W, H, seed) => { const r = makeRng(seed, 'v2'); return Uint8Array.from({ length: W * H * P }, () => (r() * 256) | 0); };
const plantAt = (cells, prog) => cells.flatMap((c) => Array.from(prog, (v, j) => [c * P + j, v]));
const ixOf = (...progs) => { const ix = new CarrierIndex(); progs.forEach((p, i) => ix.add([p], i + 1)); return ix; };
const block = (Z, k, W) => Array.from({ length: k * k }, (_, i) => Z + ((i / k) | 0) * W + (i % k));

const W = 64, H = 64, E = 300, seed = 3500000404, T = 30, X = 64 * 32 + 20, cells = block(X + 20, 6, W);
const onlyR1 = ixOf(R1), both = ixOf(R1, R2);
const soup = testSoup(W, H, seed);
const world = createWorld({ soup, width: W, height: H, radius: 2, mutation: 0, seed: seed + 1, inject: (e) => (e === 10 ? plantAt([X], R1) : e === T ? plantAt(cells, R2) : null) });
const cps = new Map([[0, world.checkpoint()]]);
for (let e = 1; e <= E; e++) { world.step(); if (e % 50 === 0) cps.set(e, world.checkpoint()); }
const { replay } = createReplayer(world, cps);
const h = createHistory({ replay, width: W, height: H, radius: 4, step: 50 });
const hex = (a) => Buffer.from(a).toString('hex');
for (const c of process.argv.slice(2).map(Number)) {
  console.log(`cell ${c} at ${E}: carries R1 ${both.bits(soup, c * P) & 1 ? 'yes' : 'no'}, R2 ${both.bits(soup, c * P) & 2 ? 'yes' : 'no'}`);
  const ch = chain(h, her, { cell: c, e: E, ph: 'I' }, 0, onlyR1);
  for (const x of ch.hops) {
    console.log(`  hop: cell ${x.cell}, step ${x.step} at ${x.epoch}, ${x.kind}, entered ${x.entered}, point ${x.point.e}${x.point.ph}; H ${x.material.H}, N ${x.material.N} (start ${x.material.start}, mutation ${x.material.mutation}), maxHops ${x.material.maxHops}; to ${x.to}@${x.toEpoch}${x.toPhase}`);
    console.log(`       holders: ${x.material.sources.map((s) => `${s.cell}@${s.e}${s.ph}:${s.n}`).join(' ')}`);
  }
  const { hops, ...end } = ch;
  console.log(`  end: ${JSON.stringify(end)}`);
  if (end.state) {
    const s = Buffer.from(end.state, 'hex');
    console.log(`  end state vs R1: ${[...s].map((v, j) => (v === R1[j] ? '.' : 'x')).join('')}`);
    console.log(`  end state vs R2: ${[...s].map((v, j) => (v === R2[j] ? '.' : 'x')).join('')}`);
  }
  // the head's own history: the states at a few points
  for (const e of [E, 250, 200, 197, 150, 100, 81, 80, 50, 30, 29]) {
    const s = h.state(c, e, 'I', 0);
    console.log(`  ${c}@${e}I heritable ${her(s) ? 'yes' : 'no'}; bits ${both.bits(s, 0)}; ${hex(s).slice(0, 32)}…`);
  }
}
