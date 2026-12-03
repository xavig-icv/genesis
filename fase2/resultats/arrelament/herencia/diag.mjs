// The instrument, decided by heredity (exploratory; the note, README.md): a diagnosis run before the note (previ/), not part of it.
//
//   node fase2/resultats/arrelament/herencia/diag.mjs [memory | prova4 | heads | holders]
//
// prova-1 found two things in its test worlds: a few chains end 'assembled' in worlds with no mutations (where every heritable cell
// descends from the planting), and the memory grew to the heap's limit. This builds two of those test worlds again (a and b of prova.mjs,
// the same constructions and seeds), and for each chain that ends 'assembled' prints which bytes of the group not from heritable holders
// the heredity needs (the bytes of the heritable holders with each of them added, one at a time), what they are and where they come from;
// and after each world, the memory and the sizes of the caches. Test worlds only: no world of the project is touched. With 'memory'
// (diag-2), the memory of two test worlds followed as prova.mjs follows them; with 'prova4' (diag-3), the worlds of the three checks prova-4
// failed, and for an end at an earlier lineage, where the lineage's window lies in the holder's state (it reads R22 from entry 31's record
// of 7037, as prova.mjs does); with 'heads' (diag-5), what carries the heredity of the heads prova.mjs follows in B with R22 far; with
// 'holders' (diag-6), the assembled ends prova-8 found at a holder: for each hop to a holder chosen by the heredity of its bytes, the test of
// those bytes in the state that received them (the choice) and in the holder's own state (where the walk starts).
import { readFileSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { PROGRAM_SIZE, OPCODES } from '../../../../fase1/bff.js';
import { makeRng } from '../../../../fase1/soup.js';
import { createWorld, createReplayer, ARITH } from '../regla-corregida/mon2.mjs';
import { createHeritability, createHistory, createRawTest, createCarries, trace, chain, maskFromHex } from './cadena3.mjs';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { ROOT } from '../registre-copies/dades.mjs';
import { OLD } from './comu.mjs';

const P = PROGRAM_SIZE;
const out = (s = '') => console.log(s);
const R1 = Uint8Array.from([140,221,0,221,20,164,126,32,105,126,78,173,241,242,207,220,199,45,213,101,52,91,155,79,44,60,2,125,93,71,65,217,65,5,71,141,93,141,15,5,65,217,15,71,93,125,2,60,44,79,155,91,52,101,213,45,0,0,62,82,0,77,77,0]);
const OPS = new Set([...OPCODES].map((c) => c.charCodeAt(0)));
const R2 = R1.map((b) => { if (b === 0 || OPS.has(b)) return b; let v = b; do { v = (v + 1) & 255; } while (v === 0 || OPS.has(v) || v === b); return v; });
const R22 = ['prova4', 'heads', 'holders'].includes(process.argv[2]) ? Uint8Array.from(gunzipSync(readFileSync(join(ROOT, OLD, 'registres/7037-shuffle-all-natural.jsonl.gz'))).toString().trim().split('\n').map((l) => JSON.parse(l)).find((l) => l.type === 'appearance' && l.id === '11000:1').cells[0].chain.hops.at(-1).states.partnerBefore.match(/../g), (x) => parseInt(x, 16)) : null;
const her = createHeritability();
const raw = createRawTest();
const carries = createCarries(raw);
const testSoup = (W, H, seed) => { const r = makeRng(seed, 'v2'); return Uint8Array.from({ length: W * H * P }, () => (r() * 256) | 0); };
const plantAt = (cells, prog) => cells.flatMap((c) => Array.from(prog, (v, j) => [c * P + j, v]));
const fromHex = (s) => Uint8Array.from(s.match(/../g), (x) => parseInt(x, 16));
const mem = () => { const m = process.memoryUsage(); return `heap ${(m.heapUsed / 2 ** 20).toFixed(0)} MB, external ${(m.external / 2 ** 20).toFixed(0)} MB, rss ${(m.rss / 2 ** 20).toFixed(0)} MB`; };
const t0 = Date.now();

function world({ name, W, H, seed, E, plant, cells, inject = null, earlier = null, what = null }) {
  // E is also the head's epoch
  const soup = testSoup(W, H, seed);
  const w = createWorld({ soup, width: W, height: H, radius: 2, mutation: 0, seed: seed + 1, inject: inject ? (e) => inject(e, soup) : (e) => (e === 10 ? plantAt(plant, R1) : null) });
  const cps = new Map([[0, w.checkpoint()]]);
  for (let e = 1; e <= E; e++) { w.step(); if (e % 50 === 0) cps.set(e, w.checkpoint()); }
  const { replay } = createReplayer(w, cps);
  const h = createHistory({ replay, width: W, height: H, radius: 4, step: 50 });
  out(`\n${name}: ${what ?? `the replicator planted at ${plant.join(' and ')}, epoch 10`}; the chains of cells ${cells.join(', ')} at ${E}`);
  for (const c of cells) {
    const ch = chain(h, her, carries, { cell: c, e: E, ph: 'I' }, 0, earlier);
    out(`   cell ${c}: ${ch.end}${ch.where ? ` (${ch.where}) at ${ch.cell}@${ch.epoch}${ch.phase}` : ''}${ch.kind ? ` by ${ch.kind} at ${ch.cell}@${ch.epoch} (${ch.step})` : ''}, ${ch.hops.length} hops${earlier ? `, ${ch.hops.filter((z) => z.context).length} with a holder's context${ch.hops.some((z) => z.context) ? ` (the first at ${ch.hops.find((z) => z.context).to}@${ch.hops.find((z) => z.context).toEpoch})` : ''}` : ''}`);
    if (ch.end === 'earlier lineage') contextEnd(ch, earlier, h);
    if (ch.end !== 'assembled') continue;
    const S0 = fromHex(ch.s0), Hm = maskFromHex(ch.decision.H.mask), Nm = maskFromHex(ch.decision.N.mask);
    out(`      the state followed: ${ch.s0}; own ${ch.own.mask}; H ${ch.material.H} (carries? ${ch.decision.H.k} of ${ch.decision.H.t}), N ${ch.material.N} = start ${ch.material.start}, mutation ${ch.material.mutation}, arith ${ch.material.arith} (${ch.decision.N.k} of ${ch.decision.N.t})`);
    out(`      R1 at the same positions: ${Array.from({ length: P }, (_, j) => (S0[j] === R1[j] ? '.' : 'x')).join('')}`);
    for (let j = 0; j < P; j++) {
      if (!Nm[j]) continue;
      const keep = Hm.slice(); keep[j] = 1;
      const v = carries(S0, keep);
      const { e, ph } = ch.point;
      // where the byte came from: traced again from the stop's point (own) or the entry (not own): the record says only its group
      out(`      N byte ${j}: value ${S0[j]} (R1 has ${R1[j]}); H with it: ${v.k} of ${v.t}${v.carries ? ' (carries)' : ''}`);
    }
    // the bytes of H with every N byte that the heredity needs, together
    const need = [];
    for (let j = 0; j < P; j++) if (Nm[j]) { const keep = Hm.slice(); for (let q = 0; q < P; q++) if (Nm[q] && q !== j) keep[q] = 1; if (!carries(S0, keep).carries) need.push(j); }
    out(`      N bytes without which H and the rest of N do not carry: ${need.join(', ') || 'none'}`);
    // the walk again, from the state followed to the stop, as chain() makes it, to know where each needed byte was and where it came from
    const last = ch.hops.at(-1);
    let x = last ? { e: last.toEpoch, ph: last.toPhase } : { e: E, ph: 'I' };
    const pos = Int16Array.from({ length: P }, (_, j) => j), entry = new Array(P).fill(null);
    for (;;) {
      const r = h.rec(ch.cell, x.e);
      const stepHere = x.ph === 'I' ? 'interaction' : 'mutation', eHere = x.e;
      if (x.ph === 'I') {
        if (r.partner >= 0) for (let j = 0; j < P; j++) {
          const p = pos[j]; if (p < 0) continue;
          const tag = r.prov[p] & ~ARITH & 127, own = r.half === 0 ? tag < P : tag >= P, src = own ? r.M[tag % P] : r.Pm[tag % P];
          if (r.I[p] !== src) { entry[j] = { made: 'arith', at: p, value: r.I[p], src }; pos[j] = -1; }
          else if (own) pos[j] = tag % P;
          else { entry[j] = { x: r.partner, j: tag % P, e: x.e }; pos[j] = -1; }
        }
        x = { e: x.e, ph: 'M' };
      } else {
        for (let j = 0; j < P; j++) if (pos[j] >= 0 && r.mut.includes(pos[j])) { entry[j] = { made: 'mutation' }; pos[j] = -1; }
        x = { e: x.e - 1, ph: 'I' };
      }
      if (eHere === ch.epoch && stepHere === ch.step) break;
    }
    for (const j of need) {
      const tr = pos[j] >= 0 ? trace(h, her, ch.cell, pos[j], x.e, x.ph, 0, 0) : entry[j].made ? entry[j] : trace(h, her, entry[j].x, entry[j].j, entry[j].e, 'M', 0, 1);
      out(`      byte ${j}: ${pos[j] >= 0 ? `the cell's own, at ${pos[j]} before the step` : entry[j].made ? 'made at the step' : `entered at the step from cell ${entry[j].x}, its byte ${entry[j].j}`}; traced: ${JSON.stringify(tr)}`);
      if (pos[j] >= 0) {
        // independent of the trace: the cell's states from the window's start to the stop (heritable at any of them?), and its byte at
        // that position at each (the same value all along?)
        let ever = false, sameAll = true;
        const v0 = h.state(ch.cell, 0, 'I', 0)[pos[j]];
        // the points up to the stop's, which is the state before the step (diag-3 took one point more: the state after the step, heritable)
        for (let e2 = 0; e2 <= x.e; e2++) for (const ph2 of ['M', 'I']) { if (e2 === 0 && ph2 === 'M') continue; if (e2 === x.e && ph2 === 'I' && x.ph === 'M') continue; const s2 = h.state(ch.cell, e2, ph2, 0); if (her(s2)) ever = true; if (s2[pos[j]] !== v0) sameAll = false; }
        out(`         the cell from the window's start to the stop: heritable at some point? ${ever}; its byte ${pos[j]} at the start ${v0}, the same at every point? ${sameAll}`);
      }
    }
  }
  out(`   after the world: ${mem()}; census tests of states ${her.tests()}, of kept and inert bytes ${raw.tests()}; history records kept ${h.kept()}; ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

// an earlier lineage's end: the holder's state against R1 and R22 position by position, the bytes given, and where the windows lie
function contextEnd(ch, earlier, h) {
  const S = fromHex(ch.state), held = maskFromHex(ch.held);
  out(`      the state there: ${ch.state}`);
  out(`      R1 at its positions:  ${Array.from(S, (v, j) => (v === R1[j] ? '.' : 'x')).join('')}`);
  if (R22) out(`      R22 at its positions: ${Array.from(S, (v, j) => (v === R22[j] ? '.' : 'x')).join('')}`);
  out(`      the bytes given:      ${Array.from(held, (v) => (v ? 'g' : '-')).join('')}`);
  out(`      windows of the lineage detected before (bit 1) at: ${earlier.windowsOf(S, 0, 1).join(', ') || 'none'}; heritable there? ${her(S)}`);
  const last = ch.hops.at(-1);
  if (last) out(`      the last hop: ${last.kind}@${last.epoch} from ${last.cell}; s0 against R22: ${Array.from(fromHex(last.s0), (v, j) => (R22 && v === R22[j] ? '.' : 'x')).join('')}; R1: ${Array.from(fromHex(last.s0), (v, j) => (v === R1[j] ? '.' : 'x')).join('')}`);
}

if (!['memory', 'prova4', 'heads', 'holders'].includes(process.argv[2])) {
world({ name: 'a', W: 64, H: 64, seed: 3500000301, E: 200, plant: [64 * 20 + 20], cells: [722] });
world({ name: 'b', W: 384, H: 32, seed: 3500000302, E: 150, plant: [16 * 384 + 48, 16 * 384 + 336], cells: [8103] });
if (global.gc) { global.gc(); out(`\nafter a collection: ${mem()}`); }
}

// prova4 (diag-3, and diag-4 with the stop's points right and the holder's context noted on the hop, not an end): the three checks prova-4 failed, their worlds built again (prova.mjs's constructions and seeds): g (the variant beside
// the replicator: one carrier of the replicator assembled), j (two plantings side by side: one assembled), and B with R22 written at 36
// cells far (85 of 150 chains ended at an earlier lineage of a holder's context)
if (process.argv[2] === 'prova4') {
  world({ name: 'g', W: 64, H: 64, seed: 3500000307, E: 200, cells: [3880], what: 'the variant at 2072 and the replicator at 2088, epoch 10',
    inject: (e) => (e === 10 ? [...plantAt([64 * 32 + 24], R2), ...plantAt([64 * 32 + 40], R1)] : null) });
  world({ name: 'j', W: 64, H: 64, seed: 3600000310, E: 200, cells: [1136], plant: [64 * 32 + 26, 64 * 32 + 38] });
  const X = 64 * 32 + 20, cells = Array.from({ length: 36 }, (_, i) => X + 20 + ((i / 6) | 0) * 64 + (i % 6));
  const onlyR1 = new CarrierIndex(); onlyR1.add([R1], 1);
  world({ name: 'B with R22, 36 cells far', W: 64, H: 64, seed: 3500000404, E: 300, cells: [10, 289, 408], earlier: onlyR1,
    what: 'the replicator planted at 2068, epoch 10, R22 written at 36 cells far at 150, the replicator a lineage detected before',
    inject: (e) => (e === 10 ? plantAt([X], R1) : e === 150 ? plantAt(cells, R22) : null) });
}

// heads (diag-5): B with R22 written at 36 cells far, the 150 heads prova.mjs follows (cells with a window of R22 and none of R1, heritable),
// and what carries each one's heredity: the replicator copies itself backwards (its byte g to the partner's 62 - g), so a cell of its family
// can hold no window of R1 at all. For each head, the best alignment (a cyclic shift, forwards or mirrored) of R22 and of R1, the positions
// that match there, and whether those positions alone carry the head's heredity (the heredity test of kept and inert bytes).
if (process.argv[2] === 'heads') {
  const W = 64, H = 64, seed = 3500000404, E = 300, X = 64 * 32 + 20, cells = Array.from({ length: 36 }, (_, i) => X + 20 + ((i / 6) | 0) * 64 + (i % 6));
  const soup = testSoup(W, H, seed);
  const w = createWorld({ soup, width: W, height: H, radius: 2, mutation: 0, seed: seed + 1, inject: (e) => (e === 10 ? plantAt([X], R1) : e === 150 ? plantAt(cells, R22) : null) });
  for (let e = 1; e <= E; e++) w.step();
  const ix = new CarrierIndex(); ix.add([R1], 1); ix.add([R22], 2);
  let heads = Array.from({ length: W * H }, (_, c) => c).filter((c) => ix.bits(soup, c * P) === 2 && her(soup.subarray(c * P, c * P + P)));
  const all = heads.length;
  { const r = makeRng(seed + 7, 'v2'), a = heads.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; const x = a[i]; a[i] = a[j]; a[j] = x; } heads = a.slice(0, 150).sort((x, y) => x - y); }
  const mirror = (Q) => Uint8Array.from({ length: P }, (_, j) => Q[(P + 62 - j) % P]);
  const best = (S, fam) => {
    let b = { n: -1 };
    for (const [name, Q] of fam) for (let d = 0; d < P; d++) { let n = 0; for (let j = 0; j < P; j++) if (S[j] === Q[(j + d) % P]) n++; if (n > b.n) b = { n, name, d, mask: Uint8Array.from({ length: P }, (_, j) => (S[j] === Q[(j + d) % P] ? 1 : 0)) }; }
    return b;
  };
  const fam1 = [['R1', R1], ['R1 mirrored', mirror(R1)]], fam22 = [['R22', R22], ['R22 mirrored', mirror(R22)]];
  const tally = new Map();
  out(`\nB with R22, 36 cells far: ${all} heritable cells at ${E} with a window of R22 and none of R1; the ${heads.length} prova.mjs follows`);
  for (const c of heads) {
    const S = soup.slice(c * P, c * P + P);
    const a = best(S, fam22), b = best(S, fam1);
    const ca = carries(S, a.mask), cb = carries(S, b.mask);
    const k = `${ca.carries ? 'R22\'s bytes carry it' : 'R22\'s bytes do not'}, ${cb.carries ? 'R1\'s bytes carry it' : 'R1\'s bytes do not'}`;
    tally.set(k, (tally.get(k) ?? 0) + 1);
    if ([10, 289, 408].includes(c)) out(`   cell ${c}: R22 best ${a.name} shift ${a.d}, ${a.n} bytes (${ca.k} of ${ca.t}); R1 best ${b.name} shift ${b.d}, ${b.n} bytes (${cb.k} of ${cb.t})`);
  }
  out(`   the ${heads.length} heads: ${[...tally].map(([k, n]) => `${k}: ${n}`).join('; ')}`);
  out(`   ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

// memory (diag-2): two of prova.mjs's test worlds, each with 150 chains as prova.mjs follows them, and the memory after each world, before
// and after a collection (whether something stays from one world to the next)
if (process.argv[2] === 'memory') {
  const follow = ({ name, W, H, seed, E, w0, plant, at, limit = 150 }) => {
    const soup = testSoup(W, H, seed);
    const w = createWorld({ soup, width: W, height: H, radius: 2, mutation: 0, seed: seed + 1, inject: (e) => (e === at ? plantAt(plant, R1) : null) });
    const cps = new Map();
    if (w0 === 0) cps.set(0, w.checkpoint());
    for (let e = 1; e <= E; e++) { w.step(); if (e >= w0 && (e - w0) % 50 === 0) cps.set(e, w.checkpoint()); }
    let heads = Array.from({ length: W * H }, (_, c) => c).filter((c) => her(soup.subarray(c * P, c * P + P)));
    if (heads.length > limit) { const r = makeRng(seed + 7, 'v2'), a = heads.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; const x = a[i]; a[i] = a[j]; a[j] = x; } heads = a.slice(0, limit).sort((x, y) => x - y); }
    const { replay, stats } = createReplayer(w, cps);
    const h = createHistory({ replay, width: W, height: H, radius: 4, step: 50 });
    const t1 = Date.now();
    let hops = 0;
    heads.forEach((c, i) => {
      const ch = chain(h, her, carries, { cell: c, e: E, ph: 'I' }, w0, null);
      hops += ch.hops.length;
      if ((i + 1) % 50 === 0) out(`   ${name}: ${i + 1} chains, ${hops} hops; ${mem()}; history records kept ${h.kept()}, ${stats.replays} replays; ${((Date.now() - t1) / 1000).toFixed(0)} s`);
    });
    out(`   ${name}: census tests of states ${her.tests()}, of kept and inert bytes ${raw.tests()}, heredity tests of sets ${carries.calls()}`);
  };
  follow({ name: 'a', W: 64, H: 64, seed: 3500000301, E: 200, w0: 0, plant: [64 * 20 + 20], at: 10 });
  global.gc(); out(`   after world a and a collection: ${mem()}`);
  follow({ name: 'c', W: 64, H: 64, seed: 3500000303, E: 200, w0: 50, plant: [64 * 30 + 30], at: 5 });
  global.gc(); out(`   after world c and a collection: ${mem()}`);
  carries.clear(); global.gc(); out(`   and with the heredity tests' cache cleared: ${mem()}`);
}

// holders (diag-6): prova-8's assembled ends at a holder (a, h, and B: the variant's control and R22 beside), their worlds built again
// (prova.mjs's constructions and seeds) and the failing heads followed again. For each hop to a holder chosen by the heredity of its bytes:
// the test of those bytes where they were received (the choice) and at the holder, in its state at the hop's point (the first test of the
// walk there), how many there are, and whether their positions there are those of the receiver, or mirrored (62 - j). And the end.
if (process.argv[2] === 'holders') {
  const ixOf = (...progs) => { const ix = new CarrierIndex(); progs.forEach((p, i) => ix.add([p], i + 1)); return ix; };
  const block = (Z, k, W) => Array.from({ length: k * k }, (_, i) => Z + ((i / k) | 0) * W + (i % k));
  const follow = ({ name, seed, E, mutation, inject, heads, earlier = null }) => {
    const W = 64, H = 64, soup = testSoup(W, H, seed);
    const w = createWorld({ soup, width: W, height: H, radius: 2, mutation, seed: seed + 1, inject: (e) => inject(e, soup) });
    const cps = new Map([[0, w.checkpoint()]]);
    for (let e = 1; e <= E; e++) { w.step(); if (e % 50 === 0) cps.set(e, w.checkpoint()); }
    const { replay } = createReplayer(w, cps);
    const h = createHistory({ replay, width: W, height: H, radius: 4, step: 50 });
    out(`\n${name}`);
    for (const c of heads) {
      const ch = chain(h, her, carries, { cell: c, e: E, ph: 'I' }, 0, earlier);
      out(`   cell ${c}: ${ch.end}${ch.kind ? ` by ${ch.kind} at ${ch.cell}@${ch.epoch} (${ch.step}), entered ${ch.entered}, followed ${ch.followed}, own ${ch.own.mask}${ch.own.k !== undefined ? ` (the bytes followed still its own: ${ch.own.k} of ${ch.own.t})` : ''}` : ''}; ${ch.hops.length} hops`);
      let fails = 0;
      ch.hops.forEach((x, i) => {
        if (x.choice !== 'holder') return;
        const pick = x.tested.filter((z) => z.holder !== undefined).at(-1);
        const src = x.material.sources[pick.holder];
        const mask = maskFromHex(src.mask), at = maskFromHex(src.at);
        const Sh = h.state(x.to, x.toEpoch, x.toPhase, 0);
        const v = carries(Sh, at);
        const sameP = mask.every((b, j) => b === at[j]), mirr = mask.every((b, j) => b === at[(P + 62 - j) % P]);
        if (!v.carries) fails++;
        if (!v.carries || i === ch.hops.length - 1) out(`      hop ${i + 1} (${x.kind}@${x.epoch} -> ${x.to}@${x.toEpoch}${x.toPhase}): ${src.n} bytes given; received: ${pick.k} of ${pick.t}; at the holder: ${v.k} of ${v.t}${v.carries ? '' : ' (do not carry)'}; positions ${sameP ? 'the same' : mirr ? 'mirrored' : 'moved'}; the holder heritable? ${her(Sh)}`);
      });
      out(`      holder hops whose bytes given do not carry at the holder: ${fails} of ${ch.hops.filter((x) => x.choice === 'holder').length}`);
    }
    out(`   ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  };
  follow({ name: 'a (one planting, no mutations)', seed: 3500000301, E: 200, mutation: 0, heads: [339], inject: (e) => (e === 10 ? plantAt([64 * 20 + 20], R1) : null) });
  follow({ name: 'h (one planting, mutations 0.0005)', seed: 3500000308, E: 200, mutation: 0.0005, heads: [2561, 2944], inject: (e) => (e === 10 ? plantAt([64 * 20 + 44], R1) : null) });
  for (const [name, prog, seed, dx, k, T, heads] of [['B, the variant, the control (36 cells at 30)', R2, 3500000404, 20, 6, 30, [3512]], ['B with R22 beside (4 cells at 150)', R22, 3500000401, 3, 2, 150, [619, 2692]]]) {
    const X = 64 * 32 + 20, cells = block(X + dx, k, 64);
    follow({ name, seed, E: 300, mutation: 0, heads, earlier: ixOf(R1), inject: (e) => (e === 10 ? plantAt([X], R1) : e === T ? plantAt(cells, prog) : null) });
  }
}
