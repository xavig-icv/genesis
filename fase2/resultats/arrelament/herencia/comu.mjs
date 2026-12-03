// The instrument, decided by heredity (exploratory; the note, README.md): the constants the runs, the validation and the reading share.
import { TRIALS, NEED, MAX_HOPS } from './cadena3.mjs';

export const HERE = 'fase2/resultats/arrelament/herencia';
export const OLD = 'fase2/resultats/arrelament/regla-corregida';   // entry 31's note: its list and its records, as they are
export const LIST = `${OLD}/llista.json`;                          // entry 31's list of the 55 failed appearances, as it is
export const LIST_SHA256 = '8ac1c9aee0ed4856ec37e3f0d5f467770229e4de7d4157e0afabdc044f2c05c4';
export const BRANCHES = ['7014-continue-natural', '7037-shuffle-all-natural'];   // the two real windows of the cost (the note)
export const STEP = 50;            // the checkpoints' spacing: segments (s, s + 50], as entries 30 and 31
export const FOLLOW_RADIUS = 4;    // the neighbours followed with each cell asked for (the pairing radius is 2)
// the rules a record's start line must carry
export const RULES = { trials: TRIALS, need: NEED, maxHops: MAX_HOPS, step: STEP, followRadius: FOLLOW_RADIUS, fill: 'inert', decision: 'by heredity', follow: 'copies' };

// An interval of a ratio, read (AU2-249, audit 48: entry 31's analysis would have printed "contains 1" for an interval wholly below 1)
export function readInterval(ci) {
  if (!Array.isArray(ci) || ci.length !== 2 || !ci.every((v) => typeof v === 'number' && Number.isFinite(v)) || ci[0] > ci[1]) return 'not computable';
  if (ci[0] > 1) return 'above 1';
  if (ci[1] < 1) return 'below 1';
  return 'contains 1';
}
