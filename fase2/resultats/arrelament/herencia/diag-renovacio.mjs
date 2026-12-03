// The instrument, decided by heredity (exploratory; the note, README.md): why the validator rejects the two real records. After the note,
// outside its planned steps (recorded in previ/): it reads only the renewal steps of the chains (the hops and the ends whose kind is a
// renewal), and of each the positions followed, those still the cell's own, the cell itself as a holder at the step's point and the three
// parts of the new bytes. No class, end or chain's result is printed.
//
//   node fase2/resultats/arrelament/herencia/diag-renovacio.mjs
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { gunzipSync } from 'zlib';
import { ROOT } from '../registre-copies/dades.mjs';
import { NEED, maskFromHex, popcount } from './cadena3.mjs';
import { HERE } from './comu.mjs';

const P = 64;
const ALL = new Uint8Array(P).fill(1);
const pointOf = (epoch, step) => (step === 'interaction' ? { e: epoch, ph: 'M' } : { e: epoch - 1, ph: 'I' });
const dir = join(ROOT, HERE, 'registres');
const kinds = new Map();
const examples = [];
let renewals = 0;

function look(x, F, where) {
  if (x.kind !== 'renewal') return;
  renewals++;
  const m = x.material, own = maskFromHex(x.own.mask), X = pointOf(x.epoch, x.step);
  const self = m.sources.find((s) => s.cell === x.cell && s.e === X.e && s.ph === X.ph);
  const selfM = self ? maskFromHex(self.mask) : new Uint8Array(P);
  const why = Object.fromEntries(['start', 'mutation', 'arith'].map((k) => [k, maskFromHex(m.why[k])]));
  const other = new Uint8Array(P);
  for (const s of m.sources) if (s !== self) maskFromHex(s.mask).forEach((v, j) => { other[j] |= v; });
  let missing = 0, extra = 0;
  const part = { start: 0, mutation: 0, arith: 0, otherHolder: 0, none: 0 };
  for (let j = 0; j < P; j++) {
    const want = own[j] & F[j];
    if (want && !selfM[j]) {
      missing++;
      if (why.arith[j]) part.arith++; else if (why.mutation[j]) part.mutation++; else if (why.start[j]) part.start++;
      else if (other[j]) part.otherHolder++; else part.none++;
    }
    if (selfM[j] && !want) extra++;
  }
  if (!missing && !extra && self) return;
  const key = `${self ? 'self held' : 'no self holder'}; own bytes followed not held by the cell: ${missing} (made by '+'/'-' ${part.arith}, by a mutation ${part.mutation}, at the window's start ${part.start}, given by another holder ${part.otherHolder}, none ${part.none}); held but not own: ${extra}`;
  const gist = `${self ? 'self held' : 'no self holder'}; missing ${['arith', 'mutation', 'start', 'otherHolder', 'none'].filter((k) => part[k]).join('+') || '-'}; extra ${extra ? 'yes' : 'no'}`;
  kinds.set(gist, (kinds.get(gist) ?? 0) + 1);
  if (examples.length < 12) examples.push(`${where}, epoch ${x.epoch} (${x.step}): own followed ${popcount(own.map((v, j) => v & F[j]))} of ${popcount(F)} followed; ${key}`);
}

for (const f of readdirSync(dir).filter((f) => f.endsWith('.jsonl.gz')).sort()) {
  const L = gunzipSync(readFileSync(join(dir, f))).toString().trim().split('\n').map((l) => JSON.parse(l));
  for (const l of L.slice(1, -1)) for (const c of l.cells ?? []) {
    const ch = c.chain;
    if (!ch?.hops) continue;
    let F = ALL;
    ch.hops.forEach((x, i) => {
      look(x, F, `${f.replace('.jsonl.gz', '')} ${l.id} cell ${c.cell} hop ${i}`);
      const to = x.material?.sources?.find((z) => z && z.cell === x.to && z.e === x.toEpoch && z.ph === x.toPhase);
      F = x.choice === 'holder' && to && x.holderTest && x.holderTest.k >= NEED ? maskFromHex(to.at) : ALL;
    });
    if (ch.kind) look(ch, F, `${f.replace('.jsonl.gz', '')} ${l.id} cell ${c.cell} end step`);
  }
}

console.log(`Renewal steps in the two records: ${renewals}. Those the validator's renewal check rejects, by what the cell itself holds:`);
for (const [k, v] of [...kinds].sort((a, b) => b[1] - a[1])) console.log(`  ${v}  ${k}`);
console.log('\nThe first ones:');
for (const e of examples) console.log(`  ${e}`);
