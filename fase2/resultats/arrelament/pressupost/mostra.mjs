// The budget (exploratory; the note, README.md): step 2, the chains of a random sample of a window's acquisitions, for their cost.
//
//   node fase2/resultats/arrelament/pressupost/mostra.mjs ID CENSUS --k K --seed SEED [--hours H] [--census FILE] [--out FILE] [--test]
//
// ID and CENSUS: the window, as adquisicions.mjs. The census record (registres/ID-CENSUS.census.jsonl.gz, or --census) must be complete
// (its end line, not limited to fewer epochs) and of this window; its acquisitions, in the order of the record, are drawn from with
// eines/tria.mjs's pick(SEED, K, ...): the draw is fixed by the seed and the record, before any chain. From the branch's start capture and
// seed, the world again (../regla-corregida/mon2.mjs, as the counter note's cadenes.mjs does), with a checkpoint every 50 epochs inside the
// window; it fails, and writes nothing more, if any measure or the final fingerprint differs from the pilot's record. Then, for each
// acquisition drawn, in the order the draw picked them (comu.mjs's drawOrder, which sorted is pick's draw: the chains done before the
// limit are a random part of the sample): its cell must hold, at its phase, the bytes the census saved after it, heritable by the census's test, and
// the bytes saved before it at the phase before, not heritable; then its chain (the counter note's cadena5.mjs, as it is, with the closing
// note's window rule from tria.json and the lineages detected before the window's census as the earlier lineages), from the acquisition
// back to the window's start; and its cost: the seconds, the segments run again, the census tests, and the memory after it.
// The output (registres/ID-CENSUS.sample.jsonl.gz): a start line (the sources with their SHA-256, the census record's, the seed, K, the
// acquisitions drawn); one line per acquisition drawn, with its chain (the states of every step, cadena5.mjs's withStates) and its cost; an
// end line with the checks and the cost. --test: a census record limited to fewer epochs is accepted (the runs before the note and the
// short test), and the start line says so: such a record is never one of the note's. --hours H: the note's limit (SAMPLE_HOURS, comu.mjs,
// by default): no chain is started after H hours of the run (the world's and the chains'), and the end line says how many were done
// ('stopped'); a chain already started runs to its end. The record is written after every chain (a run stopped from outside keeps what it
// did, with no end line: not complete).
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { gzipSync, gunzipSync } from 'zlib';
import { performance } from 'perf_hooks';
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { shannonEntropy } from '../../../../fase1/soup.js';
import { fromHex } from '../../../inert.js';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { pick } from '../../../../eines/tria.mjs';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { ROOT, sha256 } from '../registre-copies/dades.mjs';
import { createWorld, createReplayer } from '../regla-corregida/mon2.mjs';
import { createHeritability, createHistory, createRawTest, createCarries, chain, withStates } from '../comptador/cadena5.mjs';
import { STEP, FOLLOW_RADIUS, rules, readTria, TRIA_SHA256 } from '../comptador/comu.mjs';
import { HERE, LIST, LIST_SHA256, SAMPLE_HOURS, drawOrder } from './comu.mjs';

const P = PROGRAM_SIZE;
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const [ID, CEN] = args;
const K = Number(opt('--k')), SEED = Number(opt('--seed'));
const HOURS = opt('--hours') === null ? SAMPLE_HOURS : Number(opt('--hours'));
const TEST = args.includes('--test');
const nOpts = 4 + ['--hours', '--census', '--out'].reduce((s, k) => s + (opt(k) !== null ? 2 : 0), 0) + (TEST ? 1 : 0);
if (!ID || !CEN || ID.startsWith('--') || !/^\d+$/.test(CEN) || args.length !== 2 + nOpts || !Number.isInteger(K) || K < 1 || !Number.isInteger(SEED) || SEED < 0 || !(HOURS > 0)) {
  console.error('usage: node mostra.mjs ID CENSUS --k K --seed SEED [--hours H] [--census FILE] [--out FILE] [--test]'); process.exit(2);
}
const T = readTria().winMin;
const censusFile = opt('--census') ?? join(ROOT, HERE, 'registres', `${ID}-${CEN}.census.jsonl.gz`);
const outFile = opt('--out') ?? join(ROOT, HERE, 'registres', `${ID}-${CEN}.sample.jsonl.gz`);
const listText = readFileSync(join(ROOT, LIST));
if (sha256(listText) !== LIST_SHA256) { console.error('mostra: the list is not entry 31\'s'); process.exit(2); }
const L = JSON.parse(listText.toString());
const br = L.branches.find((b) => b.id === ID);
const cen = br?.censuses.find((c) => c.epoch === Number(CEN));
if (!br || !cen) { console.error(`mostra: ${ID} has no census at ${CEN} in the list`); process.exit(2); }
const censusBytes = readFileSync(censusFile);
const C = gunzipSync(censusBytes).toString().trim().split('\n').map((l) => JSON.parse(l));
const CS = C[0], CE = C.at(-1);
const complete = CS.limited === null && CE.limited === null && (CS.from ?? null) === null && (CE.stopped ?? null) === null && CE.end === cen.epoch;
if (CS.type !== 'start' || CE.type !== 'end' || CS.branch !== ID || CS.census !== cen.epoch || CS.w0 !== cen.w0 || (!complete && !TEST)) {
  console.error('mostra: the census record is not complete, or not of this window'); process.exit(2);
}
const acqs = C.filter((l) => l.type === 'acquisition');
if (acqs.length !== CE.acquisitions) { console.error('mostra: the census record\'s acquisitions are not its end line\'s'); process.exit(2); }
if (K > acqs.length) { console.error(`mostra: K (${K}) is more than the window's acquisitions (${acqs.length})`); process.exit(2); }
const order = drawOrder(SEED, K, acqs.map((_, i) => i));
const drawn = pick(SEED, K, acqs.map((_, i) => i));
if (JSON.stringify([...order].sort((a, b) => a - b)) !== JSON.stringify(drawn)) { console.error('mostra: the draw\'s order is not pick\'s draw'); process.exit(2); }
mkdirSync(dirname(outFile), { recursive: true });
const lines = [];
const emit = (x) => lines.push(JSON.stringify(x));
const flush = () => writeFileSync(outFile, gzipSync(Buffer.from(lines.join('\n') + '\n'), { level: 9 }));
const fail = (why) => { emit({ type: 'fail', why }); flush(); console.error(`mostra ${ID}-${CEN}: ${why}`); process.exit(1); };
const hex = (a) => Buffer.from(a.buffer ?? a, a.byteOffset ?? 0, P).toString('hex');

// The pilot's record and the start capture (as cadenes.mjs)
const recText = readFileSync(join(ROOT, br.record));
if (sha256(recText) !== br.recordSha256) fail('the pilot record is not the list\'s');
const rec = recText.toString().trim().split('\n').map((l) => JSON.parse(l));
const S = rec[0], END = rec.at(-1);
const [Wd, Ht] = S.world;
const start = S.start, last = END.epoch, every = S.every, w0 = cen.w0;
const measures = new Map(rec.filter((l) => l.type === 'measure').map((l) => [l.epoch, l]));
const capture = readFileSync(join(ROOT, br.capture));
if (sha256(capture) !== br.captureSha256) fail('the start capture does not have the manifest\'s SHA-256');
const soup = new Uint8Array(capture);
emit({ type: 'start', branch: ID, world: br.world, soup: br.soup, census: cen.epoch, w0, code: codeVersion(), node: process.version, list: LIST_SHA256, record: sha256(recText),
  capture: sha256(capture), censusRecord: sha256(censusBytes), test: TEST, seed: SEED, k: K, hours: HOURS, acquisitions: acqs.length, drawn, order, tria: TRIA_SHA256, size: S.world, radius: S.radius, rules: rules(T) });

// The world again, with the checkpoints of the window (as cadenes.mjs)
const world = createWorld({ soup, width: Wd, height: Ht, radius: S.radius, mutation: S.mutation, seed: S.seed });
world.epoch = start;
const cps = new Map();
for (let e = w0; e <= cen.epoch; e += STEP) cps.set(e, null);
if (w0 % STEP !== 0 || cen.epoch % STEP !== 0) fail('the window does not start and end on multiples of the checkpoints\' spacing');
if (cps.has(start)) cps.set(start, world.checkpoint());
let ops = 0, runs = 0, checked = 0, rss = process.memoryUsage().rss;
const t0 = performance.now();
for (let epoch = start + 1; epoch <= last; epoch++) {
  const r = world.step();
  ops += r.ops; runs += r.runs;
  if (epoch % every === 0) {
    const m = measures.get(epoch);
    if (!m) fail(`no measure in the pilot record at ${epoch}`);
    const h0 = shannonEntropy(soup);
    if (h0 !== m.h0 || ops !== m.ops || runs !== m.runs) fail(`at ${epoch}, the world is not the pilot's`);
    checked++; ops = 0; runs = 0;
  }
  if (cps.has(epoch)) cps.set(epoch, world.checkpoint());
}
let hash = 0x811c9dc5;
for (let i = 0; i < soup.length; i++) hash = Math.imul(hash ^ soup[i], 0x01000193);
const fp = (hash >>> 0).toString(16);
if (fp !== END.fingerprint) fail(`the final fingerprint is not the pilot's (${fp} against ${END.fingerprint})`);
if ([...cps.values()].some((v) => !v)) fail('a checkpoint is missing');
const tRun = (performance.now() - t0) / 1000;
rss = Math.max(rss, process.memoryUsage().rss);

// The chains of the acquisitions drawn
const her = createHeritability();
const raw = createRawTest();
const carries = createCarries(raw);
const { replay: replay0, stats } = createReplayer(world, cps);
let peak = rss;
const replay = (cells, s, t) => { const out = replay0(cells, s, t); peak = Math.max(peak, process.memoryUsage().rss); return out; };
const h = createHistory({ replay, width: Wd, height: Ht, radius: FOLLOW_RADIUS, step: STEP });
const ix = (() => {
  const { dominant, other } = cen.earlier;
  if (!dominant.length && !other.length) return null;
  const x = new CarrierIndex();
  if (dominant.length) x.add(dominant.map(fromHex), 1);
  if (other.length) x.add(other.map(fromHex), 2);
  return x;
})();
const before = (e, ph) => (ph === 'I' ? { e, ph: 'M' } : { e: e - 1, ph: 'I' });
const t1 = performance.now();
let done = 0, stopped = null;
for (const i of order) {
  if ((performance.now() - t0) / 3600000 > HOURS) { stopped = done; break; }   // the note's limit: no chain is started after it
  const a = acqs[i];
  const tc = performance.now(), r0 = stats.replays, q0 = raw.tests(), h0 = her.tests();
  const nowS = h.state(a.cell, a.epoch, a.ph, w0), b = before(a.epoch, a.ph), prevS = h.state(a.cell, b.e, b.ph, w0);
  if (hex(nowS) !== a.after || hex(prevS) !== a.before) fail(`acquisition ${i} (cell ${a.cell} at ${a.epoch}${a.ph}): the world's bytes are not the census's`);
  if (!her(nowS) || her(prevS)) fail(`acquisition ${i} (cell ${a.cell} at ${a.epoch}${a.ph}): not an acquisition by the census's test`);
  const ch = withStates(h, chain(h, her, carries, { cell: a.cell, e: a.epoch, ph: a.ph }, w0, ix, { winMin: T }));
  peak = Math.max(peak, process.memoryUsage().rss);
  emit({ type: 'chain', index: i, cell: a.cell, epoch: a.epoch, ph: a.ph, chain: ch,
    cost: { seconds: (performance.now() - tc) / 1000, replays: stats.replays - r0, rawTests: raw.tests() - q0, heritabilityTests: her.tests() - h0, rssMB: Math.round(process.memoryUsage().rss / 1048576) } });
  flush();
  done++;
  console.log(`${new Date().toISOString()} ${ID}-${CEN}: chain ${done} of ${K}; ${((performance.now() - t1) / 1000).toFixed(0)} s of chains, ${stats.replays} segments run again, rss ${Math.round(process.memoryUsage().rss / 1048576)} MB`);
}
emit({ type: 'end', branch: ID, census: cen.epoch, chains: done, stopped, hours: HOURS, measuresChecked: checked, fingerprint: fp, checkpoints: cps.size, replays: stats.replays, replayedEpochs: stats.epochs,
  fetches: h.fetches(), heritabilityTests: her.tests(), rawTests: raw.tests(), carriesCalls: carries.calls(), secondsRun: tRun, secondsChains: (performance.now() - t1) / 1000,
  seconds: (performance.now() - t0) / 1000, rssPeakMB: Math.round(Math.max(peak, process.memoryUsage().rss) / 1048576) });
flush();
