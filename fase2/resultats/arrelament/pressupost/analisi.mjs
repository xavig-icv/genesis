// The budget (exploratory; the note, README.md): the analysis, fixed before computing. It reads nothing unless every record is complete,
// of the note's windows and valid.
//
//   node fase2/resultats/arrelament/pressupost/analisi.mjs --code COMMIT
//   node fase2/resultats/arrelament/pressupost/analisi.mjs --test CENSUS SAMPLE CHECK   (the runs before the note only)
//
// --test: one census record, its sample and its check's output, given by their paths (the runs before the note: a census limited or
// started at --from, a test sample); the windows are not drawn, and what is not the note's (the commit, the limits, K, the seed) is not
// required. It says TEST at its head, and is never the note's analysis.
//
//   1. the sources: the list, the closing note's tria.json, the windows drawn (made again from the note's seed), the three census records
//      and the three sample records, of the computation's commit, with their end lines and the note's limits; the census checks' outputs
//      (comprova-cens.mjs, "valid") as git keeps them. A census stopped by the note's limit (CENSUS_HOURS) is read as such: its window has no
//      sample, and its budget is the census's alone. A sample stopped by its limit (SAMPLE_HOURS) is read with the chains it did: they are a
//      random part of the ones drawn (the draw's order), so its cost is read the same way, with fewer chains;
//   2. the census of each window (exhaustive): the heritable cells at its start, the acquisitions (at the mutations and at the interactions),
//      the losses and the changes of heritable cells; when they happen (per 50 epochs); descriu.mjs's description (the status made again
//      from the events, which must be every status line's; how long each acquisition stays heritable; the partner's status just before an
//      acquisition at an interaction, not a genealogy); and the census's cost (the seconds at the start and
//      per epoch, the census tests, the memory, the record's size);
//   3. the sample of each window, validated by valida4.mjs (validateSample): each chain's cost (seconds, segments run again, census tests),
//      the memory, how the chains end (descriptive: K chains of a window's acquisitions, not its classes), and the unresolved ones;
//   4. the budget of the record of every acquisition of each window, from both: the census's cost as it was, and the chains of all its
//      acquisitions at the sample's cost (its mean, with a bootstrap interval of 90 % from the sample with the note's seed, and its 90th
//      percentile), against the exploration lane's limit of two days; if it does not fit, the sample of acquisitions that would.
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { pick } from '../../../../eines/tria.mjs';
import { makeRng } from '../../../../fase1/soup.js';
import { ROOT, sha256 } from '../registre-copies/dades.mjs';
import { createHeritability, createRawTest, createCarries, endClass } from '../comptador/cadena5.mjs';
import { readTria } from '../comptador/comu.mjs';
import { validateSample, pilotFacts } from './valida4.mjs';
import { describeEvents, describeLine } from './descriu.mjs';
import { HERE, LIST, LIST_SHA256, WINDOW_SEED, SAMPLE_SEED, K, EXCLUDED, SOUPS, LIMIT_SECONDS, BOOT_SEED, BOOT, CENSUS_HOURS, SAMPLE_HOURS } from './comu.mjs';

const args = process.argv.slice(2);
const TEST = args[0] === '--test' && args.length === 4 ? { census: args[1], sample: args[2], check: args[3] } : null;
const CODE = args[0] === '--code' && args.length === 2 && /^[0-9a-f]{8}$/.test(args[1]) ? args[1] : null;
if (!CODE && !TEST) { console.error('usage: node analisi.mjs --code COMMIT (8 hex digits) | --test CENSUS SAMPLE CHECK'); process.exit(2); }
const out = (s) => console.log(s);
const gz = (f) => gunzipSync(readFileSync(f)).toString().trim().split('\n').map((l) => JSON.parse(l));
const fmt = (x, d = 0) => x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const q = (v, p) => { const s = [...v].sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : NaN; };
const mean = (v) => v.reduce((s, x) => s + x, 0) / v.length;
out(`${TEST ? 'TEST (the runs before the note; not the note\'s analysis). ' : ''}The budget: the census of every acquisition of three windows, and the chains of a sample of each (exploratory). The code: ${codeVersion()}, ${process.version}. The records' commit: ${CODE ?? 'not required (TEST)'}.`);

// 1. The sources
out('\n1. The sources');
const listText = readFileSync(join(ROOT, LIST));
const list = JSON.parse(listText.toString());
const T = readTria().winMin;   // it throws if tria.json is not the closing note's
const windows = TEST ? (() => { const S0 = gz(TEST.census)[0]; return [{ soup: S0.soup, id: `${S0.branch}:${S0.census}`, from: 1 }]; })() : SOUPS.map((soup) => {
  const all = [];
  for (const b of list.branches) if (b.soup === soup) for (const c of b.censuses) if (!EXCLUDED.includes(`${b.id}:${c.epoch}`)) all.push(`${b.id}:${c.epoch}`);
  return { soup, id: pick(WINDOW_SEED, 1, all)[0], from: all.length };
});
const dir = join(ROOT, HERE, 'registres');
const stop = (why) => { out(`   NOT VALID: ${why}`); out('\nNothing more is read.'); process.exit(1); };
if (sha256(listText) !== LIST_SHA256) stop('the list is not entry 31\'s');
out(`   the list: its SHA-256 is the note's; tria.json: the closing note's, the window rule ${T} of 16`);
out(TEST ? `   TEST: the window of the records given, ${windows[0].id}, not drawn` : `   the windows drawn (eines/tria.mjs, the seed ${WINDOW_SEED}, one per soup, entry 32's two left out): ${windows.map((w) => `${w.soup} ${w.id} (of ${w.from})`).join('; ')}`);
const recs = windows.map((w) => {
  const [id, cen] = w.id.split(':');
  const cf = TEST ? TEST.census : join(dir, `${id}-${cen}.census.jsonl.gz`), sf = TEST ? TEST.sample : join(dir, `${id}-${cen}.sample.jsonl.gz`);
  const cb = readFileSync(cf);
  const C = gunzipSync(cb).toString().trim().split('\n').map((l) => JSON.parse(l));
  const counted = (C.at(-1).stopped ?? null) === null;
  const Sm = counted && C.at(-1).acquisitions > 0 ? gz(sf) : null;   // a census stopped by the limit, or with no acquisition, has no sample (llanca.sh)
  const chk = readFileSync(TEST ? TEST.check : join(ROOT, HERE, 'comprova', `${id}-${cen}.txt`)).toString().split('\r').join('');
  return { ...w, branch: id, census: Number(cen), C, stopped: !counted, censusSha256: sha256(cb), censusBytes: statSync(cf).size, sampleBytes: Sm ? statSync(sf).size : 0, S: Sm, check: chk };
});
for (const r of recs) {
  const S0 = r.C[0], E = r.C.at(-1);
  if (TEST) {   // only what any record must have
    if (S0.type !== 'start' || E.type !== 'end' || (r.S && (r.S[0]?.type !== 'start' || r.S.at(-1)?.type !== 'end'))) stop(`${r.id}: no start or end line`);
    if (!/\nvalid\n?$/.test(r.check)) stop(`${r.id}: the census check does not say valid`);
    continue;
  }
  if (S0.type !== 'start' || E.type !== 'end' || S0.limited !== null || E.limited !== null || S0.from !== null || E.from !== null || S0.hours !== CENSUS_HOURS || E.hours !== CENSUS_HOURS
    || (E.stopped === null ? E.end !== S0.end : !(Number.isInteger(E.stopped) && E.end === E.stopped && E.stopped < S0.end)) || !S0.code.startsWith(CODE) || S0.code.includes('+')) stop(`${r.id}: the census record has no end line, is not of the whole window with the note's limit, or not of the computation's commit`);
  if (r.S && (r.S[0]?.type !== 'start' || r.S.at(-1)?.type !== 'end' || !r.S[0].code.startsWith(CODE) || r.S[0].code.includes('+') || r.S[0].test !== false || r.S[0].hours !== SAMPLE_HOURS)) stop(`${r.id}: the sample record has no end line, or is not of the computation's commit with the note's limit`);
  if (!/\nvalid\n?$/.test(r.check)) stop(`${r.id}: the census check does not say valid`);
}
if (TEST) out('   TEST: the records given, not checked for the commit, the limits, K or the seed; the census check: valid');
else out(`   the census records: of the computation's commit, with their end lines${recs.some((r) => r.stopped) ? `; stopped by the note's limit (${CENSUS_HOURS} h): ${recs.filter((r) => r.stopped).map((r) => r.id).join(', ')}` : ', none stopped by the note\'s limit'}; the sample records: of the computation's commit, with their end lines; the three census checks: valid`);

// 2. The census of each window
out('\n2. The census of each window (every cell, both phases of every epoch)');
for (const r of recs) {
  const E = r.C.at(-1), ep = r.C.filter((l) => l.type === 'epoch'), ev = r.C.filter((l) => l.type === 'acquisition');
  out(`   ${r.soup}, ${r.id}: the window (${E.w0}, ${E.census}], ${E.epochs} epochs counted${r.stopped ? ` of ${E.census - E.w0}: STOPPED by the note's limit at ${E.end}, not complete` : ''}; heritable at its start ${fmt(E.heritableAtStart)} cells of ${fmt(r.C[0].size[0] * r.C[0].size[1])}`);
  out(`      acquisitions ${fmt(E.acquisitions)} (${fmt(E.acqM)} at the mutations, ${fmt(E.acqI)} at the interactions); losses ${fmt(E.losses)}; changes of a heritable cell ${fmt(E.changes)}`);
  const per = [];
  for (let s = E.from ?? E.w0; s < E.end; s += 50) per.push(ev.filter((x) => x.epoch > s && x.epoch <= s + 50).length);
  out(`      acquisitions per 50 epochs: ${per.join(' ')}`);
  const dd = describeEvents(r.C);   // descriu.mjs: the status made again from the events, the acquisitions' fates, the partner's status
  if (dd.statusCellsDiffering) stop(`${r.id}: the status made again from the events differs from the census's status lines in ${dd.statusCellsDiffering} cells`);
  for (const l of describeLine(dd)) out(`      ${l}`);
  const sec = ep.map((l) => l.seconds);
  out(`      cost: ${fmt(E.secondsW0)} s at the start, ${fmt(E.secondsWindow)} s in the window (per epoch: median ${fmt(q(sec, 0.5), 1)} s, max ${fmt(Math.max(...sec), 1)} s); ${fmt(E.heritabilityTests)} census tests (${fmt(E.secondsTests)} s of them); memory ${fmt(E.rssPeakMB)} MB; the record ${fmt(r.censusBytes / 1048576, 1)} MB`);
}

// 3. The sample of each window, validated
out('\n3. The sample of each window, by valida4.mjs (validateSample)');
const her = createHeritability();
const carries = createCarries(createRawTest());
const pilot = pilotFacts(list, (rel) => readFileSync(join(ROOT, rel)));
for (const r of recs) {
  if (!r.S) { r.chains = []; out(`   ${r.soup}, ${r.id}: ${r.stopped ? 'the census stopped by the note\'s limit' : 'no acquisition in the window'}, no sample`); continue; }
  const v = validateSample({ list, listSha256: sha256(listText), sample: r.S, census: r.C, censusSha256: r.censusSha256, pilot, code: CODE ?? r.S[0].code, winMin: T, her, carries, pick, test: !!TEST });
  if (!TEST && (r.S[0].seed !== SAMPLE_SEED || r.S[0].k !== Math.min(K, r.C.at(-1).acquisitions))) stop(`${r.id}: the sample is not the note's (its seed or K)`);
  if (v.problems.length) stop(`${r.id}: ${v.problems.slice(0, 5).join(' | ')}`);
  r.chains = r.S.slice(1, -1);
  const Z = r.S.at(-1);
  if (!r.chains.length) { out(`   ${r.soup}, ${r.id}: valid, but STOPPED by the note's limit (${SAMPLE_HOURS} h) before any chain: no chain's cost`); continue; }
  const sec = r.chains.map((l) => l.cost.seconds), hops = r.chains.map((l) => l.chain.hops.length);
  const ends = {};
  for (const l of r.chains) { const k = endClass(l.chain); ends[k] = (ends[k] ?? 0) + 1; }
  out(`   ${r.soup}, ${r.id}: valid, ${v.n} chains of ${fmt(r.C.at(-1).acquisitions)} acquisitions${Z.stopped !== null ? ` (STOPPED by the note's limit, ${SAMPLE_HOURS} h, after ${Z.stopped} of the ${r.S[0].k} drawn: a random part of them, the draw's order)` : ''}`);
  out(`      a chain's cost: mean ${fmt(mean(sec), 1)} s, median ${fmt(q(sec, 0.5), 1)} s, 90th percentile ${fmt(q(sec, 0.9), 1)} s, max ${fmt(Math.max(...sec), 1)} s; hops: median ${q(hops, 0.5)}, max ${Math.max(...hops)}`);
  out(`      the world again ${fmt(Z.secondsRun)} s; ${fmt(Z.replays)} segments run again; memory at the end ${fmt(Z.rssPeakMB)} MB; the record ${fmt(r.sampleBytes / 1024, 0)} KB (${fmt(r.sampleBytes / r.chains.length / 1024, 1)} KB a chain)`);
  out(`      how they end (descriptive, ${r.chains.length} chains, not the window's classes): ${Object.entries(ends).map(([k, x]) => `${k} ${x}`).join(', ')}`);
}

// 4. The budget of the record of every acquisition of each window
out(`\n4. The budget of the record of every acquisition, per window (the limit: ${fmt(LIMIT_SECONDS / 3600)} hours of one process)`);
for (const r of recs) {
  const E = r.C.at(-1), N = E.acquisitions, sec = r.chains.map((l) => l.cost.seconds);
  const census = E.seconds;
  if (r.stopped) {
    const ep = r.C.filter((l) => l.type === 'epoch').map((l) => l.seconds), left = E.census - E.end;
    const last50 = ep.slice(-50), rate = mean(ep), rateLast = mean(last50);
    out(`   ${r.soup}, ${r.id}: the census alone did not fit in the note's limit (${CENSUS_HOURS} h): ${E.epochs} epochs of ${E.census - E.w0} in ${fmt(E.secondsWindow / 3600, 1)} h; the ${fmt(left)} epochs left, at the mean of the epochs counted, ${fmt(left * rate / 3600, 1)} h more, at the mean of the last 50, ${fmt(left * rateLast / 3600, 1)} h (an extrapolation, not a measure): the record of every acquisition of this window does not fit in two days, already at the census`);
    continue;
  }
  if (!N) { out(`   ${r.soup}, ${r.id}: the census ${fmt(census / 3600, 1)} h, and no acquisition to follow`); continue; }
  if (!sec.length) { out(`   ${r.soup}, ${r.id}: the census ${fmt(census / 3600, 1)} h; no chain was done before the sample's limit, so no chain's cost to budget with`); continue; }
  const rng = makeRng(BOOT_SEED, 'v2');
  const boots = [];
  for (let b = 0; b < BOOT; b++) { let s = 0; for (let i = 0; i < sec.length; i++) s += sec[(rng() * sec.length) | 0]; boots.push(s / sec.length); }
  const m = mean(sec), lo = q(boots, 0.05), hi = q(boots, 0.95), p90 = q(sec, 0.9);
  const total = census + N * m;
  const fits = total <= LIMIT_SECONDS;
  const room = Math.max(0, LIMIT_SECONDS - census);
  out(`   ${r.soup}, ${r.id}: the census ${fmt(census / 3600, 1)} h; from ${sec.length} chains${sec.length < r.S[0].k ? ` (the sample stopped by its limit, of ${r.S[0].k})` : ''}, the chains of all ${fmt(N)} acquisitions ${fmt(N * m / 3600, 1)} h at the mean [${fmt(N * lo / 3600, 1)}; ${fmt(N * hi / 3600, 1)}], ${fmt(N * p90 / 3600, 1)} h at the 90th percentile; in all ${fmt(total / 3600, 1)} h: ${fits ? 'inside the limit' : `over the limit; the chains that fit after the census, at the mean: ${fmt(Math.floor(room / m))} (${fmt(100 * Math.floor(room / m) / N, 1)} %)`}`);
  out(`      the records: the census ${fmt(r.censusBytes / 1048576, 1)} MB; the chains of all, at the sample's size per chain, ${fmt(N * r.sampleBytes / r.chains.length / 1048576, 0)} MB`);
}
out('\nThe reading is the note\'s (README.md, "What would change my mind"), by the rules fixed before.');
