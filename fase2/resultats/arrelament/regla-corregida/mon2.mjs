// The chain's rule, corrected (exploratory; the note, README.md): the world of entry 30's note (../esdeveniments/mon.mjs), with one thing
// added to the records of followed cells: for each byte after the interaction, the net change '+' and '-' made to it after it was copied
// (delta, modulo 256). Each record's own check then covers every byte, those '+' and '-' changed included (AU2-242: the old check skipped
// them). The epoch, the order of random numbers, the checkpoints and the replays are those of mon.mjs: prova.mjs checks that this world and
// that one give the same soup and the same records. The simulator is not touched.
import { TAPE_SIZE, PROGRAM_SIZE, evaluate } from '../../../../fase1/bff.js';
import { shuffle, gather, scatter } from '../../../../fase1/soup.js';
import { pairNeighbors } from '../../../world.js';
import { evaluateEvents, mutateListed, writes } from '../registre-copies/traca.mjs';
import { rngV2, ARITH } from '../esdeveniments/mon.mjs';

export { rngV2, ARITH };
const P = PROGRAM_SIZE;

// The provenance of one interaction (as mon.mjs), and the net change of each byte: a copy carries its source's change, '+' adds one, '-'
// takes one (writes: [dst, src] pairs, src -1 for '+' and -2 for '-')
export function provenance2(ev, n) {
  const tag = new Uint8Array(TAPE_SIZE), delta = new Int32Array(TAPE_SIZE);
  for (let i = 0; i < TAPE_SIZE; i++) tag[i] = i;
  for (let k = 0; k < n; k++) {
    const d = ev[2 * k], s = ev[2 * k + 1];
    if (s >= 0) { tag[d] = tag[s]; delta[d] = delta[s]; }
    else { tag[d] |= ARITH; delta[d] += s === -1 ? 1 : -1; }
  }
  return { tag, delta };
}

// As createWorld of mon.mjs; a record also has `delta` (Uint8Array, the net change modulo 256, 0 for a byte '+' and '-' did not change)
export function createWorld({ soup, width, height, radius, mutation, seed, inject = null }) {
  const n = width * height;
  const rng = rngV2(seed);
  const order = new Uint32Array(n).map((_, i) => i);
  const taken = new Uint8Array(n), pairIdx = new Uint32Array(n), pairs = new Uint8Array((n / 2) * TAPE_SIZE);
  const ev = new Int32Array(2 * 8192 + 2), mutList = [];
  let epoch = 0;
  const api = {
    n, soup,
    get epoch() { return epoch; },
    set epoch(e) { epoch = e; },
    checkpoint: () => ({ epoch, soup: soup.slice(), order: order.slice(), rng: rng.get() }),
    restore(cp) { soup.set(cp.soup); order.set(cp.order); rng.set(cp.rng); epoch = cp.epoch; },
    sameAs(cp) {
      if (cp.epoch !== epoch || rng.get().some((x, i) => x !== cp.rng[i])) return false;
      for (let i = 0; i < n; i++) if (order[i] !== cp.order[i]) return false;
      for (let i = 0; i < soup.length; i++) if (soup[i] !== cp.soup[i]) return false;
      return true;
    },
    step(follow = null) {
      epoch++;
      shuffle(order, rng);
      const nPairs = pairNeighbors(order, taken, pairIdx, width, height, radius, rng);
      let recs = null;
      if (follow) {
        recs = new Map();
        for (let c = 0; c < n; c++) if (follow[c]) recs.set(c, { epoch, cell: c, A: soup.slice(c * P, c * P + P), mut: [], M: null, partner: -1, half: -1, Pm: null, prov: null, delta: null, I: null });
      }
      mutList.length = 0;
      if (inject) for (const [i, v] of inject(epoch) ?? []) { soup[i] = v; mutList.push(i); }
      mutateListed(soup, soup.length, mutation, rng, mutList);
      if (recs) {
        for (const i of mutList) { const r = recs.get((i / P) | 0); if (r && !r.mut.includes(i % P)) r.mut.push(i % P); }
        for (const r of recs.values()) { r.mut.sort((x, y) => x - y); r.M = soup.slice(r.cell * P, r.cell * P + P); }
      }
      gather(soup, pairIdx, pairs, 0, nPairs);
      let ops = 0;
      if (!recs) {
        for (let i = 0; i < nPairs; i++) ops += evaluate(pairs, i * TAPE_SIZE);
      } else {
        for (let i = 0; i < nPairs; i++) {
          const c0 = pairIdx[2 * i], c1 = pairIdx[2 * i + 1];
          const r0 = recs.get(c0), r1 = recs.get(c1);
          if (!r0 && !r1) { ops += evaluate(pairs, i * TAPE_SIZE); continue; }
          const pre = pairs.slice(i * TAPE_SIZE, (i + 1) * TAPE_SIZE);
          ops += evaluateEvents(pairs, i * TAPE_SIZE, ev);
          const { tag, delta } = provenance2(ev, writes.n);
          for (const [r, h, q] of [[r0, 0, c1], [r1, 1, c0]]) {
            if (!r) continue;
            r.partner = q; r.half = h;
            r.Pm = pre.slice((1 - h) * P, (2 - h) * P);
            r.prov = tag.slice(h * P, (h + 1) * P);
            r.delta = Uint8Array.from(delta.subarray(h * P, (h + 1) * P), (x) => x & 255);
          }
        }
      }
      scatter(soup, pairIdx, pairs, 0, nPairs);
      if (recs) for (const r of recs.values()) r.I = soup.slice(r.cell * P, r.cell * P + P);
      return { ops, runs: nPairs, records: recs };
    },
  };
  return api;
}

// A record's own check, every byte: after the interaction, the value at its provenance before it plus its net change (modulo 256); with
// no partner, the state is unchanged. Returns the number of bytes that break it.
export function recordInconsistent2(r) {
  let bad = 0;
  if (r.partner < 0) { for (let j = 0; j < P; j++) if (r.I[j] !== r.M[j]) bad++; return bad; }
  for (let j = 0; j < P; j++) {
    const t = r.prov[j], fromMine = r.half === 0 ? (t & 127) < P : (t & 127) >= P;
    const v = fromMine ? r.M[(t & 127) % P] : r.Pm[(t & 127) % P];
    if (!(t & ARITH) && r.delta[j] !== 0) bad++;
    else if (r.I[j] !== ((v + r.delta[j]) & 255)) bad++;
  }
  return bad;
}

// The replays (as mon.mjs's createReplayer), with this check
export function createReplayer(world, checkpoints) {
  const stats = { replays: 0, epochs: 0, records: 0 };
  const follow = new Uint8Array(world.n);
  function replay(cells, s, t) {
    const a = checkpoints.get(s), b = checkpoints.get(t);
    if (!a || !b) throw new Error(`replay: no checkpoint at ${a ? t : s}`);
    world.restore(a);
    follow.fill(0);
    for (const c of cells) follow[c] = 1;
    const out = new Map(cells.map((c) => [c, new Map()]));
    let prev = null;
    for (let e = s + 1; e <= t; e++) {
      const { records } = world.step(follow);
      for (const [c, r] of records) {
        if (recordInconsistent2(r)) throw new Error(`replay: the record of cell ${c} at epoch ${e} breaks its own check`);
        const before = prev?.get(c);
        if (before && before.I.some((v, j) => v !== r.A[j])) throw new Error(`replay: cell ${c} is not the same between epochs ${e - 1} and ${e}`);
        out.get(c).set(e, r);
        stats.records++;
      }
      prev = records;
    }
    if (!world.sameAs(b)) throw new Error(`replay: the segment (${s}, ${t}] does not end in its checkpoint`);
    stats.replays++; stats.epochs += t - s;
    return out;
  }
  return { replay, stats };
}
