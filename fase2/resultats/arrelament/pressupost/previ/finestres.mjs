// The budget (exploratory), before the note: how many heritable cells the pilot's inert census saw over each census window of entry 31's
// list (its sample of 4,096 cells of 131,072), to know how full a window can get before fixing the census's limit. It prints the table that
// was first printed by hand (previ/registre.txt, the block "by hand"); it reads only the list and the pilot records' 'inert' lines, which the
// pilot's analysis and the notes of entries 30 to 34 have read.
//
//   node fase2/resultats/arrelament/pressupost/previ/finestres.mjs
import { readFileSync } from 'fs';
import { join } from 'path';
import { ROOT, sha256 } from '../../registre-copies/dades.mjs';
import { LIST, LIST_SHA256, EXCLUDED } from '../comu.mjs';

const text = readFileSync(join(ROOT, LIST));
if (sha256(text) !== LIST_SHA256) throw new Error('the list is not entry 31\'s');
const L = JSON.parse(text.toString());
let most = 0;
for (const b of L.branches) {
  const rec = readFileSync(join(ROOT, b.record));
  if (sha256(rec) !== b.recordSha256) throw new Error(`the pilot record of ${b.id} is not the list's`);
  const inert = rec.toString().trim().split('\n').map((l) => JSON.parse(l)).filter((l) => l.type === 'inert');
  for (const c of b.censuses) {
    const seen = inert.filter((l) => l.epoch >= c.w0 && l.epoch <= c.epoch);
    const key = `${b.id}:${c.epoch}`;
    const last = seen.at(-1);
    if (!EXCLUDED.includes(key)) most = Math.max(most, last.heritable / last.sample);
    console.log(`${b.soup.padEnd(12)} ${key.padEnd(31)} ${EXCLUDED.includes(key) ? 'out of the draw' : 'in the draw    '} length ${c.epoch - c.w0}; the inert census over (w0, census]: ${seen.map((l) => `${l.heritable}/${l.sample}`).join(' ')}`);
  }
}
console.log(`the most at a window's end, of the windows in the draw: ${(100 * most).toFixed(1)} % of the sample, about ${Math.round(most * 131072)} cells of 131,072`);
