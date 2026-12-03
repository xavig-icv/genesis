# The paper's figures

Made by `node eines/article.mjs figures docs/paper/figures`, from the project's own outputs and records, with no simulation; never edited
by hand (`test/article.mjs` makes them again and compares the bytes).

| File | What | From |
|---|---|---|
| `fig1-design.svg` | The design of the maturation series: a world aged to epoch 8,000 with no life, its snapshot branched three ways, two seeds each, to epoch 16,000 | the protocol (`docs/protocol-maduracio.md`) |
| `fig2-establishment.svg` | The share of branches established, by arm, against the epochs since the branch point (the epoch of establishment: the first of the two censuses) | the 900 branch records of the series, read and validated by `fase2/maduracio-serie.mjs` (`readSeries`, with the tag's commit) |
| `fig3-taking-root.svg` | The share of plantings that take root, by soup, for G1, G1 × 9 and G4, with the bootstrap-by-world intervals | `fase2/resultats/arrelament/pilot/analisi-sortida.txt`, section 1 |
