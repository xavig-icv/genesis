// The budget (exploratory; the note, README.md): the records' check, the counter note's ../comptador/valida3.mjs with what audit 51
// asked for before the validator validates any new record. It fails closed, as valida3.mjs. What valida3.mjs checked, it checks as before.
// New:
//  - the positions held at a walk's earlier lineage end (AU2-264, auditor 2; auditor 1's P-1): the producer marks a position held only for
//    a byte of the bytes passed to the walk (the bytes the last hop's holder gave, all 64 with no hop), and each such byte at one position
//    at most, so at most as many positions are held as bytes were passed; and when the walk moved no byte (`moved` = 0) every byte passed
//    is where it was, so the positions held lie inside the bytes passed. That holds whatever the bytes followed (`followed` is the bytes
//    passed, or all 64: the bytes passed always lie inside it, and `moved` marks every byte followed that moved). valida3.mjs made the
//    window again from the positions held as the record gave them: a record that starts with 10 bytes and declares 64 passed;
//  - the start line's `tria` (AU2-265, auditor 2): the SHA-256 of the closing note's tria.json, required and equal (valida3.mjs did not
//    read it). validate() takes `tria`, the SHA-256 expected: the closing note's by default; the checks with another rule pass their own
//    (a synthetic mode, declared where it is used);
//  - a chain's head at either phase (`startPh` in a chain's context, 'I' by default): the budget's chains start at an acquisition, which can
//    be at the mutations (M) as well as at the interactions (I);
//  - validateSample(): a sample record (mostra.mjs) against its census record (adquisicions.mjs): the sources (the list, the pilot record
//    and capture, the census record's SHA-256, tria.json); the census record complete (from the window's start to its end, not stopped by
//    the note's limit), or a test record where the caller says so; the draw made again from the seed (eines/tria.mjs's pick) and the order
//    the chains ran in (comu.mjs's drawOrder, the draw's own); one chain line per acquisition drawn, in that order, or per chain done
//    before the note's limit, which the end line says (valid, but not complete); each chain's head the census's acquisition (by the
//    census's test, heritable after and not before), its cost, and its chain by chainProblems from the head's phase; the end line with the
//    pilot's measures and fingerprint and the checkpoints.
// Not made again, and not to be read as such, as in valida3.mjs: the walk between two stops (that no stop was missed, the counts' exact
// values, and the positions held on a walk beyond the two bounds above), and the state of a holder that is not the step's partner or its
// own cell: a re-run of the branch checks those.
//
// valida3.mjs's header, as it was:
//  | The counter (exploratory; the note, README.md): the records' check, the closing note's ../tancament/valida2.mjs with what audit 50 found
//  | missing. It fails closed: any record that is missing, of another commit or impossible makes validate() return problems, and nothing is
//  | read from it. prova3.mjs feeds it impossible records: every case of audits 47 to 50 that has a counterpart in this record's form. What
//  | valida2.mjs checked, it checks as before (the list and the pilot's records against their SHA-256, AUD-250, the test of need and 'made at
//  | the copy', the window rule). New:
//  |  - the two counts of a walk (AUD-253 = AU2-259; cadena5.mjs): on every stop and on the ends 'older' and 'earlier lineage', `moved` (the
//  |    distinct bytes followed that moved within the cell) is at most the bytes followed, and `moves` (the moves) is at least `moved` and at
//  |    most `moved` times the interactions the walk went through (from its start to the stop's point, or to the end's): valida2.mjs bounded
//  |    the moves by the bytes followed, and rejected valid records;
//  |  - an earlier lineage's fields (AU2-260): its `at` (the first offset of each window found, by carrier bit) and its `cover` (the most bytes
//  |    of any of the lineage's windows among the bytes given or followed) are made again from its state and positions, and at an end in the
//  |    bytes given both counts are 0 (no walk); valida2.mjs checked the window's bits only;
//  |  - the start line carries the SHA-256 of the pilot record and of the start capture as cadenes.mjs read them (their bytes, not the list's
//  |    copy): both must be the list's.
//  | Not made again, and not to be read as such: the walk between two stops (that no stop was missed, the counts' exact values, and the
//  | positions held on a walk), and the state of a holder that is not the step's partner or its own cell (AUD-250): a re-run of the branch
//  | checks those.
//  |
//  | validate({ list, listSha256, records, files, pilot, code, winMin, her, carries, branches }) -> { problems, n }: list, the parsed llista.json,
//  | and listSha256, the SHA-256 of its text as read; records, a Map id -> array of parsed lines; files, the names in the records' folder;
//  | pilot, a Map id -> { seed, measures, fingerprint, size, radius, sha256 } from the pilot's records (pilotFacts); code, the computation's
//  | commit (8 hex digits); winMin, the window rule; her, the census's test (cached); carries, the heredity test of a set of bytes
//  | (deterministic): every decision of every stop is made again from the states and the positions saved, and must give the same trials, the
//  | same answer and the same holder; branches, the ids validated (default: every branch of the list).
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { fromHex } from '../../../inert.js';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { sha256 } from '../registre-copies/dades.mjs';
import { MAX_HOPS, TRIALS, NEED, heldBits, heldCover, maskFromHex, maskHex, popcount, choose, sourceOrder } from '../comptador/cadena5.mjs';
import { LIST_SHA256, STEP, rules, TRIA_SHA256 } from '../comptador/comu.mjs';
import { drawOrder } from './comu.mjs';

const P = PROGRAM_SIZE;
const ENDS = new Set(['birth', 'assembled', 'earlier lineage', 'older', 'unresolved', 'made at the copy']);
const ALLM = new Uint8Array(PROGRAM_SIZE).fill(1);
const isN = (x) => Number.isSafeInteger(x) && x >= 0;
const isHex = (s) => typeof s === 'string' && /^[0-9a-f]{128}$/.test(s);
const isMask = (s) => typeof s === 'string' && /^[0-9a-f]{16}$/.test(s);
const bytesOf = (s) => Uint8Array.from(s.match(/../g), (x) => parseInt(x, 16));
const PH = { M: 0, I: 1 };
// points in time order: (e, 'M') before (e, 'I') before (e + 1, 'M')
const ord = (e, ph) => 2 * e + PH[ph];
const pointOf = (epoch, step) => (step === 'interaction' ? { e: epoch, ph: 'M' } : { e: epoch - 1, ph: 'I' });
const afterOf = (epoch, step) => (step === 'interaction' ? ord(epoch, 'I') : ord(epoch, 'M'));
const cheb = (a, b, W) => Math.max(Math.abs((a % W) - (b % W)), Math.abs(((a / W) | 0) - ((b / W) | 0)));
const sameTest = (saved, v) => saved && saved.k === v.k && saved.t === v.t;
// the state of the holder a hop moves to, where the record knows it: the partner at the step's point (its state before), or the step's own
// cell at its point (the state before the step: AUD-250)
function nextKnown(x) {
  if (x.step === 'interaction' && x.to === x.states?.partner && x.toEpoch === x.epoch && x.toPhase === 'M') return x.states.partnerBefore;
  const X = isN(x.epoch) ? pointOf(x.epoch, x.step) : null;
  if (X && x.to === x.cell && x.toEpoch === X.e && x.toPhase === X.ph && isHex(x.states?.before)) return x.states.before;
  return null;
}
const trialsOk = (x) => x && isN(x.k) && isN(x.t) && x.t >= 1 && x.t <= TRIALS && x.k <= x.t;
// The interactions a walk goes through, from its start (the point `walk`) down to the point `end` (ords): the interaction of epoch t takes
// the state from (t, 'I') to (t, 'M'), so it is in the walk if end <= ord(t, 'M') and ord(t, 'I') <= walk
const interactions = (walk, end) => Math.max(0, Math.floor((walk - 1) / 2) - Math.ceil(end / 2) + 1);
// The two counts of a walk (AUD-253 = AU2-259): `moved`, the distinct bytes followed that moved within the cell (at most the bytes
// followed), and `moves`, the moves (one per byte and interaction: at least `moved`, at most `moved` times the interactions)
function countsProblems(x, F, walk, end) {
  if (!isN(x.moved) || !isN(x.moves)) return ['without the two counts of the bytes moved within the cell (moved and moves)'];
  if (x.moved > popcount(F)) return ['more bytes moved within the cell than the bytes followed'];
  const n = interactions(walk, end);
  if (x.moves < x.moved || x.moves > x.moved * n) return [`moves that are not between the bytes moved (${x.moved}) and the bytes moved times the walk's ${n} interaction${n === 1 ? '' : 's'}`];
  return [];
}

// The material of a step and its decision: their problems. A holder is a cell at a point, at the window's start or later ((w0, 'I'): a trace
// stops there), always before the walk's start; one after the step's point holds only bytes that entered during the walk (not among the
// bytes still the cell's own at the stop), and if it is the step's own cell, at its state before an interaction (a trace enters a cell only
// from a partner, at (e, 'M')). At a renewal the cell itself at the stop holds exactly the bytes still its own; at an acquisition it holds
// none (it is not heritable there). A holder d cells away is at least ceil(d / radius) transfers away.
function materialProblems(x, { w0, n, walk, W, radius, followed: F }) {
  const m = x.material, bad = [];
  if (!m || ![m.H, m.N, m.start, m.mutation, m.arith, m.maxHops].every(isN)) return ['a count that is not a non-negative integer'];
  if (m.H + m.N !== popcount(F) || m.start + m.mutation + m.arith !== m.N) bad.push('counts that do not add up to the bytes followed');
  const d = x.decision;
  if (!d || !isMask(d.H?.mask) || !isMask(d.N?.mask) || !trialsOk(d.H) || !trialsOk(d.N)) return [...bad, 'a decision without its two groups and their trials'];
  const Hm = maskFromHex(d.H.mask), Nm = maskFromHex(d.N.mask);
  if (popcount(Hm) !== m.H || Hm.some((v, j) => v + Nm[j] !== F[j])) bad.push('groups that are not the bytes from heritable holders and the rest of the bytes followed');
  if (!m.why || !['start', 'mutation', 'arith'].every((k) => isMask(m.why[k]))) return [...bad, 'the new bytes without their three parts'];
  const Wm = ['start', 'mutation', 'arith'].map((k) => maskFromHex(m.why[k]));
  if (Wm.some((w, i) => popcount(w) !== m[['start', 'mutation', 'arith'][i]]) || Nm.some((v, j) => v !== Wm[0][j] + Wm[1][j] + Wm[2][j])) bad.push('new bytes whose three parts are not their counts, overlap, or are not the group of new bytes');
  if (!Array.isArray(m.sources)) return [...bad, 'no holders'];
  if (!isMask(x.own?.mask)) return [...bad, 'no positions still the cell\'s own'];
  const own = maskFromHex(x.own.mask);
  const X = pointOf(x.epoch, x.step), xo = ord(X.e, X.ph);
  const seen = new Set(), union = new Uint8Array(P);
  let sum = 0, selfHeld = null;
  for (let i = 0; i < m.sources.length; i++) {
    const s = m.sources[i], key = s ? `${s.cell}:${s.e}:${s.ph}` : '';
    if (!s || !isN(s.cell) || s.cell >= n || !isN(s.n) || s.n < 1 || !(s.ph in PH) || !isN(s.e) || ord(s.e, s.ph) < ord(w0, 'I') || !(ord(s.e, s.ph) < walk) || seen.has(key) || !isMask(s.mask) || !isMask(s.at)) {
      bad.push('a holder impossible (out of the world or the window, not before the walk\'s start, repeated, or without its positions)'); return bad;
    }
    if (i > 0 && sourceOrder(m.sources[i - 1], s) > 0) { bad.push('holders out of order (bytes given, then the later point, \'I\' before \'M\', then the lower cell)'); return bad; }
    seen.add(key);
    const mk = maskFromHex(s.mask), at = maskFromHex(s.at);
    if (popcount(mk) !== s.n || popcount(at) < 1 || popcount(at) > s.n) bad.push('a holder whose positions are not the bytes it gave');
    for (let j = 0; j < P; j++) { if (mk[j] && union[j]) { bad.push('two holders that gave the same byte'); return bad; } union[j] |= mk[j]; }
    sum += s.n;
    if (s.cell === x.cell && s.e === X.e && s.ph === X.ph) selfHeld = mk;
    if (ord(s.e, s.ph) > xo) {
      if (mk.some((v, j) => v && own[j])) bad.push('a holder after the step\'s point that gave bytes still the cell\'s own at the stop');
      if (s.cell === x.cell && s.ph !== 'M') bad.push('a holder in the step\'s own cell after its point, and not before an interaction');
    }
    if (cheb(s.cell, x.cell, W) > radius * m.maxHops) bad.push('a holder farther than its transfers can reach (the most transfers on any byte\'s way, times the pairing radius)');
  }
  if (sum !== m.H || union.some((v, j) => v !== Hm[j])) bad.push('holders whose bytes are not the bytes from heritable holders');
  // at a renewal where every byte followed entered, none is still the cell's own, and the cell itself holds nothing (diag-7: 29 renewals of
  // the two real records, rejected at first by a check that wanted the cell itself as a holder in every case)
  const ownF = own.map((v, j) => v & F[j]);
  if (x.kind === 'renewal' && (popcount(ownF) ? !selfHeld || selfHeld.some((v, j) => v !== ownF[j]) : selfHeld)) bad.push('a renewal without the cell itself, at its stop, holding exactly the bytes followed still its own (none if every byte followed entered)');
  if (x.kind === 'acquisition' && selfHeld) bad.push('an acquisition with the cell itself, at its stop, as a holder (it is not heritable there)');
  return bad;
}

// The states of a step: their problems (with her, tested again). The partner of an interaction: another cell of the world, within the
// pairing radius; a holder that is the partner at the step's point: its state there heritable.
function statesProblems(x, { n, W, radius, her }) {
  const st = x.states;
  if (!st || !isHex(st.before) || !isHex(st.after)) return ['no states'];
  if (x.step === 'interaction') {
    if (!Number.isSafeInteger(st.partner) || !isHex(st.partnerBefore)) return ['an interaction without its partner'];
    if (st.partner === x.cell || st.partner < 0 || st.partner >= n || cheb(st.partner, x.cell, W) > radius) return ['a partner that is the cell itself, out of the world, or beyond the pairing radius'];
  } else if (!isN(st.mutated) || st.mutated < 1 || st.mutated > P) return ['a mutation step without one to 64 bytes mutated'];
  if (her) {
    if (her(bytesOf(st.before)) !== (x.kind === 'renewal')) return [`the state before is ${x.kind === 'renewal' ? 'not ' : ''}heritable, against a${x.kind === 'renewal' ? ' renewal' : 'n acquisition'}`];
    if (!her(bytesOf(st.after))) return ['the state after is not heritable'];
    if (x.step === 'interaction' && (x.material?.sources ?? []).some((s) => s && s.cell === st.partner && s.e === x.epoch && s.ph === 'M') && !her(bytesOf(st.partnerBefore))) return ['a holder that is the partner at the step, whose state there is not heritable'];
  }
  return [];
}

// A step (a hop, or the step of a birth or an assembled end): its problems. `end`: 'hop', 'birth' or 'assembled'.
function stepProblems(x, { at, walk, w0, n, W, radius, her, carries, end, followed: F }) {
  const bad = [];
  // the positions followed: all at the head, and after a hop to a cell or a recombined one; the bytes the holder gave after a hop to a holder
  if (!isMask(x.followed) || x.followed !== maskHex(F)) return [...bad, 'positions followed that are not the head\'s (all), the bytes the holder the hop before moved to gave, or all after a hop to a cell or a recombined one'];
  if (x.cell !== at) bad.push('it does not start where the chain is');
  if (x.step !== 'interaction' && x.step !== 'mutation') return [...bad, 'a step that is not one of the two'];
  if (x.kind !== 'acquisition' && x.kind !== 'renewal') return [...bad, 'a kind that is not one of the two'];
  if (!isN(x.epoch) || x.epoch <= w0 || afterOf(x.epoch, x.step) > walk) bad.push('an epoch out of the window, or after the walk\'s start');
  const X = pointOf(x.epoch, x.step);
  if (!x.point || x.point.e !== X.e || x.point.ph !== X.ph) bad.push('a point that is not the step\'s');
  if (!isHex(x.s0)) return [...bad, 'no state followed'];
  if (!isMask(x.own?.mask)) return [...bad, 'no positions still the cell\'s own'];
  const own = maskFromHex(x.own.mask);
  if (!isN(x.entered) || x.entered !== P - popcount(own) || (x.kind === 'renewal' && x.entered < 1)) bad.push('a count of bytes entered that is not the positions no longer the cell\'s own');
  if (x.kind === 'renewal' && !trialsOk(x.own)) bad.push('a renewal without the test of the bytes still the cell\'s own');
  // the two counts of the walk that led to this stop, from the walk's start to the step's point (AUD-253 = AU2-259)
  bad.push(...countsProblems(x, F, walk, ord(X.e, X.ph)));
  // a renewal needs a byte followed that entered: with none, the bytes followed still the cell's own are those the walk started with, which
  // carry its heredity (all 64, or a holder's bytes given whose test there carries it; prova-8)
  if (x.kind === 'renewal' && F.every((v, j) => !v || own[j])) bad.push('a renewal where no byte followed entered');
  bad.push(...materialProblems(x, { w0, n, walk, W, radius, followed: F }));
  bad.push(...statesProblems(x, { n, W, radius, her }));
  if (bad.length) return bad;
  // the decisions, made again
  const s0 = bytesOf(x.s0);
  if (her && !her(s0)) return ['the state followed is not heritable'];
  if (carries) {
    if (x.kind === 'renewal') {
      const v = carries(s0, own.map((b, j) => b & F[j]));
      if (!sameTest(x.own, v) || v.carries) return ['a renewal whose test of the bytes followed still the cell\'s own is not the one saved, or carries the heredity'];
    }
    const dH = carries(s0, maskFromHex(x.decision.H.mask)), dN = carries(s0, maskFromHex(x.decision.N.mask));
    if (!sameTest(x.decision.H, dH) || !sameTest(x.decision.N, dN)) return ['a decision whose tests are not the ones saved'];
    const want = dH.carries ? 'hop' : dN.carries ? 'birth' : 'assembled';
    const asIs = end === 'made at the copy' ? 'hop' : end;
    if (want !== asIs) return [`a decision that says ${want === 'hop' ? 'inherited' : want}, not ${asIs === 'hop' ? 'inherited' : end}`];
    if (asIs === 'hop') {
      const sources = x.material.sources.map((s) => ({ ...s, mask: maskFromHex(s.mask) }));
      const c = choose(s0, sources, carries);
      const to = sources[c.index];
      if (c.choice !== x.choice || JSON.stringify(c.tested) !== JSON.stringify(x.tested) || x.to !== to.cell || x.toEpoch !== to.e || x.toPhase !== to.ph) return ['a move that is not the one the heredity of the holders gives (the choice, the tests or the holder)'];
    }
  } else if ((end === 'hop' || end === 'made at the copy') && !['holder', 'cell', 'recombined'].includes(x.choice)) return ['a choice that is not one of the three'];
  return [];
}

// One chain of one cell: its problems (strings). `program`: the head's state (the list's program of the cell).
// The positions held at a walk's earlier lineage end, against the bytes passed to the walk (AU2-264): the bytes the last hop's holder
// gave (its source's `at`), all 64 with no hop. At most as many positions held as bytes passed; and, if the walk moved no byte, every
// position held among the bytes passed. held: the end's positions held (a mask, 64 entries of 0 or 1).
export function walkHeldProblems(ch, held) {
  const last = ch.hops.at(-1), src = last ? last.material?.sources?.find((z) => z && z.cell === last.to && z.e === last.toEpoch && z.ph === last.toPhase) : null;
  if (last && (!src || !isMask(src.at))) return ['an earlier lineage on a walk after a hop with no bytes given'];
  const passed = last ? maskFromHex(src.at) : ALLM;
  const bad = [];
  if (popcount(held) > popcount(passed)) bad.push('an earlier lineage on a walk with more positions held than the bytes passed to the walk');
  if (ch.moved === 0 && held.some((v, j) => v && !passed[j])) bad.push('an earlier lineage on a walk that moved no byte, with a position held outside the bytes passed to the walk');
  return bad;
}

function chainProblems(ch, ctx) {
  const { cell, start, w0, ix, dominant, program, winMin } = ctx;
  const startPh = ctx.startPh ?? 'I';
  const bad = [];
  if (!ch || !ENDS.has(ch.end)) return ['an end that is not one of the six'];
  if (!Array.isArray(ch.hops)) return ['no hops'];
  if (ch.hops.length > MAX_HOPS + 1 || (ch.end === 'unresolved') !== (ch.hops.length === MAX_HOPS + 1)) bad.push('more hops than the cap, a decided end past it, or an unresolved end before it');
  if (ch.end === 'unresolved' && (ch.why !== 'hops' || ch.cell !== ch.hops.at(-1)?.cell)) bad.push('an unresolved end not at the last hop\'s cell');
  if (ch.recombined !== ch.hops.filter((x) => x.choice === 'recombined').length) bad.push('a count of recombined hops that is not the hops\'');
  if (!(startPh in PH)) return ['a head at no phase'];
  let at = cell, walk = ord(start, startPh), s0 = program, prev = null, F = ALLM;
  ch.hops.forEach((x, i) => {
    if (x.s0 !== s0 && s0 !== null) bad.push(`hop ${i}: the state followed is not the head's, or the holder's that the hop before moved to`);
    for (const q of stepProblems(x, { ...ctx, at, walk, end: 'hop', followed: F })) bad.push(`hop ${i}: ${q}`);
    const to = x.material?.sources?.find((z) => z && z.cell === x.to && z.e === x.toEpoch && z.ph === x.toPhase);
    // at a holder chosen by the heredity of the bytes it gave: those bytes if they carry it in its state too (the test saved, made again
    // below wherever that state is known), else all (prova-8, diag-6)
    if (x.choice === 'holder' && !trialsOk(x.holderTest)) bad.push(`hop ${i}: a hop to a holder chosen by the heredity of the bytes it gave, without the test of those bytes in its state`);
    if (x.choice !== 'holder' && x.holderTest !== undefined) bad.push(`hop ${i}: a test of the bytes given in the holder's state, at a hop not to a holder chosen by them`);
    F = x.choice === 'holder' && to && isMask(to.at) && trialsOk(x.holderTest) && x.holderTest.k >= NEED ? maskFromHex(to.at) : ALLM;
    // the test of need (AUD-249): at a hop to a holder whose bytes given do not carry its heredity there, the holder's state without them must
    // not carry it either (else the chain ends 'made at the copy'); elsewhere, no such test
    const needsTest = x.choice === 'holder' && trialsOk(x.holderTest) && x.holderTest.k < NEED;
    if (needsTest && (!trialsOk(x.necessity) || x.necessity.k >= NEED)) bad.push(`hop ${i}: a hop to a holder whose bytes given do not carry its heredity there, without a test of need that fails (the holder needs them)`);
    if (!needsTest && x.necessity !== undefined) bad.push(`hop ${i}: a test of need at a hop that does not ask for one`);
    // the next state followed: known when the hop moves to its partner at the step's point, or to the step's own cell at its point (its state
    // before the step, AUD-250); else the next hop's own decisions check it
    s0 = nextKnown(x);
    prev = x;
    at = x.to; walk = isN(x.toEpoch) && x.toPhase in PH ? ord(x.toEpoch, x.toPhase) : -1;
  });
  // the holders' context (AU2-244): a window of a lineage detected before in a holder's state but not in the bytes it gave is noted on the
  // hop that moved there, and the chain goes on; in the bytes given, the chain ends there. Checked wherever the holder's state is known (the
  // partner's state before the step, the next hop's state followed, or the end's)
  ch.hops.forEach((x, i) => {
    const src = x.material?.sources?.find((z) => z && z.cell === x.to && z.e === x.toEpoch && z.ph === x.toPhase);
    if (!src || !isMask(src.at)) return;   // a hop with no such holder is reported by its own checks
    const partner = nextKnown(x);
    const next = i + 1 < ch.hops.length ? ch.hops[i + 1].s0 : ch.end === 'birth' || ch.end === 'assembled' || ch.end === 'made at the copy' ? ch.s0 : ch.end === 'earlier lineage' && ch.where === 'given' ? ch.state : null;
    const known = [partner, next].find((v) => isHex(v)) ?? null;
    const endsHere = i === ch.hops.length - 1 && ch.end === 'earlier lineage' && ch.where === 'given';
    // the test of the bytes given in the holder's state, made again where that state is known (or noted with a context)
    const holderState = known ?? (isHex(x.context?.state) ? x.context.state : null);
    if (ctx.carries && x.choice === 'holder' && trialsOk(x.holderTest) && holderState !== null && !sameTest(x.holderTest, ctx.carries(bytesOf(holderState), maskFromHex(src.at)))) bad.push(`hop ${i}: a test of the bytes given in the holder's state that is not the one made again there`);
    if (ctx.carries && x.necessity !== undefined && trialsOk(x.necessity) && holderState !== null && !sameTest(x.necessity, ctx.carries(bytesOf(holderState), maskFromHex(src.at).map((v) => 1 - v)))) bad.push(`hop ${i}: a test of need that is not the one made again in the holder's state`);
    if (x.context !== undefined) {
      const c = x.context;
      if (!c || ![1, 2, 3].includes(c.bits) || !isHex(c.state)) { bad.push(`hop ${i}: a context with no carrier bits or no state`); return; }
      if (known !== null && c.state !== known) bad.push(`hop ${i}: a context whose state is not the holder's`);
      if ((c.bits & 1) && !dominant) bad.push(`hop ${i}: a context of the dominant group in a census with none`);
      if (!ix) bad.push(`hop ${i}: a context in a census with no lineage detected before`);
      else {
        const s = bytesOf(c.state);
        if (ix.bits(s, 0) !== c.bits) bad.push(`hop ${i}: a context whose window is not in its state`);
        if (heldBits(ix, s, maskFromHex(src.at), winMin).bits) bad.push(`hop ${i}: a context whose window lies in the bytes the holder gave (the chain ends there)`);
      }
    } else if (known !== null && ix && !endsHere) {
      const s = bytesOf(known);
      if (heldBits(ix, s, maskFromHex(src.at), winMin).bits) bad.push(`hop ${i}: a chain that goes on past a holder whose bytes given hold a window of a lineage detected before`);
      else if (ix.bits(s, 0)) bad.push(`hop ${i}: a holder whose state holds a window of a lineage detected before outside the bytes it gave, with no context`);
    }
  });
  if (ch.end === 'birth' || ch.end === 'assembled') {
    if (s0 !== null && ch.s0 !== s0) bad.push(`the ${ch.end}: the state followed is not the head's, or the holder's that the last hop moved to`);
    bad.push(...stepProblems(ch, { ...ctx, at, walk, end: ch.end, followed: F }).map((q) => `the ${ch.end}: ${q}`));
  }
  if (ch.end === 'made at the copy') {
    if (s0 !== null && ch.s0 !== s0) bad.push('made at the copy: the state followed is not the head\'s, or the holder\'s that the last hop moved to');
    bad.push(...stepProblems(ch, { ...ctx, at, walk, end: 'made at the copy', followed: F }).map((q) => `made at the copy: ${q}`));
    const src = ch.material?.sources?.find((z) => z && z.cell === ch.to && z.e === ch.toEpoch && z.ph === ch.toPhase);
    if (ch.choice !== 'holder' || !src || !isMask(src.at) || !trialsOk(ch.holderTest) || ch.holderTest.k >= NEED || !trialsOk(ch.necessity) || ch.necessity.k < NEED || !isHex(ch.holderState)) bad.push('made at the copy, not at a hop to a holder whose bytes given neither carry its heredity there nor are needed by it, or without the holder\'s state');
    else {
      const known = nextKnown(ch);
      if (known !== null && ch.holderState !== known) bad.push('made at the copy, with a holder\'s state that is not the holder\'s');
      if (ctx.her && !ctx.her(bytesOf(ch.holderState))) bad.push('made at the copy, at a holder that is not heritable');
      if (ctx.carries) {
        const hs = bytesOf(ch.holderState), at2 = maskFromHex(src.at);
        if (!sameTest(ch.holderTest, ctx.carries(hs, at2)) || !sameTest(ch.necessity, ctx.carries(hs, at2.map((v) => 1 - v)))) bad.push('made at the copy, with tests in the holder\'s state that are not the ones made again there');
      }
    }
  }
  // the two counts of the last walk, to the end's point: (w0, 'I') for an older end, the end's own point for an earlier lineage on a walk;
  // at an end in the bytes a holder gave there is no walk, and both are 0 (AU2-260)
  if (ch.end === 'older') for (const q of countsProblems(ch, F, walk, ord(w0, 'I'))) bad.push(`older, ${q}`);
  if (ch.end === 'earlier lineage' && ch.where === 'walk') for (const q of countsProblems(ch, F, walk, isN(ch.epoch) && ch.phase in PH ? ord(ch.epoch, ch.phase) : walk)) bad.push(`an earlier lineage on a walk, ${q}`);
  if (ch.end === 'earlier lineage' && ch.where === 'given' && (ch.moved !== 0 || ch.moves !== 0)) bad.push('an earlier lineage in the bytes given (no walk), with bytes moved or moves that are not 0');
  if (ch.end === 'older' && (ch.cell !== at || ch.epoch !== w0)) bad.push('older, not where the chain is or not at the window\'s start');
  if (ch.end === 'earlier lineage') {
    if (![1, 2, 3].includes(ch.bits) || ch.cell !== at || !isHex(ch.state) || !isMask(ch.held)) bad.push('an earlier lineage with no carrier bits, not where the chain is, or with no state');
    else {
      const p = isN(ch.epoch) && ch.phase in PH ? ord(ch.epoch, ch.phase) : -1;
      const held = maskFromHex(ch.held), s = bytesOf(ch.state);
      if (ch.where === 'given') {
        const last = ch.hops.at(-1), src = last?.material?.sources?.find((z) => z.cell === last.to && z.e === last.toEpoch && z.ph === last.toPhase);
        if (!last || p !== walk || !src || ch.held !== src.at) bad.push('an earlier lineage at a holder that is not the last hop\'s, or with other bytes given than the holder gave');
        if (s0 !== null && ch.state !== s0) bad.push('an earlier lineage at a holder whose state is not the holder\'s');
      } else if (ch.where === 'walk') {
        if (p >= walk || p < ord(w0, 'I') || popcount(held) < winMin) bad.push('an earlier lineage on a walk not before its start, out of the window, or with fewer bytes followed than the window rule needs');
        bad.push(...walkHeldProblems(ch, held));
      } else bad.push('an earlier lineage of no kind');
      if ((ch.bits & 1) && !dominant) bad.push('an earlier lineage of the dominant group in a census with none');
      if (!ix) bad.push('an earlier lineage in a census with no lineage detected before');
      else {
        // the window's bits, its offsets and its cover, made again from the state and the positions saved (AU2-260: an impossible offset or
        // a false cover passed valida2.mjs)
        const g = heldCover(ix, s, held, winMin);
        if (g.bits !== ch.bits) bad.push('the window saved is not there again (in the bytes given, or in the bytes followed on the walk)');
        if (!Array.isArray(ch.at) || JSON.stringify(ch.at) !== JSON.stringify(g.at)) bad.push('an earlier lineage whose offsets (at) are not the windows\' made again from its state and positions');
        if (ch.cover !== g.cover) bad.push('an earlier lineage whose cover is not the one made again from its state and positions');
      }
      if (ctx.her && !ctx.her(s)) bad.push('the earlier lineage\'s state is not heritable');
    }
  }
  return bad;
}

// The pilot's facts each record must match: the seed, the measures in (start, end], the final fingerprint, the world's size and radius, and
// the SHA-256 of the record's text as read (AU2-250). readText(rel) -> the record's text (a string or a Buffer)
export function pilotFacts(list, readText) {
  const m = new Map();
  for (const br of list.branches) {
    const text = readText(br.record);
    const rec = text.toString().trim().split('\n').map((l) => JSON.parse(l)), S = rec[0], E = rec.at(-1);
    m.set(br.id, { seed: S.seed, fingerprint: E.fingerprint, size: S.world, radius: S.radius, measures: rec.filter((l) => l.type === 'measure' && l.epoch > S.start && l.epoch <= E.epoch).length, sha256: sha256(Buffer.from(text)) });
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

export function validate({ list, listSha256, records, files, pilot, code, winMin, her = null, carries = null, branches = null, tria = TRIA_SHA256 }) {
  const problems = [];
  let n = 0;
  if (!/^[0-9a-f]{8}$/.test(String(code))) return { problems: ['the computation\'s commit is not 8 hex digits'], n };
  if (!Number.isSafeInteger(winMin) || winMin < 1 || winMin > 16) return { problems: ['no window rule'], n };
  if (listSha256 !== LIST_SHA256) return { problems: ['the list read is not the note\'s (its SHA-256)'], n };
  const ids = branches ?? list.branches.map((b) => b.id);
  const names = new Set(ids.map((id) => `${id}.jsonl.gz`));
  for (const f of files) if (!names.has(f)) problems.push(`a file in the records' folder that is not of the branches: ${f}`);
  for (const id of ids) {
    const b = list.branches.find((z) => z.id === id);
    if (!b) { problems.push(`${id}: not in the list`); continue; }
    const L = records.get(b.id);
    if (!L) { problems.push(`${b.id}: no record`); continue; }
    const S = L[0], Z = L.at(-1), pf = pilot.get(b.id);
    const bad = [];
    if (pf && pf.sha256 !== b.recordSha256) { problems.push(`${b.id}: the pilot record read is not the list's (its SHA-256)`); continue; }
    if (S?.type !== 'start' || Z?.type !== 'end' || !pf) { problems.push(`${b.id}: no start or end line, or no pilot record`); continue; }
    const [W, Hh] = pf.size, nn = W * Hh, radius = pf.radius;
    if (S.branch !== b.id || String(S.world) !== String(b.world) || S.soup !== b.soup || S.list !== LIST_SHA256 || S.code !== code || S.start !== b.start || S.end !== b.end) bad.push('the start line is not of the list\'s branch, of its list or of the computation\'s commit');
    if (typeof S.node !== 'string' || !/^v\d+\.\d+\.\d+$/.test(S.node)) bad.push('the start line has no Node version');
    if (S.capture !== b.captureSha256) bad.push('the start line does not carry the SHA-256 of the list\'s start capture');
    if (S.record !== b.recordSha256) bad.push('the start line does not carry the SHA-256 of the list\'s pilot record');
    if (S.tria !== tria) bad.push('the start line does not carry the SHA-256 of the closing note\'s tria.json');
    if (S.seed !== pf.seed || JSON.stringify(S.size) !== JSON.stringify(pf.size) || S.radius !== pf.radius) bad.push('the seed, the size or the radius is not the pilot\'s');
    if (JSON.stringify(S.rules) !== JSON.stringify(rules(winMin))) bad.push('the rules are not the note\'s, with its window rule');
    if (JSON.stringify(S.censuses) !== JSON.stringify(b.censuses.map((c) => ({ epoch: c.epoch, w0: c.w0 })))) bad.push('the censuses are not the list\'s');
    const wanted = new Set(); for (const c of b.censuses) for (let e = c.w0; e <= c.epoch; e += STEP) wanted.add(e);
    if (Z.branch !== b.id || Z.measuresChecked !== pf.measures || Z.fingerprint !== pf.fingerprint || Z.checkpoints !== wanted.size || !isN(Z.replays) || Z.replays < 1 || !isN(Z.heritabilityTests) || Z.heritabilityTests < 1)
      bad.push('the end line does not check the pilot\'s measures and fingerprint, or the checkpoints');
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
        const program = y.programs?.[y.cells.indexOf(x.cell)] ?? null;
        const p = start === c.w0 ? (ch?.end === 'older' && ch.hops?.length === 0 && ch.cell === x.cell && ch.epoch === c.w0 && ch.recombined === 0 && ch.moved === 0 && ch.moves === 0 ? [] : ['a chain that starts at the window\'s start is not older, with no bytes moved and no moves'])
          : chainProblems(ch, { cell: x.cell, start, w0: c.w0, n: nn, W, radius, her, carries, ix, dominant, program, winMin });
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

// One chain's check, for the producer-to-validator tests of prova3.mjs (chains made by cadena5.mjs on synthetic histories, with their
// states from withStates): checkChain(ch, { cell, start, w0, n, W, radius, her, carries, ix, dominant, program, winMin }) -> problems
export { chainProblems as checkChain };

// The budget's sample records (mostra.mjs): one window's census record and the chains of a random sample of its acquisitions. It fails
// closed, as validate(). validateSample({ list, listSha256, sample, census, censusSha256, pilot, code, winMin, her, carries, pick, tria })
// -> { problems, n }: sample and census, the parsed lines of the two records; censusSha256, the SHA-256 of the census record as read; pick,
// eines/tria.mjs's pick (the draw is made again from the seed and the census's acquisitions). Checked: the sources on the start line (the
// list, the pilot record and the start capture with the list's SHA-256, the census record's, the closing note's tria.json, the rules with
// the window rule, the computation's commit); the census record complete and of the same window; the acquisitions drawn, the draw made
// again; one chain line per acquisition drawn, in order, its head the census's acquisition (the bytes after it heritable by the census's
// test and the bytes before not), and its chain checked as a chain of validate() is, from the acquisition's phase, with both bounds of
// AU2-264; the end line with the pilot's measures and fingerprint and the window's checkpoints.
export function validateSample({ list, listSha256, sample, census, censusSha256, pilot, code, winMin, her, carries, pick, tria = TRIA_SHA256, test = false }) {
  const problems = [];
  let n = 0;
  if (listSha256 !== LIST_SHA256) return { problems: ['the list read is not the note\'s (its SHA-256)'], n };
  const S = sample?.[0], Z = sample?.at(-1), CS = census?.[0], CE = census?.at(-1);
  if (S?.type !== 'start' || Z?.type !== 'end' || CS?.type !== 'start' || CE?.type !== 'end') return { problems: ['no start or end line in the sample or census record'], n };
  const b = list.branches.find((z) => z.id === S.branch), c = b?.censuses.find((z) => z.epoch === S.census), pf = pilot.get(S.branch);
  if (!b || !c || !pf) return { problems: ['the sample is not of a window of the list, or no pilot record'], n };
  if (pf.sha256 !== b.recordSha256) return { problems: ['the pilot record read is not the list\'s (its SHA-256)'], n };
  if (sample.some((l) => l.type === 'fail') || census.some((l) => l.type === 'fail')) problems.push('a fail line');
  if (S.list !== LIST_SHA256 || S.code !== code || S.w0 !== c.w0 || S.record !== b.recordSha256 || S.capture !== b.captureSha256 || typeof S.node !== 'string' || !/^v\d+\.\d+\.\d+$/.test(S.node)) problems.push('the start line is not of the list\'s branch, of its pilot record and capture, or of the computation\'s commit');
  if (S.censusRecord !== censusSha256) problems.push('the start line does not carry the SHA-256 of the census record read');
  if (S.tria !== tria) problems.push('the start line does not carry the SHA-256 of the closing note\'s tria.json');
  if (JSON.stringify(S.rules) !== JSON.stringify(rules(winMin))) problems.push('the rules are not the note\'s, with its window rule');
  // test: the runs before the note and the short test, with a census record limited to fewer epochs (never one of the note's)
  const complete = CS.limited === null && CE.limited === null && (CS.from ?? null) === null && (CE.stopped ?? null) === null && CE.end === c.epoch;
  if (S.test !== test || CS.branch !== S.branch || CS.census !== S.census || CS.w0 !== c.w0 || (!complete && !test) || CS.record !== b.recordSha256 || CS.capture !== b.captureSha256) problems.push('the census record is not complete, or not of the same window (or a test record where none is expected)');
  const acqs = census.filter((l) => l.type === 'acquisition');
  if (acqs.length !== CE.acquisitions || S.acquisitions !== acqs.length) problems.push('the acquisitions are not the census record\'s');
  if (!isN(S.k) || !isN(S.seed) || S.k > acqs.length || JSON.stringify(S.drawn) !== JSON.stringify(pick(S.seed, S.k, acqs.map((_, i) => i)))) return { problems: [...problems, 'the acquisitions drawn are not the draw made again from the seed'], n };
  // the order the chains run in: the draw's own (drawOrder), the same acquisitions as the draw
  if (!Array.isArray(S.order) || JSON.stringify(S.order) !== JSON.stringify(drawOrder(S.seed, S.k, acqs.map((_, i) => i))) || JSON.stringify([...S.order].sort((x, y) => x - y)) !== JSON.stringify(S.drawn)) return { problems: [...problems, 'the order of the chains is not the draw\'s, made again from the seed'], n };
  // the note's limit: no chain started after it ('stopped', the chains done); a sample stopped is valid but not complete
  if (!(S.hours > 0) || Z.hours !== S.hours || !(Z.stopped === null || (isN(Z.stopped) && Z.stopped < S.k && Z.stopped === Z.chains))) problems.push('the sample\'s limit: its hours, or the chains done when it stopped');
  const [W, H] = pf.size, nn = W * H, radius = pf.radius;
  if (JSON.stringify(S.size) !== JSON.stringify(pf.size) || S.radius !== radius) problems.push('the size or the radius is not the pilot\'s');
  let cps = 0; for (let e = c.w0; e <= c.epoch; e += STEP) cps++;
  const done = Z.stopped === null ? S.k : Z.stopped;
  if (Z.branch !== S.branch || Z.chains !== done || Z.measuresChecked !== pf.measures || Z.fingerprint !== pf.fingerprint || Z.checkpoints !== cps) problems.push('the end line does not check the pilot\'s measures and fingerprint, the checkpoints, or the chains done');
  const body = sample.slice(1, -1);
  if (body.length !== done || body.some((l, i) => l.type !== 'chain' || l.index !== S.order[i])) return { problems: [...problems, 'not one chain line per acquisition drawn (or per chain done before the limit), in the draw\'s order'], n };
  const ix = (() => {
    const { dominant, other } = c.earlier;
    if (!dominant.length && !other.length) return null;
    const x = new CarrierIndex();
    if (dominant.length) x.add(dominant.map(fromHex), 1);
    if (other.length) x.add(other.map(fromHex), 2);
    return x;
  })();
  for (const l of body) {
    const a = acqs[l.index];
    const bad = [];
    if (l.cell !== a.cell || l.epoch !== a.epoch || l.ph !== a.ph) bad.push('the head is not the census\'s acquisition');
    if (her && (!her(bytesOf(a.after)) || her(bytesOf(a.before)))) bad.push('the census\'s acquisition is not one by the census\'s test');
    if (!l.cost || !['seconds', 'replays', 'rawTests', 'heritabilityTests', 'rssMB'].every((k) => typeof l.cost[k] === 'number' && l.cost[k] >= 0)) bad.push('no cost');
    for (const q of chainProblems(l.chain, { cell: a.cell, start: a.epoch, startPh: a.ph, w0: c.w0, n: nn, W, radius, her, carries, ix, dominant: c.earlier.dominant.length > 0, program: a.after, winMin })) bad.push(q);
    for (const q of bad) problems.push(`${S.branch}, acquisition ${l.index} (cell ${a.cell} at ${a.epoch}${a.ph}): ${q}`);
    n++;
  }
  return { problems, n };
}
