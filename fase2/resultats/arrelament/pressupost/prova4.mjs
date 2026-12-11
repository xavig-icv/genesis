// The budget (exploratory; the note, README.md): the checks of valida4.mjs, what audit 51 asked for before the validator validates any new
// record. No world is run; each check says what it shows.
//   1. the counter note's two real records (../comptador/registres/, entry 34) are valid by valida4.mjs, every stop's decision made again:
//      the producer's output meets both bounds of AU2-264 and carries the right `tria`;
//   2. impossible variants of those records, each rejected for its own reason (the reason the check names is among the problems):
//      AU2-264 at a walk's end after a hop (more positions held than the bytes passed; with no byte moved, a position held outside them),
//      with the window's bits, offsets and cover made again from the false positions so that only the new check can catch it; AU2-265 (no
//      `tria`, a false one), each of them accepted by valida3.mjs (the gap the check closes); and X-156's case (a count that is negative or
//      not an integer), which valida3.mjs already rejected;
//   3. walkHeldProblems() on its own, at the three kinds of hop (to a holder whose bytes given carry its heredity, so that the walk follows
//      them; to a holder whose bytes do not, so that it follows all 64; recombined) and with no hop: what it rejects and what it accepts;
//   4. the producer to the validator on synthetic histories (auditor 1's at audit 51, moguts-a2.mjs, with the stand-in census test: heritable
//      if the first two bytes are 1 and 2): C, a copy within the cell (2 bytes moved, 3 moves), and L, a byte that moves and then comes from
//      the partner (1 and 1): valid as they come, rejected with one move more than the walk's interactions allow;
//   5. validateSample() on a test sample of the runs before the note (previ/mostra-1: chains of previ/temps-3's census, the end of the
//      7014 window of entry 32, out of the draw, with a seed of no draw of the note): drawOrder sorted is pick's draw; the test sample is
//      valid in test mode and rejected out of it (its census starts at --from); a sample stopped by the limit after its first chain is
//      valid; each impossible variant (the draw, the order, the chain lines, the limit's fields, the head, the hours, tria, the cost, the
//      census record's SHA-256) is rejected for its own reason.
//
//   node fase2/resultats/arrelament/pressupost/prova4.mjs
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { fromHex } from '../../../inert.js';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { ROOT, sha256 } from '../registre-copies/dades.mjs';
import { createHeritability, createRawTest, createCarries, chain, withStates, heldCover, maskFromHex, maskHex, popcount } from '../comptador/cadena5.mjs';
import { LIST, LIST_SHA256, readTria, TRIA_SHA256 } from '../comptador/comu.mjs';
import { validate, validateSample, pilotFacts, checkChain, walkHeldProblems } from './valida4.mjs';
import { pick } from '../../../../eines/tria.mjs';
import { drawOrder } from './comu.mjs';
import { validate as validate3 } from '../comptador/valida3.mjs';

const P = 64;
let failed = 0;
const ok = (cond, what) => { console.log(`   ${cond ? 'ok  ' : 'FAIL'} ${what}`); if (!cond) failed++; };
const T = readTria().winMin;
console.log(`The budget: the checks of valida4.mjs (exploratory). The code: ${codeVersion()}, ${process.version}. The window rule: ${T} of a window's 16 bytes (tria.json).`);

// 1. The counter note's two real records
console.log('\n1. The counter note\'s two real records, by valida4.mjs');
const listText = readFileSync(join(ROOT, LIST));
const list = JSON.parse(listText.toString());
const BR = ['7014-continue-natural', '7037-shuffle-all-natural'];
const CODE = '187f3f7f';
const dir = join(ROOT, 'fase2/resultats/arrelament/comptador/registres');
const files = readdirSync(dir).filter((f) => f.endsWith('.jsonl.gz'));
const gz = (f) => gunzipSync(readFileSync(f)).toString().trim().split('\n').map((l) => JSON.parse(l));
const records = new Map(BR.map((id) => [id, gz(join(dir, `${id}.jsonl.gz`))]));
const her = createHeritability();
const carries = createCarries(createRawTest());
const pilot = pilotFacts(list, (rel) => readFileSync(join(ROOT, rel)));
const run = (recs) => validate({ list, listSha256: sha256(listText), records: recs, files, pilot, code: CODE, winMin: T, her, carries, branches: BR });
ok(sha256(listText) === LIST_SHA256, 'the list is entry 31\'s (its SHA-256)');
const v0 = run(records);
ok(v0.problems.length === 0 && v0.n === 11, `both records valid, 11 chains (${v0.n}; ${v0.problems.join(' | ') || 'no problems'})`);

// the walk ends at an earlier lineage, with the index of lineages detected before that their line uses (as validate does)
const indexOf = (dominant, other) => {
  if (!dominant.length && !other.length) return null;
  const ix = new CarrierIndex();
  if (dominant.length) ix.add(dominant.map(fromHex), 1);
  if (other.length) ix.add(other.map(fromHex), 2);
  return ix;
};
const ends = [];
for (const id of BR) {
  const b = list.branches.find((z) => z.id === id), recs = records.get(id);
  recs.forEach((l, li) => {
    if (l.type !== 'appearance' && l.type !== 'reference') return;
    const c = b.censuses.find((z) => z.epoch === l.census);
    const y = (l.type === 'appearance' ? c.appearances : c.references).find((z) => z.id === l.id);
    const ix = l.type === 'appearance' ? indexOf(c.earlier.dominant, c.earlier.other) : indexOf(y.earlier, []);
    l.cells.forEach((x, k) => { if (x.chain.end === 'earlier lineage' && x.chain.where === 'walk') ends.push({ id, li, k, ix, ch: x.chain }); });
  });
}
const passedOf = (ch) => {
  const last = ch.hops.at(-1);
  if (!last) return new Uint8Array(P).fill(1);
  return maskFromHex(last.material.sources.find((z) => z.cell === last.to && z.e === last.toEpoch && z.ph === last.toPhase).at);
};
const afterHop = ends.filter((e) => e.ch.hops.length > 0);
console.log(`   the walk ends at an earlier lineage: ${ends.length}, ${afterHop.length} after a hop (held/passed: ${ends.map((e) => `${popcount(maskFromHex(e.ch.held))}/${popcount(passedOf(e.ch))}`).join(', ')})`);
ok(ends.length === 6 && afterHop.length === 3, 'six walk ends, three after a hop (entry 34)');
ok(ends.every((e) => walkHeldProblems(e.ch, maskFromHex(e.ch.held)).length === 0), 'all six meet both bounds of AU2-264 (walkHeldProblems: no problem)');
ok(BR.every((id) => records.get(id)[0].tria === TRIA_SHA256), 'both start lines carry the closing note\'s tria.json SHA-256');

// 2. Impossible variants of the real records
console.log('\n2. Impossible variants of the real records, each rejected for its own reason');
const clone = () => new Map(BR.map((id) => [id, records.get(id).map((l) => JSON.parse(JSON.stringify(l)))]));
const run3 = (recs) => validate3({ list, listSha256: sha256(listText), records: recs, files, pilot, code: CODE, winMin: T, her, carries, branches: BR });
// old: 'accepts' (a gap of valida3.mjs that the new check closes) or 'rejects' (valida3.mjs already rejected it)
const rejects = (recs, reason, what, old) => {
  const v = run(recs), v3 = run3(recs);
  ok(v.problems.length > 0 && v.problems.some((p) => p.includes(reason)), `${what}: rejected${v.problems.some((p) => p.includes(reason)) ? ' for that reason' : ` (but not for that reason: ${v.problems.join(' | ') || 'no problems'})`}`);
  ok(old === 'accepts' ? v3.problems.length === 0 : v3.problems.length > 0, `   and by valida3.mjs: ${v3.problems.length ? 'rejected' : 'accepted'} (${old === 'accepts' ? 'the gap' : 'as before'})`);
};
// the end's fields made again from the false positions: only the new check can catch it
const withHeld = (recs, e, held) => {
  const x = recs.get(e.id)[e.li].cells[e.k].chain;
  const g = heldCover(e.ix, Uint8Array.from(x.state.match(/../g), (h) => parseInt(h, 16)), held, T);
  Object.assign(x, { held: maskHex(held), bits: g.bits, at: g.at, cover: g.cover });
  return g;
};
for (const e of afterHop) {
  const passed = passedOf(e.ch);
  // (a) more positions held than the bytes passed: every position
  {
    const recs = clone();
    const g = withHeld(recs, e, new Uint8Array(P).fill(1));
    rejects(recs, 'more positions held than the bytes passed', `${e.id} ${e.ch.cell}: held 64 of ${popcount(passed)} passed (the window made again: bits ${g.bits}, cover ${g.cover})`, 'accepts');
  }
  // (b) no byte moved, a position held outside the bytes passed: one held position that is not in the window found traded for one outside
  if (e.ch.moved === 0) {
    const recs = clone();
    const held = maskFromHex(e.ch.held);
    const inWin = new Uint8Array(P);
    for (const a of e.ch.at) if (a >= 0) for (let q = 0; q < 16; q++) inWin[(a + q) % P] = 1;
    const out = [...Array(P).keys()].find((j) => !passed[j]);
    const drop = [...Array(P).keys()].find((j) => held[j] && !inWin[j]);
    if (out === undefined || drop === undefined) { console.log(`   (${e.id} ${e.ch.cell}: no position outside the bytes passed, or none to drop: not built)`); continue; }
    held[drop] = 0; held[out] = 1;
    const g = withHeld(recs, e, held);
    rejects(recs, 'a position held outside the bytes passed', `${e.id} ${e.ch.cell}: no byte moved, position ${out} held outside the ${popcount(passed)} passed (bits ${g.bits}, cover ${g.cover})`, 'accepts');
  } else console.log(`   (${e.id} ${e.ch.cell}: a byte moved on its walk, so a position held outside the bytes passed can be; the case is not built)`);
}
{ const recs = clone(); delete recs.get(BR[0])[0].tria; rejects(recs, 'tria.json', `${BR[0]}: a start line with no tria`, 'accepts'); }
{ const recs = clone(); recs.get(BR[0])[0].tria = '0'.repeat(64); rejects(recs, 'tria.json', `${BR[0]}: a start line with a false tria (64 zeros)`, 'accepts'); }
{
  const v = validate({ list, listSha256: sha256(listText), records, files, pilot, code: CODE, winMin: T, her, carries, branches: BR, tria: 'f'.repeat(64) });
  ok(v.problems.length > 0 && v.problems.every((p) => p.includes('tria.json')), 'the real records against another tria expected (the synthetic mode given one that is not theirs): rejected, for that reason only');
}
// X-156: a count that is negative or not an integer, at a stop of the first chain with a stop
const firstStop = (recs) => { for (const id of BR) for (const l of recs.get(id)) for (const x of l.cells ?? []) if (x.chain.hops.length) return x.chain.hops[0]; return null; };
for (const [k, v] of [['moved', -1], ['moves', -1], ['moved', 0.5], ['moves', 1.5]]) {
  const recs = clone();
  firstStop(recs)[k] = v;
  rejects(recs, 'two counts', `a stop with ${k} = ${v}`, 'rejects');
}

// 3. walkHeldProblems() on its own, at the three kinds of hop and with no hop
console.log('\n3. walkHeldProblems() on its own, at the three kinds of hop and with no hop');
const mk = (pos) => { const m = new Uint8Array(P); for (const j of pos) m[j] = 1; return m; };
const range = (a, b) => [...Array(b - a).keys()].map((i) => a + i);
const hop = (choice, at, extra = {}) => ({ choice, to: 7, toEpoch: 10, toPhase: 'M', material: { sources: [{ cell: 7, e: 10, ph: 'M', at: maskHex(at) }] }, ...extra });
const given = mk(range(0, 20));
const kinds = {
  'a holder whose bytes given carry its heredity (the walk follows them)': hop('holder', given, { holderTest: { k: 16, t: 16 } }),
  'a holder whose bytes given do not (the walk follows all 64)': hop('holder', given, { holderTest: { k: 0, t: 17 }, necessity: { k: 0, t: 17 } }),
  'recombined': hop('recombined', given),
};
for (const [name, x] of Object.entries(kinds)) {
  const ch = { hops: [x], moved: 0 };
  ok(walkHeldProblems(ch, mk(range(0, 20))).length === 0, `${name}: held = the 20 bytes passed, no byte moved: accepted`);
  ok(walkHeldProblems(ch, mk(range(2, 18))).length === 0, `${name}: held inside the bytes passed (16 of 20): accepted`);
  ok(walkHeldProblems(ch, mk(range(0, 21))).some((p) => p.includes('more positions held')), `${name}: 21 held of 20 passed: rejected`);
  ok(walkHeldProblems(ch, mk([...range(1, 20), 40])).some((p) => p.includes('outside the bytes passed')), `${name}: 20 held, one outside the bytes passed, no byte moved: rejected`);
  ok(walkHeldProblems({ ...ch, moved: 1 }, mk([...range(1, 20), 40])).length === 0, `${name}: the same with a byte moved on the walk: accepted (a byte that moved can be held elsewhere)`);
  ok(walkHeldProblems({ hops: [{ ...x, material: { sources: [] } }], moved: 0 }, mk(range(0, 16))).length > 0, `${name}: a hop with no bytes given: rejected`);
}
ok(walkHeldProblems({ hops: [], moved: 0 }, new Uint8Array(P).fill(1)).length === 0, 'no hop: all 64 passed, so 64 held is accepted (no case of either bound can be built)');

// 4. The producer to the validator on synthetic histories (auditor 1's cases at audit 51)
console.log('\n4. The producer to the validator: auditor 1\'s synthetic histories C and L');
const herS = (b) => b[0] === 1 && b[1] === 2;
const carriesS = createCarries(herS);
const hexOf = (a) => Buffer.from(a).toString('hex');
const rec = (A, M, I, x = {}) => ({ A, M, I, mut: [], partner: -1, half: -1, Pm: null, prov: null, ...x });
const hist = (cells) => ({
  rec: (c, e) => { const r = cells[c]?.[e]; if (!r) throw new Error(`no record of ${c} at ${e}`); return r; },
  state(c, e, ph, w0) { return ph === 'I' && e === w0 ? this.rec(c, w0 + 1).A : ph === 'I' ? this.rec(c, e).I : this.rec(c, e).M; },
});
const build = (provs) => {
  const Z = Uint8Array.from({ length: P }, (_, j) => 200 + (j % 50));
  let S = Uint8Array.from({ length: P }, (_, j) => (j === 0 ? 1 : j === 1 ? 2 : 10 + j));
  const cells = { 3: {}, 4: {} };
  for (let e = 1; e <= 3; e++) {
    const prov = provs[e] ?? Uint8Array.from({ length: P }, (_, j) => j);
    const I = Uint8Array.from({ length: P }, (_, p) => (prov[p] >= P ? Z[prov[p] - P] : S[prov[p]]));
    cells[3][e] = rec(S, S, I, { partner: 4, half: 0, Pm: Z, prov });
    cells[4][e] = rec(Z, Z, Z);
    S = I;
  }
  return hist(cells);
};
const provWith = (pairs) => Uint8Array.from({ length: P }, (_, p) => (p in pairs ? pairs[p] : p));
const cases = {
  'C, a copy within the cell': [build({ 3: provWith({ 10: 11 }), 2: provWith({ 11: 20 }) }), 2, 3],
  'L, a byte that moves and then comes from the partner': [build({ 3: provWith({ 30: 31 }), 2: provWith({ 31: P + 31 }) }), 1, 1],
};
for (const [name, [h, wantMoved, wantMoves]] of Object.entries(cases)) {
  const ch = chain(h, herS, carriesS, { cell: 3, e: 3, ph: 'I' }, 0, null, { winMin: T });
  const opts = { cell: 3, start: 3, w0: 0, n: 64 * 64, W: 64, radius: 64, her: herS, carries: carriesS, ix: null, dominant: false, program: hexOf(h.state(3, 3, 'I', 0)), winMin: T };
  ok(ch.moved === wantMoved && ch.moves === wantMoves, `${name}: moved ${ch.moved}, moves ${ch.moves} (as auditor 1 found: ${wantMoved} and ${wantMoves})`);
  ok(checkChain(withStates(h, ch), opts).length === 0, `${name}: valid as it comes`);
  ok(checkChain(withStates(h, { ...ch, moves: ch.moved * 3 + 1 }), opts).length > 0, `${name}: with ${ch.moved * 3 + 1} moves (one more than ${ch.moved} bytes times 3 interactions): rejected`);
}

// 5. validateSample() on a test sample, and impossible variants of it
console.log('\n5. validateSample() on a test sample of temps-3\'s census (previ/mostra-1), and impossible variants of it');
const pdir = join(ROOT, 'fase2/resultats/arrelament/pressupost/previ');
const cenBytes = readFileSync(join(pdir, 'temps-3.census.jsonl.gz'));
const Cn = gunzipSync(cenBytes).toString().trim().split('\n').map((l) => JSON.parse(l));
const Sm = gz(join(pdir, 'mostra-1.sample.jsonl.gz'));
const vs = (sample, extra = {}) => validateSample({ list, listSha256: sha256(listText), sample, census: Cn, censusSha256: sha256(cenBytes), pilot, code: Sm[0].code, winMin: T, her, carries, pick, test: true, ...extra });
const has = (v, re) => v.problems.some((q) => re.test(q));
const copyOf = (x) => JSON.parse(JSON.stringify(x));
const idx = Cn.filter((l) => l.type === 'acquisition').map((_, i) => i);
let same = true;
for (const seed of [1, 7, 20261211, 4294967295]) for (const k of [0, 1, 3, 30, idx.length]) {
  if (k > idx.length) continue;
  if (JSON.stringify([...drawOrder(seed, k, idx)].sort((a, b) => a - b)) !== JSON.stringify(pick(seed, k, idx))) same = false;
}
ok(same, `drawOrder sorted is pick's draw (4 seeds, sizes 0, 1, 3, 30 and all ${idx.length} acquisitions)`);
ok(Sm[0].k >= 3 && Sm.at(-1).stopped === null, `the test sample: ${Sm[0].k} chains drawn, none left by a limit`);
const vS = vs(Sm);
ok(vS.problems.length === 0 && vS.n === Sm[0].k, `valid in test mode, ${vS.n} chains (${vS.problems.slice(0, 3).join(' | ') || 'no problems'})`);
const vT = vs(Sm, { test: false });
ok(has(vT, /not complete/), `not in test mode: rejected, its census starts at --from and its start line says test (${vT.problems[0] ?? 'no problem'})`);
{
  const q = copyOf(Sm); const z = q.at(-1); z.stopped = 1; z.chains = 1; q.splice(2, q.length - 3);
  const v = vs(q);
  ok(v.problems.length === 0 && v.n === 1, `stopped by the limit after its first chain (the first of the draw's order): valid, 1 chain (${v.problems[0] ?? 'no problems'})`);
}
const variants = [
  ['the draw changed (one index)', (q) => { q[0].drawn[0] = q[0].drawn[0] === 0 ? 1 : q[0].drawn[0] - 1; }, /draw made again/],
  ['the order reversed', (q) => { q[0].order.reverse(); }, /order of the chains/],
  ['two chain lines swapped', (q) => { [q[1], q[2]] = [q[2], q[1]]; }, /draw's order/],
  ['a chain line missing', (q) => { q.splice(2, 1); }, /draw's order/],
  ['stopped, with every chain there', (q) => { const z = q.at(-1); z.stopped = q[0].k - 1; z.chains = q[0].k - 1; }, /draw's order/],
  ['stopped after 1 chain, 2 chains said and there', (q) => { const z = q.at(-1); z.stopped = 1; z.chains = 2; q.splice(3, q.length - 4); }, /limit/],
  ['a chain\'s head at another cell', (q) => { q[1].cell = (q[1].cell + 1) % 131072; }, /head is not the census/],
  ['no hours in the start line', (q) => { delete q[0].hours; }, /limit: its hours/],
  ['no tria', (q) => { delete q[0].tria; }, /tria/],
  ['a chain with no cost', (q) => { delete q[1].cost; }, /no cost/],
];
for (const [what, f, re] of variants) {
  const q = copyOf(Sm); f(q);
  const v = vs(q);
  ok(has(v, re), `${what}: rejected for it (${v.problems.find((x) => re.test(x)) ?? v.problems[0] ?? 'no problem'})`);
}
const vH = vs(Sm, { censusSha256: 'f'.repeat(64) });
ok(has(vH, /SHA-256 of the census record/), `against another census record's SHA-256: rejected (${vH.problems[0] ?? 'no problem'})`);

console.log(failed ? `\n${failed} checks fail` : '\nevery check passes');
process.exit(failed ? 1 : 0);
