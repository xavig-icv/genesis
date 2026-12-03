// The instrument, decided by heredity (exploratory; the note, README.md): the chains, over the records of followed cells
// (../regla-corregida/mon2.mjs, as it is). It makes the three corrections audit 48 asked for before the instrument is used again:
//  - the decisions are made by heredity, not by counting bytes (AUD-245, auditor 1): at each step it examines, a set of bytes "carries"
//    a state's heredity if the state, with only those bytes kept and the others replaced by inert bytes drawn at random, passes the
//    census's test in half the trials or more (carries() below). The walk through a heritable cell goes on while the bytes still its own
//    carry the heredity of the state it follows; the step that ends it is inherited if the bytes from heritable holders carry it, a birth if
//    only the new bytes do, and assembled (a class of its own, auditor 1's proposal) if neither group carries it alone;
//  - the holder the chain moves to is chosen by heredity too, and the window of a lineage detected before is looked for in the bytes the
//    holder gave (AU2-244, AU2-245): the chain moves to the holder whose bytes alone carry the heredity (the one that gave most, if several
//    do); if none does, to the cell whose points together do; if none does, the heredity was carried by several holders together, and
//    the chain goes on along the one that gave most, the hop marked "recombined" (one path among several parents); the positions each
//    holder gave are saved, in the state the chain follows and in the holder's own;
//  - the validator (valida.mjs) fails closed on every impossible case of audits 47 and 48, and recomputes every decision.
// prova.mjs checks each rule with a known answer before anything is run on a branch of the pilot.
//
// Time points, as entry 30's and 31's: (e, 'M') a cell's state after the mutations of epoch e, before its interaction; (e, 'I') its state
// after the interaction, which is also its state before the mutations of epoch e + 1; (w0, 'I') the state at the window's start.
//
// What is followed is material, by its copies: a byte is the cell's own until a step writes it. At an interaction, a byte that comes from
// the partner enters; at a mutation, a byte the mutation writes is made there; and a byte that '+' and '-' leave with a value its source
// did not have is made there too (auditor 1's N-2 at audit 48: entry 31's rule kept it as the cell's own). Values are not compared: a byte
// copied from elsewhere is other material even when it equals the one it replaced (the test worlds plant variants whose core equals the
// replicator's; see the note on the case "e").
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { WINDOW, MIN_DISTINCT } from '../../../replication.js';
import { INERT, conditions, testInert, heritable, INERT_CONDITIONS_SEED, INERT_CONDITIONS } from '../../../inert.js';
import { ARITH } from '../esdeveniments/mon.mjs';
export { createHistory, appearanceClass, byOrigin, birthKey } from '../esdeveniments/cadena.mjs';

const P = PROGRAM_SIZE;
export const TRIALS = 32;     // the trials of a heredity test of a set of bytes
export const NEED = 16;       // carries: heritable in half the trials or more
// the cap of hops of a chain: a guard, never reached in a window of the list (each hop moves back one phase at least: two per epoch, and the
// list's longest window is 1,250 epochs). Entry 31's 64 cut chains that every copy of a replicator makes a hop of (prova-1: a test world)
export const MAX_HOPS = 4096;
export { WINDOW as WINDOW_BYTES, MIN_DISTINCT };

// The inert census's test of a state (the 3 conditions of the pilot's census), cached by the state's bytes: entry 30's createHeritability
// (../esdeveniments/cadena.mjs), the same test, with a clear() for the cache, used after each census and after each test world of the
// checks (prova-1 ran out of memory: previ/diag-2)
export function createHeritability(interpret) {
  const conds = conditions(INERT_CONDITIONS_SEED, INERT_CONDITIONS);
  const cache = new Map();
  let tests = 0;
  const her = (bytes) => {
    const k = Buffer.from(bytes.buffer, bytes.byteOffset, P).toString('latin1');
    let v = cache.get(k);
    if (v === undefined) { v = heritable(interpret ? testInert(bytes, conds, interpret) : testInert(bytes, conds)); cache.set(k, v); tests++; }
    return v;
  };
  her.tests = () => tests;
  her.clear = () => cache.clear();
  return her;
}

// The census's test with no cache, for the states made of kept bytes and inert ones (they never come back: a cache would only grow)
export function createRawTest(interpret) {
  const conds = conditions(INERT_CONDITIONS_SEED, INERT_CONDITIONS);
  let tests = 0;
  const raw = (bytes) => { tests++; return heritable(interpret ? testInert(bytes, conds, interpret) : testInert(bytes, conds)); };
  raw.tests = () => tests;
  return raw;
}

export const maskHex = (m) => { let s = ''; for (let q = 0; q < P; q += 4) s += ((m[q] << 3) | (m[q + 1] << 2) | (m[q + 2] << 1) | m[q + 3]).toString(16); return s; };
export const maskFromHex = (s) => { const a = new Uint8Array(P); for (let i = 0; i < 16; i++) { const v = parseInt(s[i], 16); for (let b = 0; b < 4; b++) a[4 * i + b] = (v >> (3 - b)) & 1; } return a; };
export const popcount = (m) => { let n = 0; for (let j = 0; j < P; j++) n += m[j]; return n; };
const hex = (a) => Buffer.from(a.buffer, a.byteOffset, P).toString('hex');

// The random bytes of a heredity test: a generator seeded by the state and the positions kept (FNV-1a), so every test gives the same answer
// wherever and whenever it is made, and the validator can make it again
function seedOf(S, keep) {
  let h = 0x811c9dc5;
  for (let j = 0; j < P; j++) h = Math.imul(h ^ S[j], 0x01000193);
  for (let j = 0; j < P; j++) h = Math.imul(h ^ (keep[j] + 2), 0x01000193);
  return h >>> 0;
}
function generator(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// carries(S, keep) -> { k, t, carries }: S (64 bytes) with the positions where keep[j] is 1 kept and the others replaced by inert bytes
// (fase2/inert.js: no instruction) drawn at random; up to TRIALS trials of the census's test, stopping as soon as the answer is known (NEED
// heritable, or more than TRIALS - NEED not); k heritable of t trials. `raw`: the census's test (createRawTest), or a stand-in in the tests.
export function createCarries(raw, trials = TRIALS, need = NEED) {
  const cache = new Map();
  let calls = 0;
  const carries = (S, keep) => {
    const key = hex(S) + maskHex(keep);
    const got = cache.get(key);
    if (got) return got;
    const rnd = generator(seedOf(S, keep));
    const x = new Uint8Array(P);
    let k = 0, t = 0;
    if (popcount(keep) === P) {
      // every byte kept: every trial is the state itself, and gives its answer (the loop below would give the same, one test at a time)
      const v = raw(S) ? { k: need, t: need, carries: true } : { k: 0, t: trials - need + 1, carries: false };
      cache.set(key, v); calls++;
      return v;
    }
    while (t < trials && k < need && t - k <= trials - need) {
      for (let j = 0; j < P; j++) x[j] = keep[j] ? S[j] : INERT[(rnd() * INERT.length) | 0];
      if (raw(x)) k++;
      t++;
    }
    const v = { k, t, carries: k >= need };
    cache.set(key, v);
    calls++;
    return v;
  };
  carries.calls = () => calls;
  carries.clear = () => cache.clear();
  return carries;
}

// The provenance of a byte at position p of a cell after the interaction of record r: { own, from (its position before), made } (made: '+'
// and '-' left it with a value its source did not have)
function provOf(r, p) {
  const tag = r.prov[p] & ~ARITH & 127, own = r.half === 0 ? tag < P : tag >= P;
  const src = own ? r.M[tag % P] : r.Pm[tag % P];
  return { own, from: tag % P, made: r.I[p] !== src };
}

// One byte, at position j of cell x at point (e, ph), traced back with no limit: { t: 'H', cell, e, ph, j, hops } (a heritable holder,
// and the byte's position in its state) or { t: 'N', why: 'mutation' | 'arith' | 'start', hops }. `used`: the transfers already made (the
// entry into the cell examined counts as one). hops: the transfers between cells on its way, used included.
export function trace(h, her, x, j, e, ph, w0, used = 0) {
  let hops = used;
  for (;;) {
    if (her(h.state(x, e, ph, w0))) return { t: 'H', cell: x, e, ph, j, hops };
    if (ph === 'I' && e === w0) return { t: 'N', why: 'start', hops };
    const r = h.rec(x, e);
    if (ph === 'I') {
      if (r.partner < 0) { ph = 'M'; continue; }
      const q = provOf(r, j);
      if (q.made) return { t: 'N', why: 'arith', hops };
      j = q.from; ph = 'M';
      if (!q.own) { hops++; x = r.partner; }
    } else {
      if (r.mut.includes(j)) return { t: 'N', why: 'mutation', hops };
      e -= 1; ph = 'I';
    }
  }
}

// The material of the traced bytes of the state followed (null: a position not followed, left out): the counts (H: from heritable holders;
// N: start, mutation, arith), the two
// groups as masks of the followed state's positions (and the N group's three parts, each a mask too), and the holders (a holder is a cell at a point; the same cell at two points is two
// holders), each with the positions it gave (mask: in the followed state; at: in the holder's own state), in order of the bytes each gave
// (ties: the later point, 'I' before 'M', then the lower cell), and the most transfers on any byte's way
export function material(res) {
  const by = new Map();
  const Hm = new Uint8Array(P), Nm = new Uint8Array(P), why = { start: new Uint8Array(P), mutation: new Uint8Array(P), arith: new Uint8Array(P) };
  let H = 0, start = 0, mutation = 0, arith = 0, maxHops = 0;
  res.forEach((x, j) => {
    if (x === null) return;
    maxHops = Math.max(maxHops, x.hops);
    if (x.t === 'H') {
      H++; Hm[j] = 1;
      const key = `${x.cell}:${x.e}:${x.ph}`;
      let b = by.get(key);
      if (!b) by.set(key, (b = { cell: x.cell, e: x.e, ph: x.ph, n: 0, mask: new Uint8Array(P), at: new Uint8Array(P) }));
      b.n++; b.mask[j] = 1; b.at[x.j] = 1;
    } else {
      Nm[j] = 1;
      why[x.why][j] = 1;
      if (x.why === 'start') start++; else if (x.why === 'mutation') mutation++; else arith++;
    }
  });
  const sources = [...by.values()].sort(sourceOrder);
  return { H, N: start + mutation + arith, start, mutation, arith, maxHops, Hm, Nm, why, sources };
}
export const sourceOrder = (a, b) => b.n - a.n || b.e - a.e || (b.ph === 'I') - (a.ph === 'I') || a.cell - b.cell;

// The holder the chain moves to, chosen by heredity: the first holder, in the holders' order, whose bytes alone carry the heredity of the
// state followed ('holder'); else the first cell, in order of the bytes it gave all its points together (ties: the order of its first
// point), whose points together carry it, at its point that gave most ('cell'); else the holder that gave most ('recombined'). It returns
// the choice and the tests made, in order (a holder by its index; a cell by its number).
export function choose(S0, sources, carries) {
  const tested = [];
  for (let i = 0; i < sources.length; i++) {
    const v = carries(S0, sources[i].mask);
    tested.push({ holder: i, k: v.k, t: v.t });
    if (v.carries) return { choice: 'holder', index: i, tested };
  }
  const cells = [];
  for (const s of sources) { let c = cells.find((z) => z.cell === s.cell); if (!c) cells.push((c = { cell: s.cell, n: 0, first: sources.indexOf(s), mask: new Uint8Array(P) })); c.n += s.n; for (let j = 0; j < P; j++) c.mask[j] |= s.mask[j]; }
  cells.sort((a, b) => b.n - a.n || a.first - b.first);
  for (const c of cells) {
    if (cells.length === sources.length) break;   // every cell has one point: the cells' tests are the holders'
    if (sources.filter((s) => s.cell === c.cell).length < 2) continue;
    const v = carries(S0, c.mask);
    tested.push({ cell: c.cell, k: v.k, t: v.t });
    if (v.carries) return { choice: 'cell', index: c.first, tested };
  }
  return { choice: 'recombined', index: 0, tested };
}

// The windows of a lineage detected before (an index of CarrierIndex, ../registre-copies/traca.mjs) that lie wholly in the positions `held`
// (a Uint8Array(64) of 0/1) of state s: their bits, and the first offset of each
export function heldBits(ix, s, held) {
  let bits = 0;
  const at = [];
  for (const bit of [1, 2]) {
    for (const i of ix.windowsOf(s, 0, bit)) {
      let all = true;
      for (let q = i; q < i + WINDOW; q++) if (!held[q]) { all = false; break; }
      if (all) { bits |= bit; at.push(i); break; }
    }
  }
  return { bits, at };
}

const same = (a, b) => { for (let j = 0; j < P; j++) if (a[j] !== b[j]) return false; return true; };
const ALL = new Uint8Array(P).fill(1);

// The chain of one head { cell, e, ph } (heritable there): { end, ..., hops }. `earlier`: the index of the lineages detected before, or null.
// Ends: 'birth' and 'assembled' (at a step, with its kind: 'acquisition' or 'renewal'), 'earlier lineage' (where: 'walk', the bytes followed
// on a walk; 'given', the bytes a holder gave), 'older', 'unresolved' (past MAX_HOPS hops). The hops: { cell, epoch, step, kind, entered,
// point, s0, followed, own, material, decision, choice, tested, to, toEpoch, toPhase, holderTest?, context? }: point is the walk's stop (the state
// before the step), s0 the state the walk followed, followed the positions of s0 whose heredity the chain follows (below), own the
// positions of s0 still the cell's own there (at a renewal, those of them followed no longer carry it); the material and the decision are
// of the positions followed; holderTest, at a holder chosen by the heredity of its bytes, the test of those bytes in its own state ({ k, t });
// context, a window of a lineage detected before in the holder's state but not in the bytes it gave ({ bits, state }: noted, and the chain
// goes on; AU2-244). The end of a birth or an assembly has the same fields as a hop's step.
export function chain(h, her, carries, head, w0, earlier) {
  let { cell, e, ph } = head;
  const hops = [];
  let first = true, recombined = 0;
  let passed = ALL;   // the positions of the state followed that were passed on toward the head (the head: all; a holder: those it gave)
  // the positions whose heredity the chain follows: the head's state, all; at a holder chosen by the heredity of its bytes alone, the bytes it
  // gave, if they carry it in its state too (holderTest, below), else all; at a cell with several points or a recombined hop, the holder's
  // whole state (prova-4: following the whole state of a holder that gave R22's bytes and held the replicator's elsewhere moved the chains of
  // R22's carriers to the replicator; diag-5)
  let followed = ALL;
  const held = new Uint8Array(P);
  const out = (x) => ({ ...x, recombined, hops });
  for (;;) {
    const S0 = h.state(cell, e, ph, w0);
    if (!first && earlier) {
      const g = heldBits(earlier, S0, passed);
      if (g.bits) return out({ end: 'earlier lineage', where: 'given', bits: g.bits, at: g.at, cell, epoch: e, phase: ph, state: hex(S0), held: maskHex(passed) });
      // the holder's context: noted on the hop that moved here, not an end (the heredity followed came in the bytes given, not with it)
      const c = earlier.bits(S0, 0);
      if (c) hops[hops.length - 1].context = { bits: c, state: hex(S0) };
    }
    if (ph === 'I' && e === w0) return out({ end: 'older', cell, epoch: e });
    // a walk: the 64 bytes of S0, back through the cell's history
    const pos = Int16Array.from({ length: P }, (_, j) => j);
    const entry = new Array(P).fill(null);   // per byte that left: { x, j, e } (it entered from partner x) or { made: 'mutation' | 'arith' }
    let x = { e, ph };
    // the bytes followed still the cell's own, tested; all 64 of a heritable state carry its heredity (no test), others are tested
    let ownKey = followed === ALL ? maskHex(ALL) : '', ownRes = { k: TRIALS, t: 0, carries: true };
    let lastS = null, lastHeld = '';
    for (;;) {
      if (x.ph === 'I' && x.e === w0) return out({ end: 'older', cell, epoch: x.e });
      const r = h.rec(cell, x.e);
      let step;
      if (x.ph === 'I') {
        if (r.partner >= 0) for (let j = 0; j < P; j++) {
          const p = pos[j];
          if (p < 0) continue;
          const q = provOf(r, p);
          if (q.made) { entry[j] = { made: 'arith' }; pos[j] = -1; }
          else if (q.own) pos[j] = q.from;
          else { entry[j] = { x: r.partner, j: q.from, e: x.e }; pos[j] = -1; }
        }
        step = { e: x.e, step: 'interaction' };
        x = { e: x.e, ph: 'M' };
      } else {
        for (let j = 0; j < P; j++) if (pos[j] >= 0 && r.mut.includes(pos[j])) { entry[j] = { made: 'mutation' }; pos[j] = -1; }
        step = { e: x.e, step: 'mutation' };
        x = { e: x.e - 1, ph: 'I' };
      }
      const S = h.state(cell, x.e, x.ph, w0);
      const hS = her(S);
      const own = new Uint8Array(P);
      for (let j = 0; j < P; j++) if (pos[j] >= 0) own[j] = 1;
      if (hS) {
        const ownF = followed === ALL ? own : own.map((v, j) => v & followed[j]);
        const key = maskHex(ownF);
        if (key !== ownKey) { ownKey = key; ownRes = carries(S0, ownF); }
        if (ownRes.carries) {
          if (earlier) {
            held.fill(0);
            for (let j = 0; j < P; j++) if (pos[j] >= 0 && passed[j]) held[pos[j]] = 1;
            const hk = maskHex(held);
            // looked for again only if the state or the positions changed since the last look (else the answer is the same: none)
            if (!lastS || hk !== lastHeld || !same(S, lastS)) {
              lastS = S; lastHeld = hk;
              const w = heldBits(earlier, S, held);
              if (w.bits) return out({ end: 'earlier lineage', where: 'walk', bits: w.bits, at: w.at, cell, epoch: x.e, phase: x.ph, state: hex(S), held: hk });
            }
          }
          continue;
        }
      }
      // the stop: an acquisition (the state before the step is not heritable) or a renewal (the bytes still the cell's own no longer carry
      // the heredity of the state followed)
      const res = [];
      for (let j = 0; j < P; j++) {
        if (!followed[j]) res.push(null);
        else if (pos[j] >= 0) res.push(trace(h, her, cell, pos[j], x.e, x.ph, w0, 0));
        else if (entry[j].made) res.push({ t: 'N', why: entry[j].made, hops: 0 });
        else res.push(trace(h, her, entry[j].x, entry[j].j, entry[j].e, 'M', w0, 1));
      }
      const m = material(res);
      const dH = carries(S0, m.Hm), dN = carries(S0, m.Nm);
      const kind = hS ? 'renewal' : 'acquisition';
      const where = {
        cell, epoch: step.e, step: step.step, kind, entered: P - popcount(own), point: { e: x.e, ph: x.ph }, s0: hex(S0),
        followed: maskHex(followed), own: hS ? { mask: maskHex(own), k: ownRes.k, t: ownRes.t } : { mask: maskHex(own) },
        material: { H: m.H, N: m.N, start: m.start, mutation: m.mutation, arith: m.arith, why: { start: maskHex(m.why.start), mutation: maskHex(m.why.mutation), arith: maskHex(m.why.arith) }, maxHops: m.maxHops, sources: m.sources.map((s) => ({ cell: s.cell, e: s.e, ph: s.ph, n: s.n, mask: maskHex(s.mask), at: maskHex(s.at) })) },
        decision: { H: { mask: maskHex(m.Hm), k: dH.k, t: dH.t }, N: { mask: maskHex(m.Nm), k: dN.k, t: dN.t } },
      };
      if (!dH.carries) return out({ end: dN.carries ? 'birth' : 'assembled', ...where });
      const c = choose(S0, m.sources, carries);
      const to = m.sources[c.index];
      if (c.choice === 'recombined') recombined++;
      const hop = { ...where, choice: c.choice, tested: c.tested, to: to.cell, toEpoch: to.e, toPhase: to.ph };
      // at a holder chosen by the heredity of the bytes it gave, those bytes tested again in its own state, where its walk starts
      // (holderTest): they carry the heredity where they were received, but there they may not (their positions in the holder are not the
      // receiver's: a copy can move or mirror them; or a test near the threshold: prova-8, diag-6). Where they carry it, the chain follows
      // them; where they do not, the holder's whole state, as at a cell or a recombined hop
      let next = ALL;
      if (c.choice === 'holder') {
        const g = carries(h.state(to.cell, to.e, to.ph, w0), to.at);
        hop.holderTest = { k: g.k, t: g.t };
        if (g.carries) next = to.at;
      }
      hops.push(hop);
      if (hops.length > MAX_HOPS) return out({ end: 'unresolved', why: 'hops', cell });
      ({ cell, e, ph } = to);
      passed = to.at;
      followed = next;
      first = false;
      break;
    }
  }
}
