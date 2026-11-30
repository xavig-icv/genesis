// The chain's rule, corrected (exploratory): the analysis fixed in the note (README.md), before computing.
//
//   node fase2/resultats/arrelament/regla-corregida/analisi.mjs --code COMMIT [--check] > fase2/resultats/arrelament/regla-corregida/analisi-sortida.txt
//
// It reads the list (llista.json), the pilot's records, the data of ../registre-copies/dades.mjs (the exposures and the worlds, as the
// earlier notes), this note's records (registres/*.jsonl.gz), validated by valida.mjs against the computation's commit (--code, required),
// with every state of the evidence and every earlier lineage's window tested again, and entry 30's records (../esdeveniments/registres/), as
// they are, for the comparison. With --check, it validates and prints only counts: no class and no end (the short test). It reads nothing if
// the instrument's checks (prova-sortida.txt) did not all pass. The world is the unit of the bootstrap. --registres DIR reads another
// folder: only for prova.mjs's synthetic records (then entry 30's records are not read).
import { readFileSync, readdirSync, existsSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { bootstrap } from '../../../../eines/arrelament-analisi.mjs';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { load, ROOT, ARMS, sha256 } from '../registre-copies/dades.mjs';
import { createHeritability, appearanceClass, byOrigin, birthKey, sensitivityEnd } from './cadena2.mjs';
import { HERE, OLD, LIST, LIST_SHA256, BOOT_SEED, BOOT_COUNT } from './comu.mjs';
import { validate, pilotFacts } from './valida.mjs';

const args = process.argv.slice(2), check = args.includes('--check');
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const code = opt('--code'), ri = args.indexOf('--registres');
const recDir = ri >= 0 ? args[ri + 1] : join(ROOT, HERE, 'registres');
if (!code || args.length !== 2 + (check ? 1 : 0) + (ri >= 0 ? 2 : 0) || (ri >= 0 && !args[ri + 1])) { console.error('usage: node analisi.mjs --code COMMIT [--check] [--registres DIR]'); process.exit(2); }
const out = (s = '') => console.log(s);
const f = (x, k = 2) => (x === null || x === undefined || !Number.isFinite(x) ? '—' : x.toFixed(k));
const ci = ([lo, hi]) => `[${f(lo)}; ${f(hi)}]`;
const above = (c) => c[0] !== null && c[0] > 1;
const stop = (why) => { out(`\nNothing is analysed: ${why}`); process.exit(1); };
const SOUP = { continue: 'aged', 'shuffle-all': 'shuffled', reinit: 'fresh' };
const CLASSES = ['birth', 'earlier lineage', 'older', 'unresolved', 'mixed'];
const undecided = (x) => ['older', 'unresolved', 'mixed'].includes(x);

const listText = readFileSync(join(ROOT, LIST));
out(`The chain's rule, corrected (exploratory). The analysis: ${codeVersion()}, ${process.version}; the list, SHA-256 ${sha256(listText).slice(0, 16)}…; the records' commit, ${code}.`);
if (sha256(listText) !== LIST_SHA256) stop('the list is not the note\'s');
const list = JSON.parse(listText.toString());
if (ri < 0) {
  const pf = join(ROOT, HERE, 'prova-sortida.txt');
  if (!existsSync(pf) || !readFileSync(pf, 'utf8').trim().endsWith('every check passes')) stop('the instrument\'s checks (prova-sortida.txt) did not all pass');
}

// The records, validated, with the evidence tested again
const readJsonl = (rel) => readFileSync(join(ROOT, rel), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const pilot = pilotFacts(list, readJsonl);
if (!existsSync(recDir)) stop('no folder of records');
const files = readdirSync(recDir);
const gz = (file) => gunzipSync(readFileSync(file)).toString().trim().split('\n').map((l) => JSON.parse(l));
const records = new Map();
for (const br of list.branches) {
  const file = join(recDir, `${br.id}.jsonl.gz`);
  if (!existsSync(file)) continue;
  try { records.set(br.id, gz(file)); } catch { stop(`${br.id}: the record is not gzip of valid JSON lines`); }
}
const her = createHeritability();
const v = validate({ list, records, files, pilot, code, her });
if (v.problems.length) stop(`${v.problems.length} problems:\n- ${v.problems.slice(0, 20).join('\n- ')}`);
const apps = list.branches.flatMap((b) => b.censuses.flatMap((c) => c.appearances.map((y) => ({ b, c, y }))));
const Ls = [...records.values()];
const nRefCells = Ls.reduce((s, L) => s + L.filter((l) => l.type === 'reference').reduce((t, l) => t + l.cells.length, 0), 0);
out(`The records: ${records.size} branches, of ${code}, run with ${Ls[0][0].node}; ${apps.length} appearances, ${apps.reduce((s, a) => s + a.y.cells.length, 0)} cells; ${nRefCells} cells of reference lineages followed; ${v.n} chains; every line the list asks for, once and in order; the seeds, the measures (${Ls.reduce((s, L) => s + L.at(-1).measuresChecked, 0)}) and the final fingerprints, those of the pilot records; ${Ls.reduce((s, L) => s + L.at(-1).replays, 0)} segments run again, each ending in its checkpoint.`);
out(`The evidence: every hop's and birth's states tested again by the census's test (${her.tests()} distinct states), each as its kind says (an acquisition: not heritable before; a renewal: heritable before, and more than half the bytes entered), heritable after; every earlier lineage's window found again in the state and the bytes saved.`);
if (check) { out('--check: all the records were read and are valid. No class and no end is printed.'); process.exit(0); }

// The classes, for a way of reading a chain's end (the main rule, or the sensitivity): with the origin rule
function classes(endOf, recs, cellChain) {
  const rows = [];
  for (const { b, c, y } of apps) {
    const L = recs.get(b.id), line = L.find((l) => l.type === 'appearance' && l.id === y.id);
    const earlier = new Set(L.filter((l) => (l.type === 'reference' && l.census === c.epoch) || (l.type === 'appearance' && l.census < c.epoch))
      .flatMap((l) => l.cells.map((x) => endOf(cellChain(x))).filter((ch) => ch.end === 'birth').map(birthKey)));
    const chains = line.cells.map((x) => ({ appCell: x.cell, ...byOrigin(endOf(cellChain(x)), earlier) }));
    const cls = appearanceClass(chains.map((ch) => ch.end));
    const births = new Set(chains.filter((ch) => ch.end === 'birth').map(birthKey));
    rows.push({ b, c, y, chains, cls, births });
  }
  return rows;
}
const main = classes((ch) => ch, records, (x) => x.chain);
const sens = classes(sensitivityEnd, records, (x) => x.chain);
let old = null;
if (ri < 0) {
  const oldRecs = new Map(list.branches.map((b) => [b.id, gz(join(ROOT, OLD, 'registres', `${b.id}.jsonl.gz`))]));
  old = classes((ch) => ch, oldRecs, (x) => x.chains.main);
}
const key = (r) => `${r.b.id}|${r.y.id}`;
const table = (rows, title) => {
  out(title);
  out('   soup       all  birth  earlier lineage  older  unresolved  mixed');
  for (const s of ARMS) {
    const R = rows.filter((r) => r.b.soup === s), k = (x) => R.filter((r) => r.cls === x).length;
    out(`   ${SOUP[s].padEnd(9)} ${String(R.length).padStart(4)} ${String(k('birth')).padStart(6)} ${String(k('earlier lineage')).padStart(16)} ${String(k('older')).padStart(6)} ${String(k('unresolved')).padStart(11)} ${String(k('mixed')).padStart(6)}`);
  }
};

// 1. The classes (the main rule)
const byOriginN = main.reduce((s, r) => s + r.chains.filter((ch) => ch.byOrigin).length, 0);
table(main, `\n1. The classes of the failed appearances, the corrected rule (the end of more than half of their cells; else mixed). Chains ending at the birth of a lineage detected before: ${byOriginN}`);
for (const [name, fn] of [['the time rule\'s removals', (r) => r.y.timeRule], ['the rest', (r) => !r.y.timeRule]]) {
  const R = main.filter(fn);
  out(`   ${name}: ${ARMS.map((s) => { const Q = R.filter((r) => r.b.soup === s); return `${SOUP[s]} ${Q.length} (${CLASSES.map((x) => `${x} ${Q.filter((r) => r.cls === x).length}`).join(', ')})`; }).join('; ')}`);
}
const kinds = main.flatMap((r) => r.chains.flatMap((ch) => [...ch.hops.map((x) => x.kind), ...(ch.end === 'birth' ? [`birth by ${ch.kind}`] : [])]));
out(`   the steps examined on the chains: ${['acquisition', 'renewal', 'birth by acquisition', 'birth by renewal'].map((k) => `${k} ${kinds.filter((x) => x === k).length}`).join(', ')}`);

// 2. Each appearance
out('\n2. Each appearance: its cells\' ends (birth: cell@epoch, the step and its kind, the bytes from heritable holders; earlier lineage: the dominant group\'s (1), another (2), where; the hops), and entry 30\'s class');
const W = 512;
const dist = (a, c) => Math.max(Math.abs((a % W) - (c % W)), Math.abs(((a / W) | 0) - ((c / W) | 0)));
const oldBy = old ? new Map(old.map((r) => [key(r), r.cls])) : new Map();
for (const r of main) {
  const desc = r.chains.map((ch) => {
    const hops = `${ch.hops.length} hop${ch.hops.length === 1 ? '' : 's'}`;
    if (ch.end === 'birth') return `birth ${ch.cell}@${ch.epoch} (${ch.step}, ${ch.kind}; H ${ch.material.H}, mutated ${ch.material.mutation}, start ${ch.material.start}; ${r.c.epoch - ch.epoch} epochs before, ${dist(ch.cell, ch.appCell)} cells away; ${hops})`;
    if (ch.end === 'earlier lineage') return ch.byOrigin ? `earlier lineage by origin, the birth ${birthKey(ch)} (${hops})` : `earlier lineage ${ch.bits} at ${ch.epoch} (${ch.where}; ${hops})`;
    if (ch.end === 'unresolved') return `unresolved, past ${ch.hops.length - 1} hops`;
    return `older (${hops})`;
  });
  out(`   ${SOUP[r.b.soup].padEnd(9)} ${String(r.b.world).padEnd(5)} ${String(r.c.epoch).padEnd(6)} ${r.y.id.padEnd(9)} ${r.y.timeRule ? 'T' : '-'} ${r.cls.padEnd(16)} (entry 30: ${oldBy.get(key(r)) ?? '—'}) ${desc.join(' | ')}`);
}

// 3. The comparison with entry 30
out('\n3. Against entry 30\'s classes (its records, read as they are): old class -> new class');
if (!old) out('   (skipped: synthetic records)');
else {
  for (const s of ARMS) {
    const R = main.filter((r) => r.b.soup === s), m = new Map();
    for (const r of R) { const k = `${oldBy.get(key(r))} -> ${r.cls}`; m.set(k, (m.get(k) ?? 0) + 1); }
    out(`   ${SOUP[s].padEnd(9)} ${[...m].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k}: ${n}`).join('; ')}`);
  }
  const changed = main.filter((r) => oldBy.get(key(r)) !== r.cls);
  out(`   changed: ${changed.length} of ${main.length} (${ARMS.map((s) => `${SOUP[s]} ${changed.filter((r) => r.b.soup === s).length}`).join(', ')})${changed.length ? `: ${changed.map((r) => `${r.b.world} ${SOUP[r.b.soup]} ${r.y.id}`).join(', ')}` : ''}`);
}

// 4. The class against what the tracking had detected in the branch (auditor 1's table at audit 47)
out('\n4. The class against what the tracking had detected in the branch before the census (or at it, the dominant group)');
const cat = (r) => (r.c.earlier.lineages.dominant > 0 ? 'A the dominant group\'s lineages before' : r.c.references.some((x) => x.rooted && x.first === r.c.epoch) ? 'B the dominant group, at the same census' : r.c.earlier.lineages.other > 0 ? 'C only other lineages before' : 'D no lineage before nor at the census');
const cats = [...new Set(main.map(cat))].sort();
for (const k of cats) {
  const R = main.filter((r) => cat(r) === k), n = (x) => R.filter((r) => r.cls === x).length;
  out(`   ${k.padEnd(42)} ${String(R.length).padStart(3)} (${ARMS.map((s) => `${SOUP[s]} ${R.filter((r) => r.b.soup === s).length}`).join(', ')}): birth ${n('birth')}, earlier lineage ${n('earlier lineage')}, not decided ${R.length - n('birth') - n('earlier lineage')}${old ? `; entry 30: birth ${R.filter((r) => oldBy.get(key(r)) === 'birth').length}, earlier lineage ${R.filter((r) => oldBy.get(key(r)) === 'earlier lineage').length}` : ''}`);
}

// 5. The recount
out('\n5. The recount (per 1,000 world-epochs; aged / shuffled / fresh, and aged/fresh with the world as the unit; two ways of counting the detected appearances, never a ratio of every birth in the soup nor the ends of a range)');
const d = load();
if (d.problems.length) stop(`the data are not valid: ${d.problems[0]}`);
const byId = new Map(d.B.map((b) => [b.id, b]));
for (const b of list.branches) {
  const B = byId.get(b.id), F = d.failed(B);
  if (!B || B.exposure !== b.exposure || F.length !== b.censuses.reduce((s, c) => s + c.appearances.length, 0)) stop(`${b.id}: the list's appearances are not the failed appearances of the data`);
}
const origins = (rows) => {
  const o = new Map();
  for (const b of list.branches) {
    const R = rows.filter((r) => r.b === b);
    const ev = new Set(R.filter((r) => r.cls === 'birth').flatMap((r) => [...r.births]));
    o.set(b.id, { low: ev.size, high: ev.size + R.filter((r) => undecided(r.cls)).length });
  }
  return o;
};
const line = (name, c) => {
  const n = ARMS.map((s) => d.B.filter((b) => b.soup === s).reduce((t, b) => t + c(b), 0));
  const lam = (ws, s) => { let k = 0, e = 0; for (const x of ws) { k += c(x[s]); e += x[s].exposure; } return e ? (1000 * k) / e : null; };
  const q = (ws) => { const a = lam(ws, 'continue'), r = lam(ws, 'reinit'); return a !== null && r ? a / r : null; };
  const cc = bootstrap(d.wb, q, { count: BOOT_COUNT, seed: BOOT_SEED });
  out(`   ${name.padEnd(74)} ${n.join(', ').padEnd(12)} ${f(q(d.wb))} ${ci(cc)}${cc[0] === null ? ', the interval cannot be computed' : above(cc) ? ', above 1' : ', contains 1'}`);
  return cc;
};
line('R0, every failed appearance (for reference)', (b) => d.failed(b).length);
const oM = origins(main), oS = origins(sens);
const cnt = (o, fn) => (b) => (o.has(b.id) ? fn(o.get(b.id)) : 0);
const lo = line('Ro, the distinct births of the appearances classed birth (the corrected rule)', cnt(oM, (x) => x.low));
const hi = line('Ro+, Ro with the appearances not decided as births (the corrected rule)', cnt(oM, (x) => x.high));
line('the sensitivity (within 2 transfers): Ro', cnt(oS, (x) => x.low));
line('the sensitivity (within 2 transfers): Ro+', cnt(oS, (x) => x.high));
if (old) { const oO = origins(old); line('entry 30, for reference: Ro', cnt(oO, (x) => x.low)); line('entry 30, for reference: Ro+', cnt(oO, (x) => x.high)); }

// 6. The sensitivity's classes
table(sens, '\n6. The sensitivity\'s classes (along the same chains, counting only bytes that reach a heritable holder within 2 transfers between cells, the entry included; not read)');

// 7. The reference lineages
out('\n7. The reference lineages (their cells at the first census, followed one after another until one reaches a birth or an earlier lineage)');
{
  const refs = Ls.flatMap((L) => L.filter((l) => l.type === 'reference'));
  const endOf = (l) => l.cells.at(-1).chain.end;
  const nB = refs.filter((l) => endOf(l) === 'birth').length, nE = refs.filter((l) => endOf(l) === 'earlier lineage').length;
  out(`   ${refs.length} lineages (per census): their birth known ${nB}; an earlier lineage ${nE}; neither (every cell older or unresolved) ${refs.length - nB - nE}; cells followed ${nRefCells}`);
}

// 8. The reading
out('\n8. The reading (by the rules fixed in the note)');
{
  const und = main.filter((x) => undecided(x.cls)).length;
  if (2 * und > main.length) out(`   The instrument does not decide on these worlds: ${und} of ${main.length} appearances are not decided; the recount is not read.`);
  else out(`   The recount: ${above(lo) && above(hi) ? 'more new origins among the aged soup\'s failed appearances than among the fresh soup\'s (these branches, the corrected rule)' : !above(lo) && !above(hi) ? 'not shown: both intervals contain 1 or cannot be computed' : 'it depends on the appearances not decided'} (${und} of ${main.length} not decided).`);
  const T = main.filter((x) => x.y.timeRule && x.b.soup === 'continue'), dec = T.filter((x) => ['birth', 'earlier lineage'].includes(x.cls));
  const kE = dec.filter((x) => x.cls === 'earlier lineage').length, kB = dec.filter((x) => x.cls === 'birth').length;
  out(`   The aged soup's time-rule removals: ${T.length}, decided ${dec.length}: earlier lineage ${kE}, birth ${kB}: ${dec.length && 3 * kE >= 2 * dec.length ? 'mostly descendants of earlier lineages, as the time rule assumed' : dec.length && 3 * kB >= 2 * dec.length ? 'mostly births, against what the time rule assumed' : 'mixed'}.`);
  const AB = main.filter((r) => cat(r).startsWith('A') || cat(r).startsWith('B')), bAB = AB.filter((r) => r.cls === 'birth');
  out(`   Where the dominant group had been detected (before or at the census): ${bAB.length ? `the corrected rule finds births, ${bAB.length} of ${AB.length} (${ARMS.map((s) => `${SOUP[s]} ${bAB.filter((r) => r.b.soup === s).length}`).join(', ')}): the class does not follow only the order of detection` : `no birth among ${AB.length}, with the corrected rule too`}.`);
  if (old) {
    const oO = origins(old);
    const ccOld = [cnt(oO, (x) => x.low), cnt(oO, (x) => x.high)].map((c) => {
      const lam = (ws, s) => { let k = 0, e = 0; for (const x of ws) { k += c(x[s]); e += x[s].exposure; } return e ? (1000 * k) / e : null; };
      return bootstrap(d.wb, (ws) => { const a = lam(ws, 'continue'), r = lam(ws, 'reinit'); return a !== null && r ? a / r : null; }, { count: BOOT_COUNT, seed: BOOT_SEED });
    });
    const sameReading = above(ccOld[0]) === above(lo) && above(ccOld[1]) === above(hi);
    const changed = main.filter((r) => oldBy.get(key(r)) !== r.cls).length;
    out(`   Against entry 30: ${changed} of ${main.length} classes change; ${sameReading ? 'the recount\'s reading is the same as entry 30\'s' : 'the recount\'s reading is not entry 30\'s'}.`);
  }
}
out(`\n(${Ls.reduce((s, L) => s + L.at(-1).seconds, 0).toFixed(0)} s of computation in all, ${Ls.reduce((s, L) => s + L.at(-1).heritabilityTests, 0)} heritability tests; at most ${Math.max(...Ls.map((L) => L.at(-1).rssMB))} MB)`);
