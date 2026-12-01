// The chain's rule, corrected (exploratory; the note, README.md): the records' check. It fails closed: any record that is missing, of another
// commit or impossible makes validate() return problems, and the analysis then reads nothing. prova.mjs feeds it impossible records, among
// them the cases both auditors found accepted by entry 30's validator (AUD-244, AU2-242), in this record's form.
//
// validate({ list, records, files, pilot, code, her }) -> { problems, n }: list, the parsed llista.json; records, a Map id -> array of
// parsed lines; files, the names in the records' folder; pilot, a Map id -> { seed, measures, fingerprint } from the pilot's records;
// code, the computation's commit (8 hex digits); her (optional), the census's test: the evidence's states are tested again, and the window
// at every earlier lineage's end is looked for again in the state and the bytes saved.
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { fromHex } from '../../../inert.js';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { THETA, MAX_HOPS, heldBits, heldFromHex } from './cadena2.mjs';
import { LIST_SHA256, STEP, RULES } from './comu.mjs';

const P = PROGRAM_SIZE;
const ENDS = new Set(['birth', 'earlier lineage', 'older', 'unresolved']);
const isN = (x) => Number.isSafeInteger(x) && x >= 0;
const isHex = (s) => typeof s === 'string' && /^[0-9a-f]{128}$/.test(s);
const hexToBytes = (s) => Uint8Array.from(s.match(/../g), (x) => parseInt(x, 16));
const PH = { M: 0, I: 1 };
// points in time order: (e, 'M') before (e, 'I') before (e + 1, 'M')
const ord = (e, ph) => 2 * e + PH[ph];
const pointOf = (epoch, step) => (step === 'interaction' ? { e: epoch, ph: 'M' } : { e: epoch - 1, ph: 'I' });
const afterOf = (epoch, step) => (step === 'interaction' ? ord(epoch, 'I') : ord(epoch, 'M'));

// The material of a step (a hop or a birth): its problems
// A holder is a cell at a point, always before the walk's start; one after the step's point holds only bytes that entered during the walk,
// at most P - THETA of them in all (the walk goes on only while half the bytes or more are the cell's own); and if it is the step's own cell
// (a byte that left it and came back), its state before an interaction: a trace enters a cell only from a partner, at (e, 'M'), and every
// point of the walk is heritable, so it stops there.
function materialProblems(m, { inherited, epoch, step, w0, n, walk, cell }) {
  const bad = [];
  if (!m || ![m.H, m.N, m.start, m.mutation, m.Hk, m.Uk, m.maxHops].every(isN)) return ['a count that is not a non-negative integer'];
  if (m.H + m.N !== P || m.start + m.mutation !== m.N) bad.push('counts that do not add up to 64');
  if (inherited ? m.H < THETA : m.H >= THETA) bad.push(inherited ? 'an inheritance without half its bytes from heritable holders' : 'a birth with half its bytes or more from heritable holders');
  if (m.Hk > m.H || m.H - m.Hk > m.Uk || m.Uk > P - m.Hk) bad.push('a sensitivity count impossible beside the main one');
  if (!Array.isArray(m.sources)) return [...bad, 'no holders'];
  let sum = 0, prev = Infinity, late = 0;
  const seen = new Set();
  const X = pointOf(epoch, step);
  for (const s of m.sources) {
    const key = s ? `${s.cell}:${s.e}:${s.ph}` : '';
    if (!s || !isN(s.cell) || s.cell >= n || !isN(s.n) || s.n < 1 || !(s.ph in PH) || !isN(s.e) || s.e < w0 || !(ord(s.e, s.ph) < walk) || seen.has(key) || s.n > prev) { bad.push('a holder impossible (out of the world or the window, not before the walk\'s start, repeated, or out of order)'); break; }
    seen.add(key); sum += s.n; prev = s.n;
    if (ord(s.e, s.ph) > ord(X.e, X.ph)) {
      late += s.n;
      if (s.cell === cell && s.ph !== 'M') { bad.push('a holder in the step\'s own cell after its point, and not before an interaction'); break; }
    }
  }
  if (late > P - THETA) bad.push('more bytes from holders after the step\'s point than can have entered during the walk');
  if (sum !== m.H) bad.push('holders whose bytes do not add up to H');
  if (inherited && (!isN(m.given) || m.given < 1 || m.given !== chosen(m.sources)?.given)) bad.push('a count given that is not the most any cell gave, all its points together');
  return bad;
}

// The holder a hop moves to: the cell that gave most, all its points together, at the first of its points in the holders' order; between
// cells that gave as many, the one whose point comes first (written here again, apart from cadena2.mjs)
function chosen(sources) {
  if (!Array.isArray(sources) || !sources.length) return null;
  const by = {};
  for (const s of sources) { if (!s || !isN(s.n)) return null; by[s.cell] = (by[s.cell] || 0) + s.n; }
  const given = Math.max(...Object.values(by));
  for (const s of sources) if (by[s.cell] === given) return { s, given };
  return null;
}

// The states of a step: their problems (with her, tested again)
function statesProblems(st, { kind, step, her }) {
  if (!st || !isHex(st.before) || !isHex(st.after)) return ['no states'];
  if (step === 'interaction' ? !Number.isSafeInteger(st.partner) || !isHex(st.partnerBefore) : !isN(st.mutated)) return ['states without the partner, or without the mutations'];
  if (her) {
    if (her(hexToBytes(st.before)) !== (kind === 'renewal')) return [`the state before is ${kind === 'renewal' ? 'not ' : ''}heritable, against a${kind === 'renewal' ? ' renewal' : 'n acquisition'}`];
    if (!her(hexToBytes(st.after))) return ['the state after is not heritable'];
  }
  return [];
}

// A step (a hop or a birth): its problems
function stepProblems(x, { at, walk, w0, n, her, inherited }) {
  const bad = [];
  if (x.cell !== at) bad.push('it does not start where the chain is');
  if (x.step !== 'interaction' && x.step !== 'mutation') return [...bad, 'a step that is not one of the two'];
  if (x.kind !== 'acquisition' && x.kind !== 'renewal') return [...bad, 'a kind that is not one of the two'];
  if (!isN(x.epoch) || x.epoch <= w0 || afterOf(x.epoch, x.step) > walk) bad.push('an epoch out of the window, or after the walk\'s start');
  const X = pointOf(x.epoch, x.step);
  if (!x.point || x.point.e !== X.e || x.point.ph !== X.ph) bad.push('a point that is not the step\'s');
  if (!isN(x.entered) || x.entered > P || (x.kind === 'renewal' && x.entered < P - THETA + 1)) bad.push('a count of bytes entered impossible for its kind');
  bad.push(...materialProblems(x.material, { inherited, epoch: x.epoch, step: x.step, w0, n, walk, cell: x.cell }));
  bad.push(...statesProblems(x.states, { kind: x.kind, step: x.step, her }));
  return bad;
}

// One chain of one cell: its problems (strings)
function chainProblems(ch, { cell, start, w0, n, her, ix, dominant }) {
  const bad = [];
  if (!ch || !ENDS.has(ch.end)) return ['an end that is not one of the four'];
  if (!Array.isArray(ch.hops)) return ['no hops'];
  let at = cell, walk = ord(start, 'I');
  ch.hops.forEach((x, i) => {
    for (const q of stepProblems(x, { at, walk, w0, n, her, inherited: true })) bad.push(`hop ${i}: ${q}`);
    const s0 = chosen(x.material?.sources)?.s;
    if (!s0 || x.to !== s0.cell || x.toEpoch !== s0.e || x.toPhase !== s0.ph) bad.push(`hop ${i}: it does not move to the cell that gave most, at its point that gave most`);
    at = x.to; walk = isN(x.toEpoch) && x.toPhase in PH ? ord(x.toEpoch, x.toPhase) : -1;
  });
  if (ch.hops.length > MAX_HOPS + 1 || (ch.end === 'unresolved' && (ch.why !== 'hops' || ch.hops.length !== MAX_HOPS + 1))) bad.push('an unresolved end of no kind, or more hops than the cap');
  if (ch.end === 'birth') bad.push(...stepProblems(ch, { at, walk, w0, n, her, inherited: false }).map((q) => `the birth: ${q}`));
  if (ch.end === 'older' && (ch.cell !== at || ch.epoch !== w0)) bad.push('older, not where the chain is or not at the window\'s start');
  if (ch.end === 'earlier lineage') {
    if (![1, 2, 3].includes(ch.bits) || ch.cell !== at || !isHex(ch.state) || typeof ch.held !== 'string' || !/^[0-9a-f]{16}$/.test(ch.held)) bad.push('an earlier lineage with no carrier bits, not where the chain is, or with no state');
    else {
      const p = isN(ch.epoch) && ch.phase in PH ? ord(ch.epoch, ch.phase) : -1;
      const held = heldFromHex(ch.held), nHeld = held.reduce((s, v) => s + v, 0);
      if (ch.where === 'holder') { if (!ch.hops.length || p !== walk || nHeld !== P) bad.push('an earlier lineage at a holder that is not the last hop\'s'); }
      else if (ch.where === 'walk') { if (p >= walk || p < ord(w0, 'I') || nHeld < THETA) bad.push('an earlier lineage on a walk not before its start, out of the window, or with fewer than half the bytes'); }
      else bad.push('an earlier lineage of no kind');
      if ((ch.bits & 1) && !dominant) bad.push('an earlier lineage of the dominant group in a census with none');
      if (ix && her) {
        const s = hexToBytes(ch.state);
        const bits = ch.where === 'holder' ? ix.bits(s, 0) : heldBits(ix, s, held).bits;
        if (bits !== ch.bits || !her(s)) bad.push('the window saved is not there again, or the state is not heritable');
      }
      if (!ix) bad.push('an earlier lineage in a census with no lineage detected before');
    }
  }
  // the sensitivity: the first hop that counts fewer than half within K transfers, or none
  const firstLow = ch.hops.findIndex((x) => x.material?.Hk < THETA);
  const s = ch.sensitivity;
  if (s !== null && s !== undefined) {
    const x = ch.hops[s.hopIndex];
    if (s.end !== 'birth' || firstLow < 0 || s.hopIndex !== firstLow || !x || x.cell !== s.cell || x.epoch !== s.epoch || x.step !== s.step || x.kind !== s.kind || x.material.Hk !== s.Hk || x.material.Uk !== s.Uk) bad.push('a sensitivity\'s end that is not the first hop with fewer than half within K transfers');
  } else if (firstLow >= 0) bad.push('a hop with fewer than half within K transfers, and no sensitivity\'s end');
  return bad;
}

// The pilot's facts each record must match: the seed, the measures in (start, end] and the final fingerprint
export function pilotFacts(list, readRecord) {
  const m = new Map();
  for (const br of list.branches) {
    const rec = readRecord(br.record), S = rec[0], E = rec.at(-1);
    m.set(br.id, { seed: S.seed, fingerprint: E.fingerprint, measures: rec.filter((l) => l.type === 'measure' && l.epoch > S.start && l.epoch <= E.epoch).length });
  }
  return m;
}

const indexOf = (dominant, other) => {
  if (!dominant.length && !other.length) return null;
  const ix = new CarrierIndex();
  if (dominant.length) ix.add(dominant.map(fromHex), 1);
  if (other.length) ix.add(other.map(fromHex), 2);
  return ix;
};

export function validate({ list, records, files, pilot, code, her = null }) {
  const problems = [];
  let n = 0;
  if (!/^[0-9a-f]{8}$/.test(String(code))) return { problems: ['the computation\'s commit is not 8 hex digits'], n };
  const names = new Set(list.branches.map((b) => `${b.id}.jsonl.gz`));
  for (const f of files) if (!names.has(f)) problems.push(`a file in the records' folder that is not of the list: ${f}`);
  for (const b of list.branches) {
    const L = records.get(b.id);
    if (!L) { problems.push(`${b.id}: no record`); continue; }
    const S = L[0], Z = L.at(-1), pf = pilot.get(b.id), nn = 512 * 256;
    const bad = [];
    if (S?.type !== 'start' || Z?.type !== 'end') bad.push('no start or end line');
    else {
      if (S.branch !== b.id || String(S.world) !== String(b.world) || S.soup !== b.soup || S.list !== LIST_SHA256 || S.code !== code || S.start !== b.start || S.end !== b.end) bad.push('the start line is not of the list\'s branch, of its list or of the computation\'s commit');
      if (!pf || S.seed !== pf.seed) bad.push('the seed is not the pilot\'s');
      if (JSON.stringify(S.rules) !== JSON.stringify(RULES)) bad.push('the rules are not the note\'s');
      if (JSON.stringify(S.censuses) !== JSON.stringify(b.censuses.map((c) => ({ epoch: c.epoch, w0: c.w0 })))) bad.push('the censuses are not the list\'s');
      const wanted = new Set(); for (const c of b.censuses) for (let e = c.w0; e <= c.epoch; e += STEP) wanted.add(e);
      if (!pf || Z.branch !== b.id || Z.measuresChecked !== pf.measures || Z.fingerprint !== pf.fingerprint || Z.checkpoints !== wanted.size || !isN(Z.replays) || Z.replays < 1 || !isN(Z.heritabilityTests) || Z.heritabilityTests < 1)
        bad.push('the end line does not check the pilot\'s measures and fingerprint, or the checkpoints');
    }
    if (L.some((l) => l.type === 'fail')) bad.push('a fail line');
    const body = L.slice(1, -1);
    const want = b.censuses.flatMap((c) => [...c.appearances.map((y) => ({ c, y, type: 'appearance' })), ...c.references.map((y) => ({ c, y, type: 'reference' }))]);
    if (body.length !== want.length || body.some((l, i) => l.type !== want[i].type)) bad.push('not one line per appearance and reference lineage of the list, in its order');
    else want.forEach(({ c, y, type }, i) => {
      const l = body[i];
      const cells = Array.isArray(l.cells) ? l.cells.map((x) => x.cell) : null;
      const sameCells = cells && (type === 'appearance' ? JSON.stringify(cells) === JSON.stringify(y.cells) : cells.length >= 1 && JSON.stringify(cells) === JSON.stringify(y.cells.slice(0, cells.length)));
      const same = l.id === y.id && l.census === c.epoch && l.w0 === c.w0 && sameCells
        && (type === 'appearance' ? l.timeRule === y.timeRule : l.first === y.first && l.rooted === y.rooted && y.first >= c.w0 && y.first <= c.epoch);
      if (!same) { bad.push(`${y.id}: not the list's ${type}`); return; }
      const start = type === 'appearance' ? c.epoch : y.first;
      const ix = type === 'appearance' ? indexOf(c.earlier.dominant, c.earlier.other) : indexOf(y.earlier, []);
      const dominant = type === 'appearance' ? c.earlier.dominant.length > 0 : y.earlier.length > 0;
      l.cells.forEach((x, q) => {
        const ch = x.chain;
        const p = start === c.w0 ? (ch?.end === 'older' && ch.hops?.length === 0 && ch.cell === x.cell && ch.epoch === c.w0 && !ch.sensitivity ? [] : ['a chain that starts at the window\'s start is not older'])
          : chainProblems(ch, { cell: x.cell, start, w0: c.w0, n: nn, her, ix, dominant });
        for (const s of p) bad.push(`${type} ${y.id}, cell ${x.cell}: ${s}`);
        // a reference lineage: the cells are followed until one reaches a birth or an earlier lineage
        if (type === 'reference') {
          const found = ch?.end === 'birth' || ch?.end === 'earlier lineage';
          if (q < l.cells.length - 1 && found) bad.push(`reference ${y.id}: a cell followed after one that reached a birth or an earlier lineage`);
          if (q === l.cells.length - 1 && !found && l.cells.length < y.cells.length) bad.push(`reference ${y.id}: the cells stop before one reaches a birth or an earlier lineage`);
        }
        n++;
      });
    });
    if (bad.length) problems.push(`${b.id}: ${bad.slice(0, 4).join('; ')}${bad.length > 4 ? `; … (${bad.length})` : ''}`);
  }
  return { problems, n };
}
