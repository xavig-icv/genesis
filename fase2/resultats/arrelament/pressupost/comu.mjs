// The budget (exploratory; the note, README.md): the constants the census, the chains and the analysis share.
import { INERT_CONDITIONS_SEED, INERT_CONDITIONS } from '../../../inert.js';
import { makeRng } from '../../../../fase1/soup.js';

export const HERE = 'fase2/resultats/arrelament/pressupost';
export const OLD = 'fase2/resultats/arrelament/regla-corregida';   // entry 31's note: its list of branches and windows, as it is
export const LIST = `${OLD}/llista.json`;
export const LIST_SHA256 = '8ac1c9aee0ed4856ec37e3f0d5f467770229e4de7d4157e0afabdc044f2c05c4';
// the rules a census record's start line carries
export const CENSUS_RULES = { test: 'the inert census', conditionsSeed: INERT_CONDITIONS_SEED, conditions: INERT_CONDITIONS, phases: ['M', 'I'],
  start: 'every cell tested at (w0, I)', retest: 'a cell whose bytes changed at a phase', events: ['acquisition', 'loss', 'change'] };
// the census's status lines: each cell heritable (1) or not, a bit per cell (cell c is bit c % 8 of byte c >> 3), in base64, with the count
export const STATUS_EVERY = 50;
// the note's limits (the exploration lane's two days): a census (adquisicions.mjs --hours) stops counting after so many hours, and its
// record is then not complete; a sample (mostra.mjs --hours) starts no chain after so many hours of its run
export const CENSUS_HOURS = 38;
export const SAMPLE_HOURS = 5;
export function packStatus(status) {
  const b = new Uint8Array((status.length + 7) >> 3);
  let heritable = 0;
  for (let c = 0; c < status.length; c++) if (status[c]) { b[c >> 3] |= 1 << (c & 7); heritable++; }
  return { heritable, bits: Buffer.from(b).toString('base64') };
}
export function unpackStatus(bits, n) {
  const b = Buffer.from(bits, 'base64');
  if (b.length !== (n + 7) >> 3) throw new Error('a status line of another size');
  return Uint8Array.from({ length: n }, (_, c) => (b[c >> 3] >> (c & 7)) & 1);
}
// The note's draws (README.md), fixed before computing; the seeds are new and only draw (eines/tria.mjs's pick, the bootstrap), they run no
// world: the windows, one per soup, from the list's census windows but entry 32's two (already read by the instrument)
export const SOUPS = ['continue', 'shuffle-all', 'reinit'];
export const EXCLUDED = ['7014-continue-natural:9000', '7037-shuffle-all-natural:11000'];
export const WINDOW_SEED = 20261210;
// the sample of each window's acquisitions, and its size (all of them, if fewer)
export const SAMPLE_SEED = 20261211;
export const K = 30;
// the order in which eines/tria.mjs's pick draws its items (its partial Fisher-Yates, the same steps, before it sorts them): the chains run
// in this order, so the chains done before the sample's limit are a random part of the ones drawn; sorted, it is pick's draw
export function drawOrder(seed, n, items) {
  if (!(Number.isInteger(n) && n >= 0 && n <= items.length)) throw new Error(`n must be between 0 and ${items.length}`);
  const rng = makeRng(seed, 'v2');
  const idx = items.map((_, i) => i);
  for (let k = 0; k < n; k++) {
    const j = k + ((rng() * (idx.length - k)) | 0);
    [idx[k], idx[j]] = [idx[j], idx[k]];
  }
  return idx.slice(0, n).map((i) => items[i]);
}
// the census check's segments (comprova-cens.mjs): how many of each window, and the seed that draws them
export const SEGMENTS = 1;
export const SEGMENT_SEED = 20261212;
// the budget: the exploration lane's limit (two days of one process), and the bootstrap of a chain's mean cost
export const LIMIT_SECONDS = 2 * 24 * 3600;
export const BOOT_SEED = 20261213;
export const BOOT = 10000;
