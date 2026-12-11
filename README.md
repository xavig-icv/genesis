# Genesis

**Digital abiogenesis:** a toy universe where we try to let life arise on its own, without anyone writing the
first organism.

**The website:** <https://xavig-icv.github.io/genesis/>. Explore the worlds from the series in 3D, down to the
code of each cell, and run a new world in your browser.

**Català:** [README.ca.md](README.ca.md) · **Catalan–English glossary:** [docs/glossari.md](docs/glossari.md)

*English is the project's main language since 22 November 2026, and Catalan the second one. The lab notebook and most
of the documentation were written in Catalan, and the originals stay as they are, with their dates. The notebook is
translated in full: the [English notebook](quadern/en.html), checked entry by entry against the Catalan original, which
is the record; there is also a shorter [English summary](quadern/resum.en.md) of each entry.*

![Animation: the world of seed 1006, drawn as a planet, where a colony of replicators appears and spreads over almost the whole continent](docs/imatges/planeta-1006.png)

*A world of 512 × 256 random programs, from epoch 1,500 to 6,000, in the 3D explorer of the
[website](https://xavig-icv.github.io/genesis/). The world is flat and has edges: here it is drawn as a continent on a
planet. The number in the corner is the epoch. At 2,200, the family tracker recognises replicators there and colours
them pink, and at 2,250 life becomes established. Later another family appears, in yellow. Nobody wrote them. This
is the world of seed 1006 from the law-2 series. It was chosen because the colony is easy to see, so it is an
example, not a sample ([where the images come from](docs/imatges/README.md)).*

**What "life" means here.** It is an operational criterion, not a claim about biological life.
- **A heritable replicator** is a program that copies itself into a partner, and whose copy copies itself in
  turn.
- **Life is established** when at least 1% of a sample of 2,048 cells are heritable replicators, in two
  consecutive censuses taken 250 epochs apart.

**Who does the work.** The code is written by Claude (Anthropic) under the direction of a human project owner, and
reviewed by **two AI auditors**. **This is not human peer review.**

## What it is

Tierra (1991) and Avida (1994) studied digital evolution, but they started from a hand-written organism.
- **An old idea:** that life can arise spontaneously in a "chemistry" of programs, as in Coreworld, AlChemy
  and Amoeba.
- **Our starting point:** in 2024, *Computational Life* (Agüera y Arcas et al.) showed it in a soup of very
  simple programs written in the BFF language. Self-replicators took over in about 40% of the soups within
  16,000 epochs.

This project starts there, and asks what is still open ([state of the art](docs/estat-questio.md), in Catalan):
1. **Which properties** of the chemistry and of the environment life needs to appear.
2. **What makes it become established and last.**
3. **Whether sustained Darwinian evolution follows.**
4. **Whether the results are general,** or specific to this language.

The main rule: **we design the laws, never the organisms.**
- **What is not there:** seeded replicators, rewards for copying, or any instruction that copies a whole
  program at once.
- **Where the organisms live:** in a closed universe. They are bytes run by our interpreter, with no access to
  the system, the network or files.

## What we have found

### The soup comes alive

![A random soup and the same soup full of replicators](docs/imatges/sopa-abans-i-despres.png)

*Each row is a 64-byte program, and each colour a family of instructions:*
- *blue: copy;*
- *orange: loops;*
- *green: head moves;*
- *white: arithmetic.*

*On the left, the initial soup of seed 1. On the right, the same soup 750 epochs later, full of copies of a
replicator nobody had written.*

**The soups:** 131,072 random programs.
- **In the paper:** after hundreds or thousands of epochs, a program appears in some soups that copies itself into
  the others and takes over. It happens in about 40% of the soups within 16,000 epochs.
- **In the project:** it also happens in some soups and not in others.

We reproduced the 2024 result, and followed its history:
- **The first replicators poison themselves.** Each copy leaves zeros behind, and zeros stop copying. The 2024
  paper already describes this poisoning and the successor that follows (its figure 2); we found it in our soups
  and measured it. It is the explanation that fits the data, but we have not proven it with an intervention.
- **A resistant successor.** In one soup, a new replicator turns the zeros into 255 and keeps copying itself in
  83–96% of attempts.
- **Palindromes.** The first three replicators we found are palindromes that copy themselves backwards, with the
  same copy loop. This suggests convergent evolution, but it is a hypothesis.

See notebook [entries 1 and 2](quadern/en.html#entry-1) ([Catalan original](quadern/index.html#entrada-1)).

### In a world with space

![Four quiet worlds and four worlds with a current, chosen at random, at the moment of establishment](docs/imatges/mons-a-l-atzar.png)

*Four worlds of each condition, chosen at random among those where life became established, with a declared seed.
Each image is from the moment of establishment.*
- *On the left, the quiet worlds. The replicator family occupies a single area, or two.*
- *On the right, worlds with a weak current, which moves 1% of the cells each epoch. The family spreads out.*
- *What the colour marks: each family's territory, that is, the cells that carry its core of code, not only the
  working replicators.*
- *The census figures:*
  - *in the quiet worlds, heritable replicators make up 1.0% to 3.7%;*
  - *in the worlds with a current, 2.4% to 85.5%.*

In the 2D world, each program interacts only with its neighbours. The first observations suggested that space slows
life down, and that a weak current makes it become established more often.

![Animation: close up and in relief, the colony of world 1006 spreads over the terrain](docs/imatges/terreny-1006.png)

*The world of seed 1006, close up, from epoch 1,900 to 4,500. Each program only meets its neighbours, and the colony
advances over the surface. The height of each cell is the number of instructions in its program, and the colour is
its family's. The number in the corner is the epoch.*

### Close up: from the world to the code

![Animation: a colony of replicators appears and grows in a 2D world](docs/imatges/colonia-animada.png)

*The same world, from above, from epoch 1,500 to 2,900. Around 2,100 a patch of programs full of instructions
appears. At 2,200, the family tracker recognises replicators there and colours them pink.*

Zooming in, the colony of the animation looks like this at epoch 2,900. Each image marks with a white rectangle where
the next one zooms in.

![The whole world, with the colony](docs/imatges/zoom-1-mon.png)

![A quarter of the world, with the grid of cells](docs/imatges/zoom-2-graella.png)

*First the whole world, then a quarter, where the grid is already visible: each small square is a program. Around the
colony there is a grey zone of programs full of instructions, with no family.*

![The code view: each cell with its 64 bytes](docs/imatges/zoom-3-codi.png)

*The code view, as in the interface.*
- *Each cell shows its 64 bytes in an 8 × 8 grid, with the soup's colours.*
- *Replicators have a pink frame.*
- *The grey zone from before shows up orange. These are programs with about 25 instructions, two in three of them
  loops (`[` and `]`).*
- *On the right, outside the colony, programs have only about 10.*

![34 × 17 cells at the front of the colony](docs/imatges/zoom-4-codi.png)

![12 × 6 cells, byte by byte](docs/imatges/zoom-5-codi.png)

*At the front of the colony, many replicators repeat the same pattern.*
- *They are almost identical copies of one program, or of its mirror image, because they copy themselves backwards.*
- *In this patch, more than half of them differ by 5 bytes or fewer.*
- *Next to them are programs that the family tracker does not recognise as replicators.*

### The first preregistered series: inconclusive

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/imatges/llei2-km-fosc.svg">
  <img alt="Share of worlds where life has become established, epoch by epoch, quiet vs. current" src="docs/imatges/llei2-km.svg">
</picture>

*The series:* 80 worlds per condition.
- *The test:* log-rank, Z = −1.83 (*p* = 0.067), with a preregistered bound of 2.004.
- *The difference at epoch 16,000:* +12.5 points, with a 95% confidence interval from −2.3 to +27.3.

We tested whether a weak current makes life become established more often, with a confirmatory series of 160 worlds and
a protocol written and sealed before starting.
- **The result:** life became established in 30% of the quiet worlds (24 of 80) and in 42.5% of the worlds with a
  current (34 of 80).
- **The bound:** the difference **does not reach it**.
- **What it means:** the series cannot show that the current has an effect, nor rule it out.
- **The review:** both auditors recomputed the decision on their own.

See notebook [entry 8](quadern/en.html#entry-8) ([Catalan original](quadern/index.html#entrada-8)).

### The second preregistered series: established life lasts

We continued 29 worlds from the moment life became established, in their original condition and in the other one, with
two seeds per condition and 5,000 more epochs: 116 branches ([protocol](docs/protocol-b2.md), in Catalan).
- **In its own world, life lasts.** 93.1% of branches show no sustained loss within 5,000 epochs (95% CI:
  73.8–98.5%).
  - The 4 losses in this condition come early, by *t* + 1,500.
  - All four climb back above 1%.
- **With a current, life occupies on average a larger share of the world** during the first 2,000 epochs: confirmed, in
  22 of 29 worlds and in both origins (*p* = 0.004, with Holm's correction).
  - **In the end, both conditions reach very similar levels:** 70.6% and 70.7% over the last 8 censuses (descriptive,
    looked at afterwards, not an equivalence test). The current seems to make life fill the world sooner, rather than
    fill more of it.
  - **Not a discovery:** it is what front-invasion theory leads one to expect. The series measures its size, not the
    speed of any front.
- **Whether life lasts less when its world changes condition:** inconclusive (3 worlds for, 3 against and 23 ties).
  Losses are rare and concentrated in a few worlds, and the test had little power, as the protocol warned.

See notebook [entry 10](quadern/en.html#entry-10) ([Catalan original](quadern/index.html#entrada-10)).

### The third preregistered series: the zeros

In the worlds where life is lost again, there are many more zero bytes when it becomes established (notebook
[entry 11](quadern/en.html#entry-11); [Catalan original](quadern/index.html#entrada-11)). In 8 worlds where life
drops right after becoming established, we restarted each world from the same instant, in four ways and with the same
randomness: 132 branches ([protocol](docs/protocol-zeros.md), in Catalan).
- **Against a placebo, removing the zeros makes life drop less, or grow more:** confirmed, in all 8 worlds (*p* = 0.004,
  with Holm's correction). With the zeros changed, life grows in 5 of the 8.
  - **What is done:** the zeros of the cells that do not replicate become data bytes. The placebo changes, in the same
    cells, as many data bytes as there are zeros, and leaves the zeros in place. It is matched cell by cell, partly at the
    saturated cells: in cells with more zeros than data bytes it falls short, and leaves unmatched between 0.5% and 5.0%
    of the zeros that `zeros-data` changes in each world.
  - **What it means:** within these worlds, the zeros contribute to the drop of life. This is compatible with the
    self-poisoning hypothesis: the replicator leaves behind broken copies full of zeros, and this debris stops the next
    copies. The test does not tell the mechanism: the zeros may also put to sleep the copies that carry them.
- **Against the untouched world:** inconclusive (7 worlds for and 1 against, *p* = 0.035, with a threshold of 0.025).
- **It says nothing about new worlds,** because these were chosen after seeing their data.
- **Not a discovery:** zero poisoning is already in the 2024 paper. What the series adds is the causal test, with an
  intervention from the same snapshot and a control.

See notebook [entry 13](quadern/en.html#entry-13) ([Catalan original](quadern/index.html#entrada-13)).

### The fourth preregistered series: how the soup matures

In a quiet world that reaches epoch 8,000 without life, does life become established more often if the aged soup is kept
than if it is replaced by a fresh one? In 150 new worlds, each world continued for 8,000 more epochs in three ways, from
the same snapshot and with the same randomness: 900 branches ([protocol](docs/protocol-maduracio.md), in Catalan).
- **With the aged soup, life becomes established more often than with a fresh soup:** confirmed, 64 branches of 300
  against 40 (*p* = 0.007, with calibrated Holm thresholds). It is the total effect of keeping the soup of these worlds,
  not of a specific mechanism.
- **With the aged soup's byte histogram, shuffled, too:** confirmed, 82 against 40 (*p* = 0.00003). It includes the
  replicators that the shuffle creates at once: it does not isolate the composition.
- **The cohort:** quiet worlds that reach epoch 8,000 without life and without any detected heritable cell. It is not a
  law of all worlds, nor of age in general.
- **Between the aged soup and the shuffled one** there is no test: 21.3% against 27.3%, with no claim of equivalence.
- **What was already known:** Knierim et al. (2026) find that, with the distribution of the bytes a soup writes, random
  search finds the first replicator about 17 times sooner than with uniform bytes. That leads one to expect the result
  for the shuffled soup, but says nothing about the aged soup as it is.

See notebook [entry 14](quadern/en.html#entry-14) ([Catalan original](quadern/index.html#entrada-14)).

### The ingredients of the chemistry

Which ingredients of the chemistry does a random program need to copy itself? We tested 10⁷ random programs with the
usual chemistry and with twelve variants, each with one rule changed, and counted how many are heritable replicators
([plan](docs/pla-b1.md), in Catalan). This is the first level: whether replicators exist and are abundant, not whether
they become established in a soup. Everything is descriptive.
- **The three controls give zero, as expected:** without copy instructions, without loops or without any copying from
  one program to the other, no replicator in 10⁷ programs. They were chosen to block the known ways of replicating, and a
  zero does not prove that there can be none. With the usual chemistry, 1,625.
- **A single copy instruction is enough,** with fewer replicators: with `,`, 71% as many as with the usual chemistry,
  and with `.`, 39%.
- **Some rules get in the way:** without arithmetic, there are twice as many replicators, and if a program cannot
  rewrite itself, four times as many.
- **With the two heads aligned,** each at the start of a program, there are 31 times as many. Knierim et al. (2026)
  already point to this, with another chemistry.
- **The limits:** with random bytes like those of a fresh soup, the test finds 44 times fewer, and none copies itself:
  with inert partners, none of the 37 copies, and the copying was done by the test's random partner (the autonomy test,
  12 November 2026). The test also counts those the partner helps.

See notebook [entry 15](quadern/en.html#entry-15) ([Catalan original](quadern/index.html#entrada-15)).

### The soup before life (exploratory)

What happens in the soup before life appears? Since 11 November 2026 the project focuses on this question, after an
evaluation of our own and of both auditors. The first step used the data we already had, with no new simulation, and
everything in it is exploratory: a lead, not a result.
- **The lifeless soup matures the same way in every world,** piling up instructions, mainly `<`, crowded into a few
  programs. A current speeds it up.
- **Yet an aged soup has fewer self-copying programs than a fresh one,** by the census test, and the few replicators
  that appear are lost at once. Whether life becomes established there more often because more replicators appear,
  because more of them take root, or both, we do not know yet (consultation X-105).
- **Establishment has a chance component:** the two branches of the same world behave in a way compatible with
  independence, with little power.
- **The isolated heritable cells that show up now and then in scans are false positives of autonomy:** the random
  partner does the copying. They must be retested before being counted.
- **What does not hold:** that the establishment rate follows maturation, and that the life which becomes established is
  made of what the soup piles up. Both auditors showed it.
- **What was already known:** the idea of a phase in which instructions become biased was described in the Amoeba system
  (Greenbaum and Pargellis, 2016 and 2017), and in BFF Agüera y Arcas's book (2025) already describes, without figures,
  rising computation and instruction density before the transition. A specific mechanism in BFF, tested by
  intervention, could be new.

See notebook [entry 16](quadern/en.html#entry-16) ([Catalan original](quadern/index.html#entrada-16)).

### Who copies itself (exploratory)

Of the random replicators of the ingredients of the chemistry, which copy themselves without the code of the test's
partner? We retested them with partners that have no instructions, and counted replicators by the share of instructions
in the programs ([plan](docs/pla-b1.md), in Catalan). Everything is exploratory.
- **With half of the bytes being instructions,** half of the replicators copy themselves in some condition, and 18% in
  all of them. With the bytes of a fresh soup, none.
- **The more instructions, the more replicators,** but below 9 instructions we found none that copies itself: those need
  the test's partner. With 10% instructions, only 3% of those the test finds copy themselves.
- **Composition matters:** with that of an aged soup, about 6 in 10 million programs copy themselves; with random bytes,
  none in 10 million. This is Adami and LaBar's (2017) "biased typewriter", which Knierim et al. (2026) had already seen
  in BFF; here, without the partner's help.
- **For the soup before life:** the counts made with the census test must be redone with partners that have no
  instructions. That is the next step.

See notebook [entry 17](quadern/en.html#entry-17) ([Catalan original](quadern/index.html#entrada-17)).

### Who writes the bytes, and who really copies itself (exploratory)

The second step of the soup before life, with the snapshots of the series and no new simulation. Both auditors recomputed
the figures and corrected how we read them (audit 31).
- **`<` spreads by being copied, in single writes,** mostly from programs that already start with `<`: they make 55% of
  the new ones, about 7 times their share. But a shuffled soup is enriched about 6 times too: it is a rule of BFF, which
  the aged soup exploits because more of its programs start with `<`.
- **Almost all the "replicators" found by the scan needed the test's partner:** with partners that have no instructions,
  of the cells the scan finds, 0.07 per soup copy themselves to the partner in an aged soup, 5.9 in a fresh one, and 111
  in the same bytes shuffled.
- **The order holds in all 150 worlds:** the arrangement of the aged soup undoes what its composition would do. The
  factors, however, belong to the scan's positives, and the scan misses real replicators.
- **Some soups already have one at the start:** 11 shuffled soups have a heritable one, and 2 of 16 aged soups a fragile
  one that the scan did not see. Whether maturation acts on their appearance or on their taking root, we do not know yet.

See notebook [entry 18](quadern/en.html#entry-18) ([Catalan original](quadern/index.html#entrada-18)).

### How long new replicators live (exploratory)

The third step, with the snapshots of world 1034 and no new simulation: every cell of 33 snapshots, at three moments of
its life, tested with partners that have no instructions.
- **Outside the outbreak we already knew, no heritable replicator:** no cell of the young soup copies itself, and in the
  old soup a few loose ones do, none of them heritable, and none reaches the next snapshot.
- **The outbreak lived 300 to 500 epochs** and died out without becoming established. The census scan saw all its cells,
  but outside it only 1 in 4 of the cells that copy themselves.
- **In this world, heritable appearances are the outbreaks:** one in 16,000 epochs. Whether the pilot may plant a
  replicator to measure taking root, as the 2024 paper already does in fresh soups (one time in five it takes over), is
  for the project owner to decide.

See notebook [entry 19](quadern/en.html#entry-19) ([Catalan original](quadern/index.html#entrada-19)).

### The aged soup does not help planted replicators take root (exploratory)

The pilot of appearance and taking root, in 60 new worlds, with three soups from each world: the aged one, the same bytes
shuffled, and a fresh one. In part A we planted replicators born in our own worlds, 3,060 times (the only exception to the
rule of planting nothing, decided by the project owner for this pilot); in part B, none.
- **Planted replicators take root less, not more:** in the aged soup, 0.35 times the share that takes root in the fresh
  one [0.28, 0.43]; in the shuffled one, 0.58 [0.48, 0.69]. It depends on the genotype: G1 loses a lot; for G4,
  inconclusive.
- **And yet, with nothing planted, life becomes established more often,** as in the series (15 worlds of 60 in the aged
  soup, against 7 in the fresh one). The census with inert partners sees more families, but almost all of them just
  before an establishment, and many are pieces of the family that becomes established: it does not measure appearance on
  its own.
- **By the reading rule fixed before computing:** if natural appearances took root like these genotypes, the effect of
  maturation would have to come from appearance. The consistency check does not confirm it: it is a formal reading, not
  a demonstration.
- **Both auditors** have reviewed it: accepted as exploratory, with corrections to the text.

See notebook [entry 20](quadern/en.html#entry-20) ([Catalan original](quadern/index.html#entrada-20)).

### Natural families, followed like the planted replicators (exploratory)

The 52 part-B branches where the census sees some heritable cell, run again with nothing planted (all 52 reproduce the
pilot line by line), with the natural families followed by the same lineage module as the planted ones.
- **Counted by lineage, they meet the consistency criterion in the aged and shuffled soups** (0.64 against 0.63, and
  0.71 against 0.62), and not in the fresh one (6 of 12, against 0.94). It does not show that they take root equally:
  counting each group once, they do not meet it in the aged soup. The pilot's reading, which compares each soup with the
  fresh one, still cannot be made.
- **More appearances that do not become established are counted in the aged soup** (4.4 times the fresh soup [1.4,
  15.5]), but the excess depends on those that may be pieces of the lineage that becomes established. It does not say
  where maturation acts.
- **The neighbour test did not measure what we wanted:** split by order, it gives a first-byte lead, still to be confirmed.
- **Both auditors** have reviewed it: accepted as exploratory, with corrections to the reading.

See notebook [entry 21](quadern/en.html#entry-21) ([Catalan original](quadern/index.html#entrada-21)).

### How the planted replicators die out in the aged soup (exploratory)

From the pilot's records and starting snapshots, with no planting and no simulation.
- **Most lose their heritable cells at the first step, in every soup.** Of the G1 lineages that get through it, by epoch 9,500,
  25 of 34 died out in the aged soup, against 16 of 47 in the fresh one, most of the deaths soon after the first step, and fewer took
  root (by the pilot's criterion, 7 G1 plantings of 240 against 29). For G4, no conclusive aged-against-fresh difference was detected.
- **Their members are heritable less often in the aged soup** (0.64 [0.47, 0.88] times the fresh soup for G1; 1.02 for G4), mostly
  because fewer of them copy at all. This fits the first-byte lead, but the records do not show any member's first byte, the spread
  between worlds is tiny, and within the aged soup the neighbours do not fit. A lead, not a mechanism shown.
- **Both auditors** have reviewed it (audit 39): the counts reproduce; the reading of the outcomes and of the timing was corrected.

See notebook [entry 22](quadern/en.html#entry-22) ([Catalan original](quadern/index.html#entrada-22)).

### A test tube that does not work (exploratory)

The oldest lineage of each natural establishment's dominant group and the four planted genotypes in the census's replication test,
with partners drawn from the pilot's starting soups, and nothing planted in any world.
- **The calibration fails:** the test had to order the planted genotypes as the pilot did, and it saturates (all of them heritable in 93%
  to 100% of the conditions). The census's test says whether a program can copy itself, not how often. By the rule fixed before computing,
  nothing else is read, and the hypothesis that the natural replicators fit their own soup stays untested: neither for nor against.

See notebook [entry 23](quadern/en.html#entry-23) ([Catalan original](quadern/index.html#entrada-23)).

### Two tests without planting (exploratory)

The two auditors' proposals after audit 39, with the notes written before computing.
- **No first-byte filter is seen:** with a test whose calibration passes, the oldest lineage of each natural establishment's dominant
  group is vulnerable to the first byte as often in the aged soup as in the shuffled one (5 of 15 in both; 3 of 7 in the fresh one), and
  the interval allows a difference of a third either way. The lead fits what happens to the planted G1: outside the world, its copies into
  partners that start with `]` or 0 are never heritable, and the extinction note's records agree at the level of the soup. Whether this is
  why G1 takes root less in the aged soup has not been shown (that would need an intervention). It does not decide which natural
  replicators become established.
- **The neighbours' test cannot say anything about the lead** (within worlds, against G4 at the same cells), and three kinds of candidate
  link (time, sequence and place) agree on which failed appearances are probable fragments of the lineage that becomes established: the
  excess of failed appearances in the aged soup cannot be separated from fragmentation.

See notebook [entry 24](quadern/en.html#entry-24) ([Catalan original](quadern/index.html#entrada-24)).

### The soup before life: what we learned, and what we did not (synthesis)

Entry 14 confirmed, with two preregistered tests against a fresh soup, that life becomes established more often in an aged soup and in
its shuffled bytes; kept against shuffled was not tested. Eight exploratory entries then looked for why. No new computation: a summary of
what has been shown and what has not.
- **Shown:** the soup without life matures the same way in every world examined and fills with `<`, which spreads by being copied; it has
  the bytes of a rich soup and the arrangement of a poor one; planted replicators take root less in it (0.35 times the fresh soup), and
  also in the shuffled soup (0.58); and outside the world G1 loses its copies into partners that start with `]` or 0.
- **Not shown:** where maturation acts, on appearance, on taking root or on both (the excess of appearances cannot be separated from
  fragmentation); that the first byte is why G1 takes root less; why planted replicators also take root less in the shuffled soup, where
  the first-byte lead cannot reach; that natural replicators fit their own soup.
- **Learned about the measures:** the census's test can count the partner's help, says whether a program can copy and not how often, and
  sees mostly the lineages that grow; natural families break into fragments in its snapshot.
- **The line of planted replicators closes here,** with the agreement of both auditors. Both read the synthesis at audit 42, and its
  corrections are in the entry.

See notebook [entry 25](quadern/en.html#entry-25) ([Catalan original](quadern/index.html#entrada-25)).

### The fragments against a within-world null (exploratory)

Entry 24's evidence that the aged soup's failed appearances may be fragments of the establishing lineage had been calibrated outside the
world. Compared now with what happens within each world, with the records already in git:
- **Place beats its within-world null; the sequence, only by the rule fixed before computing:** the failed appearances lie near the
  dominant group far more often than placed at random (11 of 16 against 3.1; 6 of 6 with one appearance per branch). They share 8 bytes
  with it more often than with the other groups of their branch (8 of 10 against 5.65, p = 0.036), but not with the branch as the unit (six
  of the ten are from one world): within the world, the sequence is undecided.
- **8 bytes cannot be calibrated within the world with these records:** most never-united groups of the same branch are lineages born at
  the same census, which may be fragments of one lineage.
- **So the excess is still not separated from fragmentation, and not shown to be fragments either:** with the time rule the ratio stays
  (4.55), but its interval reaches 1, with only 4 fresh-soup appearances left; and the count depends on how a burst of same-census
  appearances is counted. Both auditors read it at audit 43, and the corrections are in the entry.

See notebook [entry 26](quadern/en.html#entry-26) ([Catalan original](quadern/index.html#entrada-26)).

### What the appearances are made of (exploratory)

A record of heritable copies, in its small version: 18 pilot branches run again with a copy of the world's epoch that tags where every byte
comes from and which cells it has passed through, checked against the simulator and every pilot record it uses (nothing planted):
- **The bytes of the aged soup's 16 failed appearances that the time rule removes passed through the dominant group's cells:** 0.70 to 0.98
  of them, within 1,250 epochs. **But so did their neighbourhood's** (15 of 16 within two cells of a carrier, where the cells around are
  0.59 to 0.81), and the dominant group spread within every window: the bit records exposure, not descent, and **does not show that they
  are fragments** (audit 44). Post hoc, the bytes' origins by position point to the dominant group's material at its position (auditor 1;
  a lead; not to copies, audit 46).
- **Without them, the aged soup's excess of failed appearances is not shown under this rule** (every variant contains 1; 2.27 [0.48,
  8.64] mixes two rules, and treated alike in both soups it is 4.55 [0.90, 22.91]), which is not to say there is none.
- **The two bursts of seven same-census appearances are not one origin each,** and not copies of one another.

See notebook [entry 27](quadern/en.html#entry-27) ([Catalan original](quadern/index.html#entrada-27)).

### Copies or new arrangements (exploratory)

A measure of descent fixed before computing, apart from the exposure bit: how many of a cell's 63 pairs of adjacent bytes have their two
origins together in a map made from the dominant group's carriers (anywhere in the cell: a count of pairs, not a stretch of bytes). Tested
with known answers on synthetic test worlds first, where it tells a replicator's copies from those of a variant and of an independent copy of
the same program (the exposure bit does not); then the same 18 branches again (nothing planted):
- **Of the aged soup's 16 failed appearances that the time rule removes, 4 come out "a copy of D" by the note's rule (a high score, above
  their neighbourhood; one of them a mosaic of pieces of 4 bytes or less), none "not a copy", and 12 are undecided:** by the rule fixed in the
  note, **we cannot tell.** All 16 carry many pairs of the dominant group's material,
  but only 2 hold 16 bytes in a row in its order, and a new arrangement of that material in pieces of 2 bytes or more would score as high:
  the measure is specific to the material, not to its order (audit 45). Post hoc, 11 hold 16 bytes or more in the dominant group's order
  (auditor 1); by a rule fixed before, 10 (entry 29); whether copies of the program or long pieces, not known (audit 46).
- **The excess left is not shown under this rule** (4.55 [0.90, 22.91]). Removing only the four the rule calls copies (3.88 [1.13, 13.41])
  counts the 12 undecided as new; the excess lies between the two depending on what they are, and neither is a ratio of births.

See notebook [entry 28](quadern/en.html#entry-28) ([Catalan original](quadern/index.html#entrada-28)).

### Sixteen bytes in order (exploratory)

A measure of continuity fixed before computing: the longest run of a cell's consecutive bytes that sits, in the same order, in one carrier
of the dominant group, over the cell's own mutations; three classes (ordered, 16 bytes or more; pieces; none). Every census is tested with
adversarial controls made of its own material (pieces of 1, 2 and 4 bytes reordered, a repeated pair, copies with mutations), and on the same
18 branches every census of the main window passes them: **the measure separates the dominant group's order from its material**, as far as
those controls test it.
- **Of the aged soup's 16 failed appearances that the time rule removes, 10 carry 16 bytes or more in the dominant group's order** (runs of
  21 to 63 bytes in one of its carriers), **6 do not and none carries nothing of it:** by the rule fixed in the note, **mixed** (two thirds
  would have needed 11). 16 bytes or more in the dominant group's order: 11 post hoc (audit 45), 10 by a rule fixed before; whether they
  are copies of the program or long pieces, not known. "Ordered" is not "a copy of the program": a piece of 16 bytes or more is ordered too;
  and "pieces" is not "little material" (audit 46).
- **The excess depends on what the pieces are,** which this measure does not decide, and on how the unclassifiable appearances are
  counted: treating what is not known alike in both soups, both ends contain 1 (all out, 4.55 [0.90, 22.91]; all in, 3.08 [0.88,
  11.04]); the pieces as births with the fresh soup's four unclassifiable removed, 6.15 [1.65, 29.51], is above 1 only because it treats
  the two soups differently (audit 46). None is a ratio of births.

See notebook [entry 29](quadern/en.html#entry-29) ([Catalan original](quadern/index.html#entrada-29)).

### Where the heredity comes from (exploratory)

A record of copy events, auditor 2's proposal at audit 46: for every cell of the 55 failed appearances of part B, its heredity traced back
step by step, through the copies, to a birth, to a lineage detected before it, or to the window's start, with an instrument first tested in
test worlds where the genealogy is known (nothing planted in the pilot; the simulator untouched; every branch run again gives the pilot's
measures and fingerprint):
- **By the instrument's rule, most of the aged soup's extra failed appearances are in the earlier-lineage class** (21 of the difference of
  25 with the fresh soup): the 15 decided of the 16 the time rule removes, as the time rule assumed, and the seven of world 7046's burst,
  which descend from that world's appearance 250 epochs earlier. The class follows the order of detection: where the dominant group had
  been detected, every decided appearance is a descendant; where no lineage had, they are births (audit 47).
- **Counted as new origins, the failed appearances are 7, 4 and 5** (aged, shuffled, fresh): aged/fresh 1.50 [0.36, 6.34], and 1.68 [0.54,
  6.46] with the 7 undecided as births. **The recount does not show an excess of new origins in the aged soup;** never "maturation does not
  act on the appearance" (7 against 5).
- Auditor 1's coverage calls 9 of these appearances "pieces", but by the events they descend from the dominant group too: a low coverage
  does not mean no descent.
- **Audit 47** found three gaps in the chain's rule as it was computed (the transfers it counts, what enters a cell that is already
  heritable, and bytes not resolved): the classes are that rule's, and the instrument is not yet validated for a confirmation. Before it is
  used again, a short note corrects the rule and tests it with known answers.

See notebook [entry 30](quadern/en.html#entry-30) ([Catalan original](quadern/index.html#entrada-30)).

### The chain's rule, corrected (exploratory)

The short note audit 47 asked for: the chain's rule corrected (every byte traced back with no limit of transfers, the transfer into the
cell counted, and what enters a cell while it stays heritable looked at: a renewal), tested first with known answers, both auditors'
tests included, and the 55 failed appearances run again with it:
- **3 of 55 classes change, one in each soup,** and entry 30's reading stands: the aged soup's 15 decided time-rule removals descend from
  earlier lineages; counted as new origins, 6, 5 and 5, aged/fresh 1.28 [0.26, 5.45], and 1.68 [0.54, 6.46] with the 8 undecided as births:
  **the recount does not show an excess of new origins.**
- **By the rule fixed in the note, one birth where the dominant group had been detected** (1 of 26, in the shuffled soup, by renewal).
  Audit 48 found that the rule counts material (32 bytes of 64) while these replicators' heredity sits in about 10 bytes, and that this
  birth keeps the bytes that carry its cell's heredity (its step is a deletion: the dominant group's replicator without its 13-byte centre,
  which its heredity does not need; auditor 1, audit 49): by heredity, none, as in entry 30, and the class follows the
  order of detection. The recount does not depend on it. The instrument is fixed before it is used again (the auditors' proposals: the
  decision by heredity, not by material; the windows looked for in the bytes given; the validators), and no confirmatory series with it
  yet (both auditors).

See notebook [entry 31](quadern/en.html#entry-31) ([Catalan original](quadern/index.html#entrada-31)).

### The instrument, decided by heredity (exploratory)

The short note both auditors asked for at audit 48, before the instrument is used again: each step decided by heredity (the census's
test with the bytes of each origin kept alone), earlier lineages looked for in the bytes a holder gave, several donors tested, and a
validator that makes every stop's decision again; tested with known answers, both auditors' cases included, with no pilot branch, and its cost
measured on two real windows:
- **Every known-answer check passes,** and the validator rejects 92 of 92 impossible records. Five of the ten runs of the checks before
  the note printed a failure (four errors, and the case that cannot be made with these replicators), and the note says each change.
- **The validator refused the first analysis** of the two windows by an error of its own (renewals where every byte followed had entered,
  so the cell itself holds none of them), found and corrected before anything was read.
- **The cost:** about what entry 31's rule cost on these windows (the chains 0.72 and 0.25 times entry 31's; 1.00 times its short test on
  7014); peak memory 774 and 640 MB.
- **On 7037,** the walk goes past the step where entry 31's rule found a birth by renewal, as auditor 1's functional test predicted, and
  ends at an earlier lineage in the bytes given. One chain of one appearance: the case audit 48 was about, not a rate. It gets there through
  a hop where it follows a holder's whole state, right there by auditor 1's test of necessity (a posteriori).
- **Audit 49:** both auditors reproduce the note and accept the instrument as exploratory on these two windows. It is not yet ready for
  the record of every acquisition, nor for a confirmatory series: first, a short note that closes it (an earlier lineage's window missed by
  one byte, a holder's whole state followed without a test of necessity, the validators), with no pilot branch.

See notebook [entry 32](quadern/en.html#entry-32) ([Catalan original](quadern/index.html#entrada-32)).

### The instrument, closed (exploratory)

The short note that closes what audit 49 found in the instrument, on test worlds and on entry 32's two records, with no pilot branch:
- **The window rule,** chosen on the test worlds by a rule fixed before: an earlier lineage's window counts with 15 of its 16 bytes among
  the bytes given. Under no rule from 16 down to 12 does any of the 1,228 chains of auditor 1's tests A and B reach the earlier lineage;
  with 16, 3 of test d's 150 chains end at the replicator's planting, and with 15, none.
- **A holder's need** for the bytes it gave is tested (where it does not need them, the heredity was made at the copy); the bytes moved
  within a cell and an end reached through a recombined hop are saved; the validator checks the pilot's records' SHA-256 and the state after
  a hop to the step's own cell.
- **The first run of the checks failed** on one validator case, an impossible record built by hand for the rule of 16, which is possible
  with 15. Corrected (built from the rule), declared, and run again: every check passes, 112 of 112 impossible records rejected. Audit 50
  accepts the correction as done.
- **Entry 32's two records, read again:** 6 of the 11 chains change their end, all by the window rule; no appearance's class changes, and
  7037's answer stands. Not ready for a confirmatory series.
- **Audit 50:** the corrections at the holders are made, but the count of the bytes moved counts moves, not bytes, and the validator would
  reject a valid record with a long walk; it also does not check an earlier lineage end's offset and cover (AUD-253 = AU2-259, AU2-260).
  Under every rule from 16 to 12, no chain of A and B reaches the earlier lineage: the choice of 15 rests on d's 3 chains. Fixed before the
  instrument is used again.

See notebook [entry 33](quadern/en.html#entry-33) ([Catalan original](quadern/index.html#entrada-33)).

### The counter, and the instrument's first real records (exploratory)

The short note that fixes what audit 50 found, then makes entry 32's two windows again with the instrument, validated by its validator:
- **Two counts:** a walk saves the bytes moved within the cell (distinct, at most the bytes followed) and the moves (one per byte and
  interaction), both bounded by the validator, which now also makes an earlier lineage's offsets and cover again. Every impossible record is
  built from the rule in use, and the checks pass under each rule from 16 to 12 (134 of 134 impossible records rejected under each).
- **The checks pass** in full. In the test worlds, 2,578 of 2,578 chains are valid by the validator. The control worlds' cover is at most 1,
  so A and B do not test the window rule.
- **Entry 32's two windows,** made again in 24 minutes: both records are valid. 5 of the 11 chains end where entry 33's re-reading said.
  The other 6 end one hop sooner, at a walk's earlier lineage (15 of 16 bytes followed), which the re-reading could not see. No
  appearance's class changes, and 7037's answer stands with the instrument run.
- **Ready?** The counter, an earlier lineage end's fields and the checks under every rule are corrected (AUD-253 = AU2-259, AU2-260,
  AUD-254), and the instrument has made its first real records of this form. Not ready for a confirmatory series.
- **Audit 51** (8 December 2026): both auditors reproduce the note and close those three findings. The 6 new ends are all at the rule's
  minimum (15 of 16), so the rule decides where 6 of the 11 chains end, though no class changes. Before the validator validates any new
  record it gets two checks (AU2-264, AU2-265); the two records here meet both.

See notebook [entry 34](quadern/en.html#entry-34) ([Catalan original](quadern/index.html#entrada-34)).

### The budget of the record of every acquisition (exploratory)

Before following every acquisition of heredity in a window, a note that fixes first what is counted and what it costs:
- **The validator** gets audit 51's two checks: a walk's end cannot hold more positions than its holder gave (AU2-264), and the start
  line's `tria` is checked (AU2-265); a test tries negative and fractional counts (X-156). Every check passes, 69 of 69.
- **The census of every acquisition** (a cell that becomes heritable at a phase, by the inert census's test) in three windows of the
  pilot's part B, drawn blind, one per soup, at every cell and both phases of every epoch; each census checked by other means, all valid.
  **In none of the three windows was any cell heritable at its start;** the acquisitions come at the end: 260, 8,662 and 353. A window's
  census takes 11 to 21 hours of one process, about the same whether the window is empty or full.
- **The chains' cost,** from a random sample of each window's acquisitions (30, 20 stopped by the limit, and 30): a mean of 96, 830 and
  16 seconds a chain, following the segments of the world each runs again.
- **The budget, by the rules fixed before:** the record of every acquisition fits in two days of one process in two windows (26.7 and
  12.6 hours at the mean, with an uneven chain cost), and not in the third, where heredity spreads through thousands of cells: there, 117
  chains would fit after the census (1.4 %). The three windows were drawn with one seed: each is the first of its soup's list (declared).

See notebook [entry 35](quadern/en.html#entry-35) ([Catalan original](quadern/index.html#entrada-35)).

### What we study now

- **The soup before life:** the synthesis (entry 25) closes the line of planted replicators; the within-world null (entry 26) left the
  fragments undecided; the small record of copies (entry 27) finds that the bytes of the appearances the time rule removes passed through
  the dominant group's cells, like their neighbourhood's, which does not show fragments; a measure of descent (entry 28) cannot tell
  whether they are copies: it is specific to the dominant group's material, not to its order; and a measure of continuity (entry 29), which
  does separate the order from the material, finds them mixed: 10 of 16 with 16 bytes or more in the dominant group's order, 6 without;
  whether copies of the program or long pieces, not known. A record of copy events (entry 30) follows the heredity itself: by its rule, most
  of the aged soup's extra failed appearances come after another lineage in the same world and descend from it, and counted as new origins
  (7, 4 and 5) the recount does not show an excess in the aged soup; audit 47 found gaps in the rule, and the corrected rule (entry 31),
  tested with known answers, changes 3 of 55 classes and leaves that reading as it was (6, 5 and 5). Where maturation acts, in general, is
  still not known. The instrument, decided by heredity (entry 32), is corrected and tested, at about entry 31's cost; audit 49 found it
  not yet ready for a record of every acquisition of heredity in a window, and the short note that closes it (entry 33) chooses its window
  rule, passes its checks after a declared correction of one of them, and leaves 7037's answer as it was; audit 50 accepts the correction,
  and found the count of the bytes moved at odds with the validator; the short note that fixes it (entry 34) makes entry 32's two windows
  again with the instrument, valid by its validator, and 7037's answer stands. The budget note (entry 35) counts every acquisition of
  heredity in three windows drawn blind: the record of every acquisition fits in two days in two of them, and not where heredity spreads
  through thousands of cells. Next, after the audit, the owner chooses.
  Planting again needs a new decision and the agreement of the three.
- **The ingredients of the chemistry:** the exploratory computation is done (entry 17). Level 2, the soup, if it is
  done, with a preregistered design.

## How we work

- **Preregistration.** Confirmatory series have a protocol written before starting
  ([law-2 protocol](docs/protocol-estadistic.md), [B2 protocol](docs/protocol-b2.md),
  [zeros protocol](docs/protocol-zeros.md) and [maturation protocol](docs/protocol-maduracio.md), in Catalan). The
  deciding program only decides from a copy identical to the git tag of the preregistration.
- **Two auditors, both AI.**
  - **What they do:** at each iteration, two models review the code, the methods and the results, in
    separate sessions.
  - **Who they are:** one is another instance of Claude, the same model that develops the project; the other
    is a different model.
  - **How it is sealed:** each seals its report before reading the other's.
  - **What we check:** we verify every finding with data. The [audit index](docs/auditories.md), in
    Catalan, lists every finding and how it was resolved.

  **This is not human peer review.**
- **Mistakes are corrected without deleting.** The notebook keeps what we said, and adds a dated correction.
- **Each world's history is exactly reproducible.** With the same commit, seed and parameters, the browser
  and Node produce the same history. Only the higher-order entropy differs slightly between Node versions,
  because of zlib. See [how to reproduce the results](docs/reproduce.md), with commands.
- **Who works on it.** Claude (Anthropic) develops it, with a human project owner who sets the direction and
  reviews every change to the simulator before accepting it.

## Status and limits

- **A personal project in progress,** started on 14 October 2026. The results are preliminary, and have not
  been published or reviewed by human experts.
- **The law-2 preregistration** is the git tag `preregistre-llei2`.
  - **What can be checked:** the commit and the file fingerprints.
  - **What cannot:** the date, because git does not certify it and the repository was private.
- **The B2 preregistration** is the git tag `preregistre-b2`, with an OpenTimestamps proof anchored in
  Bitcoin ([`docs/preregistre-b2/`](docs/preregistre-b2/), in Catalan).
  - **What Bitcoin proves:** that the tag existed when block 972,374 was mined (20:25:42 UTC on 20 October
    2026), about 6 minutes after the first branch started.
  - **What it does not prove:** that the stamp was sent 31 minutes earlier is recorded by the calendars, and
    that nobody looked at any result is stated in the run log.
- **The zeros-test preregistration** is the git tag `preregistre-zeros`, with an OpenTimestamps proof anchored
  in Bitcoin ([`docs/preregistre-zeros/`](docs/preregistre-zeros/), in Catalan).
  - **What Bitcoin proves:** that the tag existed when block 973,367 was mined (07:43:35 UTC on 27 October
    2026), 51 minutes before the first branch started. This time we waited for the anchor before launching.
  - **What it does not prove:** that nobody looked at any result. That is stated in the run log.
- **The maturation-series preregistration** is the git tag `preregistre-maduracio`, with an OpenTimestamps proof
  anchored in Bitcoin ([`docs/preregistre-maduracio/`](docs/preregistre-maduracio/), in Catalan).
  - **What Bitcoin proves:** that the tag existed when block 974,134 was mined (14:21:50 UTC on 1 November 2026),
    75 minutes before the first branch started. Again, we waited for the anchor before launching.
  - **What it does not prove:** that nobody looked at any result. That is stated in the run log.
- **The former name:** until 30 October 2026 the project was called claude-origins, the name that still appears in
  the experiment records and in the audits.
- **The language:** until 22 November 2026, Catalan was the main language. The records, the protocols and the notebook
  originals stay in Catalan, as they were written; the notebook has a full English translation beside them (2 December 2026).
- **How to cite it:** [`CITATION.cff`](CITATION.cff). **How to take part:** [`CONTRIBUTING.md`](CONTRIBUTING.md).

## How to run it

**The website:** <https://xavig-icv.github.io/genesis/>, in English and Catalan: three worlds from the series in 3D and 2D,
down to the code of each cell, and a new world that runs in your browser with the same simulator. It is published with
GitHub Pages from `main`, and the data of the worlds are checked against their SHA-256 before publishing.

To run everything locally:

You need Node.js, and nothing else. For a new setup, use a maintained version (Node 22 or 24): the tests pass
there. Versions 16 and 20 are those of the historical records, and are only needed to reproduce them byte for
byte.

```bash
node server.mjs
```

Open <http://localhost:8420> to see the soup, the 2D world (with zoom from territories down to code) and the
notebook.
- **What it needs from the browser:** module workers and `CompressionStream` with `deflate-raw`.
- **The browsers tested:** Chrome, Edge and the other Chromium-based browsers. Reproducibility was checked with these.

A quick run without graphics, of about 10–15 seconds:

```bash
node sim.mjs --world 64x64 --seed 1 --epochs 300 --census 100
```

**A world the size of the series,** up to epoch 16,000, takes about an hour (median), and up to a bit over three
hours:

```bash
node sim.mjs --world 512x256 --seed 1 --epochs 16000
```

`node sim.mjs` without `--world` simulates the well-mixed soup, and `node sim.mjs --help` lists every option. The
tests:

```bash
npm test
```

## Repository layout

| Where | What is there |
|---|---|
| [`quadern/`](quadern/) | The lab notebook: what we did, what we found and the open questions ([English](quadern/en.html), the [Catalan original](quadern/index.html) and an [English summary](quadern/resum.en.md)). Open it with `node server.mjs`. |
| [`docs/`](docs/) | The vision and the decisions ([`disseny.md`](docs/disseny.md)), the [state of the art](docs/estat-questio.md), the statistical protocol, the census calibration, the key snapshots, how to [reproduce the results](docs/reproduce.md), the [glossary](docs/glossari.md) and the images. Mostly in Catalan. |
| [`fase1/`](fase1/) | The primordial soup: the BFF interpreter, the soup, the random generators and the browser interface. It is the core all phases use. |
| [`fase2/`](fase2/) | The 2D world and its laws (space, currents, flow), the life census, the family tracker, and the analysis and statistics tools of all the series. The experiment results are in `fase2/resultats/`. |
| [`fase3/`](fase3/) | Data: the lists and records of the law-3 experiments. The code is in `fase2/`. |
| [`eines/`](eines/) | The tools to launch and follow batches of experiments, deploy to the virtual machine, archive the snapshots and generate the images, and the comparison of the interpreter with cubff. |
| [`test/`](test/) | The tests: the interpreter, the world and the census, the command line, the batches, the server, the statistics and the preregistration, the notebook generator, the aliquot tool, the cubff oracle and determinism. |
| `sim.mjs`, `server.mjs`, `index.html` | The simulation without graphics, the local server and the home page. |

The folder names are historical, and in Catalan (*fase* is "phase", *eines* "tools", *quadern* "notebook",
*resultats* "results"). The records and the tags cite them, so they are not changed.

**Reproducibility notes.**
- **The random generator:** since audit 1, it is v2 (xoshiro128\*\*), and since iteration 3 the default census is
  v3. Earlier experiments need `--rng v1 --census-version v2`.
- **Node versions:** with Node 16 and Node 20, the world's history is the same. The higher-order entropy, however,
  differs in the third decimal place, because each version ships a different zlib.
- **The interpreter's fidelity:** it gives exactly the same result as cubff, the paper's original implementation, on
  200,000 tapes ([`eines/cubff/`](eines/cubff/README.md)). The only difference is the mutation rate: the project uses the
  paper's 0.024%, and cubff 1/4,096.
- **The images** in this README are generated by `eines/imatges.mjs` from the snapshots, and can be made again
  ([the commands and the snapshots](docs/imatges/README.md)).

## Licence and credits

- **Code:** GNU AGPL v3 or later ([`LICENSE`](LICENSE)). Until 5 November 2026, Apache 2.0. The reference function
  adapted from cubff keeps its Apache 2.0 licence ([`LICENSES/Apache-2.0.txt`](LICENSES/Apache-2.0.txt)).
- **Notebook and documentation:** CC BY 4.0 ([`LICENSE-docs.md`](LICENSE-docs.md)).
- **Experimental data:** CC BY 4.0 ([`LICENSE-data.md`](LICENSE-data.md)).
- **Credits** ([`NOTICE`](NOTICE)).
  - The simulator is an independent JavaScript reimplementation of the BFF language of *Computational Life*
    (Agüera y Arcas et al., 2024, arXiv:2406.19108), checked against cubff, its reference implementation
    (Google LLC, Apache 2.0).
  - The test bench includes a reference function adapted from cubff's `bff.inc.h`, with attribution in
    `NOTICE`.
  - The project builds on that work. It does not claim as original that replicators arise on their own in a
    BFF soup.
