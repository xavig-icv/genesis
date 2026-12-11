// The budget (exploratory; the note, README.md): the check of a census record (adquisicions.mjs), by other means than the ones that made it.
//
//   node fase2/resultats/arrelament/pressupost/comprova-cens.mjs FILE (--segments N --seed SEED | --segment S)
//
// It fails closed: any problem makes it say so and end with exit code 1. What it checks:
//  1. the record: the start and end lines, of a branch and a census of the list, with the SHA-256 of the pilot record and of the start
//     capture that the list gives; the epochs' lines one per epoch counted (from the window's start, or --from's epoch, to its end, or to
//     where the note's limit stopped it, which the end line says), with sums equal to the end line's; one event line per
//     acquisition and per loss; each status line's count of heritable cells equal to the last one's plus the acquisitions and minus the
//     losses in between (a change does not touch it);
//  2. every event, made again by the census's test on its own (a fresh cache): an acquisition's bytes before are not heritable and after are;
//     a loss's, the other way round; the bytes changed are the ones that differ; a partner at an interaction, none at the mutations;
//  3. the completeness, on whole segments between two status lines (S, S + 50]: the world run again by the chains' world
//     (../regla-corregida/mon2.mjs, as it is: the records it gives for every cell, with the bytes before the mutations, after them and after
//     the interaction), from the status the census saved at S, with every cell whose bytes changed at a phase tested by the census's test on
//     its own; the events and the cells changed at each phase must be the census's, one by one, and the status at S + 50 the one it saved.
//     --segments N --seed SEED: N segments of the window drawn with eines/tria.mjs's pick (the note fixes N and the seed); --segment S: that
//     one (the runs before the note).
import { readFileSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { pick } from '../../../../eines/tria.mjs';
import { ROOT, sha256 } from '../registre-copies/dades.mjs';
import { createWorld } from '../regla-corregida/mon2.mjs';
import { createHeritability } from '../comptador/cadena5.mjs';
import { LIST, LIST_SHA256, STATUS_EVERY, unpackStatus } from './comu.mjs';

const P = PROGRAM_SIZE;
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const FILE = args[0];
const NSEG = opt('--segments') === null ? null : Number(opt('--segments')), SEED = opt('--seed') === null ? null : Number(opt('--seed'));
const ONE = opt('--segment') === null ? null : Number(opt('--segment'));
const okArgs = FILE && !FILE.startsWith('--') && ((NSEG !== null && SEED !== null && ONE === null && args.length === 5 && Number.isInteger(NSEG) && NSEG >= 0 && Number.isInteger(SEED))
  || (ONE !== null && NSEG === null && SEED === null && args.length === 3 && Number.isInteger(ONE)));
if (!okArgs) { console.error('usage: node comprova-cens.mjs FILE (--segments N --seed SEED | --segment S)'); process.exit(2); }
const problems = [];
const bad = (why) => problems.push(why);
const out = (s) => console.log(s);
const hex = (a) => Buffer.from(a.buffer, a.byteOffset, P).toString('hex');
const bytesOf = (s) => Uint8Array.from(s.match(/../g), (x) => parseInt(x, 16));
out(`The budget: the check of a census record (exploratory). The code: ${codeVersion()}, ${process.version}. The record: ${FILE.split(/[\\/]/).pop()}.`);

// 1. The record
const C = gunzipSync(readFileSync(FILE)).toString().trim().split('\n').map((l) => JSON.parse(l));
const S0 = C[0], E = C.at(-1);
const listText = readFileSync(join(ROOT, LIST));
const list = JSON.parse(listText.toString());
const br = list.branches.find((b) => b.id === S0.branch), cen = br?.censuses.find((c) => c.epoch === S0.census);
const stop = (why) => { out(`   NOT VALID: ${why}`); process.exit(1); };
if (sha256(listText) !== LIST_SHA256) stop('the list is not entry 31\'s');
if (S0.type !== 'start' || E.type !== 'end' || !br || !cen) stop('no start or end line, or not a window of the list');
if (S0.list !== LIST_SHA256 || S0.record !== br.recordSha256 || S0.capture !== br.captureSha256 || S0.w0 !== cen.w0 || E.w0 !== cen.w0 || E.census !== cen.epoch || E.from !== S0.from) stop('the start or end line is not of the list\'s branch and window');
if ((E.stopped ?? null) === null ? E.end !== S0.end : !(Number.isInteger(E.stopped) && E.end === E.stopped && E.stopped < S0.end)) stop('the end line\'s end is not the planned one, nor where the note\'s limit stopped it');
if (C.some((l) => l.type === 'fail')) stop('a fail line');
const w0 = S0.from ?? cen.w0, wEnd = E.end;   // what was counted
const epochs = C.filter((l) => l.type === 'epoch'), events = C.filter((l) => l.type === 'acquisition' || l.type === 'loss'), status = C.filter((l) => l.type === 'status');
out(`\n1. The record: ${br.id}, the window (${cen.w0}, ${cen.epoch}]${w0 !== cen.w0 || wEnd !== cen.epoch ? `, counted in (${w0}, ${wEnd}] only${(E.stopped ?? null) !== null ? ' (stopped by the note\'s limit)' : ''}` : ''}; ${epochs.length} epochs, ${events.length} acquisitions and losses, ${status.length} status lines`);
if (epochs.length !== wEnd - w0 || epochs.some((l, i) => l.epoch !== w0 + 1 + i)) bad('not one epoch line per epoch of the window');
const sum = (k) => epochs.reduce((s, l) => s + l[k], 0);
for (const [k, e] of [['changedM', 'changedAtM'], ['changedI', 'changedAtI'], ['acqM', 'acqM'], ['acqI', 'acqI'], ['lossM', 'lossM'], ['lossI', 'lossI'], ['changeM', 'changeM'], ['changeI', 'changeI']]) if (sum(k) !== E[e]) bad(`the epochs' ${k} do not add up to the end line's`);
if (E.acquisitions !== E.acqM + E.acqI || E.losses !== E.lossM + E.lossI || E.changes !== E.changeM + E.changeI) bad('the end line\'s totals are not its parts\'');
if (events.filter((l) => l.type === 'acquisition').length !== E.acquisitions || events.filter((l) => l.type === 'loss').length !== E.losses) bad('not one line per acquisition and per loss');
if (E.changesByBytes.reduce((s, x) => s + x, 0) !== E.changes || E.changesByBytes[0] !== 0) bad('the changes by bytes changed do not add up to the changes');
for (const l of epochs) {
  const ev = events.filter((x) => x.epoch === l.epoch);
  for (const [k, t, ph] of [['acqM', 'acquisition', 'M'], ['acqI', 'acquisition', 'I'], ['lossM', 'loss', 'M'], ['lossI', 'loss', 'I']]) if (ev.filter((x) => x.type === t && x.ph === ph).length !== l[k]) { bad(`epoch ${l.epoch}: its ${k} is not its event lines'`); break; }
}
const wantStatus = [w0]; for (let e = w0 + STATUS_EVERY; e <= wEnd; e += STATUS_EVERY) wantStatus.push(e); if (wantStatus.at(-1) !== wEnd) wantStatus.push(wEnd);
if (JSON.stringify(status.map((l) => l.epoch)) !== JSON.stringify(wantStatus)) bad('the status lines are not at the window\'s start, every 50 epochs and at its end');
const [Wd, Ht] = S0.size, N = Wd * Ht;
let prevSt = null;
for (const l of status) {
  const st = unpackStatus(l.bits, N);
  const count = st.reduce((s, x) => s + x, 0);
  if (count !== l.heritable) bad(`the status at ${l.epoch}: its count is not its bits'`);
  if (prevSt) {
    const between = events.filter((x) => x.epoch > prevSt.epoch && x.epoch <= l.epoch);
    const want = prevSt.heritable + between.filter((x) => x.type === 'acquisition').length - between.filter((x) => x.type === 'loss').length;
    if (want !== l.heritable) bad(`the status at ${l.epoch}: not the last one's count plus the acquisitions and minus the losses`);
  }
  prevSt = l;
}
const w0line = C.find((l) => l.type === 'w0');
if (!w0line || w0line.heritable !== status[0]?.heritable || E.heritableAtStart !== w0line.heritable) bad('the window\'s start: the w0 line, its status and the end line disagree');
out(problems.length ? `   problems: ${problems.join(' | ')}` : '   the lines agree with each other');

// 2. Every event made again
const her = createHeritability();
let evBad = 0;
for (const x of events) {
  const b = bytesOf(x.before), a = bytesOf(x.after);
  let k = 0; for (let j = 0; j < P; j++) if (b[j] !== a[j]) k++;
  const hb = her(b), ha = her(a);
  const okKind = x.type === 'acquisition' ? !hb && ha : hb && !ha;
  const okPartner = x.ph === 'M' ? x.partner === -1 : Number.isInteger(x.partner) && x.partner >= 0 && x.partner < N;
  if (!okKind || k !== x.changed || k === 0 || !okPartner || x.epoch <= w0 || x.epoch > wEnd) { evBad++; if (evBad <= 5) bad(`the ${x.type} of cell ${x.cell} at ${x.epoch}${x.ph}: not what the census's test and its bytes say`); }
}
out(`\n2. Every event made again by the census's test (a fresh cache): ${events.length - evBad} of ${events.length} as the record says`);

// 3. The completeness, on whole segments
const segs = [];
for (let s = w0; s + STATUS_EVERY <= wEnd; s += STATUS_EVERY) segs.push(s);
const chosen = ONE !== null ? (segs.includes(ONE) ? [ONE] : null) : pick(SEED, Math.min(NSEG, segs.length), segs);
if (!chosen) stop(`no whole segment of the record starts at ${ONE}`);
out(`\n3. The completeness on whole segments (S, S + ${STATUS_EVERY}]: ${chosen.length ? chosen.join(', ') : 'none'}${ONE === null ? ` (drawn with the seed ${SEED} from ${segs.length})` : ''}`);
if (chosen.length) {
  const recText = readFileSync(join(ROOT, br.record));
  if (sha256(recText) !== br.recordSha256) stop('the pilot record is not the list\'s');
  const R = recText.toString().trim().split('\n').map((l) => JSON.parse(l));
  const RS = R[0];
  const capture = readFileSync(join(ROOT, br.capture));
  if (sha256(capture) !== br.captureSha256) stop('the start capture is not the list\'s');
  const soup = new Uint8Array(capture);
  const world = createWorld({ soup, width: Wd, height: Ht, radius: RS.radius, mutation: RS.mutation, seed: RS.seed });
  world.epoch = RS.start;
  const all = new Uint8Array(N).fill(1);
  const her2 = createHeritability();
  for (const s of chosen) {
    while (world.epoch < s) world.step();
    const st = unpackStatus(status.find((l) => l.epoch === s).bits, N);
    const mine = [];
    const counts = [];
    for (let e = s + 1; e <= s + STATUS_EVERY; e++) {
      const { records } = world.step(all);
      let cM = 0, cI = 0, chM = 0, chI = 0;
      for (let c = 0; c < N; c++) {
        const r = records.get(c);
        for (const [ph, b, a] of [['M', r.A, r.M], ['I', r.M, r.I]]) {
          let k = 0; for (let j = 0; j < P; j++) if (b[j] !== a[j]) k++;
          if (!k) continue;
          if (ph === 'M') cM++; else cI++;
          const was = st[c], is = her2(a) ? 1 : 0;
          if (!was && is) mine.push({ type: 'acquisition', cell: c, epoch: e, ph, partner: ph === 'M' ? -1 : r.partner, changed: k, before: hex(b), after: hex(a) });
          else if (was && !is) mine.push({ type: 'loss', cell: c, epoch: e, ph, partner: ph === 'M' ? -1 : r.partner, changed: k, before: hex(b), after: hex(a) });
          else if (was && is) { if (ph === 'M') chM++; else chI++; }
          st[c] = is;
        }
      }
      counts.push({ epoch: e, changedM: cM, changedI: cI, changeM: chM, changeI: chI });
    }
    const key = (x) => `${x.epoch}:${x.ph}:${x.cell}:${x.type}:${x.partner}:${x.changed}:${x.before}:${x.after}`;
    const theirs = new Set(events.filter((x) => x.epoch > s && x.epoch <= s + STATUS_EVERY).map(key));
    const ours = new Set(mine.map(key));
    const missing = [...theirs].filter((k) => !ours.has(k)).length, extra = [...ours].filter((k) => !theirs.has(k)).length;
    let cBad = 0;
    for (const c of counts) { const l = epochs.find((x) => x.epoch === c.epoch); if (!l || l.changedM !== c.changedM || l.changedI !== c.changedI || l.changeM !== c.changeM || l.changeI !== c.changeI) cBad++; }
    const endSt = unpackStatus(status.find((l) => l.epoch === s + STATUS_EVERY).bits, N);
    let stBad = 0; for (let c = 0; c < N; c++) if (endSt[c] !== st[c]) stBad++;
    if (missing || extra || cBad || stBad) bad(`segment (${s}, ${s + STATUS_EVERY}]: ${missing} of the record's events not found, ${extra} found that the record does not have, ${cBad} epochs with other counts, ${stBad} cells with another status at the end`);
    out(`   (${s}, ${s + STATUS_EVERY}]: ${ours.size} events (${mine.filter((x) => x.type === 'acquisition').length} acquisitions, ${mine.filter((x) => x.type === 'loss').length} losses), the record's ${theirs.size}: ${missing || extra ? `${missing} missing, ${extra} more` : 'the same, one by one'}; the cells changed at each phase and the changes of heritable cells, ${cBad ? `${cBad} epochs differ` : 'the same at every epoch'}; the status at the end, ${stBad ? `${stBad} cells differ` : 'the same'} (${her2.tests()} census tests so far)`);
  }
}
out(problems.length ? `\nNOT VALID: ${problems.length} problems` : '\nvalid');
process.exit(problems.length ? 1 : 0);
