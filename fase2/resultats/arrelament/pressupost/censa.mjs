// The budget (exploratory; the note, README.md): the census of every acquisition of a window. The world's epochs exactly as sim.mjs does
// them (the untraced path of ../regla-corregida/mon2.mjs, step by step: the shuffle, the pairs, the mutations, the interactions; the
// simulator is not touched), with each cell's heredity followed at both phases of every epoch:
//  - (e, 'M'), after the mutations of epoch e, and (e, 'I'), after its interactions (the phases of the chains, ../comptador/cadena5.mjs);
//  - a cell is heritable or not by the inert census's test of its 64 bytes (createHeritability of ../herencia/cadena3.mjs: the 3 conditions
//    of the pilot's census, a function of the bytes alone, cached by them);
//  - at the window's start (w0, 'I') every cell is tested; after that, a cell is tested again only when its bytes change at a phase. A
//    cell whose bytes do not change keeps its answer: the test depends on the bytes alone, so no transition is missed.
// The events, one per cell and phase where its heredity changes or its bytes change while heritable:
//  - 'acquisition': not heritable before the phase, heritable after it (a transient one, lost at the next phase, too);
//  - 'loss': heritable before, not after;
//  - 'change': heritable before and after, with its bytes changed (the chains decide later whether that is a renewal: here only how many
//    bytes changed).
// At an interaction both cells of a pair can have an event; each says its partner.

import { TAPE_SIZE, PROGRAM_SIZE, evaluate } from '../../../../fase1/bff.js';
import { shuffle, gather, scatter } from '../../../../fase1/soup.js';
import { pairNeighbors } from '../../../world.js';
import { mutateListed } from '../registre-copies/traca.mjs';
import { rngV2 } from '../regla-corregida/mon2.mjs';

const P = PROGRAM_SIZE;

// A world as mon2.mjs's createWorld, with no records: step(census) runs one epoch, and, when `census` is given, calls
// census.mutated(cells, epoch) after the mutations (the cells whose bytes a mutation touched, before the interactions) and
// census.interacted(pairIdx, nPairs, pairs, epoch) after the interactions (the pairs, and the tape of each pair after it ran).
export function createCensusWorld({ soup, width, height, radius, mutation, seed }) {
  const n = width * height;
  const rng = rngV2(seed);
  const order = new Uint32Array(n).map((_, i) => i);
  const taken = new Uint8Array(n), pairIdx = new Uint32Array(n), pairs = new Uint8Array((n / 2) * TAPE_SIZE);
  const mutList = [];
  let epoch = 0;
  return {
    n, soup,
    get epoch() { return epoch; },
    set epoch(e) { epoch = e; },
    checkpoint: () => ({ epoch, soup: soup.slice(), order: order.slice(), rng: rng.get() }),
    step(census = null) {
      epoch++;
      shuffle(order, rng);
      const nPairs = pairNeighbors(order, taken, pairIdx, width, height, radius, rng);
      mutList.length = 0;
      mutateListed(soup, soup.length, mutation, rng, mutList);
      if (census) census.mutated(mutList, epoch);
      gather(soup, pairIdx, pairs, 0, nPairs);
      let ops = 0;
      for (let i = 0; i < nPairs; i++) ops += evaluate(pairs, i * TAPE_SIZE);
      scatter(soup, pairIdx, pairs, 0, nPairs);
      if (census) census.interacted(pairIdx, nPairs, pairs, epoch);
      return { ops, runs: nPairs };
    },
  };
}

// The census of one window: create it at the window's start (w0, 'I') with the soup as it is then, then pass it to world.step() for each
// epoch of the window. her(bytes) -> boolean (createHeritability). onEvent(event) gets each event as it happens.
export function createCensus({ soup, n, her, onEvent }) {
  const status = new Uint8Array(n);           // heritable (1) or not, at the last phase
  const prev = new Uint8Array(n * P);          // each cell's bytes at the last phase
  const stats = { cellsAtStart: n, heritableAtStart: 0, mutatedCells: 0, changedAtM: 0, changedAtI: 0, acquisitions: 0, losses: 0, changes: 0,
    acqM: 0, acqI: 0, lossM: 0, lossI: 0, changeM: 0, changeI: 0, epochs: 0 };
  prev.set(soup.subarray(0, n * P));
  for (let c = 0; c < n; c++) if (her(soup.subarray(c * P, c * P + P))) { status[c] = 1; stats.heritableAtStart++; }
  const seen = new Uint8Array(n);
  const diff = (c, now) => { let k = 0; const o = c * P; for (let j = 0; j < P; j++) if (prev[o + j] !== now[j]) k++; return k; };
  const look = (c, now, epoch, ph, partner) => {
    const k = diff(c, now);
    if (k === 0) return;
    if (ph === 'M') stats.changedAtM++; else stats.changedAtI++;
    const was = status[c], is = her(now) ? 1 : 0;
    let kind = null;
    if (!was && is) { kind = 'acquisition'; stats.acquisitions++; if (ph === 'M') stats.acqM++; else stats.acqI++; }
    else if (was && !is) { kind = 'loss'; stats.losses++; if (ph === 'M') stats.lossM++; else stats.lossI++; }
    else if (was && is) { kind = 'change'; stats.changes++; if (ph === 'M') stats.changeM++; else stats.changeI++; }
    if (kind) onEvent({ kind, cell: c, epoch, ph, partner, changed: k, before: prev.subarray(c * P, c * P + P), after: now });
    status[c] = is;
    prev.set(now, c * P);
  };
  return {
    stats,
    status,
    mutated(list, epoch) {
      stats.epochs++;
      seen.fill(0);
      const cells = [];
      for (const i of list) { const c = (i / P) | 0; if (!seen[c]) { seen[c] = 1; cells.push(c); } }
      stats.mutatedCells += cells.length;
      cells.sort((a, b) => a - b);
      for (const c of cells) look(c, soup.subarray(c * P, c * P + P), epoch, 'M', -1);
    },
    interacted(pairIdx, nPairs, after, epoch) {
      for (let i = 0; i < nPairs; i++) {
        const o = i * TAPE_SIZE;
        for (let h = 0; h < 2; h++) {
          const c = pairIdx[2 * i + h], q = pairIdx[2 * i + 1 - h];
          const now = after.subarray(o + h * P, o + h * P + P);
          look(c, now, epoch, 'I', q);
        }
      }
    },
  };
}
