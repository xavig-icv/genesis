# The counter: the bytes moved, an earlier lineage's fields, the checks under every rule, and entry 32's two windows made again (exploratory)

*The note, written before computing (the exploration lane: `docs/disseny.md`); the run, what came out and the reading are added after it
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
