// The counter (exploratory; the note, README.md): the instrument's checks, before it makes records again. The closing note's checks
// (../tancament/prova2.mjs), with this note's instrument and validator (cadena5.mjs, valida3.mjs) and the closing note's window rule
// (../tancament/tria.json), and what audit 50 asked for:
//   1. The heredity of a set of bytes (carries), as before.
//   2. The rules, one case at a time, with synthetic histories: the closing note's cases (K now with both counts), and r. the counter
//      (AUD-253 = AU2-259): auditor 1's history (two bytes swapped at 39 interactions: 2 bytes moved, 78 moves) and auditor 2's (62 bytes
//      moved at two interactions: 62 and 124), and a stop after 62 bytes moved at two interactions; s. the producer to the validator: those
//      chains and the closing note's new cases (J, its counterpart, K, the window missing one byte, the end through a recombined hop), each
//      with the states of its steps (withStates), checked by valida3.mjs's chain check with the heredity tests made again.
//   3. The chains in test worlds whose genealogy is known by construction, as before, with the window rule; and now every chain checked by
//      valida3.mjs's chain check (producer to validator, on real dynamics), and the distribution of `cover` in the control worlds (the most
//      bytes of a window of the lineage detected before among the bytes looked at, per chain), with the two counts.
//   4. The validator fails closed (valida3.mjs): the closing note's impossible records in this form, every one built so that it is
//      impossible under any window rule from 12 to 16 (AUD-254), and audit 50's (the counts: moves fewer than the bytes moved or more than
//      they allow; an earlier lineage's offsets, cover and counts at an end in the bytes given, AU2-260; a start line without the SHA-256 of
//      the pilot record it read), and what can be (two bytes moved 39 times, 62 moved twice, 64 moved 15 times).
//   5. The reading of an interval (AU2-249).
// It exits with 1 if any check fails. --without-worlds leaves out 3 (about 3 hours); --short makes 3 with 8 chains a world, a test of the
// code only (its counts of chains are not checked); --winmin N gives the window rule instead of tria.json, for the runs before the note
// with every rule from 12 to 16 (the note's output, prova-sortida.txt, is a run with every section and the rule of tria.json).
//
//   node fase2/resultats/arrelament/comptador/prova3.mjs [--without-worlds | --short] [--winmin N] > fase2/resultats/arrelament/comptador/prova-sortida.txt
import { readFileSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { PROGRAM_SIZE, OPCODES } from '../../../../fase1/bff.js';
import { makeRng } from '../../../../fase1/soup.js';
import { INERT } from '../../../inert.js';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { ROOT } from '../registre-copies/dades.mjs';
import { createWorld, createReplayer, ARITH } from '../regla-corregida/mon2.mjs';
import { createHeritability, createHistory, createRawTest, createCarries, trace, chain, appearanceClass, byOrigin, birthKey, maskHex, maskFromHex, popcount, MAX_HOPS, endClass, heldCover, withStates } from './cadena5.mjs';
import { chain as chain4 } from '../tancament/cadena4.mjs';
import { validate, pilotFacts, checkChain } from './valida3.mjs';
import { OLD, LIST_SHA256, rules, readInterval, readTria, CANDIDATES } from './comu.mjs';
import { sha256 } from '../registre-copies/dades.mjs';

const P = PROGRAM_SIZE;
const out = (s = '') => console.log(s);
let failures = 0;
const check = (ok, what) => { out(`   ${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failures++; };
const R1 = Uint8Array.from([140,221,0,221,20,164,126,32,105,126,78,173,241,242,207,220,199,45,213,101,52,91,155,79,44,60,2,125,93,71,65,217,65,5,71,141,93,141,15,5,65,217,15,71,93,125,2,60,44,79,155,91,52,101,213,45,0,0,62,82,0,77,77,0]);
const INSTR = new Set([...OPCODES].map((c) => c.charCodeAt(0)));
const R2 = R1.map((b) => { if (b === 0 || INSTR.has(b)) return b; let v = b; do { v = (v + 1) & 255; } while (v === 0 || INSTR.has(v) || v === b); return v; });
const OLDREC = gunzipSync(readFileSync(join(ROOT, OLD, 'registres/7037-shuffle-all-natural.jsonl.gz'))).toString().trim().split('\n').map((l) => JSON.parse(l));
const R22 = Uint8Array.from(OLDREC.find((l) => l.type === 'appearance' && l.id === '11000:1').cells[0].chain.hops.at(-1).states.partnerBefore.match(/../g), (x) => parseInt(x, 16));
const CORE1 = [21, 24, 25, 27, 28, 45, 47, 48, 51], CORE22 = [0, 1, 6, 7, 8, 10, 13, 14, 15, 19];   // auditor 1, audit 48 (prova-a1, §1)
const her = createHeritability();
const raw = createRawTest();
const carries = createCarries(raw);
const t0 = Date.now();
const WITHOUT_WORLDS = process.argv.includes('--without-worlds');
const SHORT = process.argv.includes('--short');
if (WITHOUT_WORLDS && SHORT) { console.error('prova3: --without-worlds or --short, not both'); process.exit(2); }
// with --short, a count of chains is not checked (8 chains a world: a test of the code only)
const atLeast = (n) => (SHORT ? 0 : n);
const wi = process.argv.indexOf('--winmin');
const T = wi >= 0 ? Number(process.argv[wi + 1]) : readTria()?.winMin;
if (!CANDIDATES.includes(T)) { console.error('prova3: no window rule (--winmin N, one of 16 to 12)'); process.exit(2); }
out(`The counter: the instrument's checks (exploratory). The code: ${codeVersion()}, ${process.version}. The window rule: ${T} of a window's 16 bytes (${wi >= 0 ? 'given' : 'tria.json'}).`);

const maskOf = (js) => { const m = new Uint8Array(P); for (const j of js) m[j] = 1; return m; };
const hexMask = (js) => maskHex(maskOf(js));
const range = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
const notIn = (js) => range(0, P).filter((j) => !js.includes(j));
const ALL = maskOf(range(0, P)), NONE = new Uint8Array(P);
const hexOf = (a) => Buffer.from(a).toString('hex');
const testSoup = (W, H, seed) => { const r = makeRng(seed, 'v2'); return Uint8Array.from({ length: W * H * P }, () => (r() * 256) | 0); };
const plantAt = (cells, prog) => cells.flatMap((c) => Array.from(prog, (v, j) => [c * P + j, v]));

// 1. The heredity of a set of bytes
out('\n1. The heredity of a set of bytes (carries): the state with only those bytes kept, the others inert bytes drawn at random, in 32 trials of the census\'s test at most');
const T1 = { c: carries(R1, maskOf(CORE1)), o: carries(R1, maskOf(notIn(CORE1))), a: carries(R1, ALL), z: carries(R1, NONE) };
const T22 = { c: carries(R22, maskOf(CORE22)), o: carries(R22, maskOf(notIn(CORE22))), a: carries(R22, ALL), z: carries(R22, NONE) };
{
  const f = (v) => `${v.k} of ${v.t}`;
  check(her(R1) && T1.c.carries && !T1.o.carries && T1.a.carries && !T1.z.carries, `R1: its 9 core positions carry its heredity (${f(T1.c)}); the other 55 do not (${f(T1.o)}); all 64 do (${f(T1.a)}); none does not (${f(T1.z)})`);
  check(her(R22) && T22.c.carries && !T22.o.carries && T22.a.carries && !T22.z.carries, `R22, 7037's replicator: its 10 core positions carry its heredity (${f(T22.c)}); the other 54 do not (${f(T22.o)}); all 64 do; none does not`);
  const fresh = createCarries(createRawTest());
  const a = fresh(R22, maskOf(CORE22)), b = fresh(R1, maskOf(CORE1));
  check(a.k === T22.c.k && a.t === T22.c.t && b.k === T1.c.k && b.t === T1.c.t, 'the same test in another instance and in another order: the same trials (the random bytes come from the state and the positions kept)');
  check([...Object.values(T1), ...Object.values(T22)].every((v) => (v.carries ? v.k === 16 : v.t - v.k === 17) && v.t >= 16 && v.t <= 32), 'each test stops as soon as its answer is known: 16 heritable, or 17 not');
  out(`   (${raw.tests()} census tests so far, ${((Date.now() - t0) / raw.tests()).toFixed(1)} ms each)`);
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
const provFrom = (from) => { const s = new Set(from); return Uint8Array.from({ length: P }, (_, j) => (s.has(j) ? P + j : j)); };
const own0 = () => Uint8Array.from({ length: P }, (_, j) => j);
const mix = (base, other, from) => { const s = new Set(from); return Uint8Array.from(base, (v, j) => (s.has(j) ? other[j] : v)); };
// the chains of the cases that the producer-to-validator tests (s, below) check again: run() keeps the next one made, with its history,
// under the tag set just before it
const made = new Map();
let tagNext = null;
const run = (h, head, w0 = 0, earlier = null) => { const ch = chain(h, her, carries, head, w0, earlier, { winMin: T }); if (tagNext) { made.set(tagNext, { h, head, w0, earlier, ch, her, carries }); tagNext = null; } return ch; };
const showCh = (ch) => `${ch.end}${ch.where ? ` (${ch.where})` : ''}${ch.kind ? ` by ${ch.kind} at ${ch.cell}@${ch.epoch}` : ''}; hops: ${ch.hops.map((x) => `${x.kind}@${x.epoch} -> ${x.to}@${x.toEpoch}${x.toPhase} (${x.choice}${x.necessity ? `, needed: ${x.necessity.k < 16}` : ''})`).join(', ') || 'none'}`;
const rr = makeRng(3600000201, 'v2');
const rand = () => Uint8Array.from({ length: P }, () => (rr() * 256) | 0);
const inertRand = () => Uint8Array.from({ length: P }, () => INERT[(rr() * INERT.length) | 0]);
let junk = rand(); while (her(junk)) junk = rand();
let kill = -1;
for (let k = 0; k < P && kill < 0; k++) { const x = R1.slice(); x[k] = x[k] === 7 ? 9 : 7; if (!her(x)) kill = k; }
const broken = R1.slice(); broken[kill] = broken[kill] === 7 ? 9 : 7;
{
  check(her(R1) && her(R2) && her(R22) && !her(junk) && kill >= 0 && !her(broken), `the census test: R1, its variant and R22 are heritable, random bytes are not; R1 has a byte whose change kills its heredity (${kill})`);
  // a. a copy of a heritable partner over random bytes
  {
    const h = Hx({ 3: { 1: rec(junk, junk, R1, { partner: 9, half: 0, Pm: R1, prov: provFrom(range(0, P)) }) }, 9: { 1: rec(R1, R1, R1) } });
    const ch = run(h, { cell: 3, e: 1, ph: 'I' });
    check(ch.end === 'older' && ch.hops.length === 1 && ch.hops[0].kind === 'acquisition' && ch.hops[0].to === 9 && ch.hops[0].toEpoch === 1 && ch.hops[0].toPhase === 'M' && ch.hops[0].choice === 'holder' && ch.hops[0].material.H === 64, `a. a copy of a heritable partner over random bytes: an acquisition, to the partner at its state before the interaction (its bytes carry the heredity); then older (${showCh(ch)})`);
  }
  // b. a broken copy, never heritable, repaired by the cell's own '+'
  {
    const prov = own0(); prov[kill] |= ARITH;
    const h = Hx({ 3: { 1: rec(broken, broken, R1, { partner: 9, half: 0, Pm: junk, prov }) }, 9: { 1: rec(junk, junk, junk) } });
    const ch = run(h, { cell: 3, e: 1, ph: 'I' });
    check(ch.end === 'birth' && ch.kind === 'acquisition' && ch.epoch === 1 && ch.material.H === 0 && ch.material.start === 63 && ch.material.arith === 1, `b. a broken copy, never heritable, repaired by the cell's own '+': a birth at that interaction (63 bytes at the window's start, one made by '+': N-2) (${showCh(ch)})`);
  }
  // c. heredity lost by a mutation and repaired by '+'
  {
    const prov = own0(); prov[kill] |= ARITH;
    const h = Hx({ 3: { 1: rec(R1, broken, broken, { mut: [kill] }), 2: rec(broken, broken, R1, { partner: 9, half: 0, Pm: junk, prov }) }, 9: { 1: rec(junk, junk, junk), 2: rec(junk, junk, junk) } });
    const ch = run(h, { cell: 3, e: 2, ph: 'I' });
    const s = ch.material?.sources ?? [];
    check(ch.end === 'assembled' && ch.kind === 'acquisition' && ch.epoch === 2 && ch.material.H === 63 && ch.material.arith === 1 && s.length === 1 && s[0].cell === 3 && s[0].e === 0, `c. heredity lost by a mutation of a core byte and repaired by '+': assembled (the 63 bytes inherited from the cell itself before the loss, and the byte '+' made, carry it only together; entry 31: inherited, by count) (${showCh(ch)})`);
  }
  // d. the transfers, as written: a byte that entered the cell from a partner has made one transfer (the most on any byte's way, which the
  // validator checks against the distance of each holder)
  {
    const path = (hold) => {
      const cells = {};
      const st = (c) => (c >= hold ? R1 : broken);
      cells[1] = { 4: rec(junk, junk, R1, { partner: 2, half: 0, Pm: st(2), prov: provFrom(range(0, P)) }) };
      for (const [c, e, from] of [[2, 3, 3], [3, 2, 4], [4, 1, 5]]) {
        cells[c] = { [e + 1]: rec(st(c), st(c), st(c)), [e]: rec(junk, junk, st(c), { partner: from, half: 0, Pm: st(from), prov: provFrom(range(0, P)) }) };
        for (let q = 1; q < e; q++) cells[c][q] = rec(junk, junk, junk);
        for (let q = e + 2; q <= 4; q++) cells[c][q] = rec(st(c), st(c), st(c));
      }
      cells[5] = { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1), 3: rec(R1, R1, R1), 4: rec(R1, R1, R1) };
      return Hx(cells);
    };
    const res = [[2, 1], [3, 2], [4, 3], [5, 4]].map(([hold, transfers]) => ({ hold, transfers, tr: trace(path(hold), her, 2, 7, 4, 'M', 0, 1) }));
    check(res.every((x) => x.tr.t === 'H' && x.tr.cell === x.hold && x.tr.hops === x.transfers && x.tr.j === 7), `d. every byte reaches its heritable holder with no limit, its transfers count the one into the cell (${res.map((x) => x.tr.hops).join(', ')}), and the trace keeps its position in the holder (7)`);
  }
  // e. auditor 1's case "e" (entry 31's e): a heritable cell keeps its program, but n of its bytes, identical, come from a partner that
  // is not heritable and was not since the window's start
  {
    let kp = -1;
    for (let k = P - 1; k >= 34 && kp < 0; k--) { const x = R1.slice(); x[k] = x[k] === 7 ? 9 : 7; if (!her(x)) kp = k; }
    const pb = R1.slice(); pb[kp] = pb[kp] === 7 ? 9 : 7;
    const res = [31, 32, 33].map((nIn) => {
      const h = Hx({ 3: { 1: rec(R1, R1, R1, { partner: 9, half: 0, Pm: pb, prov: provFrom(range(0, nIn)) }) }, 9: { 1: rec(pb, pb, pb) } });
      return { nIn, ch: run(h, { cell: 3, e: 1, ph: 'I' }) };
    });
    out(`   e. ${res.map((x) => `${x.nIn} identical bytes in: ${x.ch.end}${x.ch.kind ? ` (${x.ch.kind}, H ${x.ch.material.H})` : ''}`).join('; ')}`);
    check(!her(pb) && res.every((x) => x.ch.end === 'assembled' && x.ch.kind === 'renewal' && x.ch.material.H === P - x.nIn), 'e. the case "e" (31, 32 and 33 identical bytes from a partner not heritable since the window\'s start): assembled, for all three. R1\'s core is split between bytes the cell had and bytes copied from that partner, and the instrument follows copies, not values (entry 31: older, older, a birth by renewal)');
  }
  // f. a replacement by identical bytes from a heritable partner (AU2-239)
  {
    const h = Hx({ 3: { 1: rec(R1, R1, R1, { partner: 9, half: 0, Pm: R1, prov: provFrom(range(0, P)) }) }, 9: { 1: rec(R1, R1, R1) } });
    const ch = run(h, { cell: 3, e: 1, ph: 'I' });
    check(ch.end === 'older' && ch.hops.length === 1 && ch.hops[0].kind === 'renewal' && ch.hops[0].to === 9 && ch.hops[0].entered === 64, `f. a heritable partner writes 64 bytes identical to the cell's: a renewal, the chain moves to the partner (${showCh(ch)})`);
  }
  // g. another replicator written over the cell in three steps by a heritable partner
  {
    const s1 = mix(R1, R22, range(0, 22)), s2 = mix(s1, R22, range(22, 44));
    const h = Hx({ 3: { 1: rec(R1, R1, s1, { partner: 9, half: 0, Pm: R22, prov: provFrom(range(0, 22)) }), 2: rec(s1, s1, s2, { partner: 9, half: 0, Pm: R22, prov: provFrom(range(22, 44)) }), 3: rec(s2, s2, R22, { partner: 9, half: 0, Pm: R22, prov: provFrom(range(44, 64)) }) },
      9: { 1: rec(R22, R22, R22), 2: rec(R22, R22, R22), 3: rec(R22, R22, R22) } });
    const ch = run(h, { cell: 3, e: 3, ph: 'I' });
    const z = ch.hops.at(-1);
    check(ch.end === 'older' && z?.to === 9 && z.toEpoch === 1 && z.toPhase === 'M' && z.choice === 'holder', `g. R22 written over R1 in three steps of 22, 22 and 20 bytes by a heritable partner: the chain moves to the partner at the step whose bytes carry R22's heredity (epoch 1, its core), not at the point that gave most (entry 31: epoch 2) (${showCh(ch)})`);
  }
  // h. auditor 1's cases of audit 48 (prova-a1), with the cores of the two replicators
  for (const [name, R, core] of [['R22', R22, CORE22], ['R1', R1, CORE1]]) {
    const free = notIn(core);
    let J = rand(); while (her(J) || !her(mix(R, J, free))) J = rand();
    const after = mix(R, J, free);
    const h1 = Hx({ 3: { 1: rec(R, R, after, { partner: 9, half: 0, Pm: J, prov: provFrom(free) }) }, 9: { 1: rec(J, J, J) } });
    const c1 = run(h1, { cell: 3, e: 1, ph: 'I' });
    check(c1.end === 'older' && c1.hops.length === 0, `h. ${name}, a payload renewed: a partner that is not heritable writes the ${free.length} positions outside the core of a heritable cell, which stays heritable: older, the heredity is the cell's (entry 31: a birth by renewal) (${showCh(c1)})`);
    let K = rand(); while (her(K) || !her(mix(K, R, core))) K = rand();
    const after2 = mix(K, R, core);
    const h2 = Hx({ 3: { 1: rec(K, K, after2, { partner: 9, half: 0, Pm: R, prov: provFrom(core) }) }, 9: { 1: rec(R, R, R) } });
    const c2 = run(h2, { cell: 3, e: 1, ph: 'I' });
    check(c2.end === 'older' && c2.hops.length === 1 && c2.hops[0].to === 9 && c2.hops[0].kind === 'acquisition' && c2.hops[0].choice === 'holder' && c2.hops[0].material.H === core.length, `h. ${name}, a core acquired: a cell that is not heritable gets only the ${core.length} core positions from a heritable partner: inherited, to the partner (entry 31: a birth by acquisition) (${showCh(c2)})`);
  }
  {
    // the inverse (auditor 1's 5): R22's core from a partner that is not heritable (R22 with a byte outside its core that kills it), 45
    // bytes from a heritable partner (R1's core with inert bytes elsewhere) that are neither core
    const pay = range(0, P).filter((j) => !CORE22.includes(j) && !CORE1.includes(j));
    let killer = null;
    for (const j of notIn(CORE22).reverse()) { for (const v of [0x5b, 0x5d, 0x2e, 0x2c, 0x3c, 0x3e, 0x7b, 0x7d, 0x2b, 0x2d]) { const x = R22.slice(); x[j] = v; if (!her(x)) { killer = { j, v }; break; } } if (killer) break; }
    const Q8 = R22.slice(); Q8[killer.j] = killer.v;
    let R1i = null; while (!R1i) { const x = mix(inertRand(), R1, CORE1); if (her(x)) R1i = x; }
    let b = null;
    while (!b) { const K = inertRand(), mid = mix(K, R1i, pay), after = mix(mid, Q8, CORE22); if (!her(K) && !her(mid) && her(after)) b = { K, mid, after }; }
    const h = Hx({ 3: { 1: rec(b.K, b.K, b.mid, { partner: 9, half: 0, Pm: R1i, prov: provFrom(pay) }), 2: rec(b.mid, b.mid, b.after, { partner: 8, half: 0, Pm: Q8, prov: provFrom(CORE22) }) },
      9: { 1: rec(R1i, R1i, R1i), 2: rec(R1i, R1i, R1i) }, 8: { 1: rec(Q8, Q8, Q8), 2: rec(Q8, Q8, Q8) } });
    const ch = run(h, { cell: 3, e: 2, ph: 'I' });
    check(!her(Q8) && ch.end === 'birth' && ch.kind === 'acquisition' && ch.epoch === 2 && ch.material.H === pay.length, `h. the inverse: R22's core from a partner that is not heritable, ${pay.length} bytes of payload from a heritable one: a birth at the step that brought the core (entry 31: inherited, by count) (${showCh(ch)})`);
  }
  // i. a one-byte innovation (auditor 2): a copy from a heritable partner that misses one core byte, completed by a mutation; and a
  // mutation of a core byte that keeps a heritable cell heritable, if R1 has one
  {
    let J = rand(), B = mix(J, R1, range(0, P).filter((j) => j !== kill));
    while (her(B)) { J = rand(); B = mix(J, R1, range(0, P).filter((j) => j !== kill)); }
    const h = Hx({ 3: { 1: rec(J, J, B, { partner: 9, half: 0, Pm: R1, prov: provFrom(range(0, P).filter((j) => j !== kill)) }), 2: rec(B, R1, R1, { mut: [kill] }) }, 9: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1) } });
    const ch = run(h, { cell: 3, e: 2, ph: 'I' });
    check(ch.end === 'assembled' && ch.kind === 'acquisition' && ch.step === 'mutation' && ch.epoch === 2 && ch.material.H === 63 && ch.material.mutation === 1, `i. a copy from a heritable partner that misses one core byte, completed by a mutation: assembled (inherited and new bytes carry the heredity only together) (${showCh(ch)})`);
    // a mutation of a core byte that keeps the replicator heritable: if the variant needs the byte written (its other 63 bytes, with an
    // inert byte there, do not carry its heredity), a variant made by the mutation: assembled; if it does not (an inert byte there works
    // too, as prova-1 found for the first such mutation of R1, byte 28 to 0), the heredity rests on the bytes the cell had: older. R1's
    // core first, then R22's. prova-3: neither has a mutation of the first kind (no other value at a core byte keeps the heredity and is
    // needed there), so that case cannot be built with these replicators: said, not checked (its counterpart by acquisition, a copy that
    // misses a core byte completed by a mutation, is built above)
    const found = { needed: null, notNeeded: null };
    for (const [name, base, core] of [['R1', R1, CORE1], ['R22', R22, CORE22]]) for (const p of core) for (let v = 0; v < 256; v++) {
      if (v === base[p] || (found.needed && found.notNeeded)) continue;
      const x = base.slice(); x[p] = v;
      if (!her(x)) continue;
      const k = carries(x, maskOf(notIn([p]))).carries ? 'notNeeded' : 'needed';
      if (!found[k]) found[k] = { name, base, V: x, at: p };
    }
    for (const [k, want, what] of [['needed', 'assembled', 'the variant needs the byte written: assembled (inherited bytes and the new one carry the heredity only together)'], ['notNeeded', 'older', 'an inert byte there works too: older (the heredity rests on the bytes the cell had)']]) {
      const f = found[k];
      if (!f) { out(`   i. neither R1 nor R22 has a core byte that a mutation can change, keeping it heritable, where ${what.split(':')[0]}: that case cannot be built with them`); continue; }
      const c2 = run(Hx({ 3: { 1: rec(f.base, f.V, f.V, { mut: [f.at] }) } }), { cell: 3, e: 1, ph: 'I' });
      check(c2.end === want && (want === 'older' || (c2.kind === 'renewal' && c2.step === 'mutation')), `i. a mutation of ${f.name}'s core byte ${f.at} (to ${f.V[f.at]}) that keeps the cell heritable, where ${what} (${showCh(c2)})`);
    }
  }
  // j. several holders (auditor 2: AU2-245)
  {
    let K = inertRand(); while (her(K) || her(mix(K, R1, range(0, 32)))) K = inertRand();
    const s1 = mix(K, R1, range(0, 32));
    const h = Hx({ 3: { 1: rec(K, K, s1, { partner: 5, half: 0, Pm: R1, prov: provFrom(range(0, 32)) }), 2: rec(s1, s1, R1, { partner: 6, half: 0, Pm: R1, prov: provFrom(range(32, 64)) }) },
      5: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1) }, 6: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1) } });
    const ch = run(h, { cell: 3, e: 2, ph: 'I' });
    check(ch.end === 'older' && ch.recombined === 1 && ch.hops[0]?.choice === 'recombined' && ch.hops[0].to === 6 && ch.hops[0].tested.length === 2 && ch.hops[0].tested.every((t) => t.k < 16), `j. a recombination: two heritable donors, each with part of R1's core: neither's bytes alone carry the heredity; the hop is marked recombined and goes on along the one that gave most (the later of two that gave 32) (${showCh(ch)})`);
  }
  {
    const nonCore = notIn(CORE1), X = nonCore.slice(0, 30), Y = nonCore.slice(30);
    let K = inertRand(); while (her(K)) K = inertRand();
    const s1 = mix(K, R1, X), s2 = mix(s1, R1, Y);
    const h = Hx({ 3: { 1: rec(K, K, s1, { partner: 5, half: 0, Pm: R1, prov: provFrom(X) }), 2: rec(s1, s1, s2, { partner: 6, half: 0, Pm: R1, prov: provFrom(Y) }), 3: rec(s2, s2, R1, { partner: 7, half: 0, Pm: R1, prov: provFrom(CORE1) }) },
      5: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1), 3: rec(R1, R1, R1) }, 6: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1), 3: rec(R1, R1, R1) }, 7: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1), 3: rec(R1, R1, R1) } });
    const ch = run(h, { cell: 3, e: 3, ph: 'I' });
    const x = ch.hops[0];
    check(!her(s2) && ch.end === 'older' && x?.choice === 'holder' && x.to === 7 && x.toEpoch === 3 && x.material.sources.map((s) => s.n).join() === '30,25,9' && x.tested.map((t) => t.holder).join() === '0,1,2', `j. a minority donor: three heritable donors give 30, 25 and 9 bytes, the 9 R1's core: the chain moves to the one whose bytes carry the heredity, the third (entry 31: the first) (${showCh(ch)})`);
  }
  {
    const A = [...CORE1.slice(0, 5), ...range(0, 11)], B = [...CORE1.slice(5), ...range(52, 64)];
    let K = inertRand(); while (her(K) || her(mix(K, R1, A)) || !her(mix(mix(K, R1, A), R1, B))) K = inertRand();
    const s1 = mix(K, R1, A), s2 = mix(s1, R1, B);
    const h = Hx({ 3: { 1: rec(K, K, s1, { partner: 9, half: 0, Pm: R1, prov: provFrom(A) }), 2: rec(s1, s1, s2, { partner: 9, half: 0, Pm: R1, prov: provFrom(B) }) }, 9: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1) } });
    const ch = run(h, { cell: 3, e: 2, ph: 'I' });
    const x = ch.hops[0];
    check(ch.end === 'older' && x?.choice === 'cell' && x.to === 9 && x.toEpoch === 2 && x.toPhase === 'M' && ch.recombined === 0, `j. a donor at two points: one cell gives half of R1's core at each of two epochs (16 bytes each): neither point alone carries the heredity, the cell's two points together do; the chain moves to the cell, at its later point (the tie) (${showCh(ch)})`);
  }
  // k. the window of a lineage detected before: in the bytes a holder gave (an end), or only in its state (AU2-244: noted on the hop, not an
  // end); and in the bytes followed on a walk (entry 31's h)
  {
    let K = inertRand(); while (her(K) || !her(mix(K, R22, range(0, 32)))) K = inertRand();
    const after = mix(K, R22, range(0, 32));
    const h = Hx({ 3: { 1: rec(K, K, after, { partner: 9, half: 0, Pm: R22, prov: provFrom(range(0, 32)) }) }, 9: { 1: rec(R22, R22, R22) } });
    const winAt = [40, 44, 48].find((i) => new Set(R22.subarray(i, i + 16)).size >= 6);
    const filler = (seed) => { const r = makeRng(seed, 'v2'); return Uint8Array.from({ length: P }, () => (r() * 256) | 0); };
    const Ec = mix(filler(3600000211), R22, range(winAt, winAt + 16)), Eg = mix(filler(3600000212), R22, range(0, 16));
    const ixc = new CarrierIndex(); ixc.add([Ec], 1);
    const ixg = new CarrierIndex(); ixg.add([Eg], 1);
    const cc = run(h, { cell: 3, e: 1, ph: 'I' }, 0, ixc), cg = run(h, { cell: 3, e: 1, ph: 'I' }, 0, ixg);
    check(winAt >= 32 && ixc.bits(R22, 0) === 1 && ixc.bits(after, 0) === 0 && cc.end === 'older' && cc.hops.length === 1 && cc.hops[0].context?.bits === 1 && cc.hops[0].context.state === hexOf(R22), `k. a holder gave R22's first 32 bytes; a lineage detected before shares its bytes ${winAt} to ${winAt + 15}, which the holder did not give: noted on the hop as the holder's context, and the chain goes on (AU2-244; prova-4: an end there sent R22's carriers to the replicator whose remnants they held) (${showCh(cc)}; context ${cc.hops[0]?.context ? `bits ${cc.hops[0].context.bits}` : 'none'})`);
    check(new Set(R22.subarray(0, 16)).size >= 6 && cg.end === 'earlier lineage' && cg.where === 'given' && cg.hops.length === 1, `k. the same, with the lineage sharing R22's bytes 0 to 15, which the holder gave: an earlier lineage of the bytes given (${showCh(cg)})`);
    const E = Uint8Array.from({ length: P }, (_, j) => (j < 20 ? R1[j] : (j * 53 + 7) & 255));
    const ix = new CarrierIndex(); ix.add([E], 1);
    const a = run(Hx({ 3: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1) } }), { cell: 3, e: 2, ph: 'I' }, 0, ix);
    const pState = mix(junk, R1, range(0, 20));
    const b = run(Hx({ 3: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1, { partner: 9, half: 0, Pm: pState, prov: provFrom(range(0, 20)) }) }, 9: { 1: rec(pState, pState, pState), 2: rec(pState, pState, pState) } }), { cell: 3, e: 2, ph: 'I' }, 0, ix);
    check(a.end === 'earlier lineage' && a.where === 'walk' && a.hops.length === 0, `k. the window in the bytes followed, one step back in the cell's own history: an earlier lineage, on the walk (${showCh(a)})`);
    check(!her(pState) && b.end === 'older', `k. the same window in bytes that entered the cell later (not followed back), while the bytes still its own carry R1's heredity: not an earlier lineage (${showCh(b)})`);
  }
  // k. a chimera holder (prova-4: B with R22; diag-4 and diag-5): cell 9, heritable since the window's start by R1's core, gets R22's core by
  //    a mutation at epoch 2 (heritable both ways); at 3 it gives only R22's core to cell 3. The chain follows the bytes 9 gave: a birth of
  //    R22's heredity at 9's mutation (a renewal: 9 was heritable before). Following 9's whole state, as until prova-4, R1's core alone
  //    keeps it heritable without R22's bytes, and the chain went on to the window's start (older): R1's lineage, not R22's.
  {
    let K = inertRand(); while (!her(mix(K, R1, CORE1)) || !her(mix(mix(K, R1, CORE1), R22, CORE22))) K = inertRand();
    const C1 = mix(K, R1, CORE1), C = mix(C1, R22, CORE22);
    let K3 = inertRand(); while (her(K3) || !her(mix(K3, C, CORE22))) K3 = inertRand();
    const after = mix(K3, C, CORE22);
    const h = Hx({ 9: { 1: rec(C1, C1, C1), 2: rec(C1, C, C, { mut: CORE22 }), 3: rec(C, C, C) }, 3: { 1: rec(K3, K3, K3), 2: rec(K3, K3, K3), 3: rec(K3, K3, after, { partner: 9, half: 0, Pm: C, prov: provFrom(CORE22) }) } });
    const ch = run(h, { cell: 3, e: 3, ph: 'I' });
    const without22 = carries(C, maskOf(range(0, P).filter((j) => !CORE22.includes(j)))).carries;
    check(without22 && ch.end === 'birth' && ch.cell === 9 && ch.epoch === 2 && ch.step === 'mutation' && ch.kind === 'renewal' && ch.hops.length === 1 && ch.hops[0].to === 9 && ch.followed === hexMask(CORE22),
      `k. a chimera holder: it gave only R22's core, which a mutation made there, and holds R1's, heritable since the window's start (heritable without R22's bytes: ${without22}): the chain follows the bytes it gave, to a birth by renewal at its mutation, not to R1's lineage (prova-4) (${showCh(ch)})`);
  }
  // l. the cap: a line of cells, each copied from the next, the last heritable since the window's start; MAX_HOPS hops, and one more (the
  // line's records are made when the chain asks for them: a line of 4,096 cells is 16 million records)
  {
    const line = (m) => fakeHistory({ get: (i) => (i < 0 || i > m ? undefined : { get: (e) => {
      if (e < 1 || e > m) return undefined;
      if (i === m || e > m - i) return rec(R1, R1, R1);
      if (e === m - i) return rec(junk, junk, R1, { partner: i + 1, half: 0, Pm: R1, prov: provFrom(range(0, P)) });
      return rec(junk, junk, junk);
    } }) });
    const c64 = run(line(MAX_HOPS), { cell: 0, e: MAX_HOPS, ph: 'I' }), c65 = run(line(MAX_HOPS + 1), { cell: 0, e: MAX_HOPS + 1, ph: 'I' });
    check(c64.end === 'older' && c64.hops.length === MAX_HOPS && c65.end === 'unresolved' && c65.hops.length === MAX_HOPS + 1 && c65.cell === c65.hops.at(-1).cell, `l. a line of ${MAX_HOPS} copies: older after ${MAX_HOPS} hops; of ${MAX_HOPS + 1}: unresolved at the last hop (${c64.end}, ${c64.hops.length}; ${c65.end}, ${c65.hops.length})`);
  }
  check(appearanceClass(['birth', 'birth', 'earlier lineage']) === 'birth' && appearanceClass(['assembled', 'older']) === 'mixed' && appearanceClass(['assembled']) === 'assembled', 'm. the class of an appearance: the end of more than half of its cells, else mixed');
  {
    const b1 = { end: 'birth', cell: 5, epoch: 10, step: 'mutation', hops: [] }, b2 = { end: 'birth', cell: 6, epoch: 10, step: 'mutation', hops: [] };
    const set = new Set([birthKey(b1)]);
    check(byOrigin(b1, set).end === 'earlier lineage' && byOrigin(b2, set).end === 'birth', 'm. a birth that an earlier lineage\'s chains also reach is that lineage\'s origin; another birth stays');
  }
  // n. AUD-249, the holder's need of the bytes it gave (auditor 1's J, audit 49): a holder heritable by R22 holds R1's core values in an
  //    order that does nothing (positions 54 to 62); a cell that is not heritable receives them in their places, R1's core. The holder does
  //    not need them (without them it is heritable): the receiver's heredity was made at the copy. And the counterpart: R1 gives one of its
  //    two copy loops, each byte to its place and to its mirror (R1 is a palindrome around 36: auditor 1's N-7), which make R1's core where
  //    received; in R1 that loop alone does not carry its heredity, and R1 needs it: its whole state is followed, as at 7037's hop 15.
  {
    const Q = range(54, 63), R22ALL = range(0, 22);
    let H9 = null, ORD = null;
    for (let tries = 0; !H9 && tries < 3000; tries++) {
      const ord = range(0, 9); for (let i = 8; i > 0; i--) { const j = (rr() * (i + 1)) | 0; [ord[i], ord[j]] = [ord[j], ord[i]]; }
      const x = inertRand(); for (const j of R22ALL) x[j] = R22[j]; ord.forEach((k, i) => { x[Q[i]] = R1[CORE1[k]]; });
      if (her(x) && !carries(x, maskOf(Q)).carries) { H9 = x; ORD = ord; }
    }
    const srcOf = (p) => Q[ORD.indexOf(CORE1.indexOf(p))];
    let K = null;
    for (let tries = 0; !K && tries < 5000; tries++) { const x = inertRand(); if (!her(x) && her(mix(x, R1, CORE1))) K = x; }
    const after = mix(K, R1, CORE1);
    const prov = Uint8Array.from({ length: P }, (_, p) => (CORE1.includes(p) ? P + srcOf(p) : p));
    tagNext = 'n. J';
    const ch = run(Hx({ 3: { 1: rec(K, K, after, { partner: 9, half: 0, Pm: H9, prov }) }, 9: { 1: rec(H9, H9, H9) } }), { cell: 3, e: 1, ph: 'I' });
    const needless = carries(H9, maskOf(notIn(Q))).carries;
    check(needless && ch.end === 'made at the copy' && ch.to === 9 && ch.hops.length === 0 && ch.holderTest.k < 16 && ch.necessity.k >= 16 && ch.holderState === hexOf(H9),
      `n. J (auditor 1, audit 49): R1's core values, in an order that does nothing, in a holder heritable by R22 that does not need them (heritable without them: ${needless}), make R1 where received: made at the copy (entry 32: older, R22's lineage) (${showCh(ch)})`);
    const LOOP = [21, 24, 25, 27, 28];
    let K2 = null;
    for (let tries = 0; !K2 && tries < 5000; tries++) { const x = inertRand(); if (!her(x) && her(mix(x, R1, CORE1))) K2 = x; }
    const after2 = mix(K2, R1, CORE1);
    const prov2 = Uint8Array.from({ length: P }, (_, p) => (LOOP.includes(p) ? P + p : CORE1.includes(p) ? P + (72 - p) : p));
    tagNext = 'n. the counterpart';
    const ch2 = run(Hx({ 3: { 1: rec(K2, K2, after2, { partner: 9, half: 0, Pm: R1, prov: prov2 }) }, 9: { 1: rec(R1, R1, R1) } }), { cell: 3, e: 1, ph: 'I' });
    const loopAlone = carries(R1, maskOf(LOOP)).carries, withoutLoop = carries(R1, maskOf(notIn(LOOP))).carries;
    const x0 = ch2.hops[0];
    check(!loopAlone && !withoutLoop && ch2.end === 'older' && ch2.hops.length === 1 && x0.to === 9 && x0.holderTest.k < 16 && x0.necessity?.k < 16,
      `n. the counterpart: R1 gives one of its two copy loops, each byte twice, which make R1's core where received; in R1 the loop alone does not carry its heredity (${loopAlone}), and R1 without it is not heritable (${withoutLoop}): needed, R1's whole state followed, to the window's start, as at 7037's hop 15 (${showCh(ch2)})`);
  }
  // o. N-2 (auditor 1's K, audit 49): a cell heritable by R22 moves its own bytes into R1's core (the values at 54 to 62, in J's order) and
  //    writes an inert byte of its own over R22; after the step only R1 makes it heritable, and no byte entered. The instrument follows
  //    material: inherited by definition (older), and the walk saves the bytes followed that moved within the cell
  {
    const Q = range(54, 63), R22ALL = range(0, 22), FREE = notIn([...R22ALL, ...Q, ...CORE1]);
    let C0 = null, ORD = null;
    for (let tries = 0; !C0 && tries < 5000; tries++) {
      const ord = range(0, 9); for (let i = 8; i > 0; i--) { const j = (rr() * (i + 1)) | 0; [ord[i], ord[j]] = [ord[j], ord[i]]; }
      const x = inertRand(); for (const j of R22ALL) x[j] = R22[j]; ord.forEach((k, i) => { x[Q[i]] = R1[CORE1[k]]; });
      const src = (p) => Q[ord.indexOf(CORE1.indexOf(p))];
      const y = x.slice(); CORE1.forEach((p) => { y[p] = x[src(p)]; }); for (const j of range(0, 21)) y[j] = x[FREE[0]];
      if (her(x) && her(y) && !carries(x, maskOf(Q)).carries && !carries(y, maskOf(CORE22)).carries) { C0 = { x, y }; ORD = ord; }
    }
    const srcOf = (p) => Q[ORD.indexOf(CORE1.indexOf(p))];
    const prov = Uint8Array.from({ length: P }, (_, p) => (CORE1.includes(p) ? srcOf(p) : p < 21 ? FREE[0] : p));
    let Jp = inertRand(); while (her(Jp)) Jp = inertRand();
    tagNext = 'o. K';
    const ch = run(Hx({ 3: { 1: rec(C0.x, C0.x, C0.y, { partner: 9, half: 0, Pm: Jp, prov }) }, 9: { 1: rec(Jp, Jp, Jp) } }), { cell: 3, e: 1, ph: 'I' });
    check(ch.end === 'older' && ch.hops.length === 0 && ch.moved === CORE1.length + 21 && ch.moves === ch.moved, `o. K (auditor 1, audit 49): a heritable cell makes R1 from its own bytes, moved (none entered): inherited by definition (older; a rule by arrangement would stop 7037's deletion too), with the bytes followed that moved within the cell saved (${ch.moved}) and the moves (${ch.moves}: each moved once)`);
  }
  // p. AUD-248: a lineage detected before whose window (16 bytes of filler at 32 to 47) a holder heritable by R22 holds; the holder gives the
  //    cell its bytes 0 to 47 but 32 (that one stays the cell's own): R22's core and 15 of the window's 16 bytes
  {
    const fill = (seed) => { const r = makeRng(seed, 'v2'); return Uint8Array.from({ length: P }, () => (r() * 256) | 0); };
    const Hd = mix(fill(3600000221), R22, range(0, 22));
    const E = mix(fill(3600000222), Hd, range(32, 48));
    const ix = new CarrierIndex(); ix.add([E], 1);
    const given = range(0, 48).filter((j) => j !== 32);
    let K = inertRand(); while (her(K) || !her(mix(K, Hd, given))) K = inertRand();
    const after = mix(K, Hd, given);
    tagNext = 'p. the window missing one byte';
    const ch = run(Hx({ 3: { 1: rec(K, K, after, { partner: 9, half: 0, Pm: Hd, prov: provFrom(given) }) }, 9: { 1: rec(Hd, Hd, Hd) } }), { cell: 3, e: 1, ph: 'I' }, 0, ix);
    const want = T <= 15 ? 'earlier lineage' : 'older';
    check(her(Hd) && ix.bits(Hd, 0) === 1 && ix.bits(after, 0) === 0 && ch.end === want && (want === 'older' ? ch.hops[0]?.context?.bits === 1 : ch.where === 'given' && ch.cover === 15),
      `p. AUD-248: a holder gives 15 of the 16 bytes of a window of a lineage detected before (and R22's core); with the window rule of ${T} bytes: ${want === 'older' ? 'not an earlier lineage (the window noted as the holder\'s context)' : 'an earlier lineage of the bytes given (15 of 16)'} (${showCh(ch)})`);
  }
  // q. N-3: an end reached through a recombined hop says so in its class (the recombination of j: two donors, each with half of R1's core)
  {
    let K = inertRand(); while (her(K) || her(mix(K, R1, range(0, 32)))) K = inertRand();
    const s1 = mix(K, R1, range(0, 32));
    const h = Hx({ 3: { 1: rec(K, K, s1, { partner: 5, half: 0, Pm: R1, prov: provFrom(range(0, 32)) }), 2: rec(s1, s1, R1, { partner: 6, half: 0, Pm: R1, prov: provFrom(range(32, 64)) }) },
      5: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1) }, 6: { 1: rec(R1, R1, R1), 2: rec(R1, R1, R1) } });
    tagNext = 'q. the end through a recombined hop';
    const ch = run(h, { cell: 3, e: 2, ph: 'I' });
    check(ch.recombined === 1 && endClass(ch) === 'older, through 1 recombined hop' && endClass({ end: 'birth', recombined: 0 }) === 'birth', `q. N-3: an end reached through a recombined hop says so (${endClass(ch)}); one with none does not`);
  }
  // r. the counter (AUD-253 = AU2-259). A stand-in for the census's test (heritable if the first two bytes are 1 and 2, as in 4) lets a
  //    cell's other 62 bytes move freely while it stays heritable. Auditor 1's history: bytes 61 and 62 swapped at each of 39 interactions;
  //    auditor 2's: bytes 2 to 63 turned by one place at each of two interactions; and a stop after auditor 2's two interactions: at the
  //    interaction before them the cell took its bytes 0 and 1 from a partner that is not heritable (a birth by acquisition there).
  const herS = (b) => b[0] === 1 && b[1] === 2;
  const carriesS = createCarries(herS);
  const runS = (h, head) => chain(h, herS, carriesS, head, 0, null, { winMin: T });
  const permuted = (s, from) => Uint8Array.from({ length: P }, (_, p) => s[from[p]]);
  const walkHistory = (Y, from, epochs, first = null) => {
    // cell 3 starts the window with Y (or `first`'s state before), then at each epoch from 1 to `epochs` its own bytes move by `from`
    // (position p takes the byte at from[p]) at an interaction with cell 4, which gives it nothing (`first`: epoch 1 is that interaction)
    const Z = Uint8Array.from({ length: P }, (_, j) => (j === 5 ? 1 : j === 6 ? 2 : 0));
    const cells = { 3: {}, 4: {} };
    let S = first ? first.before : Y;
    for (let e = 1; e <= epochs; e++) {
      const isFirst = first && e === 1;
      const prov = isFirst ? first.prov : Uint8Array.from(from);
      const I = isFirst ? first.after : permuted(S, from);
      cells[3][e] = rec(S, S, I, { partner: 4, half: 0, Pm: Z, prov });
      cells[4][e] = rec(Z, Z, Z);
      S = I;
    }
    return Hx(cells);
  };
  const Y = Uint8Array.from({ length: P }, (_, j) => (j === 0 ? 1 : j === 1 ? 2 : 10 + j));
  const swap = Uint8Array.from({ length: P }, (_, p) => (p === 61 ? 62 : p === 62 ? 61 : p));
  const turn = Uint8Array.from({ length: P }, (_, p) => (p < 2 ? p : 2 + ((p - 2 + 1) % 62)));
  const hA1 = walkHistory(Y, swap, 39), hA2 = walkHistory(Y, turn, 2);
  tagNext = null;
  const r1 = runS(hA1, { cell: 3, e: 39, ph: 'I' }), r2 = runS(hA2, { cell: 3, e: 2, ph: 'I' });
  const old1 = chain4(hA1, herS, carriesS, { cell: 3, e: 39, ph: 'I' }, 0, null, { winMin: T }), old2 = chain4(hA2, herS, carriesS, { cell: 3, e: 2, ph: 'I' }, 0, null, { winMin: T });
  check(r1.end === 'older' && r1.moved === 2 && r1.moves === 78 && old1.moved === 78, `r. auditor 1's history (bytes 61 and 62 swapped at 39 interactions): older, with 2 bytes moved and 78 moves (${showCh(r1)}; moved ${r1.moved}, moves ${r1.moves}); cadena4.mjs's count on it: ${old1.moved}, more than the 64 bytes followed`);
  check(r2.end === 'older' && r2.moved === 62 && r2.moves === 124 && old2.moved === 124, `r. auditor 2's history (bytes 2 to 63 turned by one place at 2 interactions): older, with 62 bytes moved and 124 moves (moved ${r2.moved}, moves ${r2.moves}); cadena4.mjs's count on it: ${old2.moved}`);
  // the stop: at epoch 1 the cell (0 and 2 at its first two bytes, not heritable) takes its bytes 0 and 1 from the partner's 5 and 6 (the
  // partner, 0 and 0 at its first two, not heritable); then the two turns
  const before = Uint8Array.from(Y, (v, j) => (j === 0 ? 0 : v));
  const provFirst = Uint8Array.from({ length: P }, (_, p) => (p === 0 ? P + 5 : p === 1 ? P + 6 : p));
  const hA3 = walkHistory(null, turn, 3, { before, after: Y, prov: provFirst });
  const r3 = runS(hA3, { cell: 3, e: 3, ph: 'I' });
  check(r3.end === 'birth' && r3.kind === 'acquisition' && r3.epoch === 1 && r3.moved === 62 && r3.moves === 124, `r. a stop after 62 bytes moved at two interactions: a birth by acquisition at epoch 1, with 62 bytes moved and 124 moves saved on it (${showCh(r3)}; moved ${r3.moved}, moves ${r3.moves})`);
  made.set('r. auditor 1\'s history', { h: hA1, head: { cell: 3, e: 39, ph: 'I' }, w0: 0, earlier: null, ch: r1, her: herS, carries: carriesS });
  made.set('r. auditor 2\'s history', { h: hA2, head: { cell: 3, e: 2, ph: 'I' }, w0: 0, earlier: null, ch: r2, her: herS, carries: carriesS });
  made.set('r. the stop after the moves', { h: hA3, head: { cell: 3, e: 3, ph: 'I' }, w0: 0, earlier: null, ch: r3, her: herS, carries: carriesS });
  // s. the producer to the validator: each chain above, with the states of its steps (withStates, as cadenes.mjs saves them), checked by
  //    valida3.mjs's chain check, every decision made again with the test the chain was made with. The synthetic histories have no
  //    geometry: any two cells are within reach (radius 64 on a 64-wide world)
  const pv = ({ h, head, w0, earlier, ch, her: hh, carries: cc }) => checkChain(withStates(h, ch), { cell: head.cell, start: head.e, w0, n: 64 * 64, W: 64, radius: 64, her: hh, carries: cc, ix: earlier, dominant: !!earlier, program: hexOf(h.state(head.cell, head.e, 'I', w0)), winMin: T });
  const pvBad = [...made].map(([k, v]) => [k, pv(v)]).filter(([, q]) => q.length);
  check(made.size === 8 && pvBad.length === 0, `s. the producer to the validator: the ${made.size} chains of J, its counterpart, K, the window missing one byte, the end through a recombined hop and the three of the counter, with their states, valid by valida3.mjs's chain check${pvBad.length ? ` (rejected: ${pvBad.map(([k, q]) => `${k}: ${q.join('; ')}`).join(' | ')})` : ''}`);
  // and the old count rejected where the new is accepted: auditor 1's chain with cadena4.mjs's count as `moved` (78), or with one move more
  // than its 39 interactions allow (79 moves of 2 bytes)
  const a1 = made.get('r. auditor 1\'s history');
  const asOld = pv({ ...a1, ch: { ...r1, moved: 78, moves: 78 } }), oneMore = pv({ ...a1, ch: { ...r1, moves: 79 } });
  check(asOld.length > 0 && oneMore.length > 0, `s. auditor 1's chain with cadena4.mjs's count as the bytes moved (78 of 64), rejected (${asOld.join('; ')}); with 79 moves of 2 bytes in 39 interactions, rejected (${oneMore.join('; ')})`);
  out(`   (${raw.tests()} census tests so far, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}

// 3. The chains in test worlds
out('\n3. The chains in test worlds whose genealogy is known by construction');
if (WITHOUT_WORLDS) out('   (not run: --without-worlds)');
else {
if (SHORT) out('   (--short: 8 chains a world, a test of the code; the counts of chains are not checked)');
// every chain of every world through testChains, checked by valida3.mjs's chain check (producer to validator), and per chain the most
// bytes of a window of the lineage detected before among the bytes looked at (`cover`), by group of worlds
const pvWorlds = { chains: 0, bad: [] };
const covers = new Map();
const counts = { stops: 0, moved: 0, repeated: 0, maxRatio: 0 };
let coverGroup = null;
// A byte of the soup in place (prova-4, diag-3 and diag-4: a copy of R1 that missed one core byte, where the cell's own byte, there since the
// window's start, had the value the copy needed). For an assembled end, or a birth at an interaction: a byte of the group from the window's
// start that completes, by itself, the heredity of the bytes from heritable holders; the cell's own at the stop, at the same position with
// the same value at every point of the cell since the window's start, never moved between cells (its trace: no transfer), in a cell not
// heritable at any of those points (the census's test of each state, independent of the trace).
const provOfR = (r, p) => { const tag = r.prov[p] & ~ARITH & 127, own = r.half === 0 ? tag < P : tag >= P; return { own, from: tag % P, made: r.I[p] !== (own ? r.M[tag % P] : r.Pm[tag % P]) }; };
function soupByte(h, ch, E, w0) {
  if (ch.end !== 'assembled' && !(ch.end === 'birth' && ch.step === 'interaction')) return false;
  const S0 = bytesOf(ch.s0), Hm = maskFromHex(ch.decision.H.mask), start = maskFromHex(ch.material.why.start);
  // the walk's positions, from the state followed to the stop, as chain() follows them
  const last = ch.hops.at(-1);
  let x = last ? { e: last.toEpoch, ph: last.toPhase } : { e: E, ph: 'I' };
  const pos = Int16Array.from({ length: P }, (_, j) => j);
  for (;;) {
    const r = h.rec(ch.cell, x.e), eHere = x.e, stepHere = x.ph === 'I' ? 'interaction' : 'mutation';
    if (x.ph === 'I') {
      if (r.partner >= 0) for (let j = 0; j < P; j++) { if (pos[j] < 0) continue; const q = provOfR(r, pos[j]); pos[j] = q.made || !q.own ? -1 : q.from; }
      x = { e: x.e, ph: 'M' };
    } else {
      for (let j = 0; j < P; j++) if (pos[j] >= 0 && r.mut.includes(pos[j])) pos[j] = -1;
      x = { e: x.e - 1, ph: 'I' };
    }
    if (eHere === ch.epoch && stepHere === ch.step) break;
    if (x.e < w0) return false;
  }
  if (x.e !== ch.point.e || x.ph !== ch.point.ph) return false;
  const pts = [];
  for (let e = w0; e <= x.e; e++) for (const ph of ['M', 'I']) { if (e === w0 && ph === 'M') continue; if (e === x.e && ph === 'I' && x.ph === 'M') continue; pts.push(h.state(ch.cell, e, ph, w0)); }
  if (pts.some((st) => her(st))) return false;
  for (let j = 0; j < P; j++) {
    if (!start[j] || pos[j] < 0) continue;
    const keep = Hm.slice(); keep[j] = 1;
    if (!carries(S0, keep).carries) continue;
    const q = pos[j];
    if (!pts.every((st) => st[q] === S0[j])) continue;
    const tr = trace(h, her, ch.cell, q, x.e, x.ph, w0, 0);
    if (tr.t === 'N' && tr.why === 'start' && tr.hops === 0) return true;
  }
  return false;
}
function testChains({ W, H, seed, E, w0, inject, earlier = null, mutation = 0, heads: pickHeads = null, limit = SHORT ? 8 : 150 }) {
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
  const { replay, stats } = createReplayer(world, cps);
  const h = createHistory({ replay, width: W, height: H, radius: 4, step: 50 });
  const t1 = Date.now(), n0 = her.tests(), r0 = raw.tests();
  const chains = heads.map((c) => { let mx = 0; const ch = chain(h, her, carries, { cell: c, e: E, ph: 'I' }, w0, earlier, { winMin: T, log: (x) => { if (x.cover > mx) mx = x.cover; } }); return { appearanceCell: c, ...ch, maxCover: mx }; });
  for (const ch of chains) ch.soup = soupByte(h, ch, E, w0);
  // the producer to the validator: each chain with its states, checked by valida3.mjs's chain check (the pairing radius, 2)
  for (const ch of chains) {
    const q = checkChain(withStates(h, ch), { cell: ch.appearanceCell, start: E, w0, n: W * H, W, radius: 2, her, carries, ix: earlier, dominant: !!earlier, program: hexOf(atE.subarray(ch.appearanceCell * P, ch.appearanceCell * P + P)), winMin: T });
    pvWorlds.chains++;
    if (q.length) pvWorlds.bad.push(`seed ${seed}, cell ${ch.appearanceCell}: ${q.slice(0, 3).join('; ')}`);
    for (const x of [...ch.hops, ...(ch.end === 'birth' || ch.end === 'assembled' || ch.end === 'made at the copy' || ch.end === 'older' || ch.end === 'earlier lineage' ? [ch] : [])]) {
      if (!Number.isInteger(x.moved)) continue;
      counts.stops++;
      if (x.moved) counts.moved++;
      if (x.moves > x.moved) counts.repeated++;
      if (x.moved) counts.maxRatio = Math.max(counts.maxRatio, x.moves / x.moved);
    }
  }
  if (earlier && coverGroup) { if (!covers.has(coverGroup)) covers.set(coverGroup, []); covers.get(coverGroup).push(...chains.map((ch) => ch.maxCover)); }
  const mem = process.memoryUsage();
  out(`      (the chains: ${((Date.now() - t1) / 1000).toFixed(0)} s, ${chains.reduce((s, ch) => s + ch.hops.length, 0)} hops, ${her.tests() - n0} census tests of states and ${raw.tests() - r0} of kept and inert bytes; ${h.kept()} records kept; heap ${(mem.heapUsed / 2 ** 20).toFixed(0)} MB, rss ${(mem.rss / 2 ** 20).toFixed(0)} MB)`);
  h.clear(); her.clear(); carries.clear();
  return { chains, atE, heads, all, replays: stats.replays };
}
const show = (chains, ok) => { const bad = chains.filter((ch) => !ok(ch)); for (const ch of bad.slice(0, 3)) out(`        e.g. cell ${ch.appearanceCell}: ${showCh(ch)}`); return bad.length === 0; };
const ends = (chains) => { const m = new Map(); for (const ch of chains) { const k = ch.end === 'birth' || ch.end === 'assembled' || ch.end === 'made at the copy' ? `${ch.end} ${ch.cell}@${ch.epoch} (${ch.step}, ${ch.kind})` : ch.end === 'earlier lineage' ? `earlier lineage (${ch.where})` : ch.end; m.set(k, (m.get(k) ?? 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}: ${v}`).join('; '); };
const recs = (chains) => chains.reduce((s, ch) => s + ch.recombined, 0);
// An end that bytes made since the window's start explain (prova-1 found them in the worlds with no mutations: '+' and '-' make bytes too):
// an assembly or a birth whose heredity the bytes from heritable holders complete with those made by '+' and '-' or by a mutation, never in
// a heritable cell, and not with those from the window's start; or one that a byte of the soup in place completes (prova-4: soupByte). The
// known answer of each world is its origin, or such an end.
const bytesOf = (x) => Uint8Array.from(x.match(/../g), (v) => parseInt(v, 16));
const orM = (a, b) => a.map((v, j) => v | b[j]);
const made = (ch) => {
  if (ch.end !== 'assembled' && ch.end !== 'birth') return false;
  const S0 = bytesOf(ch.s0), Hm = maskFromHex(ch.decision.H.mask), w = ch.material.why;
  const m = orM(maskFromHex(w.mutation), maskFromHex(w.arith));
  return popcount(m) > 0 && carries(S0, orM(Hm, m)).carries && !carries(S0, orM(Hm, maskFromHex(w.start))).carries;
};
// or a byte of the soup in place since the window's start (soupByte, above; prova-4)
const explained = (ch) => made(ch) || ch.soup === true;
// every chain ends at its known origin (ok), or where bytes made since the window's start, or a byte of the soup in place, explain it,
// those 5 % of the chains at most
const known = (chains, ok, what) => {
  const other = chains.filter((ch) => !ok(ch) && explained(ch));
  const m = other.filter(made).length, sp = other.length - m;
  const fine = show(chains, (ch) => ok(ch) || explained(ch)) && other.length <= 0.05 * chains.length;
  const parts = [m ? `${m} where bytes made since the window's start by '+' and '-' or by a mutation complete the heredity` : '', sp ? `${sp} where a byte of the soup in place since the window's start does` : ''].filter(Boolean).join(', ');
  check(fine, `${what}${other.length ? ` (or, ${other.length} of ${chains.length}: ${parts}; 5 % at most)` : ''}`);
  return fine;
};
const ixOf = (...progs) => { const ix = new CarrierIndex(); progs.forEach((p, i) => ix.add([p], i + 1)); return ix; };
{
  const W = 64, H = 64, X = 64 * 20 + 20;
  const t = testChains({ W, H, seed: 3500000301, E: 200, w0: 0, inject: (e) => (e === 10 ? plantAt([X], R1) : null) });
  out(`   a. one planting of the replicator at cell ${X}, epoch 10; ${t.all} heritable cells at 200 (${t.heads.length} followed); ${t.replays} replays; ${recs(t.chains)} recombined hops; ends: ${ends(t.chains)}`);
  check(t.heads.length >= atLeast(20), `20 chains or more (${t.heads.length})`);
  known(t.chains, (ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10 && ch.step === 'mutation', 'every heritable cell\'s chain ends at the planting (its cell, its epoch, a change in place)');
}
{
  const W = 384, H = 32, X1 = 16 * W + 48, X2 = 16 * W + 336;
  const ix = ixOf(R1);
  const t = testChains({ W, H, seed: 3500000302, E: 150, w0: 0, inject: (e) => (e === 10 ? plantAt([X1, X2], R1) : null), heads: (s) => Array.from({ length: W * H }, (_, c) => c).filter((c) => ix.bits(s, c * P)) });
  const side = (c) => (c % W < W / 2 ? X1 : X2);
  const leftN = t.heads.filter((c) => c % W < W / 2).length;
  const apart = !Array.from({ length: W * H }, (_, c) => c).some((c) => c % W >= 160 && c % W < 224 && ix.bits(t.atE, c * P));
  out(`   b. the same program planted twice, at cells ${X1} and ${X2}, epoch 10; ${t.all} heritable carriers at 150, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(apart && leftN >= atLeast(10) && t.heads.length - leftN >= atLeast(10), `the two sides apart, 10 chains or more on each (${leftN} and ${t.heads.length - leftN})`);
  known(t.chains, (ch) => ch.end === 'birth' && ch.cell === side(ch.appearanceCell) && ch.epoch === 10, 'two origins: every chain ends at the planting on its own side (equal programs, two ancestries)');
}
{
  const W = 64, H = 64, X = 64 * 30 + 30;
  const t = testChains({ W, H, seed: 3500000303, E: 200, w0: 50, inject: (e) => (e === 5 ? plantAt([X], R1) : null) });
  out(`   c. a planting at epoch 5, the window from 50; ${t.all} heritable cells at 200, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(t.heads.length >= atLeast(20), `20 chains or more (${t.heads.length})`);
  known(t.chains, (ch) => ch.end === 'older', 'every chain ends older than the window');
}
{
  const W = 64, H = 64, X = 64 * 20 + 40;
  coverGroup = 'd (the lineage detected before is the ancestor)';
  const t = testChains({ W, H, seed: 3500000304, E: 200, w0: 0, earlier: ixOf(R1), inject: (e) => (e === 10 ? plantAt([X], R1) : null) });
  out(`   d. the replicator, a lineage detected before; ${t.all} heritable cells at 200, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(t.heads.length >= atLeast(20), `20 chains or more (${t.heads.length})`);
  // since prova-4 a holder's context is not an end: a chain that follows fewer bytes than a window back to the planting ends there, the
  // lineage's origin, which the origin rule (m, above) gives to the lineage
  const atPlanting = t.chains.filter((ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10 && ch.step === 'mutation').length;
  known(t.chains, (ch) => ch.end === 'earlier lineage' || (ch.end === 'birth' && ch.cell === X && ch.epoch === 10 && ch.step === 'mutation'), `every chain ends as an earlier lineage, or at the planting, its origin (${atPlanting}: the origin rule gives them to the lineage)`);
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
  check(again.length >= atLeast(5) && show(again, (ch) => ch.hops.length >= 1 && ch.hops[0].epoch >= 120), 'every wiped cell heritable again took it after the wipe (its first hop at epoch 120 or later)');
  known(t.chains, (ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10, 'and every chain still ends at the planting');
}
{
  const W = 64, H = 64, Z = 64 * 32 + 32;
  const t = testChains({ W, H, seed: 3500000306, E: 200, w0: 0, inject: (e) => (e === 10 ? plantAt([Z], broken) : e === 30 ? [[Z * P + kill, R1[kill]]] : null) });
  out(`   f. a broken replicator planted at ${Z}, epoch 10, repaired at 30; ${t.all} heritable cells at 200, ${t.heads.length} followed; ends: ${ends(t.chains)}`);
  check(t.heads.length >= atLeast(20), `20 chains or more (${t.heads.length})`);
  known(t.chains, (ch) => ch.end === 'birth' && ch.cell === Z && ch.epoch === 30, 'every chain ends at the repair (epoch 30)');
}
{
  const W = 64, H = 64, X = 64 * 32 + 24, Y = 64 * 32 + 40;
  const ix = ixOf(R1, R2);
  const t = testChains({ W, H, seed: 3500000307, E: 200, w0: 0, inject: (e) => (e === 10 ? [...plantAt([X], R2), ...plantAt([Y], R1)] : null),
    heads: (s) => Array.from({ length: W * H }, (_, c) => c).filter((c) => { const b = ix.bits(s, c * P); return b === 1 || b === 2; }) });
  const bitsAt = (c) => ix.bits(t.atE, c * P);
  const r1 = t.chains.filter((ch) => bitsAt(ch.appearanceCell) === 1), r2 = t.chains.filter((ch) => bitsAt(ch.appearanceCell) === 2);
  out(`   g. the variant at ${X} and the replicator at ${Y}, epoch 10; heritable carriers at 200: ${r1.length} of the replicator, ${r2.length} of the variant; ends: ${ends(t.chains)}`);
  check(r1.length >= atLeast(10) && r2.length >= atLeast(10), `10 chains or more of each (${r1.length} and ${r2.length})`);
  known(r1, (ch) => ch.end === 'birth' && ch.cell === Y, 'every carrier of the replicator ends at its planting');
  known(r2, (ch) => ch.end === 'birth' && ch.cell === X, 'every carrier of the variant ends at its planting');
}
{
  const W = 64, H = 64, X = 64 * 40 + 20, seed = 3500000309;
  const soup = testSoup(W, H, seed);
  const world = createWorld({ soup, width: W, height: H, radius: 2, mutation: 0, seed: seed + 1, inject: (e) => (e === 10 ? plantAt([X], R1) : null) });
  const cps = new Map([[0, world.checkpoint()]]);
  let at100 = null;
  for (let e = 1; e <= 200; e++) { world.step(); if (e % 50 === 0) cps.set(e, world.checkpoint()); if (e === 100) at100 = soup.slice(); }
  const pickHer = (snap, k0, sd) => { const k = SHORT ? Math.min(k0, 8) : k0; return pickHer0(snap, k, sd); };
  const pickHer0 = (snap, k, sd) => { const a = Array.from({ length: W * H }, (_, c) => c).filter((c) => her(snap.subarray(c * P, c * P + P))); const r = makeRng(sd, 'v2'); for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; const x = a[i]; a[i] = a[j]; a[j] = x; } return a.slice(0, k).sort((x, y) => x - y); };
  const refs = pickHer(at100, 4, seed + 11), apps = pickHer(soup, 40, seed + 12);
  const { replay } = createReplayer(world, cps);
  const hh = createHistory({ replay, width: W, height: H, radius: 4, step: 50 });
  const refEnds = refs.map((c) => chain(hh, her, carries, { cell: c, e: 100, ph: 'I' }, 0, null));
  const earlierBirths = new Set(refEnds.filter((ch) => ch.end === 'birth').map(birthKey));
  const appEnds = apps.map((c) => byOrigin(chain(hh, her, carries, { cell: c, e: 200, ph: 'I' }, 0, null), earlierBirths));
  out(`   i. the planting at ${X}, epoch 10; a lineage detected at 100 (${refs.length} cells: ${refEnds.map((ch) => (ch.end === 'birth' ? `birth ${birthKey(ch)}` : ch.end)).join(', ')}); an appearance at 200 (${apps.length} cells)`);
  check(refEnds.length === 4 && refEnds.every((ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10) && apps.length >= atLeast(20) && appEnds.every((ch) => ch.end === 'earlier lineage' && ch.byOrigin), 'the origin rule: the earlier lineage\'s chains end at the planting, and every chain of the appearance at that birth, its origin');
}
{
  const W = 64, H = 64, X = 64 * 20 + 44;
  const t = testChains({ W, H, seed: 3500000308, E: 200, w0: 0, mutation: 0.0005, inject: (e) => (e === 10 ? plantAt([X], R1) : null) });
  out(`   h. with mutations (0.0005): one planting at ${X}, epoch 10; ${t.all} heritable cells at 200, ${t.heads.length} followed; ${recs(t.chains)} recombined hops; ends: ${ends(t.chains)}`);
  check(t.heads.length >= atLeast(20), `20 chains or more (${t.heads.length})`);
  known(t.chains, (ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10, 'with mutations, every chain ends at the planting');
}
// auditor 1's A and B (audit 47), with their constructions and seeds
const both = ixOf(R1, R2), onlyR1 = ixOf(R1);
const r2Heads = (s) => Array.from({ length: 64 * 64 }, (_, c) => c).filter((c) => both.bits(s, c * P) === 2);
for (const [name, mutation, E, seed] of [['no mutations, 200 epochs', 0, 200, 3500000307], ['the pilot\'s mutations (0.00024), 400 epochs', 0.00024, 400, 3500000307], ['the pilot\'s mutations, 400 epochs, another seed', 0.00024, 400, 3500000317]]) {
  const W = 64, H = 64, X = 64 * 32 + 24, Y = 64 * 32 + 40;
  coverGroup = 'A (the control: the variant beside the replicator)';
  const t = testChains({ W, H, seed, E, w0: 0, mutation, earlier: onlyR1, inject: (e) => (e === 10 ? [...plantAt([X], R2), ...plantAt([Y], R1)] : null), heads: r2Heads });
  out(`   A (auditor 1), ${name}: the variant beside the replicator, which is a lineage detected before; carriers of the variant: ${t.all} (${t.heads.length} followed); ends: ${ends(t.chains)}`);
  check(t.heads.length >= atLeast(20), `20 chains or more (${t.heads.length})`);
  known(t.chains, (ch) => ch.end === 'birth' && ch.cell === X && ch.epoch === 10, 'every chain of the variant\'s carriers ends at its planting, none at the earlier lineage');
}
const block = (Z, k, W) => Array.from({ length: k * k }, (_, i) => Z + ((i / k) | 0) * W + (i % k));
const bCases = (prog) => {
  const ix = ixOf(R1, prog);   // bit 2: the program written (for the variant, the same index as `both`)
  const heads = (s) => Array.from({ length: 64 * 64 }, (_, c) => c).filter((c) => ix.bits(s, c * P) === 2);
  return [
    ['no mutations; 4 cells (2 × 2) beside the replicator\'s planting, at epoch 150', 0, 3500000401, 3, 2, 150],
    ['no mutations; 4 cells far from it, at 150', 0, 3500000402, 20, 2, 150],
    ['the pilot\'s mutations; 4 cells beside, at 150', 0.00024, 3500000403, 3, 2, 150],
    ['no mutations; 36 cells (6 × 6) far, at 150, when the replicator is there', 0, 3500000404, 20, 6, 150],
    ['the control: the same 36 cells, at 30, before the replicator reaches them', 0, 3500000404, 20, 6, 30],
  ].map((c) => [...c, heads]);
};
for (const [label, prog] of [['B (auditor 1), the variant', R2], ['B with R22 written instead of the variant (a core that is not R1\'s)', R22]]) {
  for (const [name, mutation, seed, dx, k, T, heads] of bCases(prog)) {
    const W = 64, H = 64, X = 64 * 32 + 20, cells = block(X + dx, k, W);
    let before = null;
    coverGroup = label.startsWith('B (auditor 1)') ? 'B with the variant (the control)' : 'B with R22 (the control)';
    const t = testChains({ W, H, seed, E: 300, w0: 0, mutation, earlier: onlyR1, heads, inject: (e, soup) => {
      if (e === 10) return plantAt([X], R1);
      if (e === T) { before = cells.map((c) => her(soup.slice(c * P, c * P + P))); return plantAt(cells, prog); }
      return null;
    } });
    const ok = (ch) => ch.end === 'birth' && cells.includes(ch.cell) && ch.epoch === T;
    out(`   ${label}, ${name}: of the ${cells.length} cells, heritable just before: ${before.filter(Boolean).length}; carriers at 300: ${t.all} (${t.heads.length} followed); ends: ${ends(t.chains)}`);
    if (t.heads.length) known(t.chains, ok, 'every chain ends at the writing (a birth there, at that epoch), none at the earlier lineage');
    else out('      (no carrier at 300: nothing to check)');
  }
}
{
  // two plantings of the same program side by side (auditor 2): their carriers meet and copy identical bytes over each other
  const W = 64, H = 64, X1 = 64 * 32 + 26, X2 = 64 * 32 + 38;
  const t = testChains({ W, H, seed: 3600000310, E: 200, w0: 0, inject: (e) => (e === 10 ? plantAt([X1, X2], R1) : null) });
  out(`   j. the same program planted at ${X1} and ${X2}, side by side, epoch 10; ${t.all} heritable cells at 200, ${t.heads.length} followed; ${recs(t.chains)} recombined hops; ends: ${ends(t.chains)}`);
  check(t.heads.length >= atLeast(20), `20 chains or more (${t.heads.length})`);
  known(t.chains, (ch) => ch.end === 'birth' && (ch.cell === X1 || ch.cell === X2) && ch.epoch === 10, 'every chain ends at one of the two plantings');
}
check(pvWorlds.bad.length === 0, `the producer to the validator on the test worlds: ${pvWorlds.chains - pvWorlds.bad.length} of the ${pvWorlds.chains} chains made through testChains valid by valida3.mjs's chain check, with their states (every decision made again)${pvWorlds.bad.length ? ` (rejected: ${pvWorlds.bad.slice(0, 5).join(' | ')}${pvWorlds.bad.length > 5 ? ' | …' : ''})` : ''}`);
out(`   the two counts at the stops and ends of those chains: ${counts.stops} with the counts; ${counts.moved} with a byte moved within the cell; ${counts.repeated} with more moves than bytes moved (a byte moved at more than one interaction); the most moves per byte moved, ${counts.maxRatio ? counts.maxRatio.toFixed(2) : 'none'}`);
out('   the most bytes of a window of the lineage detected before among the bytes looked at (cover), per chain, by group of worlds:');
for (const [g, v] of covers) {
  const tally = new Map(); for (const c of v) tally.set(c, (tally.get(c) ?? 0) + 1);
  out(`      ${g}: ${v.length} chains; ${[...tally].sort((a, b) => a[0] - b[0]).map(([c, k]) => `${c}: ${k}`).join(', ')}`);
}
}
out(`   (${raw.tests()} census tests so far, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);

// 4. The validator fails closed
out('\n4. The validator fails closed (valida3.mjs), with a synthetic record and impossible variants of it');
{
  // a stand-in for the census's test: heritable if the first two bytes are 1 and 2 (the "core" is positions 0 and 1)
  const herFake = (b) => b[0] === 1 && b[1] === 2;
  const carriesFake = createCarries(herFake);
  const st = (a, b, fill) => Array.from({ length: P }, (_, j) => (j === 0 ? a : j === 1 ? b : (fill + j) & 255)).map((v) => v.toString(16).padStart(2, '0')).join('');
  const YES = st(1, 2, 70), YES2 = st(1, 2, 90), YES3 = st(1, 2, 130), NOT = st(0, 2, 70), NOT2 = st(3, 3, 110);
  const E2 = Uint8Array.from(R2, (v, j) => (j === 0 ? 1 : j === 1 ? 2 : v));   // an earlier lineage's program, "heritable" for the stand-in
  const progE = hexOf(E2);
  // an earlier lineage's offsets and cover in E2's own state, made from the positions held (AU2-260: the validator makes them again)
  const ixE = new CarrierIndex(); ixE.add([E2], 1);
  const elFields = (held) => { const g = heldCover(ixE, E2, maskFromHex(held), T); return { at: g.at, cover: g.cover }; };
  const W = 512;
  const c = (x, y) => y * W + x;
  const C100 = c(100, 100), C200 = c(200, 100), C500 = c(300, 100), C400 = c(400, 100), C401 = c(400, 101), C402 = c(400, 102);
  const REC = 'a'.repeat(64), CAP = 'c'.repeat(64);
  const list = { branches: [{ id: 'b1', world: '9001', soup: 'continue', start: 8000, end: 9300, record: 'x', recordSha256: REC, captureSha256: CAP, censuses: [{ epoch: 9250, w0: 8000,
    appearances: [{ id: '9250:1', cells: [C100, C200, C500], programs: [YES, YES, YES], timeRule: true }],
    earlier: { dominant: [progE], other: [], lineages: { dominant: 1, other: 0 } },
    references: [{ id: '9000:1', first: 9000, rooted: true, cells: [C400, C401, C402], programs: [YES, YES, YES], earlier: [] }] }] }] };
  const pilot = new Map([['b1', { seed: 409001, measures: 13, fingerprint: 'abcd1234', size: [512, 256], radius: 2, sha256: REC }]]);
  const code = '0123abcd';
  const mk = (js) => maskHex(maskOf(js));
  const ALLF = mk(range(0, P));   // the positions followed at the head: all
  const why = (start, mutation = [], arith = []) => ({ start: mk(start), mutation: mk(mutation), arith: mk(arith) });
  const test = (s0hex, js) => { const v = carriesFake(Uint8Array.from(s0hex.match(/../g), (x) => parseInt(x, 16)), maskOf(js)); return { k: v.k, t: v.t }; };
  // a birth by acquisition at `epoch` of `cell`: bytes 0 and 1 entered from the partner (not heritable), everything at the window's start
  const birth = (cell, epoch = 9100) => ({ end: 'birth', cell, epoch, step: 'interaction', kind: 'acquisition', entered: 2, point: { e: epoch, ph: 'M' }, s0: YES, followed: ALLF, own: { mask: mk(range(2, P)) },
    material: { H: 0, N: 64, start: 64, mutation: 0, arith: 0, why: why(range(0, P)), maxHops: 1, sources: [] },
    decision: { H: { mask: mk([]), ...test(YES, []) }, N: { mask: mk(range(0, P)), ...test(YES, range(0, P)) } },
    states: { before: NOT, after: YES, partner: cell + 1, partnerBefore: NOT2 }, moved: 0, moves: 0, recombined: 0, hops: [] });
  // an inherited hop: all 64 bytes from the heritable partner, then the earlier lineage at the partner (the bytes given: all)
  const inherited = () => ({ end: 'earlier lineage', where: 'given', bits: 1, ...elFields(mk(range(0, P))), cell: C200 + 1, epoch: 9050, phase: 'M', state: progE, held: mk(range(0, P)), moved: 0, moves: 0, recombined: 0,
    hops: [{ cell: C200, epoch: 9050, step: 'interaction', kind: 'acquisition', entered: 64, point: { e: 9050, ph: 'M' }, s0: YES, followed: ALLF, own: { mask: mk([]) },
      material: { H: 64, N: 0, start: 0, mutation: 0, arith: 0, why: why([]), maxHops: 1, sources: [{ cell: C200 + 1, e: 9050, ph: 'M', n: 64, mask: mk(range(0, P)), at: mk(range(0, P)) }] },
      decision: { H: { mask: mk(range(0, P)), ...test(YES, range(0, P)) }, N: { mask: mk([]), ...test(YES, []) } },
      choice: 'holder', tested: [{ holder: 0, ...test(YES, range(0, P)) }], to: C200 + 1, toEpoch: 9050, toPhase: 'M', holderTest: test(progE, range(0, P)),
      states: { before: NOT, after: YES, partner: C200 + 1, partnerBefore: progE }, moved: 0, moves: 0 }] });
  // a birth by renewal: bytes 0 and 1 entered from a partner that is not heritable (their material at the window's start); the rest the
  // cell's own, held by the cell itself at its stop
  const renewal = () => ({ end: 'birth', cell: C500, epoch: 9150, step: 'interaction', kind: 'renewal', entered: 2, point: { e: 9150, ph: 'M' }, s0: YES, followed: ALLF, own: { mask: mk(range(2, P)), ...test(YES, range(2, P)) },
    material: { H: 62, N: 2, start: 2, mutation: 0, arith: 0, why: why([0, 1]), maxHops: 1, sources: [{ cell: C500, e: 9150, ph: 'M', n: 62, mask: mk(range(2, P)), at: mk(range(2, P)) }] },
    decision: { H: { mask: mk(range(2, P)), ...test(YES, range(2, P)) }, N: { mask: mk([0, 1]), ...test(YES, [0, 1]) } },
    states: { before: YES2, after: YES, partner: C500 - 1, partnerBefore: NOT }, moved: 0, moves: 0, recombined: 0, hops: [] });
  const wantedCps = Math.floor((9250 - 8000) / 50) + 1;
  const make = () => [
    { type: 'start', branch: 'b1', world: '9001', soup: 'continue', code, node: 'v16.15.1', list: LIST_SHA256, record: REC, capture: CAP, seed: 409001, start: 8000, end: 9300, size: [512, 256], radius: 2, rules: rules(T), censuses: [{ epoch: 9250, w0: 8000 }] },
    { type: 'appearance', id: '9250:1', census: 9250, w0: 8000, timeRule: true, cells: [{ cell: C100, chain: birth(C100) }, { cell: C200, chain: inherited() }, { cell: C500, chain: renewal() }] },
    { type: 'reference', id: '9000:1', census: 9250, w0: 8000, first: 9000, rooted: true, cells: [{ cell: C400, chain: { end: 'older', cell: C400, epoch: 8000, moved: 0, moves: 0, recombined: 0, hops: [] } }, { cell: C401, chain: birth(C401, 8900) }] },
    { type: 'end', branch: 'b1', measuresChecked: 13, fingerprint: 'abcd1234', checkpoints: wantedCps, replays: 5, heritabilityTests: 9 },
  ];
  const ix = new CarrierIndex(); ix.add([E2], 1);
  check(ix.bits(E2, 0) === 1 && herFake(E2) && !herFake(Uint8Array.from(NOT.match(/../g), (x) => parseInt(x, 16))), 'the synthetic earlier lineage\'s window is in its state; the stand-in test says heritable and not heritable as built');
  const runV = (L, extra = {}) => validate({ list, listSha256: LIST_SHA256, records: new Map([['b1', L]]), files: ['b1.jsonl.gz'], pilot, code, winMin: T, her: herFake, carries: carriesFake, ...extra }).problems;
  const p0 = runV(make());
  check(p0.length === 0, `the synthetic record is valid (${p0.join('; ') || 'no problems'})`);
  const A = (L) => L[1].cells;
  const B0 = (L) => A(L)[0].chain, H0 = (L) => A(L)[1].chain.hops[0], RN = (L) => A(L)[2].chain;
  // the inherited hop with a holder that gave only bytes 0 to 9 (the stand-in's core; the rest the cell's own, never heritable): the
  // holder's state holds the earlier lineage's window outside them, noted as its context, and the chain goes on to the window's start
  const withContext = (L) => {
    const x = H0(L);
    x.entered = 10; x.own = { mask: mk(range(10, P)) };
    x.material = { H: 10, N: 54, start: 54, mutation: 0, arith: 0, why: why(range(10, P)), maxHops: 1, sources: [{ cell: C200 + 1, e: 9050, ph: 'M', n: 10, mask: mk(range(0, 10)), at: mk(range(0, 10)) }] };
    x.decision = { H: { mask: mk(range(0, 10)), ...test(YES, range(0, 10)) }, N: { mask: mk(range(10, P)), ...test(YES, range(10, P)) } };
    x.tested = [{ holder: 0, ...test(YES, range(0, 10)) }];
    x.holderTest = test(progE, range(0, 10));
    x.context = { bits: 1, state: progE };
    A(L)[1].chain = { end: 'older', cell: C200 + 1, epoch: 8000, moved: 0, moves: 0, recombined: 0, hops: [x] };
  };
  // the same hop, the 10 bytes given moved by the copy (at 0 and 11 to 19 in the holder, at 0 to 9 where received): in the holder's state
  // they do not carry its heredity (the stand-in's core is its positions 0 and 1), and the holder needs them (without them, its byte 0 is
  // gone): the chain follows the holder's whole state, to a birth there (prova-8, diag-6; the test of need, AUD-249)
  const movedCopy = (L) => {
    withContext(L);
    const x = H0(L);
    x.material.sources[0].at = mk([0, ...range(11, 20)]);
    x.holderTest = test(progE, [0, ...range(11, 20)]);
    x.necessity = test(progE, notIn([0, ...range(11, 20)]));
    A(L)[1].chain = { end: 'birth', cell: C200 + 1, epoch: 9040, step: 'interaction', kind: 'acquisition', entered: 2, point: { e: 9040, ph: 'M' }, s0: progE, followed: ALLF, own: { mask: mk(range(2, P)) },
      material: { H: 0, N: 64, start: 64, mutation: 0, arith: 0, why: why(range(0, P)), maxHops: 1, sources: [] },
      decision: { H: { mask: mk([]), ...test(progE, []) }, N: { mask: mk(range(0, P)), ...test(progE, range(0, P)) } },
      states: { before: NOT, after: progE, partner: C200 + 2, partnerBefore: NOT2 }, moved: 0, moves: 0, recombined: 0, hops: [x] };
  };
  // the same hop, the 10 bytes given at 10 to 19 in the holder: there they do not carry its heredity, and it does not need them (its core,
  // 0 and 1, stays without them): made at the copy, at that hop (AUD-249)
  const madeAtCopy = (L) => {
    withContext(L);
    const x = H0(L);
    delete x.context;
    x.material.sources[0].at = mk(range(10, 20));
    x.holderTest = test(progE, range(10, 20));
    x.necessity = test(progE, notIn(range(10, 20)));
    A(L)[1].chain = { end: 'made at the copy', ...x, holderState: progE, recombined: 0, hops: [] };
  };
  // auditor 1's record of audit 49 (valida-a1): a renewal of cell 500 where byte 0 enters from a heritable partner and the 63 others are
  // the cell's own; neither holder alone carries the stand-in's heredity: a recombined hop to the one that gave most, the cell itself at
  // (9150, M); then an end in the bytes it gave, with the state `state` (AUD-250: it must be the cell's state there, YES2)
  const selfHop = (state, end = 'earlier lineage') => (L) => {
    const x = { cell: C500, epoch: 9150, step: 'interaction', kind: 'renewal', entered: 1, point: { e: 9150, ph: 'M' }, s0: YES, followed: ALLF, own: { mask: mk(range(1, P)), ...test(YES, range(1, P)) }, moved: 0, moves: 0,
      material: { H: 64, N: 0, start: 0, mutation: 0, arith: 0, why: why([]), maxHops: 1, sources: [{ cell: C500, e: 9150, ph: 'M', n: 63, mask: mk(range(1, P)), at: mk(range(1, P)) }, { cell: C500 - 1, e: 9150, ph: 'M', n: 1, mask: mk([0]), at: mk([0]) }] },
      decision: { H: { mask: mk(range(0, P)), ...test(YES, range(0, P)) }, N: { mask: mk([]), ...test(YES, []) } },
      choice: 'recombined', tested: [{ holder: 0, ...test(YES, range(1, P)) }, { holder: 1, ...test(YES, [0]) }], to: C500, toEpoch: 9150, toPhase: 'M',
      states: { before: YES2, after: YES, partner: C500 - 1, partnerBefore: YES3 } };
    L[1].cells[2].chain = end === 'older' ? { end: 'older', cell: C500, epoch: 8000, moved: 0, moves: 0, recombined: 1, hops: [x] }
      : { end: 'earlier lineage', where: 'given', bits: 1, at: [1], cell: C500, epoch: 9150, phase: 'M', state, held: mk(range(1, P)), moved: 0, moves: 0, recombined: 1, hops: [x] };
  };
  // a walk's earlier lineage at C200, in the earlier lineage's own state, with the bytes followed from `from` to 63: 64 - from of the
  // bytes of its last window (48 to 63) among them, and fewer of any other
  const walkEnd = (from) => (L) => { const ch = A(L)[1].chain; ch.where = 'walk'; ch.hops = []; ch.cell = C200; ch.epoch = 9200; ch.phase = 'I'; ch.held = mk(range(from, P)); Object.assign(ch, elFields(ch.held)); ch.recombined = 0; ch.moved = 0; ch.moves = 0; };
  // the same hop, then a birth at the holder of the 10 bytes it gave (the positions followed there: those bytes; prova-4)
  const atHolder = (L) => {
    withContext(L);
    const hops = A(L)[1].chain.hops;
    A(L)[1].chain = { end: 'birth', cell: C200 + 1, epoch: 9040, step: 'interaction', kind: 'acquisition', entered: 10, point: { e: 9040, ph: 'M' }, s0: progE, followed: mk(range(0, 10)), own: { mask: mk(range(10, P)) },
      material: { H: 0, N: 10, start: 10, mutation: 0, arith: 0, why: why(range(0, 10)), maxHops: 1, sources: [] },
      decision: { H: { mask: mk([]), ...test(progE, []) }, N: { mask: mk(range(0, 10)), ...test(progE, range(0, 10)) } },
      states: { before: NOT, after: progE, partner: C200 + 2, partnerBefore: NOT2 }, moved: 0, moves: 0, recombined: 0, hops };
  };
  // the same hop, then a birth by renewal at the holder, where every byte it gave (the bytes followed there) entered while it stayed
  // heritable: no byte followed is still its own, and the cell itself is not a holder (diag-7: the two real records)
  const renewedAll = (L) => {
    atHolder(L);
    const ch = A(L)[1].chain;
    ch.kind = 'renewal'; ch.states.before = progE; ch.own = { mask: mk(range(10, P)), ...test(progE, []) };
  };
  // a reference lineage first detected at the window's start (the list's, with `first` 8000): each of its cells older there, with no walk
  const listAtStart = { branches: [{ ...list.branches[0], censuses: [{ ...list.branches[0].censuses[0], references: [{ ...list.branches[0].censuses[0].references[0], first: 8000 }] }] }] };
  const atStart = (mv) => (L) => { L[2].first = 8000; L[2].cells = [C400, C401, C402].map((cell, i) => ({ cell, chain: { end: 'older', cell, epoch: 8000, moved: 0, moves: i === 0 ? mv : 0, recombined: 0, hops: [] } })); };
  const cases = [
    // the record and its lines
    ['a record of another commit', (L) => { L[0].code = 'ffffffff'; }],
    ['another list', (L) => { L[0].list = 'x'.repeat(64); }],
    ['another seed', (L) => { L[0].seed = 1; }],
    ['other rules', (L) => { L[0].rules = { ...L[0].rules, need: 15 }; }],
    ['a census that is not the list\'s', (L) => { L[0].censuses[0].w0 = 8050; }],
    ['one measure less than the pilot\'s', (L) => { L.at(-1).measuresChecked = 12; }],
    ['another fingerprint', (L) => { L.at(-1).fingerprint = 'abcd1235'; }],
    ['a checkpoint missing', (L) => { L.at(-1).checkpoints -= 1; }],
    ['a fail line', (L) => { L.splice(1, 0, { type: 'fail', why: 'x' }); }],
    ['an appearance line missing', (L) => { L.splice(1, 1); }],
    ['a cell that is not the list\'s', (L) => { A(L)[0].cell = C100 + 1; }],
    ['an end that is not one of the six', (L) => { B0(L).end = 'copy'; }],
    ['no Node version (auditor 2, audit 48)', (L) => { delete L[0].node; }],
    ['another world size', (L) => { L[0].size = [256, 256]; }],
    // auditor 1's 14 and auditor 2's 5 (audit 47), in this record's form (the two of the sensitivity have none: it is not kept)
    ['a birth with N negative (auditor 1)', (L) => { const m = B0(L).material; m.start = -6; m.N = -6; m.H = 70; }],
    ['a birth with more mutated bytes than N (auditor 1)', (L) => { const m = B0(L).material; m.mutation = m.N + 1; }],
    ['a birth with bytes from heritable holders and no holder (auditor 1)', (L) => { const ch = B0(L); ch.material.H = 2; ch.material.N = 62; ch.material.start = 62; ch.decision.H.mask = mk([0, 1]); ch.decision.N.mask = mk(range(2, P)); }],
    ['an inheritance with a count negative (auditor 1, auditor 2)', (L) => { const m = H0(L).material; m.start = -1; m.N = -1; m.H = 65; }],
    ['an inheritance with a holder that gave 0 bytes (auditor 1, auditor 2)', (L) => { H0(L).material.sources[0].n = 0; }],
    ['an inheritance with no holder (auditor 1)', (L) => { H0(L).material.sources = []; }],
    ['an inheritance whose holders give fewer bytes than H (auditor 1)', (L) => { const s = H0(L).material.sources[0]; s.n = 63; s.mask = mk(range(1, P)); }],
    ['a holder\'s phase that is neither of the two (auditor 1, auditor 2)', (L) => { H0(L).material.sources[0].ph = 'X'; }],
    ['a mutation acquisition whose holder is at the mutation\'s own point or later (auditor 1)', (L) => { const x = H0(L); x.step = 'mutation'; x.point = { e: 9049, ph: 'I' }; x.states = { before: NOT, after: YES, mutated: 3 }; x.material.sources[0].e = 9050; x.material.sources[0].ph = 'I'; x.material.sources[0].cell = C200; x.to = C200; x.toEpoch = 9050; x.toPhase = 'I'; }],
    ['a hop to the same cell at the step\'s own point (auditor 1: a replacement to itself)', (L) => { const x = H0(L); x.material.sources[0].cell = C200; x.to = C200; }],
    ['an earlier lineage at an epoch that is not the last hop\'s holder (auditor 1)', (L) => { A(L)[1].chain.epoch = 8999; }],
    ['an earlier lineage of the dominant group in a census with none (auditor 1)', (L) => { L[0] = L[0]; }, { list: { branches: [{ ...list.branches[0], censuses: [{ ...list.branches[0].censuses[0], earlier: { dominant: [], other: [progE], lineages: { dominant: 0, other: 1 } } }] }] } }],
    ['a birth with 1,000 mutated bytes (auditor 2)', (L) => { B0(L).material.mutation = 1000; }],
    ['a hop with no states (auditor 2: a replacement without its states)', (L) => { delete H0(L).states; }],
    // entry 31's own, in this form
    ['a renewal whose state before is not heritable', (L) => { RN(L).states.before = NOT; }],
    ['an acquisition whose state before is heritable', (L) => { H0(L).states.before = YES2; }],
    ['a birth whose state after is not heritable', (L) => { B0(L).states.after = NOT; }],
    ['counts that do not add up to 64', (L) => { B0(L).material.N = 60; }],
    // the three parts of the new bytes (prova-1: the record now saves them, to say which made bytes complete a heredity)
    ['new bytes without their three parts', (L) => { delete B0(L).material.why; }],
    ['new bytes whose three parts overlap', (L) => { B0(L).material.why.arith = mk([5]); }],
    ['new bytes whose parts are not their counts', (L) => { const m = B0(L).material; m.why = why(range(1, P), [0]); }],
    ['new bytes whose parts are not the group of new bytes', (L) => { RN(L).material.why = why([2, 3]); }],
    ['a point that is not the step\'s', (L) => { B0(L).point = { e: 9099, ph: 'I' }; }],
    ['a birth after the census', (L) => { const ch = B0(L); ch.epoch = 9300; ch.point = { e: 9300, ph: 'M' }; }],
    ['a birth at the window\'s start', (L) => { const ch = B0(L); ch.epoch = 8000; ch.point = { e: 8000, ph: 'M' }; }],
    ['a birth not where the chain is', (L) => { B0(L).cell = C100 + 1; }],
    ['a hop that does not move to the holder the heredity gives', (L) => { H0(L).to = C200 + 2; }],
    ['the earlier lineage\'s window not in its state', (L) => { A(L)[1].chain.state = NOT; }],
    // fewer bytes followed in all than the window rule needs (T - 1, from the rule since this note: the closing note's had 12 written in,
    // impossible under the rules of 13 to 16 only, so with 12 the validator accepted it; AUD-254)
    ['an earlier lineage on a walk with fewer bytes followed in all than the window rule needs', (L) => { const ch = A(L)[1].chain; ch.where = 'walk'; ch.hops = []; ch.cell = C200; ch.epoch = 9200; ch.phase = 'I'; ch.held = mk(range(48, 48 + T - 1)); ch.moved = 0; ch.moves = 0; }],
    // every 16 bytes in a row hold one byte fewer than the window rule needs (T - 1 of every 16), so no window of it lies in the bytes
    // followed under that rule. Built from the rule since prova-2: the first run's output (prova-sortida.txt) had 15 of every 16 written in,
    // which is impossible with the rule of 16 only, and the validator rightly accepted it with the rule chosen, 15
    ['an earlier lineage on a walk whose window lies outside the bytes followed', (L) => { const ch = A(L)[1].chain; ch.where = 'walk'; ch.hops = []; ch.cell = C200; ch.epoch = 9200; ch.phase = 'I'; ch.held = mk(range(0, P).filter((i) => i % 16 < T - 1)); }],
    ['older not at the window\'s start', (L) => { L[2].cells[0].chain.epoch = 8050; }],
    ['an unresolved end with too few hops', (L) => { A(L)[0].chain = { end: 'unresolved', why: 'hops', cell: C100, recombined: 0, hops: [] }; }],
    ['a reference lineage\'s cell followed after one that reached a birth', (L) => { L[2].cells.push({ cell: C402, chain: birth(C402, 8900) }); }],
    ['a reference lineage\'s cells that stop before one reaches a birth', (L) => { L[2].cells.pop(); }],
    ['a reference lineage\'s cells that are not the list\'s', (L) => { L[2].cells[1].cell = C402 + 1; }],
    ['the reference lineage\'s line missing', (L) => { L.splice(2, 1); }],
    // the decision by heredity's own
    ['a decision whose trials are not the ones saved', (L) => { B0(L).decision.N.k = 15; }],
    ['a birth whose bytes from heritable holders carry the heredity', (L) => { const ch = B0(L); ch.material = { H: 2, N: 62, start: 62, mutation: 0, arith: 0, why: why(range(2, P)), maxHops: 1, sources: [{ cell: C100 + 1, e: 9100, ph: 'M', n: 2, mask: mk([0, 1]), at: mk([0, 1]) }] }; ch.decision = { H: { mask: mk([0, 1]), ...test(YES, [0, 1]) }, N: { mask: mk(range(2, P)), ...test(YES, range(2, P)) } }; ch.states.partnerBefore = YES2; }],
    ['an assembled end whose new bytes alone carry the heredity', (L) => { B0(L).end = 'assembled'; }],
    ['a renewal whose bytes still the cell\'s own carry the heredity', (L) => { const ch = RN(L); ch.own = { mask: mk(range(0, 62)), ...test(YES, range(0, 62)) }; ch.material.sources[0].mask = mk(range(0, 62)); ch.material.sources[0].at = mk(range(0, 62)); ch.decision.H = { mask: mk(range(0, 62)), ...test(YES, range(0, 62)) }; ch.decision.N = { mask: mk([62, 63]), ...test(YES, [62, 63]) }; }],
    ['a renewal without the test of the bytes still the cell\'s own', (L) => { delete RN(L).own.k; }],
    ['a hop whose choice is not the one the holders\' heredity gives', (L) => { H0(L).choice = 'recombined'; A(L)[1].chain.recombined = 1; }],
    ['a hop whose tests are not the ones made', (L) => { H0(L).tested = []; }],
    ['a count of recombined hops that is not the hops\'', (L) => { A(L)[1].chain.recombined = 1; }],
    ['groups that are not the bytes from heritable holders and the rest', (L) => { B0(L).decision.N.mask = mk(range(1, P)); }],
    ['a holder whose positions are not the bytes it gave', (L) => { H0(L).material.sources[0].mask = mk(range(0, 63)); }],
    ['two holders that gave the same byte', (L) => { const x = H0(L); x.material.sources = [{ cell: C200 + 1, e: 9050, ph: 'M', n: 33, mask: mk(range(0, 33)), at: mk(range(0, 33)) }, { cell: C200 - 1, e: 9040, ph: 'M', n: 31, mask: mk(range(32, 63)), at: mk(range(32, 63)) }]; }],
    ['a state followed that is not the head\'s program', (L) => { B0(L).s0 = YES2; }],
    ['an earlier lineage of the bytes given, with other bytes than the holder gave', (L) => { A(L)[1].chain.held = mk(range(0, 32)); }],
    ['an earlier lineage of the holder\'s context (not an end since prova-4: AU2-244)', (L) => { A(L)[1].chain.where = 'context'; }],
    // the positions followed (prova-4)
    ['positions followed at the head that are not all of them', (L) => { B0(L).followed = mk(range(0, 63)); }],
    ['a step after a hop to a holder that follows all the positions, not the bytes the holder gave', (L) => { atHolder(L); A(L)[1].chain.followed = ALLF; }],
    // the test of the bytes given in the holder's state (prova-8)
    ['a hop to a holder chosen by the heredity of the bytes it gave, without their test in its state', (L) => { delete H0(L).holderTest; }],
    ['a test of the bytes given in the holder\'s state that is not the one made again there', (L) => { H0(L).holderTest = { k: 0, t: 17 }; }],
    ['a test of the bytes given in the holder\'s state that carries it, where they do not', (L) => { movedCopy(L); H0(L).holderTest = test(progE, range(0, 10)); }],
    ['a step at a holder that follows the bytes it gave, though they do not carry its heredity in its state (prova-8)', (L) => { movedCopy(L); A(L)[1].chain.followed = mk([0, ...range(11, 20)]); }],
    ['a renewal where every byte followed entered, with the cell itself as a holder of them (diag-7)', (L) => { renewedAll(L); const ch = A(L)[1].chain; ch.material = { H: 10, N: 0, start: 0, mutation: 0, arith: 0, why: why([]), maxHops: 1, sources: [{ cell: C200 + 1, e: 9040, ph: 'M', n: 10, mask: mk(range(0, 10)), at: mk(range(0, 10)) }] }; ch.decision = { H: { mask: mk(range(0, 10)), ...test(progE, range(0, 10)) }, N: { mask: mk([]), ...test(progE, []) } }; }],
    ['a renewal where no byte followed entered (prova-8)', (L) => { atHolder(L); const ch = A(L)[1].chain; ch.kind = 'renewal'; ch.own = { mask: mk(range(0, 63)), ...test(progE, range(0, 10)) }; ch.entered = 1; ch.states.before = progE; }],
    // the holder's context on a hop (prova-4)
    ['a context whose state is not the holder\'s', (L) => { withContext(L); H0(L).context.state = YES2; }],
    ['a context whose carrier bits are not its state\'s', (L) => { withContext(L); H0(L).context.bits = 2; }],
    ['a holder whose state holds a window of a lineage detected before outside the bytes it gave, with no context', (L) => { withContext(L); delete H0(L).context; }],
    ['a context whose window lies in the bytes the holder gave', (L) => { H0(L).context = { bits: 1, state: progE }; }],
    ['a chain that goes on past a holder whose bytes given hold a window of a lineage detected before', (L) => { A(L)[1].chain = { end: 'older', cell: C200 + 1, epoch: 8000, recombined: 0, hops: A(L)[1].chain.hops }; }],
    ['a context in a census with no lineage detected before', (L) => { withContext(L); }, { list: { branches: [{ ...list.branches[0], censuses: [{ ...list.branches[0].censuses[0], earlier: { dominant: [], other: [], lineages: { dominant: 0, other: 0 } } }] }] } }],
    // auditor 1's 9 (audit 48), in this form (the one of the transfers within K has none: no K is kept)
    ['a renewal without the cell itself among the holders (auditor 1)', (L) => { const s = RN(L).material.sources[0]; s.cell = C500 + 1; }],
    ['a renewal with the cell itself holding fewer bytes than are still its own (auditor 1)', (L) => { const ch = RN(L); ch.material.sources = [{ cell: C500, e: 9150, ph: 'M', n: 61, mask: mk(range(3, P)), at: mk(range(3, P)) }, { cell: C500 + 1, e: 9100, ph: 'M', n: 1, mask: mk([2]), at: mk([2]) }]; }],
    ['a holder at (w0, \'M\') (auditor 1)', (L) => { const x = H0(L); x.material.sources[0].e = 8000; x.toEpoch = 8000; A(L)[1].chain.epoch = 8000; }],
    ['an acquisition with the cell itself as a holder at the step\'s point (auditor 1)', (L) => { const x = H0(L); x.material.sources = [{ cell: C200 + 1, e: 9050, ph: 'M', n: 54, mask: mk(range(10, P)), at: mk(range(10, P)) }, { cell: C200, e: 9050, ph: 'M', n: 10, mask: mk(range(0, 10)), at: mk(range(0, 10)) }]; }],
    ['bytes from another cell with the most transfers 0 (auditor 1, auditor 2)', (L) => { H0(L).material.maxHops = 0; }],
    ['a holder 100 cells away with one transfer at most (auditor 1)', (L) => { const x = H0(L); x.material.sources[0].cell = C200 + 100; x.to = C200 + 100; A(L)[1].chain.cell = C200 + 100; }],
    ['a partner 100 cells away (auditor 1)', (L) => { B0(L).states.partner = C100 + 100; }],
    ['a holder that is the partner at the step, whose saved state is not heritable (auditor 1)', (L) => { H0(L).states.partnerBefore = NOT2; }],
    // auditor 2's (audit 48)
    ['a partner that is the cell itself (auditor 2)', (L) => { B0(L).states.partner = C100; }],
    ['a partner out of the world (auditor 2)', (L) => { B0(L).states.partner = 512 * 256; }],
    ['holders out of their full order: the same count, the earlier point first (auditor 2)', (L) => { const x = H0(L); x.material.sources = [{ cell: C200 - 1, e: 9040, ph: 'M', n: 32, mask: mk(range(32, P)), at: mk(range(32, P)) }, { cell: C200 + 1, e: 9050, ph: 'M', n: 32, mask: mk(range(0, 32)), at: mk(range(0, 32)) }]; x.tested = [{ holder: 0, ...test(YES, range(32, P)) }, { holder: 1, ...test(YES, range(0, 32)) }]; }],
    ['a decided end with 65 hops (auditor 2, by inspection)', (L) => { const ch = A(L)[1].chain; ch.hops = Array.from({ length: 65 }, () => structuredCloneish(ch.hops[0])); }],
    ['an unresolved end at a cell that is not the last hop\'s (auditor 2, by inspection)', (L) => { const ch = A(L)[1].chain; const h0 = ch.hops[0]; A(L)[1].chain = { end: 'unresolved', why: 'hops', cell: C200 + 7, recombined: 0, hops: Array.from({ length: 65 }, () => structuredCloneish(h0)) }; }],
    ['a mutation step with no byte mutated (auditor 2)', (L) => { const x = H0(L); x.step = 'mutation'; x.point = { e: 9049, ph: 'I' }; x.states = { before: NOT, after: YES, mutated: 0 }; }],
    // audit 49's
    ['AUD-250 (auditor 1): a recombined hop to the step\'s own cell at its point, then an earlier lineage in a state that is not the cell\'s there', selfHop(progE)],
    ['AU2-250 (auditor 2): a pilot record whose SHA-256 is not the list\'s (one of its measures changed)', (L) => {}, { pilot: new Map([['b1', { ...pilot.get('b1'), sha256: 'b'.repeat(64) }]]) }],
    ['AU2-250: a list whose SHA-256 is not the note\'s', (L) => {}, { listSha256: 'd'.repeat(64) }],
    ['AU2-250: a start line without the SHA-256 of the list\'s start capture', (L) => { delete L[0].capture; }],
    ['AU2-250: a start line with another capture\'s SHA-256', (L) => { L[0].capture = 'e'.repeat(64); }],
    ['another window rule on the start line', (L) => { L[0].rules = rules(T === 16 ? 15 : 16); }],
    ['AUD-249: a hop whose bytes given do not carry the holder\'s heredity there, without a test of need', (L) => { movedCopy(L); delete H0(L).necessity; }],
    ['AUD-249: a test of need that passes (the holder does not need them), and the chain goes on', (L) => { movedCopy(L); H0(L).necessity = { k: 16, t: 16 }; }],
    ['AUD-249: a test of need that is not the one made again in the holder\'s state', (L) => { movedCopy(L); H0(L).necessity = { k: 3, t: 20 }; }],
    ['AUD-249: a test of need at a hop that does not ask for one', (L) => { H0(L).necessity = test(progE, []); }],
    ['made at the copy, where the holder needs the bytes it gave', (L) => { madeAtCopy(L); A(L)[1].chain.necessity = { k: 0, t: 17 }; }],
    ['made at the copy at a hop to a cell, not a holder', (L) => { madeAtCopy(L); A(L)[1].chain.choice = 'cell'; }],
    ['made at the copy with a holder\'s state that is not the holder\'s', (L) => { madeAtCopy(L); A(L)[1].chain.holderState = YES2; }],
    ['made at the copy without the holder\'s state', (L) => { madeAtCopy(L); delete A(L)[1].chain.holderState; }],
    ['made at the copy where the bytes given carry the holder\'s heredity there', (L) => { madeAtCopy(L); const ch = A(L)[1].chain; ch.material.sources[0].at = mk(range(0, 10)); ch.holderTest = test(progE, range(0, 10)); }],
    ['a stop without the count of bytes moved within the cell', (L) => { delete B0(L).moved; }],
    ['a stop with more bytes moved than the bytes followed', (L) => { B0(L).moved = 65; }],
    ['an older end without the count of bytes moved', (L) => { delete L[2].cells[0].chain.moved; }],
    ['an earlier lineage without the count of bytes moved', (L) => { delete A(L)[1].chain.moved; }],
    ['AUD-248: an earlier lineage on a walk with one byte fewer of its window than the window rule needs', walkEnd(65 - T)],
    // audit 50's: the counts (AUD-253 = AU2-259) and an earlier lineage's fields (AU2-260); the birth B0 is a stop at 9100 after a walk from
    // 9250 (151 interactions), the reference's first cell an older end after a walk from 9000 to 8000 (1,000)
    ['AUD-253: a stop without the count of moves', (L) => { delete B0(L).moves; }],
    ['AUD-253: a stop with fewer moves than bytes moved', (L) => { B0(L).moved = 3; B0(L).moves = 2; }],
    ['AUD-253: a stop with a byte moved and no move', (L) => { B0(L).moved = 1; }],
    ['AUD-253: a stop with moves and no byte moved', (L) => { B0(L).moves = 1; }],
    ['AUD-253: a stop with more moves than its bytes moved can make in the walk\'s 151 interactions', (L) => { B0(L).moved = 1; B0(L).moves = 152; }],
    ['AUD-253: a stop with 65 bytes moved (more than the bytes followed) and 65 moves', (L) => { B0(L).moved = 65; B0(L).moves = 65; }],
    ['AUD-253: an older end without the count of moves', (L) => { delete L[2].cells[0].chain.moves; }],
    ['AUD-253: an older end with more moves than its bytes moved can make in the walk\'s 1,000 interactions', (L) => { const ch = L[2].cells[0].chain; ch.moved = 1; ch.moves = 1001; }],
    ['AUD-253: an older end with moves and no byte moved', (L) => { L[2].cells[0].chain.moves = 5; }],
    ['AUD-253: an earlier lineage on a walk with more moves than its 50 interactions allow', (L) => { walkEnd(64 - T)(L); const ch = A(L)[1].chain; ch.moved = 1; ch.moves = 51; }],
    ['AU2-260: an earlier lineage in the bytes given with a byte moved (no walk)', (L) => { const ch = A(L)[1].chain; ch.moved = 1; ch.moves = 1; }],
    ['AU2-260: an earlier lineage in the bytes given with moves (no walk)', (L) => { A(L)[1].chain.moves = 1; }],
    ['AU2-260: an earlier lineage in the bytes given without the count of moves', (L) => { delete A(L)[1].chain.moves; }],
    ['AU2-260: an earlier lineage with an impossible offset', (L) => { const ch = A(L)[1].chain; ch.at = [ch.at[0] + 1]; }],
    ['AU2-260: an earlier lineage without its offsets', (L) => { delete A(L)[1].chain.at; }],
    ['AU2-260: an earlier lineage with a false cover', (L) => { A(L)[1].chain.cover -= 1; }],
    ['AU2-260: an earlier lineage without its cover', (L) => { delete A(L)[1].chain.cover; }],
    ['AU2-260: an earlier lineage on a walk with a false cover', (L) => { walkEnd(64 - T)(L); const ch = A(L)[1].chain; ch.cover = ch.cover === 16 ? 15 : 16; }],
    ['AU2-260: an earlier lineage on a walk with an impossible offset', (L) => { walkEnd(64 - T)(L); A(L)[1].chain.at = [47]; }],
    ['AU2-250: a start line without the SHA-256 of the pilot record read', (L) => { delete L[0].record; }],
    ['AU2-250: a start line with another pilot record\'s SHA-256', (L) => { L[0].record = 'f'.repeat(64); }],
    ['a reference lineage first detected at the window\'s start, whose first cell\'s chain (older, no walk) has a move', atStart(1), { list: listAtStart }],
  ];
  let rejected = 0;
  for (const [what, mut, extra] of cases) {
    const L = make(); mut(L);
    const p = runV(L, extra);
    if (p.length) rejected++; else out(`   FAIL accepted: ${what}`);
  }
  check(rejected === cases.length, `${rejected} of ${cases.length} impossible records rejected (those of audits 47 to 50 among them)`);
  // what can be: a holder after the step's point with bytes that entered during the walk; the same cell at two points; the step's own
  // cell before a later interaction; a minority holder the heredity chooses (each chain then goes on to the window's start: until prova-4,
  // to an earlier lineage of the holder's context, no longer an end)
  const fine = [
    ['a holder after the step\'s point, with bytes that entered during the walk', (L) => { const x = H0(L); x.material.sources = [{ cell: C200 + 1, e: 9050, ph: 'M', n: 54, mask: mk(range(10, P)), at: mk(range(10, P)) }, { cell: C200 - 1, e: 9100, ph: 'M', n: 10, mask: mk(range(0, 10)), at: mk(range(0, 10)) }]; x.tested = [{ holder: 0, ...test(YES, range(10, P)) }, { holder: 1, ...test(YES, range(0, 10)) }]; x.to = C200 - 1; x.toEpoch = 9100; x.toPhase = 'M'; A(L)[1].chain = { end: 'older', cell: C200 - 1, epoch: 8000, moved: 0, moves: 0, recombined: 0, hops: [x] }; }],
    ['the same cell at two points', (L) => { const x = H0(L); x.material.sources = [{ cell: C200 + 1, e: 9050, ph: 'M', n: 54, mask: mk(range(10, P)), at: mk(range(10, P)) }, { cell: C200 + 1, e: 9040, ph: 'M', n: 10, mask: mk(range(0, 10)), at: mk(range(0, 10)) }]; x.tested = [{ holder: 0, ...test(YES, range(10, P)) }, { holder: 1, ...test(YES, range(0, 10)) }]; x.to = C200 + 1; x.toEpoch = 9040; x.toPhase = 'M'; A(L)[1].chain = { end: 'older', cell: C200 + 1, epoch: 8000, moved: 0, moves: 0, recombined: 0, hops: [x] }; }],
    ['the step\'s own cell before a later interaction', (L) => { const x = H0(L); x.material.sources = [{ cell: C200 + 1, e: 9050, ph: 'M', n: 54, mask: mk(range(10, P)), at: mk(range(10, P)) }, { cell: C200, e: 9100, ph: 'M', n: 10, mask: mk(range(0, 10)), at: mk(range(0, 10)) }]; x.tested = [{ holder: 0, ...test(YES, range(10, P)) }, { holder: 1, ...test(YES, range(0, 10)) }]; x.to = C200; x.toEpoch = 9100; x.toPhase = 'M'; A(L)[1].chain = { end: 'older', cell: C200, epoch: 8000, moved: 0, moves: 0, recombined: 0, hops: [x] }; }],
    ['a holder whose state holds a window of a lineage detected before outside the bytes it gave: noted as its context, and the chain goes on', withContext],
    ['a birth at a holder of the bytes it gave (the positions followed there)', atHolder],
    ['a holder whose bytes given do not carry its heredity in its state (moved by the copy) and that needs them: its whole state followed, to a birth there', movedCopy],
    ['a holder whose bytes given do not carry its heredity in its state and that does not need them: made at the copy (AUD-249)', madeAtCopy],
    ['a recombined hop to the step\'s own cell at its point, then older (AUD-250: the state there is known, and nothing contradicts it)', selfHop(null, 'older')],
    ['an earlier lineage on a walk with exactly the bytes of its window the window rule needs (AUD-248)', walkEnd(64 - T)],
    ['a birth by renewal where every byte followed entered: no byte still the cell\'s own, and the cell itself not a holder (diag-7)', renewedAll],
    // audit 50's (AUD-253 = AU2-259): two bytes moved 39 times each at a stop (auditor 1's 78), 62 bytes moved twice (auditor 2's 124), 64
    // bytes moved 15 times at an older end after 1,000 interactions, and bytes moved on a walk to an earlier lineage
    ['AUD-253: a stop whose 2 bytes moved made 78 moves (auditor 1)', (L) => { B0(L).moved = 2; B0(L).moves = 78; }],
    ['AUD-253: a stop whose 62 bytes moved made 124 moves (auditor 2)', (L) => { B0(L).moved = 62; B0(L).moves = 124; }],
    ['AUD-253: an older end whose 64 bytes moved made 960 moves', (L) => { const ch = L[2].cells[0].chain; ch.moved = 64; ch.moves = 960; }],
    ['AUD-253: an earlier lineage on a walk with 3 bytes moved and 7 moves', (L) => { walkEnd(64 - T)(L); const ch = A(L)[1].chain; ch.moved = 3; ch.moves = 7; }],
  ].map(([what, mut]) => { const L = make(); mut(L); const p = runV(L); return p.length ? `${what}: ${p.join('; ')}` : null; }).filter(Boolean);
  check(fine.length === 0, `holders that can be (after the step's point with bytes that entered during the walk, one cell at two points, the step's own cell before a later interaction), each chosen by the heredity of its bytes, a holder with an earlier lineage in its context, a birth at a holder of the bytes it gave, a holder whose bytes given do not carry its heredity in its state (needed: its whole state followed; not needed: made at the copy), a renewal where every byte followed entered (no holder in the cell itself), a recombined hop to the step's own cell then older, a walk's earlier lineage with exactly the window rule's bytes, and the counts of audit 50 (78 moves of 2 bytes, 124 of 62, 960 of 64, 7 of 3 on a walk): accepted${fine.length ? ` (${fine.join(' | ')})` : ''}`);
  { const L = make(); atStart(0)(L); const q = runV(L, { list: listAtStart }); check(q.length === 0, `a reference lineage first detected at the window's start, each cell older there with no bytes moved and no moves: accepted (${q.join('; ') || 'no problems'})`); }
  check(validate({ list, listSha256: LIST_SHA256, records: new Map(), files: [], pilot, code, winMin: T }).problems.length > 0, 'no record: rejected');
  check(validate({ list, listSha256: LIST_SHA256, records: new Map([['b1', make()]]), files: ['b1.jsonl.gz', 'b2.jsonl.gz'], pilot, code, winMin: T }).problems.length > 0, 'a file more in the folder: rejected');
  // AU2-250 with pilotFacts itself: a pilot record's text, its SHA-256 in the list; the same text with one measure's `ops` changed (auditor
  // 2's counterexample, made on the text: pilotFacts now hashes what it reads)
  {
    const lines = [{ type: 'start', seed: 409001, world: [512, 256], radius: 2, start: 8000 }, ...range(0, 13).map((i) => ({ type: 'measure', epoch: 8100 + 100 * i, ops: 1000 + i })), { type: 'end', epoch: 9300, fingerprint: 'abcd1234' }];
    const text = lines.map((l) => JSON.stringify(l)).join('\n') + '\n';
    const changed = text.replace('"ops":1005', '"ops":1006');
    const list2 = { branches: [{ ...list.branches[0], recordSha256: sha256(Buffer.from(text)) }] };
    // the start line carries the SHA-256 of the pilot record cadenes.mjs read: here, the listed text's
    function withRecord(L, lst) { L[0].record = lst.branches[0].recordSha256; return L; }
    const ok = validate({ list: list2, listSha256: LIST_SHA256, records: new Map([['b1', withRecord(make(), list2)]]), files: ['b1.jsonl.gz'], pilot: pilotFacts(list2, () => text), code, winMin: T, her: herFake, carries: carriesFake }).problems;
    const bad = validate({ list: list2, listSha256: LIST_SHA256, records: new Map([['b1', withRecord(make(), list2)]]), files: ['b1.jsonl.gz'], pilot: pilotFacts(list2, () => changed), code, winMin: T, her: herFake, carries: carriesFake }).problems;
    check(changed !== text && ok.length === 0 && bad.length > 0, `AU2-250 (auditor 2's counterexample): pilotFacts hashes the pilot record it reads: the record as listed, accepted (${ok.join('; ') || 'no problems'}); with one measure's ops changed, rejected (${bad.join('; ')})`);
  }
}
function structuredCloneish(x) { return JSON.parse(JSON.stringify(x)); }

// 5. The reading of an interval
out('\n5. The reading of an interval (AU2-249)');
{
  const r = [[0.2, 0.8], [0.8, 1.2], [1.2, 2], null, [1, 1], [NaN, 2]].map(readInterval);
  check(r.join('; ') === 'below 1; contains 1; above 1; not computable; contains 1; not computable', `[0.2, 0.8], [0.8, 1.2], [1.2, 2], none, [1, 1], [NaN, 2]: ${r.join('; ')}`);
}

out(`\n(${raw.tests()} census tests in all, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
out(`\n${failures ? `${failures} checks FAILED` : 'every check passes'}${WITHOUT_WORLDS ? ' (3, the test worlds, not run)' : ''}`);
process.exit(failures ? 1 : 0);
