# The counter: the bytes moved, an earlier lineage's fields, the checks under every rule, and entry 32's two windows made again (exploratory)

*The note, written before computing (the exploration lane: `docs/disseny.md`); the run, what came out and the reading were added after it
(from "How the run went" on). Everything run for it before it went into git is in `previ/`, with the SHA-256 of the code as git keeps it,
the modules imported or re-exported from other folders included.*

## Where it comes from

At audit 50 (7 December 2026) both auditors reproduced the note that closed the instrument at its holders (entry 33, `../tancament/`) and
accepted it as exploratory, and both found that the count of the bytes moved and the validator disagree. The three of us agreed that before
the budget of the record of every acquisition, a short note fixes three things and makes entry 32's two records again with the instrument,
validated (the first real records of the closing note's form):
- **the bytes moved** (AUD-253 = AU2-259): `cadena4.mjs` counts a byte followed each time it moves within the cell during a walk (one per
  byte and interaction), while its README calls it "the number of the bytes followed that moved", and `valida2.mjs` rejects a stop with more
  than the bytes followed. In synthetic histories a valid record is rejected: 78 with 64 bytes followed (two bytes moved 39 times; auditor 1)
  and 124 (62 bytes moved twice; auditor 2). Auditor 1 proposed counting bytes, auditor 2 keeping the moves as events with a coherent bound
  and a field for the positions: both are done, `moved` and `moves`;
- **an earlier lineage end's fields** (AU2-260): the validator checks the window's bits, not `at` and `cover`, nor `moved = 0` at an end in
  the bytes given;
- **the checks that depend on the rule** (AUD-254): one impossible record of the closing note's checks (12 bytes followed in all) is
  possible with the rule of 12, one of the values its choice could give. From audit 50 on, when a choice can give several values, the
  checks run before the note with each.

Audit 50 also asked the next note to print the distribution of `cover` in the control worlds (A and B do not tell the rules apart: under
every rule from 16 to 12, none of their 1,228 chains ends at the earlier lineage), and auditor 2 asked that the next run check the bytes of
each source file as it reads it. On 7 December 2026 the owner chose this note (task T-115: "endavant amb la nota curta que corregeix el
comptador").

## The questions

1. **The counter and the fields:** with `moved` the distinct bytes followed that moved within the cell during a walk and `moves` the moves
   themselves, and the validator's bounds and an earlier lineage's offsets and cover made again, do all of the instrument's checks pass:
   the closing note's, auditor 1's and auditor 2's histories, the producer to the validator on synthetic histories and on the test worlds,
   and the impossible records of audits 47 to 50?
2. **The checks under every rule** (AUD-254): without the test worlds, do they pass with each window rule from 16 to 12? (Run before the
   note, in `previ/`.)
3. **`cover` in the control worlds:** per chain, the most bytes of a window of the lineage detected before among the bytes looked at, in A
   and in B (and in d, where the lineage is the ancestor, for contrast).
4. **Entry 32's two windows, made again** with this note's instrument and the closing note's rule (15 of 16): are the records valid by
   this note's validator? Does each chain end where the closing note's re-reading said (the end, its class through recombined hops, the hops
   and the place)? Where not, why? And the appearances' classes, where bytes moved within a cell, and the cost.

## What changes, and what stays

- **The instrument** (`cadena5.mjs`) imports from the closing note's `cadena4.mjs`, as they are, everything but the chain itself (the
  windows with the rule, the heredity tests, the trace, the material, the choice of the holder, the test of need, `endClass`); its chain is
  `cadena4.mjs`'s with the counter corrected. A walk saves two counts at its stop or end: **`moved`**, the distinct bytes followed that moved
  within the cell at least once during the walk (at most the bytes followed), and **`moves`**, one per byte followed and interaction where it
  moved (what `cadena4.mjs` called `moved`). Both are 0 at an end in the bytes a holder gave (no walk) and at an older end at the window's
  start. It also gives the states of each step to the record (`withStates`), on the end 'made at the copy' too, which entry 32's
  `cadenes.mjs` could not have and the closing note's validator asks for. Nothing else in the chains changes: their ends are the closing
  note's.
- **The validator** (`valida3.mjs`, `valida2.mjs` with what audit 50 found missing):
  - **the counts:** on every stop and on the ends 'older' and 'earlier lineage', `moved` is at most the bytes followed, and `moves` is at
    least `moved` and at most `moved` times the interactions the walk went through (from its start to the stop's point or the end's: the
    interaction of epoch *t* is in it if the walk goes from (*t*, 'I') to (*t*, 'M')). A walk where a byte moves at two interactions is
    valid; one with more moves than its bytes moved can make is not;
  - **an earlier lineage's fields** (AU2-260): its offsets (`at`, the first offset of each window with the rule's bytes, by carrier bit) and
    its `cover` (the most bytes of any of the lineage's windows among the bytes given or followed) are made again from its state and
    positions; at an end in the bytes given both counts must be 0;
  - **the start line** carries the SHA-256 of the pilot record and of the start capture as `cadenes.mjs` read them, from their bytes (it
    already checked them before running; now the record says so), and the validator compares both with the list;
  - **not made again, and said so:** the walk between two stops, so the counts' exact values (only their bounds), the positions held on a
    walk, and the state of a holder that is neither the step's partner nor its own cell: a re-run of the branch checks those.
- **The records** (`cadenes.mjs`, entry 32's with this note's chains and the closing note's rule, read from its `tria.json` and checked
  against its SHA-256): the same branches, the same captures and the same list as entry 32; each start line with the window rule, the
  counter and the SHA-256 of what it read.

## The checks (`prova3.mjs`)

The closing note's checks (`../tancament/prova2.mjs`), with this note's instrument and validator and the rule of `tria.json`, and:
1. the heredity of a set of bytes, as before;
2. the rules with synthetic histories: the closing note's cases (K with both counts: 30 bytes moved, each once), and **r.** the counter:
   auditor 1's history (bytes 61 and 62 swapped at each of 39 interactions: 2 bytes moved, 78 moves) and auditor 2's (bytes 2 to 63 turned
   by one place at each of two interactions: 62 and 124), with a stand-in for the census's test (heritable if the first two bytes are 1 and
   2) so the cell stays heritable while its bytes move, and a stop after auditor 2's two interactions (a birth by acquisition with 62 and 124
   saved on it); `cadena4.mjs`'s count on the same histories (78 and 124); **s.** the producer to the validator: those three chains and the
   closing note's new cases (J, its counterpart, K, the window missing one byte, the end through a recombined hop), each with the states of
   its steps, checked by the validator's chain check with the heredity test it was made with; and auditor 1's chain with `cadena4.mjs`'s
   count as `moved`, or with one move more than its interactions allow, rejected;
3. the chains in the test worlds with their known answers, as before; now **every chain checked by the validator's chain check** (the
   producer to the validator on real dynamics: the states of every step, every stop's decision made again), the counts at their stops and
   ends, and **the distribution of `cover`** per chain in A, in B with the variant, in B with R22 and in d;
4. the validator, with a synthetic record and impossible variants of it: the closing note's 112, **each built so that it is impossible
   under any window rule from 12 to 16** (the record of 12 bytes followed now holds one byte fewer than the rule needs), and audit 50's:
   a stop or an end without `moves`, with fewer moves than bytes moved, with a byte moved and no move or a move and no byte moved, with more
   moves than its walk's interactions allow (at a stop, an older end and a walk's earlier lineage), an earlier lineage of the bytes given with
   a byte moved or a move, an earlier lineage with an impossible offset, no offsets, a false cover or no cover (in the bytes given and on a
   walk), a start line without the pilot record's SHA-256 or with another, and a reference lineage first detected at the window's start
   whose older end has a move; and the records that can be: 78 moves of 2 bytes at a stop, 124 of 62, 960 of 64 at an older end after 1,000
   interactions, 7 of 3 on a walk to an earlier lineage, and a reference lineage at the window's start with no moves;
5. the reading of an interval.

## The computation

From the note's commit, a clean copy, at low priority, in this order (`llanca.sh`, which stops at the first step that fails):
1. **the checks:** `prova3.mjs`, every section, with the rule of `tria.json`: `prova-sortida.txt`. If any check fails, nothing more is run;
2. **entry 32's two windows, made again:** `cadenes.mjs` for 7014 and 7037, both at once: `registres/` and `consola/`.

Then, as soon as the run ends, its outputs go into git, before anything is read from them (auditor 1's N-4); then the analysis
(`analisi.mjs --code COMMIT`, the run's commit), as it comes out: `analisi-sortida.txt`. The analysis:
1. checks the list, the pilot's two records, `tria.json` and the closing note's re-reading (`relectura-sortida.txt`) against their SHA-256;
2. validates both records with `valida3.mjs`. If either is not valid, nothing more is read;
3. compares each chain with what the re-reading said: the end with its class, the hops and the place (a holder's cell and point for an
   earlier lineage of the bytes given; the cell, epoch and step for a birth). The re-reading changed 6 of the 11 chains, all in 7014, by the
   window rule at the holders; the other 5 keep entry 32's ends;
4. gives the appearances' classes, with the origin rule, as entries 32 and 33 did;
5. lists the stops and ends where a byte moved within the cell, the earlier lineage ends with their cover, the tests of need, the hops to
   the step's own cell at its point, and each branch's cost.

**The data:** the test worlds the checks build, with their seeds (those of the closing note's checks; no seed of any plan); entry 32's two
branches, run again from the pilot's start captures with their seeds (entry 31's list; the captures copied from the pilot's copy and checked
against their SHA-256 before the note), with nothing planted and the simulator untouched; entry 31's record of 7037, read for R22, as the
closing note's checks did; entry 32's two records and the closing note's re-reading, read as they are in git. No data of an undecided
series.

**The budget:** the checks, about 3 hours with the test worlds (the closing note's took 10,656 s), and somewhat more with every chain
validated; the two windows, under an hour (entry 32's took 37 minutes, both at once); minutes for the analysis: 4 to 5 hours in all. Two
days at most.

## What would change my mind (the reading, fixed before)

- **The checks:** if any fails, the instrument is not ready, the records are not made (the launcher stops), and the failure is reported.
- **The records:** if either is not valid by `valida3.mjs`, or a source does not have its SHA-256, nothing is read from them, and the note
  reports the problems: the producer and the validator disagree on a real record, which is what this step is for.
- **Against the re-reading:** "k of the 11 chains end where the re-reading said". If all 11: **"with the instrument run, entry 32's two
  windows end where the re-reading said: no walk ended a chain sooner in them"**. If not, each chain that differs, with what the re-reading
  said and what the record says; a walk's earlier lineage (`where: 'walk'`) is what the re-reading could not see, and is said so; any other
  difference is said as it is, without a cause the records do not show.
- **7037:** if the class of its appearance (11000:1) is earlier lineage, "7037's answer stands with the instrument run"; if not, as it is.
- **The counts:** where a byte moved within a cell (the stops and ends with `moved` above 0), as they come: that is where the definition of
  N-2 (the bytes moved within a cell stay the same material) is at work in these two windows. Two windows say where it is used, not how often.
- **`cover` in the control worlds:** as it comes, per group. If the largest cover in A and B is below 12, "no rule from 12 to 16 could
  have sent a chain of A or B to the earlier lineage in these worlds: they do not test the rule"; if it reaches a rule's number, "a rule of
  that number or less would have", and which.
- **Ready?** If every check passes and both records are valid: **"the count of the bytes moved, an earlier lineage end's fields and the
  checks under every rule are corrected (AUD-253 = AU2-259, AU2-260, AUD-254), and the instrument has made its first real records of this
  form, valid by its validator"**. The next step is the budget of the record of every acquisition on one real window. Nothing here makes
  the instrument ready for a confirmatory series.

## What it is not

Exploratory. The checks calibrate the instrument on planted genealogies and synthetic histories: a known answer exists only where the test
made it, and the counter's histories use a stand-in for the census's test. The validator checks the counts' bounds, not their exact values
(that needs the walk, which a re-run of the branch checks). The two windows are entry 32's: two windows are not a population, and nothing
here classifies the 55 appearances again. The window rule is the closing note's, not chosen again. A chain's end is the instrument's
operational class: an earlier lineage is a window of a lineage detected before in a holder's state, not a genealogy of the whole program.
Not where maturation acts (AUD-184 = AU2-151).

## What the runs before the note found (`previ/`)

- **Before `previ/` existed:** `node --check` of the scripts, and one import of `valida3.mjs` to list its exports (no computation); the
  SHA-256 of the two start captures, copied from the pilot's copy, against the list (both the list's); the SHA-256 of the closing note's
  `tria.json` and `relectura-sortida.txt` as git keeps them (the constants of `comu.mjs` and `analisi.mjs`); and, to write the comparison,
  the re-reading's output read in full and a count of its lines, and a count of the lines of entry 31's and entry 32's records of 7037 that
  name the appearance 11000:1 (to see which record the closing note's checks take R22 from: entry 31's). All of these are in git and audited.
  No pilot branch was run.
- **prova-1** (`prova3.mjs --without-worlds --winmin 15`, 72 s, exit code 1): every check passes but one: the AU2-250 check with
  `pilotFacts` itself, whose synthetic record's start line did not carry the SHA-256 of the pilot record of that check (the start line now
  must: a new field). **An error in a check's construction,** not in the instrument nor in the validator. After it, that check's record
  carries it, and two titles say "the counter" and `valida3.mjs`; nothing else changed.
- **prova-2-w16 to prova-2-w12** (`prova3.mjs --without-worlds --winmin N`, N from 16 to 12, about 70 s each, each exit code 0; the
  practice of audit 50, AUD-254): every check passes under each rule, and 134 of 134 impossible records are rejected under each. The outputs
  differ only in the first line, the times and case p (with 16, the window missing one byte is the holder's context; with 15 to 12, an
  earlier lineage of the bytes given), as built.
- **prova-3-short** (`prova3.mjs --short --winmin 15`, 31 min, exit code 0): the test worlds with 8 chains each, a test of the code. Every
  check passes; **153 of the 153 chains made through the test worlds are valid by the validator's chain check** with their states; of their
  3,901 stops and ends, 180 have a byte moved within the cell and 11 more moves than bytes moved (at most 2 moves per byte); `cover` per
  chain: d, 16 in all 8; A, 0 in all 24; B with the variant, 0 in all 25; B with R22, 0 in 30 and 1 in 2. A test of the code, not the
  note's numbers: those are the full run's.

Between prova-1 and prova-2 only `prova3.mjs` changed (above); `analisi.mjs`, `llanca.sh` and this README were written while the runs went,
and `registre.txt` has each file's SHA-256 from the first run after it existed, and in its final block, as it goes into the note's commit.

## How the run went

- **The computation** (`llanca.sh` from the note's commit, `187f3f7f`, a clean copy, at low priority, Node 16.15.1, 8 December 2026;
  `llanca.log`): the checks from 00.03 to 04.01 (14,265 s, exit code 0, an empty stderr, the last line "every check passes"); then entry
  32's two windows, both at once, from 04.01 to 04.22 (7014) and 04.25 (7037), each with exit code 0 and an end line. Nothing stopped and
  nothing was run again.
- **Into git before anything was read** (`dca25fb6`): `prova-sortida.txt` and its empty stderr, `registres/`, `consola/` and `llanca.log`.
  The consoles carry only the progress lines.
- **The analysis** (`analisi.mjs --code 187f3f7f`, from the clean copy at `dca25fb6`, exit code 0, an empty stderr), as it came out:
  `analisi-sortida.txt` (SHA-256 `124040da…154e`, `bd5960fe`).

## What came out

**The checks** (`prova-sortida.txt`): every check passes.
- **The counter's histories:** auditor 1's gives 2 bytes moved and 78 moves, auditor 2's 62 and 124, and `cadena4.mjs`'s count gives 78 and
  124 on the same histories. The producer to the validator: the 8 synthetic chains are valid, and auditor 1's chain with `cadena4.mjs`'s count
  as the bytes moved (78 of 64), or with one move more than its 39 interactions allow, is rejected.
- **The test worlds** give their known answers, each within its stated allowance (1 chain of 150 at most), as in the closing note.
  **2,578 of their 2,578 chains are valid by the validator's chain check,** with the states of every step (every decision made again).
  - **The counts:** of their 75,745 stops and ends, 3,516 have a byte moved within the cell, and 194 have more moves than bytes moved (a byte
    moved at more than one interaction). The most is 5.50 moves per byte moved.
  - **`cover` per chain:**

    | Group | Chains | `cover` |
    |---|---|---|
    | d | 150 | 16 in 147, 15 in 3 |
    | A | 450 | 0 in all |
    | B with the variant | 178 | 0 in all |
    | B with R22 | 600 | 0 in 531, 1 in 69 |
- **The validator** rejects 134 of 134 impossible records. Under each rule from 16 to 12 it already did, in `previ/`.

**Entry 32's two windows, made again** (`analisi-sortida.txt`):
- **The sources** have their SHA-256: the list, the pilot's records, `tria.json` (the rule of 15 of 16) and the re-reading's output.
  **Both records are valid by `valida3.mjs`:** 11 chains, every stop's decision made again, and the pilot records' and start captures'
  SHA-256 on the start lines.
- **5 of the 11 chains end where the re-reading said:** the end, its class, the hops and the place. They are the 5 it had not changed:
  7014's 9000:7 and its reference lineages 8750:0 and 8750:1, and 7037's 11000:1 and its reference lineage 10500:0.
- **The other 6 all end at an earlier lineage on a walk,** with 15 of a window's 16 bytes among the bytes followed (`cover` 15), one hop
  before the holder where the re-reading put them. They are the 6 the re-reading had changed, all in 7014:

  | Chain | The re-reading | Now |
  |---|---|---|
  | appearance 9000:2, cell 16761 | after 1 hop, given at 16761@8760M (1 recombined hop) | after 0, walk at 16761@8958I |
  | reference 9000:3, cell 41781 | after 2, given at 39735@8913M | after 1, walk at 40757@8915M |
  | reference 9000:4, cell 52005 | after 16, given at 42802@8938M | after 15, walk at 43825@8938I |
  | reference 9000:5, cell 16776 | after 4, given at 15239@8677M (1 recombined hop) | after 3, walk at 15239@8693I |
  | reference 9000:6, cell 28615 | after 1, given at 29637@8904M | after 0, walk at 28615@8906I |
  | reference 9000:8, cell 7075 | after 1, given at 7075@8959M | after 0, walk at 7075@8989I |

  The end class stays "earlier lineage" in all 6. The two with a recombined hop now end before reaching it. The hops go from 156, as the
  re-reading said, to 150. The earlier lineage ends' `cover`: 15 on the 6 walks, 16 at the 2 ends in the bytes given (7014's 9000:7 and
  7037's 11000:1).
- **The appearances' classes do not change:** 7014's 9000:2 and 9000:7, and 7037's 11000:1, all three earlier lineage.
- **The counts:** 161 stops and ends; 19 with a byte moved within the cell; 1 with more moves than bytes moved (7014's reference 9000:4,
  cell 52005, its first hop: 12 bytes moved, 13 moves, so `cadena4.mjs` would have saved 13). Most of the bytes moved are in the reference
  lineages' chains: 7014's 8750:0 and 8750:1 (up to 34 bytes at a stop, and 25 and 28 at their births) and 7037's 10500:0 (18 at its
  birth). The appearances' chains have 1 to 11 at a stop: one stop in 7014's 9000:7, five in 7037's 11000:1.
- **The tests of need:** 2, and both holders need the bytes they gave. Hops to the step's own cell at its point: 4, each checked by the
  validator against the step's saved state (AUD-250).
- **The cost:**

  | Branch | In all | The world run again | The chains | Segments run again | Census tests (states / kept and inert bytes) | Memory peak |
  |---|---|---|---|---|---|---|
  | 7014 | 1,270 s | 168 s | 1,102 s (0.54 times entry 32's) | 161 (entry 32: 297) | 2,890 / 4,297 | 762 MB |
  | 7037 | 1,430 s | 775 s | 654 s (0.98 times) | 63 (63) | 1,569 / 2,374 | 641 MB |

  Both at once took 24 minutes (entry 32's took 37). 7014's chains are shorter: 150 hops in all, against entry 32's 358.

## The reading, by the rules fixed in the note

- **The checks:** every check passes, with the closing note's rule; the instrument is ready for this step's records.
- **The records:** valid by `valida3.mjs`, with every source's SHA-256: read. The producer and the validator agree on two real records.
- **Against the re-reading:** **"5 of the 11 chains end where the re-reading said"**. The 6 that differ all end at **a walk's earlier
  lineage**, which the re-reading could not see. It applied the rule only at the holders: entry 32's records save the walks' stops, not the
  states in between. Each of the 6 ends one hop sooner, on the walk to the holder where the re-reading put it, with 15 of 16 bytes followed
  (under the rule of 16 that walk would have gone on). That is the closing note's "the walk's windows … are exercised by the next step's
  runs", now seen on two real windows.
- **7037:** its appearance (11000:1) is earlier lineage: **"7037's answer stands with the instrument run"**. Its chain is the
  re-reading's: the same end, the same 17 hops, the same place.
- **The counts:** in these two windows, a byte moves within a cell at 19 of 161 stops and ends. That is where N-2's definition is at work:
  the bytes moved within a cell stay the same material. Mostly it is in the reference lineages' chains. At one stop a byte moved at two
  interactions (13 moves of 12 bytes). Two windows say where the definition is used, not how often.
- **`cover` in the control worlds:** the largest in A and B is 1, so **"no rule from 12 to 16 could have sent a chain of A or B to the
  earlier lineage in these worlds: they do not test the rule"**. The rule rests on d's 3 chains (15 of 16) and on the tie-break, as audit 50
  said.
- **Ready?** Every check passes and both records are valid: **"the count of the bytes moved, an earlier lineage end's fields and the checks
  under every rule are corrected (AUD-253 = AU2-259, AU2-260, AUD-254), and the instrument has made its first real records of this form,
  valid by its validator"**. **Nothing here makes the instrument ready for a confirmatory series.**

## What next

The step the three of us agreed at audit 50 comes next: the budget of the record of every acquisition on one real window. These two windows
give a first idea of a chain's cost (24 minutes for both at once, with 11 chains), not the budget: 11 chains chosen for their appearances are
not a sample of the acquisitions. The record of every acquisition follows every cell that acquires heredity in a window, not 11. Before it
validates any new record, the validator gets the two checks audit 51 asks for (below). The owner chooses. Nothing more is computed until then.

## Corrections after audit 51 (8 December 2026)

Both auditors reproduced the note and neither asks for anything to be computed again, made again or planted. Auditor 1 ran `prova3.mjs`
without the test worlds with the rule chosen and with 16, 14, 13 and 12 (134 of 134 each, the same as `previ/`), made entry 32's two windows
again from their start captures (git's records but for the code's commit, the Node version, the seconds and the memory), ran the analysis on
git's records and on theirs (the same), `npm test` on `main` (407) and on the branch `article` (417), and `prova3.mjs` in full; checked the
lane with git (the final block, 33 of 33; 31 modules followed through imports and re-exports; the outputs in git 81 seconds after the run
ended); and tested the counter on two synthetic cases of their own (a copy within the cell; a byte that moves and then comes from the
partner). Auditor 2 checked both zips, ran the checks without the test worlds under every rule, the analysis, the paper's figures and tests,
and two negative cases of their own. Claude ran every script of both again from a clean worktree: the same. **AUD-253 = AU2-259, AU2-260 and
AUD-254 are closed** (both). The outputs do not change; "What next" is the corrected text (it said "these two windows give its cost"), and
what the note fixed before computing is as it was, read with what follows.
- **The rule decides where 6 of the 11 chains end** (auditor 1, N-2): the 6 new ends of 7014 are all at a cover of 15, the rule's minimum.
  With the rule of 16 none would stop there, and the walk would go on. No appearance's class changes, and "no class changes" is not "no
  trajectory changes" (auditor 2).
- **`moved` and the bytes that leave:** a byte followed that moves within the cell and then stops being the cell's own (it comes from the
  partner or is made anew) counts in `moved`: it moved while the chain followed it (`cadena5.mjs`, line 73: the mark is set at the move).
- **The counts' bound is exact and tight** (auditor 1, N-1; auditor 2's derivation gives the same formula): the tightest without the walk.
  It does not catch a wrong count that fits within it: in the real records it is up to 508 times the value. The exact values are checked by
  making the branch again, which auditor 1 did.
- **Where the bytes moved are:** 13 of the 19 stops and ends with a byte moved are in the reference lineages' chains, with blocks of 25 to 34
  bytes moved (around epoch 8,600 of 7014): for auditor 1, where a rule "by arrangement" would have given births and N-2's definition gives
  heredity. The appearances have little (1 to 11 bytes), and their classes do not depend on it. 161 = 150 hops and 11 ends.
- **`cover` in A and B is 0 by construction** (auditor 1, N-5): it counts only inside a whole window of the earlier lineage already in the
  state, which A and B never hold. A control that tests the rule needs a known answer at 12 to 16 bytes covered: auditor 1 proposes the
  variant planted inside the earlier lineage's colony (false ends) and d in a mixed colony (lost ends); auditor 2, two holders of independent
  origins with an identical neutral window and transfers of 12 to 16 positions. Auditor 1 also proposes saving the cover of every look, so
  one run gives the ends under every rule.
- **A walk's earlier lineage end can declare more positions held than the holder gave** (AU2-264, auditor 1's P-1; open): the producer
  marks `held` only for the bytes of `passed` (the bytes the last hop's holder gave; all 64 with no hop), so `popcount(held)` ≤
  `popcount(passed)`; and if the walk moved no byte (`moved` = 0), `held` lies inside `passed`, position by position, also when `followed`
  is all 64 (`passed` always lies inside `followed`). The validator checks neither: a record that starts with 10 positions and declares 64
  (cover 16) passes. The 6 walk ends here meet both bounds (56/64, 40/53, 45/47, 45/46, 52/64, 60/64; the 5 with `moved` = 0 inside).
- **The start line's `tria` field is not checked** (AU2-265; open): absent or with a false SHA-256, `validate` accepts it. The rule was
  checked (the start line's rules must be `tria.json`'s, read with its SHA-256); both records carry the right hash.
- **Before the validator validates any new record:** both bounds of AU2-264, with negative cases at the three kinds of hop and with none;
  the `tria` field required and equal to `tria.json`'s SHA-256, with a declared synthetic mode for the checks under another rule; a negative
  case with a negative or fractional count (X-156); and auditor 1's copy within the cell. The two records here are not made again.
- **The budget note** fixes first what is counted and why (both auditors): the universe of acquisitions (transient ones within an epoch,
  renewals and losses apart, the heritable cells present at the start left out, ties and deduplication), the purpose, a window chosen by a
  rule that does not look at its outcome, a count of the acquisitions before any chain (the denominator), a sampling fixed before if they are
  too many, the cover of every look, and the limits of CPU, memory and disk, with an incomplete output never validated as complete.
