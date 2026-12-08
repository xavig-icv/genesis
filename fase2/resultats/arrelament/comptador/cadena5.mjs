// The counter (exploratory; the note, README.md): the closing note's chains (../tancament/cadena4.mjs) with the count of the bytes moved
// corrected (AUD-253 = AU2-259, audit 50). Everything else is cadena4.mjs's, imported as it is (the windows with the rule `winMin`, the
// heredity tests, the trace of a byte, the material of a step, the choice of the holder, the test of need, 'made at the copy', endClass).
// What changes:
//  - cadena4.mjs counted a byte followed each time it moved within the cell during a walk (one per byte and interaction), and called that
//    "the number of the bytes followed that moved", which the validator bounded by the bytes followed: a valid walk where two bytes move 39
//    times (78) or 62 bytes move twice (124) was rejected. Now a walk saves two counts at its stop or end: `moved`, the distinct bytes
//    followed that moved within the cell at least once during the walk (at most the bytes followed), and `moves`, the moves themselves (one
//    per byte followed and interaction where it moved: at least `moved`, at most `moved` times the interactions the walk went through).
//    Both are 0 at an end in the bytes a holder gave (no walk) and at an older end at the window's start;
//  - withStates(): the states a record saves for each step (before and after, and the partner's before), on every hop and on the ends that
//    are a step (a birth, an assembled end, and 'made at the copy', which entry 32's cadenes.mjs could not have and the closing note's
//    validator asks for), for the records and for the checks' producer-to-validator tests.
import { WINDOW, MIN_DISTINCT } from '../../../replication.js';
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { ARITH } from '../esdeveniments/mon.mjs';
import { createHeritability, createRawTest, createCarries, trace, material, choose, sourceOrder, maskHex, maskFromHex, popcount, TRIALS, NEED, MAX_HOPS, heldCover, heldBits, endClass } from '../tancament/cadena4.mjs';
export { createHeritability, createRawTest, createCarries, trace, material, choose, sourceOrder, maskHex, maskFromHex, popcount, TRIALS, NEED, MAX_HOPS, heldCover, heldBits, endClass };
export { createHistory, appearanceClass, byOrigin, birthKey } from '../esdeveniments/cadena.mjs';
export { WINDOW as WINDOW_BYTES, MIN_DISTINCT };

const P = PROGRAM_SIZE;
const hex = (a) => Buffer.from(a.buffer, a.byteOffset, P).toString('hex');
const ALL = new Uint8Array(P).fill(1);
const same = (a, b) => { for (let j = 0; j < P; j++) if (a[j] !== b[j]) return false; return true; };

// The provenance of a byte at position p of a cell after the interaction of record r (as cadena3.mjs's and cadena4.mjs's, which do not
// export it)
function provOf(r, p) {
  const tag = r.prov[p] & ~ARITH & 127, own = r.half === 0 ? tag < P : tag >= P;
  const src = own ? r.M[tag % P] : r.Pm[tag % P];
  return { own, from: tag % P, made: r.I[p] !== src };
}

// The chain of one head { cell, e, ph } (heritable there): cadena4.mjs's chain(), with the two counts above. opts: { winMin (16), log }.
// Ends and fields: cadena4.mjs's, with `moves` wherever cadena4.mjs saved `moved` (every stop, and the ends 'older' and 'earlier lineage').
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
      if (g.bits) return out({ end: 'earlier lineage', where: 'given', bits: g.bits, at: g.at, cover: g.cover, cell, epoch: e, phase: ph, state: hex(S0), held: maskHex(passed), moved: 0, moves: 0 });
      const c = earlier.bits(S0, 0);
      if (c) hops[hops.length - 1].context = { bits: c, state: hex(S0) };
    }
    if (ph === 'I' && e === w0) return out({ end: 'older', cell, epoch: e, moved: 0, moves: 0 });
    const pos = Int16Array.from({ length: P }, (_, j) => j);
    const entry = new Array(P).fill(null);
    const mv = new Uint8Array(P);   // the bytes followed that moved within the cell during this walk (by their position at its start)
    let x = { e, ph }, moves = 0;
    const counts = () => ({ moved: popcount(mv), moves });
    let ownKey = followed === ALL ? maskHex(ALL) : '', ownRes = { k: TRIALS, t: 0, carries: true };
    let lastS = null, lastHeld = '';
    for (;;) {
      if (x.ph === 'I' && x.e === w0) return out({ end: 'older', cell, epoch: x.e, ...counts() });
      const r = h.rec(cell, x.e);
      let step;
      if (x.ph === 'I') {
        if (r.partner >= 0) for (let j = 0; j < P; j++) {
          const p = pos[j];
          if (p < 0) continue;
          const q = provOf(r, p);
          if (q.made) { entry[j] = { made: 'arith' }; pos[j] = -1; }
          else if (q.own) { if (q.from !== p && followed[j]) { moves++; mv[j] = 1; } pos[j] = q.from; }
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
              if (w.bits) return out({ end: 'earlier lineage', where: 'walk', bits: w.bits, at: w.at, cover: w.cover, cell, epoch: x.e, phase: x.ph, state: hex(S), held: hk, ...counts() });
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
        followed: maskHex(followed), own: hS ? { mask: maskHex(own), k: ownRes.k, t: ownRes.t } : { mask: maskHex(own) }, ...counts(),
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

// The states of each step of a chain, for the record and the validator: before and after the step, and at an interaction the partner and
// its state before (null with none); at a mutation, how many bytes it mutated. On every hop, and on the ends that are a step: a birth, an
// assembled end and 'made at the copy'. h: the history the chain was made from.
export function statesOf(h, cell, e, step) {
  const r = h.rec(cell, e);
  const hx = (a) => Buffer.from(a).toString('hex');
  return step === 'interaction' ? { before: hx(r.M), after: hx(r.I), partner: r.partner, partnerBefore: r.Pm ? hx(r.Pm) : null } : { before: hx(r.A), after: hx(r.M), mutated: r.mut.length };
}
export function withStates(h, ch) {
  const res = { ...ch, hops: ch.hops.map((x) => ({ ...x, states: statesOf(h, x.cell, x.epoch, x.step) })) };
  if (ch.end === 'birth' || ch.end === 'assembled' || ch.end === 'made at the copy') res.states = statesOf(h, ch.cell, ch.epoch, ch.step);
  return res;
}
