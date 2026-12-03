// The paper for ALIFE 2027 (docs/paper/draft.md): the numbers it derives that no analysis output prints, and its figures, from the
// project's own outputs and records, with no new simulation and no dependency.
//
//   node eines/article.mjs xifres            the derived numbers (C5's Fisher test, C8's power), each with what it is computed from
//   node eines/article.mjs figures DIR       the figures, as SVG files in DIR (it must exist): fig1-design.svg, fig2-establishment.svg,
//                                            fig3-taking-root.svg
//
// What it reads, as it is: the maturation series' records and manifest (fase2/maduracio-serie.mjs, readSeries: every branch validated as
// the decision validated it), its decision output, and the pilot's analysis output (fase2/resultats/arrelament/pilot/analisi-sortida.txt).
// The figures are for print: light background, three colours told apart by marker and dash too.
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { readSeries } from '../fase2/maduracio-serie.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SERIES = 'fase2/resultats/maduracio/serie';
const TAG_COMMIT = '416f72095bbc2fb3fdb49e46350994cf66ddb0a8';   // the commit of the tag preregistre-maduracio, the series' code (docs/preregistre-maduracio/)
const PILOT = 'fase2/resultats/arrelament/pilot/analisi-sortida.txt';
const ARMS = ['continue', 'shuffle-all', 'reinit'];
const LABEL = { continue: 'kept (continue)', 'shuffle-all': 'shuffled (shuffle-all)', reinit: 'fresh (reinit)' };
const COLOUR = { continue: '#1f5f99', 'shuffle-all': '#c2580a', reinit: '#555555' };
const DASH = { continue: '', 'shuffle-all': '6 3', reinit: '2 3' };

// ---- the numbers ----
const lf = [0]; for (let i = 1; i <= 2000; i++) lf[i] = lf[i - 1] + Math.log(i);
const binom = (n, k, p) => Math.exp(lf[n] - lf[k] - lf[n - k] + k * Math.log(p) + (n - k) * Math.log1p(-p));
const hyper = (a, b, c, d) => Math.exp(lf[a + b] + lf[c + d] + lf[a + c] + lf[b + d] - lf[a] - lf[b] - lf[c] - lf[d] - lf[a + b + c + d]);
// Fisher's exact test, two-sided (the sum of the tables no more probable than the one seen), for x1 of n1 against x2 of n2
export function fisher(x1, n1, x2, n2) {
  const r = x1 + x2, N = n1 + n2, p0 = hyper(x1, n1 - x1, x2, n2 - x2);
  let s = 0;
  for (let k = Math.max(0, r - n2); k <= Math.min(r, n1); k++) { const p = hyper(k, n1 - k, r - k, n2 - r + k); if (p <= p0 * (1 + 1e-7)) s += p; }
  return Math.min(1, s);
}
// the exact binomial test of 1/2, two-sided (the same rule), and its rejection region at level a for n trials
const binomP = (k, n) => { const pk = binom(n, k, 0.5); let s = 0; for (let j = 0; j <= n; j++) { const pj = binom(n, j, 0.5); if (pj <= pk * (1 + 1e-7)) s += pj; } return Math.min(1, s); };
const region = (n, a = 0.05) => { const r = []; for (let k = 0; k <= n; k++) if (binomP(k, n) <= a) r.push(k); return r; };
// the power of the test conditional on the total n, for a ratio rr between the two rates (equal exposure: p = rr / (1 + rr))
export const powerGivenTotal = (n, rr = 2) => region(n).reduce((s, k) => s + binom(n, k, rr / (1 + rr)), 0);
// the unconditional power with independent Poisson counts of means mu and rr * mu
export function powerPoisson(mu, rr = 2) {
  const tot = (1 + rr) * mu; let s = 0;
  for (let n = 1; n < 2000; n++) { const pn = Math.exp(-tot + n * Math.log(tot) - lf[n]); if (n > tot && pn < 1e-15) break; s += pn * powerGivenTotal(n, rr); }
  return s;
}
// the pilot's establishments with nothing planted (part B): "N establiments de 60", in the order continue, shuffle-all, reinit
export function pilotEstablishments(text) {
  const m = [...text.matchAll(/^\s+(continue|shuffle-all|reinit)\s.*;\s(\d+) establiments de (\d+)\s*$/gm)].map((x) => ({ soup: x[1], k: Number(x[2]), n: Number(x[3]) }));
  if (m.length !== 3 || m.map((x) => x.soup).join() !== ARMS.join()) throw new Error('the pilot\'s output does not have the three lines of part B');
  return Object.fromEntries(m.map((x) => [x.soup, x]));
}

function xifres() {
  const out = (s = '') => console.log(s);
  out('The numbers the paper derives (eines/article.mjs xifres).');
  const B = pilotEstablishments(readFileSync(join(ROOT, PILOT), 'utf8'));
  out(`\nC5, the pilot's part B (${PILOT}, the λdet section): ${ARMS.map((a) => `${a} ${B[a].k} of ${B[a].n}`).join('; ')}`);
  out(`   Fisher's exact test, two-sided: aged (continue) against fresh (reinit), p = ${fisher(B.continue.k, B.continue.n, B.reinit.k, B.reinit.n).toFixed(4)}; shuffled against fresh, p = ${fisher(B['shuffle-all'].k, B['shuffle-all'].n, B.reinit.k, B.reinit.n).toFixed(4)}`);
  let n80 = null;
  for (let n = 2; n <= 300 && n80 === null; n++) if (powerGivenTotal(n) >= 0.8) n80 = n;
  out('\nC8, a ratio of 2 between two soups with equal exposure, two-sided 5%, the exact test conditional on the total (binomial, p = 2/3):');
  out(`   the smallest total with 80% power: ${n80} (about ${Math.round(n80 / 3)} in the fresh soup and ${Math.round((2 * n80) / 3)} in the aged one)`);
  out(`   the power with a total of 11 (the pilot's new origins, aged and fresh, by entry 31's exploratory instrument: 6 and 5): ${powerGivenTotal(11).toFixed(3)}`);
  out(`   with independent Poisson counts (unconditional): expected 5.5 and 11, power ${powerPoisson(5.5).toFixed(3)}; expected 25 and 50, power ${powerPoisson(25).toFixed(3)}`);
}

// ---- the figures ----
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Helvetica, Arial, sans-serif" font-size="12">\n<rect width="${w}" height="${h}" fill="#ffffff"/>\n${body}\n</svg>\n`;
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.size ? ` font-size="${o.size}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''} fill="${o.fill ?? '#111111'}">${esc(s)}</text>`;
const line = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke ?? '#111111'}" stroke-width="${o.width ?? 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.marker ? ' marker-end="url(#arrow)"' : ''}/>`;

function figDesign() {
  const box = (x, y, w, h, lines, fill = '#f2f2f2') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="#333333"/>` + lines.map((s, i) => text(x + w / 2, y + 20 + 16 * i, s, { anchor: 'middle' })).join('');
  let b = '<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#333333"/></marker></defs>';
  b += box(10, 95, 150, 60, ['random soup', 'epoch 0']);
  b += line(160, 125, 200, 125, { marker: true });
  b += box(200, 80, 190, 90, ['aged to epoch 8,000', 'no life, no detected', 'heritable cell', '(150 worlds)']);
  const ys = [20, 105, 190];
  ARMS.forEach((a, i) => {
    b += line(390, 125, 450, ys[i] + 30, { marker: true });
    b += box(450, ys[i], 190, 60, [LABEL[a], a === 'continue' ? 'the snapshot as it is' : a === 'shuffle-all' ? 'all bytes shuffled' : 'fresh random bytes'], '#ffffff').replace('stroke="#333333"', `stroke="${COLOUR[a]}" stroke-width="2"`);
    b += line(640, ys[i] + 30, 690, ys[i] + 30, { marker: true });
  });
  b += box(690, 60, 200, 130, ['two seeds each,', 'to epoch 16,000:', 'does life become', 'established? (1% of the', 'census heritable, twice)']);
  return svg(900, 260, b);
}

function figEstablishment() {
  const manifest = JSON.parse(readFileSync(join(ROOT, SERIES, 'manifest.json'), 'utf8'));
  const { branches, problems } = readSeries(join(ROOT, SERIES, 'branques'), manifest, { commit: TAG_COMMIT });
  if (problems.length) throw new Error(`the series' records: ${problems.slice(0, 3).join('; ')}`);
  const H = manifest.params.horizon;
  const W = 640, Hh = 380, L = 60, R = 200, T = 20, B = 50, pw = W - L - R, ph = Hh - T - B, ymax = 0.30;
  const X = (t) => L + (t / H) * pw, Y = (v) => T + ph - (v / ymax) * ph;
  let b = '';
  for (let v = 0; v <= ymax + 1e-9; v += 0.05) { b += line(L, Y(v), L + pw, Y(v), { stroke: '#dddddd' }); b += text(L - 8, Y(v) + 4, `${Math.round(v * 100)}%`, { anchor: 'end' }); }
  for (let t = 0; t <= H; t += 2000) { b += line(X(t), T + ph, X(t), T + ph + 5); b += text(X(t), T + ph + 20, t.toLocaleString('en-US'), { anchor: 'middle' }); }
  b += line(L, T + ph, L + pw, T + ph) + line(L, T, L, T + ph);
  b += text(L + pw / 2, Hh - 8, 'epochs since the branch point (epoch 8,000)', { anchor: 'middle' });
  b += `<text transform="translate(16 ${T + ph / 2}) rotate(-90)" text-anchor="middle" fill="#111111">branches established</text>`;
  ARMS.forEach((a, i) => {
    const bs = branches.filter((x) => x.arm === a), n = bs.length, Ts = bs.filter((x) => x.established).map((x) => x.T).sort((p, q) => p - q);
    let d = `M${X(0)},${Y(0)}`, k = 0;
    for (const t of Ts) { d += ` H${X(t).toFixed(1)} V${Y(++k / n).toFixed(1)}`; }
    d += ` H${X(H)}`;
    b += `<path d="${d}" fill="none" stroke="${COLOUR[a]}" stroke-width="2"${DASH[a] ? ` stroke-dasharray="${DASH[a]}"` : ''}/>`;
    const ly = T + 20 + 40 * i;
    b += line(L + pw + 15, ly, L + pw + 45, ly, { stroke: COLOUR[a], width: 2, dash: DASH[a] });
    b += text(L + pw + 52, ly + 4, LABEL[a]) + text(L + pw + 52, ly + 20, `${Ts.length} of ${n}`, { fill: '#444444' });
  });
  return svg(W, Hh, b);
}

// the pilot's rates of taking root: "G1  0.03 [0.01, 0.05] n=240 ..." in the order continue, shuffle-all, reinit
export function pilotRates(text) {
  const rows = {};
  for (const g of ['G1', 'G1x9', 'G4']) {
    const m = text.match(new RegExp(`^\\s+${g}\\s+(.*)$`, 'm'));
    if (!m) throw new Error(`the pilot's output has no line for ${g}`);
    const cells = [...m[1].matchAll(/(\d\.\d\d) \[(\d\.\d\d), (\d\.\d\d)\] n=(\d+)/g)].slice(0, 3).map((x) => ({ p: Number(x[1]), lo: Number(x[2]), hi: Number(x[3]), n: Number(x[4]) }));
    if (cells.length !== 3) throw new Error(`the pilot's line for ${g} does not have the three soups`);
    rows[g] = Object.fromEntries(ARMS.map((a, i) => [a, cells[i]]));
  }
  return rows;
}

function figTakingRoot() {
  const rows = pilotRates(readFileSync(join(ROOT, PILOT), 'utf8'));
  const W = 640, Hh = 360, L = 60, R = 200, T = 20, B = 50, pw = W - L - R, ph = Hh - T - B, ymax = 0.8;
  const Y = (v) => T + ph - (v / ymax) * ph;
  const groups = ['G1', 'G1x9', 'G4'], gw = pw / groups.length;
  let b = '';
  for (let v = 0; v <= ymax + 1e-9; v += 0.2) { b += line(L, Y(v), L + pw, Y(v), { stroke: '#dddddd' }); b += text(L - 8, Y(v) + 4, v.toFixed(1), { anchor: 'end' }); }
  b += line(L, T + ph, L + pw, T + ph) + line(L, T, L, T + ph);
  b += `<text transform="translate(16 ${T + ph / 2}) rotate(-90)" text-anchor="middle" fill="#111111">share of plantings that take root</text>`;
  const marker = (a, x, y) => (a === 'continue' ? `<circle cx="${x}" cy="${y}" r="5" fill="${COLOUR[a]}"/>` : a === 'shuffle-all' ? `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="${COLOUR[a]}"/>` : `<path d="M${x},${y - 6} L${x + 6},${y + 5} L${x - 6},${y + 5} z" fill="${COLOUR[a]}"/>`);
  groups.forEach((g, gi) => {
    const cx = L + gw * (gi + 0.5);
    b += text(cx, T + ph + 20, g === 'G1x9' ? 'G1 × 9' : g, { anchor: 'middle' });
    ARMS.forEach((a, ai) => {
      const c = rows[g][a], x = cx + (ai - 1) * 26;
      b += line(x, Y(c.lo), x, Y(c.hi), { stroke: COLOUR[a], width: 2 }) + marker(a, x, Y(c.p));
    });
  });
  b += text(L + pw / 2, Hh - 8, 'planted genotype (240 plantings per soup)', { anchor: 'middle' });
  ARMS.forEach((a, i) => { const ly = T + 20 + 30 * i; b += marker(a, L + pw + 30, ly) + text(L + pw + 45, ly + 4, LABEL[a]); });
  return svg(W, Hh, b);
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [cmd, dir, ...rest] = process.argv.slice(2);
  if (cmd === 'xifres' && dir === undefined) xifres();
  else if (cmd === 'figures' && dir && !rest.length) {
    if (!existsSync(dir)) { console.error(`article: ${dir} does not exist`); process.exit(2); }
    writeFileSync(join(dir, 'fig1-design.svg'), figDesign());
    writeFileSync(join(dir, 'fig2-establishment.svg'), figEstablishment());
    writeFileSync(join(dir, 'fig3-taking-root.svg'), figTakingRoot());
    console.log(`article: three figures in ${dir}`);
  } else { console.error('usage: node eines/article.mjs xifres | figures DIR'); process.exit(2); }
}
