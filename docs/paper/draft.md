# History before life: a preregistered intervention on the state of a digital primordial soup

*Draft 2, 7 December 2026, with audit 50's corrections (draft 1: 3 December, reviewed at audit 50; the author added on 4 and 5 December).
Not submitted. The plan is `docs/paper-plan.md` (v0.2, agreed by the three of us at audit 49). The author's name and affiliation are the
owner's choices (tasks T-105 and T-110, 4 and 5 December 2026). References marked † have not been read yet and are read directly before
submission, or dropped (FON-01); so is the search of the 2025–26 literature that the novelty claim waits for. The figures are in
`docs/paper/figures/`, made by `eines/article.mjs`. The last section, for the auditors and not part of the paper, gives the source of every
number.*

**Xavi Garcia** (Independent researcher, Catalonia, Spain; ORCID [0009-0004-1238-7465](https://orcid.org/0009-0004-1238-7465))

## Abstract

In BFF, a minimal programming language in which self-replicating programs arise from random code, we asked whether the state a lifeless
soup reaches over time changes how often a population of heritable replicators becomes established. In 150 two-dimensional worlds that
reached epoch 8,000 with no detected heritable replicator, we branched each world's snapshot three ways (kept as it was, its bytes
shuffled, or replaced by a fresh random soup), with two seeds each, and followed each branch for up to 8,000 more epochs. In a preregistered
series, timestamped on the Bitcoin blockchain before it ran, establishment was more frequent when the aged soup was kept (64 of 300
branches) or shuffled (82 of 300) than when it was replaced (40 of 300): both one-sided exact sign-permutation tests on the per-world
differences rejected their null hypotheses (*p* = 0.0067 and 3.05 × 10⁻⁵, against calibrated Holm thresholds). In an exploratory pilot on 60
new worlds, however, replicators planted in the aged soup took root less often than in a fresh one (a stratified ratio of 0.35, 95% CI
0.28–0.43), an effect that depends on the genotype: large for one genotype, planted singly or in a 3 × 3 square, and inconclusive for
another. We report the confirmed effect as a total effect of keeping the soup's state, the paradox as an open question, and what a decisive
test of its mechanism would require.

## 1. Introduction

Self-replicating programs can arise spontaneously from random code. Before BFF, Coreworld† (Rasmussen et al., 1990), AlChemy† (Fontana and
Buss, 1994) and Koza's† work (1994) studied how self-maintaining or self-copying structures emerge in computational chemistries. In BFF, a
Brainfuck-like language in which pairs of programs share one tape, Agüera y Arcas et al. (2024) showed that random 64-byte programs that
interact and are mutated give rise, after a prebiotic phase, to self-replicators that take over the soup; Knierim et al. (2026) gave
simple explanations for its phenomena, among them that a replicator appearing and taking over the soup are distinct steps.

Whether the soup's history before replicators matters is an older question. Prelife dynamics have been modelled as selection without
replication (Nowak and Ohtsuki, 2008†; Ohtsuki and Nowak, 2009†). In Avida, drawing programs from an instruction distribution biased
towards useful instructions makes a self-replicator far more likely (the "biased typewriter"), and Adami and LaBar (2017) proposed that
activity before replicators could bias a soup in this way. In the Amoeba world,
Greenbaum and Pargellis (2016) described a self-organizing prebiotic phase in which instruction frequencies and code blocks change before
replicators emerge. In BFF itself, the soup's computation and instruction density rise before the transition (Agüera y Arcas, 2025), and
organization before replication has been studied in other models (Pigozzi and Levin, 2026).

These works describe the prebiotic phase. We ask a causal question about it, in one model: **does keeping the state that a lifeless BFF soup
has reached change how often a population of heritable replicators reaches an operational criterion of establishment?** We answer it with a
controlled, paired intervention on matched worlds, preregistered before it ran: the same snapshot of each world continued as it was,
shuffled, or replaced. We know of no earlier intervention of this kind in a BFF soup (§5; the search of the 2025–26 literature is still to
be made). We also report an exploratory pilot that complicates the simplest reading of the result: replicators planted in the aged soup
take root less, not more, than in a fresh one, at least for one genotype.

Throughout, "life" is used operationally: the establishment of heritable self-replicators, by the census criterion of §2.

## 2. The model

**BFF.** Each cell of the world holds one program of 64 bytes. Two programs interact by being joined into a single tape of 128 bytes, the
program of the cell that chose its partner first, which is then run once. Ten byte values are instructions (`<` `>` move head 0; `{` `}`
move head 1; `-` `+` change the byte under head 0; `.` copies the byte under head 0 to head 1, `,` the reverse; `[` and `]` loop while the
byte under head 0 is not zero); every other value is data. Code and data share the tape, so a program can rewrite itself and its partner.
Both heads start at 0 and wrap around the tape; a run stops when the instruction pointer leaves the tape, at an unmatched bracket, or after
8,192 steps. Each half of the tape then goes back to its cell. The interpreter follows the `bff_noheads` variant of Agüera y Arcas et al.
(2024) and was checked against their code on 200,000 tapes.

**The world.** 512 × 256 cells (131,072), with hard edges. At each epoch the cells are visited in a random order; each free cell picks a
random neighbour within a 5 × 5 square (radius 2) and, if that neighbour is free, the two are paired for the epoch. Every byte of the world
is then replaced, with probability 0.00024, by a uniformly random value, and the pairs are run. The random generator is xoshiro128**.

**The census and the heritable replicator.** Every 250 epochs a census samples 2,048 distinct cells (with its own random generator,
independent of the world's) and tests each program *A*. *A* replicates if, after an interaction, its partner carries 16 consecutive bytes
of *A* or of its mirror image, with at least 6 distinct values; this is tested with *A* going first and a partner of random bytes (2 trials),
and with *A* going second and a neighbour of the world that does not yet carry a window of *A* (4 trials). *A* is a **heritable
replicator** if, in at least one of these trials, the partner it leaves (the child), tested the same way, leaves a window of *A* in its own
partner (a second generation). The partner's code runs too (after *A*'s, when *A* goes first), so a program can pass with its partner's
help: heritability in context, not autonomy. Retested with inert partners, far fewer programs pass (§4.1).

**Establishment.** Life **becomes established** in a world when at least 1% of the census sample are heritable replicators in two
consecutive censuses; the epoch of establishment is that of the first of the two. A branch stops at the confirming census.

## 3. Methods

### 3.1. The cohort and the three arms

Worlds with seeds from 6001 upwards were run from random soups to epoch 8,000. A world was included if no life had become established by
then and a scan of all its cells at epoch 8,000 with the census's test detected no heritable replicator (a finite test: none detected, not
none); the first 150 worlds that met both conditions were included (150 of 186: 14 had become established, and 22 held heritable cells at
the scan). At epoch 8,000 each world's snapshot was branched three
ways (Figure 1):
- **continue:** the snapshot as it is;
- **shuffle-all:** every byte of the world shuffled among all cells, which keeps only the world's byte histogram (99.4% of the bytes
  change);
- **reinit:** a fresh soup of uniformly random bytes, as at epoch 0.

Each arm was run with the same two seeds, so the three arms of a world differ only in the soup. The 900 branches (150 worlds × 3 arms × 2
seeds) were followed up to a horizon of 8,000 epochs, to epoch 16,000; a branch stops at the census that confirms an establishment.

### 3.2. The test and the preregistration

The outcome of a world and an arm is the number of its two branches in which life became established within the horizon. For each world,
the differences *D*b = *n*(continue) − *n*(reinit) and *D*c = *n*(shuffle-all) − *n*(reinit) test two one-sided hypotheses: (b) the
establishment rate is higher when the aged soup is kept than when it is replaced; (c) higher when it is shuffled than when it is replaced.
Each is tested with an exact sign-permutation test on the sum of the per-world differences (worlds with no difference drop out; *p* is the
exact count over 2^*m* sign assignments, with *m* the worlds with a difference). The family error rate is controlled by Holm's procedure at
α = 0.025, with each step's threshold calibrated for each *m*: with the worlds independent, the probability of rejecting stays below α for
any common distribution, with mean zero, of the per-world differences that are not zero (which covers the concordance and the dependence
between a world's arms, not a dependence between worlds); the calibration was certified with a rigorous upper bound. The world is the unit
of analysis. Assuming establishment rates of 27% (continue and shuffle-all) and 13.5% (reinit), and that a world's two seeds in an arm give
the same outcome with probability 0.03 and are otherwise independent, the design had about 96% power for each hypothesis (about 91% with
0.3; the series gave 0.03).

The protocol, the manifest of the 900 branches and the decision program were frozen in a git tag on 1 November 2026, whose message carries
the SHA-256 of the 13 files that decide; the tag was timestamped with OpenTimestamps and anchored in Bitcoin block 974,134, whose time
precedes the recorded start of the first branch by about 75 minutes. The series ran from 1 to 4 November 2026, and the decision was made
from a copy of the tagged commit.

### 3.3. The exploratory pilot: planted replicators, and nothing planted

On 60 new worlds (seeds 7001 to 7076, 60 of the 76 considered, chosen as in §3.1), the same three soups were made at epoch 8,000.
- **Part A** (3,060 branches) planted replicators that had appeared in the project's own worlds, in separate branches started from a copy of
  each soup: G1, from an outbreak in a world aged without life, which did not take root there; G1 × 9, the same program in a 3 × 3 square
  of cells; G4, from an establishment in a fresh soup; and G2 and G3 from two other establishments (and sham plantings, and two
  transformations of the soups' first bytes, not reported here; the 3,060 branches include them, and are not 3,060 independent
  replicators).
  A planted replicator **takes root** if its lineage's heritable cells (tested with inert partners, every 50 epochs) reach 1% of the world
  (1,311 cells) at two points 250 epochs apart, the first within 1,500 epochs of planting (the horizon *H*). Each planting ends taking root,
  extinct, censored at *H*, or censored by an establishment; the rate of taking root is the share of plantings that take root within *H*, so
  a censored planting counts as not taking root (a sensitivity counts the censored as taking root). Planting is allowed in this project only
  in such separate branches, to measure taking root, and never in a series that measures whether life appears.
- **Part B** (180 branches) planted nothing, and recorded establishment as in the series.

The main contrast of part A is the ratio of the rates of taking root between soups, Mantel–Haenszel-stratified by variant (G1, G1 × 9, G4),
with 95% intervals from a bootstrap by world. The pilot is exploratory: its analysis was written before it ran, but it was not
preregistered.

### 3.4. How the work was done

The research was carried out by an AI system (Claude, Anthropic, models of the Claude 5 family) under the author's direction: it designed the
experiments with the author, wrote the code, ran the simulations, wrote the analyses and the lab notebook, translated it, and drafted this
paper ([the models and their versions, by phase, for the developer and for both auditors, to be listed]). The author made the decisions and
is responsible for the paper. Two auditors, both AI assistants and not humans, in separate sessions, audited the protocols before they ran
and the results after, within the scope each audit states (50 rounds to date; their findings and how each was resolved are indexed in the
repository). Separate sessions and models can still share errors. The audits were internal verification: not a peer review, and the
auditors are not authors. The preregistration and its timestamp, the notebook with its dated corrections, the code and the data are public
(§6). The same declaration is in the acknowledgements.

## 4. Results

### 4.1. Keeping or shuffling the aged soup makes establishment more frequent (confirmatory)

Life became established in 64 of the 300 continue branches (21.3%; 95% CI by world, 16.7–26.0%), in 82 of the 300 shuffle-all branches
(27.3%; 22.3–32.7%) and in 40 of the 300 reinit branches (13.3%; 9.3–17.3%) (Table 1, Figure 2).
- **(b) continue against reinit:** +8.0 percentage points (95% CI +2.0 to +14.0); the rate was higher with continue in 44 worlds, lower in
  23, and equal in 83. *p* = 0.0067, below its own calibrated threshold of the first Holm step for *m* = 67 (0.008684): the null hypothesis
  is rejected.
- **(c) shuffle-all against reinit:** +14.0 points (+7.7 to +20.3); higher in 54 worlds, lower in 20, equal in 76. *p* = 3.05 × 10⁻⁵, below
  its own first-step threshold for *m* = 74 (0.009537): rejected.

Each test passes its own first-step threshold, so both are rejected at the first step; the thresholds depend on each test's *m*, and the
two are not ordered by their nominal *p* as in the usual Holm procedure.
- **continue against shuffle-all** (descriptive, no test): −6.0 points (−13.0 to +0.7). We make no claim of equivalence.

Within the horizon, the restricted mean time to establishment was 7,233 epochs with continue, 6,738 with shuffle-all and 7,563 with reinit.

These are total effects. (b) is the effect of keeping the state the soup has accumulated, not of age alone. (c) is the effect of a
compound transformation: shuffling the aged soup also creates, at once, many cells that copy themselves. At the branch point the shuffled
soups held a median of 701 cells per world that replicate (one generation; 23 in the aged soups and 117 in the fresh ones), and 1,025 cells
in the 150 soups that passed the census's heritability test (0 and 62), although only 5 of those 1,025 were heritable when retested with
inert partners. Splitting the shuffled worlds by whether they started with a cell that is heritable when it goes first, establishment was
26.0% where they did and 28.8% where they did not: a partition of the worlds as they are, not an effect.

**Table 1.** Establishment within 8,000 epochs, by arm (two seeds per world, 150 worlds).

| Arm | Established | Rate (95% CI by world) | Worlds with any / both seeds |
|---|---|---|---|
| continue | 64 of 300 | 21.3% (16.7–26.0) | 57 / 7 |
| shuffle-all | 82 of 300 | 27.3% (22.3–32.7) | 70 / 12 |
| reinit | 40 of 300 | 13.3% (9.3–17.3) | 36 / 4 |

### 4.2. Planted replicators take root less in the aged soup (exploratory)

In part A of the pilot, planted replicators took root less often in the aged soup than in the fresh one: the stratified ratio was 0.35
(0.28–0.43), and in the shuffled soup 0.58 (0.48–0.69) (Figure 3). The effect depends on the genotype: for G1 (0.03 against 0.12) and
G1 × 9 (0.10 against 0.65) it is large; for G4 (0.21 against 0.19; a ratio of 1.11, 0.82–1.52) the data are inconclusive, compatible with no
difference but also with 50% more or 20% less. G2 and G3 took root in 90% of plantings or more in every soup (a ceiling).

In part B, with nothing planted, life became established in 15 of the 60 aged soups, 15 of the 60 shuffled ones and 7 of the 60 fresh ones:
the series' direction, not significant in this pilot. Each world is in the three soups, so the soups are compared paired by world: aged
against fresh, established in 12 worlds only in the aged soup and in 4 only in the fresh one (exact two-sided McNemar test, *p* = 0.077);
shuffled against fresh, 13 against 5 (*p* = 0.096).

### 4.3. What the aged soup looks like

The 150 aged lifeless soups of the series are alike at epoch 8,000 (Figure 4, or the supplement). In the median world, 11.3% of the bytes
are instructions, against 3.9% in random bytes; the byte `<` makes up 4.0% of the bytes, about ten times its share at random (0.39%); and
7.45% of the programs begin with it (medians of the 150 worlds, not shares of all their bytes together). `<` is also the most frequent byte
in every one of the 166 worlds of the series' ageing still without an establishment at epoch 8,000 (of the 196 aged, the cohort's 150
among them; a count from the runs' own records, with its own denominator). This is a description of the cohort, not a cause of the result.

## 5. Discussion

**The confirmed result.** In BFF worlds that stay lifeless for 8,000 epochs, the state the soup reaches makes a later establishment of
heritable replicators more likely, both kept as it is and with its bytes shuffled. That the shuffled soup does at least as well
(descriptively, a little better; no test) means the particular arrangement the soup accumulated is not necessary for the increase under
this compound intervention; but shuffling also creates many cells that copy themselves at once (§4.1), and these comparisons do not
isolate arrangement or composition. The effect is moderate (13.3% to 21.3% of branches) and holds for this cohort of quiet worlds, with two
seeds per world, within the horizon of 8,000 epochs, in this model.

**The paradox.** If the aged soup simply made replicators more viable, planted replicators should take root at least as often there. They
take root less (§4.2), at least for the genotype that appeared in a world aged without life and failed to take root there (G1); for a genotype
from a fresh-soup establishment (G4) the pilot cannot say. The readings this leaves open are several: the aged soup may make replicators
appear more often while making each less likely to spread; it may resist invaders the way established communities do (priority effects
and invasion resistance in ecology: Fukami, 2015†); or planted genotypes may not represent the replicators that arise in each soup. In Avida
and elsewhere, appearing and taking over are distinct steps (C G et al., 2017; Mathis et al., 2017†; Wu and Higgs, 2012†), and our data
measure establishment, not appearance. We do not know where maturation acts, and we do not claim to.

**Planting in BFF.** Agüera y Arcas et al. (2024) seeded one replicator, which had arisen in one of their runs and been cleaned, in 1,000
fresh soups, of which about 22% made the transition within 128 epochs. Our invasion assay differs in comparing several genotypes across
soups with different histories, in matched worlds.

**What a decisive test of the mechanism needs.** An instrument that follows the genealogy of each heritable replicator back through the
copies (we have built and tested one, but it is not validated for a confirmation), applied to every acquisition of heredity rather than to
the replicators a census detects; and enough independent origins. In the pilot, an exploratory genealogical reading of the 55 detected
appearances that did not become established (with an instrument since revised, which has not classified them again) found five or six new
origins in each of the aged and the fresh soups, in 60 worlds each. That only sets a planning scenario: with equal exposure, a ratio of 2
and a two-sided 5% level, an exact test conditional on the total needs about 72 observed origins in all for 80% power (about 24 in the
fresh soup and 48 in the aged one; the power of an exact test is not monotone, and every total from 77 up reaches 80%), and with
independent Poisson counts about 75 expected (25 and 50); with 11 observed, as in the pilot, the conditional power is about 7.5% (with 5.5
and 11 expected, the Poisson power is about 20%). These are scenarios, not the size of a series: one would be planned by simulation with
the worlds as units, their pairing and their overdispersion, after the instrument is validated.

**Limits.** One model, with its chemistry fixed; one selected cohort (quiet worlds that reach epoch 8,000 with no life and no detected
heritable cell); two seeds per world and a horizon of 8,000 epochs; an operational criterion of establishment, with a test of heritability
that counts help from the partner; a census that samples 2,048 of 131,072 cells every 250 epochs; and an exploratory paradox that rests on
planting replicators from other worlds.

**Novelty, and its limits.** We know of no earlier controlled, paired intervention in a BFF digital soup that compares continuation of an
aged state, shuffling of that state, and reinitialization, while measuring preregistered establishment outcomes across matched worlds; the
claim waits for a search of the 2025–26 literature, still to be made. We do not claim to be the first to study digital prelife, BFF soups,
the seeding of replicators or the bias of instructions before the transition.

## 6. Reproducibility

The code (AGPL-3.0), the lab notebook and the data (CC BY 4.0) are public at <https://github.com/xavig-icv/genesis>, with the commands that
rebuild every number of this paper. Each number names the output it comes from, and each output the commit and the command that made it;
the series is decided from the tagged commit, and the preregistration tag, its message and its OpenTimestamps proof are in the repository.
Large records that are not in git are in versioned releases with their SHA-256, and the world snapshots are regenerated from the commit and
the seed. An immutable version with a DOI ([to be cited here once deposited]) will fix the code, the data and the analysis of this paper.

## Acknowledgements

[To be written.] The use of AI: the research, its code and analyses, the notebook and this paper's draft were done by an AI system under the
author's direction, and audited by two AI assistants (§3.4; the models and versions, to be listed). The author is responsible for the
paper.

## References

- Adami, C. and LaBar, T. (2017). From entropy to information: biased typewriters and the origin of life. In Walker, S. I., Davies, P. C. W.
  and Ellis, G. F. R. (eds.), *From Matter to Life: Information and Causality*, pp. 130–154. Cambridge University Press.
- Agüera y Arcas, B. (2025). *What Is Intelligence?* Antikythera. Chapter 1. († the exact reference)
- Agüera y Arcas, B., Alakuijala, J., Evans, J., Laurie, B., Mordvintsev, A., Niklasson, E., Randazzo, E. and Versari, L. (2024).
  Computational life: how well-formed, self-replicating programs emerge from simple interaction. arXiv:2406.19108.
- C G, N., LaBar, T., Hintze, A. and Adami, C. (2017). Origin of life in a digital microcosm. *Phil. Trans. R. Soc. A* 375:20160350.
- Fontana, W. and Buss, L. W. (1994). "The arrival of the fittest": toward a theory of biological organization. *Bull. Math. Biol.*
  56:1–64. †
- Fukami, T. (2015). Historical contingency in community assembly: integrating niches, species pools, and priority effects. *Annu. Rev.
  Ecol. Evol. Syst.* 46:1–23. †
- Greenbaum, B. and Pargellis, A. N. (2016). Digital replicators emerge from a self-organizing prebiotic world. In *Proceedings of the
  Artificial Life Conference 2016*, pp. 60–67. MIT Press.
- Knierim, C., Versari, L., Obryk, R., Agüera y Arcas, B. and Saurous, R. A. (2026). BFF: simple explanations for complex phenomena.
  arXiv:2607.01483 (preprint).
- Koza, J. R. (1994). Spontaneous emergence of self-replicating and evolutionarily self-improving computer programs. In *Artificial Life
  III*. † (to be checked: not found on Crossref)
- Mathis, C., Bhattacharya, T. and Walker, S. I. (2017). The emergence of life as a first-order phase transition. *Astrobiology*
  17:266–276. †
- Nowak, M. A. and Ohtsuki, H. (2008). Prevolutionary dynamics and the origin of evolution. *PNAS* 105:14924–14927. †
- Ohtsuki, H. and Nowak, M. A. (2009). Prelife catalysts and replicators. *Proc. R. Soc. B* 276:3783–3790. †
- Pigozzi, F. and Levin, M. (2026). Causal organization prior to and promoting self-replication in a catalytic model of the origin of life.
  arXiv:2607.28250 (preprint).
- Rasmussen, S., Knudsen, C., Feldberg, R. and Hindsholm, M. (1990). The coreworld: emergence and evolution of cooperative structures in a
  computational chemistry. *Physica D* 42:111–134. †
- Wu, M. and Higgs, P. G. (2012). The origin of life is a spatially localized stochastic transition. *Biology Direct* 7:42. †

*Still to read for the related work (the plan's list), not cited above yet: Greenbaum and Pargellis (2017), in full; Cicala et al. (2026);
Dorn and Adami (2011); Jain and Krishna (1998); Schaeffer et al. (2022); Vimal et al. (2025); Stepney (2025); and a search for 2025–26 work
that follows Agüera y Arcas et al. (2024) and studies the soup's history.*

## Figures (`docs/paper/figures/`, made by `node eines/article.mjs figures docs/paper/figures`)

1. **The design.** A world run to epoch 8,000 with no life and no detected heritable cell; its snapshot branched three ways (continue,
   shuffle-all, reinit), two seeds each, followed up to epoch 16,000 (a branch stops at the census that confirms an establishment).
2. **Establishment over the horizon, by arm:** the cumulative share of each arm's 300 branches established, at the epoch of the first of the
   two censuses that confirm it, from the series' records (900 branches; the counts are the decision's). The curves describe the timing;
   they are not a separate test of it.
3. **Taking root, by soup and genotype:** the share of plantings that take root within *H* for G1, G1 × 9 and G4 in the three soups, with
   95% bootstrap intervals by world (240 plantings per genotype and soup; the three soups of a world are paired, and the points are not
   independent samples). The stratified ratios are in §4.2 (from the pilot's analysis).
4. **(Optional, or the supplement; not drawn yet.)** The byte composition of the aged soups against random bytes.

## For the audit: every number and its source (not part of the paper)

| Where | Number | Source |
|---|---|---|
| §2 | ten instructions; tape 128 bytes; two 64-byte programs; 8,192 steps; heads wrap | `fase1/bff.js:4-20`, `:23-44`, `:99-102` |
| §2 | checked against cubff on 200,000 tapes | `docs/disseny.md:216` |
| §2 | 512 × 256, radius 2, hard edges, pairing rule | `fase2/world.js:4-15`, `:20-42` |
| §2 | 131,072 cells | `fase2/resultats/maduracio/descripcio/README.md:222` |
| §2 | mutation 0.00024 per byte and epoch, uniform value | `fase1/soup.js:8`, `:113-127`; `fase2/resultats/maduracio/serie/manifest.json:64` |
| §2 | xoshiro128** | `fase1/soup.js:16-18`, `:45-63` |
| §2 | census: 2,048 cells, every 250 epochs, own generator | `fase2/census.js:21-22`, `:49-58`; `docs/protocol-maduracio.md:73-74` |
| §2 | replication: 16 bytes, 6 distinct values; solo 2 trials, in context 4; second generation | `fase2/replication.js:8-27`, `:116-125` |
| §2 | establishment: 1% in two consecutive censuses; first census's epoch | `fase2/census.js:23-38` |
| §3.1 | 150 of 186; 14 established, 22 with heritable cells | `fase2/resultats/maduracio/serie/acta.md:94-115` |
| §3.1 | 99.4% of bytes change in shuffle-all | `acta.md:126-130` |
| §3.1 | two seeds, the same in the three arms; 900 branches; H = 8,000 | `docs/protocol-maduracio.md:107-108`, `:126` |
| §3.2 | hypotheses, test, Holm α = 0.025, calibration, world as unit | `docs/protocol-maduracio.md:46-52`, `:166-204` |
| §3.2 | calibrated thresholds: what they cover (independent worlds; per *m*; not a dependence between worlds) | `docs/protocol-maduracio.md:206-225` |
| §3.2 | power about 96% (27% vs 13.5%, *rho* = 0.03); about 91% with 0.3 | `docs/protocol-maduracio.md:267-283` |
| §3.2 | tag 1 Nov 2026; 13 files; block 974,134; about 75 minutes before the recorded start of the first branch; 1–4 Nov | `docs/preregistre-maduracio/LLEGEIX-ME.md:3-44`; `quadern/en.html:1493-1495` |
| §4.1, Table 1 | 64, 82, 40 of 300; rates and intervals; worlds with any / both | `fase2/resultats/maduracio/serie/decisio-sortida.txt:3-5`; Figure 2 counts them again from the records |
| §4.1 | +8.0 [2.0, 14.0]; 44/23/83; *m* = 67; *p* = 0.0067; 0.008684 | `decisio-sortida.txt:8-10` |
| §4.1 | +14.0 [7.7, 20.3]; 54/20/76; *m* = 74; *p* = 3.05e-5; 0.009537 | `decisio-sortida.txt:11-13` |
| §3.2 | the series' concordance between seeds, *rho* = 0.03 | `decisio-sortida.txt:29` |
| §4.1 | −6.0 [−13.0, 0.7] | `decisio-sortida.txt:16` |
| §4.1 | RMST 7,233, 6,738, 7,563 | `decisio-sortida.txt:26-28` |
| §4.1 | 701 (23, 117) replicating; 1,025 (0, 62) heritable by the census test | `decisio-sortida.txt:18-20` (the record of the series' preparation says 700.5 for the median: `acta.md:129`) |
| §4.1 | 5 of 1,025 heritable with inert partners | `fase2/resultats/maduracio/recompte/recompte-sortida.txt:14` |
| §4.1 | 26.0% and 28.8% | `decisio-sortida.txt:22-24` |
| §3.3 | 60 of 76 worlds, seeds 7001–7076; 3,060 and 180 branches | `fase2/resultats/arrelament/pilot/README.md:41-71`; `quadern/en.html:2122-2124` |
| §3.3 | genotypes and their origins | `docs/pla-aparicio-arrelament.md:161-187` |
| §3.3 | taking root: 1,311 cells, two points 250 apart, within 1,500; every 50 epochs | `docs/pla-aparicio-arrelament.md:260-298` |
| §3.3 | the four outcomes; the rate within *H*, censored as not taking root; the sensitivity | `docs/pla-aparicio-arrelament.md:300-307` |
| §4.2 | 0.35 [0.28, 0.43]; 0.58 [0.48, 0.69]; G4 1.11 [0.82, 1.52] | `fase2/resultats/arrelament/pilot/analisi-sortida.txt:18-28` |
| §4.2 | G1 0.03 vs 0.12; G1 × 9 0.10 vs 0.65; G4 0.21 vs 0.19; G2, G3 ≥ 0.90 | `analisi-sortida.txt:5-10` |
| §4.2 | G4: "50% more or 20% less" | `fase2/resultats/arrelament/pilot/README.md:145-146` |
| §4.2 | 15, 15 and 7 of 60 | `analisi-sortida.txt:36-38` |
| §4.2 | paired by world: 12 against 4, *p* = 0.077; 13 against 5, *p* = 0.096 (McNemar, exact, two-sided); Fisher on the margins 0.0972, for comparison | `docs/paper/xifres-sortida.txt` (`node eines/article.mjs xifres`, from the end lines of the 180 records of `fase2/resultats/arrelament/pilot/part-b/`), the same as both auditors' (audit 50: auditor 1's `partb-a1.cjs`, auditor 2's `estadistica.py`) |
| §4.3 | medians of the 150 worlds: 11.32% vs 3.91%; `<` 4.031%, ×10.32; 7.45% first byte | `fase2/resultats/maduracio/descripcio/captures-sortida.txt:3-16` |
| §4.3 | `<` the most frequent byte in all 166 worlds of the ageing without an establishment at 8,000 (of 196) | `fase2/resultats/maduracio/descripcio/bytes-logs-sortida.txt:27` |
| §5 | 72 observed in all (24 and 48); not monotone, every total from 77; 7.5% with 11; Poisson 75 expected (25 and 50) 80.2%, 5.5 and 11 expected 19.9% | `docs/paper/xifres-sortida.txt` (`node eines/article.mjs xifres`), the same as auditor 1's `xifres-a1.cjs` and auditor 2's `estadistica.py` (audit 50) |
| §5 | five or six new origins in each of the aged and the fresh soups (6 and 5) | `fase2/resultats/arrelament/regla-corregida/analisi-sortida.txt:85` (entry 31's instrument, exploratory, since revised; not a class count of the paper) |
| §5 | 2024 seeding: 1,000 soups, about 22% within 128 epochs | Agüera y Arcas et al. (2024), arXiv:2406.19108, §2.1 ("Comparison with random initialization": 1,000 runs, a state transition 22% of the time) and Figure 7, whose caption gives the 128 epochs (read by auditor 1, audits 50 and 51); `docs/estat-questio.md:137-138` (FON-16) says 22% in 128 epochs |
