// Les dades d'un món de l'explorador (les escriu eines/web-dades.mjs): la fitxa amb els fotogrames i les famílies
// (mon.json), els mapes de tots els fotogrames (mapes.z), el codi d'algunes èpoques (codi/E.z) i, per a la portada,
// algun fotograma sol (sols/E.z). Cada fitxer es comprova amb la seva SHA-256 de mon.json abans de fer-lo servir.
async function inflate(buffer) {
  const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('deflate'));
  return new Response(stream).arrayBuffer();
}
async function sha256(buffer) {
  if (!globalThis.crypto?.subtle) return null; // fora d'un context segur (file://), no es pot comprovar
  const h = await crypto.subtle.digest('SHA-256', buffer);
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function fetchChecked(url, expected) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  const buf = await r.arrayBuffer(), got = await sha256(buf);
  if (got !== null && got !== expected) throw new Error(`${url} no té la SHA-256 de mon.json`);
  return { buf, checked: got !== null };
}

export async function loadMeta(base) {
  const r = await fetch(`${base}/mon.json`);
  if (!r.ok) throw new Error(`${base}/mon.json: ${r.status}`);
  return r.json();
}

// The card's texts (the title, the text, why the world is shown, and the notes) come from fitxa.json, which git follows and the
// site publishes, not from the copy in mon.json, which comes with the data release: a correction of a text then needs no new
// release (consultation X-150, T-109; AUD-251). If fitxa.json is missing, or lacks a text in either language, the world does not
// load: the copy's text is never shown instead. A text of spaces only is no text; the card must say its world, and, where the folder
// it comes from is known, be that folder's (AU2-261).
export function checkCard(card, where = 'fitxa.json', dir) {
  const both = (x) => !!x && typeof x.ca === 'string' && typeof x.en === 'string' && x.ca.trim() !== '' && x.en.trim() !== '';
  for (const k of ['titol', 'text', 'tria']) if (!both(card?.[k])) throw new Error(`${where}: la fitxa no té el text «${k}» en català i en anglès`);
  if (card.avisos !== undefined && !(Array.isArray(card.avisos) && card.avisos.every(both))) throw new Error(`${where}: els avisos de la fitxa no tenen el text en català i en anglès`);
  const id = card.id === undefined || card.id === null ? '' : String(card.id);
  if (id.trim() === '' || id !== id.trim()) throw new Error(`${where}: la fitxa no diu de quin món és`);
  if (dir !== undefined && id !== String(dir)) throw new Error(`${where}: la fitxa és del món ${id}, i és a la carpeta ${dir}`);
  return { id, titol: card.titol, text: card.text, tria: card.tria, avisos: card.avisos ?? [] };
}
export async function loadCard(base) {
  const r = await fetch(`${base}/fitxa.json`);
  if (!r.ok) throw new Error(`${base}/fitxa.json: ${r.status}`);
  return checkCard(await r.json(), `${base}/fitxa.json`, base.split('/').filter(Boolean).pop());
}
// mon.json with the card's texts in place of its copy's
export function withCard(meta, card) {
  if (card.id !== String(meta.id)) throw new Error(`la fitxa és del món ${card.id}, i mon.json, del ${meta.id}`);
  return Object.assign(meta, { titol: card.titol, text: card.text, tria: card.tria, avisos: card.avisos });
}
// Un fotograma sol (AUD-161): la portada en pinta un, i no baixa els mapes de tots. Té la forma d'un món d'un sol
// fotograma: fam(0), k(0), palette(0, colors) i familyAt(0, cel·la)
export async function loadFrame(base, meta, e) {
  const [W, H] = meta.mida, n = W * H, f = meta.solsFitxers?.[e], i = meta.fotogrames.findIndex((x) => x.e === e);
  if (!f || i < 0) throw new Error(`${base}: no hi ha el fotograma sol de l'època ${e}`);
  const { buf, checked } = await fetchChecked(`${base}/${f.fitxer}`, f.sha256);
  const map = new Uint8Array(await inflate(buf));
  if (map.length !== 2 * n) throw new Error(`el fotograma de l'època ${e} no té la mida del món`);
  const families = new Map(meta.families.map((x) => [x.id, x])), list = meta.fotogrames[i].f;
  return {
    meta, W, H, n, checked, families, epochs: [e],
    fam: () => map.subarray(0, n),
    k: () => map.subarray(n, 2 * n),
    palette(_, colors, out = new Uint8Array(256 * 4)) {
      out.fill(0);
      list.forEach((id, j) => { const c = colors[families.get(id).paleta % colors.length]; out.set([c[0] * 255, c[1] * 255, c[2] * 255, 255], (j + 1) * 4); });
      return out;
    },
    familyAt(_, cell) { const j = map[cell]; return j ? families.get(list[j - 1]) : null; },
  };
}

export async function loadWorld(base) {
  const r = await fetch(`${base}/mon.json`);
  if (!r.ok) throw new Error(`${base}/mon.json: ${r.status}`);
  const meta = withCard(await r.json(), await loadCard(base));
  const [W, H] = meta.mida, n = W * H;
  const { buf, checked } = await fetchChecked(`${base}/${meta.mapes.fitxer}`, meta.mapes.sha256);
  const maps = new Uint8Array(await inflate(buf));
  if (maps.length !== meta.fotogrames.length * 2 * n) throw new Error('els mapes no tenen la mida dels fotogrames');
  const families = new Map(meta.families.map((f) => [f.id, f]));
  const codeCache = new Map();
  const world = {
    meta, W, H, n, checked, families,
    epochs: meta.fotogrames.map((f) => f.e),
    fam: (i) => maps.subarray(i * 2 * n, i * 2 * n + n),
    k: (i) => maps.subarray(i * 2 * n + n, (i + 1) * 2 * n),
    // el mapa de dues capes d'un fotograma (família i instruccions), per a una textura RG8UI
    rg(i, out) {
      const f = this.fam(i), k = this.k(i);
      for (let c = 0; c < n; c++) { out[2 * c] = f[c]; out[2 * c + 1] = k[c]; }
      return out;
    },
    // la paleta d'un fotograma: l'índex de la família a la llista del fotograma (1, 2...) → el seu color, el de la seva
    // posició a la paleta del tema (colors, 12 [r, g, b] de 0 a 1)
    palette(i, colors, out = new Uint8Array(256 * 4)) {
      out.fill(0);
      meta.fotogrames[i].f.forEach((id, j) => {
        const c = colors[families.get(id).paleta % colors.length];
        out.set([c[0] * 255, c[1] * 255, c[2] * 255, 255], (j + 1) * 4);
      });
      return out;
    },
    familyAt(i, cell) { const j = this.fam(i)[cell]; return j ? families.get(meta.fotogrames[i].f[j - 1]) : null; },
    // les èpoques amb codi, i la més propera que no passi de e
    codeEpochs: Object.keys(meta.codiFitxers ?? {}).map(Number).sort((a, b) => a - b),
    codeEpochAt(e) { let best = null; for (const c of this.codeEpochs) if (c <= e) best = c; return best; },
    async code(e) {
      if (codeCache.has(e)) return codeCache.get(e);
      const p = (async () => {
        const f = meta.codiFitxers[e];
        const { buf } = await fetchChecked(`${base}/${f.fitxer}`, f.sha256);
        const raw = await inflate(buf);
        if (raw.byteLength !== n * 64) throw new Error(`el codi de l'època ${e} no té la mida del món`);
        return new Uint8Array(raw);
      })();
      codeCache.set(e, p);
      // no se'n guarden més de 8
      while (codeCache.size > 8) codeCache.delete(codeCache.keys().next().value);
      return p;
    },
  };
  return world;
}
