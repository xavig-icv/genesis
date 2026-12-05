// The instrument, closed (exploratory; the note, README.md): the chains of ../herencia/cadena3.mjs with the corrections audit 49 asked for
// before the instrument is used again. What does not change is imported from cadena3.mjs, as it is (the heredity test of a set of bytes,
// the trace of a byte, the material of a step, the choice of the holder). What changes:
//  - the windows (AUD-248, auditor 1): a window of a lineage detected before counts if at least `winMin` of its 16 bytes are among the bytes
//    the holder gave (or, on a walk, among the bytes followed), not only all 16: the chain follows the same bytes hop after hop, and once one
//    byte of a window falls out of them no later holder could give it whole. `winMin` is chosen on the test worlds by the rule the note
//    fixed before (elige.mjs); 16 is cadena3's. Every look at a window can be logged with the most bytes of a window found among the bytes
//    looked at (`log`), so the choice is made from one run;
//  - the holder's need of the bytes it gave (AUD-249, auditor 1): where the bytes a holder gave do not carry its heredity in its own state,
//    the chain followed its whole state without asking whether the holder needs them. Now it asks: the holder's state without those bytes
//    (the bytes it gave replaced by inert random bytes) is tested; if it still carries its heredity, the holder does not need them, the
//    receiver's heredity was made at the copy, and the chain ends there: 'made at the copy', a class of its own (neither a birth nor a
//    descendant). If it does not, the bytes are part of the holder's replicator, and its whole state is followed, as before;
//  - the bytes moved within a cell (auditor 1's N-2, case K): the walk follows material, not arrangement, so a heritable cell that makes a
//    new replicator by moving its own bytes stays the same material: inherited, by definition (a rule that stopped there would stop 7037's
//    deletion too, which by heredity descends from the dominant group: auditor 1, audit 49). The number of the bytes followed that moved
//    within the cell during a walk is saved at its stop or end (`moved`), so the record says where that definition is used;
//  - an end's class says whether the chain reached it through a recombined hop (auditor 1's N-3; endClass below): the chain then follows
//    one parent among several.
import { WINDOW, MIN_DISTINCT } from '../../../replication.js';
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { ARITH } from '../esdeveniments/mon.mjs';
import { createHeritability, createRawTest, createCarries, trace, material, choose, sourceOrder, maskHex, maskFromHex, popcount, TRIALS, NEED, MAX_HOPS } from '../herencia/cadena3.mjs';
export { createHeritability, createRawTest, createCarries, trace, material, choose, sourceOrder, maskHex, maskFromHex, popcount, TRIALS, NEED, MAX_HOPS };
export { createHistory, appearanceClass, byOrigin, birthKey } from '../esdeveniments/cadena.mjs';
export { WINDOW as WINDOW_BYTES, MIN_DISTINCT };

const P = PROGRAM_SIZE;
const hex = (a) => Buffer.from(a.buffer, a.byteOffset, P).toString('hex');
const ALL = new Uint8Array(P).fill(1);
const same = (a, b) => { for (let j = 0; j < P; j++) if (a[j] !== b[j]) return false; return true; };

// The provenance of a byte at position p of a cell after the interaction of record r (as cadena3.mjs's, which does not export it)
function provOf(r, p) {
  const tag = r.prov[p] & ~ARITH & 127, own = r.half === 0 ? tag < P : tag >= P;
  const src = own ? r.M[tag % P] : r.Pm[tag % P];
  return { own, from: tag % P, made: r.I[p] !== src };
}

// The windows of a lineage detected before (an index of CarrierIndex, ../registre-copies/traca.mjs) in state s with at least `min` of their
// 16 bytes in the positions `held` (a Uint8Array(64) of 0/1): their bits, the first offset of each, and `cover`, the most bytes of any of
// its windows in `held` (0 if s holds none). With min = 16, cadena3.mjs's heldBits.
export function heldCover(ix, s, held, min = WINDOW) {
  let bits = 0, cover = 0;
  const at = [];
  for (const bit of [1, 2]) {
    let found = false;
    for (const i of ix.windowsOf(s, 0, bit)) {
      let k = 0;
      for (let q = i; q < i + WINDOW; q++) k += held[q];
      if (k > cover) cover = k;
      if (!found && k >= min) { bits |= bit; at.push(i); found = true; }
    }
  }
  return { bits, at, cover };
}
export const heldBits = (ix, s, held, min = WINDOW) => { const g = heldCover(ix, s, held, min); return { bits: g.bits, at: g.at }; };

// The class of a chain's end, with whether the chain reached it through a recombined hop (one parent among several: N-3)
export const endClass = (ch) => (ch.recombined ? `${ch.end}, through ${ch.recombined} recombined hop${ch.recombined > 1 ? 's' : ''}` : ch.end);

// The chain of one head { cell, e, ph } (heritable there): cadena3.mjs's chain() with the corrections above. opts: { winMin (16), log }. Ends:
// those of cadena3.mjs ('birth', 'assembled', 'earlier lineage', 'older', 'unresolved') and 'made at the copy' (at a hop to a holder chosen
// by the heredity of the bytes it gave, which neither carry its heredity in its state nor are needed by it: the step's fields, the move,
// the holder's test and the test of need). A hop where the bytes given do not carry the holder's heredity there saves the test of need
// too ({ k, t }: the holder's state without them, failing: they are needed). Stops and the ends 'older' and 'earlier lineage' save `moved`.
// log(x), if given, is called at every look at a window: { where: 'given' | 'walk', hop, cover }.
export function chain(h, her, carries, head, w0, earlier, opts = {}) {
  const winMin = opts.winMin ?? WINDOW, log = opts.log ?? null;
  let { cell, e, ph } = head;
  const hops = [];
  let first = true, recombined = 0;
  let passed = ALL;
  let followed = ALL;
  const held = new Uint8Array(P);
  const out = (x) => ({ ...x, recombined, hops });
  for (;;) {
    const S0 = h.state(cell, e, ph, w0);
    if (!first && earlier) {
      const g = heldCover(earlier, S0, passed, winMin);
      if (log) log({ where: 'given', hop: hops.length, cover: g.cover });
      if (g.bits) return out({ end: 'earlier lineage', where: 'given', bits: g.bits, at: g.at, cover: g.cover, cell, epoch: e, phase: ph, state: hex(S0), held: maskHex(passed), moved: 0 });
      const c = earlier.bits(S0, 0);
      if (c) hops[hops.length - 1].context = { bits: c, state: hex(S0) };
    }
    if (ph === 'I' && e === w0) return out({ end: 'older', cell, epoch: e, moved: 0 });
    const pos = Int16Array.from({ length: P }, (_, j) => j);
    const entry = new Array(P).fill(null);
    let x = { e, ph }, moved = 0;
    let ownKey = followed === ALL ? maskHex(ALL) : '', ownRes = { k: TRIALS, t: 0, carries: true };
    let lastS = null, lastHeld = '';
    for (;;) {
      if (x.ph === 'I' && x.e === w0) return out({ end: 'older', cell, epoch: x.e, moved });
      const r = h.rec(cell, x.e);
      let step;
      if (x.ph === 'I') {
        if (r.partner >= 0) for (let j = 0; j < P; j++) {
          const p = pos[j];
          if (p < 0) continue;
          const q = provOf(r, p);
          if (q.made) { entry[j] = { made: 'arith' }; pos[j] = -1; }
          else if (q.own) { if (q.from !== p && followed[j]) moved++; pos[j] = q.from; }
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
            if (!lastS || hk !== lastHeld || !same(S, lastS)) {
              lastS = S; lastHeld = hk;
              const w = heldCover(earlier, S, held, winMin);
              if (log) log({ where: 'walk', hop: hops.length, cover: w.cover });
              if (w.bits) return out({ end: 'earlier lineage', where: 'walk', bits: w.bits, at: w.at, cover: w.cover, cell, epoch: x.e, phase: x.ph, state: hex(S), held: hk, moved });
            }
          }
          continue;
        }
      }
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
        followed: maskHex(followed), own: hS ? { mask: maskHex(own), k: ownRes.k, t: ownRes.t } : { mask: maskHex(own) }, moved,
        material: { H: m.H, N: m.N, start: m.start, mutation: m.mutation, arith: m.arith, why: { start: maskHex(m.why.start), mutation: maskHex(m.why.mutation), arith: maskHex(m.why.arith) }, maxHops: m.maxHops, sources: m.sources.map((s) => ({ cell: s.cell, e: s.e, ph: s.ph, n: s.n, mask: maskHex(s.mask), at: maskHex(s.at) })) },
        decision: { H: { mask: maskHex(m.Hm), k: dH.k, t: dH.t }, N: { mask: maskHex(m.Nm), k: dN.k, t: dN.t } },
      };
      if (!dH.carries) return out({ end: dN.carries ? 'birth' : 'assembled', ...where });
      const c = choose(S0, m.sources, carries);
      const to = m.sources[c.index];
      if (c.choice === 'recombined') recombined++;
      const hop = { ...where, choice: c.choice, tested: c.tested, to: to.cell, toEpoch: to.e, toPhase: to.ph };
      let next = ALL;
      if (c.choice === 'holder') {
        const HS = h.state(to.cell, to.e, to.ph, w0);
        const g = carries(HS, to.at);
        hop.holderTest = { k: g.k, t: g.t };
        if (g.carries) next = to.at;
        else {
          // the test of need (AUD-249): the holder's state without the bytes it gave
          const without = to.at.map((v) => 1 - v);
          const n = carries(HS, without);
          hop.necessity = { k: n.k, t: n.t };
          if (n.carries) return out({ end: 'made at the copy', ...hop, holderState: hex(HS) });
        }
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
