// The chain's rule, corrected (exploratory; the note, README.md): the instrument's checks, before anything is run on a branch of the pilot.
//
//   node fase2/resultats/arrelament/regla-corregida/prova.mjs > fase2/resultats/arrelament/regla-corregida/prova-sortida.txt
//
// Test worlds only (random bytes), with the replicator of Phase 1 that the project's tests already use and a variant of it, planted by the
// test itself: no world of the project is touched and nothing is planted in any experiment.
//   1. This world (mon2.mjs) against entry 30's (../esdeveniments/mon.mjs): the same soup and the same records; every record keeps its
//      own check, now on every byte, and a byte '+' or '-' changed to a wrong value breaks it (AU2-242).
//   2. The rules, one case at a time, each with its known answer (synthetic histories): the transfers counted as written, at K and K + 1
//      (AU2-237); a byte past any count traced to its end (AU2-238); a renewal at 31, 32 and 33 bytes entered; a replacement by identical
//      bytes (AU2-239); entries over several steps; several holders, and the threshold at 31, 32 and 33 bytes (auditor 2); a window looked
//      for in the bytes followed (auditor 1); the sensitivity.
//   3. The chains in test worlds whose genealogy is known by construction: entry 30's (a planting, two plantings of the same program, a
//      planting before the window, an earlier lineage, a loss and a re-acquisition, a repair in place, the variant beside the replicator,
//      the origin rule, mutations), auditor 1's A (an independent lineage beside an earlier one) and B (a new program written into cells
//      that were already heritable), and two plantings of the same program that touch (auditor 2: identical replacements in a world).
//   4. The validator fails closed (valida.mjs), with impossible records, among them those both auditors found accepted at audit 47.
//   5. The analysis, on synthetic records of every branch of the list, with a known answer.
// It exits with 1 if any check fails.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { gzipSync } from 'zlib';
import { spawnSync } from 'child_process';
import { PROGRAM_SIZE, OPCODES } from '../../../../fase1/bff.js';
import { makeRng } from '../../../../fase1/soup.js';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { ROOT } from '../registre-copies/dades.mjs';
import { createWorld as oldWorld, recordInconsistent as oldCheck } from '../esdeveniments/mon.mjs';
import { createWorld, createReplayer, recordInconsistent2, ARITH } from './mon2.mjs';
import { createHeritability, createHistory, trace, material, chain, heldBits, heldFromHex, appearanceClass, byOrigin, birthKey, sensitivityEnd, THETA } from './cadena2.mjs';
import { validate, pilotFacts } from './valida.mjs';
import { LIST, LIST_SHA256, RULES } from './comu.mjs';

const P = PROGRAM_SIZE;
const out = (s = '') => console.log(s);
let failures = 0;
const check = (ok, what) => { out(`   ${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failures++; };
const R1 = Uint8Array.from([140,221,0,221,20,164,126,32,105,126,78,173,241,242,207,220,199,45,213,101,52,91,155,79,44,60,2,125,93,71,65,217,65,5,71,141,93,141,15,5,65,217,15,71,93,125,2,60,44,79,155,91,52,101,213,45,0,0,62,82,0,77,77,0]);
const INSTR = new Set([...OPCODES].map((c) => c.charCodeAt(0)));
const R2 = R1.map((b) => { if (b === 0 || INSTR.has(b)) return b; let v = b; do { v = (v + 1) & 255; } while (v === 0 || INSTR.has(v) || v === b); return v; });
const her = createHeritability();
out(`The chain's rule, corrected: the instrument's checks (exploratory). The code: ${codeVersion()}, ${process.version}.`);

const testSoup = (W, H, seed) => { const r = makeRng(seed, 'v2'); return Uint8Array.from({ length: W * H * P }, () => (r() * 256) | 0); };
const plantAt = (cells, prog) => cells.flatMap((c) => Array.from(prog, (v, j) => [c * P + j, v]));

// 1. The world
out('\n1. This world against entry 30\'s, and the records\' own check');
{
  const W = 64, H = 64, seed = 3600000101, mutation = 0.002;
  const s0 = testSoup(W, H, seed);
  const sa = s0.slice(), sb = s0.slice();
  const wa = oldWorld({ soup: sa, width: W, height: H, radius: 2, mutation, seed: seed + 1 });
  const wb = createWorld({ soup: sb, width: W, height: H, radius: 2, mutation, seed: seed + 1 });
  const follow = new Uint8Array(W * H); for (let c = 0; c < W * H; c += 5) follow[c] = 1;
  let equal = true, recsEqual = true, bad2 = 0, badOld = 0, arith = 0, records = 0, sample = null;
  const cps = new Map([[0, wb.checkpoint()]]);
  for (let e = 1; e <= 300; e++) {
    const ra = wa.step(follow), rb = wb.step(follow);
    if (ra.ops !== rb.ops) equal = false;
    for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) { equal = false; break; }
    for (const [c, r] of rb.records) {
      const q = ra.records.get(c);
      records++;
      for (const k of ['A', 'M', 'I', 'Pm', 'prov']) if ((q[k] === null) !== (r[k] === null) || (r[k] && r[k].some((v, j) => v !== q[k][j]))) recsEqual = false;
      if (q.partner !== r.partner || q.half !== r.half || q.mut.join() !== r.mut.join()) recsEqual = false;
      bad2 += recordInconsistent2(r); badOld += oldCheck(q);
      if (r.prov) for (let j = 0; j < P; j++) if (r.prov[j] & ARITH) { arith++; if (!sample) sample = { r, j }; }
    }
    if (e % 50 === 0) cps.set(e, wb.checkpoint());
  }
  check(equal && recsEqual, `this world and entry 30's, 300 epochs of a 64 × 64 test world with mutations: the same soup and operations at every epoch, and the same records of a fifth of the cells (${records})`);
  check(bad2 === 0 && badOld === 0 && arith > 0, `every record keeps its own check, now on every byte (${arith} bytes changed by '+' or '-' among them)`);
  const r = { ...sample.r, I: sample.r.I.slice() };
  r.I[sample.j] = (r.I[sample.j] + 1) & 255;
  check(recordInconsistent2(r) === 1 && oldCheck(r) === 0, 'a byte changed by \'+\' or \'-\' given a wrong value: this check catches it, entry 30\'s did not (AU2-242)');
  const r3 = { ...sample.r, delta: sample.r.delta.slice() };
  const plain = [...Array(P).keys()].find((j) => !(r3.prov[j] & ARITH));
  r3.delta[plain] = 1;
  check(recordInconsistent2(r3) >= 1, 'a net change on a byte not marked as changed by \'+\' or \'-\': caught');
  const r4 = { ...sample.r, prov: sample.r.prov.map((t) => t | ARITH), I: Uint8Array.from({ length: P }, (_, j) => (j * 37) & 255) };
  check(recordInconsistent2(r4) > 0 && oldCheck(r4) === 0, 'auditor 2\'s case: 64 arbitrary values, all marked as changed by \'+\' or \'-\': caught (entry 30\'s check gave 0)');
  const { replay, stats } = createReplayer(wb, cps);
  let threw = null;
  try { const rr = replay([5, 100, 4000], 100, 150); check(rr.get(100).size === 50, 'a segment run again from its checkpoint ends in the next checkpoint, byte for byte, and gives the records of its cells'); }
  catch (err) { threw = err.message; }
  check(threw === null, `the replay does not fail${threw ? ` (${threw})` : ''}`);
  const cpBad = new Map(cps); const bad = cpBad.get(150); cpBad.set(150, { ...bad, soup: bad.soup.slice() }); cpBad.get(150).soup[12345] ^= 1;
  let caught = false; try { createReplayer(wb, cpBad).replay([5], 100, 150); } catch { caught = true; }
  check(caught && stats.replays === 1, 'a checkpoint with one bit changed: the replay fails');
}

// 2. The rules, with synthetic histories
out('\n2. The rules, one case at a time, with synthetic histories');
const fakeHistory = (recs) => ({
  rec: (c, e) => { const r = recs.get(c)?.get(e); if (!r) throw new Error(`no record of ${c} at ${e}`); return r; },
  state(c, e, ph, w0) { return ph === 'I' && e === w0 ? this.rec(c, w0 + 1).A : ph === 'I' ? this.rec(c, e).I : this.rec(c, e).M; },
});
const Hx = (cells) => fakeHistory(new Map(Object.entries(cells).map(([c, es]) => [Number(c), new Map(Object.entries(es).map(([e, v]) => [Number(e), v]))])));
const rec = (A, M, I, x = {}) => ({ A, M, I, mut: [], partner: -1, half: -1, Pm: null, prov: null, ...x });
// a provenance for the cell in half 0: positions in `from` copied from the partner's same position, the rest its own
const provFrom = (from) => Uint8Array.from({ length: P }, (_, j) => (from.has(j) ? P + j : j));
const own0 = () => Uint8Array.from({ length: P }, (_, j) => j);
const mix = (base, other, from) => Uint8Array.from(base, (v, j) => (from.has(j) ? other[j] : v));
const range = (a, b) => new Set(Array.from({ length: b - a }, (_, i) => a + i));
{
  const rr = makeRng(3600000201, 'v2');
  const rand = () => Uint8Array.from({ length: P }, () => (rr() * 256) | 0);
  let junk = rand(); while (her(junk)) junk = rand();
  check(her(R1) && her(R2) && !her(junk), 'the census test: the replicator and its variant are heritable, random bytes are not');
  let kill = -1;
  for (let k = 0; k < P && kill < 0; k++) { const x = R1.slice(); x[k] = x[k] === 7 ? 9 : 7; if (!her(x)) kill = k; }
  const broken = R1.slice(); broken[kill] = broken[kill] === 7 ? 9 : 7;
  check(kill >= 0 && !her(broken), `the replicator has a byte whose change kills its heredity (${kill})`);
  const all = range(0, P);
  // a. a copy of a heritable partner over random bytes: one acquisition, to the partner; heritable since the window's start: older
  {
    const h = Hx({ 3: { 1: rec(junk, junk, R1, { partner: 9, half: 0, Pm: R1, prov: provFrom(all) }) }, 9: { 1: rec(R1, R1, R1) } });
    const ch = chain(h, her, { cell: 3, e: 1, ph: 'I' }, 0, null);
    check(ch.end === 'older' && ch.hops.length === 1 && ch.hops[0].kind === 'acquisition' && ch.hops[0].to === 9 && ch.hops[0].toEpoch === 1 && ch.hops[0].toPhase === 'M' && ch.hops[0].material.H === 64, 'a copy of a heritable partner over random bytes: an acquisition, to the partner at its state before the interaction; then older');
  }
  // b. a broken copy repaired by the cell's own '+': a birth
  {
    const prov = own0(); prov[kill] |= ARITH;
    const h = Hx({ 3: { 1: rec(broken, broken, R1, { partner: 9, half: 0, Pm: junk, prov }) }, 9: { 1: rec(junk, junk, junk) } });
    const ch = chain(h, her, { cell: 3, e: 1, ph: 'I' }, 0, null);
    check(ch.end === 'birth' && ch.epoch === 1 && ch.step === 'interaction' && ch.kind === 'acquisition' && ch.material.H === 0 && ch.material.start === 64, 'a broken copy, never heritable, repaired by the cell\'s own \'+\': a birth at that interaction (every byte at the window\'s start in a cell that was not heritable)');
  }
  // c. heredity lost by a mutation and repaired: inherited from the cell itself before the loss, then older
  {
    const h = Hx({ 3: { 1: rec(R1, broken, broken, { mut: [kill] }), 2: rec(broken, broken, R1, { partner: 9, half: 0, Pm: junk, prov: Uint8Array.from(own0(), (t, j) => (j === kill ? t | ARITH : t)) }) }, 9: { 1: rec(junk, junk, junk), 2: rec(junk, junk, junk) } });
    const ch = chain(h, her, { cell: 3, e: 2, ph: 'I' }, 0, null);
    check(ch.hops.length === 1 && ch.hops[0].to === 3 && ch.hops[0].toEpoch === 0 && ch.hops[0].material.H === 63 && ch.end === 'older', 'heredity lost by a mutation and repaired: inherited from the cell itself before the loss (63 bytes), then older');
  }
  // d. the transfers, as written: a byte that entered the cell from a partner has made one transfer; paths of exactly K and K + 1 transfers
  {
    // cell 1 acquires at epoch 4 from 2 (not heritable); 2 got the bytes at 3 from 3 (not heritable); 3 at 2 from 4; 4 at 1 from 5 (heritable).
    // A byte from 5 reaches cell 1 through 4 transfers. With `hold` the first heritable cell on the way (5, 4, 3 or 2).
    const path = (hold) => {
      const cells = {};
      const st = (c) => (c >= hold ? R1 : broken);
      cells[1] = { 4: rec(junk, junk, R1, { partner: 2, half: 0, Pm: st(2), prov: provFrom(all) }) };
      for (const [c, e, from] of [[2, 3, 3], [3, 2, 4], [4, 1, 5]]) {
        cells[c] = { [e + 1]: rec(st(c), st(c), st(c)), [e]: rec(junk, junk, st(c), { partner: from, half: 0, Pm: st(from), prov: provFrom(all) }) };
        for (let q = 1; q < e; q++) cells[c][q] = rec(junk, junk, junk);
        for (let q = e + 2; q <= 4; q++) cells[c][q] = rec(st(c), st(c), st(c));
      }
      cells[5] = { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1), 3: rec(R1, R1, R1), 4: rec(R1, R1, R1) };
      return Hx(cells);
    };
    const res = [];
    for (const [hold, transfers] of [[2, 1], [3, 2], [4, 3], [5, 4]]) {
      const h = path(hold);
      const tr = trace(h, her, 2, 0, 4, 'M', 0, 1);
      const m = (k) => material(Array.from({ length: P }, (_, j) => trace(h, her, 2, j, 4, 'M', 0, 1)), k);
      res.push({ hold, transfers, hops: tr.hops, t: tr.t, k0: m(0).Hk, k1: m(1).Hk, k2: m(2).Hk, k4: m(4).Hk, H: m(2).H });
    }
    out(`   d. ${res.map((x) => `the holder ${x.transfers} transfer${x.transfers > 1 ? 's' : ''} away: traced ${x.t} (${x.hops}); within K = 0, 1, 2, 4: ${x.k0}, ${x.k1}, ${x.k2}, ${x.k4}`).join('; ')}`);
    check(res.every((x) => x.t === 'H' && x.hops === x.transfers && x.H === 64), 'every byte reaches its heritable holder with no limit, and its transfers count the one into the cell (1 to 4)');
    check(res.every((x) => [0, 1, 2, 4].every((k) => (x[`k${k}`] === 64) === (x.transfers <= k))), 'within K transfers: a holder exactly K transfers away counts, one K + 1 away does not, for K = 0, 1, 2 and 4');
    const h3 = path(4);
    const ch = chain(h3, her, { cell: 1, e: 4, ph: 'I' }, 0, null);
    const se = sensitivityEnd(ch);
    check(ch.hops[0]?.material.H === 64 && ch.hops[0].material.Hk === 0 && ch.hops[0].to === 4 && ch.sensitivity?.hopIndex === 0 && se.end === 'birth' && se.epoch === 4, 'a holder 3 transfers away: the main rule inherits from it; the sensitivity (within 2) ends in a birth at that acquisition');
    // a mutation acquisition: its own bytes traced through the cell's history, the transfers counted from there
    const hm = Hx({ 1: { 3: rec(junk, R1, R1, { mut: [] }), 2: rec(junk, junk, junk, { partner: 2, half: 0, Pm: broken, prov: provFrom(all) }), 1: rec(junk, junk, junk) },
      2: { 2: rec(broken, broken, broken), 1: rec(junk, junk, broken, { partner: 5, half: 0, Pm: R1, prov: provFrom(all) }) }, 5: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1) } });
    const tm = trace(hm, her, 1, 0, 2, 'I', 0, 0);
    check(tm.t === 'H' && tm.cell === 5 && tm.hops === 2, 'a byte of a cell traced through its own history and then two transfers: 2 transfers (no entry counted at a mutation)');
    // there and back: cell 1's bytes go to 2 and come back to 1, which was heritable: 2 transfers
    const hb = Hx({ 1: { 3: rec(junk, junk, R1, { partner: 2, half: 0, Pm: broken, prov: provFrom(all) }), 2: rec(R1, R1, junk), 1: rec(R1, R1, R1) },
      2: { 3: rec(broken, broken, broken), 2: rec(junk, junk, broken, { partner: 1, half: 0, Pm: R1, prov: provFrom(all) }), 1: rec(junk, junk, junk) } });
    const tb = trace(hb, her, 2, 0, 3, 'M', 0, 1);
    check(tb.t === 'H' && tb.cell === 1 && tb.hops === 2, 'there and back to the same cell: 2 transfers');
  }
  // e. a renewal: a heritable cell keeps its program, but n of its bytes now come from a partner that is not heritable (identical values)
  {
    let kp = -1;
    for (let k = P - 1; k >= 34 && kp < 0; k--) { const x = R1.slice(); x[k] = x[k] === 7 ? 9 : 7; if (!her(x)) kp = k; }
    const pb = R1.slice(); pb[kp] = pb[kp] === 7 ? 9 : 7;   // the partner: the replicator with a byte not copied changed: not heritable
    const res = [];
    for (const nIn of [31, 32, 33]) {
      const from = range(0, nIn);
      const h = Hx({ 3: { 1: rec(R1, R1, R1, { partner: 9, half: 0, Pm: pb, prov: provFrom(from) }) }, 9: { 1: rec(pb, pb, pb) } });
      const ch = chain(h, her, { cell: 3, e: 1, ph: 'I' }, 0, null);
      res.push({ nIn, end: ch.end, kind: ch.kind, H: ch.material?.H });
    }
    out(`   e. ${res.map((x) => `${x.nIn} bytes in: ${x.end}${x.kind ? ` (${x.kind}, H ${x.H})` : ''}`).join('; ')}`);
    check(kp >= 34 && !her(pb) && res[0].end === 'older' && res[1].end === 'older' && res[2].end === 'birth' && res[2].kind === 'renewal' && res[2].H === 31, 'a heritable cell with 31 or 32 of the bytes followed from a partner that is not heritable stays on its own line (older); with 33, a renewal: 31 bytes from a heritable holder, a birth');
  }
  // f. a replacement by identical bytes from a heritable partner (AU2-239), and over several steps
  {
    const h = Hx({ 3: { 1: rec(R1, R1, R1, { partner: 9, half: 0, Pm: R1, prov: provFrom(all) }) }, 9: { 1: rec(R1, R1, R1) } });
    const ch = chain(h, her, { cell: 3, e: 1, ph: 'I' }, 0, null);
    check(ch.hops.length === 1 && ch.hops[0].kind === 'renewal' && ch.hops[0].to === 9 && ch.hops[0].entered === 64, 'a heritable partner writes 64 bytes identical to the cell\'s: a renewal, the chain moves to the partner (entry 30\'s rule saw nothing)');
    // 22 bytes at each of epochs 1, 2 and 3 from heritable partner 9, identical values
    const recs3 = { 3: {}, 9: {} };
    for (const e of [1, 2, 3]) { recs3[3][e] = rec(R1, R1, R1, { partner: 9, half: 0, Pm: R1, prov: provFrom(range(22 * (e - 1), Math.min(P, 22 * e))) }); recs3[9][e] = rec(R1, R1, R1); }
    const h3 = Hx(recs3);
    const ch3 = chain(h3, her, { cell: 3, e: 3, ph: 'I' }, 0, null);
    // the partner gave 22 bytes at (2, M) and 20 at (3, M), the cell's own remainder 22 at (2, M): the partner gave most, its two points
    // together (prova-2: point by point, the cell's own remainder won the tie)
    const s3 = ch3.hops[0]?.material.sources.map((s) => `${s.cell}@${s.e}${s.ph}:${s.n}`).join(' ');
    check(ch3.hops.length === 1 && ch3.hops[0].kind === 'renewal' && ch3.hops[0].epoch === 2 && ch3.hops[0].entered === 42 && ch3.hops[0].to === 9 && ch3.hops[0].toEpoch === 2 && ch3.hops[0].toPhase === 'M' && ch3.hops[0].material.given === 42, `bytes entering over several steps (20 at epoch 3, 22 at epoch 2): the renewal is the step where more than half of those followed have entered (epoch 2, 42), to the partner, which gave most at its two points together (${s3}), at the point where it gave most`);
    // one cell, two points (prova-1: auditor 1's B control): cell 3 acquires its 64 bytes from 9 at epoch 1, and 10 of them come again from
    // 9 at epoch 3, while 3 stays heritable. Two holders, 9 at (1, M) with 54 and 9 at (3, M) with 10; the chain moves to the first, before
    // the step, not to the cell's later point (entry 30's and prova-1's merge by cell put all 64 at (3, M), after the step)
    const h2 = Hx({ 3: { 1: rec(junk, junk, R1, { partner: 9, half: 0, Pm: R1, prov: provFrom(all) }), 2: rec(R1, R1, R1), 3: rec(R1, R1, R1, { partner: 9, half: 0, Pm: R1, prov: provFrom(range(0, 10)) }) },
      9: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1), 3: rec(R1, R1, R1) } });
    const c2 = chain(h2, her, { cell: 3, e: 3, ph: 'I' }, 0, null);
    const s2 = c2.hops[0]?.material.sources.map((s) => `${s.cell}@${s.e}${s.ph}:${s.n}`).join(' ');
    check(c2.end === 'older' && c2.hops.length === 1 && c2.hops[0].kind === 'acquisition' && c2.hops[0].epoch === 1 && c2.hops[0].to === 9 && c2.hops[0].toEpoch === 1 && c2.hops[0].toPhase === 'M' && s2 === '9@1M:54 9@3M:10', `one cell that gave bytes at two points is two holders (${s2}): the chain moves to the one that gave most, at its own point, before the step`);
  }
  // g. several holders, and the threshold: a cell acquires from partner 2 (not heritable), whose bytes came from heritable 5, 6 and 7
  {
    const build = (parts) => {
      // parts: [[cell, count], ...] in epochs 3, 2, 1 of cell 2's history; the rest at the window's start in cell 2
      const cells = { 1: { 4: rec(junk, junk, R1, { partner: 2, half: 0, Pm: broken, prov: provFrom(all) }) }, 2: { 4: rec(broken, broken, broken) } };
      let at = 0;
      parts.forEach(([c, nB], i) => {
        const e = 3 - i;
        cells[2][e] = rec(broken, broken, broken, { partner: c, half: 0, Pm: R1, prov: provFrom(range(at, at + nB)) });
        cells[c] = { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1), 3: rec(R1, R1, R1), 4: rec(R1, R1, R1) };
        at += nB;
      });
      for (let e = 1; e <= 3; e++) if (!cells[2][e]) cells[2][e] = rec(broken, broken, broken);
      return Hx(cells);
    };
    const h = build([[5, 24], [6, 20], [7, 20]]);
    const ch = chain(h, her, { cell: 1, e: 4, ph: 'I' }, 0, null);
    const src = ch.hops[0]?.material.sources ?? [];
    check(ch.hops.length === 1 && ch.hops[0].material.H === 64 && src.length === 3 && src[0].cell === 5 && src[0].n === 24 && src.map((s) => s.n).join() === '24,20,20' && ch.hops[0].to === 5, 'three holders (24, 20 and 20 bytes): inherited, every holder kept with its count, the chain moves to the one that gave most');
    const th = [31, 32, 33].map((nB) => { const c = chain(build([[5, nB]]), her, { cell: 1, e: 4, ph: 'I' }, 0, null); return c.end === 'birth' ? `birth (H ${c.material.H})` : `inherited (H ${c.hops[0].material.H})`; });
    out(`   g. ${th.map((x, i) => `${31 + i} bytes from a heritable holder: ${x}`).join('; ')}`);
    check(th[0] === 'birth (H 31)' && th[1] === 'inherited (H 32)' && th[2] === 'inherited (H 33)', 'the threshold: 31 bytes from heritable holders, a birth; 32 or 33, inherited');
  }
  // h. a window of a lineage detected before, looked for in the bytes followed
  {
    const E = Uint8Array.from({ length: P }, (_, j) => (j < 20 ? R1[j] : (j * 53 + 7) & 255));   // an "earlier lineage" sharing R1's first 20 bytes
    const ix = new CarrierIndex(); ix.add([E], 1);
    const free = Hx({ 3: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1) } });
    const a = chain(free, her, { cell: 3, e: 2, ph: 'I' }, 0, ix);
    // the first 20 bytes came at epoch 2 from a partner that is not heritable and holds R1's first 20 bytes: the cell still holds R1, and
    // the bytes it follows back are 20..63
    const pState = mix(junk, R1, range(0, 20));
    const hz = Hx({ 3: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1, { partner: 9, half: 0, Pm: pState, prov: provFrom(range(0, 20)) }) }, 9: { 1: rec(pState, pState, pState), 2: rec(pState, pState, pState) } });
    const b = chain(hz, her, { cell: 3, e: 2, ph: 'I' }, 0, ix);
    const wb = heldBits(ix, R1, heldFromHex('fffff'.padEnd(16, 'f')));
    check(a.end === 'earlier lineage' && a.where === 'walk' && a.hops.length === 0 && a.bits === 1, 'the window of a lineage detected before in the bytes followed, one step back in the cell\'s own history: an earlier lineage, on the walk');
    check(!her(pState) && b.end === 'older' && wb.bits === 1, 'the same window, but in bytes that entered the cell later (not followed back): not an earlier lineage');
  }
  check(appearanceClass(['birth', 'birth', 'earlier lineage']) === 'birth' && appearanceClass(['birth', 'older']) === 'mixed' && appearanceClass(['older']) === 'older', 'the class of an appearance: the end of more than half of its cells, else mixed');
  {
    const b1 = { end: 'birth', cell: 5, epoch: 10, step: 'mutation', hops: [] }, b2 = { end: 'birth', cell: 6, epoch: 10, step: 'mutation', hops: [] };
    const set = new Set([birthKey(b1)]);
    check(byOrigin(b1, set).end === 'earlier lineage' && byOrigin(b2, set).end === 'birth', 'a birth that an earlier lineage\'s chains also reach is that lineage\'s origin; another birth stays');
  }
}

// 3. The chains in test worlds
out('\n3. The chains in test worlds whose genealogy is known by construction');
function testChains({ W, H, seed, E, w0, inject, earlier = null, mutation = 0, heads: pickHeads = null, limit = 150 }) {
  const soup = testSoup(W, H, seed);
  const world = createWorld({ soup, width: W, height: H, radius: 2, mutation, seed: seed + 1, inject: inject ? (e) => inject(e, soup) : null });
  const cps = new Map();
  if (w0 === 0) cps.set(0, world.checkpoint());
  for (let e = 1; e <= E; e++) { world.step(); if (e >= w0 && (e - w0) % 50 === 0) cps.set(e, world.checkpoint()); }
  const atE = soup.slice();
  const cand = pickHeads ? pickHeads(atE) : Array.from({ length: W * H }, (_, c) => c);
  let heads = cand.filter((c) => her(atE.subarray(c * P, c * P + P)));
  const all = heads.length;
  if (heads.length > limit) { const rr = makeRng(seed + 7, 'v2'), a = heads.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (rr() * (i + 1)) | 0; const x = a[i]; a[i] = a[j]; a[j] = x; } heads = a.slice(0, limit).sort((x, y) => x - y); }
  const { replay, stats } = createReplayer(world, cps);
  const h = createHistory({ replay, width: W, height: H, radius: 4, step: 50 });
  const chains = heads.map((c) => ({ appearanceCell: c, ...chain(h, her, { cell: c, e: E, ph: 'I' }, w0, earlier) }));
  return { chains, atE, heads, all, replays: stats.replays, h };
}
const show = (chains, ok) => { const bad = chains.filter((ch) => !ok(ch)); for (const ch of bad.slice(0, 3)) out(`        e.g. cell ${ch.appearanceCell}: ${ch.end} at ${ch.cell}@${ch.epoch ?? '-'}; hops ${ch.hops.map((x) => `${x.kind}@${x.epoch}->${x.to}@${x.toEpoch}${x.toPhase} H${x.material.H}`).join(', ') || 'none'}`); return bad.length === 0; };
const ends = (chains) => { const m = new Map(); for (const ch of chains) { const k = ch.end === 'birth' ? `birth ${ch.cell}@${ch.epoch} (${ch.step}, ${ch.kind})` : ch.end; m.set(k, (m.get(k) ?? 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}: ${v}`).join('; '); };
const ixOf = (...progs) => { const ix = new CarrierIndex(); progs.forEach((p, i) => ix.add([p], i + 1)); return ix; };
{
  const W = 64, H = 64, X = 64 * 20 + 20;
  const t = testChains({ W, H, seed: 3500000301, E: 200, w0: 0, inject: (e) => (e === 10 ? plantAt([X], R1) : null) });
  out(`   a. one planting of the replicator at cell ${X}, epoch 10; ${t.all} heritable cells at 200 (${t.heads.length} followed); ${t.replays} replays; ends: ${ends(t.chains)}`);
  check(t.heads.length >= 20 && show(t.chains, (ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10 && ch.step === 'mutation'), 'every heritable cell\'s chain ends at the planting (its cell, its epoch, a change in place)');
}
{
  const W = 384, H = 32, X1 = 16 * W + 48, X2 = 16 * W + 336;
  const ix = ixOf(R1);
  const t = testChains({ W, H, seed: 3500000302, E: 150, w0: 0, inject: (e) => (e === 10 ? plantAt([X1, X2], R1) : null), heads: (s) => Array.from({ length: W * H }, (_, c) => c).filter((c) => ix.bits(s, c * P)) });
  const side = (c) => (c % W < W / 2 ? X1 : X2);
  const leftN = t.heads.filter((c) => c % W < W / 2).length;
  const apart = !Array.from({ length: W * H }, (_, c) => c).some((c) => c % W >= 160 && c % W < 224 && ix.bits(t.atE, c * P));
  out(`   b. the same program planted twice, at cells ${X1} and ${X2}, epoch 10; ${t.all} heritable carriers at 150, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(apart && leftN >= 10 && t.heads.length - leftN >= 10 && show(t.chains, (ch) => ch.end === 'birth' && ch.cell === side(ch.appearanceCell) && ch.epoch === 10), 'two origins: every chain ends at the planting on its own side (equal programs, two ancestries)');
}
{
  const W = 64, H = 64, X = 64 * 30 + 30;
  const t = testChains({ W, H, seed: 3500000303, E: 200, w0: 50, inject: (e) => (e === 5 ? plantAt([X], R1) : null) });
  out(`   c. a planting at epoch 5, the window from 50; ${t.all} heritable cells at 200, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(t.heads.length >= 20 && show(t.chains, (ch) => ch.end === 'older'), 'every chain ends older than the window');
}
{
  const W = 64, H = 64, X = 64 * 20 + 40;
  const t = testChains({ W, H, seed: 3500000304, E: 200, w0: 0, earlier: ixOf(R1), inject: (e) => (e === 10 ? plantAt([X], R1) : null) });
  out(`   d. the replicator, a lineage detected before; ${t.all} heritable cells at 200, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(t.heads.length >= 20 && show(t.chains, (ch) => ch.end === 'earlier lineage'), 'every chain ends as an earlier lineage (where the bytes it follows, or a holder, carry one of its windows)');
}
{
  const W = 96, H = 64, X = 32 * W + 48;
  const ix = ixOf(R1);
  const pre = testSoup(W, H, 3500000305);
  const wiped = new Set();
  const inject = (e) => {
    if (e === 10) return plantAt([X], R1);
    if (e !== 120) return null;
    const o = [];
    for (let c = 0; c < W * H; c++) if (c % W < 56 && c % W >= 40) { wiped.add(c); for (let j = 0; j < P; j++) o.push([c * P + j, pre[((c * 7919) % (W * H)) * P + j]]); }
    return o;
  };
  const t = testChains({ W, H, seed: 3500000305, E: 200, w0: 0, inject, heads: (s) => Array.from({ length: W * H }, (_, c) => c).filter((c) => c % W >= 40 && c % W < 56 && ix.bits(s, c * P)) });
  const again = t.chains.filter((ch) => wiped.has(ch.appearanceCell));
  out(`   e. the planting at ${X}; at 120 the cells of columns 40 to 55 replaced by random bytes; ${t.all} of them heritable again at 200, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(again.length >= 5 && show(again, (ch) => ch.hops.length >= 1 && ch.hops[0].epoch >= 120), 'every wiped cell heritable again took it after the wipe (its first hop at epoch 120 or later)');
  check(show(t.chains, (ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10), 'and every chain still ends at the planting');
}
{
  const W = 64, H = 64, Z = 64 * 32 + 32;
  let kill = -1;
  for (let k = 0; k < P && kill < 0; k++) { const x = R1.slice(); x[k] = x[k] === 7 ? 9 : 7; if (!her(x)) kill = k; }
  const broken = R1.slice(); broken[kill] = broken[kill] === 7 ? 9 : 7;
  const t = testChains({ W, H, seed: 3500000306, E: 200, w0: 0, inject: (e) => (e === 10 ? plantAt([Z], broken) : e === 30 ? [[Z * P + kill, R1[kill]]] : null) });
  out(`   f. a broken replicator planted at ${Z}, epoch 10, repaired at 30; ${t.all} heritable cells at 200, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(t.heads.length >= 20 && show(t.chains, (ch) => ch.end === 'birth' && ch.cell === Z && ch.epoch === 30), 'every chain ends at the repair (epoch 30)');
}
{
  const W = 64, H = 64, X = 64 * 32 + 24, Y = 64 * 32 + 40;
  const ix = ixOf(R1, R2);
  const t = testChains({ W, H, seed: 3500000307, E: 200, w0: 0, inject: (e) => (e === 10 ? [...plantAt([X], R2), ...plantAt([Y], R1)] : null),
    heads: (s) => Array.from({ length: W * H }, (_, c) => c).filter((c) => { const b = ix.bits(s, c * P); return b === 1 || b === 2; }) });
  const bitsAt = (c) => ix.bits(t.atE, c * P);
  const r1 = t.chains.filter((ch) => bitsAt(ch.appearanceCell) === 1), r2 = t.chains.filter((ch) => bitsAt(ch.appearanceCell) === 2);
  out(`   g. the variant at ${X} and the replicator at ${Y}, epoch 10; heritable carriers at 200: ${r1.length} of the replicator, ${r2.length} of the variant; ends: ${ends(t.chains)}`);
  check(r1.length >= 10 && show(r1, (ch) => ch.end === 'birth' && ch.cell === Y), 'every carrier of the replicator ends at its planting');
  check(show(r2, (ch) => ch.end === 'birth' && ch.cell === X), 'every carrier of the variant ends at its planting');
}
{
  const W = 64, H = 64, X = 64 * 40 + 20, seed = 3500000309;
  const soup = testSoup(W, H, seed);
  const world = createWorld({ soup, width: W, height: H, radius: 2, mutation: 0, seed: seed + 1, inject: (e) => (e === 10 ? plantAt([X], R1) : null) });
  const cps = new Map([[0, world.checkpoint()]]);
  let at100 = null;
  for (let e = 1; e <= 200; e++) { world.step(); if (e % 50 === 0) cps.set(e, world.checkpoint()); if (e === 100) at100 = soup.slice(); }
  const pickHer = (snap, k, sd) => { const a = Array.from({ length: W * H }, (_, c) => c).filter((c) => her(snap.subarray(c * P, c * P + P))); const rr = makeRng(sd, 'v2'); for (let i = a.length - 1; i > 0; i--) { const j = (rr() * (i + 1)) | 0; const x = a[i]; a[i] = a[j]; a[j] = x; } return a.slice(0, k).sort((x, y) => x - y); };
  const refs = pickHer(at100, 4, seed + 11), apps = pickHer(soup, 40, seed + 12);
  const { replay } = createReplayer(world, cps);
  const hh = createHistory({ replay, width: W, height: H, radius: 4, step: 50 });
  const refEnds = refs.map((c) => chain(hh, her, { cell: c, e: 100, ph: 'I' }, 0, null));
  const earlierBirths = new Set(refEnds.filter((ch) => ch.end === 'birth').map(birthKey));
  const appEnds = apps.map((c) => byOrigin(chain(hh, her, { cell: c, e: 200, ph: 'I' }, 0, null), earlierBirths));
  out(`   i. the planting at ${X}, epoch 10; a lineage detected at 100 (${refs.length} cells: ${refEnds.map((ch) => (ch.end === 'birth' ? `birth ${birthKey(ch)}` : ch.end)).join(', ')}); an appearance at 200 (${apps.length} cells)`);
  check(refEnds.length === 4 && refEnds.every((ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10) && apps.length >= 20 && appEnds.every((ch) => ch.end === 'earlier lineage' && ch.byOrigin), 'the origin rule: the earlier lineage\'s chains end at the planting, and every chain of the appearance at that birth, its origin');
}
{
  const W = 64, H = 64, X = 64 * 20 + 44;
  const t = testChains({ W, H, seed: 3500000308, E: 200, w0: 0, mutation: 0.0005, inject: (e) => (e === 10 ? plantAt([X], R1) : null) });
  const atX = t.chains.filter((ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10).length;
  out(`   h. with mutations (0.0005): one planting at ${X}, epoch 10; ${t.all} heritable cells at 200, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(t.heads.length >= 20 && atX >= 0.95 * t.heads.length, `with mutations, ${atX} of ${t.heads.length} chains end at the planting (95 % or more)`);
}
// auditor 1's A and B (audit 47), with their constructions and seeds
const both = ixOf(R1, R2), onlyR1 = ixOf(R1);
const r2Heads = (s) => Array.from({ length: 64 * 64 }, (_, c) => c).filter((c) => both.bits(s, c * P) === 2);
for (const [name, mutation, E, seed] of [['no mutations, 200 epochs', 0, 200, 3500000307], ['the pilot\'s mutations (0.00024), 400 epochs', 0.00024, 400, 3500000307], ['the pilot\'s mutations, 400 epochs, another seed', 0.00024, 400, 3500000317]]) {
  const W = 64, H = 64, X = 64 * 32 + 24, Y = 64 * 32 + 40;
  const t = testChains({ W, H, seed, E, w0: 0, mutation, earlier: onlyR1, inject: (e) => (e === 10 ? [...plantAt([X], R2), ...plantAt([Y], R1)] : null), heads: r2Heads });
  out(`   A (auditor 1), ${name}: the variant beside the replicator, which is a lineage detected before; carriers of the variant: ${t.all} (${t.heads.length} followed); ends: ${ends(t.chains)}`);
  check(t.heads.length >= 20 && show(t.chains, (ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10), 'every chain of the variant\'s carriers ends at its planting, none at the earlier lineage');
}
const block = (Z, k, W) => Array.from({ length: k * k }, (_, i) => Z + ((i / k) | 0) * W + (i % k));
for (const [name, mutation, seed, dx, k, T] of [
  ['no mutations; 4 cells (2 × 2) beside the replicator\'s planting, at epoch 150', 0, 3500000401, 3, 2, 150],
  ['no mutations; 4 cells far from it, at 150', 0, 3500000402, 20, 2, 150],
  ['the pilot\'s mutations; 4 cells beside, at 150', 0.00024, 3500000403, 3, 2, 150],
  ['no mutations; 36 cells (6 × 6) far, at 150, when the replicator is there', 0, 3500000404, 20, 6, 150],
  ['the control: the same 36 cells, at 30, before the replicator reaches them', 0, 3500000404, 20, 6, 30],
]) {
  const W = 64, H = 64, X = 64 * 32 + 20, cells = block(X + dx, k, W);
  let before = null;
  const t = testChains({ W, H, seed, E: 300, w0: 0, mutation, earlier: onlyR1, heads: r2Heads, inject: (e, soup) => {
    if (e === 10) return plantAt([X], R1);
    if (e === T) { before = cells.map((c) => her(soup.slice(c * P, c * P + P))); return plantAt(cells, R2); }
    return null;
  } });
  const ok = (ch) => ch.end === 'birth' && cells.includes(ch.cell) && ch.epoch === T;
  out(`   B (auditor 1), ${name}: of the ${cells.length} cells, heritable just before: ${before.filter(Boolean).length}; carriers of the variant at 300: ${t.all} (${t.heads.length} followed); ends: ${ends(t.chains)}`);
  if (t.heads.length) check(show(t.chains, ok), 'every chain ends at the writing (a birth there, at that epoch), none at the earlier lineage');
  else out('      (no carrier of the variant at 300: nothing to check)');
}
{
  // two plantings of the same program side by side (auditor 2): their carriers meet and copy identical bytes over each other
  const W = 64, H = 64, X1 = 64 * 32 + 26, X2 = 64 * 32 + 38;
  const t = testChains({ W, H, seed: 3600000310, E: 200, w0: 0, inject: (e) => (e === 10 ? plantAt([X1, X2], R1) : null) });
  const renewals = t.chains.reduce((s, ch) => s + ch.hops.filter((x) => x.kind === 'renewal').length, 0);
  out(`   j. the same program planted at ${X1} and ${X2}, side by side, epoch 10; ${t.all} heritable cells at 200, ${t.heads.length} followed; ${renewals} renewals on the chains; ends: ${ends(t.chains)}`);
  check(t.heads.length >= 20 && show(t.chains, (ch) => ch.end === 'birth' && (ch.cell === X1 || ch.cell === X2) && ch.epoch === 10), 'every chain ends at one of the two plantings');
}

// 4. The validator fails closed
out('\n4. The validator fails closed (valida.mjs), with a synthetic record and impossible variants of it');
{
  const hx = (fill, first) => Array.from({ length: P }, (_, j) => (j === 0 ? first : fill)).map((v) => v.toString(16).padStart(2, '0')).join('');
  const NOT = hx(7, 0), YES = hx(7, 1);
  const herFake = (b) => b[0] === 1;   // a stand-in for the census's test: heritable if the first byte is 1
  const E2 = Uint8Array.from(R2, (v, j) => (j === 0 ? 1 : v));   // an earlier lineage's program, "heritable" for the stand-in test
  const progE = Buffer.from(E2).toString('hex');
  const list = { branches: [{ id: 'b1', world: '9001', soup: 'continue', start: 8000, end: 9300, record: 'x', censuses: [{ epoch: 9250, w0: 8000, appearances: [{ id: '9250:1', cells: [100, 200, 500], timeRule: true }],
    earlier: { dominant: [progE], other: [], lineages: { dominant: 1, other: 0 } },
    references: [{ id: '9000:1', first: 9000, rooted: true, cells: [400, 401, 402], earlier: [] }] }] }] };
  const pilot = new Map([['b1', { seed: 409001, measures: 13, fingerprint: 'abcd1234' }]]);
  const code = '0123abcd';
  const mat = (H, extra = {}) => ({ H, N: P - H, start: P - H, mutation: 0, Hk: H, Uk: 0, maxHops: 1, sources: H ? [{ cell: 300, e: 9000, ph: 'I', n: H }] : [], ...extra });
  const birth = (cell, epoch = 9100) => ({ end: 'birth', cell, epoch, step: 'interaction', kind: 'acquisition', entered: 64, point: { e: epoch, ph: 'M' }, material: mat(3, { sources: [{ cell: 300, e: epoch - 100, ph: 'I', n: 3 }] }), states: { before: NOT, after: YES, partner: 7, partnerBefore: NOT }, hops: [], sensitivity: null });
  const inherited = () => ({ end: 'earlier lineage', where: 'holder', bits: 1, cell: 300, epoch: 9000, phase: 'I', state: progE, held: 'f'.repeat(16), sensitivity: null,
    hops: [{ cell: 200, epoch: 9050, step: 'interaction', kind: 'acquisition', entered: 64, point: { e: 9050, ph: 'M' }, material: { ...mat(40), given: 40 }, to: 300, toEpoch: 9000, toPhase: 'I', states: { before: NOT, after: YES, partner: 300, partnerBefore: YES } }] });
  const renewalBirth = () => ({ ...birth(500, 9150), kind: 'renewal', entered: 40, states: { before: YES, after: YES, partner: 8, partnerBefore: NOT } });
  const wantedCps = Math.floor((9250 - 8000) / 50) + 1;
  const make = () => [
    { type: 'start', branch: 'b1', world: '9001', soup: 'continue', code, node: 'v16', list: LIST_SHA256, seed: 409001, start: 8000, end: 9300, rules: { ...RULES }, censuses: [{ epoch: 9250, w0: 8000 }] },
    { type: 'appearance', id: '9250:1', census: 9250, w0: 8000, timeRule: true, cells: [{ cell: 100, chain: birth(100) }, { cell: 200, chain: inherited() }, { cell: 500, chain: renewalBirth() }] },
    { type: 'reference', id: '9000:1', census: 9250, w0: 8000, first: 9000, rooted: true, cells: [{ cell: 400, chain: { end: 'older', cell: 400, epoch: 8000, hops: [], sensitivity: null } }, { cell: 401, chain: birth(401, 8900) }] },
    { type: 'end', branch: 'b1', measuresChecked: 13, fingerprint: 'abcd1234', checkpoints: wantedCps, replays: 5, heritabilityTests: 9 },
  ];
  const ix = new CarrierIndex(); ix.add([E2], 1);
  check(ix.bits(E2, 0) === 1 && herFake(E2), 'the synthetic earlier lineage\'s window is in its state');
  const run = (L, extra = {}) => validate({ list, records: new Map([['b1', L]]), files: ['b1.jsonl.gz'], pilot, code, her: herFake, ...extra }).problems;
  const p0 = run(make());
  check(p0.length === 0, `the synthetic record is valid (${p0.join('; ') || 'no problems'})`);
  const A = (L) => L[1].cells;
  const cases = [
    // the record and its lines
    ['a record of another commit', (L) => { L[0].code = 'ffffffff'; }],
    ['another list', (L) => { L[0].list = 'x'.repeat(64); }],
    ['another seed', (L) => { L[0].seed = 1; }],
    ['other rules', (L) => { L[0].rules = { ...L[0].rules, theta: 31 }; }],
    ['a census that is not the list\'s', (L) => { L[0].censuses[0].w0 = 8050; }],
    ['one measure less than the pilot\'s', (L) => { L.at(-1).measuresChecked = 12; }],
    ['another fingerprint', (L) => { L.at(-1).fingerprint = 'abcd1235'; }],
    ['a checkpoint missing', (L) => { L.at(-1).checkpoints -= 1; }],
    ['a fail line', (L) => { L.splice(1, 0, { type: 'fail', why: 'x' }); }],
    ['an appearance line missing', (L) => { L.splice(1, 1); }],
    ['a cell that is not the list\'s', (L) => { A(L)[0].cell = 101; }],
    ['an end that is not one of the four', (L) => { A(L)[0].chain.end = 'copy'; }],
    // auditor 1's 14 and auditor 2's 5 (audit 47), in this record's form
    ['a birth with N negative (auditor 1)', (L) => { const m = A(L)[0].chain.material; m.start = -6; m.N = -6 + m.mutation; m.H = P - m.N; }],
    ['a birth with more mutated bytes than N (auditor 1)', (L) => { const m = A(L)[0].chain.material; m.mutation = m.N + 1; }],
    ['a birth with bytes from heritable holders and no holder (auditor 1)', (L) => { A(L)[0].chain.material.sources = []; }],
    ['an inheritance with a count negative (auditor 1, auditor 2)', (L) => { const m = A(L)[1].chain.hops[0].material; m.start = -1; m.N = 23; m.H = 41; }],
    ['an inheritance whose holder that gave most gave 0 (auditor 1, auditor 2)', (L) => { A(L)[1].chain.hops[0].material.given = 0; }],
    ['an inheritance with no holder (auditor 1)', (L) => { A(L)[1].chain.hops[0].material.sources = []; }],
    ['an inheritance whose holders give fewer bytes than H (auditor 1)', (L) => { A(L)[1].chain.hops[0].material.sources[0].n = 39; A(L)[1].chain.hops[0].material.given = 39; }],
    ['a holder\'s phase that is neither of the two (auditor 1, auditor 2)', (L) => { A(L)[1].chain.hops[0].toPhase = 'X'; }],
    ['a mutation acquisition whose holder is at the mutation\'s own point or later (auditor 1)', (L) => { const x = A(L)[1].chain.hops[0]; x.step = 'mutation'; x.point = { e: 9049, ph: 'I' }; x.states = { before: NOT, after: YES, mutated: 3 }; x.material.sources[0].e = 9050; x.material.sources[0].ph = 'M'; x.toEpoch = 9050; x.toPhase = 'M'; }],
    ['a hop to the same cell at the step\'s own point (auditor 1: a replacement to itself)', (L) => { const x = A(L)[1].chain.hops[0]; x.material.sources[0].cell = 200; x.material.sources[0].e = 9050; x.material.sources[0].ph = 'I'; x.to = 200; x.toEpoch = 9050; x.toPhase = 'I'; }],
    ['an earlier lineage at an epoch that is not the last hop\'s holder (auditor 1)', (L) => { A(L)[1].chain.epoch = 8999; }],
    ['an earlier lineage of the dominant group in a census with none (auditor 1)', (L) => { L[0] = L[0]; }, { list: { branches: [{ ...list.branches[0], censuses: [{ ...list.branches[0].censuses[0], earlier: { dominant: [], other: [progE], lineages: { dominant: 0, other: 1 } } }] }] } }],
    ['the sensitivity with more bytes from heritable holders than the main rule (auditor 1)', (L) => { A(L)[1].chain.hops[0].material.Hk = 41; }],
    ['the sensitivity with fewer bytes past K than the main rule\'s holders past K (auditor 1)', (L) => { const m = A(L)[1].chain.hops[0].material; m.Hk = 35; m.Uk = 2; }],
    ['a birth with 1,000 mutated bytes (auditor 2)', (L) => { A(L)[0].chain.material.mutation = 1000; }],
    ['a hop with no states (auditor 2: a replacement without its states)', (L) => { delete A(L)[1].chain.hops[0].states; }],
    // the corrected rule's own
    ['a renewal with fewer than 33 bytes entered', (L) => { A(L)[2].chain.entered = 32; }],
    ['a renewal whose state before is not heritable', (L) => { A(L)[2].chain.states.before = NOT; }],
    ['an acquisition whose state before is heritable', (L) => { A(L)[1].chain.hops[0].states.before = YES; }],
    ['a birth whose state after is not heritable', (L) => { A(L)[0].chain.states.after = NOT; }],
    ['a birth with half its bytes from heritable holders', (L) => { const m = A(L)[0].chain.material; m.H = 32; m.N = 32; m.start = 32; m.Hk = 32; m.sources = [{ cell: 300, e: 9000, ph: 'I', n: 32 }]; }],
    ['an inheritance with fewer than half its bytes from heritable holders', (L) => { const m = A(L)[1].chain.hops[0].material; m.H = 31; m.N = 33; m.start = 33; m.Hk = 31; m.sources[0].n = 31; m.given = 31; }],
    ['counts that do not add up to 64', (L) => { A(L)[0].chain.material.N = 60; }],
    ['a point that is not the step\'s', (L) => { A(L)[0].chain.point = { e: 9099, ph: 'I' }; }],
    ['a birth after the census', (L) => { const c = A(L)[0].chain; c.epoch = 9300; c.point = { e: 9300, ph: 'M' }; }],
    ['a birth at the window\'s start', (L) => { const c = A(L)[0].chain; c.epoch = 8000; c.point = { e: 8000, ph: 'M' }; }],
    ['a birth not where the chain is', (L) => { A(L)[0].chain.cell = 101; }],
    ['a hop that does not move to the holder that gave most', (L) => { A(L)[1].chain.hops[0].to = 301; }],
    ['holders out of order', (L) => { const m = A(L)[1].chain.hops[0].material; m.sources = [{ cell: 301, e: 9000, ph: 'I', n: 10 }, { cell: 300, e: 9000, ph: 'I', n: 30 }]; m.given = 10; A(L)[1].chain.hops[0].to = 301; }],
    ['a holder later than the step\'s point', (L) => { const x = A(L)[1].chain.hops[0]; x.material.sources[0].e = 9050; x.material.sources[0].ph = 'I'; x.toEpoch = 9050; x.toPhase = 'I'; A(L)[1].chain.epoch = 9050; }],
    ['the earlier lineage\'s window not in its state', (L) => { A(L)[1].chain.state = NOT; }],
    ['an earlier lineage on a walk with fewer than half the bytes followed', (L) => { const c = A(L)[1].chain; c.where = 'walk'; c.hops = []; c.cell = 200; c.epoch = 9200; c.phase = 'I'; c.held = '0000000000000fff'; }],
    ['an earlier lineage on a walk whose window lies outside the bytes followed', (L) => { const c = A(L)[1].chain; c.where = 'walk'; c.hops = []; c.cell = 200; c.epoch = 9200; c.phase = 'I'; c.held = '7fff7fff7fff7fff'; }],
    ['a sensitivity\'s end at a hop that counts half within K', (L) => { const c = A(L)[1].chain; c.sensitivity = { end: 'birth', cell: 200, epoch: 9050, step: 'interaction', kind: 'acquisition', Hk: 40, Uk: 0, hopIndex: 0 }; }],
    ['a hop counting fewer than half within K, and no sensitivity\'s end', (L) => { const m = A(L)[1].chain.hops[0].material; m.Hk = 20; m.Uk = 20; }],
    ['older not at the window\'s start', (L) => { L[2].cells[0].chain.epoch = 8050; }],
    ['an unresolved end with too few hops', (L) => { A(L)[0].chain = { end: 'unresolved', why: 'hops', cell: 100, hops: [], sensitivity: null }; }],
    ['a reference lineage\'s cell followed after one that reached a birth', (L) => { L[2].cells.push({ cell: 402, chain: birth(402, 8900) }); }],
    ['a reference lineage\'s cells that stop before one reaches a birth', (L) => { L[2].cells.pop(); }],
    ['a reference lineage\'s cells that are not the list\'s', (L) => { L[2].cells[1].cell = 403; }],
    ['the reference lineage\'s line missing', (L) => { L.splice(2, 1); }],
  ];
  let rejected = 0;
  for (const [what, mut, extra] of cases) {
    const L = make(); mut(L);
    const p = run(L, extra);
    if (p.length) rejected++; else out(`   FAIL accepted: ${what}`);
  }
  check(rejected === cases.length, `${rejected} of ${cases.length} impossible records rejected (the 14 cases of auditor 1 and the 5 of auditor 2 among them)`);
  // a holder is a cell at a point (prova-1): holders after the step's point, from bytes that entered during the walk, are possible, and so is
  // the step's own cell before a later interaction (a byte that left it and came back); each impossible variant, for its own reason
  const hop0 = (L) => A(L)[1].chain.hops[0];
  // the move, as the rule makes it: the cell that gave most, its points together, at its point that gave most (cell 301 below: 20 + 18)
  const withSources = (L, sources, H = 40, move = null) => {
    const x = hop0(L);
    const by = {};
    for (const s of sources) by[s.cell] = (by[s.cell] || 0) + s.n;
    const given = Math.max(...Object.values(by)), to = move ?? sources.find((s) => by[s.cell] === given);
    x.material = { ...x.material, H, N: P - H, start: P - H, mutation: 0, Hk: H, Uk: 0, sources, given };
    x.to = to.cell; x.toEpoch = to.e; x.toPhase = to.ph;
    const ch = A(L)[1].chain;   // the earlier lineage at the holder moved to (the synthetic state is the same)
    ch.cell = to.cell; ch.epoch = to.e; ch.phase = to.ph;
  };
  const twoPoints = [{ cell: 300, e: 9000, ph: 'I', n: 22 }, { cell: 301, e: 9000, ph: 'I', n: 20 }, { cell: 301, e: 9100, ph: 'M', n: 18 }];
  const fine = [
    ['another cell after the step\'s point', [{ cell: 300, e: 9000, ph: 'I', n: 30 }, { cell: 301, e: 9100, ph: 'M', n: 10 }]],
    ['the same cell at two points', [{ cell: 300, e: 9000, ph: 'I', n: 30 }, { cell: 300, e: 9100, ph: 'M', n: 10 }]],
    ['the step\'s own cell before a later interaction', [{ cell: 300, e: 9000, ph: 'I', n: 30 }, { cell: 200, e: 9100, ph: 'M', n: 10 }]],
    ['a cell that gave most at two points, the move to its point that gave most', twoPoints, 60],
  ].map(([what, s, H]) => { const L = make(); withSources(L, s, H); const p = run(L); return p.length ? `${what}: ${p.join('; ')}` : null; }).filter(Boolean);
  check(fine.length === 0, `holders after the step's point that can be, and a cell that gave most at two points: accepted${fine.length ? ` (${fine.join(' | ')})` : ''}`);
  const moves = [
    ['the move to the point that gave most, when another cell gave more at two points (prova-2)', twoPoints[0]],
    ['the move to the right cell at its point that gave fewer', twoPoints[2]],
  ].map(([what, move]) => { const L = make(); withSources(L, twoPoints, 60, move); const p = run(L); return p.some((q) => q.includes('does not move to the cell that gave most')) ? null : `${what}: ${p.join('; ') || 'accepted'}`; }).filter(Boolean);
  check(moves.length === 0, `a move to another holder than the cell that gave most, at its point that gave most: rejected${moves.length ? ` (${moves.join(' | ')})` : ''}`);
  const own = [
    ['a holder at the walk\'s start', [{ cell: 300, e: 9000, ph: 'I', n: 30 }, { cell: 301, e: 9250, ph: 'I', n: 10 }], 40, 'not before the walk'],
    ['the same holder twice', [{ cell: 300, e: 9000, ph: 'I', n: 30 }, { cell: 300, e: 9000, ph: 'I', n: 10 }], 40, 'repeated'],
    ['33 bytes from holders after the step\'s point', [{ cell: 300, e: 9000, ph: 'I', n: 31 }, { cell: 301, e: 9100, ph: 'M', n: 17 }, { cell: 302, e: 9120, ph: 'M', n: 16 }], 64, 'entered during the walk'],
    ['the step\'s own cell after its point, after an interaction', [{ cell: 300, e: 9000, ph: 'I', n: 30 }, { cell: 200, e: 9100, ph: 'I', n: 10 }], 40, 'own cell after its point'],
  ].map(([what, s, H, why]) => { const L = make(); withSources(L, s, H); const p = run(L); return p.some((q) => q.includes(why)) ? null : `${what}: ${p.join('; ') || 'accepted'}`; }).filter(Boolean);
  check(own.length === 0, `holders after the step's point that cannot be: each rejected for its own reason${own.length ? ` (${own.join(' | ')})` : ''}`);
  check(validate({ list, records: new Map(), files: [], pilot, code }).problems.length > 0, 'no record: rejected');
  check(validate({ list, records: new Map([['b1', make()]]), files: ['b1.jsonl.gz', 'b2.jsonl.gz'], pilot, code }).problems.length > 0, 'a file more in the folder: rejected');
}

// 5. The analysis, on synthetic records of every branch of the list
out('\n5. The analysis (analisi.mjs), on synthetic records of every branch of the list, with a known answer');
{
  const list = JSON.parse(readFileSync(join(ROOT, LIST), 'utf8'));
  const readJsonl = (rel) => readFileSync(join(ROOT, rel), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  const pilot = pilotFacts(list, readJsonl);
  const rr = makeRng(3600000501, 'v2');
  let junk = Uint8Array.from({ length: P }, () => (rr() * 256) | 0); while (her(junk)) junk = Uint8Array.from({ length: P }, () => (rr() * 256) | 0);
  const NOT = Buffer.from(junk).toString('hex'), YES = Buffer.from(R1).toString('hex');
  const code = '0123abcd';
  // the known answer: the aged soup's cells end in births of their own; the shuffled soup's, older; the fresh soup's, at a birth that each
  // census's reference lineages also reach (so, an earlier lineage, by origin); every reference lineage's single followed cell, that birth
  const mat = (H) => ({ H, N: P - H, start: P - H, mutation: 0, Hk: H, Uk: 0, maxHops: 1, sources: H ? [{ cell: 1, e: 1, ph: 'I', n: H }] : [] });
  const birth = (cell, epoch) => ({ end: 'birth', cell, epoch, step: 'interaction', kind: 'acquisition', entered: 64, point: { e: epoch, ph: 'M' }, material: mat(0), states: { before: NOT, after: YES, partner: cell + 1, partnerBefore: NOT }, hops: [], sensitivity: null });
  const older = (cell, w0) => ({ end: 'older', cell, epoch: w0, hops: [], sensitivity: null });
  const dir = mkdtempSync(join(tmpdir(), 'regla-corregida-prova-'));
  for (const b of list.branches) {
    const L = [{ type: 'start', branch: b.id, world: b.world, soup: b.soup, code, node: process.version, list: LIST_SHA256, seed: pilot.get(b.id).seed, start: b.start, end: b.end, rules: { ...RULES }, censuses: b.censuses.map((c) => ({ epoch: c.epoch, w0: c.w0 })) }];
    const cps = new Set();
    for (const c of b.censuses) {
      for (let e = c.w0; e <= c.epoch; e += 50) cps.add(e);
      const shared = (cell) => birth(cell, c.w0 + 1);
      const end = (cell) => (b.soup === 'continue' ? birth(cell, c.w0 + 2) : b.soup === 'shuffle-all' ? older(cell, c.w0) : birth(c.appearances[0].cells[0], c.w0 + 1));
      const fresh = (cell) => ({ ...shared(c.appearances[0].cells[0]), hops: cell === c.appearances[0].cells[0] ? [] : [{ cell, epoch: c.epoch, step: 'interaction', kind: 'acquisition', entered: 64, point: { e: c.epoch, ph: 'M' }, material: { ...mat(64), sources: [{ cell: c.appearances[0].cells[0], e: c.w0 + 1, ph: 'I', n: 64 }], given: 64 }, to: c.appearances[0].cells[0], toEpoch: c.w0 + 1, toPhase: 'I', states: { before: NOT, after: YES, partner: c.appearances[0].cells[0], partnerBefore: YES } }] });
      for (const y of c.appearances) L.push({ type: 'appearance', id: y.id, census: c.epoch, w0: c.w0, timeRule: y.timeRule, cells: y.cells.map((cell) => ({ cell, chain: b.soup === 'reinit' ? fresh(cell) : end(cell) })) });
      for (const x of c.references) {
        const first = c.appearances[0].cells[0];
        const ch = x.first === c.w0 ? older(x.cells[0], c.w0)
          : { ...shared(first), hops: [{ cell: x.cells[0], epoch: x.first, step: 'interaction', kind: 'acquisition', entered: 64, point: { e: x.first, ph: 'M' }, material: { ...mat(64), sources: [{ cell: first, e: c.w0 + 1, ph: 'I', n: 64 }], given: 64 }, to: first, toEpoch: c.w0 + 1, toPhase: 'I', states: { before: NOT, after: YES, partner: first, partnerBefore: YES } }] };
        const cells = [{ cell: x.cells[0], chain: ch }];
        if (ch.end === 'older') for (const cell of x.cells.slice(1)) cells.push({ cell, chain: older(cell, c.w0) });
        L.push({ type: 'reference', id: x.id, census: c.epoch, w0: c.w0, first: x.first, rooted: x.rooted, cells });
      }
    }
    L.push({ type: 'end', branch: b.id, measuresChecked: pilot.get(b.id).measures, fingerprint: pilot.get(b.id).fingerprint, checkpoints: cps.size, replays: 1, heritabilityTests: 1, seconds: 1, rssMB: 1 });
    writeFileSync(join(dir, `${b.id}.jsonl.gz`), gzipSync(Buffer.from(L.map((x) => JSON.stringify(x)).join('\n') + '\n')));
  }
  const res = spawnSync(process.execPath, [join(ROOT, 'fase2/resultats/arrelament/regla-corregida/analisi.mjs'), '--code', code, '--registres', dir], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const txt = res.stdout;
  const row = (soup) => (txt.split('\n').find((l) => l.trim().startsWith(soup)) ?? '').trim().split(/\s+/).slice(1).map(Number);
  const aged = row('aged'), shuffled = row('shuffled'), fresh = row('fresh');
  out(`   the classes' table: aged ${aged.join(' ')}; shuffled ${shuffled.join(' ')}; fresh ${fresh.join(' ')} (exit code ${res.status})`);
  if (res.status !== 0) out(`   ${(txt + res.stderr).split('\n').slice(-6).join(' | ')}`);
  check(res.status === 0 && aged[0] === 33 && shuffled[0] === 14 && fresh[0] === 8, 'the analysis runs, and counts the 33, 14 and 8 failed appearances');
  check(aged[1] === 33 && shuffled[3] === 14, 'the aged soup\'s are births, the shuffled soup\'s older');
  check(fresh[2] + fresh[1] === 8, 'the fresh soup\'s reach the births its censuses\' reference lineages also reach (earlier lineage, by origin, where there is a reference lineage)');
  check(/8\. The reading/.test(txt) && /The aged soup's time-rule removals: 16/.test(txt) && /\(skipped: synthetic records\)/.test(txt), 'the reading is printed, with the aged soup\'s 16 time-rule removals; the comparison with entry 30, skipped');
  const bad = spawnSync(process.execPath, [join(ROOT, 'fase2/resultats/arrelament/regla-corregida/analisi.mjs'), '--code', 'ffffffff', '--registres', dir], { encoding: 'utf8' });
  check(bad.status === 1 && /Nothing is analysed/.test(bad.stdout), 'with another commit, the analysis reads nothing (exit code 1)');
  rmSync(dir, { recursive: true, force: true });
}

out(`\n${failures ? `${failures} checks FAILED` : 'every check passes'}`);
process.exit(failures ? 1 : 0);
