# A record of copy events: where the failed appearances' heredity comes from (exploratory)

**The note, written before computing** (27 November 2026). The exploration lane (`docs/disseny.md`, 11-11-2026, with the practice of audits
45 and 46): this note goes into git before anything is computed on the pilot's branches, from a clean commit; the scripts and their outputs
as they come out; everything run before it, and after it outside the planned steps, in `previ/`, with its output, stderr, exit code, times,
whether it looked at anything of the pilot, and the SHA-256 of the code as git keeps it, the modules the note imports from other folders
included (`previ/executa.sh`, `previ/moduls.mjs`); one audit round afterwards. The owner chose this step on 27-11-2026 ("endavant amb el
registre dels esdeveniments", T-99), after audit 46.

## Where it comes from

The pilot's part B (entry 20 and after) ran 60 worlds in three soups each with no planting: the aged soup (continue), the shuffled soup and
the fresh soup (reinit). An inert census every 250 epochs, on 4,096 cells, detects heritable cells, and the lineage note (entry 21) follows
them as lineages. A **failed appearance** is a robust lineage that does not belong to the dominant group of an establishment. The aged soup
has more of them per world-epoch than the fresh soup: 33, 14 and 8, aged/fresh 4.41 [1.45; 14.90] (R0). The question since entry 26: are
they new replicators (births: maturation acting on their appearance), or pieces and copies of lineages already there (fragments)? The time
rule removes the appearances detected within 1,250 epochs before an establishment, as fragments of the dominant group; without them the
excess contains 1 (R1, 4.55 [0.90; 22.91]). Entries 27 to 29 tried to test the time rule with measures made from the bytes' origins (the
exposure bit, pairs of origins, a run in the dominant group's order), and each time the answer was "we cannot tell". At audit 46 both
auditors agreed that **no measure made from the saved origins is a genealogy**. Auditor 2 proposed a record of the effective events, a
genealogy tested first with known answers and then applied, also to the 17 aged appearances the time rule keeps; auditor 1, a short note on
how to tell a copy from a long piece, with their coverage. This note is auditor 2's proposal; auditor 1's coverage goes with it as a
descriptive companion (below).

## The question

For each failed appearance of part B (all of them: 55 in 33 branches, 33 aged, 14 shuffled and 8 fresh; 29 the time rule removes and 26 it
keeps; 137 cells), where did the heredity of its cells come from: from a lineage detected before it, by copies of heritable cells; from a
birth inside the window (heredity assembled in a cell from material that had not been in a heritable cell within two transfers); or from
before the window? And, counting the distinct births: are new origins more frequent, per world-epoch, in the aged soup than in the fresh?
The same observation for every appearance, in the three soups alike, in place of the time rule.

## What is recorded, and how

**The world** (`mon.mjs`): the world's epoch exactly as `sim.mjs` does it in a quiet 2D world, with the same modules and the same order of
random numbers (the small record's interpreter that lists the writes, `../registre-copies/traca.mjs`), and two things the simulator does not
need: its state (the soup, the order of the cells and the generator's four words) is saved as a checkpoint every 50 epochs inside each
window, and any segment of 50 epochs can be run again from its checkpoint, which must end in the next checkpoint byte for byte; and some
cells can be followed. For a followed cell and an epoch: its state before the mutations, the positions mutated, its state before its
interaction, its partner and the partner's state, where each of its bytes came from in the interaction (which byte of the two cells it was
copied from, and whether '+' or '-' changed it afterwards) and its state after. The simulator is not touched.

**Each branch** (`esdeveniments.mjs`) is run again from its start capture and seed to the end of the pilot's record, and must give every
measure (every 100 epochs: H0, the operations, the runs) and the final fingerprint of the pilot's record; every appearance's cells must hold
their programs at its census and be heritable there by the census's test. The records a chain needs are fetched by running their segment
again, following the cell asked for and its neighbours within 4 cells (the partners, within 2, and theirs).

**Heritable** is the inert census's test, exactly as the pilot's census applied it (`fase2/inert.js`: the three conditions of seed
3,000,000,000, heritable in any): the appearances were detected with it.

**The chain** of a cell (`cadena.mjs`), from its census back, while its states stay heritable:
- **An acquisition**, a step (a mutation, or an interaction) whose state before is not heritable and after is: each of the 64 bytes after is
  traced back, through the cell's own history and through at most **K = 2** transfers between cells, to a holder that was heritable while
  it held the byte (H). A byte that was created by a mutation, or was at the window's start in a cell that was not heritable, or goes back
  more than K transfers without reaching a heritable holder, is not from a heritable holder. **Inherited** if H is 32 or more (half the
  program): the chain moves to the holder that gave the most bytes, at the latest point it was heritable holding them. **Else, a birth**,
  at that cell and epoch: the heredity was assembled there from material that had not been in a heritable cell within K transfers.
- **A replacement**: a heritable partner wrote 32 bytes or more over a heritable cell: the chain moves to the partner.
- **An earlier lineage**: when the chain moves to a holder whose state carries a window of a lineage detected before the appearance's census
  (16 bytes in a row with 6 different values or more, of the program or its mirror: the tracking's rule; any lineage of the branch's
  tracking first detected earlier, the dominant group's or another), it ends there.
- **Older**: still heritable at the window's start (1,250 epochs before the census, or the branch's start). **Unresolved**: past 64 hops.

**An earlier lineage, by origin.** A lineage changes as it spreads: even with no mutation, the '+' and '-' its copies run and its mixing with
other bytes make heritable variants that no longer carry any window of the programs the census found (the checks' test world d: a chain
passes through five such variants before a holder still carries one). So a chain could go through an earlier lineage's variants back to that
lineage's own birth, inside the window, and call it a new birth. Hence **the reference lineages**: for each census, the branch's other tracked
lineages first detected inside its window before the census, or at the census if they are the dominant group's (69, `prepara.mjs`); the
chains of at most 4 of their cells (the first in the tracking), from their first census, with the same rules. **A birth that a reference
lineage's chains also reach, or the chains of a failed appearance of an earlier census of the branch, is that lineage's origin: the end
becomes "earlier lineage" (by origin).**

**An appearance's class**: the end of more than half of its cells (after the origin rule); else **mixed**. **Its origins**: the distinct births (cell, epoch, step)
its cells' chains reach. **The evidence**: at each acquisition and birth, the states before and after (and the partner's), and the count of
the bytes' origins (H, the rest by kind); the analysis tests every state again.

**A sensitivity**: the same chains with K = 4. Not read.

## The instrument's checks, before it is used (`prova.mjs`)

1. **The generator and the world**: the same numbers as `fase1/soup.js`; the same soup and operations as the small record's world (itself
   checked against `sim.mjs`), with cells followed or not; a segment run again ends in its checkpoint, and one bit changed in a checkpoint
   makes the replay fail; each record keeps its own check (each byte after an interaction is the value at its provenance).
2. **The rules, with synthetic records**, each with its known answer: a copy of a heritable partner (inherited); a broken copy repaired by
   the cell's own '+' (a birth); a loss by a mutation and a repair (inherited from the cell's own past, then older); bytes from a partner
   that is not heritable which got them from a heritable cell one transfer before (inherited; with no transfer allowed, not); a replacement,
   and a partial overwrite that is not one; a birth by mutations; an earlier lineage; the origin rule (a birth an earlier lineage also
   reaches becomes its origin; another birth, or another end, stays).
3. **The chains in test worlds** whose genealogy is known by construction (random bytes; the replicator of Phase 1 and its variant, planted
   by the test; 150 heritable cells followed per world, a fixed random sample): one planting (every chain ends at it); the same program
   planted twice, far apart (each chain ends at the one on its side: equal programs, two ancestries); a planting before the window (older);
   the planting as an earlier lineage (every chain ends there, where a holder still carries one of its windows); a loss and a
   re-acquisition (after the loss); a broken program planted and repaired in place (the birth is the repair); the variant replaced by the
   replicator (each carrier ends at the planting of what it carries); the origin rule (a lineage detected at epoch 100 and an appearance at
   200 of the same planting: every chain of the appearance ends at the earlier lineage's origin); with mutations (95 % or more of the chains
   end at the planting).
4. **The validator fails closed** (`valida.mjs`): a synthetic record (an appearance and a reference lineage) is valid, and every impossible
   variant of it is rejected.
5. **The analysis** (`analisi.mjs`), on synthetic records of every branch of the list with a known answer (the aged soup's chains births,
   the shuffled soup's older, the fresh soup's earlier lineages, the reference lineages' chains ending at a birth of the aged soup): the
   counts, the origin rule and the reading come out as built; with another commit, it reads nothing.
6. **The coverage** (`cobertura.mjs`), with known answers (a copy, its mirror, a shift, a piece of 20 bytes, one byte in four) and on a
   synthetic record of the continuity note's format: a copy reaches the threshold, a long piece and nothing of the donors do not.

## The run

- **The list** (`prepara.mjs`, run before the note: `previ/prepara-1`, and `previ/prepara-2` with the reference lineages): 55
  appearances, 137 cells, 33 branches, 38 detection censuses, 69 reference lineages (125 cells followed); 209,250 epochs to run again. The start captures are copied from the pilot's computation copy with their SHA-256 (not in git).
- **The budget** (`previ/temps-1`, a test world of the pilot's size, 512 × 256, with the replicator planted at 10): 163 ms per epoch with
  no cell followed; 20 chains from epoch 400 back to the planting, 1,934 s (262 segments run again, about 7.4 s each), all ending at the
  planting; with K = 4, 18 s more (3 segments). For the pilot: the 209,250 epochs, about 9.5 hours of one core; the 262 cells' chains (137
  appearances' and 125 reference lineages'), some 7 hours at that rate, maybe more with windows of 1,250 epochs. Six at a time, at low
  priority: some 4 to 8 hours. The records of the segments, at most 300,000 per branch kept in memory (the segments used least recently
  are forgotten and run again if needed: the same records), forgotten after each census. **The limit**: two days; past it, the run stops
  and the note says what was done.
- **The order**: `prova-sortida.txt` from the note's commit, all its checks passing; a short test (one branch, `7014-continue-natural`, its
  record in `prova/`, checked by `curta.mjs`, which prints no class and no end); the full run (`llanca.sh COMMIT`, 6 at a time at low
  priority, the longest branches first); the records into git before anything is read; the short test against the full run's record of the
  same branch (`compara.mjs`); `analisi.mjs --code COMMIT --check`; `analisi.mjs --code COMMIT`, its output into git as it comes out.

## What would change my mind

- **The recount** (`analisi.mjs`, §4): Ro, the distinct births reached by each branch's appearances classed birth, and Ro+, with each
  appearance not decided (older, unresolved, mixed) as one more; per 1,000 world-epochs of the earlier notes' exposure; aged/fresh, with the
  world as the unit of the bootstrap (10,000, seed 3,500,000,000). **Both intervals above 1:** "more new origins among the failed
  appearances of the aged soup than of the fresh (these branches, this instrument)". **Neither above 1** (or not computable): "not shown".
  **One:** "it depends on the appearances not decided".
- **The time rule** (§5): of the aged soup's 16 time-rule removals, those decided (birth or earlier lineage): two thirds or more earlier
  lineage, "mostly descendants of earlier lineages, as the time rule assumed"; two thirds or more births, "mostly births, against what the
  time rule assumed"; else "mixed".
- **The instrument**: if a check of `prova.mjs` fails, nothing is run on the pilot. If a branch fails (a measure, the fingerprint, a
  checkpoint, an appearance's program or heritability at its census), the analysis reads nothing, and the failure is reported. **If more than
  half of the appearances are not decided (older, unresolved, mixed), the note says that the instrument does not decide on these worlds,
  and the recount is not read.**

## What it is not

Exploratory. **A birth is not "a replicator from nothing"**: it is the first heritable state of material that had not been in a heritable
cell within two transfers, heredity assembled anew in that cell, from material that may have come from anywhere (also from the dominant
group, through more transfers or through cells that were never heritable). **Inherited** is half the program or more from heritable holders
within two transfers; the earlier lineage is recognised by the holder's material (a window of its programs), where the chain stops. The
census's test defines heritable, with its three conditions; detection is on a sample (4,096 cells every 250 epochs), so the appearances are
the detected ones, and a birth that reaches no sampled cell is not counted. Only the failed appearances, not the established groups. Not
where maturation acts in general (AUD-184 = AU2-151): at most, for these failed appearances, whether their heredity is new. Not a full record
of every copy in the world: the cells a chain needs, and their neighbours.

## Auditor 1's coverage, as a companion (`cobertura.mjs`, descriptive)

For the 23 appearances with the dominant group's earlier lineages of the continuity note's records (16 aged, 7 shuffled), auditor 1's
coverage (audit 46, §2), fixed here before it is computed: how many of a cell's 64 bytes one carrier of half A holds at one alignment,
counting the bytes with the same origin; the threshold, the 10th percentile of the first 200 cells of half B's sample; four classes (copy;
long piece, ordered but below; pieces; none), an appearance a copy if half or more of its cells are. Printed against the events' classes. The
shuffled soup's seven had not been measured this way (auditor 1 kept them blind). Read only as agreement or disagreement with the events.

## How it went

- **The note and its code** went into git at `68bd256`. `prova-sortida.txt`, from that commit, passes every check of the six sections.
  The short test (`7014-continue-natural`, from 68bd256e, 75 minutes) was valid against the list, the pilot's record and the commit, with
  its evidence tested again (`prova/curta-sortida.txt`). Both went in at `48a0cff`.
- **The full run** from `48a0cff0`, launched from the app on 27-11-2026 at 15.02, 6 at a time at low priority, ended on 28-11-2026 at
  16.52: 25 h 50 min, 33 of 33 with exit code 0 and the final line, the consoles empty, no relaunch (`llanca.log`, `consola/`). **The budget
  said 4 to 8 hours:** the real chains needed far more segments run again than the test world (38,909 in all; about 34 minutes of one core
  per cell). It stayed within the two days. The records (1.1 MB) went into git before anything was read (`c0e91a3`).
- **The short test against the full run's record of the same branch** (`compara.mjs`): the same but for the commit, the Node version, the
  seconds and the memory, exit code 0 (`prova/comparacio.txt`).
- **`analisi.mjs --code 48a0cff0 --check`**: every record valid, exit code 0; the 2,087 measures and the 33 final fingerprints, those of the
  pilot's records; every segment run again ended in its checkpoint; the 7,573 states of the evidence, each not heritable before and
  heritable after by the census's test (`check-sortida.txt`). Then **`analisi.mjs --code 48a0cff0`** (16.55.18 to 16.58.22, exit code 0,
  stderr empty), its output into git as it came out, before it was read (`94d8341`, SHA-256 `5e427b3f54f51405…61f7`).

## What came out (exploratory; `analisi-sortida.txt`)

**The classes of the 55 failed appearances** (the main rule, K = 2; the end of more than half of each one's cells):

| soup | appearances | birth | earlier lineage | older | unresolved | mixed |
|---|---|---|---|---|---|---|
| aged (continue) | 33 | 7 | 22 | 0 | 3 | 1 |
| shuffled | 14 | 4 | 9 | 0 | 1 | 0 |
| fresh (reinit) | 8 | 5 | 1 | 0 | 1 | 1 |

- **The time rule's removals:** aged 16 (15 earlier lineage, 1 unresolved); shuffled 9 (8 earlier lineage, 1 birth); fresh 4 (1 birth, 1
  earlier lineage, 1 unresolved, 1 mixed). **The rest:** aged 17 (7 births, 7 earlier lineage, 2 unresolved, 1 mixed); shuffled 5 (3
  births, 1 earlier lineage, 1 unresolved); fresh 4 (4 births).
- **The earlier lineages:** the time rule's removals end at a carrier of the dominant group's lineages detected before them, after 1 to 21
  hops. **World 7046's burst** (the 7 appearances at epoch 16,000) ends at carriers of the one lineage of that world detected before them,
  the appearance detected at 15,750, whose 16 cells all reach one birth (cell 124,915 at epoch 15,618). Likewise 7049's appearance at 16,000
  descends from its appearance at 15,750, and two cells of 7058's second from its first. Three chains end
  at the birth of a reference lineage (the origin rule): 7018's shuffled appearance and the two cells of 7054's fresh one.
- **The births:** 16 distinct (7 aged, 4 shuffled, 5 fresh), one per appearance classed birth. Every one with **no byte from a heritable
  holder** within the rule's transfers (H = 0), 1 to 19 of their 64 bytes made by mutations; 12 to 262 epochs before the census, 1 to 40
  cells away from the appearance's cells, after 3 to 61 hops. **Traced back with no limit of transfers** (auditor 1, audit 47, with a tracer
  of their own over the note's world), no byte of the 19 births the chains reach (the 16, 7025's cell and the two the origin rule moves) had
  been in a heritable cell since the window's start: 37 to 63 were at the start in cells that were not heritable, and 1 to 27 were made by
  mutations, after up to 15 transfers.
- **Not decided:** 7 of 55. The unresolved go past 64 hops (every cell of 7054's aged appearance, of both of 7061's, of 7068's fresh and of
  7075's shuffled); the mixed, 7025 (a birth and an unresolved) and 7058's second (two earlier lineage, two unresolved). No chain reaches the
  window's start: the unresolved stop at 64 hops, 151 to 228 epochs before the census, about 3 epochs a hop (auditor 1, audit 47), so
  whether they are older is not known.
- **The sensitivity, K = 4** (not read): the same class for every appearance, and the same births.

**The recount** (counts per 1,000 world-epochs of the earlier notes' exposure, aged / shuffled / fresh; aged/fresh, the world the unit of
the bootstrap):

| | aged, shuffled, fresh | aged/fresh |
|---|---|---|
| R0, every failed appearance (for reference) | 33, 14, 8 | 4.41 [1.45; 15.15] |
| **Ro, the distinct births** | 7, 4, 5 | **1.50 [0.36; 6.34]** (contains 1) |
| **Ro+, with the 7 not decided as births** | 11, 5, 7 | **1.68 [0.54; 6.46]** (contains 1) |

**Auditor 1's coverage against the events** (§6; the 23 appearances with the dominant group of the continuity note's records): of the 16
aged, 9 copies, 2 long pieces, 5 pieces; of the 7 shuffled, 2 copies, 1 long piece, 4 pieces. **By the events, every one of the 23 is a
descendant of an earlier lineage** (7054's, unresolved, is the only exception): the copies, and the long pieces and the pieces too (7059's
three, with 30 to 38 bytes of one carrier; 7052's two, with 18 and 19; the shuffled soup's four, with 23 to 30).

**The class against what the tracking had detected in the branch** (auditor 1, audit 47, after the fact; AUD-241; the same with the note's
own functions at the verification):

| before the census, in the branch | appearances | birth | earlier lineage | not decided |
|---|---|---|---|---|
| the dominant group's lineages | 23 (aged 16, shuffled 7) | 0 | 22 | 1 |
| the dominant group, detected at the same census | 3 (shuffled 1, fresh 2) | 0 | 2 (by origin) | 1 |
| only earlier failed appearances | 11 (aged 9, shuffled 1, fresh 1) | 1 | 8 | 2 |
| no lineage | 18 (aged 8, shuffled 5, fresh 5) | 15 | 0 | 3 |

## The reading (by the rules fixed in the note)

- **The recount: not shown.** Both counts' intervals contain 1: Ro 1.50 [0.36; 6.34], Ro+ 1.68 [0.54; 6.46]. Seven of the 55
  appearances are not decided, fewer than half, so the recount is read. Ro and Ro+ are two ways of counting the detected appearances (the
  undecided as no new origin, or each as one), not the ends of a range of births (AU2-241).
- **The time rule: "mostly descendants of earlier lineages, as the time rule assumed".** Of the aged soup's 16 removals, the 15 decided are
  all descendants of the dominant group's lineages detected before them.
- **Together:** by the chain's rule as it was computed (below, "What it does not say"), most of the aged soup's excess of failed
  appearances (33 against 8, R0 4.41) falls in the earlier-lineage class: of the difference of 25, 21 earlier lineage, 2 births and 2 not
  decided (auditor 2, audit 47; a description of the classes, not a causal attribution). Among them, the 15 the time rule removes, and the
  7 of 7046's burst, which it keeps (that world has no establishment) but which descend from the appearance detected 250 epochs earlier in
  the same world. Counted as new origins, the failed appearances are 7, 4 and 5, and the aged/fresh ratio contains 1. **For these failed
  appearances, the recount does not show an excess of new origins in the aged soup.** Never "maturation does not act on the appearance":
  with 7 births against 5, the estimate is 1.50 and the interval goes from 0.36 to 6.34.
- **The class follows the order of detection** (AUD-241; the table above): where the dominant group had been detected before or at the
  same census, the 24 decided appearances are descendants; where no lineage had been detected, the 15 decided are births, and 15 of the 16
  births are their branch's first lineage. R0's excess is appearances that come after another lineage in the same world, and Ro is, in
  practice, each branch's first lineage: counting, with no instrument, the appearances in censuses with no lineage detected before nor at
  the census gives 8, 5 and 5, 1.71 [0.53; 7.13] (after the fact). What the record adds is the evidence, chain by chain: 32 bytes or more
  from heritable holders at each hop, and at the births no byte from any heritable holder, even with no limit of transfers. An independent
  lineage next to an earlier one is told apart (auditor 1's test A, 450 of 450 chains at its own planting); a new program made inside cells
  that were already heritable is not (AUD-242, below), and the aged soup with the dominant group has more of them: if births are lost that
  way, more are lost in the aged soup, so "not shown" is not quite symmetric.
- **The coverage:** in the same sample, every decided appearance descends from an earlier lineage, the 9 "pieces" too: a low coverage does
  not mean no descent. Whether a high coverage means descent cannot be told here: none of the 23 lacks it (AUD-243).

### What it does not say

- **A birth is not a replicator from nothing:** the first heritable state of material that had not been in a heritable cell within the
  rule's transfers (for these 19, traced with no limit, not since the window's start). Its material may have come from before the window,
  or through cells that were never heritable. And a birth can only happen in a cell that was not heritable (AUD-242, below).
- **The counts are of detected appearances** (an inert census of 4,096 cells every 250 epochs): a birth that reaches no sampled cell, or
  dies before a census, is not counted; the rate of births in the soup is not measured.
- **"Earlier lineage"** is descent through heritable cells from a lineage detected before (by its windows, or by its origin), not that its
  program is that lineage's: the lineage changes as it spreads.
- **The 7 not decided** could be births or descendants; Ro+ counts them as births, and the interval still contains 1. Following them with
  more hops would take some 400 (auditor 1), and could not change the reading.
- **The chain's rule, as it was computed, has three gaps found at audit 47,** and the classes are that rule's; a corrected rule, tested
  first with known answers, would evaluate the chains again:
  - **K counts the transfers before the one into the acquiring cell** (AU2-237; auditor 1's N-3). The note's text says "at most K = 2
    transfers between cells"; the code, in the note's commit (`acquisition()` starts tracing the partner's bytes at the partner, with no
    transfer counted), allows 2 transfers before the interaction's own: up to three cells away. No test of the note checks the boundary
    (§2 d, with K = 0, comes out the same either way). The written rule is not the one computed. For the 19 births it changes nothing (no
    limit, above). At an inherited acquisition the written count can only lower H: it can become a birth, or move to another holder, and
    how the classes would change is not known: the records keep each acquisition's counts, not each byte's transfers. The sensitivity,
    K = 4, counts the same way.
  - **What enters a cell while it stays heritable is not looked at** (AUD-242, AU2-239). The chain looks at the bytes only at an
    acquisition (a state that becomes heritable) and at a replacement (32 bytes or more from a heritable partner, and only when the state
    changes). Mutations, '+' and '-', the bytes of a partner that is not heritable, fewer than 32 of one that is, and a heritable partner's
    bytes identical to the cell's are not. A new program made inside a cell that was already heritable comes out as a descendant of what was
    there: in auditor 1's test B, the same program written at the same 36 cells gives 150 of 150 chains at the writing when the cells were
    not heritable, and 13 of 19 "earlier lineage" when 23 of them were. At the appearance's cell, the state after its last acquisition already
    holds 44 to 64 bytes of the census program (median 59; 24 of the 27 chains that end at the dominant group); further back, the records do
    not say.
  - **Bytes past K transfers count as not from a heritable holder** (AU2-238): by the rule, a birth can hold many bytes whose origin was not
    resolved (7049's, 54 at K = 2 and 46 at K = 4). For these 19 births, the trace with no limit settles it; a later rule abstains when H <
    32 ≤ H + U, or follows further.
- **One source per hop, and a match of material** (AU2-240): each inherited hop moves to the holder that gave most, not a genealogy with
  several parents; "earlier lineage" is a holder carrying a 16-byte window of a lineage detected before, and by origin it includes the
  dominant group's lineages first detected at the same census. The 69 reference lineages are all the dominant group's; 49 have one cell
  followed, and 39 reach no birth (auditor 1): adequate here, because no appearance classed birth is in a census with reference lineages,
  but not a coverage that could rule a match out.
- **The evidence tested again is the states saved** (AU2-242, AUD-244): those of the acquisitions and births (7,573). The holder's state
  where an earlier lineage ends is not saved (auditor 1 rebuilt 19 of 37 from the partner: the same bits), and each record's own check
  skips the bytes '+' and '-' changed.
- **Where maturation acts, in general,** is still not known (AUD-184 = AU2-151): this is about the failed appearances of these 60 worlds.
  Exploratory.

## Everything tried

Before the note, in `previ/` (each run's output, stderr, exit code, times and the SHA-256 of the code, in `previ/registre.txt`); test worlds
only, but for the two preparations and one count, which read the pilot's data in git and copied the start captures, with no branch run:
- **prova-1** (10.39): the first rule classified an acquisition by its own step only (an acquisition with bytes from a heritable partner
  that were needed, inherited; else a birth). Sections 1 and 2 passed; in the test worlds, hundreds of false births: cells that received
  part of a copy from a heritable cell and completed it later, with their own bytes or a non-heritable partner's. The tool's time limit
  stopped it at 10.59, and `previ/executa.sh` with it, before its registry entry: the entry is written by hand, and the code it ran is
  rebuilt from the session (`previ/reconstrueix.mjs`, the run **reconstrueix-1**, `previ/prova-1-codi/`). Since then `previ/executa.sh`
  writes each run's header before the run. **The rule changed:** every byte traced back to a heritable holder.
- **prova-2** (10.55): sections 1, 2 and the first test world passed (1,371 of 1,371 chains end at the planting). I stopped it at 11.07:
  with every heritable cell of every test world as a head, it would have outlasted the time limit. **From prova-3 on, 150 heritable cells
  per test world, a fixed random sample.**
- **prova-3** (11.10): three checks failed. Two were mistakes in the checks themselves (in b, the heads counted by a field that is no
  longer there; in e, the wipe and a new copy in the same epoch); in d, every chain ended as an earlier lineage, but after more than one hop.
  Meanwhile **the rule changed** (before prova-4): a byte that goes back more than K transfers without reaching a heritable holder counts
  as not from a heritable holder, so an acquisition is inherited or a birth (in an active soup, bytes move between cells all the time, and
  with "not decided" almost every acquisition would have been undecided).
- **prepara-1** (11.13): the list, and the start captures copied.
- **prova-4** (11.42): b and e fixed; d printed its chains: they pass through heritable holders that the window rule does not recognise.
- **diag-1** (12.16): those holders are heritable variants of the replicator that no longer carry any of its 16-byte windows, made, with
  no mutation, by the '+' and '-' its copies run and by mixing; a holder further back still carries one. **The origin rule and the
  reference lineages were added** (above), and d's check now asks for an earlier lineage after one hop or more.
- **referencies-1** (12.18): 69 other lineages first detected inside the windows, 389 cells (so at most 4 cells each: 125).
- **prepara-2** (12.22): the list with the reference lineages.
- **prova-5** (12.23): every check passed, the origin rule's test world included (sections 5 and 6 were added after it started).
- **temps-1** (12.26): the budget (above).
- Before prova-6, **the records kept in memory were capped** (300,000; temps-1 reached 1.3 GB with 265 segments) and the reading's rule for
  appearances not decided was written in `analisi.mjs`.
- **prova-6** (13.01): every check of the six sections passed (`previ/prova-6.txt`). After it, one check added to `esdeveniments.mjs` (the programs of a reference lineage first detected at the branch's start; there is none), which prova.mjs does not run.

- **The final block** of `previ/registre.txt` (the SHA-256 of the code as it enters the note's commit, the modules imported included): its
  first version listed every file as changed, because `previ/executa.sh --final` read its own lines back; declared there, fixed, and
  written again. Since prova-6, `esdeveniments.mjs` (the check above) and `previ/executa.sh` (that fix) changed.
- **The machine's paths** in three command lines of the registry (the pilot's computation copy, the session's transcript) were replaced by
  a description before the note went into git, and the registry says so.
- **Some runs overlapped** (auditor 1's N-1, audit 47): prova-2 started at 10.55 while prova-1 still ran (to 10.59), temps-1 ran during
  prova-5, and prova-3 during prepara-1. Each process loads its code when it starts; the times are in the registry.

After the note, the planned steps, each once: `prova-sortida.txt`, the short test, the full run, the comparison, `--check` and the
analysis. None of them failed, was repeated or was discarded. Nothing was run outside the planned steps after the note.

## Corrections after audit 47 (29 November 2026)

Both auditors reproduced the note and accept it as exploratory; neither asks for anything to be computed again or planted. Auditor 1 ran
`prova.mjs`, the check and the analysis again (the same but for the commit), re-ran two branches with `esdeveniments.mjs` (`7074` and
`7076`, the same records), read the records with code of their own (the 55 classes, the recount and the note's claims, the same), rebuilt
the 19 births with a tracer of their own and traced them back with no limit of transfers, and added two known-answer tests (A and B, below).
Auditor 2 checked both zips, ran the check and the analysis (251 of 251 lines), recounted the classes in Python, and ran counterexamples
with the note's functions. **The outputs do not change.** For auditor 2 the genealogical classification is not validated as an instrument
for confirmation. The text of "What came out", "The reading", "What it does not say" and "Everything tried" is the corrected one; what the
note fixed before computing (the title, "Where it comes from", "The question", "What is recorded, and how", "What would change my mind" and
"What it is not") is as it was, and is read with what follows.
- **The class follows the order of detection** (AUD-241): in "What came out" and "The reading".
- **Three gaps of the chain's rule** (AU2-237, AUD-242 with AU2-239, AU2-238): in "What it does not say". The note's "at most K = 2
  transfers between cells" is not what was computed: the code, in the note's commit, counts 2 transfers before the one into the acquiring
  cell, and no test checked the boundary. This is not a reading of the note: the classes are those of the rule as computed, and a later
  rule, fixed and tested at the boundary before, would evaluate the chains again with the written count.
- **Two sentences said more than the data** (AUD-243; AU2-241, AU2-243): "is made of descendants" becomes "most of the difference falls in
  the earlier-lineage class (21 of 25)"; Ro and Ro+ are two counts, not a range; the coverage, "a low coverage does not mean no descent".
- **The births, traced with no limit** (auditor 1's N-5): in "What came out".
- **One source per hop, the window match, the reference lineages, and the saved evidence** (AU2-240, AU2-242, AUD-244): in "What it does not
  say". The validator accepts impossible records that are not in the data (auditor 1, 14; auditor 2, 5): open, like AU2-205, AU2-216,
  AU2-219, AU2-223, AUD-234 = AU2-229 and AUD-239 = AU2-235; fixed, each with an impossible case, before this code is used again, and the
  holder's state at an earlier-lineage end saved.
- **R0's interval** (auditor 1's N-2): "Where it comes from" gives 4.41 [1.45; 14.90], with the earlier notes' bootstrap seed
  (3,100,000,000); with this note's (3,500,000,000), [1.45; 15.15]. The figure and the counts are the same.
- **"None is older"** (N-4) meant that no chain reaches the window's start; **the overlapping runs** (N-1) are now in "Everything tried", and
  temps-1 started at 12.26, not 12.36.
- **The budget** (both): any later step measures its cost on a real branch, not a test world (here about 13 segments run again per chain in
  the test world and some 150 per cell in the branches).
