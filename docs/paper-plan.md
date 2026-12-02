# A paper for ALIFE 2027: the plan

*Draft for the auditors, 2 December 2026. Nothing is written yet beyond this plan. The owner decided on 2 December 2026 to write a
paper for ALIFE 2027 (task T-104), with the plan and then the text passed to both auditors before it is submitted.*

## The venue

ALIFE 2027, the International Conference on Artificial Life, in Prague from 19 to 23 July 2027
([call for papers](https://alife.vscht.cz/call-papers)).
- **Two kinds of submission,** "equally valued": full papers (original, unpublished research) and research summaries
  (published research, preliminary results, work in progress). We aim at a **full paper**.
- **The deadline** given on the call page is 28 February 2027 (AoE), and the submission system opens in mid-January; the conference's
  overview page still says "TBA". Page limits, the template, the proceedings' publisher and any policy on AI-generated text are not
  posted yet: the plan is checked against them when they are.

## Authorship and the use of AI

- **The author is the owner,** who reads and answers for every claim and reference (the name and affiliation are the owner's choice,
  task T-105). An AI cannot be an author: arXiv says so explicitly
  ([policy](https://info.arxiv.org/help/moderation/index.html)), and so do most publishers.
- **What Claude did, said in the Methods:** Claude (Anthropic) designed the experiments with the owner, wrote the code, ran the
  simulations, wrote the analyses and the lab notebook, and drafts this paper, under the owner's direction. Two AI auditors, in
  separate sessions, reviewed every protocol before it ran and every result after (48 rounds so far, with their findings indexed in
  `docs/auditories.md`). No human peer review before this submission: the paper says so.
- **Every reference is read directly** before it is cited, never through a summary (FON-01), and every number is checked against the
  file it comes from (the claims table below). arXiv now bans for a year authors whose papers show unchecked AI output, such as invented
  references.

## The story, in one paragraph

In BFF worlds that reach epoch 8,000 with no life, keeping the aged soup makes life become established more often than replacing it
with a fresh soup (a preregistered series, 150 new worlds). Yet replicators planted in that aged soup take root less than in a fresh
one (exploratory). So where does maturation act? With a record of copy events, the extra appearances that fail in the aged soup descend
from lineages already there, and an excess of new origins is not shown, but with five or six new origins per soup no instrument could
show one. The paper reports the confirmed effect, the paradox, what the data can and cannot say about its mechanism, and what a
decisive test needs.

## The claims

Each claim with its status, its numbers, its source and the wording it must keep. Nothing else is claimed.

| # | Claim | Status | Numbers | Source |
|---|---|---|---|---|
| C1 | With the aged soup kept, life becomes established more often than with a fresh soup | Confirmatory (preregistered; tag `preregistre-maduracio`, timestamped on Bitcoin) | 64 of 300 branches against 40 of 300; *p* = 0.0067, calibrated Holm threshold 0.008684 | `fase2/resultats/maduracio/serie/decisio-sortida.txt`; entry 14; `docs/protocol-maduracio.md` |
| C2 | With the aged soup's bytes shuffled, too | Confirmatory | 82 against 40; *p* = 3.05·10⁻⁵ | the same |
| C3 | Aged against shuffled | Descriptive, no test | 21.3% against 27.3%, no claim of equivalence | the same |
| C4 | Planted replicators take root less in the aged soup than in a fresh one, and less in the shuffled soup too | Exploratory (pilot, 60 new worlds, 3,060 plantings) | 0.35 [0.28, 0.43]; shuffled 0.58 [0.48, 0.69]; depends on the genotype (G4 inconclusive) | `fase2/resultats/arrelament/pilot/analisi-sortida.txt`; entry 20 |
| C5 | With nothing planted, life becomes established more often in the aged soup, as in the series | Exploratory | 15 worlds of 60 against 7 | the same |
| C6 | The aged soup's extra failed appearances are, by the instrument's rule, in the earlier-lineage class; an excess of new origins is not shown | Exploratory; the instrument is not validated for a confirmation | 6, 5 and 5 new origins (aged, shuffled, fresh); aged/fresh 1.28 [0.26, 5.45] | entries 30 and 31, and the note that corrects the instrument (entry 32, in progress) |
| C7 | The soup without life matures the same way in every world examined, and piles up instructions, mainly `<` | Exploratory | to be taken from entry 16's outputs | `fase2/resultats/maduracio/descripcio/`; entry 16 |
| C8 | With five or six new origins per soup, an aged/fresh ratio of 2 cannot be shown; about 25 and 50 would be needed (some five times the pilot's worlds) | Our estimate, for the discussion (Poisson approximation, 80% power, two-sided 5%) | — | to be computed with a script and kept with the paper |

**The fixed wording, throughout:** life "becomes established", never "is born"; "a planted replicator takes root"; "meets the consistency
criterion"; "exploratory" on every exploratory result; "the dominant group's oldest lineage", never "founder"; "an excess of new origins
is not shown", never "maturation does not act on appearance"; C1 and C2 are "the total effect of keeping the soup of these worlds", not
of a mechanism, and the shuffled soup "includes the replicators the shuffle creates at once".

**Not claimed:** that maturation acts on appearance, on taking root or on both; that the first byte is why one genotype takes root less;
that natural replicators fit their own soup; anything about worlds outside the cohort (quiet worlds that reach epoch 8,000 with no life
and no detected heritable cell).

## The structure (about eight pages; to fit the limits when they are posted)

1. **Introduction.** Self-replicators from random programs in BFF (Agüera y Arcas et al., 2024); the idea that a prebiotic phase biases
   the soup (Adami and LaBar, 2017; Greenbaum and Pargellis, 2016 and 2017; Agüera y Arcas, 2025; Knierim et al., 2026). The question:
   does the lifeless soup's history change how often life becomes established, and through what?
2. **The model.** The soup and the 2D world (512 × 256 cells, radius 2), mutation, the census (2,048 cells, every 250 epochs), the
   heritable replicator (second-generation test) and the establishment criterion (1% in two consecutive censuses).
3. **Methods.** Branches from the same snapshot with the same randomness; the preregistration (the tag, the sealed manifest, the
   decision program, the Bitcoin timestamp); the exact sign-permutation test per world with calibrated Holm thresholds; the invasion
   assay (the only planting, an exception decided for that pilot); the record of copy events and its validation in test worlds of known
   genealogy; the audits.
4. **Results.** C1–C3 (figure 2), C4–C5 (figure 3), C6 with C8 (figure 4), C7 as context.
5. **Discussion.** The paradox and the readings it leaves open; what a decisive test needs (the instrument validated, a prospective
   record of every heritable acquisition, some five times the worlds, a preregistered design); the limits (one model, one cohort, quiet
   worlds, chemistry fixed).
6. **Reproducibility.** Code (AGPL-3.0), data and notebook (CC BY 4.0), the commands that rebuild every number, a Zenodo DOI.

## The figures

1. The design of the series: a world to epoch 8,000, then three arms from the same snapshot (kept, shuffled, fresh), two seeds each.
2. Establishment over the 8,000 epochs, by arm (from the series' records).
3. The take-root ratios by soup and genotype, with their intervals (from the pilot's analysis).
4. The record of copy events: one chain drawn, and the classes by soup.

Each made by a script in `eines/`, light and dark not needed (print), and documented in `docs/imatges/README.md` as the README's images
are.

## Questions for the auditors

1. Is the framing right: a confirmatory core (C1–C3) with an exploratory paradox (C4–C6)? Or a narrower paper, with only the series?
2. Which exploratory results can go in, and with which wording? Is C6 ready to be reported at all, given that the instrument is not
   validated for a confirmation?
3. Is the estimate of C8 fair, and is it the right way to say what a decisive test needs?
4. Should the way the project works (an AI that runs the research, two AI auditors, preregistrations timestamped on Bitcoin, an open
   notebook with dated corrections) be part of this paper, or a separate research summary?
5. What is missing from the related work? Which source must be read before a claim of novelty (FON-01)?
6. What would make a reviewer reject it?

## The timeline

- **December 2026:** this plan to both auditors (audit 49, with the note that corrects the instrument); the claims table settled.
- **December–January:** the draft and its figures; the template when it is posted (mid-January).
- **January 2027:** the draft to both auditors (audit 50): every number against its source, every reference against the text it
  cites; the owner reads it all.
- **By 28 February 2027:** the owner submits it. Then a preprint on arXiv (a first submission needs an endorsement) and a Zenodo DOI
  for the repository.
