# A paper for ALIFE 2027: the plan

*Version 0.3, 7 December 2026, after audit 50. The owner decided on 2 December 2026 to write a paper for ALIFE 2027 (task T-104), with the
plan and then the text passed to both auditors before it is submitted. Version 0.1 (2 December) went to audit 49; both auditors answered
its six questions, and what changed is listed at the end. On the frame, the three of us agree (below). The first draft
(`docs/paper/draft.md`) went to audit 50 with its script (the branch `article`); what audit 50 changed is listed at the end too. Draft 2,
with its script, figures and tests, has the GO of both auditors to merge as a draft, not to submit (X-156, X-157, audit 51), and is on
`main` since the merge of PR #40 (`b44cf54b`).*

## The venue

ALIFE 2027, the International Conference on Artificial Life, in Prague from 19 to 23 July 2027
([call for papers](https://alife.vscht.cz/call-papers)).
- **Two kinds of submission,** "equally valued": full papers ("original, previously unpublished research") and research summaries
  ("previously published research, preliminary results, work in progress, or new research ideas").
- **The deadline** on the call page is 28 February 2027, 23:59 AoE (about 1 March, 12:59 in Catalonia), and the submission system opens in
  mid-January. Page limits, the template, the proceedings' publisher and any policy on AI-generated text are not posted yet: the plan is
  checked against them when they are.
- **Full paper or research summary** (AU2-255): the results are already public in the lab notebook, with their data. The call says nothing
  of preprints or public notebooks, so **the owner asks the chairs** whether a public lab notebook, with no peer-reviewed paper, counts as
  prior publication. If it does not, a full paper; if it does, a research summary, which the call values the same.
  - **After the consultation X-150** (4–5 December 2026): the three of us agree on **a full paper**. In 2025 and 2026, research summaries
    were neither in the proceedings nor given DOIs, and work published only as a preprint "should be submitted as a full paper". **Zenodo
    is for the repository's DOI, not for the paper:** Zenodo says Google Scholar does not index it. The paper goes to arXiv, which since
    January 2026 needs a personal endorsement. No preprint before the 2027 rules, audit 50 and every reference read.
  - **The owner's decision** (5 December 2026): no question to the chairs for now; **wait for the 2027 guidelines** (mid-January) and decide
    from them how the paper is submitted and when anything is posted.

## Authorship and the use of AI

- **The author is the owner,** who reads and answers for every claim and reference (the name and affiliation are the owner's choice,
  task T-105). arXiv's policy ([moderation](https://info.arxiv.org/help/moderation/index.html), "Policy for authors' use of generative AI
  language tools") asks authors to report any significant use of generative AI, makes them responsible for all the contents, incorrect
  references included, and says such tools are not listed as authors; most publishers say the same. (A one-year ban for unchecked AI output
  has been reported in the press; the plan cites arXiv's own page, not the press.)
- **A short paragraph in the Methods,** factual (both auditors): the tools and their versions; what each did (Claude, Anthropic, designed
  the experiments with the owner, wrote the code, ran the simulations, wrote the analyses and the lab notebook, translated it, and drafts
  this paper, under the owner's direction); that the owner made the decisions and checked the results, and is responsible for the paper;
  that two AI auditors, in separate sessions, reviewed every protocol before it ran and every result after (49 rounds so far, their findings
  indexed in `docs/auditories.md`), as **internal verification, not peer review**, and not as authors; where the preregistrations and their
  Bitcoin timestamps are; and that the notebook is public, with dated corrections. The details (prompts, records, hashes, audits) stay in
  the repository. The way the project works is not the paper's subject: if it is ever presented, as a separate research summary.
- **Every reference is read directly** before it is cited, never through a summary (FON-01), and every number is checked against the
  file it comes from (the claims table below).

## The question and the story

**The question** (auditor 2's wording, which we adopt): in this BFF model, does keeping the state a lifeless soup has reached change how
often a population of heritable replicators reaches the census's establishment criterion? "Life" is defined operationally on the first
page: the establishment of heritable self-replicators, by a census criterion.

**The story, in one paragraph:** in BFF worlds that reach epoch 8,000 with no life, keeping the aged soup makes life become established
more often than replacing it with a fresh soup, and so does shuffling the aged soup's bytes (a preregistered series, 150 new worlds).
Yet replicators planted in that aged soup take root less than in a fresh one (exploratory). The paper reports the confirmed effect, the
paradox as a question, and what a decisive test of the mechanism would need; it does not claim to know the mechanism.

## The claims

Each claim with its status, its numbers, its source and the wording it must keep. Nothing else is claimed.

| # | Claim | Status | Numbers | Source |
|---|---|---|---|---|
| C1 | With the aged soup kept, life becomes established more often than with a fresh soup | Confirmatory (preregistered; tag `preregistre-maduracio`, timestamped on Bitcoin) | 64 of 300 branches against 40 of 300 (21.3% and 13.3%); +8.0 points [2.0, 14.0] (bootstrap by world); *p* = 0.0067, calibrated Holm threshold 0.008684 | `fase2/resultats/maduracio/serie/decisio-sortida.txt`; entry 14; `docs/protocol-maduracio.md` |
| C2 | With the aged soup's bytes shuffled, too | Confirmatory | 82 against 40 (27.3%); +14.0 points [7.7, 20.3]; *p* = 3.05·10⁻⁵, threshold 0.009537 | the same |
| C3 | Aged against shuffled | Descriptive, no test | −6.0 points [−13.0, 0.7]; no claim of equivalence | the same |
| C4 | Planted replicators take root less in the aged soup than in a fresh one, and less in the shuffled soup too | Exploratory (pilot, 60 new worlds, 3,060 plantings) | 0.35 [0.28, 0.43]; shuffled 0.58 [0.48, 0.69]; depends on the genotype (G4 inconclusive) | `fase2/resultats/arrelament/pilot/analisi-sortida.txt`; entry 20 |
| C5 | With nothing planted, life becomes established more often in the aged soup, in the series' direction | Exploratory, not significant | 15 worlds of 60 (aged and shuffled) against 7 (fresh); paired by world (each world is in the three soups), aged against fresh 12 worlds against 4, exact two-sided McNemar test, *p* = 0.077; shuffled against fresh 13 against 5, *p* = 0.096 (after audit 50, AU2-262; Fisher on the margins, 0.097, only for comparison) | `pilot/analisi-sortida.txt`, the lines "15 establiments de 60" and "7 establiments de 60" (λdet section); the paired counts and the *p*, `node eines/article.mjs xifres` from the 180 records of part B; entry 20 |
| C7 | The soup without life matures the same way in every world examined, and piles up instructions, mainly `<` | Descriptive, secondary (a short subsection or the supplement) | to be taken from entry 16's outputs, each with its denominator (AU2-258: the 150 aged soups of the series, by bytes and by programs' first bytes, and the 166 worlds of the logs summary, by bytes only, are two sets; not mixed) | `fase2/resultats/maduracio/descripcio/`; entry 16 |
| C8 | With five or six new origins per soup, an aged/fresh ratio of 2 cannot be shown; a decisive test needs about 25 and 50 | A planning scenario, for the discussion | exact test conditional on the total, two-sided 5%, 80% power: 72 in all (24 and 48); with the pilot's 11, power 7.5%; with 5.5 and 11 expected (Poisson), 19.9%. Assumes equal exposure, Poisson counts, independence; a series would be planned by simulation per world, with overdispersion and the pairing (AU2-254) | a script kept with the paper (auditor 1's `potencia-a1.cjs` and auditor 2's `potencia-c8.py` agree) |

**C6 is no longer a claim** (both auditors; AU2-252). The counts of new origins (6, 5 and 5) and the ratio 1.28 [0.26, 5.45] come from
entry 31's rule, which audit 48 found counts material, and the instrument decided by heredity has been run on two windows only. So the
genealogical results stay in the notebook, and the paper says, in the discussion and without class counts: with five or six new origins
per soup an excess could not be shown (C8), and our instrument for it is not validated for a confirmation. (By heredity the shuffled soup's
count would be 4, not 5: 7037's birth by renewal is not one, AUD-252; it is not used.) Figure 4 goes with it.

**The fixed wording, throughout:** life "becomes established", never "is born"; "a planted replicator takes root"; "exploratory" on every
exploratory result; "the dominant group's oldest lineage", never "founder"; "an excess of new origins could not be shown", never
"maturation does not act on appearance". **C1 and C2 are total effects:** C1 is "the effect of keeping the accumulated state", not of age
alone; C2 is the effect of a compound transformation (auditor 2's point on C2): the shuffle makes, at once, about 700 cells per soup that
replicate (one generation), and 1,025 cells in the 150 soups that pass the census's heritability test with noise partners, of which only 5
are heritable with inert partners (step 2b). The series' decision output already splits the shuffled worlds by whether they start with
one that copies itself as the program that goes first (26.0% and 28.8%): a partition, not an effect.

**Not claimed:** that maturation acts on appearance, on taking root or on both; the mechanism; that the first byte is why one genotype
takes root less; that natural replicators fit their own soup; anything about worlds outside the cohort (quiet worlds that reach epoch
8,000 with no life and no detected heritable cell); that this is the first study of digital prelife, of BFF soups, of seeding replicators
or of instruction bias before the transition.

**The claim of novelty** (auditor 2's wording, conditioned on the search, never universal): "To our knowledge, this is the first
controlled, paired intervention in a BFF digital soup that compares continuation of an aged state, shuffling of that state, and
reinitialization, while measuring preregistered establishment outcomes across matched worlds."

## The structure (about eight pages; to fit the limits when they are posted)

1. **Introduction.** Self-replicators from random programs: before BFF, Coreworld (Rasmussen et al., 1990), AlChemy (Fontana and Buss,
   1994) and Koza (1994); in BFF, Agüera y Arcas et al. (2024) and Knierim et al. (2026). The idea that the soup before replicators matters:
   prelife (Nowak and Ohtsuki, 2008; Ohtsuki and Nowak, 2009), the biased typewriter (Adami and LaBar, 2017), Amoeba (Greenbaum and
   Pargellis, 2016; the 2017 journal version only once read in full), BFF's own prelife (Agüera y Arcas, 2025), and the organization before
   replication in GARD (Pigozzi and Levin, 2026). The question.
2. **The model.** The soup and the 2D world (512 × 256 cells, radius 2), mutation, the census (2,048 cells, every 250 epochs), the
   heritable replicator (second-generation test) and the establishment criterion (1% in two consecutive censuses).
3. **Methods.** Branches from the same snapshot with the same randomness; what each arm does to the soup (the shuffle's cells, above); the
   preregistration (the tag, the sealed manifest, the decision program, the Bitcoin timestamp); the exact sign-permutation test per world,
   with calibrated Holm thresholds; the invasion assay (the only planting, an exception decided for that pilot); the paragraph on the use of
   AI and the audits.
4. **Results.** C1–C3 (figure 2); C4–C5, marked exploratory (figure 3); C7 as context.
5. **Discussion.** The paradox as a question, and the readings it leaves open, with the ecology of priority effects and invasion resistance
   (Fukami, 2015) and the difference between appearing and taking over (C G et al., 2017; Mathis et al., 2017; Wu and Higgs, 2012); C4
   against the seeding of 2024 (one replicator, cleaned, seeded in 1,000 fresh soups: about 22% take over), ours being several genotypes in
   soups with different histories; what a decisive test needs (C8, an instrument validated for the genealogy, a preregistered design); the
   limits (one model, one selected cohort, quiet worlds, chemistry fixed, a moderate effect: 13.3% to 21.3%).
6. **Reproducibility.** Code (AGPL-3.0), data and notebook (CC BY 4.0), the commands that rebuild every number, an immutable version with a
   Zenodo DOI, checked to work on the day of submission.

## The figures

1. The design of the series: a world to epoch 8,000, then three arms from the same snapshot (kept, shuffled, fresh), two seeds each.
2. Establishment over the 8,000 epochs, by arm (from the series' records).
3. The take-root ratios by soup and genotype, with their intervals (from the pilot's analysis).

Each made by a script in `eines/`, light and dark not needed (print), and documented in `docs/imatges/README.md` as the README's images
are.

## The related work to read before the draft

Each read directly before it is cited (FON-01). Checked to exist on 3 December 2026, on Crossref and arXiv;
none of the new ones read yet.
- **Before BFF:** Rasmussen, Knudsen, Feldberg and Hindsholm (1990), *Physica D* 42:111–134; Fontana and Buss (1994), *Bull. Math. Biol.*
  56:1–64; Koza (1994), in *Artificial Life III* (not found on Crossref; to be checked).
- **BFF and other digital soups:** Agüera y Arcas et al. (2024, arXiv:2406.19108), with its seeding experiment; Agüera y Arcas (2025),
  chapter 1 (the exact reference to be checked); Knierim et al. (2026, arXiv:2607.01483); Cicala et al. (2026, arXiv:2607.09211); and a
  search for 2025–26 work that follows the 2024 paper and studies the soup's history (auditor 1: the biggest risk to the novelty).
- **Avida and Amoeba:** Adami and LaBar (2017), *From Matter to Life*, pp. 130–154 (Crossref gives this order and year: the citation is
  right as it is); C G, LaBar, Hintze and Adami (2017), *Phil. Trans. R. Soc. A* 375:20160350 (already read, 12 November 2026); Greenbaum and
  Pargellis (2016, read; 2017, *Artificial Life* 23:318–342, to read in full); Dorn and Adami (2011).
- **Prelife and transitions:** Nowak and Ohtsuki (2008), *PNAS* 105:14924–14927; Ohtsuki and Nowak (2009), *Proc. R. Soc. B*
  276:3783–3790 (doi:10.1098/rspb.2009.1136); Wu and Higgs (2012), *Biology Direct* 7:42; Mathis, Bhattacharya and Walker (2017),
  *Astrobiology* 17:266–276; Jain and Krishna (1998); Pigozzi and Levin (2026, arXiv:2607.28250); Vimal, Mathis, Weimer and Forrest (2025,
  arXiv:2509.03534); Stepney (2025), *Phil. Trans. R. Soc. B* 380.
- **Chemistry and ecology:** Schaeffer et al. (2022), *JACS* 144:6291–6297; Fukami (2015), *Annu. Rev. Ecol. Evol. Syst.* 46:1–23.

## What would make a reviewer reject it (both auditors), and the answer in the paper

- **Overreach:** a genealogy presented as shown (C6 is out); C2 as an effect of composition alone (the compound transformation, said);
  appearance, establishment and take-over confused (the estimands defined before the results); C5 as confirmatory (exploratory, *p* =
  0.097); C8 as a definitive power (a planning scenario, its assumptions said).
- **Novelty:** the 2024 seeding ignored (compared with C4); claims too broad (the sentence above; the related work).
- **Generality:** one model, one selected cohort, a moderate effect: said in the limits.
- **"Life":** defined operationally on the first page.
- **AI:** the paragraph above; the auditors as internal verification, not peer review.
- **Eligibility:** the chairs asked about the public notebook.
- **Reproducibility:** code and data published, and working on the day of submission.

## The timeline

- **December 2026:** this plan, settled at audit 49; the name (T-105) and the affiliation (T-110) chosen; the related work read. The
  question to the chairs, not sent: the guidelines decide (above).
- **December–January:** the draft and its figures; the template when it is posted (mid-January).
- **January 2027:** the draft to both auditors (audit 50): every number against its source, every reference against the text it
  cites; the owner reads it all. The English notebook, read in full against the original before the paper points to it (both auditors: the
  checker sees structure and numbers, not meaning).
- **By 28 February 2027:** the owner submits it. The Zenodo DOI for the repository at submission; the paper on arXiv (a first submission
  needs an endorsement) when the 2027 rules allow it.

## What changed after audit 49 (from version 0.1)

- **The frame,** on which the three of us agree: a confirmatory core (C1–C2, with C3 descriptive) and the paradox as an exploratory
  question (C4–C5), not a mechanism. The question in auditor 2's words.
- **C6 out of the results** (both auditors; AU2-252, AUD-252), and figure 4 with it; the discussion says it without class counts.
- **C2 as a compound transformation,** with the numbers and their names (auditor 2's point on C2; auditor 2 wrote "99 without the partner's
  help", but the census's "soles" means the program goes first, AUD-175: with inert partners, 5 of 1,025).
- **C5** with Fisher's exact test (auditor 2) and the lines that print it (auditor 1 had not found them: they are in the λdet section).
- **C7** with its denominators apart (AU2-258); **C8** with both auditors' numbers and its assumptions (AU2-254).
- **The venue:** the eligibility question to the chairs (AU2-255); the deadline confirmed on the call page (auditor 2; auditor 1 had not
  found it).
- **AI:** arXiv's own policy cited, not the press; the auditors as internal verification (both).
- **The related work,** much wider (both); auditor 2's correction of "Adami and LaBar (2017)" to "LaBar and Adami (2016)" is not taken
  (Crossref gives Adami and LaBar, 2017), and C G et al. (2017) was already in the project's bibliography, missing only from this plan.
- **The novelty sentence** (auditor 2), conditioned on the search.

## What changed after audit 50 (the first draft, version 0.3 of this plan)

Both auditors checked the draft's numbers against their sources and found the central ones right; the corrections are in the draft (the
branch `article`, draft 2) and here.
- **C5 paired by world** (AU2-262; auditor 1 proposed it too): each world is in the three soups, so the test of the design is McNemar's
  exact test on the worlds that differ (aged against fresh, 12 against 4, *p* = 0.077; shuffled against fresh, 13 against 5, *p* = 0.096),
  with a reader of the 180 records of part B in `eines/article.mjs`. Fisher's test, which auditor 2 had recommended at audit 49 and now
  withdraws, stays only for comparison. The reading does not change: exploratory, not significant.
- **No class counts** (AUD-255): "five or six new origins" only as the motive of a planning scenario, with the instrument named as revised;
  C8's two powers each with its name (7.5% conditional on a total of 11; about 20% with Poisson counts of 5.5 and 11 expected), and 72
  with "every total from 77" (the power of an exact test is not monotone).
- **The abstract** says the paradox depends on the genotype; **§4.3** gives medians of the 150 worlds; **§3.2** the power's assumption on
  the two seeds (*rho* = 0.03); the heritability test with "at least one" child and its help from the partner; "detected" absence; the
  branches "followed up to the horizon" (AU2-263, auditor 1).
- **AI:** both auditors are AI assistants, not humans; "within the scope each audit states", not "every"; the models and versions by phase
  still to be listed; an acknowledgements section with the declaration (auditor 1).
- **The figures:** figure 1's arrows end inside the last box; figure 3's label says 240 plantings per genotype and soup; the captions say
  what each figure is and is not (AU2-263). **The references:** Knierim's and Obryk's initials, Pigozzi and Levin's title, the 2024
  seeding "within 128 epochs" with its source (AUD-256).
- **The novelty,** "we know of no earlier", until the 2025–26 search is made (both).
- **Not a submission:** the † references, the search, the venue's 2027 rules and a human reading are still ahead (both).
