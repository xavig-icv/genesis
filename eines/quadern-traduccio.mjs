// The English notebook against its Catalan original, entry by entry (quadern/index.html is the record; quadern/en.html, its
// translation). For each entry it checks what a translation must keep, so that a slip shows up without reading both:
//   - the same entries, in the same order;
//   - the same structure: the count of each kind of element (paragraphs, list items, table cells, images, links, code, boxes...);
//   - the same images, links and ids (an entry's id and its links to other entries are mapped: entrada-N -> entry-N, and
//     index.html#entrada-N -> en.html#entry-N);
//   - the same code, byte for byte (code is never translated);
//   - the same numbers, read from the text with each language's format (Catalan 131.072 and 0,35; English 131,072 and 0.35),
//     dates and times taken as such ("14 d'octubre de 2026" and "14 October 2026"; "10.03 h" and "10:03").
// Warnings, not failures: Catalan words left in the English text, and wording the project's rules replace ("is born" for life,
// "founder"). Exit code 1 if an entry fails a check, 2 for a usage error.
//
//   node eines/quadern-traduccio.mjs                         quadern/index.html against quadern/en.html
//   node eines/quadern-traduccio.mjs --ca FILE --en FILE     two pages
//   node eines/quadern-traduccio.mjs --dirs CA-DIR EN-DIR    one file per entry: CA-DIR/entrada-N.html and EN-DIR/entry-N.html
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const TAGS = ['p', 'li', 'ul', 'ol', 'table', 'tr', 'td', 'th', 'img', 'a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'figure',
  'figcaption', 'aside', 'blockquote', 'details', 'summary', 'sup', 'sub', 'canvas', 'svg', 'div', 'section', 'b', 'strong', 'em', 'i'];

const CA_MONTHS = ['gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre'];
const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Articles of a page: [{ n, html }]
export function articles(page, prefix) {
  const re = new RegExp(`<article id="${prefix}-(\\d+)">[\\s\\S]*?</article>`, 'g');
  return [...page.matchAll(re)].map((m) => ({ n: Number(m[1]), html: m[0] }));
}

const decode = (s) => s.replace(/&nbsp;|&#160;/g, ' ').replace(/&thinsp;|&#8201;|&#8239;/g, ' ').replace(/&amp;/g, '&')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&minus;/g, '−')
  .replace(/&times;/g, '×').replace(/&middot;/g, '·');

// the code of an entry, in order (<pre> and <code>, as written)
function codeOf(html) {
  return [...html.matchAll(/<(pre|code|kbd|samp)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => m[2]);
}

// the entry's running text: no code, no tags (attributes are compared apart), entities decoded
function textOf(html) {
  return decode(html.replace(/<(pre|code|kbd|samp)\b[^>]*>[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' '));
}

// the innermost text blocks, in order (a list item that holds a paragraph counts once, as the paragraph)
function blocks(html) {
  return [...html.matchAll(/<(p|li|td|th|h1|h2|h3|figcaption|summary)\b[^>]*>((?:(?!<\/?(?:p|li|ul|ol)\b)[\s\S])*?)<\/\1>/g)].map((m) => m[2]);
}

function counts(html) {
  const c = {};
  for (const t of TAGS) c[t] = (html.match(new RegExp(`<${t}[\\s>]`, 'g')) ?? []).length;
  return c;
}

function attrs(html, name) {
  return [...html.matchAll(new RegExp(`\\s${name}="([^"]*)"`, 'g'))].map((m) => m[1]);
}

const mapLink = (h) => h.replace(/^#entrada-(\d+)$/, '#entry-$1').replace(/^index\.html#entrada-(\d+)$/, 'en.html#entry-$1');
const mapId = (id) => id.replace(/^entrada-(\d+)$/, 'entry-$1');

// number tokens of a text: dates and times first, then numbers, each in the language's format
export function numbersOf(text, lang) {
  const out = [];
  let t = text.replace(/ | | /g, ' ');
  // written the same way in both languages: versions and section numbers with points (v0.7, Node 16.15.1, §5.2) and times with colons
  t = t.replace(/\b\d+(?:\.\d+){2,}\b/g, (x) => {
    if (lang === 'ca' && /^\d{1,3}(?:\.\d{3})+$/.test(x)) return x;   // Catalan thousands (2.357.905), read below
    out.push(`literal ${x}`); return ' ';
  });
  t = t.replace(/(?:\bv|§ ?)(\d+(?:\.\d+)?)\b/g, (_, x) => { out.push(`literal ${x}`); return ' '; });
  t = t.replace(/\b(\d{1,2}):(\d{2})(?::(\d{2}))?(?!\d)/g, (_, h, m, s) => { out.push(`time ${Number(h)}:${m}${s ? ':' + s : ''}`); return ' '; });
  if (lang === 'ca') {
    const months = CA_MONTHS.join('|');
    t = t.replace(new RegExp(`\\b(\\d{1,2})(?: i (\\d{1,2}))? d(?:e |['’])(${months}) de (\\d{4})`, 'gi'), (_, d, d2, m, y) => {
      const k = CA_MONTHS.indexOf(m.toLowerCase()) + 1;
      out.push(`date ${Number(d)}-${k}-${y}`); if (d2) out.push(`date ${Number(d2)}-${k}-${y}`); return ' ';
    });
    t = t.replace(new RegExp(`\\b(\\d{1,2}) d(?:e |['’])(${months})\\b`, 'gi'), (_, d, m) => { out.push(`date ${Number(d)}-${CA_MONTHS.indexOf(m.toLowerCase()) + 1}`); return ' '; });
    t = t.replace(/\b(\d{1,2})-(\d{1,2})-(\d{4})\b/g, (_, d, m, y) => { out.push(`date ${Number(d)}-${Number(m)}-${y}`); return ' '; });
    // a day and a month with no year ("el 12-11 a les 16.47")
    t = t.replace(/\b(\d{1,2})-(\d{1,2})\b(?![-\d])/g, (x, d, m) => {
      if (Number(m) < 1 || Number(m) > 12 || Number(d) < 1 || Number(d) > 31) return x;
      out.push(`date ${Number(d)}-${Number(m)}`); return ' ';
    });
    t = t.replace(/\b(\d{1,2})\.(\d{2})(?:\.(\d{2}))?(?!\d)(?!,\d)/g, (_, h, m, s) => { out.push(`time ${Number(h)}:${m}${s ? ':' + s : ''}`); return ' '; });
    // a point before a single digit is neither a Catalan thousands separator nor a time: a number written with a point
    t = t.replace(/\b(\d+)\.(\d)(?!\d)/g, (_, a, b) => { out.push(String(Number(`${a}.${b}`))); return ' '; });
    for (const m of t.matchAll(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g)) out.push(String(Number(m[0].replace(/\./g, '').replace(',', '.'))));
  } else {
    const months = EN_MONTHS.join('|');
    t = t.replace(new RegExp(`\\b(\\d{1,2})(?: and (\\d{1,2}))? (${months}),? (\\d{4})`, 'g'), (_, d, d2, m, y) => {
      const k = EN_MONTHS.indexOf(m) + 1;
      out.push(`date ${Number(d)}-${k}-${y}`); if (d2) out.push(`date ${Number(d2)}-${k}-${y}`); return ' ';
    });
    t = t.replace(new RegExp(`\\b(\\d{1,2}) (${months})\\b`, 'g'), (_, d, m) => { out.push(`date ${Number(d)}-${EN_MONTHS.indexOf(m) + 1}`); return ' '; });
    for (const m of t.matchAll(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g)) out.push(String(Number(m[0].replace(/,/g, ''))));
  }
  return out;
}

function multisetDiff(a, b) {
  const m = new Map();
  for (const x of a) m.set(x, (m.get(x) ?? 0) + 1);
  for (const x of b) m.set(x, (m.get(x) ?? 0) - 1);
  const missing = [], extra = [];
  for (const [x, k] of m) { if (k > 0) missing.push(k > 1 ? `${x} (×${k})` : x); if (k < 0) extra.push(-k > 1 ? `${x} (×${-k})` : x); }
  return { missing, extra };
}

const CATALAN = /\b(amb|però|també|perquè|això|només|aquesta|aquest|són|és|dels|les|els|una|uns|cap|quan|encara|sense|fins|sobre|molt|més)\b/gi;
const WORDING = /\b(is born|was born|been born|are born|birth of life|life is born|founders?|takes root as often as)\b/gi;

// problems (failures) and warnings of one entry
export function compareEntry(ca, en, n) {
  const fail = [], warn = [];
  const cc = counts(ca), ce = counts(en);
  for (const t of TAGS) if (cc[t] !== ce[t]) fail.push(`<${t}>: ${cc[t]} in Catalan, ${ce[t]} in English`);
  const src = multisetDiff(attrs(ca, 'src'), attrs(en, 'src'));
  if (src.missing.length || src.extra.length) fail.push(`images: missing ${src.missing.join(', ') || '-'}; extra ${src.extra.join(', ') || '-'}`);
  const href = multisetDiff(attrs(ca, 'href').map(mapLink), attrs(en, 'href'));
  if (href.missing.length || href.extra.length) fail.push(`links: missing ${href.missing.join(', ') || '-'}; extra ${href.extra.join(', ') || '-'}`);
  const id = multisetDiff(attrs(ca, 'id').map(mapId), attrs(en, 'id'));
  if (id.missing.length || id.extra.length) fail.push(`ids: missing ${id.missing.join(', ') || '-'}; extra ${id.extra.join(', ') || '-'}`);
  const kc = codeOf(ca), ke = codeOf(en);
  if (kc.length !== ke.length) fail.push(`code: ${kc.length} pieces in Catalan, ${ke.length} in English`);
  else kc.forEach((k, i) => { if (k !== ke[i]) fail.push(`code piece ${i + 1} differs: "${k.slice(0, 60)}" / "${ke[i].slice(0, 60)}"`); });
  const nums = multisetDiff(numbersOf(textOf(ca), 'ca'), numbersOf(textOf(en), 'en'));
  if (nums.missing.length || nums.extra.length) {
    fail.push(`numbers: missing in English ${nums.missing.join(', ') || '-'}; extra in English ${nums.extra.join(', ') || '-'}`);
    // where: the blocks (paragraphs, list items, cells, headings) whose numbers differ, the structure being the same
    const bc = blocks(ca), be = blocks(en);
    if (bc.length === be.length) bc.forEach((b, i) => {
      const d = multisetDiff(numbersOf(textOf(b), 'ca'), numbersOf(textOf(be[i]), 'en'));
      if (d.missing.length || d.extra.length) fail.push(`  in block ${i + 1}: "${textOf(b).replace(/\s+/g, ' ').trim().slice(0, 90)}…" (missing ${d.missing.join(', ') || '-'}; extra ${d.extra.join(', ') || '-'})`);
    });
  }
  const tx = textOf(en);
  const cat = tx.match(CATALAN) ?? [];
  if (cat.length > 3) warn.push(`${cat.length} Catalan words in the English text (${[...new Set(cat.map((w) => w.toLowerCase()))].slice(0, 8).join(', ')})`);
  const w = tx.match(WORDING) ?? [];
  if (w.length) warn.push(`wording to look at: ${[...new Set(w.map((x) => x.toLowerCase()))].join(', ')}`);
  return { n, fail, warn };
}

export function compareAll(caList, enList) {
  const out = [];
  const caN = caList.map((a) => a.n).join(','), enN = enList.map((a) => a.n).join(',');
  if (caN !== enN) out.push({ n: 'entries', fail: [`Catalan entries ${caN}; English entries ${enN}`], warn: [] });
  const byN = new Map(enList.map((a) => [a.n, a.html]));
  for (const a of caList) if (byN.has(a.n)) out.push(compareEntry(a.html, byN.get(a.n), a.n));
  return out;
}

function main(argv) {
  let caList, enList;
  const usage = 'usage: node eines/quadern-traduccio.mjs [--ca FILE --en FILE | --dirs CA-DIR EN-DIR]';
  if (argv[0] === '--dirs' && argv.length === 3) {
    const read = (dir, prefix) => readdirSync(dir).map((f) => f.match(new RegExp(`^${prefix}-(\\d+)\\.html$`))).filter(Boolean)
      .map((m) => ({ n: Number(m[1]), html: articles(readFileSync(join(dir, m[0]), 'utf8'), prefix)[0]?.html ?? '' }))
      .sort((x, y) => x.n - y.n);
    caList = read(argv[1], 'entrada'); enList = read(argv[2], 'entry');
  } else {
    let ca = 'quadern/index.html', en = 'quadern/en.html';
    for (let i = 0; i < argv.length; i += 2) {
      if (argv[i] === '--ca' && argv[i + 1]) ca = argv[i + 1];
      else if (argv[i] === '--en' && argv[i + 1]) en = argv[i + 1];
      else { console.error(usage); return 2; }
    }
    if (!existsSync(ca) || !existsSync(en)) { console.error(`${usage}\n(no ${existsSync(ca) ? en : ca})`); return 2; }
    caList = articles(readFileSync(ca, 'utf8'), 'entrada'); enList = articles(readFileSync(en, 'utf8'), 'entry');
  }
  const res = compareAll(caList, enList);
  let bad = 0, warned = 0;
  for (const r of res) {
    if (!r.fail.length && !r.warn.length) { console.log(`ok   entry ${r.n}`); continue; }
    if (r.fail.length) bad++; else warned++;
    console.log(`${r.fail.length ? 'FAIL' : 'warn'} entry ${r.n}`);
    for (const f of r.fail) console.log(`       ${f}`);
    for (const w of r.warn) console.log(`       (warning) ${w}`);
  }
  console.log(bad ? `${bad} of ${res.length} entries fail` : `every entry keeps its structure, links, code and numbers (${res.length}; ${warned} with warnings)`);
  return bad ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
