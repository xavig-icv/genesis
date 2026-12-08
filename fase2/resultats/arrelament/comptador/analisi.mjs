// The counter (exploratory; the note, README.md): entry 32's two windows made again with this note's instrument (cadenes.mjs), validated,
// and read against what the closing note's re-reading said of them. In order, and nothing is read from the records unless 1 and 2 pass:
//   1. the sources: the list, the pilot's two records and the closing note's tria.json against their SHA-256, and the re-reading's output
//      (../tancament/relectura-sortida.txt) against its SHA-256 as git keeps it;
//   2. the two records, valid by valida3.mjs (every stop's decision made again, the counts within their bounds, an earlier lineage's offsets
//      and cover made again), made from the computation's commit (--code);
//   3. each chain against the re-reading: the end (with its class through recombined hops), the hops, and the place (a holder's cell and
//      point for an earlier lineage of the bytes given; the cell, epoch and step for a birth); where they differ, both, as they come;
//   4. the appearances' classes (the end of more than half of their cells, else mixed; with the origin rule), as entry 32's and the
//      re-reading's analyses made them;
//   5. the two counts at every stop and end (where a byte moved within the cell), the windows' cover at the earlier lineage ends, the tests of
//      need, the hops to the step's own cell at its point (AUD-250), and the cost of each branch (for the next step's budget).
//
//   node fase2/resultats/arrelament/comptador/analisi.mjs --code COMMIT > fase2/resultats/arrelament/comptador/analisi-sortida.txt
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { ROOT, sha256 } from '../registre-copies/dades.mjs';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { createHeritability, createRawTest, createCarries, appearanceClass, byOrigin, birthKey, endClass } from './cadena5.mjs';
import { validate, pilotFacts } from './valida3.mjs';
import { HERE, HER, CLOSING, LIST, LIST_SHA256, BRANCHES, readTria } from './comu.mjs';

// the closing note's re-reading, as git keeps it (LF line endings)
const REREAD = `${CLOSING}/relectura-sortida.txt`;
const REREAD_SHA256 = 'aeab29576be5275c3f465616cf6d66f8055198e1d7756f9ea6469c9ad533a523';
const out = (s = '') => console.log(s);
const ci = process.argv.indexOf('--code');
const CODE = ci >= 0 ? process.argv[ci + 1] : null;
if (!CODE || !/^[0-9a-f]{8}$/.test(CODE)) { console.error('analisi: --code COMMIT (8 hex digits), the computation\'s commit'); process.exit(2); }
const gz = (f) => gunzipSync(readFileSync(f)).toString().trim().split('\n').map((l) => JSON.parse(l));
const lf = (f) => readFileSync(join(ROOT, f)).toString().split('\r').join('');
out(`The counter: entry 32's two windows made again with this note's instrument, validated and read (exploratory). The code: ${codeVersion()}, ${process.version}. The records' commit: ${CODE}.`);

// 1. The sources
out('\n1. The sources');
const listText = readFileSync(join(ROOT, LIST));
const list = JSON.parse(listText.toString());
const tria = readTria();   // it throws if tria.json is not the closing note's
const T = tria.winMin;
const rereadText = lf(REREAD);
const rereadSha = sha256(Buffer.from(rereadText));
const okList = sha256(listText) === LIST_SHA256;
const okReread = rereadSha === REREAD_SHA256;
out(`   the list: ${okList ? 'its SHA-256 is the note\'s' : 'NOT the note\'s'}; tria.json: the closing note's (its SHA-256), the window rule ${T} of 16; the re-reading's output: ${okReread ? 'its SHA-256 is the note\'s' : 'NOT the note\'s'}`);

// 2. The records
out('\n2. The two records, by valida3.mjs');
const dir = join(ROOT, HERE, 'registres');
const files = readdirSync(dir).filter((f) => f.endsWith('.jsonl.gz'));
const records = new Map(BRANCHES.map((id) => [id, gz(join(dir, `${id}.jsonl.gz`))]));
const her = createHeritability();
const carries = createCarries(createRawTest());
const pilot = pilotFacts(list, (rel) => readFileSync(join(ROOT, rel)));
const v = validate({ list, listSha256: sha256(listText), records, files, pilot, code: CODE, winMin: T, her, carries, branches: BRANCHES });
if (!okList || !okReread || v.problems.length) { out(`   not valid: ${v.problems.join(' | ') || 'a source is not the note\'s'}`); out('\nNothing more is read.'); process.exit(1); }
out(`   ${BRANCHES.join(' and ')}: valid (every stop's decision made again; the pilot's records and start captures with their SHA-256 on the start lines); ${v.n} chains`);

// 3. Each chain against the re-reading
out('\n3. Each chain against the closing note\'s re-reading (entry 32\'s records with its rules at the holders)');
const old = new Map(BRANCHES.map((id) => [id, gz(join(ROOT, HER, 'registres', `${id}.jsonl.gz`))]));
const place = (ch) => (ch.end === 'earlier lineage' ? `${ch.where ?? '?'} at ${ch.cell}@${ch.epoch}${ch.phase ?? ''}` : ['birth', 'assembled', 'made at the copy'].includes(ch.end) ? `at ${ch.cell}@${ch.epoch} (${ch.step}${ch.kind ? `, ${ch.kind}` : ''})` : ch.end === 'older' ? `at ${ch.cell}` : '');
// the re-reading's changes, from its output: "ID TYPE LINE, cell C: OLD after N hops, now NEW after M (at CELL@EPOCHPH, ...)"
const changed = new Map();
for (const m of rereadText.matchAll(/^ {6}(\S+) (appearance|reference) (\S+), cell (\d+): .+? after \d+ hops?, now (.+?) after (\d+) \(at (\d+)@(\d+)([MI]),/gm)) {
  changed.set(`${m[1]}:${m[2]}:${m[3]}:${m[4]}`, { cls: m[5], hops: Number(m[6]), at: `given at ${m[7]}@${m[8]}${m[9]}` });
}
const said = (id, type, lid, x) => {
  const c = changed.get(`${id}:${type}:${lid}:${x.cell}`);
  if (c) return c;
  const ch = x.chain;
  return { cls: endClass(ch), hops: ch.hops.length, at: place(ch) };
};
let nSame = 0, nDiff = 0, nCh = 0, hopsNow = 0, hopsSaid = 0;
const diffs = [];
const linesOf = (L) => L.filter((l) => l.type === 'appearance' || l.type === 'reference');
for (const id of BRANCHES) {
  const L = linesOf(records.get(id)), O = linesOf(old.get(id));
  L.forEach((l, i) => l.cells.forEach((x, q) => {
    const o = O[i]?.cells?.[q];
    if (!o || o.cell !== x.cell || O[i].id !== l.id) { diffs.push(`${id} ${l.type} ${l.id}, cell ${x.cell}: not a cell entry 32's record followed (the reference lineages' cells are followed until one reaches a birth or an earlier lineage)`); nDiff++; nCh++; return; }
    const s = said(id, l.type, l.id, o), ch = x.chain;
    const now = { cls: endClass(ch), hops: ch.hops.length, at: place(ch) };
    nCh++; hopsNow += now.hops; hopsSaid += s.hops;
    if (now.cls === s.cls && now.hops === s.hops && now.at === s.at) nSame++;
    else { nDiff++; diffs.push(`${id} ${l.type} ${l.id}, cell ${x.cell}: the re-reading said ${s.cls} after ${s.hops} hop${s.hops === 1 ? '' : 's'} (${s.at}); now ${now.cls} after ${now.hops} (${now.at})${ch.end === 'earlier lineage' ? `, cover ${ch.cover}` : ''}`); }
  }));
  const extra = O.length !== L.length || O.some((o, i) => o.cells.length !== L[i].cells.length);
  if (extra) diffs.push(`${id}: the lines or their cells are not entry 32's in number (entry 32: ${O.map((o) => o.cells.length).join(', ')}; now: ${L.map((l) => l.cells.length).join(', ')})`);
}
out(`   ${nCh} chains: ${nSame} as the re-reading said (the end, its class, the hops and the place), ${nDiff} not; hops, ${hopsSaid} as it said, ${hopsNow} now`);
for (const s of diffs) out(`      ${s}`);

// 4. The appearances' classes
out('\n4. The appearances\' classes (the end of more than half of their cells, else mixed; with the origin rule)');
for (const id of BRANCHES) {
  const L = records.get(id);
  for (const l of L.filter((z) => z.type === 'appearance')) {
    const prior = L.filter((z) => (z.type === 'reference' && z.census === l.census) || (z.type === 'appearance' && z.census < l.census));
    const births = new Set(prior.flatMap((z) => z.cells.map((x) => x.chain).filter((ch) => ch.end === 'birth').map(birthKey)));
    const e = l.cells.map((x) => byOrigin(x.chain, births));
    out(`   ${id} ${l.id}: ${appearanceClass(e.map((ch) => ch.end))}; the cells' ends: ${e.map((ch) => `${endClass(ch)}${ch.byOrigin ? ' (by origin)' : ''}`).join('; ')}`);
  }
}

// 5. The counts, the covers, the tests of need, AUD-250 and the cost
out('\n5. The two counts, the covers, the tests of need, the hops to the step\'s own cell, and the cost');
const pointOf = (epoch, step) => (step === 'interaction' ? { e: epoch, ph: 'M' } : { e: epoch - 1, ph: 'I' });
let stops = 0, withMoved = 0, repeated = 0, needTests = 0, needLess = 0, selfHops = 0;
const movedAt = [], covers = [];
for (const id of BRANCHES) for (const l of linesOf(records.get(id))) for (const x of l.cells) {
  const ch = x.chain;
  for (const [k, s] of [...ch.hops.map((h, i) => [`hop ${i}`, h]), ['the end', ch]]) {
    if (!Number.isInteger(s.moved)) continue;
    stops++;
    if (s.moved) { withMoved++; movedAt.push(`${id} ${l.id}, cell ${x.cell}, ${k} (${s === ch ? ch.end : `${s.kind} at ${s.epoch}`}): ${s.moved} bytes moved, ${s.moves} moves`); }
    if (s.moves > s.moved) repeated++;
  }
  for (const h of ch.hops) {
    if (h.necessity) { needTests++; if (h.necessity.k >= 16) needLess++; }
    const X = pointOf(h.epoch, h.step);
    if (h.to === h.cell && h.toEpoch === X.e && h.toPhase === X.ph) selfHops++;
  }
  if (ch.end === 'made at the copy') { needTests++; needLess++; }
  if (ch.end === 'earlier lineage') covers.push(`${ch.where}: ${ch.cover}`);
}
out(`   the stops and ends with the counts: ${stops}; with a byte moved within the cell: ${withMoved}; with more moves than bytes moved: ${repeated}`);
for (const s of movedAt) out(`      ${s}`);
out(`   the earlier lineage ends, where and their cover (the most bytes of a window among the bytes given or followed): ${covers.join('; ') || 'none'}`);
out(`   the tests of need: ${needTests} (the holder does not need the bytes: ${needLess}); hops to the step's own cell at its point: ${selfHops}`);
for (const id of BRANCHES) {
  const E = records.get(id).at(-1);
  out(`   the cost of ${id}: ${E.seconds.toFixed(0)} s in all (the world run again, ${E.secondsRun.toFixed(0)} s; the chains, ${E.secondsChains.toFixed(0)} s), ${E.replays} segments run again, ${E.heritabilityTests} census tests of states and ${E.rawTests} of kept and inert bytes, the memory's peak ${E.rssPeakMB} MB`);
}
