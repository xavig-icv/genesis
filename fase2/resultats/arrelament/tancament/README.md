# The instrument, closed: the windows, the holder's need, the bytes moved, the class through a recombined hop, and the validators (exploratory)

*The note, written before computing (the exploration lane: `docs/disseny.md`); the run, what came out and the reading were added
after it (from "How the run went" on). Everything run for it before it went into git is in
`previ/`, with the SHA-256 of the code as git keeps it, the modules imported or re-exported from other folders included.*

## Where it comes from

At audit 49 (3 December 2026) both auditors reproduced the instrument decided by heredity (entry 32, `../herencia/`) and accepted it as
exploratory on its two windows, but for both it was **not yet ready** for the record of every acquisition of heredity in a window, nor for a
confirmatory series. Auditor 1 found two gaps in its new rules, and both auditors found the validator incomplete:
- **an earlier lineage's window is missed by one byte** (AUD-248): a window counts only if all its 16 bytes are among the bytes the holder
  gave, but the chain follows the same bytes hop after hop, and once one byte of a window falls out of them no later holder can give it
  whole. In entry 32's records, 196 of the 205 hops with a context have 15 of the window's 16 bytes among the bytes given, and 8 have 14;
- **a holder's whole state is followed without testing that it needs the bytes it gave** (AUD-249): in auditor 1's known-answer case J,
  bytes that do nothing in a holder heritable by R22 make R1 where received, and the chain gives R22's lineage. In the records it happens
  twice, both justified (the holder needs them: 0 of 200);
- **the validator** does not compare the state followed after a hop to the step's own cell with that step's saved state (AUD-250), nor the
  pilot's records against their SHA-256 (AU2-250);
- and two notes of auditor 1: a new replicator a heritable cell makes from its own bytes comes out inherited by definition (N-2, case K),
  and an end's class does not say whether the chain reached it through a recombined hop (N-3).

The three of us agreed on a short note that closes the instrument, tested on the test worlds d, A and B with R22 and on the two present
records, with no pilot branch (the synthesis of audit 49); then the budget on a real window, and then the record of every acquisition. On
3 December 2026 the owner chose it, with the paper's draft (task T-107: "Endavant amb l'esborrany de l'article i amb la nota que tanca
l'instrument").

## The questions

1. **The window rule** (AUD-248): of the rules "at least 16, 15, 14, 13 or 12 of a window's 16 bytes among the bytes given (or followed on
   a walk)", which one does the rule fixed below choose on the test worlds?
2. **The checks:** with the rule chosen, do all of the instrument's known-answer checks pass: entry 32's, and audit 49's (J and a
   counterpart where the holder needs the bytes, K, a window missing one byte, an end reached through a recombined hop), and does the
   validator reject every impossible record of audits 47 to 49 that has a counterpart in this record's form?
3. **Entry 32's two records, read again without running anything:** what do the test of need and the window rule at the holders change in
   their chains (ends, hops, and the appearances' classes)? And after each hop to the step's own cell at its point, is the next state the
   step's state before (AUD-250)?

## What changes, and what stays

The instrument (`cadena4.mjs`) imports from entry 32's `cadena3.mjs`, as they are, everything that does not change: the heredity test of a
set of bytes (32 trials at most, 16 to carry), the trace of a byte with no limit of transfers, the material of a step, the decision by
heredity (inherited, a birth, or assembled), and the choice of the holder (the first holder whose bytes alone carry the heredity, else a
cell with its points together, else the largest donor, the hop marked recombined). What changes:
- **The windows** (AUD-248): a window of a lineage detected before counts if at least `winMin` of its 16 bytes are among the bytes the
  holder gave, or, on a walk, among the bytes followed. The window itself must be in the state, exact, as before: what the rule loosens is
  how many of its bytes must have been given. `winMin` is chosen on the test worlds (`elige.mjs`, below); 16 is entry 32's.
- **The holder's need** (AUD-249): at a hop to a holder chosen by the heredity of the bytes it gave, those bytes are tested in its own state,
  as in entry 32; where they do not carry its heredity there, the holder's state without them (those bytes replaced by inert random bytes)
  is tested too. **If it still carries the holder's heredity, the holder does not need them:** the receiver's heredity was made at the copy,
  and the chain ends there, **'made at the copy'**, a class of its own, neither a birth nor a descendant (as 'assembled'). If it does not,
  they are part of the holder's replicator, and its whole state is followed, as before (7037's hop 15). The test is saved on the hop. At a
  cell with several points or a recombined hop the whole state is followed, as before (no one holder's bytes carry it alone).
- **The bytes moved within a cell** (N-2): the walk follows material, not arrangement, so a heritable cell that makes a new replicator by
  moving its own bytes is the same material: **inherited, by definition** (case K comes out older). A rule by arrangement would stop 7037's
  deletion too, which by heredity descends from the dominant group (auditor 1, audit 49). The number of the bytes followed that moved within
  the cell during a walk is saved at each stop and at the ends 'older' and 'earlier lineage' (`moved`), so the record says where that
  definition is at work.
- **The class through a recombined hop** (N-3): an end's class says how many recombined hops the chain went through (`endClass`): there the
  chain follows one parent among several.
- **The validator** (`valida2.mjs`, written apart, entry 32's with what audit 49 found missing): the list's SHA-256 as read; each pilot
  record's SHA-256 as read against the list (AU2-250: `pilotFacts` now hashes the text it reads), and the start capture's SHA-256 on a
  record's start line against the list's (the next step's records will carry it); after a hop to the step's own cell at its point, the
  next state followed must be that step's state before (AUD-250); the test of need, made again wherever the holder's state is known, and the
  end 'made at the copy'; the window rule, everywhere it looks for a window; `moved`. **Not made again, and said so:** the walk between two
  stops (that no stop was missed), and the state of a holder that is neither the step's partner nor its own cell: a re-run of the branch
  checks those. "Every decision made again" means every stop's decision.
- **The registry of `previ/`** (AU2-257): a final block's heading names the commit it is for.

## The instrument's checks (`prova2.mjs`)

Entry 32's checks (`../herencia/prova.mjs`), with this instrument, this validator and the rule of `tria.json`:
1. the heredity of a set of bytes (R1's 9 core positions and R22's 10 carry it, the others do not);
2. the rules with synthetic histories: entry 32's cases, and **n.** auditor 1's J (made at the copy) and a counterpart where the holder
   needs the bytes (R1 gives one of its two copy loops, each byte to its place and to its mirror: R1 is a palindrome around 36), **o.**
   auditor 1's K (older, with the bytes moved saved), **p.** a holder that gives 15 of a window's 16 bytes (an earlier lineage if the rule
   is 15 or less; the window noted as the holder's context if it is 16), **q.** an end reached through a recombined hop, said in its class;
3. the chains in entry 32's test worlds, with their known answers (the origin, or an end that bytes made since the window's start or a byte
   of the soup in place explain, 5 % of the chains at most), with the rule chosen;
4. the validator, with a synthetic record and impossible variants of it: entry 32's 92, and audit 49's (auditor 1's record of AUD-250,
   auditor 2's counterexample of AU2-250 made on a pilot record's text, a list or a capture that is not the note's, the test of need, made at
   the copy, the bytes moved, the window rule), and the records that can be (among them a holder that does not need the bytes it gave, and a
   recombined hop to the step's own cell);
5. the reading of an interval.

## The computation

From the note's commit, a clean copy, at low priority, in this order (`llanca.sh`, which stops at the first step that fails):
1. **the short test:** `elige.mjs --short` (8 chains a world, no `tria.json`): `elige-curta-sortida.txt`;
2. **the choice of the window rule:** `elige.mjs`: `elige-sortida.txt` and `tria.json`. The chains of the test worlds where a lineage is
   detected before (entry 32's d; auditor 1's A, three seeds; B with the variant and B with R22, five cases each; their seeds, those of entry
   32's checks) are made once with 16 of 16, and every look at a window is logged with the most bytes of a window among the bytes looked at.
   A looser rule changes nothing before its first look with that many bytes or more, where the chain would end as an earlier lineage: each
   rule's ends are known exactly from the one run;
3. **the checks:** `prova2.mjs`, every section, with the rule of `tria.json`: `prova-sortida.txt`;
4. **entry 32's records, read again:** `relectura.mjs`: `relectura-sortida.txt`.

**The data:** the test worlds the checks build, with their seeds (no seed of any plan); entry 32's two records (in git), read with entry 32's
validator; entry 31's list and the pilot's two records, read and checked against their SHA-256. No pilot branch is run, nothing is planted,
the simulator is not touched, and no data of an undecided series is used.

**The budget:** about 5 hours for the choice (14 test worlds; the short test took 21 minutes with 8 chains a world, and the full one makes
150) and 3 for the checks; minutes for the rest: 8 to 9 hours in all. Two days at most.

## The rule of the choice (fixed before)

Among the rules under which **no chain of A, of B with the variant or of B with R22 ends at the earlier lineage** (those carriers do not
descend from it: it is their known answer), the one under which **the fewest chains of d end at the replicator's planting** (the lineage
missed: in entry 32, 3 of 150, which only the origin rule gave back to it); a tie, **the larger number** (the stricter rule). If no rule
passes, 16 stays, and AUD-248 is not closed by a count of bytes.

## What would change my mind (the reading, fixed before)

- **The choice:** as the rule above gives it, said with its numbers: "the window rule of N of 16 keeps every chain of A and B away from the
  earlier lineage and leaves k of d's chains at the planting". If no rule passes: "a count of bytes does not close AUD-248", and the note says
  what the worlds show.
- **The checks:** if any check fails, the instrument is not ready, `relectura.mjs` is not run, and the failure is reported.
- **The records:** if entry 32's records are not valid by its validator, or the list or a pilot record does not have its SHA-256, nothing
  is read from them.
- **What the rules change on the records:** each chain whose end changes is listed, with the reason (the holder does not need the bytes;
  or a window with N bytes or more among the bytes given), and the appearances' classes before and after, as they come. If none changes:
  "with this note's rules at the holders, no end of entry 32's two records changes". **7037:** if its chain's end does not change, "7037's
  answer stands with the closed instrument at its holders"; if it does, said as it is.
- **AUD-250 on the records:** the hops to the step's own cell at its point, and how many have the step's state before as the next state, as
  they come.
- **Ready?** If the rule is chosen and every check passes, "the instrument is closed for what audit 49 found, at the holders; the walk's
  windows and the bytes moved are exercised by the next step's runs" (the records cannot show them). The record of every acquisition starts
  with its budget on one real window. Nothing here makes the instrument ready for a confirmatory series.

## What it is not

Exploratory. The checks calibrate the instrument on planted genealogies and synthetic histories: a known answer exists only where the test
made it, and some come from the instrument's own definitions ('assembled', 'made at the copy', K's material). The window rule counts bytes
of an exact window present in the holder's state: a marker of continuity, not a genealogy of the whole program. The test of need is made at
hops to a holder chosen by the heredity of its bytes, not at a cell or a recombined hop. The re-reading of entry 32's records sees the
holders' states, not the states inside a walk, so a walk could end sooner with a looser rule than the re-reading says; and it cannot count
the bytes moved. Two windows are not a population, and nothing here classifies the 55 appearances again. Not where maturation acts
(AUD-184 = AU2-151).

## What the runs before the note found (`previ/`)

- **Before `previ/` existed:** `node --check` of the scripts, and one import of `valida2.mjs` to list its exports (no computation).
- **prova-1** (`prova2.mjs --without-worlds --winmin 16`, 72 s, exit code 0): every check passes, the new ones included (J: made at the
  copy; its counterpart: needed, the whole state followed; K: older, 30 bytes moved; the window missing one byte with the rule of 16: not an
  earlier lineage, noted as the holder's context; the class through a recombined hop), and 112 of 112 impossible records rejected. After it,
  `elige.mjs` got its short mode and `relectura.mjs` a `--winmin` for the runs before the note; `prova2.mjs` did not change.
- **elige-1** (`elige.mjs --short`, 21 min, exit code 0): the code runs through the 14 worlds (two of B have no carrier at epoch 300, as in
  entry 32); with 8 chains a world no rule changes any end (all 8 of d at the earlier lineage, none of A or B), so the short test chooses 16.
  It writes no `tria.json`. It is a test of the code, not the choice: entry 32's full run had 3 of d's 150 chains at the planting.
- **prova-2** (after the computation stopped, outside the planned steps; `prova2.mjs --without-worlds`, 74 s, exit code 0, on 4 December
  2026 at 09.52): with the one impossible record built from the window rule (below, "How the run went"), every check passes and 112 of 112
  impossible records are rejected. Its code line says `7c73156f+canvis`: the correction was not yet committed; `registre.txt` has the
  SHA-256 of the code as run and, in its final block, as it went into the correction's commit (`8b407d68`).

## How the run went

- **The short test and the choice** (`llanca.sh` from the note's commit, `81d66481`, at low priority, 4 December 2026): the short test from
  00.02 to 00.30 and the choice from 00.30 to 02.17 (6,442 s), each with exit code 0 and an empty stderr; `tria.json`, the rule of 15 of
  16.
- **The checks stopped the computation** (05.11, exit code 1, `prova-sortida.txt` as it came out): every check passed but one of §4, "an
  earlier lineage on a walk whose window lies outside the bytes followed", which the validator accepted, so 111 of 112 impossible records
  were rejected ("1 checks FAILED"). By the note's rule, `relectura.mjs` was not run, and the launcher stopped (`llanca.log`). The outputs
  went into git before anything else was read (`7c73156`).
- **Why** (after the note, outside the planned steps): reading the failing check and how `prova2.mjs` builds it. That impossible record
  was written by hand for the rule of 16: its walk held 15 of every 16 bytes (the mask `7fff…`), impossible with a rule of 16, but possible
  with 15, the rule chosen, so the validator rightly accepted it. **An error in a check's construction,** not in the instrument nor in the
  validator: the record must be impossible under the rule in use. It is now built from the rule (`T - 1` of every 16 bytes, impossible
  under any rule). The other variant of the case, a window with fewer bytes than any rule asks (12), was right for rules 13 to 16 and did not
  change. **prova-2** (above) passed. Only `prova2.mjs` changed (`8b407d68`, with `llanca-2.sh`): the instrument (`cadena4.mjs`), the
  validator (`valida2.mjs`), the choice (`tria.json`) and the test worlds did not.
- **Steps 3 and 4 again,** from the correction's commit with `llanca-2.sh` (09.54 to 12.53; `llanca-2.log`):
  - **the checks** (`prova-sortida-2.txt`, exit code 0, empty stderr, 10,656 s): every check passes. Apart from the code line and the
    times, the only difference from the first output is the check corrected (112 of 112);
  - **the re-reading** (`relectura-sortida.txt`, exit code 0, empty stderr, 32 s).

  Both went into git before they were read (`a71a2e3`). The first outputs stay as they came.

## What came out

**The choice** (`elige-sortida.txt`, `tria.json`):
- **No rule sends a chain of A or B to the earlier lineage:** 0 of their 1,228 chains, under 16, 15, 14, 13 or 12 of 16. A has 450 chains,
  B with the variant 178 and B with R22 600; two cases of B have no carrier at epoch 300, as in entry 32.
- **The rule of 16 leaves 3 of d's 150 chains at the planting** (147 at the earlier lineage). From 15 down to 12, all 150 reach the earlier
  lineage.
- **The rule chosen,** by the rule fixed before: 15 of 16 (a tie with 14, 13 and 12, so the larger number).

**The checks** (`prova-sortida-2.txt`): every check passes.
- **Audit 49's new cases:**
  - **J:** made at the copy;
  - **its counterpart:** needed, the whole state followed;
  - **K:** older, with 30 bytes moved saved;
  - **the window missing one byte:** with the rule of 15, an earlier lineage of the bytes given;
  - **the end through a recombined hop:** says so.
- **The test worlds give their known answers,** each within its stated allowance (1 chain of 150 at most explained by bytes made since the
  window's start or a byte of the soup in place). Every chain of B with R22 ends at the writing.
- **The validator** rejects 112 of 112 impossible records, among them auditor 2's counterexample of AU2-250.

**Entry 32's two records, read again** (`relectura-sortida.txt`):
- **Valid by entry 32's validator,** with the list's and the pilot records' SHA-256: 11 chains.
- **AUD-250:** 8 hops to the step's own cell at its point; at all 8 the next state is the step's state before.
- **The test of need,** made at 2 holders: both need the bytes they gave.
- **6 of the 11 chains change their end, all in 7014 and all by the window rule** (15 of a window's 16 bytes among the bytes given):
  - five still end at an earlier lineage, but reach it sooner, at another holder, with fewer recombined hops;
  - one reference cell (9000:6, cell 28615) went from a birth after 65 hops to an earlier lineage after 1.

  The hops go from 358 to 156.
- **The appearances' classes do not change:** 7014's 9000:2 and 9000:7, and 7037's 11000:1, all three earlier lineage. **7037's chain's
  end does not change.**

## The reading, by the rules fixed in the note

- **The choice:** "the window rule of 15 of 16 keeps every chain of A and B away from the earlier lineage and leaves 0 of d's chains at the
  planting".
- **The checks:** in the first run one check failed, and by the rule fixed before, the instrument was then "not ready" and the records were
  not read. The failure was in how one impossible record was built (impossible only under the rule of 16), not in the instrument or the
  validator. Corrected, declared and run again, every check passes. **Whether that correction is acceptable is for the next audit to
  judge,** as with entry 32's validator.
- **The records:** valid, with their SHA-256: read.
- **What the rules change on the records:** the six chains above, all by the window rule; none by the test of need (the two holders tested
  need their bytes). The appearances' classes do not change, and **"7037's answer stands with the closed instrument at its holders"**.
- **AUD-250 on the records:** 8 of 8.
- **Ready?** The rule is chosen and, after the declared correction of one check, every check passes: **"the instrument is closed for what
  audit 49 found, at the holders; the walk's windows and the bytes moved are exercised by the next step's runs"**. The record of every
  acquisition starts with its budget on one real window. **Nothing here makes the instrument ready for a confirmatory series.**

## What next

Audit 50 reviewed this note with the paper's draft: both auditors accept the correction of the check as done and the re-reading as
exploratory, and both found that the count of the bytes moved and the validator disagree (below). Before the budget of the record of every
acquisition on one real window, a short note fixes the counter, the earlier lineage end's fields and the checks that depend on the rule,
with boundary cases, and makes entry 32's two records again with `cadena4.mjs`, validated by `valida2.mjs` (the first real records of the
new form). The owner chooses. Nothing more is computed until then.

## Corrections after audit 50 (7 December 2026)

Both auditors reproduced the note and neither asks for anything to be computed again or planted. Auditor 1 ran `prova2.mjs` without the
test worlds with the rule chosen and with 16, 14, 13 and 12, `relectura.mjs`, `elige.mjs` and `prova2.mjs` in full, and `npm test` on
`main` and both branches; read `cadena4.mjs`, `valida2.mjs` and `elige.mjs`; compared the re-reading with their own estimate of audit 49,
made with code of their own before the note existed (chain by chain the same: the 6 ends that change, their hops, 156 instead of 358); and
made a synthetic history for `moved`. Auditor 2 checked both zips (21,339 and 33 files), ran `relectura.mjs`, `prova2.mjs` without the test
worlds and `npm test`, checked the final blocks of `previ/` against git (33 and 34 of 34, AU2-257 satisfied), and ran negative cases and a
synthetic history of their own. Claude ran every script of both again from a clean clone: the same. **The correction of the check is
accepted as done** (both: the rule fixed before was kept, the first run stopped and the records were not read, and only a record of the
checks changed), **and no new note is needed to read the records.** The outputs do not change; "What next" is the corrected text, and what
the note fixed before computing is as it was, read with what follows.
- **The bytes moved** (AUD-253 = AU2-259, open): `moved` counts moves, not bytes (`cadena4.mjs`, line 102: a followed byte that moves at two
  steps counts twice), while this README calls it "the number of the bytes followed that moved within the cell", and `valida2.mjs`
  (line 135) rejects a stop with more than the bytes followed. In synthetic histories a valid record is rejected: 78 with 64 bytes followed
  (two bytes moved 39 times; auditor 1) and 124 (62 bytes moved twice; auditor 2). Case K moves 30 bytes in one step and could not show it.
  No record of this form has been validated yet: the re-reading does not compute `moved`. Fixed before the code is used again, with the
  case in `prova2.mjs` and a producer-to-validator test of repeated moves.
- **The earlier lineage end's fields** (AU2-260, open): the validator checks the window's bits, not `at` and `cover`, nor `moved = 0` at an
  end in the bytes given; an impossible offset, a false cover, a missing `at` and a `moved` of 1 there all pass (auditor 2). They can be
  computed from the fields the record has: fixed with the above.
- **The checks still depend on the rule** (AUD-254, open): the case's other impossible record, 12 bytes followed in all, was right for rules
  13 to 16, as the note said, but the choice could give 12: with `--winmin 12`, 111 of 112 impossible records are rejected (with 16, 14 and
  13, every check passes; auditor 1). Built from the rule with the above. The runs before the note used the rule of 16 only; five short
  runs, one per rule, would have found both records before computing. **From now on, when a note chooses a parameter in its run, its checks
  are run before the note with every value the choice can give.**
- **A and B do not tell the rules apart** (auditor 1's N-2, and auditor 2): under every rule from 16 to 12, none of the 1,228 chains of A and
  B ends at the earlier lineage, so the choice of 15 rests on d's 3 chains and on the tie-break (the larger number). The 1,228 chains are
  not independent (heads of one world share a genealogy). The marker is a window matched exactly with 15 of its positions followed: not
  15-of-16 identity, nor a certificate of a whole replicator's origin. The next note prints the distribution of `cover` in the control
  worlds.
- **"The instrument is closed"** is said with its scope only: **"the corrections at the holders are made (AUD-248, AUD-249, AUD-250,
  AU2-250, N-2 and N-3, with their limits); the count of the bytes moved and the earlier lineage end's fields are not (AUD-253 = AU2-259,
  AU2-260)"**. The note's title is read that way. Never "closed" alone, nor "ready".
- **"Made at the copy"** is an operational class, like "assembled": never counted with the births or the descendants (auditor 1's N-5); it
  does not mean that no inherited material is there.
- **The runs before the note** say "looked at the pilot or a series: no", but `prova2.mjs` and `elige.mjs` read entry 32's record of 7037
  (`../herencia/registres/7037-shuffle-all-natural.jsonl.gz`, already audited) to take R22 from it (auditor 2). It is named here; the
  register stays as it was written.
- **The second run's outputs** went into git 27 hours after they were made (the first's, four and a half). Git cannot show that they were
  not read before; both auditors' runs reproduce them. Next time, the commit as soon as the run ends (auditor 1's N-4).
- **AU2-250's check of the start capture** compares the SHA-256 on the record's first line with the list's, not the file's bytes: the next
  run checks the bytes of each file as it reads them (auditor 2).
