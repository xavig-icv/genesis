// The instrument, closed (exploratory; the note, README.md): the constants the choice of the window rule, the checks and the reading share.
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';
import { TRIALS, NEED, MAX_HOPS, WINDOW_BYTES } from './cadena4.mjs';
import { ROOT } from '../registre-copies/dades.mjs';
export { readInterval } from '../herencia/comu.mjs';

export const HERE = 'fase2/resultats/arrelament/tancament';
export const HER = 'fase2/resultats/arrelament/herencia';          // entry 32's note: its records, read as they are
export const OLD = 'fase2/resultats/arrelament/regla-corregida';   // entry 31's note: its list, as it is
export const LIST = `${OLD}/llista.json`;
export const LIST_SHA256 = '8ac1c9aee0ed4856ec37e3f0d5f467770229e4de7d4157e0afabdc044f2c05c4';
export const BRANCHES = ['7014-continue-natural', '7037-shuffle-all-natural'];   // entry 32's two real windows
export const HER_CODE = '6185c700';                                // the commit entry 32's records were made from
export const STEP = 50;
export const FOLLOW_RADIUS = 4;
// the window rules tried (AUD-248): at least this many of a window's 16 bytes among the bytes given or followed; 16 is entry 32's
export const CANDIDATES = [16, 15, 14, 13, 12];
export const TRIA = `${HERE}/tria.json`;                           // the rule chosen by elige.mjs, from the note's commit
// the rules a record's start line carries, with the window rule chosen (the next step's records; this note makes none)
export const rules = (winMin) => ({ trials: TRIALS, need: NEED, maxHops: MAX_HOPS, step: STEP, followRadius: FOLLOW_RADIUS, fill: 'inert', decision: 'by heredity', follow: 'copies', window: WINDOW_BYTES, winMin, need2: 'holder' });
// the rule chosen: tria.json, written by elige.mjs (null if it is not there yet)
export function readTria() {
  const f = join(ROOT, TRIA);
  if (!existsSync(f)) return null;
  const t = JSON.parse(readFileSync(f, 'utf8'));
  if (!CANDIDATES.includes(t.winMin)) throw new Error(`tria.json: a window rule that is not one of the candidates (${t.winMin})`);
  return t;
}
