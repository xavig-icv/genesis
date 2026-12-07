// Proves de les eines de les dades i de les imatges del lloc web (eines/web-dades.mjs i eines/web-imatges.mjs), de la cinta
// de la portada (web/js/cinta.js) i del motor del món en viu (web/js/viu-motor.js).
// Executa: node test/web.mjs
// Fa servir els retalls de 32 × 32 cel·les amb vida de test/fixtures com si fossin les captures d'una execució.
import assert from 'assert';
import { spawnSync } from 'child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
import { inflateSync } from 'zlib';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { KIND, runPairs } from '../fase1/bff.js';
import { makeRng } from '../fase1/soup.js';
import { CLASS, PALETTE_SIZE } from '../eines/web-dades.mjs';
import { trace, check, mirrorStep } from '../web/js/cinta.js';
import { createWorld, step, runHere, runInWorkers, fingerprint, command, CENSUS_EVERY } from '../web/js/viu-motor.js';
import { createCensus } from '../fase2/census.js';
import { TAPE, HALF, slot, positionOf, atomFrame, backbone, rungs, mirrored } from '../web/js/helix.js';
import { classOfByte, frontierPairs, countPairs, pairAt, pickPair } from '../web/js/trobada.js';
import { pick } from '../eines/tria.mjs';
import { checkCard, withCard, loadWorld } from '../web/js/dades.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const tool = join(root, 'eines', 'web-dades.mjs');
const sha = (b) => createHash('sha256').update(b).digest('hex');
const tmp = mkdtempSync(join(tmpdir(), 'web-dades-'));
const caps = join(tmp, 'captures');
mkdirSync(caps);
const a = readFileSync(join(root, 'test/fixtures/esclat-32x32.bin')), b = readFileSync(join(root, 'test/fixtures/punt-32x32.bin'));
const mid = Buffer.concat([a.subarray(0, a.length / 2), b.subarray(b.length / 2)]);
const sources = { 50: a, 100: mid, 150: b };
for (const [e, buf] of Object.entries(sources)) writeFileSync(join(caps, `mon-epoca${e}.bin`), buf);
const N = 32 * 32;

function fitxa(dir, extra = {}) {
  mkdirSync(dir, { recursive: true });
  const f = {
    id: 'prova', mida: [32, 32], titol: { ca: 'Prova', en: 'Test' }, tria: { ca: '', en: '' }, text: { ca: '', en: '' },
    captures: 'mon-epoca{e}.bin', epoques: { des: 50, fins: 150, cada: 50 }, codi: { des: 100, fins: 150, cada: 50 }, ...extra,
  };
  writeFileSync(join(dir, 'fitxa.json'), JSON.stringify(f));
  return join(dir, 'fitxa.json');
}
const run = (f) => spawnSync(process.execPath, [tool, f, caps], { encoding: 'utf8' });
const one = join(tmp, 'u'), two = join(tmp, 'dos');

const tests = {
  'escriu els mapes, el codi i la fitxa, amb les SHA-256 i la procedència': () => {
    const r = run(fitxa(one));
    assert.strictEqual(r.status, 0, r.stderr);
    const mon = JSON.parse(readFileSync(join(one, 'mon.json'), 'utf8'));
    assert.deepStrictEqual(mon.fotogrames.map((f) => f.e), [50, 100, 150]);
    const mapsZ = readFileSync(join(one, 'mapes.z')), maps = inflateSync(mapsZ);
    assert.strictEqual(mon.mapes.sha256, sha(mapsZ));
    assert.strictEqual(maps.length, 3 * 2 * N);
    mon.fotogrames.forEach((f, i) => {
      const src = sources[f.e], fam = maps.subarray(i * 2 * N, i * 2 * N + N), k = maps.subarray(i * 2 * N + N, (i + 1) * 2 * N);
      for (let c = 0; c < N; c++) {
        let m = 0;
        for (let j = 0; j < 64; j++) if (KIND[src[c * 64 + j]]) m++;
        assert.strictEqual(k[c], m, `les instruccions de la cel·la ${c} a l'època ${f.e}`);
        assert.ok(fam[c] <= f.f.length, `la família de la cel·la ${c} és a la llista del fotograma`);
      }
      // cada família de la llista és a la fitxa, amb la seva posició a la paleta, i dues de vives no la comparteixen
      for (const id of f.f) assert.ok(mon.families.some((g) => g.id === id && Number.isInteger(g.paleta) && g.paleta >= 0 && g.paleta < PALETTE_SIZE));
      const slots = f.f.map((id) => mon.families.find((g) => g.id === id).paleta);
      assert.strictEqual(new Set(slots).size, Math.min(slots.length, PALETTE_SIZE));
    });
    assert.ok(mon.families.length > 0, 'els retalls tenen vida: hi ha d’haver alguna família');
    // el codi, només a les èpoques de la fitxa, i la classe de cada byte
    assert.deepStrictEqual(Object.keys(mon.codiFitxers).sort(), ['100', '150']);
    for (const e of ['100', '150']) {
      const z = readFileSync(join(one, mon.codiFitxers[e].fitxer)), cls = inflateSync(z);
      assert.strictEqual(mon.codiFitxers[e].sha256, sha(z));
      assert.strictEqual(cls.length, N * 64);
      for (let j = 0; j < cls.length; j++) assert.strictEqual(cls[j], CLASS[sources[e][j]]);
    }
    assert.deepStrictEqual(readdirSync(join(one, 'codi')).sort(), ['100.z', '150.z']);
    // la procedència: la SHA-256 de cada captura
    for (const f of mon.fonts) assert.strictEqual(f.sha256, sha(sources[f.e]));
  },
  'dues execucions donen exactament els mateixos fitxers': () => {
    const r = run(fitxa(two));
    assert.strictEqual(r.status, 0, r.stderr);
    for (const f of ['mon.json', 'mapes.z', 'codi/100.z', 'codi/150.z']) assert.strictEqual(sha(readFileSync(join(two, f))), sha(readFileSync(join(one, f))), f);
  },
  'els fotogrames sols (AUD-161): cadascun, igual que el seu tros dels mapes, amb la SHA-256 a mon.json': () => {
    const dir = join(tmp, 'sols'), r = run(fitxa(dir, { sols: [100] }));
    assert.strictEqual(r.status, 0, r.stderr);
    const mon = JSON.parse(readFileSync(join(dir, 'mon.json'), 'utf8')), maps = inflateSync(readFileSync(join(dir, 'mapes.z')));
    const z = readFileSync(join(dir, 'sols', '100.z'));
    assert.deepStrictEqual(mon.solsFitxers, { 100: { fitxer: 'sols/100.z', sha256: sha(z), bytes: z.length } });
    assert.ok(inflateSync(z).equals(maps.subarray(1 * 2 * N, 2 * 2 * N)), 'el fotograma de l\'època 100 és el segon dels mapes');
    // una època que no és de cap fotograma: no s'escriu res
    const bad = join(tmp, 'sols-mal'), q = run(fitxa(bad, { sols: [75] }));
    assert.strictEqual(q.status, 1);
    assert.match(q.stderr, /no és de cap fotograma/);
    assert.ok(!existsSync(join(bad, 'mon.json')));
  },
  '--refresca torna a fer mon.json amb la fitxa, sense les captures, i en surt el mateix que de les captures': () => {
    const a = join(tmp, 'refresca'), b = join(tmp, 'refresca-referencia');
    assert.strictEqual(run(fitxa(a)).status, 0);
    const maps = sha(readFileSync(join(a, 'mapes.z')));
    // la fitxa, amb un text nou, un avís i un fotograma sol
    const extra = { text: { ca: 'Un text nou', en: 'A new text' }, avisos: [{ des: 100, fins: 100, ca: 'Un avís', en: 'A notice' }], sols: [150] };
    fitxa(a, extra);
    const r = spawnSync(process.execPath, [tool, '--refresca', join(a, 'fitxa.json')], { encoding: 'utf8' });
    assert.strictEqual(r.status, 0, r.stderr);
    assert.strictEqual(run(fitxa(b, extra)).status, 0);
    for (const f of ['mon.json', 'sols/150.z']) assert.strictEqual(sha(readFileSync(join(a, f))), sha(readFileSync(join(b, f))), f);
    assert.strictEqual(sha(readFileSync(join(a, 'mapes.z'))), maps, 'els mapes no es toquen');
    // si la fitxa canvia el que surt de les captures, s'atura, i mon.json no canvia
    const before = sha(readFileSync(join(a, 'mon.json')));
    fitxa(a, { ...extra, epoques: { des: 50, fins: 100, cada: 50 } });
    const q = spawnSync(process.execPath, [tool, '--refresca', join(a, 'fitxa.json')], { encoding: 'utf8' });
    assert.strictEqual(q.status, 1);
    assert.match(q.stderr, /canvia «epoques»/);
    assert.strictEqual(sha(readFileSync(join(a, 'mon.json'))), before);
  },
  'no sobreescriu res': () => {
    const before = sha(readFileSync(join(one, 'mon.json')));
    const r = run(join(one, 'fitxa.json'));
    assert.strictEqual(r.status, 1);
    assert.match(r.stderr, /ja existeix/);
    assert.strictEqual(sha(readFileSync(join(one, 'mon.json'))), before);
  },
  'compara els censos i l’empremta final amb el registre de la sèrie': () => {
    // un registre de la sèrie i el de l'execució, amb els mateixos censos i la mateixa empremta
    const cens = (e, h) => ({ type: 'census', version: 'v3', epoch: e, families: [], sample: 2048, heritable: h });
    const lines = (rows, end) => [{ type: 'start', seed: 1 }, ...rows, { type: 'end', epoch: 150, fingerprint: end }].map((x) => JSON.stringify(x)).join('\n') + '\n';
    const serie = join(tmp, 'serie.jsonl');
    writeFileSync(serie, lines([cens(50, 0), cens(100, 3), cens(150, 40)], 'abcd1234'));
    writeFileSync(join(caps, 'run-igual.jsonl'), lines([cens(50, 0), cens(100, 3), cens(150, 40)], 'abcd1234'));
    const dir = join(tmp, 'quatre');
    const r = run(fitxa(dir, { codi: undefined, registre: { serie, execucio: 'run-igual.jsonl' } }));
    assert.strictEqual(r.status, 0, r.stderr);
    assert.deepStrictEqual(JSON.parse(readFileSync(join(dir, 'mon.json'), 'utf8')).comprovat.registre, { censos: 3, fins: 150, empremta: 'abcd1234' });
    // un cens diferent, o una altra empremta: no és la mateixa història, i no s'escriu res
    for (const [name, rows, end, why] of [['cens', [cens(50, 0), cens(100, 4), cens(150, 40)], 'abcd1234', /el cens de l'època 100/], ['empremta', [cens(50, 0), cens(100, 3), cens(150, 40)], 'ffff0000', /l'empremta final/]]) {
      writeFileSync(join(caps, `run-${name}.jsonl`), lines(rows, end));
      const d = join(tmp, `cinc-${name}`), q = run(fitxa(d, { registre: { serie, execucio: `run-${name}.jsonl` } }));
      assert.strictEqual(q.status, 1, name);
      assert.match(q.stderr, why);
      assert.ok(!existsSync(join(d, 'mon.json')) && !existsSync(join(d, 'mapes.z')), name);
    }
  },
  'si una captura no té la SHA-256 del registre, no escriu res': () => {
    const dir = join(tmp, 'tres');
    const r = run(fitxa(dir, { comprova: [{ epoca: 100, sha256: '0'.repeat(64), font: 'una prova' }] }));
    assert.strictEqual(r.status, 1);
    assert.match(r.stderr, /no és la mateixa història/);
    assert.ok(!existsSync(join(dir, 'mon.json')) && !existsSync(join(dir, 'mapes.z')) && !existsSync(join(dir, 'codi')));
  },
  'la cinta de la portada: el traçat coincideix amb l’intèrpret a cada pas, i els peus diuen el que hi passa': () => {
    const html = readFileSync(join(root, 'web/index.html'), 'utf8');
    const bytes = Uint8Array.from(Buffer.from(html.match(/id="tape" data-bytes="([0-9a-f]{256})"/)[1], 'hex'));
    const tr = trace(bytes);
    assert.strictEqual(check(bytes, tr, 1), -1, 'el traçat no coincideix amb evaluate()');
    assert.strictEqual(tr.steps, 8192);
    // el pas on la còpia al revés és sencera, al peu i al final de la figura («La còpia és sencera»), en les dues llengües
    const done = mirrorStep(bytes, tr);
    const ca = [...html.matchAll(/[Aa]l pas <span class="ob-num">(\d+)<\/span> la còpia ja és sencera/g)], en = [...html.matchAll(/[Bb]y step <span class="ob-num">(\d+)<\/span> the copy is complete/g)];
    assert.ok(ca.length === 2 && en.length === 2, 'el peu i el final de la cinta');
    for (const m of [...ca, ...en]) assert.strictEqual(Number(m[1]), done);
    // A no canvia, i al final B és A al revés
    for (let k = 0; k < 64; k++) {
      assert.strictEqual(tr.final[k], bytes[k], `el byte ${k} d'A`);
      assert.strictEqual(tr.final[64 + k], bytes[63 - k], `el byte ${64 + k} de B`);
    }
    // al principi, quants bytes de B són els d'A als mateixos llocs
    let same = 0;
    for (let k = 0; k < 64; k++) if (bytes[k] === bytes[64 + k]) same++;
    assert.match(html, new RegExp(`${same} dels seus 64 bytes eren els d’A`));
    assert.match(html, new RegExp(`${same} of its 64 bytes were A’s`));
  },
  'el traçat de la cinta coincideix amb l’intèrpret en cintes a l’atzar i en parelles de cel·les amb vida': () => {
    const rng = makeRng(20261030, 'v2');
    // pas a pas si l'execució és curta; si no, cada 61 passos (i al final)
    const ok = (t, what) => { const tr = trace(t); assert.strictEqual(check(t, tr, tr.steps < 1000 ? 1 : 61), -1, what); };
    for (let k = 0; k < 200; k++) ok(Uint8Array.from({ length: 128 }, () => (rng() * 256) | 0), `la cinta a l'atzar ${k}`);
    for (const src of [a, b]) {
      for (let k = 0; k < 40; k++) {
        const x = (rng() * 31) | 0, y = (rng() * 31) | 0, p = y * 32 + x, q = rng() < 0.5 ? p + 1 : p + 32;
        const t = new Uint8Array(128);
        t.set(src.subarray(p * 64, p * 64 + 64), 0);
        t.set(src.subarray(q * 64, q * 64 + 64), 64);
        ok(t, `la parella ${p}-${q}`);
      }
    }
  },
  'el microscopi: la doble hèlix plega la cinta pel mig, i cada parella del mirall comparteix graó': () => {
    const seen = new Set();
    for (let p = 0; p < TAPE; p++) {
      const { strand, j } = slot(p);
      assert.strictEqual(positionOf(strand, j), p);
      seen.add(`${strand},${j}`);
      // la posició i de la primera cel·la i la 127 − i de la segona: el mateix graó, a les dues cadenes
      const m = slot(TAPE - 1 - p);
      assert.ok(m.j === j && m.strand !== strand, `la parella del mirall de ${p}`);
      // els eixos de l'àtom: unitaris i perpendiculars, i y, enfora de l'eix de l'hèlix (l'eix x)
      const f = atomFrame(p), dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      for (const v of [f.x, f.y, f.z]) assert.ok(Math.abs(dot(v, v) - 1) < 1e-9);
      assert.ok(Math.abs(dot(f.x, f.y)) < 1e-9 && Math.abs(dot(f.x, f.z)) < 1e-9 && Math.abs(dot(f.y, f.z)) < 1e-9);
      assert.ok(Math.abs(f.y[1] * f.center[2] - f.y[2] * f.center[1]) < 1e-9 && f.y[0] === 0);
      // x apunta cap on avança la cinta: cap a l'àtom següent
      const next = atomFrame((p + 1) % TAPE).center, step = next.map((v, k) => v - f.center[k]), d = Math.hypot(...step);
      if (p !== HALF - 1 && p !== TAPE - 1) { assert.ok(dot(step, f.x) > 0, `${p}`); assert.ok(d > 1.1 && d < 1.6, `la distància de ${p} a ${p + 1}: ${d}`); }
    }
    assert.strictEqual(seen.size, TAPE);
    // l'esquelet és l'anell sencer, amb els dos graons dels extrems (63-64 i 127-0); a dins, els altres 62
    const ring = backbone();
    assert.strictEqual(ring.length, TAPE);
    assert.ok(ring.some(([a, b]) => a === 63 && b === 64) && ring.some(([a, b]) => a === 127 && b === 0));
    const inner = rungs();
    assert.strictEqual(inner.length, 62);
    assert.ok(inner.every(([a, b]) => a + b === TAPE - 1 && slot(a).j === slot(b).j && a > 0 && a < 63));
    // els bytes al lloc del mirall: la cinta de la portada en té 64 al final, i cap cinta no en té més
    const html = readFileSync(join(root, 'web/index.html'), 'utf8');
    const bytes = Uint8Array.from(Buffer.from(html.match(/id="tape" data-bytes="([0-9a-f]{256})"/)[1], 'hex'));
    assert.strictEqual(mirrored(trace(bytes).final, bytes.slice(0, HALF)), 64);
    assert.ok(mirrored(bytes, bytes.slice(0, HALF)) < 64);
  },
  'el microscopi: les parelles, i la tria, la mateixa que la de la cinta de la portada (eines/tria.mjs)': () => {
    for (let b = 0; b < 256; b++) assert.strictEqual(classOfByte(b), CLASS[b], `el byte ${b}`);
    const mon = JSON.parse(readFileSync(join(one, 'mon.json'), 'utf8')), maps = inflateSync(readFileSync(join(one, 'mapes.z')));
    let tried = 0;
    mon.fotogrames.forEach((f, i) => f.f.forEach((id, k) => {
      const fam = maps.subarray(i * 2 * N, i * 2 * N + N), pairs = frontierPairs(fam, 32, 32, k + 1);
      // cada parella: una cel·la de la família i una veïna sense família, a dues cel·les com a molt, dins del món
      for (const [c, n] of pairs) {
        const dx = Math.abs((c % 32) - (n % 32)), dy = Math.abs(Math.floor(c / 32) - Math.floor(n / 32));
        assert.ok(fam[c] === k + 1 && fam[n] === 0 && Math.max(dx, dy) <= 2 && c !== n);
      }
      assert.strictEqual(countPairs(fam, 32, 32, k + 1), pairs.length);
      if (!pairs.length) return;
      assert.deepStrictEqual(pairAt(fam, 32, 32, k + 1, pairs.length - 1), pairs.at(-1));
      for (const seed of [20261030, 7, 1006]) {
        const r = pickPair(fam, 32, 32, k + 1, seed);
        assert.deepStrictEqual(r.pair, pick(seed, 1, pairs)[0], `la llavor ${seed}`);
        tried++;
      }
    }));
    assert.ok(tried > 0, 'el món de prova no té cap parella');
  },
  'les trobades del microscopi (eines/web-trobades.mjs): els bytes de les captures, de la classe del codi, i no sobreescriu res': () => {
    const t = join(root, 'eines', 'web-trobades.mjs'), go = (...a) => spawnSync(process.execPath, [t, ...a], { encoding: 'utf8' });
    for (const bad of [[one], [one, caps, '--n', '0'], [one, caps, '--llavor', 'x'], [one, caps, '--color', 'blau']]) assert.strictEqual(go(...bad).status, 2, bad.join(' '));
    const r = go(one, caps, '--n', '5');
    assert.strictEqual(r.status, 0, r.stderr);
    const out = JSON.parse(inflateSync(readFileSync(join(one, 'trobades.z'))));
    const mon = JSON.parse(readFileSync(join(one, 'mon.json'), 'utf8')), maps = inflateSync(readFileSync(join(one, 'mapes.z')));
    assert.deepStrictEqual(out.llavors, { des: 20261030, n: 5 });
    const epochs = Object.keys(out.epoques).map(Number);
    assert.ok(epochs.length > 0 && epochs.every((e) => mon.codiFitxers[e]), 'només les èpoques amb codi');
    for (const e of epochs) {
      const i = mon.fotogrames.findIndex((f) => f.e === e), fam = maps.subarray(i * 2 * N, i * 2 * N + N);
      const classes = inflateSync(readFileSync(join(one, mon.codiFitxers[e].fitxer)));
      for (const [id, v] of Object.entries(out.epoques[e].families)) {
        const j = mon.fotogrames[i].f.indexOf(Number(id)) + 1;
        assert.strictEqual(v.parelles, countPairs(fam, 32, 32, j));
        v.trobades.forEach(([a, b, hex], s) => {
          assert.deepStrictEqual([a, b], pickPair(fam, 32, 32, j, 20261030 + s).pair);
          const bytes = Buffer.from(hex, 'hex');
          assert.deepStrictEqual(bytes, Buffer.concat([sources[e].subarray(a * 64, a * 64 + 64), sources[e].subarray(b * 64, b * 64 + 64)]));
          for (let p = 0; p < 128; p++) assert.strictEqual(CLASS[bytes[p]], classes[(p < 64 ? a : b) * 64 + (p % 64)]);
        });
      }
    }
    // no sobreescriu; i amb una captura canviada, no escriu res
    const before = readFileSync(join(one, 'trobades.z'));
    assert.strictEqual(go(one, caps).status, 2);
    assert.deepStrictEqual(readFileSync(join(one, 'trobades.z')), before);
    const caps2 = join(tmp, 'captures-canviades');
    mkdirSync(caps2);
    for (const [e, buf] of Object.entries(sources)) { const c = Buffer.from(buf); if (e === '100') c[7] ^= 1; writeFileSync(join(caps2, `mon-epoca${e}.bin`), c); }
    rmSync(join(one, 'trobades.z'));
    const bad = go(one, caps2);
    assert.strictEqual(bad.status, 2);
    assert.match(bad.stderr, /no té la SHA-256 de mon\.json/);
    assert.ok(!existsSync(join(one, 'trobades.z')));
  },
  'el microscopi: la pàgina, amb tots els seus textos en les dues llengües': () => {
    const html = readFileSync(join(root, 'web/microscopi/index.html'), 'utf8'), js = readFileSync(join(root, 'web/js/microscopi.js'), 'utf8');
    for (const id of ['view', 'world', 'play', 'time', 'step', 'copied', 'epoch-sel', 'fam-sel', 'seed', 'reseed', 'pair-text', 'pair-result', 'to-explorer', 'legend', 'marks', 'inspector', 'loading', 'error', 'nowebgl', 'help', 'side', 'dock', 'grab', 'sum']) {
      assert.ok(html.includes(`id="${id}"`), id);
    }
    const i18n = readFileSync(join(root, 'web/js/i18n.js'), 'utf8'), at = i18n.indexOf('\n  en: {');
    const keys = (s) => new Set([...s.matchAll(/'([a-z0-9][\w.-]*)':/gi)].map((m) => m[1]));
    const ca = keys(i18n.slice(0, at)), en = keys(i18n.slice(at));
    const used = new Set([...html.matchAll(/data-i18n(?:-content|-html|-title|-aria)?="([^"]+)"/g)].map((m) => m[1]));
    for (const m of js.matchAll(/\bt\('([\w.-]+)'/g)) used.add(m[1]);
    for (const k of used) { assert.ok(ca.has(k), `${k}, en català`); assert.ok(en.has(k), `${k}, en anglès`); }
  },
  'el món en viu fa la mateixa història que sim.mjs, amb un fil o amb tres: els censos i l’empremta': async () => {
    // tres treballadors de mentida, que executen les cintes com fase1/worker.js i responen més tard
    const fake = () => ({ onmessage: null, onerror: null, postMessage(msg) { runPairs(new Uint8Array(msg.buffer), msg.nPairs); setImmediate(() => this.onmessage({ data: { buffer: msg.buffer } })); } });
    for (const [width, height, seed, mixing, epochs] of [[32, 16, 7, 0, 600], [24, 24, 11, 0.01, 600]]) {
      const p = { seed, width, height, mixing }, json = join(tmp, `viu-${seed}.jsonl`);
      // l'ordre que la pàgina diu que fa el mateix món
      const r = spawnSync(process.execPath, [join(root, 'sim.mjs'), ...command(p, epochs).split(' ').slice(2), '--json', json], { cwd: root, encoding: 'utf8' });
      assert.strictEqual(r.status, 0, r.stderr);
      const recs = readFileSync(json, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
      const want = recs.filter((x) => x.type === 'census'), end = recs.find((x) => x.type === 'end');
      for (const run of [runHere, runInWorkers([fake(), fake(), fake()])]) {
        const w = createWorld(p), census = createCensus({ version: 'v3', width, radius: 2 }), got = [];
        while (w.epoch < epochs) { await step(w, run); if (w.epoch % CENSUS_EVERY === 0) got.push(census.run(w.soup, w.n, w.epoch)); }
        assert.strictEqual(fingerprint(w.soup), end.fingerprint, `l'empremta de la llavor ${seed}`);
        assert.deepStrictEqual(got.map((c) => [c.epoch, c.sample, c.heritable, c.replicating, JSON.stringify(c.families)]), want.map((c) => [c.epoch, c.sample, c.heritable, c.replicating, JSON.stringify(c.families)]));
      }
    }
  },
  "l'eina de les imatges valida les opcions i no sobreescriu res, abans d'obrir Chrome": () => {
    const images = (...args) => spawnSync(process.execPath, [join(root, 'eines', 'web-imatges.mjs'), ...args], { encoding: 'utf8' });
    assert.strictEqual(images('--help').status, 0);
    // un fitxer qualsevol fa de Chrome: l'eina s'ha d'aturar abans de fer-lo servir
    const chrome = process.execPath, dir = join(tmp, 'imatges');
    const bad = [
      ['--sortida', dir],
      ['--chrome', join(tmp, 'no-hi-es.exe'), '--sortida', dir],
      ['--chrome', chrome, '--sortida', dir, '--color', 'blau'],
      ['--chrome', chrome, '--sortida', dir, '--mon', 'u'],
      ['--chrome', chrome, '--sortida', dir, '--camera3d', '380'],
      ['--chrome', chrome, '--sortida', dir, '--url', 'http://exemple.cat/web/'],
      ['--chrome', chrome, '--sortida', dir, '--sortida', dir],
      ['--chrome', chrome],
    ];
    for (const args of bad) assert.strictEqual(images(...args).status, 2, args.join(' '));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'entrada-2d-fosc.jpg'), 'abans');
    const r = images('--chrome', chrome, '--sortida', dir);
    assert.strictEqual(r.status, 2);
    assert.match(r.stderr, /ja existeix .*entrada-2d-fosc\.jpg/);
    assert.strictEqual(readFileSync(join(dir, 'entrada-2d-fosc.jpg'), 'utf8'), 'abans');
    // també els pòsters del naixement, a la seva carpeta
    const dir2 = join(tmp, 'imatges-2');
    mkdirSync(join(dir2, 'naixement'), { recursive: true });
    writeFileSync(join(dir2, 'naixement', 'clar-6000.webp'), 'abans');
    const r2 = images('--chrome', chrome, '--sortida', dir2);
    assert.strictEqual(r2.status, 2);
    assert.match(r2.stderr, /ja existeix .*clar-6000\.webp/);
    assert.strictEqual(readFileSync(join(dir2, 'naixement', 'clar-6000.webp'), 'utf8'), 'abans');
  },
  "l'eina de l'animació valida les opcions i no sobreescriu res, abans d'obrir Chrome": () => {
    const anim = (...args) => spawnSync(process.execPath, [join(root, 'eines', 'web-animacio.mjs'), ...args], { encoding: 'utf8' });
    assert.strictEqual(anim('--help').status, 0);
    const chrome = process.execPath, out = join(tmp, 'anim.png');
    const bad = [
      ['--sortida', out],
      ['--chrome', chrome],
      ['--chrome', chrome, '--sortida', join(tmp, 'anim.gif')],
      ['--chrome', join(tmp, 'no-hi-es.exe'), '--sortida', out],
      ['--chrome', chrome, '--sortida', out, '--vista', 'globus'],
      ['--chrome', chrome, '--sortida', out, '--camera', '1,2,3'],
      ['--chrome', chrome, '--sortida', out, '--camera', '176,336,128,640,1.9,0'],
      ['--chrome', chrome, '--sortida', out, '--epoques', '3000,1500,50'],
      ['--chrome', chrome, '--sortida', out, '--epoques', '1500,6000,70'],
      ['--chrome', chrome, '--sortida', out, '--portada', '3525'],
      ['--chrome', chrome, '--sortida', out, '--colors', '1'],
      ['--chrome', chrome, '--sortida', out, '--url', 'http://exemple.cat/web/'],
      ['--chrome', chrome, '--sortida', out, '--mon', '1006', '--mon', '1034'],
    ];
    for (const args of bad) assert.strictEqual(anim(...args).status, 2, args.join(' '));
    writeFileSync(out, 'abans');
    const r = anim('--chrome', chrome, '--sortida', out);
    assert.strictEqual(r.status, 2);
    assert.match(r.stderr, /ja existeix/);
    assert.strictEqual(readFileSync(out, 'utf8'), 'abans');
  },
  'el lloc per publicar: la llista tancada, sense res amagat ni cap registre': () => {
    const pub = (...args) => spawnSync(process.execPath, [join(root, 'eines', 'lloc-publica.mjs'), ...args], { encoding: 'utf8' });
    const out = join(tmp, 'lloc');
    const r = pub(out, '--sense-dades');
    assert.strictEqual(r.status, 0, r.stderr);
    const all = [];
    const walk = (d, rel = '') => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = rel ? `${rel}/${e.name}` : e.name; if (e.isDirectory()) walk(join(d, e.name), p); else all.push(p); } };
    walk(out);
    for (const f of ['index.html', 'LICENSE', 'NOTICE', 'web/index.html', 'web/explorador/index.html', 'web/viu/index.html', 'quadern/index.html', 'fase1/bff.js', 'fase1/worker.js', 'fase2/world.js', 'fase2/census.js']) assert.ok(all.includes(f), f);
    const allowed = /^(index\.html|LICENSE|NOTICE|LICENSE-docs\.md|LICENSE-data\.md|web\/.+|quadern\/.+|fase[12]\/[^/]+\.(html|css|js))$/;
    assert.ok(all.every((f) => allowed.test(f)), all.find((f) => !allowed.test(f)));
    assert.ok(!all.some((f) => f.split('/').some((p) => p.startsWith('.'))));
    assert.ok(!all.some((f) => /resultats|\.bin$|\.jsonl$/.test(f)));
    assert.match(readFileSync(join(out, 'index.html'), 'utf8'), /url=web\//);
    // no sobreescriu, i les opcions
    assert.strictEqual(pub(out, '--sense-dades').status, 2);
    assert.strictEqual(pub().status, 2);
    assert.strictEqual(pub('--sumes', out).status, 2);
    assert.strictEqual(pub(join(tmp, 'lloc-x'), '--res').status, 2);
  },
  'el lloc per publicar: les dades, comprovades una per una amb web/dades/SHA256SUMS': () => {
    // un repositori de mostra, amb el mínim que demana l'eina
    const repo = join(tmp, 'repo-lloc'), git = (...a) => spawnSync('git', a, { cwd: repo, encoding: 'utf8' });
    for (const f of ['LICENSE', 'web/index.html', 'quadern/index.html', 'fase1/bff.js', 'fase2/world.js', 'web/dades/7/fitxa.json']) { mkdirSync(join(repo, dirname(f)), { recursive: true }); writeFileSync(join(repo, f), f); }
    mkdirSync(join(repo, 'web/dades/7/codi'), { recursive: true });
    writeFileSync(join(repo, 'web/dades/7/mon.json'), '{"id":7}');
    writeFileSync(join(repo, 'web/dades/7/codi/1500.z'), 'codi');
    writeFileSync(join(repo, 'web/dades/7/trobades.z'), 'trobades');
    const sums = spawnSync(process.execPath, [join(root, 'eines', 'lloc-publica.mjs'), '--sumes', '--arrel', repo], { encoding: 'utf8' });
    assert.strictEqual(sums.status, 0, sums.stderr);
    assert.deepStrictEqual(sums.stdout.trim().split('\n').map((l) => l.split('  ')[1]), ['7/codi/1500.z', '7/mon.json', '7/trobades.z']);
    writeFileSync(join(repo, 'web/dades/SHA256SUMS'), sums.stdout);
    assert.strictEqual(git('init', '-q').status, 0);
    git('add', 'LICENSE', 'web/index.html', 'quadern/index.html', 'fase1/bff.js', 'fase2/world.js', 'web/dades/7/fitxa.json', 'web/dades/SHA256SUMS');
    assert.strictEqual(git('-c', 'user.name=prova', '-c', 'user.email=prova@exemple.invalid', 'commit', '-q', '-m', 'prova').status, 0);
    const pub = (out) => spawnSync(process.execPath, [join(root, 'eines', 'lloc-publica.mjs'), out, '--arrel', repo], { encoding: 'utf8' });
    const ok = pub(join(tmp, 'lloc-bo'));
    assert.strictEqual(ok.status, 0, ok.stderr);
    assert.strictEqual(readFileSync(join(tmp, 'lloc-bo', 'web/dades/7/codi/1500.z'), 'utf8'), 'codi');
    // una dada canviada, una de més o una que falta: no es publica res
    writeFileSync(join(repo, 'web/dades/7/mon.json'), '{"id":8}');
    let r = pub(join(tmp, 'lloc-canviat'));
    assert.strictEqual(r.status, 1); assert.match(r.stderr, /mon\.json: la SHA-256 no hi coincideix/); assert.ok(!existsSync(join(tmp, 'lloc-canviat')));
    writeFileSync(join(repo, 'web/dades/7/mon.json'), '{"id":7}');
    writeFileSync(join(repo, 'web/dades/7/codi/1550.z'), 'més');
    r = pub(join(tmp, 'lloc-sobra'));
    assert.strictEqual(r.status, 1); assert.match(r.stderr, /1550\.z: no és a SHA256SUMS/);
    rmSync(join(repo, 'web/dades/7/codi/1550.z'));
    rmSync(join(repo, 'web/dades/7/codi/1500.z'));
    r = pub(join(tmp, 'lloc-falta'));
    assert.strictEqual(r.status, 1); assert.match(r.stderr, /1500\.z: no hi és/);
    writeFileSync(join(repo, 'web/dades/7/codi/1500.z'), 'codi');
    // a file git follows, changed in the copy (as a data release extracted over it would do): nothing is published; without the
    // data, nothing is extracted, and the closed list does not ask it
    writeFileSync(join(repo, 'web/dades/7/fitxa.json'), 'una fitxa de la versió');
    r = pub(join(tmp, 'lloc-fitxa'));
    assert.strictEqual(r.status, 1); assert.match(r.stderr, /web\/dades\/7\/fitxa\.json/); assert.ok(!existsSync(join(tmp, 'lloc-fitxa')));
    // the same change, staged: still nothing is published (the guard compares with HEAD, AU2-261)
    assert.strictEqual(git('add', 'web/dades/7/fitxa.json').status, 0);
    r = pub(join(tmp, 'lloc-fitxa-preparada'));
    assert.strictEqual(r.status, 1); assert.match(r.stderr, /web\/dades\/7\/fitxa\.json/); assert.ok(!existsSync(join(tmp, 'lloc-fitxa-preparada')));
    writeFileSync(join(repo, 'web/dades/7/fitxa.json'), 'web/dades/7/fitxa.json');
    assert.strictEqual(git('add', 'web/dades/7/fitxa.json').status, 0);
    r = pub(join(tmp, 'lloc-bo-2'));
    assert.strictEqual(r.status, 0, r.stderr);
  },
  'les fitxes dels mons: el visor en llegeix els textos de fitxa.json, que git segueix, i mai de la còpia de mon.json (X-150, AUD-251)': () => {
    const dades = join(root, 'web', 'dades');
    const ids = readdirSync(dades).filter((d) => existsSync(join(dades, d, 'fitxa.json')));
    assert.ok(ids.includes('1006') && ids.length >= 3, ids.join(' '));
    for (const id of ids) {
      const card = checkCard(JSON.parse(readFileSync(join(dades, id, 'fitxa.json'), 'utf8')), id, id);
      assert.strictEqual(card.id, id);
    }
    // AUD-251: the card of world 1006 says a colony becomes established, never that it is born
    const c1006 = checkCard(JSON.parse(readFileSync(join(dades, '1006', 'fitxa.json'), 'utf8')));
    assert.match(c1006.tria.en, /becomes established/); assert.doesNotMatch(`${c1006.tria.en} ${c1006.text.en}`, /\bis born\b/);
    assert.doesNotMatch(`${c1006.tria.ca} ${c1006.text.ca}`, /\bneix\b/);
    // the card's texts replace the copy's, the notes too (none in the card: none shown)
    const old = { id: 1006, mida: [2, 2], titol: { ca: 'vell', en: 'old' }, text: { ca: 'vell', en: 'old' }, tria: { ca: 'hi neix', en: 'is born' }, avisos: [{ ca: 'vell', en: 'old' }] };
    const m = withCard({ ...old }, c1006);
    assert.deepStrictEqual([m.titol, m.text, m.tria, m.avisos, m.mida], [c1006.titol, c1006.text, c1006.tria, c1006.avisos, [2, 2]]);
    const noNotes = checkCard({ id: '1006', titol: { ca: 'a', en: 'a' }, text: { ca: 'b', en: 'b' }, tria: { ca: 'c', en: 'c' } });
    assert.deepStrictEqual(withCard({ ...old }, noNotes).avisos, []);
    // a card of another world, a text in one language only, notes of the wrong shape: refused
    assert.throws(() => withCard({ ...old }, { ...noNotes, id: '1034' }), /del món 1034/);
    assert.throws(() => checkCard({ id: '7', titol: { ca: 'a', en: 'a' }, text: { ca: 'b' }, tria: { ca: 'c', en: 'c' } }), /«text»/);
    assert.throws(() => checkCard({ id: '7', titol: { ca: 'a', en: 'a' }, text: { ca: 'b', en: 'b' }, tria: { ca: 'c', en: '' } }), /«tria»/);
    assert.throws(() => checkCard({ ...noNotes, avisos: [{ ca: 'x' }] }), /avisos/);
    assert.throws(() => checkCard(null), /«titol»/);
    // a text of spaces only, a card that does not say its world, a card in another world's folder: refused (AU2-261)
    assert.throws(() => checkCard({ ...noNotes, titol: { ca: '  ', en: 'a' } }), /«titol»/);
    assert.throws(() => checkCard({ ...noNotes, avisos: [{ ca: 'x', en: ' ' }] }), /avisos/);
    for (const id of [undefined, null, '', ' ', ' 1006']) assert.throws(() => checkCard({ ...noNotes, id }), /de quin món/);
    assert.throws(() => checkCard(noNotes, 'x', '1034'), /carpeta 1034/);
    assert.strictEqual(checkCard(noNotes, 'x', '1006').id, '1006');
    // the world the viewers load (the explorer, the 2D view, the microscope) takes its texts from the card
    assert.match(readFileSync(join(root, 'web', 'js', 'dades.js'), 'utf8'), /const meta = withCard\(await r\.json\(\), await loadCard\(base\)\);/);
  },
  'el visor no carrega cap món sense la seva fitxa: si falta, si és incompleta o si és d\'un altre món (AU2-261)': async () => {
    // loadWorld with a stand-in fetch: mon.json is there, and its copy's texts are never enough
    const meta = { id: 1006, mida: [2, 2], mapes: { fitxer: 'mapes.z', sha256: '0'.repeat(64) }, fotogrames: [], families: [], titol: { ca: 'vell', en: 'old' }, text: { ca: 'vell', en: 'old' }, tria: { ca: 'hi neix', en: 'is born' } };
    const good = { id: '1006', titol: { ca: 'a', en: 'a' }, text: { ca: 'b', en: 'b' }, tria: { ca: 'c', en: 'c' } };
    const files = new Map([['d/1006/mon.json', meta]]);
    const real = globalThis.fetch;
    globalThis.fetch = async (url) => (files.has(url) ? { ok: true, status: 200, json: async () => JSON.parse(JSON.stringify(files.get(url))) } : { ok: false, status: 404 });
    try {
      await assert.rejects(loadWorld('d/1006'), /d\/1006\/fitxa\.json: 404/);
      files.set('d/1006/fitxa.json', { ...good, text: { ca: 'b', en: '' } });
      await assert.rejects(loadWorld('d/1006'), /«text»/);
      files.set('d/1006/fitxa.json', { ...good, id: '1034' });
      await assert.rejects(loadWorld('d/1006'), /carpeta 1006/);
      // with its card, the world goes on to the maps (not here)
      files.set('d/1006/fitxa.json', good);
      await assert.rejects(loadWorld('d/1006'), /d\/1006\/mapes\.z: 404/);
    } finally { if (real === undefined) delete globalThis.fetch; else globalThis.fetch = real; }
  },
};

let failed = 0;
for (const [name, fn] of Object.entries(tests)) {
  try { await fn(); console.log(`  ok   ${name}`); } catch (e) { failed++; console.log(`  FALLA ${name}\n       ${e.message}`); }
}
rmSync(tmp, { recursive: true, force: true });
if (failed) { console.log(`\n${failed} proves fallades`); process.exit(1); }
console.log(`\nTotes les ${Object.keys(tests).length} proves del lloc web passen.`);
