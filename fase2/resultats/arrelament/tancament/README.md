# The instrument, closed: the windows, the holder's need, the bytes moved, the class through a recombined hop, and the validators (exploratory)

*The note, written before computing (the exploration lane: `docs/disseny.md`). Everything run for it before it went into git is in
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
