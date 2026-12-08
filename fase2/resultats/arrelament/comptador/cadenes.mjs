// The counter (exploratory; the note, README.md): one branch, again, and the chains of its failed appearances' cells, with the instrument
// of this note (cadena5.mjs: the closing note's, with the two counts of a walk) and the closing note's window rule (../tancament/tria.json,
// checked against its SHA-256). As entry 32's cadenes.mjs (../herencia/), with three changes: the chains of cadena5.mjs with the window
// rule; the states saved on the end 'made at the copy' too (withStates, cadena5.mjs); and the start line carries the SHA-256 of the pilot
// record and of the start capture as read here, from their bytes (AU2-250, auditor 2 at audit 50), with the window rule and its source.
//
//   node fase2/resultats/arrelament/comptador/cadenes.mjs ID [--out FILE]
//
// From the branch's start capture and seed, the world's epochs exactly as sim.mjs does them (../regla-corregida/mon2.mjs, as it is; the
// simulator is not touched), up to the end of the pilot's record, keeping a checkpoint every 50 epochs inside each window. It fails, and
// writes nothing more, if any measure or the final fingerprint differs from the pilot's record, if an appearance's cells do not hold its
// programs at its census or are not heritable there by the census's test, or if a segment run again does not end in its checkpoint. Then,
// for every cell of every appearance, its chain; and for each reference lineage of the census, the chains of its cells at its first census,
// one after another, until one reaches a birth or an earlier lineage. The memory is sampled after every segment run again (the peak, while
// the chains are made: auditor 1's N-4 at audit 48).
// The output (registres/ID.jsonl.gz): a start line; per census, its appearances and its reference lineages, each cell with its chain (at
// each hop and at a birth or an assembled end, the states before and after the step); an end line with the checks and the cost. The
// record is written after each census too (a run stopped at the note's limit keeps what it did, with no end line); on the console, one
// line after each appearance and reference lineage, with the cost so far (no class, end or chain).
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { gzipSync } from 'zlib';
import { PROGRAM_SIZE } from '../../../../fase1/bff.js';
import { shannonEntropy } from '../../../../fase1/soup.js';
import { fromHex } from '../../../inert.js';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { ROOT, sha256 } from '../registre-copies/dades.mjs';
import { createWorld, createReplayer } from '../regla-corregida/mon2.mjs';
import { createHeritability, createHistory, createRawTest, createCarries, chain, withStates as withStates5 } from './cadena5.mjs';
import { HERE, LIST, LIST_SHA256, STEP, FOLLOW_RADIUS, rules, readTria, TRIA_SHA256 } from './comu.mjs';

const P = PROGRAM_SIZE;
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const ID = args[0];
const outFile = opt('--out') ?? join(ROOT, HERE, 'registres', `${ID}.jsonl.gz`);
if (!ID || ID.startsWith('--') || args.length !== (opt('--out') ? 3 : 1)) { console.error('usage: node cadenes.mjs ID [--out FILE]'); process.exit(2); }
const T = readTria().winMin;   // the closing note's rule (it throws if tria.json is not that file)
const listText = readFileSync(join(ROOT, LIST));
if (sha256(listText) !== LIST_SHA256) { console.error('cadenes: the list is not entry 31\'s'); process.exit(2); }
const L = JSON.parse(listText.toString());
const br = L.branches.find((b) => b.id === ID);
if (!br) { console.error(`cadenes: ${ID} is not in the list`); process.exit(2); }
mkdirSync(dirname(outFile), { recursive: true });
const lines = [];
const emit = (x) => lines.push(JSON.stringify(x));
const flush = () => writeFileSync(outFile, gzipSync(Buffer.from(lines.join('\n') + '\n'), { level: 9 }));
const fail = (why) => { emit({ type: 'fail', why }); flush(); console.error(`cadenes ${ID}: ${why}`); process.exit(1); };
const hex = (a) => Buffer.from(a).toString('hex');

// The pilot's record: the parameters of the world, the measures and the end
const recText = readFileSync(join(ROOT, br.record));
if (sha256(recText) !== br.recordSha256) fail('the pilot record is not the list\'s');
const rec = recText.toString().trim().split('\n').map((l) => JSON.parse(l));
const S = rec[0], END = rec.at(-1);
const [Wd, Ht] = S.world;
if (S.rng !== 'v2' || S.mixing !== 0 || S.diffusion !== 0 || S.flow !== 0 || S.renewal !== 0 || !Array.isArray(S.world)) fail('the branch is not a quiet 2D world with rng v2');
if (S.start !== br.start || END.epoch !== br.end || S.from !== br.capture) fail('the pilot record is not of the list\'s branch');
const n = Wd * Ht, every = S.every, start = S.start, last = END.epoch;
const measures = new Map(rec.filter((l) => l.type === 'measure').map((l) => [l.epoch, l]));
const capture = readFileSync(join(ROOT, br.capture));
if (sha256(capture) !== br.captureSha256) fail('the start capture does not have the manifest\'s SHA-256');
const soup = new Uint8Array(capture);
if (soup.length !== n * P) fail('the start capture is not of this world');
emit({ type: 'start', branch: ID, world: br.world, soup: br.soup, code: codeVersion(), node: process.version, list: LIST_SHA256, record: sha256(recText), capture: sha256(capture),
  tria: TRIA_SHA256, seed: S.seed, start, end: last, size: S.world, radius: S.radius, rules: rules(T), censuses: br.censuses.map((c) => ({ epoch: c.epoch, w0: c.w0 })) });

// The run, with the checkpoints of the windows
const world = createWorld({ soup, width: Wd, height: Ht, radius: S.radius, mutation: S.mutation, seed: S.seed });
world.epoch = start;
const wanted = new Set();
for (const c of br.censuses) for (let e = c.w0; e <= c.epoch; e += STEP) wanted.add(e);
if ([...wanted].some((e) => e % STEP !== 0)) fail('a window does not start on a multiple of the checkpoints\' spacing');
const cps = new Map();
if (wanted.has(start)) cps.set(start, world.checkpoint());
const holds = (epoch, cells, programs, what) => cells.forEach((cell, i) => {
  const prog = fromHex(programs[i]);
  for (let j = 0; j < P; j++) if (soup[cell * P + j] !== prog[j]) fail(`at ${epoch}, the cell ${cell} of ${what} does not hold its program`);
});
for (const c of br.censuses) for (const x of c.references.filter((z) => z.first === start)) holds(start, x.cells, x.programs, `the reference lineage ${x.id}`);
let ops = 0, runs = 0, checked = 0, rss = 0;
const t0 = Date.now();
for (let epoch = start + 1; epoch <= last; epoch++) {
  const r = world.step();
  ops += r.ops; runs += r.runs;
  if (epoch % every === 0) {
    const m = measures.get(epoch);
    if (!m) fail(`no measure in the pilot record at ${epoch}`);
    const h0 = shannonEntropy(soup);
    if (h0 !== m.h0 || ops !== m.ops || runs !== m.runs) fail(`at ${epoch}, the world is not the pilot's (H0 ${h0} against ${m.h0}, operations ${ops} against ${m.ops}, runs ${runs} against ${m.runs})`);
    checked++; ops = 0; runs = 0;
    rss = Math.max(rss, process.memoryUsage().rss);
  }
  if (wanted.has(epoch)) cps.set(epoch, world.checkpoint());
  for (const c of br.censuses.filter((x) => x.epoch === epoch)) for (const y of c.appearances) holds(epoch, y.cells, y.programs, y.id);
  for (const c of br.censuses) for (const x of c.references.filter((z) => z.first === epoch)) holds(epoch, x.cells, x.programs, `the reference lineage ${x.id}`);
}
let hash = 0x811c9dc5;
for (let i = 0; i < soup.length; i++) hash = Math.imul(hash ^ soup[i], 0x01000193);
const fp = (hash >>> 0).toString(16);
if (fp !== END.fingerprint) fail(`the final fingerprint is not the pilot's (${fp} against ${END.fingerprint})`);
if (cps.size !== wanted.size) fail('a checkpoint is missing');
const tRun = (Date.now() - t0) / 1000;

// The chains
const her = createHeritability();
const raw = createRawTest();
const carries = createCarries(raw);
const { replay: replay0, stats } = createReplayer(world, cps);
let peak = rss;
const replay = (cells, s, t) => { const out = replay0(cells, s, t); peak = Math.max(peak, process.memoryUsage().rss); return out; };
const h = createHistory({ replay, width: Wd, height: Ht, radius: FOLLOW_RADIUS, step: STEP });
// the states of each step (before and after, and the partner's before), for the evidence: on every hop, and on a birth, an assembled end
// and 'made at the copy' (cadena5.mjs)
const withStates = (ch) => withStates5(h, ch);
const indexOf = (dominant, other) => {
  if (!dominant.length && !other.length) return null;
  const ix = new CarrierIndex();
  if (dominant.length) ix.add(dominant.map(fromHex), 1);
  if (other.length) ix.add(other.map(fromHex), 2);
  return ix;
};
const t1 = Date.now();
// one line on the console after each appearance and reference lineage: what was done and the cost so far (no class, end or chain)
const progress = (what) => console.log(`${new Date().toISOString()} ${ID}: ${what} done; ${((Date.now() - t1) / 1000).toFixed(0)} s of chains, ${stats.replays} segments run again, ${raw.tests()} census tests of kept and inert bytes, rss ${Math.round(process.memoryUsage().rss / 1048576)} MB`);
for (const c of br.censuses) {
  const earlier = indexOf(c.earlier.dominant, c.earlier.other);
  for (const y of c.appearances) {
    const cells = [];
    for (const cell of y.cells) {
      if (!her(h.state(cell, c.epoch, 'I', c.w0))) fail(`${y.id}: the cell ${cell} is not heritable at ${c.epoch} by the census's test`);
      cells.push({ cell, chain: withStates(chain(h, her, carries, { cell, e: c.epoch, ph: 'I' }, c.w0, earlier, { winMin: T })) });
    }
    emit({ type: 'appearance', id: y.id, census: c.epoch, w0: c.w0, timeRule: y.timeRule, cells });
    progress(`${y.id}, ${cells.length} cells`);
  }
  for (const x of c.references) {
    const rx = indexOf(x.earlier, []);
    const cells = [];
    for (const cell of x.cells) {
      if (!her(h.state(cell, x.first, 'I', c.w0))) fail(`the cell ${cell} of the reference lineage ${x.id} is not heritable at ${x.first} by the census's test`);
      const ch = withStates(chain(h, her, carries, { cell, e: x.first, ph: 'I' }, c.w0, rx, { winMin: T }));
      cells.push({ cell, chain: ch });
      if (ch.end === 'birth' || ch.end === 'earlier lineage') break;   // the lineage's origin, or its descent, found
    }
    emit({ type: 'reference', id: x.id, census: c.epoch, w0: c.w0, first: x.first, rooted: x.rooted, cells });
    progress(`the reference lineage ${x.id}, ${cells.length} cells`);
  }
  h.clear(); carries.clear(); her.clear();
  peak = Math.max(peak, process.memoryUsage().rss);
  flush();   // the record so far, after each census (a run stopped at the note's limit keeps what it did; with no end line, not complete)
}
emit({ type: 'end', branch: ID, measuresChecked: checked, fingerprint: fp, checkpoints: cps.size, replays: stats.replays, replayedEpochs: stats.epochs,
  recordsChecked: stats.records, fetches: h.fetches(), heritabilityTests: her.tests(), rawTests: raw.tests(), carriesCalls: carries.calls(),
  secondsRun: tRun, secondsChains: (Date.now() - t1) / 1000, seconds: (Date.now() - t0) / 1000, rssPeakMB: Math.round(Math.max(peak, process.memoryUsage().rss) / 1048576) });
flush();
