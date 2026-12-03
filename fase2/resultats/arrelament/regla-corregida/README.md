# The chain's rule, corrected: where the failed appearances' heredity comes from, again (exploratory)

**The note, written before computing** (30 November 2026). The exploration lane (`docs/disseny.md`, 11-11-2026, with the practice agreed by
the three at audit 46): this note goes into git before anything is computed on the pilot's branches, from a clean commit; the scripts and
their outputs as they come out; everything run before it, and after it outside the planned steps, in `previ/`, with its output, stderr,
exit code, times, whether it looked at anything of the pilot, and the SHA-256 of the code as git keeps it, the modules the note imports from
other folders included (`previ/executa.sh`, `previ/moduls.mjs`); one audit round afterwards. The owner chose this step on 30-11-2026
("endavant amb la nota que corregeix la regla", T-101), after audit 47: the rule corrected and tested with known answers, and the 55
appearances run again with it.

## Where it comes from

Entry 30 (`../esdeveniments/`) traced back, through a record of copy events, the heredity of every cell of the 55 failed appearances of the
pilot's part B, and classed each appearance as a birth, an earlier lineage's descendant, older than its window, unresolved or mixed. Both
auditors reproduced it at audit 47 and accept it as exploratory, and found:
- **the class follows the order of detection** (AUD-241): where the dominant group had been detected before or at the census, the 24
  decided appearances are descendants; where no lineage had been detected, the 15 decided are births; with no instrument at all, counting
  the appearances in censuses with no lineage before gives almost the same recount (1.71 [0.53; 7.13] against Ro's 1.50 [0.36; 6.34]);
- **three gaps of the chain's rule as computed**: K counted the transfers before the one into the acquiring cell, not "at most 2 transfers
  between cells" as the note wrote, and no test checked the boundary (AU2-237; auditor 1's N-3); what enters a cell while it stays
  heritable was not looked at, a replacement by identical bytes included, so a new program made inside a heritable cell came out as a
  descendant of what was there (AUD-242, AU2-239; auditor 1's test B: 13 of 19 chains wrong); bytes past the K transfers counted as not from
  a heritable holder, so a birth could rest on unresolved material (AU2-238);
- the validator accepted impossible records that are not in the data (AUD-244, AU2-242), and the holders and the window matches were thin
  evidence (AU2-240).

All three agreed that, before the instrument is used again, a short note corrects the rule and tests it with known answers, with no pilot
branch. The owner chose to run the 55 appearances again with the corrected rule inside the same note (auditor 2's proposal: the delta of
classes and of the recount, entry 30's records untouched), which also measures the cost on real branches (auditor 1's condition).

## The question

1. Does the corrected rule give the known answers, including auditor 1's tests A and B and auditor 2's cases (the transfers at K and K + 1,
   identical replacements, several holders, the threshold at 31, 32 and 33 bytes)?
2. With the corrected rule, which classes of the 55 failed appearances change, and does entry 30's reading stand: the recount "not shown",
   the aged soup's time-rule removals "mostly descendants of earlier lineages", and no birth where the dominant group had been detected?

## What changes, and what stays

**What stays** (as entry 30's note): the list of the 55 appearances, their cells, windows (1,250 epochs before each detection census) and
lineages detected before, rebuilt from the data and checked against entry 30's list (`prepara.mjs`); the world's epoch as `sim.mjs` does it
(`mon2.mjs`: entry 30's `mon.mjs`, with checkpoints every 50 epochs and replays that must end in them, byte for byte, and every measure and
the final fingerprint of each pilot record); "heritable" as the inert census's test, with its three conditions (`fase2/inert.js`); half the
program (32 bytes) as the threshold; 64 hops as the cap; the origin rule (a birth that a reference lineage's chains, or an earlier failed
appearance's of the branch, also reach is that lineage's origin); an appearance's class, the end of more than half its cells, else mixed;
the recount (Ro, the distinct births of the appearances classed birth; Ro+, with each appearance not decided as one more; per 1,000
world-epochs; the world as the unit of a bootstrap of 10,000 with entry 30's seed, so the two recounts compare).

**The chain** (`cadena2.mjs`), corrected:
- **It follows the bytes, not only the steps.** From a heritable state (an appearance's cell at its census), the chain follows its 64 bytes
  back through the cell's own history: at an interaction, the bytes that came from the partner leave the cell (they entered there); at a
  mutation, the bytes mutated leave it (made there); '+' and '-' change a byte in place, which stays the cell's own. It walks back while the
  cell's state stays heritable and at least half the bytes it follows (32) are still the cell's own. It stops at **an acquisition** (the
  state before the step is not heritable) or **a renewal** (more than half the bytes followed entered since, while the cell stayed
  heritable: a replacement, by identical bytes or not, entries over several steps, or a new program written in place).
- **Every byte traced back to its end.** At the stop, each of the 64 bytes is traced back, with no limit, to the window's start: those still
  the cell's own, through the cell's history; those that entered from a partner, from the partner at that step, the entry counting as one
  transfer; those made by a mutation are new. A byte reaches a holder that was heritable while it held it, or its creation by a mutation, or
  the window's start in a cell that was not heritable. A holder is a cell at a point, the state where a byte's trace found heredity: the
  same cell at two points is two holders. If 32 bytes or more reach heritable holders, **inherited**: the chain moves to the cell that gave
  most, counting all its points together, at the point where it gave most of them (ties: the later point; between cells that gave as many,
  the one whose point gave more, then the later, then the lower cell), and follows that state's 64 bytes; else **a birth**, at that
  step: heredity assembled from material that had not been in any heritable cell since the window's start (a birth by acquisition, or by
  renewal: a new program made inside a cell that was already heritable).
- **An earlier lineage:** the chain ends at the first point of a walk (the head excepted) where the bytes it follows hold a 16-byte window
  (6 distinct values or more) of a lineage detected before the census, or at a holder whose state does. **Older:** the window's start
  reached still heritable with half the bytes or more. **Unresolved:** past 64 hops.
- **Every holder is kept** with its count and point, not only the one the chain moves to (AU2-240), and the state and the bytes followed at
  an earlier lineage's end are saved, so the check looks for the window again (AUD-244). A holder can be after the step's point only through
  bytes that entered during the walk (at most 32), and the step's own cell only at its state before a later interaction (a byte that left
  it and came back); the validator checks both.
- **The transfers, as written** (AU2-237): every transfer between cells counts, the one into the cell included. With no limit, K does not
  decide any class; **the sensitivity** (not read) makes the same decisions along the same chain counting only bytes that reach a heritable
  holder within K = 2 transfers, the rest as not from one, as entry 30 did: its end is the first decision where that count says birth and the
  main rule says inherited, else the main rule's end.
- **The reference lineages:** their cells at their first census (up to 16; entry 30 took at most 4), followed one after another until one
  reaches a birth or an earlier lineage (auditor 1's proposal).
- **The records' own check covers every byte** (`mon2.mjs`): a byte '+' or '-' changed carries its net change, and must equal its source
  plus that change (AU2-242: entry 30's check skipped these bytes).
- **The validator** (`valida.mjs`) fails closed on every impossible case both auditors found accepted at audit 47, in this record's form,
  and on the corrected rule's own (a renewal with fewer than 33 bytes entered, an acquisition whose state before is heritable, a window not
  found again, a holder after its step, a sensitivity's end out of place, a reference lineage followed past its first birth).

## The instrument's checks, before it is used (`prova.mjs`)

1. **The world:** the same soup, operations and records as entry 30's world (300 epochs of a test world, a fifth of the cells followed);
   every record keeps its own check, now on every byte; a byte '+' or '-' changed given a wrong value, a net change on a byte not marked, and
   auditor 2's case (64 arbitrary values marked as changed) are caught; a segment run again ends in its checkpoint, and one bit changed makes
   it fail.
2. **The rules, with synthetic histories**, each with its known answer: a copy of a heritable partner; a broken copy repaired by the cell's
   own '+' (a birth); a loss and a repair; the transfers, as written, with holders 1 to 4 transfers away, at K and K + 1 for K = 0, 1, 2 and
   4, through a cell's own history and there and back to the same cell; a renewal at 31, 32 and 33 bytes entered; a replacement by identical
   bytes from a heritable partner; bytes entering over several steps; three holders, every one kept; the threshold at 31, 32 and 33 bytes
   from heritable holders; a window in the bytes followed, and the same window in bytes that entered later (not an earlier lineage); the
   class of an appearance; the origin rule.
3. **The chains in test worlds** whose genealogy is known by construction (random bytes; the replicator of Phase 1 and its variant, planted
   by the test; 150 heritable cells followed per world at most, a fixed random sample): entry 30's (one planting; the same program planted
   twice far apart; a planting before the window; the planting as an earlier lineage; a loss and a re-acquisition; a broken program repaired
   in place; the variant beside the replicator; the origin rule; with mutations, 95 % or more at the planting); auditor 1's A (the variant
   beside the replicator, which is a lineage detected before: every chain at the variant's planting) and B (the variant written at 4 or 36
   cells that were or were not heritable just before: every chain at the writing, none at the earlier lineage; with entry 30's rule, 13 of
   19 went wrong), with their seeds; and the same program planted twice side by side (auditor 2: identical replacements in a world).
4. **The validator fails closed**, with a synthetic record and every impossible variant above.
5. **The analysis**, on synthetic records of every branch of the list with a known answer; with another commit, it reads nothing.

**What the first run of the checks found** (`previ/prova-1`, before this note; no pilot branch): two failures. In auditor 1's B control, one
chain of 150 ended at the earlier lineage: a cell that gave bytes twice to the chain's cell (one during the walk, at epoch 197; the other 58
at the acquisition, at epoch 81) was counted as one holder at its later point, after the step, where it carried the replicator. The holders
were merged by cell, as entry 30's were; now a holder is a cell at a point (`previ/diag-1` shows the chain; `previ/diag-2`, the same chain
corrected, which reaches the writing at epoch 30 in 12 hops), with a test of its own (§2) and
the validator's checks of the holders after the step's point (§4). And the synthetic record of §4 had a birth with a holder after its
step's point (a construction error of the test; the validator was right to reject it).

**What the second run found** (`previ/prova-2`, before this note; no pilot branch): one failure, made by that correction. With a holder
for each point, a partner that writes its bytes over several steps gives them at several points, and the cell's own remainder (fewer than
32 bytes, at the renewal's point) can give more than each piece: in §2's test (the partner's 22 bytes at epoch 2 and 20 at epoch 3, the
cell's own 22), the chain stayed in the cell, by the tie. Choosing a holder by its point alone would hide a program written over several
steps, the case the renewal is there to see. Now the chain moves to the cell that gave most, all its points together, at the point where
it gave most of them (in §2, the partner's 42, at epoch 2; in prova-1's case, 58 at epoch 81 and 1 at 197, at 81); the holders are still
kept one for each point. The validator checks the move by the same rule (written again, apart from `cadena2.mjs`), and §4 tests it with a
cell that gave most at two points (accepted) and two wrong moves (each rejected for the move).

**The third run** (`previ/prova-3`, before this note; no pilot branch): every check passes. **A fourth point of entry 30's rule**, seen
while correcting the first failure and not measured: its holders were merged by cell and kept at the cell's latest point, and the chain went
on from there; every trace started at the step, so that point was never after it, but it could be a point that gave few bytes (in prova-1's
case, 197 and not 81), and the walk back from it could follow a later acquisition of that cell than the one that gave the material. Entry
30's records are not touched; the comparison with it (§3 and §8) shows the classes that change, whatever the cause.

## The run

- **The list** (`prepara.mjs`, `previ/prepara-1`): the 55 appearances, 137 cells, 33 branches and 38 detection censuses of entry 30's list,
  rebuilt from the data and identical to it; 69 reference lineages, with 267 cells at their first census (49 lineages have one). The start
  captures are copied from the pilot's computation copy with their SHA-256 (not in git).
- **The order:** `prova-sortida.txt` from the note's commit, every check passing; a short test (one branch, `7014-continue-natural`, the
  branch of entry 30's short test, so the cost compares: entry 30 took 75 minutes on it alone), checked by `curta.mjs`, which prints no class
  and no end; the full run (`llanca.sh COMMIT`, 6 at a time at low priority, the longest branches first); the records into git before
  anything is read; the short test against the full run's record of the same branch (`../esdeveniments/compara.mjs`, as it is);
  `analisi.mjs --code COMMIT --check`; `analisi.mjs --code COMMIT`, its output into git as it comes out.
- **The budget, measured on a real branch** (auditor 1's condition at audit 47): the short test's time on 7014 against entry 30's (75
  minutes), times entry 30's full run (25 h 50 min). **The limit:** two days for the full run. If the projection passes it, the run is
  launched all the same, and past two days it stops and the note says what was done; the analysis reads only complete records.

## What would change my mind (the reading, fixed before)

- **The recount** (`analisi.mjs`, §5 and §8): Ro and Ro+ with the corrected rule, aged/fresh. **Both intervals above 1:** "more new origins
  among the aged soup's failed appearances than among the fresh soup's (these branches, the corrected rule)". **Neither above 1** (or not
  computable): "not shown". **One:** "it depends on the appearances not decided". **If more than half of the 55 are not decided** (older,
  unresolved, mixed), the instrument does not decide on these worlds, and the recount is not read.
- **The time rule** (§8): of the aged soup's 16 time-rule removals, those decided: two thirds or more earlier lineage, "mostly descendants of
  earlier lineages, as the time rule assumed"; two thirds or more births, "mostly births, against what the time rule assumed"; else "mixed".
- **Where the dominant group had been detected** (before or at the census; §4 and §8): a birth there, with the corrected rule, "the class
  does not follow only the order of detection", with how many and in which soup; none, "no birth there, with the corrected rule too".
- **Against entry 30** (§3 and §8): how many classes change, and in which soup; whether the recount's reading is entry 30's.
- **The instrument:** if a check of `prova.mjs` fails, nothing is run on the pilot; if a branch fails (a measure, the fingerprint, a
  checkpoint, an appearance's program or heritability at its census), the analysis reads nothing, and the failure is reported.

## What it is not

Exploratory. The tests calibrate the rule on planted genealogies, not on a natural one. **A birth is not "a replicator from nothing":** the
first heritable state of material that had not been in a heritable cell since the window's start, assembled in a cell that was not heritable
(by acquisition) or that was (by renewal); the rule counts material, not function, and a few bytes can decide a program's function. One path
per chain, with every holder kept: not a genealogy with several parents. **"Earlier lineage"** is descent through heritable cells by this
rule, or the match of a window, not that the program is the lineage's. The counts are of detected appearances (an inert census of 4,096
cells every 250 epochs), not the rate of births in the soup, and only the failed appearances. Not where maturation acts in general
(AUD-184 = AU2-151).

## How it went

- **The note and its code** went into git at `b4d1217`. `prova-sortida.txt`, from that commit (30-11-2026, 15.10 to 16.43), passes every
  check, stderr empty: auditor 1's A (450 of 450 chains at the variant's planting, three worlds) and B (every chain at the writing, none at
  the earlier lineage, in every arrangement that left carriers: at the 36 cells with the replicator there, 19 of 19, 13 of them births by
  renewal; entry 30's rule gave 13 of 19 wrong), auditor 2's cases (the transfers at K and K + 1, a replacement by identical bytes, the threshold at 31, 32 and
  33 bytes, 64 arbitrary values marked as changed), and 53 of 53 impossible records rejected by the validator. The short test
  (`7014-continue-natural`, from b4d12175, 16.43 to 17.20 at low priority) was valid against the list, the pilot's record and the commit,
  with its evidence tested again (`prova/curta-sortida.txt`): 2,224 s against entry 30's 4,524 on the same branch. Both went in at `5955027`.
- **The full run** from `59550278`, launched from the app on 30-11-2026 at 17.21, 6 at a time at low priority, ended on 01-12-2026 at
  10.03: 16 h 41 min, 33 of 33 with exit code 0 and the final line, the consoles empty, no relaunch (`llanca.log`, `consola/`). **The
  projection** from the short test was about 12.7 hours (2,224 / 4,524 of entry 30's 25 h 50 min); the run took a third longer, within the
  two days. One branch does not make a good projection (auditor 1, audit 48): branch by branch the corrected rule took 0.30 to 3.01 times
  entry 30's time (7014, 0.58: among those that got cheaper the most), and the wall clock cannot go below the longest branch's
  (`7062-reinit-natural`, about 12 hours with either rule). 312,518 s of computation in all, 25,573 segments run again (entry 30: 38,909).
  "At most 904 MB" is the memory measured after each census's chains, once the history is cleared, not the peak: 7037, alone, reached
  3.3 GB while making its chains (auditor 1). The records (832 KB) went into git before anything was read (`29be001`).
- **The short test against the full run's record of the same branch** (`../esdeveniments/compara.mjs`, as it is): the same but for the
  commit, the Node version, the seconds and the memory, exit code 0 (`prova/comparacio.txt`).
- **`analisi.mjs --code 59550278 --check`** (11.27.12 to 11.27.34): every record valid, exit code 0, stderr empty; the 2,087 measures and the
  33 final fingerprints, those of the pilot's records; every segment run again ended in its checkpoint; the 7,795 states of the evidence,
  each as its kind says; every earlier lineage's window found again in the state and the bytes saved (`check-sortida.txt`). Both went in at
  `fc8a49f`. Then **`analisi.mjs --code 59550278`** (11.27.49 to 11.29.30, exit code 0, stderr empty), its output into git as it came
  out, before it was read (`7798384`, SHA-256 `73d92bb785ec7460…e66a`).

## What came out (exploratory; `analisi-sortida.txt`)

**The classes of the 55 failed appearances** (the corrected rule; the end of more than half of each one's cells):

| soup | appearances | birth | earlier lineage | older | unresolved | mixed |
|---|---|---|---|---|---|---|
| aged (continue) | 33 | 6 | 22 | 0 | 4 | 1 |
| shuffled | 14 | 5 | 8 | 0 | 1 | 0 |
| fresh (reinit) | 8 | 5 | 1 | 0 | 2 | 0 |

- **Against entry 30, 3 of 55 change** (§3), one in each soup:
  - **7035, aged** (epoch 10,500): a birth in entry 30, **unresolved** now: three of its four cells go past 64 hops, the fourth reaches a
    birth at the 64th.
  - **7037, shuffled** (11,000, a time-rule removal): an earlier lineage in entry 30, **a birth by renewal** now: its one cell's chain, after
    15 hops, reaches a cell (87,124, at epoch 10,951, 49 epochs before the census, 10 cells away) that was already heritable and in which
    more than half the bytes followed entered while it stayed so; of that state's 64 bytes, 22 reach heritable holders, 8 were made by
    mutations and 34 reach the window's start in cells that were not heritable. Entry 30's rule did not look at what entered a heritable cell
    (AUD-242), and went past it. **A posteriori** (auditor 1, audit 48; AUD-245): the heredity of that state is in the 22 bytes the cell
    already had, not in the 42 that entered. With the 42 replaced by inert random bytes it is heritable 200 times of 200; with the 22
    replaced, 0 of 200. The note's own rule, from the cell's state before the renewal (heritable), reaches the dominant group's lineages at the
    first step back. The 22 are positions 0 to 10, as they were, and their mirror at 11 to 21, written at that step from the cell's own
    bytes (before it, an imperfect mirror at 24 to 34, 9 of 11 the same; Claude's check at audit 48). Material the cell had, and a new
    payload: not a new program made from material that had not been heritable.
  - **7058's second, fresh** (14,750): mixed in entry 30 (two earlier lineage, two unresolved), **unresolved** now: one cell ends at an
    earlier lineage at the 64th hop, three go past 64 hops.
- **The time rule's removals:** aged 16 (15 earlier lineage, 1 unresolved: entry 30's); shuffled 9 (7 earlier lineage, 2 births: 7033's,
  as in entry 30, and 7037's); fresh 4 (1 birth, 1 earlier lineage, 2 unresolved). **The rest:** aged 17 (6 births, 7 earlier lineage, 3
  unresolved, 1 mixed); shuffled 5 (3 births, 1 earlier lineage, 1 unresolved); fresh 4 (4 births).
- **The earlier lineages** are entry 30's: the time rule's removals end at a carrier of the dominant group's lineages detected before them,
  after 1 to 21 hops (but for the two by origin, below); 7046's burst, at 1 to 18 hops, the appearance detected 250 epochs earlier in the same world, whose 16 cells all reach one birth
  (124,915 at 15,618, as in entry 30); 7049's appearance at 16,000, its appearance at 15,750. Three chains end at the birth of a reference
  lineage (the origin rule), entry 30's three: 7018's shuffled appearance and the two cells of 7054's fresh one.
- **The births:** 16 distinct, one per appearance classed birth (6 aged, 5 shuffled, 5 fresh). **15 by acquisition, with no byte from a
  heritable holder** (H = 0, now with no limit of transfers): 37 to 63 of their 64 bytes reach the window's start in cells that were not
  heritable, and 1 to 27 were made by mutations. **One by renewal,** 7037's, with H = 22 (above). The births are 12 to 262 epochs before the
  census, 1 to 40 cells away from the appearance's cells, after 3 to 62 hops. On all the chains, 3,842 acquisitions and 1,226 renewals were
  examined; 49 chain ends are births by acquisition and 1 by renewal.
- **Not decided:** 8 of 55 (aged 5, shuffled 1, fresh 2): entry 30's 7, with 7035 instead of a birth, and 7058's second unresolved instead
  of mixed. The unresolved go past 64 hops; the mixed is 7025 (a birth and an unresolved), as in entry 30. No chain reaches the window's
  start (older: 0).
- **The sensitivity** (along the same chains, counting only the bytes that reach a heritable holder within 2 transfers between cells, the
  entry included; not read): the same class for every appearance, and the same recount.
- **The reference lineages:** of 69, their birth reached by 29, an earlier lineage by 37, neither by 3 (every cell followed older or
  unresolved); 101 cells followed of 267 (entry 30 followed at most 4 cells of each, and 39 reached no birth).

**The recount** (counts per 1,000 world-epochs, aged / shuffled / fresh; aged/fresh, the world the unit of the bootstrap):

| | aged, shuffled, fresh | aged/fresh |
|---|---|---|
| R0, every failed appearance (for reference) | 33, 14, 8 | 4.41 [1.45; 15.15] |
| **Ro, the distinct births** | 6, 5, 5 | **1.28 [0.26; 5.45]** (contains 1) |
| **Ro+, with the 8 not decided as births** | 11, 6, 7 | **1.68 [0.54; 6.46]** (contains 1) |
| entry 30, for reference: Ro | 7, 4, 5 | 1.50 [0.36; 6.34] |
| entry 30, for reference: Ro+ | 11, 5, 7 | 1.68 [0.54; 6.46] |

Ro+ is entry 30's to the last digit: the two aged and fresh appearances that change (7035, 7058's second) count in Ro+ either way, world by
world, and the shuffled soup is not in the ratio.

**The class against what the tracking had detected in the branch before the census** (§4; entry 30's in brackets):

| before the census, in the branch | appearances | birth | earlier lineage | not decided |
|---|---|---|---|---|
| the dominant group's lineages | 23 (aged 16, shuffled 7) | 1 (0) | 21 (22) | 1 |
| the dominant group, detected at the same census | 3 (shuffled 1, fresh 2) | 0 (0) | 2 (2) | 1 |
| only other lineages | 11 (aged 9, shuffled 1, fresh 1) | 1 (1) | 8 (8) | 2 |
| no lineage | 18 (aged 8, shuffled 5, fresh 5) | 14 (15) | 0 (0) | 4 |

By heredity (auditor 1's functional test, a posteriori, above), 7037's appearance is an earlier lineage: in the first row, 0 births, 22
earlier lineage and 1 not decided, as in entry 30.

## The reading (by the rules fixed in the note)

1. **The corrected rule gives the known answers** (question 1): every check of `prova.mjs`, from the note's commit, auditor 1's A and B and
   auditor 2's cases included.
2. **The recount: "not shown".** Both intervals contain 1: Ro 1.28 [0.26; 5.45], Ro+ 1.68 [0.54; 6.46]. Eight of the 55 appearances are not
   decided, fewer than half, so the recount is read. As in entry 30, Ro and Ro+ are two ways of counting the detected appearances, not the
   ends of a range of births.
3. **The time rule: "mostly descendants of earlier lineages, as the time rule assumed".** Of the aged soup's 16 removals, the 15 decided are
   all earlier lineage, with the corrected rule too.
4. **Where the dominant group had been detected** (before or at the census): **"the class does not follow only the order of detection"**,
   by the rule fixed in the note: **1 birth of 26, in the shuffled soup** (7037's, by renewal), none in the aged soup nor the fresh one.
   That birth keeps the cell's inherited core (auditor 1, audit 48, a posteriori: 200 of 200 with the bytes that entered replaced, 0 of 200
   with the inherited ones), which the same rule takes to the dominant group: **by heredity there is no birth where the dominant group had
   been detected** (0 of 26), as in entry 30 (AUD-245).
5. **Against entry 30:** 3 of 55 classes change (one in each soup), and the recount's reading is entry 30's.

**Together:** entry 30's reading stands with the corrected rule. The gaps found at audit 47 change three appearances, and the recount, the
time rule and the comparison of soups say what they said. The one exception to the order of detection comes from the threshold of 32
bytes, not from a new program: the cell kept the material that carries its heredity, and its step was a deletion of the dominant group's
replicator's 13-byte centre, which its heredity does not need (auditor 1, audits 48 and 49, a posteriori). The rule counts material, and heredity sits in about 10 bytes (below).

### What it does not say

- **The rule counts material, and heredity sits in about 10 bytes** (AUD-245, auditor 1, audit 48). At each acquisition and renewal it
  says inherited if 32 bytes or more reach heritable holders. But the Phase 1 replicator of the tests is heritable with 9 positions (199
  of 200 with the other 55 random, inert bytes), and 7037's with 10 (193 of 200). So the rule errs both ways, in known-answer cases built
  with the note's own `chain()` and census test (auditor 1, `prova-a1`):
  - a new payload in a heritable cell, its core kept, comes out a birth by renewal;
  - a core alone, received from a heritable partner, comes out a birth by acquisition;
  - a new core with an inherited payload comes out inherited;
  - and the note's own case "e" (33 identical bytes from a partner that is not heritable), where the program does not change at all, comes
    out a birth by renewal. A renewal is "more than half the bytes followed entered while the cell stayed heritable", not a new program.

  In the data: **7037's birth by renewal is the first kind** (above). **The 15 births by acquisition are untouched:** no byte of theirs, the
  core included, comes from a heritable holder. **The inverse** is possible only where enough bytes from cells that were not heritable enter
  to carry a core, at 149 of the appearances' 5,068 hops (16 of the 300 on chains that end at an earlier lineage); the records cannot say
  whether it happened, since they keep how many bytes each holder gave, not which positions. Where the dominant group had been detected,
  the other 23 decided are earlier lineage, and where no lineage had been, the 14 decided are births: by heredity, the class follows the
  order of detection.
- **"Earlier lineage" is a window in the holder's whole state** (AU2-244, auditor 2). Each of the 35 chains of the appearances that end at
  an earlier lineage ends at a holder, none inside a walk (Claude's check at audit 48). The window is looked for in the holder's 64 bytes,
  not only in those it gave: in a synthetic case (auditor 2) the chain ends at an earlier lineage on a window the cell never received. So it
  says "the holder's state carries a window of a lineage detected before", not "the window was passed on"; the records do not keep which
  positions each holder gave.
- **One path, the largest donor's** (AU2-245, auditor 2; auditor 1's N-1). At 3,650 of the 8,803 hops more than one cell gave bytes, and at
  17 (10 on the appearances' chains) the cell the chain moved to gave fewer than 32. Four of the appearances' earlier-lineage ends are at a
  holder that gave 21 to 27 of the last hop's bytes, H 63 or 64 shared among 5 to 9 cells (7014 `9000:7`, 7048 shuffled `10000:1`, 7052
  `10000:11`, 7058 fresh `14750:1`). It is the dominant donor's path, not a genealogy with several parents.
- **A birth is not a replicator from nothing,** as the note says: the first heritable state of material that had not been in a heritable cell
  since the window's start. 7037's renewal assembled 22 bytes from heritable holders, 8 made by mutations and 34 that were at the window's
  start in cells that were not heritable, in a cell that was already heritable: the rule counts material, not function.
- **'+' and '-' are not looked at in a heritable cell** (auditor 1's N-2): a byte they change stays the cell's own, so a new program written
  in a heritable cell by '+' and '-' alone makes no renewal.
- **The not decided grow with the rule:** each renewal is a hop, and two appearances that entry 30 decided (in part) go past 64 hops now.
  Deciding them would take about 450 hops, to the window's start (auditor 1); a bounded sensitivity at 64, 128 and 256 hops, with its cost
  measured first, is auditor 2's proposal for a later use that needs them (AU2-248). Ro+ counts them as births, and its interval still
  contains 1.
- **The validator** rejects the 19 cases of audit 47, but accepts others that are not in the data (AUD-247 = AU2-246: auditor 1, 9, the
  renewal's own holder, the points, the transfers and distances, and the holding partner's state; auditor 2, 5, a partner that is the cell
  itself or outside the world, `maxHops` against the counts, and a missing Node version; and the order of the sources is not checked), and
  the tests' synthetic valid record carries one (a birth by renewal with 40 bytes entered and H 3). The analysis would print "contains 1"
  for an interval wholly below 1 (AU2-249; not in these results). Open, like the earlier notes' validators: fixed before this code is used
  again.
- **The counts are of detected appearances** (an inert census of 4,096 cells every 250 epochs), and only the failed ones: not the rate of
  births in the soup.
- **"Earlier lineage"** is descent through heritable cells by this rule, or a window's match, not that the program is the lineage's.
- **The tests calibrate the rule on planted genealogies,** not on a natural one: a known answer exists only where the test made it.
- **Where maturation acts, in general,** is still not known (AUD-184 = AU2-151): this is about the failed appearances of these 60 worlds.
  Exploratory.

## Everything tried

Before the note, in `previ/` (each run's output, stderr, exit code, times and the SHA-256 of the code as git keeps it, the modules imported
from other folders included, in `previ/registre.txt`, whose final block holds the hashes as they enter the note's commit: nothing changed
after the last run); test worlds only, but for the preparation, which read the pilot's data in git and copied the start captures, with no
branch run:
- **prepara-1** (10.16): the list, rebuilt from the data, its 55 appearances the same as entry 30's list, with 69 reference lineages and 267
  cells (entry 30: 125); the start captures copied. The machine's path in its command line is replaced by a description, declared in the registry.
- **prova-1** (10.28 to 11.58, exit code 1): two failures, above (§ "What the first run of the checks found"): the holders merged by cell,
  and a construction error of the validator's synthetic record.
- **diag-1** (11.59) and **diag-2** (12.05): the chain of prova-1's failure, before and after the correction.
- **prova-2** (12.05 to 13.35, exit code 1): one failure, made by that correction (§ "What the second run found"): the move to the cell that
  gave most, all its points together.
- **prova-3** (13.39 to 15.09, exit code 0): every check passes.

After the note, the planned steps, each once: `prova-sortida.txt`, the short test, the full run, the comparison, `--check` and the
analysis. None of them failed, was repeated or was discarded. Nothing was run outside the planned steps after the note.

**A module missing from the registry** (AUD-246, auditor 1, audit 48): `previ/registre.txt` does not list `../esdeveniments/cadena.mjs`,
which `cadena2.mjs` re-exports (the census's test, the records' history, an appearance's class and the origin rule): `previ/moduls.mjs`
follows `import … from`, not `export … from`. The file has not changed since entry 30's run (`48a0cff`), and it is the only one missing.
Later notes follow the re-exports too. The two changes of the rule before the note were made so that two given checks passed (auditor 1's B
and a case of §2): what has to be done before computing, but those checks are no longer a blind validation of the rule.

## Corrections after audit 48 (1 December 2026)

Both auditors reproduced the note and accept it as exploratory; neither asks for anything to be computed again or planted, and for both the
instrument is not ready for a confirmatory series. Auditor 1 ran `prova.mjs`, the check and the analysis again (the same but for the
commit), re-ran two branches with `cadenes.mjs` (`7037` and `7035`, two of the three that change class: the records are the note's), read
the records with code of their own (the 55 classes, the 3 changes and the recount, the same), looked at 7037's birth closely (a functional
test of each part of the state, and the note's rule from the state before the renewal), and added known-answer tests the note did not have.
Auditor 2 checked both zips, ran the check and the analysis (106 of 106 lines), sections 1, 2 and 4 of `prova.mjs`, recounted the classes
in Python, checked the geometry of the 8,884 interactions, and ran counterexamples with the note's functions. Claude ran every script of
both again from a clean clone (the same) and checked where the chains' earlier-lineage ends are and where 7037's mirror comes from. **The
outputs do not change.** The text of "How it went", "What came out", "The reading", "What it does not say" and "Everything tried" is the
corrected one; what the note fixed before computing (the title, "Where it comes from", "The question", "What changes, and what stays", "The
instrument's checks", "The run", "What would change my mind" and "What it is not") is as it was, and is read with what follows.
- **The rule counts material, and heredity sits in about 10 bytes** (AUD-245; AU2-247 for 7037): in "What came out", "The reading" and
  "What it does not say". "A birth by renewal: a new program made inside a cell that was already heritable" ("The chain") said more than the
  rule does: a renewal is more than half the bytes entering while the cell stays heritable, and 7037's keeps the core it had. The fourth
  reading, by the rule fixed in the note, is still "1 birth of 26"; by heredity (a posteriori), 0 of 26, as in entry 30. The recount does not
  depend on it: the shuffled soup is not in the ratio.
- **The window at the holder, and the largest donor's path** (AU2-244, AU2-245, auditor 1's N-1): in "What it does not say".
- **The validator, and the interval's wording** (AUD-247 = AU2-246, AU2-249): open, like AU2-205, AU2-216, AU2-219, AU2-223, AUD-234 =
  AU2-229, AUD-239 = AU2-235 and AUD-244 = AU2-242 (closed for the 19 cases of audit 47, open as a class); fixed, each with an impossible
  case, before this code is used again.
- **The cap of 64 hops** (AU2-248) and **'+' and '-' in a heritable cell** (N-2): in "What it does not say".
- **The budget and the memory** (auditor 1's N-4; auditor 2): in "How it went". A later run projects from its longest branches, and
  measures the peak memory while the chains are made.
- **The module missing from the registry** (AUD-246): in "Everything tried".

## Corrections after audit 49 (3 December 2026)

- **7037's step is a deletion** (auditor 1's N-1, from the states this note's records and entry 32's save): at epoch 10,950 cell 87124
  received from 88147 a reversed copy of the dominant group's replicator (a 35-byte palindrome: arm, 13-byte centre, arm); at 10,951 its own
  program copied the first arm, reversed, over the centre and the second arm. The result is the dominant group's replicator without its
  centre, which its heredity does not need (the two arms alone carry it 186 times of 200, its core at the same positions). "The cell kept
  the material that carries its heredity and took a new payload" (the reading) is right in function and inexact in form; the text above is
  the corrected one. By heredity, still 0 of 26.
