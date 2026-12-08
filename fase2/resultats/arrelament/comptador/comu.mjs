// The counter (exploratory; the note, README.md): the constants the checks, the records and the analysis share. The window rule is the
// one the closing note chose (../tancament/tria.json, 15 of 16), read as it is and checked against its SHA-256: this note chooses nothing.
import { readFileSync } from 'fs';
import { join } from 'path';
import { TRIALS, NEED, MAX_HOPS, WINDOW_BYTES } from './cadena5.mjs';
import { ROOT, sha256 } from '../registre-copies/dades.mjs';
export { readInterval } from '../herencia/comu.mjs';

export const HERE = 'fase2/resultats/arrelament/comptador';
export const HER = 'fase2/resultats/arrelament/herencia';          // entry 32's note: its two records, read as they are
export const CLOSING = 'fase2/resultats/arrelament/tancament';     // entry 33's note: its rule, as it is
export const OLD = 'fase2/resultats/arrelament/regla-corregida';   // entry 31's note: its list and its record of 7037 (R22), as they are
export const LIST = `${OLD}/llista.json`;
export const LIST_SHA256 = '8ac1c9aee0ed4856ec37e3f0d5f467770229e4de7d4157e0afabdc044f2c05c4';
export const BRANCHES = ['7014-continue-natural', '7037-shuffle-all-natural'];   // entry 32's two real windows
export const HER_CODE = '6185c700';                                // the commit entry 32's records were made from
export const STEP = 50;
export const FOLLOW_RADIUS = 4;
// the window rules a check can be run with (the closing note's candidates): the checks run with each before the note (AUD-254)
export const CANDIDATES = [16, 15, 14, 13, 12];
// the closing note's choice, as git keeps it (written by its elige.mjs from 81d66481): the SHA-256 of its text with LF line endings
export const TRIA = `${CLOSING}/tria.json`;
export const TRIA_SHA256 = '4d4a99ed6c43ef14aca194f2497bc49f5b07d676e8e91f2162820b559b5761c8';
// the rules a record's start line carries: the closing note's, with this note's counter (`moved`, the distinct bytes followed that moved
// within the cell during a walk; `moves`, the moves themselves, one per byte followed and interaction: AUD-253 = AU2-259)
export const rules = (winMin) => ({ trials: TRIALS, need: NEED, maxHops: MAX_HOPS, step: STEP, followRadius: FOLLOW_RADIUS, fill: 'inert', decision: 'by heredity', follow: 'copies', window: WINDOW_BYTES, winMin, need2: 'holder', counter: 'moved: positions; moves: events' });
// the closing note's rule: tria.json, checked against its SHA-256 (it throws if it is not that file)
export function readTria() {
  const text = readFileSync(join(ROOT, TRIA)).toString().split('\r').join('');
  if (sha256(Buffer.from(text)) !== TRIA_SHA256) throw new Error('tria.json is not the closing note\'s (its SHA-256)');
  const t = JSON.parse(text);
  if (!CANDIDATES.includes(t.winMin)) throw new Error(`tria.json: a window rule that is not one of the candidates (${t.winMin})`);
  return t;
}
