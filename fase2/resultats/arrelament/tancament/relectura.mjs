// The instrument, closed (exploratory; the note, README.md): entry 32's two records, read again with this note's rules, without running any
// branch. What the record of each chain saves is enough for two of the corrections, at every hop: the test of need at a hop whose bytes
// given do not carry the holder's heredity there (the holder's state is the next stop's state followed, or the end's), and the window rule
// at a holder (a holder's state that holds a window of a lineage detected before is saved, as its context or as an end's state, with the
// positions it gave). It is not enough for the window rule on a walk (the states inside a walk are not saved), nor for the bytes moved: a
// walk could end sooner with a looser rule, and the next step's record runs the rules themselves. Read again:
//   1. the two records, valid by entry 32's validator (../herencia/valida.mjs, as computed), and the list and the pilot's records against
//      their SHA-256 (AU2-250);
//   2. AUD-250 on the records: after each hop to the step's own cell at its point, the state followed next is that step's state before;
//   3. each chain's end under the window rule chosen (tria.json) at the holders and the test of need, and the hops it makes; the appearances'
//      classes, with the origin rule, before and after, and which reach their end through a recombined hop (N-3).
//
//   node fase2/resultats/arrelament/tancament/relectura.mjs > fase2/resultats/arrelament/tancament/relectura-sortida.txt
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { ROOT, sha256 } from '../registre-copies/dades.mjs';
import { CarrierIndex } from '../registre-copies/traca.mjs';
import { fromHex } from '../../../inert.js';
import { codeVersion } from '../../../../eines/b1-comu.mjs';
import { validate as validate32, pilotFacts as pilotFacts32 } from '../herencia/valida.mjs';
import { createHeritability, createRawTest, createCarries, heldCover, maskFromHex, appearanceClass, byOrigin, birthKey, endClass, NEED } from './cadena4.mjs';
import { HER, LIST, LIST_SHA256, BRANCHES, HER_CODE, readTria } from './comu.mjs';

const out = (s = '') => console.log(s);
const wi = process.argv.indexOf('--winmin');
const tria = wi >= 0 ? { winMin: Number(process.argv[wi + 1]) } : readTria();
if (!tria || ![16, 15, 14, 13, 12].includes(tria.winMin)) { console.error('relectura: no window rule (tria.json from elige.mjs, or --winmin N)'); process.exit(2); }
const T = tria.winMin;
const gz = (f) => gunzipSync(readFileSync(f)).toString().trim().split('\n').map((l) => JSON.parse(l));
const bytesOf = (s) => Uint8Array.from(s.match(/../g), (x) => parseInt(x, 16));
out(`The instrument, closed: entry 32's two records, read again with this note's rules (exploratory). The code: ${codeVersion()}, ${process.version}. The window rule: ${T} of 16 (${wi >= 0 ? 'given' : 'tria.json'}).`);

// 1. The records and their sources
out('\n1. The records and their sources');
const listText = readFileSync(join(ROOT, LIST));
const list = JSON.parse(listText.toString());
const shaList = sha256(listText);
const shaPilot = BRANCHES.map((id) => { const b = list.branches.find((z) => z.id === id); return { id, ok: sha256(readFileSync(join(ROOT, b.record))) === b.recordSha256 }; });
out(`   the list: ${shaList === LIST_SHA256 ? 'its SHA-256 is the note\'s' : 'NOT the note\'s'}; the pilot's records of the two branches: ${shaPilot.map((x) => `${x.id}, ${x.ok ? 'the list\'s SHA-256' : 'NOT the list\'s'}`).join('; ')} (AU2-250; the start captures were checked by cadenes.mjs before each run, and entry 32's records do not carry their SHA-256)`);
const dir = join(ROOT, HER, 'registres');
const files = readdirSync(dir).filter((f) => f.endsWith('.jsonl.gz'));
const records = new Map(BRANCHES.map((id) => [id, gz(join(dir, `${id}.jsonl.gz`))]));
const her = createHeritability();
const carries = createCarries(createRawTest());
const readJsonl = (rel) => readFileSync(join(ROOT, rel), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const v = validate32({ list, records, files, pilot: pilotFacts32(list, readJsonl), code: HER_CODE, her, carries, branches: BRANCHES });
if (shaList !== LIST_SHA256 || shaPilot.some((x) => !x.ok) || v.problems.length) { out(`   not valid: ${v.problems.join(' | ')}`); out('\nNothing more is read.'); process.exit(1); }
out(`   ${BRANCHES.join(' and ')}: valid by entry 32's validator (every stop's decision made again); ${v.n} chains`);

// 2. AUD-250 on the records
out('\n2. After a hop to the step\'s own cell at its point, the state followed next is the step\'s state before (AUD-250)');
const pointOf = (epoch, step) => (step === 'interaction' ? { e: epoch, ph: 'M' } : { e: epoch - 1, ph: 'I' });
const nextState = (ch, i) => (i + 1 < ch.hops.length ? ch.hops[i + 1].s0 : ['birth', 'assembled'].includes(ch.end) ? ch.s0 : ch.end === 'earlier lineage' && ch.where === 'given' ? ch.state : null);
let selfHops = 0, selfSame = 0, selfUnknown = 0;
const lines = [];
for (const id of BRANCHES) for (const l of records.get(id)) if (l.type === 'appearance' || l.type === 'reference') lines.push({ id, l });
for (const { l } of lines) for (const x of l.cells) x.chain.hops.forEach((h, i) => {
  const X = pointOf(h.epoch, h.step);
  if (h.to !== h.cell || h.toEpoch !== X.e || h.toPhase !== X.ph) return;
  selfHops++;
  const n = nextState(x.chain, i);
  if (n === null) selfUnknown++; else if (n === h.states.before) selfSame++;
});
out(`   ${selfHops} such hops: the next state is the step's state before at ${selfSame}, another at ${selfHops - selfSame - selfUnknown}, not saved at ${selfUnknown}`);

// 3. Each chain's end, read again
out(`\n3. Each chain's end with this note's rules at the holders (the test of need; the window rule, ${T} of 16), without running anything`);
const indexOf = (dominant, other) => {
  if (!dominant.length && !other.length) return null;
  const ix = new CarrierIndex();
  if (dominant.length) ix.add(dominant.map(fromHex), 1);
  if (other.length) ix.add(other.map(fromHex), 2);
  return ix;
};
let nChains = 0, changed = 0, hopsBefore = 0, hopsAfter = 0, needTests = 0, needLess = 0;
const changes = [];
function reread(ch, ix) {
  for (let i = 0; i < ch.hops.length; i++) {
    const h = ch.hops[i];
    const src = h.material.sources.find((z) => z.cell === h.to && z.e === h.toEpoch && z.ph === h.toPhase);
    const holderState = nextState(ch, i) ?? h.context?.state ?? null;
    // the test of need, at the hop (before the chain moves)
    if (h.choice === 'holder' && h.holderTest.k < NEED && holderState) {
      needTests++;
      const n = carries(bytesOf(holderState), maskFromHex(src.at).map((v) => 1 - v));
      if (n.carries) { needLess++; return { end: 'made at the copy', hop: i, hops: i, recombined: ch.hops.slice(0, i).filter((z) => z.choice === 'recombined').length, why: `the holder ${h.to}@${h.toEpoch}${h.toPhase} does not need the bytes it gave (${n.k} of ${n.t})` }; }
    }
    // the window rule, at the holder the hop moves to
    if (ix && holderState) {
      const g = heldCover(ix, bytesOf(holderState), maskFromHex(src.at), T);
      if (g.bits) {
        if (i === ch.hops.length - 1 && ch.end === 'earlier lineage' && ch.where === 'given') return null;   // as made
        return { end: 'earlier lineage', where: 'given', hops: i + 1, recombined: ch.hops.slice(0, i + 1).filter((z) => z.choice === 'recombined').length, why: `at ${h.to}@${h.toEpoch}${h.toPhase}, ${g.cover} of a window's 16 bytes among the bytes given` };
      }
    }
  }
  return null;
}
const endAfter = new Map();
for (const { id, l } of lines) {
  const c = list.branches.find((b) => b.id === id).censuses.find((z) => z.epoch === l.census);
  const y = l.type === 'appearance' ? c.appearances.find((z) => z.id === l.id) : c.references.find((z) => z.id === l.id);
  const ix = l.type === 'appearance' ? indexOf(c.earlier.dominant, c.earlier.other) : indexOf(y.earlier, []);
  for (const x of l.cells) {
    const ch = x.chain;
    nChains++;
    hopsBefore += ch.hops.length;
    const r = reread(ch, ix);
    const after = r ? { ...r, cell: ch.cell, epoch: ch.epoch, step: ch.step } : ch;
    hopsAfter += r ? r.hops : ch.hops.length;
    endAfter.set(`${id}:${l.type}:${l.id}:${x.cell}`, after);
    if (r) { changed++; changes.push(`${id} ${l.type} ${l.id}, cell ${x.cell}: ${endClass(ch)} after ${ch.hops.length} hops, now ${endClass({ ...r, recombined: r.recombined })} after ${r.hops} (${r.why})`); }
  }
}
out(`   ${nChains} chains; tests of need made: ${needTests} (the holder does not need the bytes: ${needLess}); chains whose end changes: ${changed}; hops, ${hopsBefore} as made, ${hopsAfter} with this note's rules at the holders`);
for (const s of changes) out(`      ${s}`);

// The appearances' classes, with the origin rule (a birth an earlier lineage's chains reach is its origin: entry 31's analysis), before and after
out('\n   The appearances\' classes (the end of more than half of their cells, else mixed; with the origin rule), as made and with this note\'s rules at the holders:');
for (const { id, l } of lines.filter((z) => z.l.type === 'appearance')) {
  const L = records.get(id);
  const prior = L.filter((z) => (z.type === 'reference' && z.census === l.census) || (z.type === 'appearance' && z.census < l.census));
  const births = (get) => new Set(prior.flatMap((z) => z.cells.map((x) => get(z, x)).filter((ch) => ch.end === 'birth').map(birthKey)));
  const asMade = births((z, x) => x.chain), after = births((z, x) => endAfter.get(`${id}:${z.type}:${z.id}:${x.cell}`));
  const e0 = l.cells.map((x) => byOrigin(x.chain, asMade)), e1 = l.cells.map((x) => byOrigin(endAfter.get(`${id}:appearance:${l.id}:${x.cell}`), after));
  out(`      ${id} ${l.id}: ${appearanceClass(e0.map((ch) => ch.end))} -> ${appearanceClass(e1.map((ch) => ch.end))}; the cells' ends: ${e1.map((ch) => `${endClass(ch)}${ch.byOrigin ? ' (by origin)' : ''}`).join('; ')}`);
}
