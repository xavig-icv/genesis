// The budget (exploratory; the note, README.md): step 1, the census of every acquisition of one window, before any chain.
//
//   node fase2/resultats/arrelament/pressupost/adquisicions.mjs ID CENSUS [--from E] [--epochs N] [--hours H] [--cache N] [--out FILE]
//
// ID: a branch of the list (entry 31's, as the chains' notes); CENSUS: the epoch of one of its censuses, whose window (w0, CENSUS] is
// counted. From the branch's start capture and seed, the world's epochs exactly as sim.mjs does them (censa.mjs), up to the end of the
// pilot's record: it fails, and writes nothing more, if any measure or the final fingerprint differs from the pilot's record. Inside the
// window, every cell's heredity at both phases of every epoch (censa.mjs). --from E: the census starts at E (a multiple of 50 inside the
// window) instead of the window's start, and --epochs N: only the first N epochs from there are counted; both for the runs before the note
// and the short test only, and the start and end lines say so. --hours H: the note's limit (CENSUS_HOURS, comu.mjs, by default): when the
// census has taken more than H hours at the end of an epoch, it stops counting there (a status line at that epoch, and 'stopped' in the end
// line), and the world goes on to the pilot's end for its checks; such a record is not complete. --cache N: the census tests' cache is
// emptied when it holds N states (1,000,000 by default; the answers do not depend on it, only the cost: almost every state is new). The
// record is written at every status line (a run stopped from outside keeps what it had counted, with no end line: not complete).
// The output (registres/ID-CENSUS.census.jsonl.gz): a start line (the sources with their SHA-256, the window, the rules); a line 'w0' (the
// heritable cells at the window's start); a line 'status' at the window's start and every 50 epochs after it (each cell heritable or not,
// a bit per cell in base64: comprova-cens.mjs replays segments between two of them); one line per epoch (the cells whose bytes changed at each phase, the events of each kind, the
// census tests so far, the seconds); one line per acquisition and per loss (the cell, the epoch, the phase, the partner, the bytes changed,
// the bytes before and after, in hex); a line 'end' (the checks, the totals, the cost). The changes of a heritable cell are counted, by the
// number of bytes changed, not listed.
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { gzipSync } from 'zlib';
import { performance } from 'perf_hooks';
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { shannonEntropy } from '../../../../fase1/soup.js';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { ROOT, sha256 } from '../registre-copies/dades.mjs';
import { createHeritability } from '../comptador/cadena5.mjs';
import { createCensusWorld, createCensus } from './censa.mjs';
import { HERE, LIST, LIST_SHA256, CENSUS_RULES, STATUS_EVERY, CENSUS_HOURS, packStatus } from './comu.mjs';

const P = PROGRAM_SIZE;
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const [ID, CEN] = args;
const LIMIT = opt('--epochs') === null ? null : Number(opt('--epochs'));
const FROM = opt('--from') === null ? null : Number(opt('--from'));
const HOURS = opt('--hours') === null ? CENSUS_HOURS : Number(opt('--hours'));
const CACHE = opt('--cache') === null ? 1000000 : Number(opt('--cache'));
const nOpts = ['--epochs', '--from', '--hours', '--cache', '--out'].reduce((s, k) => s + (opt(k) !== null ? 2 : 0), 0);
if (!ID || !CEN || ID.startsWith('--') || args.length !== 2 + nOpts || !/^\d+$/.test(CEN) || (LIMIT !== null && !(Number.isInteger(LIMIT) && LIMIT > 0))
  || (FROM !== null && !Number.isInteger(FROM)) || !(HOURS > 0) || !(Number.isInteger(CACHE) && CACHE > 0)) {
  console.error('usage: node adquisicions.mjs ID CENSUS [--from E] [--epochs N] [--hours H] [--cache N] [--out FILE]'); process.exit(2);
}
const outFile = opt('--out') ?? join(ROOT, HERE, 'registres', `${ID}-${CEN}.census.jsonl.gz`);
const listText = readFileSync(join(ROOT, LIST));
if (sha256(listText) !== LIST_SHA256) { console.error('adquisicions: the list is not entry 31\'s'); process.exit(2); }
const L = JSON.parse(listText.toString());
const br = L.branches.find((b) => b.id === ID);
if (!br) { console.error(`adquisicions: ${ID} is not in the list`); process.exit(2); }
const cen = br.censuses.find((c) => c.epoch === Number(CEN));
if (!cen) { console.error(`adquisicions: ${ID} has no census at ${CEN}`); process.exit(2); }
mkdirSync(dirname(outFile), { recursive: true });
const lines = [];
const emit = (x) => lines.push(JSON.stringify(x));
const flush = () => writeFileSync(outFile, gzipSync(Buffer.from(lines.join('\n') + '\n'), { level: 9 }));
const fail = (why) => { emit({ type: 'fail', why }); flush(); console.error(`adquisicions ${ID}-${CEN}: ${why}`); process.exit(1); };
const hex = (a) => Buffer.from(a.buffer, a.byteOffset, P).toString('hex');

// The pilot's record: the parameters of the world, the measures and the end
const recText = readFileSync(join(ROOT, br.record));
if (sha256(recText) !== br.recordSha256) fail('the pilot record is not the list\'s');
const rec = recText.toString().trim().split('\n').map((l) => JSON.parse(l));
const S = rec[0], END = rec.at(-1);
if (S.rng !== 'v2' || S.mixing !== 0 || S.diffusion !== 0 || S.flow !== 0 || S.renewal !== 0 || !Array.isArray(S.world)) fail('the branch is not a quiet 2D world with rng v2');
if (S.start !== br.start || END.epoch !== br.end || S.from !== br.capture) fail('the pilot record is not of the list\'s branch');
const [Wd, Ht] = S.world;
const n = Wd * Ht, every = S.every, start = S.start, last = END.epoch;
const w0 = FROM ?? cen.w0;   // where the census starts: the window's start, but with --from
let wEnd = LIMIT === null ? cen.epoch : Math.min(cen.epoch, w0 + LIMIT);
const planned = wEnd;
if (cen.w0 < start || cen.epoch > last) fail('the window is not inside the branch');
if (FROM !== null && (FROM < cen.w0 || FROM >= cen.epoch || (FROM - cen.w0) % STATUS_EVERY !== 0)) fail(`--from ${FROM} is not a multiple of ${STATUS_EVERY} epochs inside the window`);
const measures = new Map(rec.filter((l) => l.type === 'measure').map((l) => [l.epoch, l]));
const capture = readFileSync(join(ROOT, br.capture));
if (sha256(capture) !== br.captureSha256) fail('the start capture does not have the manifest\'s SHA-256');
const soup = new Uint8Array(capture);
if (soup.length !== n * P) fail('the start capture is not of this world');
emit({ type: 'start', branch: ID, world: br.world, soup: br.soup, census: cen.epoch, w0: cen.w0, from: FROM, end: planned, limited: LIMIT, hours: HOURS, code: codeVersion(), node: process.version,
  list: LIST_SHA256, record: sha256(recText), capture: sha256(capture), seed: S.seed, size: S.world, radius: S.radius, rules: CENSUS_RULES, cache: CACHE, statusEvery: STATUS_EVERY });

// The heredity test, timed (the census's cost is the world's and the tests')
const her0 = createHeritability();
let tTests = 0, sinceClear = 0, clears = 0;
const her = (bytes) => {
  const k = her0.tests(); const t = performance.now(); const v = her0(bytes);
  if (her0.tests() !== k) { tTests += performance.now() - t; if (++sinceClear >= CACHE) { her0.clear(); sinceClear = 0; clears++; } }
  return v;
};

const world = createCensusWorld({ soup, width: Wd, height: Ht, radius: S.radius, mutation: S.mutation, seed: S.seed });
world.epoch = start;
const hist = new Array(P + 1).fill(0);   // the changes of a heritable cell, by the number of bytes changed
let census = null, ops = 0, runs = 0, checked = 0, rss = process.memoryUsage().rss, events = 0;
const t0 = performance.now();
let tWindow = 0, tW0 = 0, tCensus0 = null, stopped = null;
const onEvent = (ev) => {
  if (ev.kind === 'change') { hist[ev.changed]++; return; }
  events++;
  emit({ type: ev.kind, cell: ev.cell, epoch: ev.epoch, ph: ev.ph, partner: ev.partner, changed: ev.changed, before: hex(ev.before), after: hex(ev.after) });
};
if (w0 === start) {
  const t = performance.now();
  tCensus0 = t;
  census = createCensus({ soup, n, her, onEvent });
  tW0 = (performance.now() - t) / 1000;
  emit({ type: 'w0', epoch: w0, heritable: census.stats.heritableAtStart, tests: her0.tests(), seconds: tW0 });
  emit({ type: 'status', epoch: w0, ...packStatus(census.status) });
  flush();
}
for (let epoch = start + 1; epoch <= last; epoch++) {
  const inWindow = census && epoch <= wEnd;
  const te = performance.now(), tt = tTests;
  const s0 = inWindow ? { ...census.stats } : null;
  const r = world.step(inWindow ? census : null);
  ops += r.ops; runs += r.runs;
  if (inWindow) {
    const d = (k) => census.stats[k] - s0[k];
    emit({ type: 'epoch', epoch, mutated: d('mutatedCells'), changedM: d('changedAtM'), changedI: d('changedAtI'), acqM: d('acqM'), acqI: d('acqI'), lossM: d('lossM'),
      lossI: d('lossI'), changeM: d('changeM'), changeI: d('changeI'), tests: her0.tests(), seconds: (performance.now() - te) / 1000, testSeconds: (tTests - tt) / 1000 });
    tWindow += (performance.now() - te) / 1000;
    if (epoch < wEnd && (performance.now() - tCensus0) / 3600000 > HOURS) { stopped = epoch; wEnd = epoch; }   // the note's limit
    if ((epoch - w0) % STATUS_EVERY === 0 || epoch === wEnd) { emit({ type: 'status', epoch, ...packStatus(census.status) }); flush(); }
  }
  if (epoch % every === 0) {
    const m = measures.get(epoch);
    if (!m) fail(`no measure in the pilot record at ${epoch}`);
    const h0 = shannonEntropy(soup);
    if (h0 !== m.h0 || ops !== m.ops || runs !== m.runs) fail(`at ${epoch}, the world is not the pilot's (H0 ${h0} against ${m.h0}, operations ${ops} against ${m.ops}, runs ${runs} against ${m.runs})`);
    checked++; ops = 0; runs = 0;
    rss = Math.max(rss, process.memoryUsage().rss);
  }
  if (epoch === w0) {
    const t = performance.now();
    tCensus0 = t;
    census = createCensus({ soup, n, her, onEvent });
    tW0 = (performance.now() - t) / 1000;
    emit({ type: 'w0', epoch: w0, heritable: census.stats.heritableAtStart, tests: her0.tests(), seconds: tW0 });
    emit({ type: 'status', epoch: w0, ...packStatus(census.status) });
    flush();
    rss = Math.max(rss, process.memoryUsage().rss);
  }
  if (inWindow && epoch === wEnd) { rss = Math.max(rss, process.memoryUsage().rss); flush(); }
}
let hash = 0x811c9dc5;
for (let i = 0; i < soup.length; i++) hash = Math.imul(hash ^ soup[i], 0x01000193);
const fp = (hash >>> 0).toString(16);
if (fp !== END.fingerprint) fail(`the final fingerprint is not the pilot's (${fp} against ${END.fingerprint})`);
const st = census.stats;
emit({ type: 'end', branch: ID, census: cen.epoch, w0: cen.w0, from: FROM, end: wEnd, limited: LIMIT, stopped, hours: HOURS, measuresChecked: checked, fingerprint: fp, epochs: st.epochs,
  heritableAtStart: st.heritableAtStart, mutatedCells: st.mutatedCells, changedAtM: st.changedAtM, changedAtI: st.changedAtI,
  acquisitions: st.acquisitions, acqM: st.acqM, acqI: st.acqI, losses: st.losses, lossM: st.lossM, lossI: st.lossI, changes: st.changes, changeM: st.changeM, changeI: st.changeI,
  changesByBytes: hist, eventLines: events, heritabilityTests: her0.tests(), cacheClears: clears, secondsW0: tW0, secondsWindow: tWindow, secondsTests: tTests / 1000,
  seconds: (performance.now() - t0) / 1000, rssPeakMB: Math.round(Math.max(rss, process.memoryUsage().rss) / 1048576) });
flush();
console.log(`${new Date().toISOString()} ${ID}-${CEN}: ${st.epochs} epochs counted; ${her0.tests()} census tests; ${((performance.now() - t0) / 1000).toFixed(0)} s`);
