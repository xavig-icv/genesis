// Tests of the notebook's translation checker (eines/quadern-traduccio.mjs), and the English notebook itself: every entry of the
// Catalan original (quadern/index.html, the record) must be in quadern/en.html, with the same structure, links, code and numbers.
// A new entry, or a correction box added to one, goes into both pages in the same commit. Run: node test/quadern-traduccio.mjs
import assert from 'assert';
import { readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { articles, numbersOf, compareEntry, compareAll } from '../eines/quadern-traduccio.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (f) => readFileSync(join(root, 'quadern', f), 'utf8');

const CA = '<article id="entrada-3"><p class="date">Entrada 3 · 1 de novembre de 2026</p><p>Hi ha <b>2.048</b> cel·les, 0,35 [0,28; 0,43] '
  + 'i un 1 %, el 12-11 a les 16.47, amb el pla v0.7 (<a href="#entrada-2">vegeu</a>, <a href="index.html#entrada-9">i aquí</a>) '
  + '<code>--seed 1,5</code>.</p><ul><li>131.072</li></ul></article>';
const EN = '<article id="entry-3"><p class="date">Entry 3 · 1 November 2026</p><p>There are <b>2,048</b> cells, 0.35 [0.28, 0.43] '
  + 'and 1%, on 12 November at 16:47, with plan v0.7 (<a href="#entry-2">see</a>, <a href="en.html#entry-9">and here</a>) '
  + '<code>--seed 1,5</code>.</p><ul><li>131,072</li></ul></article>';

const tests = {
  'numbers, dates and times read in each language give the same tokens': () => {
    const ca = numbersOf("El 14 d'octubre de 2026, a les 10.03 h, 131.072 programes; 0,35 [0,28; 0,43]; el 16-11-2026; 4 i 5 de novembre de 2026; "
      + "1 %; l'època 3.500; 7037; ×6,25; 2.357.905; Node 16.15.1; §5.2; 20:25:42; el 12-11", 'ca');
    const en = numbersOf('On 14 October 2026, at 10:03, 131,072 programs; 0.35 [0.28, 0.43]; on 16 November 2026; 4 and 5 November 2026; '
      + '1%; epoch 3,500; 7037; ×6.25; 2,357,905; Node 16.15.1; §5.2; 20:25:42; on 12 November', 'en');
    assert.deepStrictEqual([...ca].sort(), [...en].sort());
  },
  'a faithful translation passes': () => {
    assert.deepStrictEqual(compareEntry(CA, EN, 3), { n: 3, fail: [], warn: [] });
  },
  'a changed number fails, and the block is named': () => {
    const r = compareEntry(CA, EN.replace('2,048', '2,049'), 3);
    assert.ok(r.fail.some((f) => f.includes('missing in English 2048') && f.includes('extra in English 2049')), r.fail.join(' | '));
    assert.ok(r.fail.some((f) => f.includes('in block')), r.fail.join(' | '));
  },
  'a dropped number fails': () => {
    const r = compareEntry(CA, EN.replace(' and 1%,', ','), 3);
    assert.ok(r.fail.some((f) => f.startsWith('numbers:')), r.fail.join(' | '));
  },
  'a wrong link, a missing element or changed code fails': () => {
    assert.ok(compareEntry(CA, EN.replace('#entry-2', '#entry-1'), 3).fail.some((f) => f.startsWith('links:')));
    assert.ok(compareEntry(CA, EN.replace('<b>2,048</b>', '2,048'), 3).fail.some((f) => f.startsWith('<b>:')));
    assert.ok(compareEntry(CA, EN.replace('--seed 1,5', '--seed 1.5'), 3).fail.some((f) => f.startsWith('code piece')));
    assert.ok(compareEntry(CA, EN.replace('id="entry-3"', 'id="entrada-3"'), 3).fail.some((f) => f.startsWith('ids:')));
  },
  'Catalan left in the English text and replaced wording give warnings': () => {
    const r = compareEntry(CA, EN.replace('There are', 'Hi ha també amb les cel·les però sense, life is born:'), 3);
    assert.ok(r.warn.some((w) => w.includes('Catalan words')), r.warn.join(' | '));
    assert.ok(r.warn.some((w) => w.includes('is born')), r.warn.join(' | '));
  },
  'a missing entry fails': () => {
    const res = compareAll([{ n: 1, html: CA }, { n: 2, html: CA }], [{ n: 1, html: EN }]);
    assert.ok(res.some((r) => r.n === 'entries' && r.fail.length));
  },
  'the English notebook keeps every entry of the Catalan original': () => {
    const ca = articles(read('index.html'), 'entrada'), en = articles(read('en.html'), 'entry');
    assert.ok(ca.length >= 31, `${ca.length} Catalan entries`);
    const bad = compareAll(ca, en).filter((r) => r.fail.length);
    assert.deepStrictEqual(bad.map((r) => `entry ${r.n}: ${r.fail.join('; ')}`), []);
  },
  'the two pages link to each other, and the English one is in English': () => {
    assert.ok(read('index.html').includes('<a href="en.html" lang="en">English translation</a>'));
    const en = read('en.html');
    assert.ok(en.startsWith('<!doctype html>\n<html lang="en">'));
    assert.ok(en.includes('href="index.html" lang="ca"'));
  },
};

let failed = 0;
for (const [name, fn] of Object.entries(tests)) {
  try { fn(); console.log('  ok  ', name); }
  catch (e) { failed++; console.log('  FAILS', name, '\n       ', e.message.slice(0, 600)); }
}
console.log(failed ? `\n${failed} tests failed` : '\nAll the tests passed');
process.exit(failed ? 1 : 0);
