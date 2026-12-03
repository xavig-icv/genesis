// The instrument, decided by heredity (exploratory; the note, README.md): what the note reads from its two real windows, and nothing else.
//
//   node fase2/resultats/arrelament/herencia/cost.mjs --code COMMIT
//
// 1. The two records (registres/), validated with every decision made again from the states and the positions saved (valida.mjs, with the
//    census's test and the heredity test of cadena3.mjs). If either is not valid, nothing more is read (exit code 1).
// 2. The cost of each branch: the world's run, the chains, the segments run again, the census tests (of states, and of the states made of
//    kept and inert bytes), the peak memory while the chains were made; against entry 31's records of the same branches (6 at a time) and
//    entry 31's short test (7014, alone).
// 3. The one question fixed before on 7037 (11000:1): does the walk go past the step where entry 31's rule found a birth by renewal (cell
//    87124, the interaction of epoch 10,951), and where does its chain end? With the holders whose state holds a window of a lineage detected
//    before outside the bytes they gave (the holder's context: noted on the hop, not an end; AU2-244).
// No other class, end or chain of the two records is read.
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { ROOT } from '../registre-copies/dades.mjs';
import { createHeritability, createRawTest, createCarries } from './cadena3.mjs';
import { validate, pilotFacts } from './valida.mjs';
import { HERE, OLD, LIST, BRANCHES } from './comu.mjs';

const args = process.argv.slice(2);
const code = args[0] === '--code' ? args[1] : null;
if (!code || args.length !== 2) { console.error('usage: node cost.mjs --code COMMIT'); process.exit(2); }
const out = (s = '') => console.log(s);
const gz = (f) => gunzipSync(readFileSync(f)).toString().trim().split('\n').map((l) => JSON.parse(l));
const readJsonl = (rel) => readFileSync(join(ROOT, rel), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const list = JSON.parse(readFileSync(join(ROOT, LIST), 'utf8'));
const dir = join(ROOT, HERE, 'registres');
const files = readdirSync(dir).filter((f) => f.endsWith('.jsonl.gz'));
const records = new Map(BRANCHES.filter((id) => files.includes(`${id}.jsonl.gz`)).map((id) => [id, gz(join(dir, `${id}.jsonl.gz`))]));
const her = createHeritability();
const raw = createRawTest();
const carries = createCarries(raw);
out(`The instrument, decided by heredity: the two real windows (exploratory). The analysis: ${process.version}; the computation's commit, ${code}.`);

out('\n1. The records, validated (every decision made again)');
const v = validate({ list, records, files, pilot: pilotFacts(list, readJsonl), code, her, carries, branches: BRANCHES });
if (v.problems.length) { out(`   not valid: ${v.problems.join(' | ')}`); out('\nNothing more is read.'); process.exit(1); }
out(`   ${BRANCHES.join(' and ')}: valid, against the list, the pilot's records and the commit; ${v.n} chains, every decision made again (${raw.tests()} census tests of kept and inert bytes, ${her.tests()} of states)`);

out('\n2. The cost (seconds; entry 31: its full run, 6 branches at a time, and its short test of 7014, alone)');
const old = (id) => gz(join(ROOT, OLD, 'registres', `${id}.jsonl.gz`)).at(-1);
const shortOld = gz(join(ROOT, OLD, 'prova', '7014-continue-natural.jsonl.gz')).at(-1);
for (const id of BRANCHES) {
  const Z = records.get(id).at(-1), O = old(id);
  out(`   ${id}: the world ${Z.secondsRun} s, the chains ${Z.secondsChains} s, ${Z.seconds} s in all; ${Z.replays} segments run again (${Z.replayedEpochs} epochs); ${Z.heritabilityTests} census tests of states, ${Z.rawTests} of kept and inert bytes (${Z.carriesCalls} heredity tests of a set of bytes); peak memory ${Z.rssPeakMB} MB`);
  out(`      entry 31: ${O.seconds} s in all (the world ${O.secondsRun} s), ${O.replays} segments run again, ${O.heritabilityTests} census tests; ${O.rssMB} MB after each census's chains (not the peak)${id === '7014-continue-natural' ? `; its short test, alone: ${shortOld.seconds} s (the world ${shortOld.secondsRun} s)` : ''}`);
  out(`      the chains against entry 31's (its total less its world): ${(Z.secondsChains / (O.seconds - O.secondsRun)).toFixed(2)} times${id === '7014-continue-natural' ? `; against its short test's: ${(Z.secondsChains / (shortOld.seconds - shortOld.secondsRun)).toFixed(2)} times` : ''}`);
}

out('\n3. 7037 (11000:1): the step where entry 31\'s rule found a birth by renewal (cell 87124, the interaction of epoch 10,951)');
{
  const y = records.get('7037-shuffle-all-natural').find((l) => l.type === 'appearance' && l.id === '11000:1');
  for (const { cell, chain: ch } of y.cells) {
    const stops = [...ch.hops, ...(ch.end === 'birth' || ch.end === 'assembled' ? [ch] : [])];
    const there = stops.filter((x) => x.cell === 87124 && x.epoch === 10951);
    const past = ch.hops.some((x) => x.to === 87124 || x.cell === 87124) || ch.cell === 87124;
    out(`   cell ${cell}: ${there.length ? `the chain stops there (${there.map((x) => `${x.kind}${x.to !== undefined ? `, to ${x.to}` : `, ${x.end}`}`).join('; ')})` : past ? 'the chain reaches cell 87124, and its walk goes past the step of epoch 10,951 without stopping' : 'the chain does not reach cell 87124'}`);
    out(`      its end: ${ch.end}${ch.where ? ` (${ch.where}${ch.bits ? `, bits ${ch.bits}` : ''})` : ''}${ch.kind ? ` by ${ch.kind}` : ''} at ${ch.cell}${ch.epoch !== undefined ? `@${ch.epoch}${ch.phase ?? ''}` : ''}, after ${ch.hops.length} hops (${ch.recombined} recombined)`);
    const ctx = ch.hops.filter((x) => x.context);
    out(`      holders whose state holds a window of a lineage detected before outside the bytes they gave (noted, not an end): ${ctx.length ? ctx.map((x) => `${x.to}@${x.toEpoch}${x.toPhase} (bits ${x.context.bits})`).join(', ') : 'none'}`);
  }
}
