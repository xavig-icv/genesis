# How the lab notebook was translated into English

*The English notebook, `quadern/en.html`, was made on 2 December 2026 (task T-104). Claude split the Catalan original
(`quadern/index.html`, the record) into its 31 entries, and eight agents (Claude, each with a batch of entries) translated them with
the instructions below, as they were given. Then the entries were checked with `eines/quadern-traduccio.mjs` (each entry's
structure, images, links, ids, code and every number, with each language's format) and read again where the agents reported a
doubt: entries 1 to 6 were revised so that life *appears* by the criteria of those entries (the census criterion of
"becomes established" comes with entry 7), entry 17's "appears or becomes established" was restored, and the Catalan palindrome
of entry 1 was kept with a gloss. The page's scripts (the charts and the microscope of entry 1) speak the page's language.*

---

## The instructions given to the agents

*As they were given, with this machine's folders replaced: `WORK` is the work folder, `REPO` the repository.*

Genesis is a digital-abiogenesis project: random 64-byte programs in the BFF language meet in a soup (phase 1) or a 2D world
(phase 2), and sometimes replicators appear. The lab notebook (`quadern/index.html`) is written in Catalan and is the record.
We are making a faithful, complete English translation for the public site. **A translation, not a summary**: every
sentence, list item, table cell, caption, `alt`, `title` and `aria-label` is translated, in the same order and structure.

### Your files

- Read the Catalan entries `WORK\ca\entrada-N.html` of your batch (one `<article>` each).
- Write each translation to `WORK\en\entry-N.html`, one `<article id="entry-N">…</article>` per file.
- Do not touch any other file. No git, no simulations, no installs.

### Terms

Read first, and follow:
- the glossary, `REPO\docs\glossari.md` (Catalan → English column);
- the English summary of your entries, `REPO\quadern\resum.en.md` (sections
  `<a id="entry-N">`): it fixes the project's English terms. From entry 25 on it is close to a full text; reuse its wording
  where it matches the Catalan, but translate the Catalan sentence by sentence (the summary may skip things or carry later
  corrections: the translation follows the entry, and the entry's own correction boxes).

Usual terms: sopa envellida → aged soup; sopa nova → fresh soup; sopa barrejada → **shuffled soup** in the maturation and
rooting entries (the shuffle branches), but **well-mixed soup** for phase 1's soup; cens → census; establiment → establishment;
hereditari → heritable; company inert → inert partner; company de soroll → noise partner; grup dominant → dominant group;
aparició → appearance; llinatge → lineage; portador → carrier (in entries 30–31 also "holder" where the text means the cell a
byte came from: follow resum.en.md); època → epoch; branca → branch; captura → snapshot; llavor → seed; empremta → fingerprint;
troballa → finding; el responsable → the owner; carril d'explorar → exploration lane; carril de confirmar → confirmation lane;
Fase 1 → Phase 1; llei 2 → law 2; corrent → mixing; arrelar → take root; maduració → maturation.

### Fixed wording (the project's rules; use it even where the Catalan original predates the rule)

- Life in a world or soup: **"becomes established" / "establishment"**, never "is born" / "birth of life". Where the Catalan
  says life *neix*, *ha nascut*, *naixement* (of life, a colony, the replicators of a world), write the establishment wording.
- *Naixement* as a **technical class** of the event record (entries 30–31: an origin, "un naixement", "naixements per
  adquisició / per renovació") stays **"birth"**.
- A family or lineage that *neix a l'època X* → "appears at epoch X" (or "first appears").
- Planted replicators: "**a planted replicator takes root**", never "life is born there".
- "**meets the consistency criterion**", never "takes root as often as".
- *exploratori* → "**exploratory**".
- *el fundador / els fundadors* (of an establishment) → "**the dominant group's oldest lineage**" (or "the dominant
  family at establishment" where the text means the family), not "founder".

List every place where you applied this section (entry, the Catalan words, your English) in your report.

### HTML

- Keep every tag, attribute, class, nesting and order. Change only:
  - the article's id `entrada-N` → `entry-N`;
  - internal links `href="#entrada-K"` → `href="#entry-K"`, and `href="index.html#entrada-K"` → `href="en.html#entry-K"`;
  - the date line: `<p class="date">Entrada 1 · 14 d'octubre de 2026</p>` → `<p class="date">Entry 1 · 14 October 2026</p>`.
- Every other `id`, `href` and `src` stays exactly as it is (scripts and images depend on them).
- **Do not translate code:** the contents of `<code>`, `<pre>`, `<kbd>`, `<samp>`, file and folder names, commands,
  identifiers, hashes, program bytes, seeds and world names like `7037-shuffle-all-natural`. Copy them byte for byte.
- Catalan quotes «…» → “…”.

### Numbers (a checker will compare every number of each entry with the original)

- Keep every number; change only its format: thousands point → comma (131.072 → 131,072; l'època 3.500 → epoch 3,500),
  decimal comma → point (0,35 → 0.35; ×6,25 → ×6.25; 3,05·10⁻⁵ → 3.05·10⁻⁵), intervals `[0,28; 0,43]` → `[0.28, 0.43]`,
  `1 %` → `1%`. Numbers written without a separator in the original (seeds, world ids like 7037, years) stay without one.
- Dates: "14 d'octubre de 2026" → "14 October 2026"; "16-11-2026" → "16 November 2026"; times "10.03 h" → "10:03".
- Never turn a number word into digits or digits into words: "dues branques" → "two branches", "2 branques" → "2 branches".
- Inside code, nothing changes.

### Before you finish

For each entry, check your file against the original: the same number of `<p>`, `<li>`, `<tr>`, `<td>`/`<th>`, `<img>`,
`<a>`, `<code>`, `<h2>`/`<h3>` and `<aside>`/boxes (a quick `node -e` count is fine). Fix any difference.

### Report (short)

Per entry: done, and the tag counts matched. Then up to 10 renderings you were unsure of, and the list of fixed-wording
replacements.
