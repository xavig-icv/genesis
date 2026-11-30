// The chain's rule, corrected (exploratory; the note, README.md): the chains, over the records of followed cells (mon2.mjs). It corrects the
// three gaps audit 47 found in entry 30's rule (../esdeveniments/cadena.mjs):
//  - the transfers are counted as the note wrote them: every transfer between cells, the one that brings a byte into the cell included
//    (AU2-237); and a byte is traced back with no limit, to the window's start (AU2-238: no byte is left "not resolved");
//  - the chain follows the bytes of a cell while it stays heritable, not only its steps: what enters it (by copies, by mutations) is
//    counted, and when more than half of the bytes it follows entered since, the step is examined like an acquisition (AUD-242, AU2-239:
//    a new program made inside a heritable cell, and a replacement by identical bytes, are seen);
//  - a window of a lineage detected before is looked for at every point of the walk, in the bytes it follows (auditor 1's detail), and
//    every holder that gave bytes is kept, not only the one that gave most (AU2-240).
// prova.mjs checks each rule with a known answer before anything is run on a branch of the pilot.
//
// Time points, as cadena.mjs: (e, 'M') a cell's state after the mutations of epoch e, before its interaction; (e, 'I') its state after the
// interaction, which is also its state before the mutations of epoch e + 1; (w0, 'I') the state at the window's start.
//
// A chain starts at a heritable state (an appearance's cell at its census) and follows its 64 bytes back through the cell's own history:
// at an interaction, the bytes that came from the partner leave the cell (they entered there); at a mutation, the bytes mutated leave it
// (made there). It walks back while the cell's state stays heritable and at least half the bytes it follows are still the cell's own.
// When it stops (the state before a step is not heritable: an acquisition; or more than half the bytes entered since: a renewal), every
// byte is traced back (trace below): those still the cell's own, through the cell's history; those that entered from a partner, from the
// partner, the entry counting as one transfer; those made by a mutation are new. A byte reaches a holder that was heritable while it held
// it (H), or its creation by a mutation, or the window's start in a cell that was not heritable (N). If H >= THETA (half the program), the
// heredity was inherited: the chain moves to the cell that gave the most bytes, counting all its points, at the point where it gave most of
// them, and follows that state's 64 bytes (a holder is a cell at a point: two points of one cell are two holders, counted together only to
// choose the cell); else it ends in a birth, at that step: heredity assembled from material that had not been in any
// heritable cell since the window's start. It ends as 'earlier lineage' at the first point of a walk (the head excepted) where the bytes it
// follows hold a 16-byte window of a lineage detected before (at a holder, its whole state); 'older' when it reaches the window's start
// still heritable with half its bytes or more; 'unresolved' past MAX_HOPS hops.
// The sensitivity, along the same chain: the same decisions counting only bytes that reach a heritable holder within K_SENS transfers (the
// note's written count; the rest as not from a heritable holder, as entry 30 did): its end is the first decision where that count says birth
// and the main rule says inherited, else the main rule's end.
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { WINDOW, MIN_DISTINCT } from '../../../replication.js';
import { ARITH } from '../esdeveniments/mon.mjs';
export { createHeritability, createHistory, appearanceClass, byOrigin, birthKey } from '../esdeveniments/cadena.mjs';

const P = PROGRAM_SIZE;
export const THETA = 32;      // half the program
export const K_SENS = 2;      // the sensitivity: within 2 transfers between cells, the one into the cell included
export const MAX_HOPS = 64;   // the cap of hops of a chain
export { WINDOW as WINDOW_BYTES, MIN_DISTINCT };

// One byte, at position j of cell x at point (e, ph), traced back with no limit: { t: 'H', cell, e, ph, hops } (a heritable holder) or
// { t: 'N', why: 'mutation' | 'start', hops }. `used`: the transfers already made (the entry into the cell examined counts as one). hops:
// the transfers between cells on its way, used included.
export function trace(h, her, x, j, e, ph, w0, used = 0) {
  let hops = used;
  for (;;) {
    if (her(h.state(x, e, ph, w0))) return { t: 'H', cell: x, e, ph, hops };
    if (ph === 'I' && e === w0) return { t: 'N', why: 'start', hops };
    const r = h.rec(x, e);
    if (ph === 'I') {
      if (r.partner < 0) { ph = 'M'; continue; }
      const tag = r.prov[j] & ~ARITH & 127, own = r.half === 0 ? tag < P : tag >= P;
      j = tag % P; ph = 'M';
      if (!own) { hops++; x = r.partner; }
    } else {
      if (r.mut.includes(j)) return { t: 'N', why: 'mutation', hops };
      e -= 1; ph = 'I';
    }
  }
}

// The material of 64 traced bytes: the counts with no limit (H, N: start and mutation) and within k transfers (Hk, Uk: past k as not from a
// heritable holder, as entry 30), the holders (a holder is a cell at a point: the state where a byte's trace found heredity; the same cell
// at two points is two holders, as when a byte entered during the walk from a cell that, much earlier, also gave the bytes of the
// acquisition: prova-1 found the two merged at the later point, after the step), in order of the bytes each gave (ties: the later point,
// then the lower cell), the one the chain moves to (below) with its cell's count, and the most transfers on any byte's way. A holder is always before the walk's start; one after the step's point holds
// only bytes that entered during the walk, at most P - THETA of them in all.
export function material(res, k = K_SENS) {
  const by = new Map();
  let H = 0, start = 0, mutation = 0, Hk = 0, Uk = 0, maxHops = 0;
  for (const x of res) {
    maxHops = Math.max(maxHops, x.hops);
    if (x.hops > k) Uk++;
    if (x.t === 'H') {
      H++;
      if (x.hops <= k) Hk++;
      const key = `${x.cell}:${x.e}:${x.ph}`, b = by.get(key);
      if (!b) by.set(key, { cell: x.cell, e: x.e, ph: x.ph, n: 1 });
      else b.n++;
    } else if (x.why === 'start') start++;
    else mutation++;
  }
  const sources = [...by.values()].sort((a, b) => b.n - a.n || b.e - a.e || (b.ph === 'I') - (a.ph === 'I') || a.cell - b.cell);
  // the one the chain moves to: the cell that gave most, counting all its points (a partner that wrote its bytes over several steps gave
  // them at several points: prova-2 found the cell's own remainder winning over each piece), at the first of its points in that order (the
  // one that gave most of them; ties, the later point); between cells that gave as many, the one whose point comes first in that order
  const total = new Map();
  for (const s of sources) total.set(s.cell, (total.get(s.cell) ?? 0) + s.n);
  let given = 0;
  for (const v of total.values()) given = Math.max(given, v);
  const best = sources.find((s) => total.get(s.cell) === given) ?? null;
  return { H, N: start + mutation, start, mutation, Hk, Uk, sources, best, given, maxHops };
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

const hexOf = (a) => Buffer.from(a).toString('hex');
const same = (a, b) => { for (let j = 0; j < P; j++) if (a[j] !== b[j]) return false; return true; };

// The chain of one head { cell, e, ph } (heritable there): { end, ..., hops, sensitivity }. `earlier`: the index of the lineages detected
// before, or null. The hops: { cell, epoch, step, kind ('acquisition' | 'renewal'), entered, material, to, toEpoch, toPhase, point } where
// point is the walk's stop (the state before the step) and the step goes from there to the next point.
export function chain(h, her, head, w0, earlier, k = K_SENS) {
  let { cell, e, ph } = head;
  const hops = [];
  let sens = null;            // the sensitivity's birth along this chain, if any
  let first = true;
  const held = new Uint8Array(P);
  for (;;) {
    if (!first && earlier) {
      const s0 = h.state(cell, e, ph, w0);
      const bits = earlier.bits(s0, 0);
      if (bits) return { end: 'earlier lineage', where: 'holder', bits, cell, epoch: e, phase: ph, state: hexOf(s0), held: 'f'.repeat(16), hops, sensitivity: sens };
    }
    if (ph === 'I' && e === w0) return { end: 'older', cell, epoch: e, hops, sensitivity: sens };
    // a walk: the 64 bytes of the state at (cell, e, ph), back through the cell's history
    const pos = Int16Array.from({ length: P }, (_, j) => j);
    const entry = new Array(P).fill(null);   // per byte that left: { x, j, e, ph } (a partner) or { mutation: true }
    let remaining = P, x = { e, ph }, step = null;
    let prevS = h.state(cell, e, ph, w0), prevHer = true;   // the walk's start: heritable
    // the last state and bytes followed looked at for a window (a holder's whole state was; the head was not)
    let lastS = first ? null : prevS, lastHeld = first ? null : new Uint8Array(P).fill(1);
    for (;;) {
      if (x.ph === 'I' && x.e === w0) return { end: 'older', cell, epoch: x.e, hops, sensitivity: sens };
      const r = h.rec(cell, x.e);
      if (x.ph === 'I') {
        if (r.partner >= 0) for (let j = 0; j < P; j++) {
          if (pos[j] < 0) continue;
          const tag = r.prov[pos[j]] & ~ARITH & 127, own = r.half === 0 ? tag < P : tag >= P;
          if (own) pos[j] = tag % P;
          else { entry[j] = { x: r.partner, j: tag % P, e: x.e, ph: 'M' }; pos[j] = -1; remaining--; }
        }
        step = { e: x.e, step: 'interaction' };
        x = { e: x.e, ph: 'M' };
      } else {
        for (let j = 0; j < P; j++) if (pos[j] >= 0 && r.mut.includes(pos[j])) { entry[j] = { mutation: true }; pos[j] = -1; remaining--; }
        step = { e: x.e, step: 'mutation' };
        x = { e: x.e - 1, ph: 'I' };
      }
      const S = h.state(cell, x.e, x.ph, w0);
      const hS = same(S, prevS) ? prevHer : her(S);   // the same bytes, the same answer
      prevS = S; prevHer = hS;
      if (hS && remaining >= THETA) {
        if (earlier) {
          held.fill(0);
          for (let j = 0; j < P; j++) if (pos[j] >= 0) held[pos[j]] = 1;
          // looked for again only if the state or the positions followed changed since the last look (else the answer is the same: none)
          if (!lastS || !same(S, lastS) || !same(held, lastHeld)) {
            lastS = S; lastHeld = held.slice();
            const w = heldBits(earlier, S, held);
            if (w.bits) return { end: 'earlier lineage', where: 'walk', bits: w.bits, at: w.at, cell, epoch: x.e, phase: x.ph, state: hexOf(S), held: maskHex(held), hops, sensitivity: sens };
          }
        }
        continue;
      }
      // the stop: an acquisition (the state before the step is not heritable) or a renewal (more than half the bytes entered since)
      const res = [];
      for (let j = 0; j < P; j++) {
        if (pos[j] >= 0) res.push(trace(h, her, cell, pos[j], x.e, x.ph, w0, 0));
        else if (entry[j].mutation) res.push({ t: 'N', why: 'mutation', hops: 0 });
        else res.push(trace(h, her, entry[j].x, entry[j].j, entry[j].e, entry[j].ph, w0, 1));
      }
      const m = material(res, k);
      const kind = hS ? 'renewal' : 'acquisition';
      const where = { cell, epoch: step.e, step: step.step, kind, entered: P - remaining, point: { e: x.e, ph: x.ph } };
      const summary = { H: m.H, N: m.N, start: m.start, mutation: m.mutation, Hk: m.Hk, Uk: m.Uk, maxHops: m.maxHops, sources: m.sources.map((s) => ({ cell: s.cell, e: s.e, ph: s.ph, n: s.n })) };
      if (m.H < THETA) return { end: 'birth', ...where, material: summary, hops, sensitivity: sens };
      if (!sens && m.Hk < THETA) sens = { end: 'birth', ...where, Hk: m.Hk, Uk: m.Uk, hopIndex: hops.length };
      hops.push({ ...where, material: { ...summary, given: m.given }, to: m.best.cell, toEpoch: m.best.e, toPhase: m.best.ph });
      if (hops.length > MAX_HOPS) return { end: 'unresolved', why: 'hops', cell, hops, sensitivity: sens };
      ({ cell, e, ph } = { cell: m.best.cell, e: m.best.e, ph: m.best.ph });
      first = false;
      break;
    }
  }
}

const maskHex = (held) => { let s = ''; for (let q = 0; q < P; q += 4) s += ((held[q] << 3) | (held[q + 1] << 2) | (held[q + 2] << 1) | held[q + 3]).toString(16); return s; };
export const heldFromHex = (s) => { const a = new Uint8Array(P); for (let i = 0; i < 16; i++) { const v = parseInt(s[i], 16); for (let b = 0; b < 4; b++) a[4 * i + b] = (v >> (3 - b)) & 1; } return a; };

// The sensitivity's end of a chain: its birth if any, else the main rule's end
export const sensitivityEnd = (ch) => (ch.sensitivity ? { ...ch.sensitivity, hops: [] } : ch);
