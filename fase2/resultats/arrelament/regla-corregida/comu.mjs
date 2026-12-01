// The chain's rule, corrected (exploratory; the note, README.md): the constants the run, the validation and the analysis share.
import { THETA, K_SENS, MAX_HOPS } from './cadena2.mjs';

export const HERE = 'fase2/resultats/arrelament/regla-corregida';
export const OLD = 'fase2/resultats/arrelament/esdeveniments';   // entry 30's note: its list, its records and its classes, as they are
export const LIST = `${HERE}/llista.json`;
export const WINDOW = 1250;        // the window before each detection census, as the earlier notes
export const STEP = 50;            // the checkpoints' spacing: segments (s, s + 50]
export const FOLLOW_RADIUS = 4;    // the neighbours followed with each cell asked for (the pairing radius is 2: partners and their partners)
export const BOOT_SEED = 3500000000, BOOT_COUNT = 10000;   // the bootstrap of the recount: entry 30's seed, so the two recounts compare
export const REF_CAP = 16;         // a reference lineage: its cells at its first census, followed one after another until one reaches a birth
                                   // or an earlier lineage, at most 16
export const LIST_SHA256 = '8ac1c9aee0ed4856ec37e3f0d5f467770229e4de7d4157e0afabdc044f2c05c4';   // llista.json, from prepara.mjs (previ/prepara-1)
// the rules a record's start line must carry
export const RULES = { theta: THETA, kSensitivity: K_SENS, maxHops: MAX_HOPS, step: STEP, followRadius: FOLLOW_RADIUS, refCap: REF_CAP, trace: 'to the window start' };
