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
