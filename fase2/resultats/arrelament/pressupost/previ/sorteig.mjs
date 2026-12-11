// The budget (exploratory): a check after the run, outside the planned steps (declared in the README, "How the run went"). The note drew
// the three soups' windows with one seed (WINDOW_SEED) and the three windows' check segments with one seed (SEGMENT_SEED). eines/tria.mjs's
// pick draws one item as its seed's first number times the list's length, so one seed puts the three draws at the same place of their
// lists. This prints that first number and the index each draw gives, from the seeds and the lists' lengths alone (no record is read): the
// windows' lists of 16, 12 and 8 (README, "The windows, drawn blind") and the segments' lists of 25, 25 and 15 (comprova/*.txt).
//
//   node fase2/resultats/arrelament/pressupost/previ/sorteig.mjs
import { pick } from '../../../../../eines/tria.mjs';
import { makeRng } from '../../../../../fase1/soup.js';
import { WINDOW_SEED, SEGMENT_SEED, SOUPS } from '../comu.mjs';

const range = (n) => Array.from({ length: n }, (_, i) => i);
for (const [what, seed, sizes] of [['the windows', WINDOW_SEED, [16, 12, 8]], ['the check segments', SEGMENT_SEED, [25, 25, 15]]]) {
  const u = makeRng(seed, 'v2')();
  console.log(`${what}: the seed ${seed}, its first number ${u.toFixed(6)}`);
  sizes.forEach((n, i) => {
    const [j] = pick(seed, 1, range(n));
    console.log(`   ${SOUPS[i]}: of ${n}, the index ${j} (${j === 0 ? 'the first' : j === n - 1 ? 'the last' : 'inside'}); floor(u * n) = ${Math.floor(u * n)}`);
  });
}
