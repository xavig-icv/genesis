// The budget (exploratory; the note, README.md): what the analysis says of a census record's events, from the record alone (fixed before
// computing). The status of every cell is made again from the start of what was counted, applying the events phase by phase, and it must
// give, cell by cell, every status line the census saved (a check the record's own lines make possible: comprova-cens.mjs checks their
// counts). From it:
//  - how long each acquisition stays heritable: lost at the next phase, within 50 epochs (2 to 100 phases), later, or still heritable at
//    the end of what was counted (every acquisition is one of the four: the sum is checked);
//  - for each acquisition at an interaction, whether its partner was heritable just before it (at the epoch's mutations): the partner's
//    status by the census's test, not a genealogy (whether its bytes came from that partner is what a chain says).
//
//   node fase2/resultats/arrelament/pressupost/descriu.mjs FILE   (prints the description of a census record; the runs before the note)
import { readFileSync } from 'fs';
import { gunzipSync } from 'zlib';
import { fileURLToPath } from 'url';
import { unpackStatus } from './comu.mjs';

const phase = (e, ph) => 2 * e + (ph === 'I' ? 1 : 0);

export function describeEvents(C) {
  const S0 = C[0], E = C.at(-1);
  const [W, H] = S0.size, n = W * H;
  const status = C.filter((l) => l.type === 'status');
  const at = new Map(status.map((l) => [l.epoch, l]));
  const from = S0.from ?? S0.w0;
  if (!status.length || status[0].epoch !== from) throw new Error('no status line at the start of what was counted');
  const st = unpackStatus(status[0].bits, n);
  const ev = C.filter((l) => l.type === 'acquisition' || l.type === 'loss');
  const since = new Float64Array(n).fill(-1);   // the phase of the cell's open acquisition, or -1
  const d = { acquisitions: 0, atM: 0, atI: 0, partnerHeritable: 0, partnerNot: 0, losses: 0, lostNextPhase: 0, lost50: 0, lostLater: 0,
    heritableAtEnd: 0, lifetimes: [], statusLines: 0, statusCellsDiffering: 0 };
  let i = 0;
  for (let e = from + 1; e <= E.end; e++) {
    for (const ph of ['M', 'I']) {
      const group = [];
      while (i < ev.length && ev[i].epoch === e && ev[i].ph === ph) group.push(ev[i++]);
      const partnerBefore = group.map((x) => (ph === 'I' ? st[x.partner] : null));   // before any event of the phase
      group.forEach((x, k) => {
        if (x.type === 'acquisition') {
          if (st[x.cell]) throw new Error(`an acquisition of a cell already heritable: ${x.cell} at ${e}${ph}`);
          st[x.cell] = 1; since[x.cell] = phase(e, ph); d.acquisitions++;
          if (ph === 'M') d.atM++; else { d.atI++; if (partnerBefore[k]) d.partnerHeritable++; else d.partnerNot++; }
        } else {
          if (!st[x.cell]) throw new Error(`a loss of a cell not heritable: ${x.cell} at ${e}${ph}`);
          st[x.cell] = 0; d.losses++;
          if (since[x.cell] >= 0) {
            const life = phase(e, ph) - since[x.cell];
            d.lifetimes.push(life);
            if (life === 1) d.lostNextPhase++; else if (life <= 100) d.lost50++; else d.lostLater++;
            since[x.cell] = -1;
          }
        }
      });
    }
    const sl = at.get(e);
    if (sl) {
      const want = unpackStatus(sl.bits, n);
      for (let c = 0; c < n; c++) if (want[c] !== st[c]) d.statusCellsDiffering++;
      d.statusLines++;
    }
  }
  if (i !== ev.length) throw new Error('events out of order, or outside what was counted');
  for (let c = 0; c < n; c++) if (since[c] >= 0) d.heritableAtEnd++;
  if (d.lostNextPhase + d.lost50 + d.lostLater + d.heritableAtEnd !== d.acquisitions) throw new Error('the acquisitions\' fates do not add up');
  if (d.statusLines !== status.length - 1) throw new Error('not every status line was compared');
  return d;
}

export function describeLine(d) {
  const s = [...d.lifetimes].sort((a, b) => a - b), med = s.length ? s[Math.floor(s.length / 2)] : NaN;
  return [`the status made again from the start and the events, phase by phase: ${d.statusCellsDiffering ? `${d.statusCellsDiffering} cells differ from the status lines` : `every status line the same, cell by cell (${d.statusLines})`}`,
    `acquisitions ${d.acquisitions}: at the mutations ${d.atM}; at the interactions ${d.atI}, the partner heritable just before ${d.partnerHeritable}, not ${d.partnerNot} (the partner's status, not a genealogy)`,
    `lost at the next phase ${d.lostNextPhase}, within 50 epochs ${d.lost50}, later ${d.lostLater}; still heritable at the end ${d.heritableAtEnd}; a lifetime's median, of the ones lost, ${med} phases`];
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const f = process.argv[2];
  if (!f || process.argv.length !== 3) { console.error('usage: node descriu.mjs FILE'); process.exit(2); }
  const C = gunzipSync(readFileSync(f)).toString().trim().split('\n').map((l) => JSON.parse(l));
  console.log(`${f.split(/[\\/]/).pop()}: ${C[0].branch}, (${C[0].from ?? C[0].w0}, ${C.at(-1).end}]`);
  for (const l of describeLine(describeEvents(C))) console.log(`   ${l}`);
}
