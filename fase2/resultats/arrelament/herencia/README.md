# The instrument, decided by heredity: the decisions, the holders and the windows by the bytes that carry heredity, and the validator (exploratory)

**The note, written before computing** (2 December 2026). The exploration lane (`docs/disseny.md`, 11-11-2026, with the practice agreed by
the three at audit 46): this note goes into git before anything is run on the pilot's branches, from a clean commit; the scripts and their
outputs as they come out; everything run before it, and after it outside the planned steps, in `previ/`, with its output, stderr, exit code,
times, whether it looked at anything of the pilot, and the SHA-256 of the code as git keeps it, every module the note imports or re-exports
from other folders included (`previ/executa.sh`, `previ/moduls.mjs`, which now follows `export … from` too: AUD-246); one audit round
afterwards. The owner chose this step on 2-12-2026 ("endavant amb la nota que corregeix l'instrument", T-103), after audit 48: one short
note with the three corrections both auditors asked for, tested with the cases of both, with no pilot branch to test it, and with its cost
measured on one or two real windows; then, in a later step, the record of every acquisition of heredity in a window.

**Done** (3 December 2026): every check passes; the two real windows ran in 37 minutes; the first analysis was refused by an error of the
validator, found and corrected before anything was read (below, "How the run went"); then the cost, about entry 31's, and on 7037 the walk
goes past the step where entry 31's rule found a birth by renewal, as auditor 1's functional test predicted ("What came out", "The
reading"). Exploratory.

## Where it comes from

Entry 31 (`../regla-corregida/`) corrected the chain's rule after audit 47 and ran the 55 failed appearances of the pilot's part B again
with it. Both auditors reproduced it at audit 48 and accept it as exploratory; for both, the instrument is not ready for a confirmatory
series. They found:
- **the rule counts material, and heredity sits in about 10 bytes** (AUD-245, auditor 1): at each acquisition and renewal it said
  inherited if 32 bytes or more came from heritable holders, but the Phase 1 replicator of the tests is heritable with 9 positions and
  7037's with 10, so it errs both ways (a payload renewed in a heritable cell, or a core alone received from a heritable partner, came out
  births; a new core with an inherited payload came out inherited). 7037's birth by renewal, the one exception to the order of detection,
  keeps the core its cell had (200 of 200 with the 42 bytes that entered replaced, 0 of 200 with the 22 inherited ones replaced);
- **"earlier lineage" was a window in the holder's whole state** (AU2-244, auditor 2), not necessarily in the bytes it gave;
- **one path, the largest donor's** (AU2-245, auditor 2; auditor 1's N-1): at 17 hops the cell the chain moved to gave fewer than 32 bytes;
- **the validator accepted impossible records** that are not in the data (AUD-247 = AU2-246: auditor 1's 9, auditor 2's 5, the order of
  the holders), and the analysis would have printed "contains 1" for an interval wholly below 1 (AU2-249);
- '+' and '-' in a heritable cell were not looked at (auditor 1's N-2); the projection from one branch, and the memory, which was not the
  peak (auditor 1's N-4); and a re-exported module missing from `previ/` (AUD-246).

All three agreed that the instrument is corrected before it is used again, and that the step after is the record of every acquisition of
heredity in a window. The two proposals do not contradict each other: auditor 1's changes the decision (by heredity: the census's test with
the bytes of each origin alone), auditor 2's the windows, the donors and the validator. Both need the positions each byte comes from.

## The questions

1. Does the corrected instrument give the known answers: entry 31's cases (with the answer the decision by heredity gives, each change said
   and why), auditor 1's cases of audit 48 (a payload renewed, a core acquired, the case "e", the inverse), auditor 2's (a window only in
   what the holder did not give, a minority donor, a recombination, a donor at two points, a one-byte innovation, the cap of hops),
   and the chains in test worlds (entry 31's, auditor 1's A and B, and B with 7037's replicator written instead of the variant)?
2. Does the validator fail closed on every impossible case of audits 47 and 48 that has a counterpart in this record's form?
3. What does the corrected instrument cost on two real windows of the pilot (the time, the census tests, the peak memory), against entry
   31's rule on the same branches?
4. On 7037's appearance (11000:1): does the walk go past the step where entry 31's rule found a birth by renewal (cell 87124, the
   interaction of epoch 10,951), as auditor 1's functional test predicts, and where does the chain end?

## What changes, and what stays

**What stays** (entry 31's): the world (`../regla-corregida/mon2.mjs`, as it is, with every record's own check and the replays that must
end in their checkpoints); "heritable" as the inert census's test, with its three conditions; the list of the 55 appearances
(`../regla-corregida/llista.json`, as it is); the time points; each byte traced back with no limit to a heritable holder, its creation, or
the window's start; holders as cells at points; the class of an appearance and the origin rule
(`../esdeveniments/cadena.mjs`, as it is).

**The heredity of a set of bytes** (`carries`, `cadena3.mjs`): a state with only those bytes kept, the others replaced by inert bytes (no
instruction: `fase2/inert.js`) drawn at random, tested with the census's test; up to 32 trials, stopping as soon as the answer is known: the
set **carries** the state's heredity if 16 trials are heritable, not if 17 are not. The random bytes come from a generator seeded by the
state and the positions kept (FNV-1a), so the same test gives the same trials wherever and whenever it is made, and the validator makes
every one again. Inert bytes, as auditor 1 did at audit 48: uniform bytes can bring instructions of their own.

**The walk** follows the 64 bytes of the state it starts from (an appearance's cell at its census, or a holder) back through the cell's
history, as entry 31's: a byte copied from the partner at an interaction leaves the cell's own (it entered there); a byte a mutation
writes leaves (made there); and, new, **a byte '+' and '-' leave with a value its source did not have leaves too** (made there; auditor 1's
N-2). **Copies are followed, not values:** a byte copied from elsewhere is other material even when it equals the one it replaced (the test
worlds write variants whose core equals the replicator's, and auditor 1's B relies on that writing being seen). The walk goes on while the
cell's state is heritable and **the bytes still its own carry the heredity of the state it follows** (tested whenever they change). It
stops at **an acquisition** (the state before the step is not heritable) or at **a renewal** (it is, but the bytes still the cell's own no
longer carry that heredity). Entry 31's renewal (more than half the bytes entered) is gone: a payload renewed with the core kept no longer
stops the walk, and a core replaced with fewer than 32 bytes now does.

**The positions followed** (new since the fourth run of the checks, prova-4): at an appearance's cell, all 64; at a holder chosen by the
heredity of its bytes alone, **the bytes it gave** (if they carry its heredity in its state: below). There the walk tests whether those of them still the cell's own carry the heredity, and
the decision at the stop is of those bytes only (the others are not traced). At a cell chosen with its points together, or after a
recombined hop, the holder's whole state, as before (no one holder's bytes carry it alone). Following a holder's whole state took chains of
a test world to the wrong lineage: a holder that gave R22's core and held the replicator's besides was followed by the replicator's (prova-4;
diag-5: 132 of the 150 cells followed carry their heredity with R22's bytes alone, none with R1's). **The bytes a holder gave are tested
first in its own state**, where its walk starts, and the test is saved on the hop (new since the eighth run, prova-8): they carried the
heredity where they were received, but a copy can move them, and in the holder's arrangement they may not be its replicator (diag-6: six
chains of four test worlds, 16 trials of 16 where received, 0 to 2 there). Where they carry it there, the chain follows them; where they
do not, the holder's whole state. The record saves the positions followed at each step.

**The decision at the stop:** every byte traced back; two groups, the bytes from heritable holders and the new ones (made by a mutation or
by '+' and '-', or at the window's start in a cell that was not heritable). **Inherited** if the first group carries the heredity of the
state followed; else **a birth** if the second does; else **assembled**: the heredity needs both together (auditor 1's «muntada», a class of
its own: neither a birth nor a descendant). An assembled step ends the chain. Inherited material and a byte made in the cell can be
assembled this way: a copy that missed a core byte completed by a mutation, a mutation that writes a byte a variant needs, a byte '+' or
'-' made that a variant needs (in the test worlds with no mutations too: the first run of the checks found them). The record saves the new
bytes in three parts, each with its positions: from the window's start, made by a mutation, made by '+' and '-'.

**The move** (inherited): to the first holder, in the holders' order (the bytes given; then the later point, 'I' before 'M', the lower
cell), **whose bytes alone carry the heredity**; if none does, to the first cell with two points or more whose points together carry it, at
its point that gave most; if none does, the heredity was carried only by several holders together: the chain goes on along the holder that
gave most and **the hop is marked recombined** (one path among several parents, the dominant donor's: AU2-245). The tests made are saved
with the hop.

**The windows** (AU2-244): at the holder the chain moves to, a window of a lineage detected before is looked for **in the bytes the holder
gave** (end 'earlier lineage', where 'given'); if it is only in the holder's state, outside them, it is **noted on the hop as the holder's
context** (the carrier bits and the holder's state) **and the chain goes on**: a window in a holder's state is not a transmission
(AU2-244), and as an end (until prova-4) it sent chains of a test world to a lineage they do not descend from; on a walk, in the bytes
followed that were passed on toward the head (the head's walk: all 64), where 'walk'. Each holder's positions are saved, in the state
followed and in its own.

**The cap of hops:** 4,096 (entry 31: 64), a guard. Every copy that replaces a core is now a hop, and a hop moves back one phase at least
(two per epoch): the list's longest window, 1,250 epochs, cannot reach it. With entry 31's 64, chains of a fast replicator stopped at the cap
within 150 epochs (the first run of the checks: B with R22).

**Not kept:** entry 31's threshold of 32 bytes and its sensitivity within 2 transfers (with a decision by heredity they have no
counterpart); the most transfers on any byte's way is still saved, and the validator checks it against the distance of each holder.

**The validator** (`valida.mjs`) fails closed, and makes every decision again with the census's test and the heredity test: the test of the
bytes followed still the cell's own at a renewal (it must not carry), the two groups' tests and the class, the move with its tests, the
window in the bytes given; the positions followed (all at the head and after a hop to a cell or a recombined one; after a hop to a
holder, the bytes it gave if they carry its heredity in its state, by the test saved on the hop, made again wherever that state is known,
else all), and a renewal only with a byte followed that entered; and, wherever the holder's state is known, its context (noted when a window is outside the bytes given, and only then; no chain
goes on past a window in the bytes given). And it checks, for every case of audits 47 and 48 that has a counterpart here: the counts and
the groups (of the positions followed), and the new bytes' three parts (each its count, none overlapping, together the new bytes); every holder in the window and before the walk's start, never at (w0, 'M'), in the full order of the holders, with its positions,
none giving a byte another gave; a holder after the step's point only with bytes that entered during the walk; at a renewal, the cell
itself at its stop holding exactly the bytes followed still its own, and at an acquisition, not holding any; a holder no farther than its transfers
can reach; the partner another cell of the world, within the pairing radius, and heritable at the step when it is a holder; one to 64 bytes
mutated at a mutation step; the state followed the head's program, or the state of the partner the hop before moved to; the cap (a decided
end past it, an unresolved one before, or at another cell than the last hop's); the Node version on the start line.

**The reading of an interval** (AU2-249): "above 1", "below 1", "contains 1" or "not computable" (`comu.mjs`, `readInterval`), with its
tests. This note computes no interval; the next one that does uses it.

## The instrument's checks, before it is used (`prova.mjs`)

1. **The heredity of a set of bytes:** R1's 9 core positions (auditor 1's) carry its heredity and the other 55 do not; the same for 7037's
   replicator (R22, the state entry 31's record keeps) and its 10; the same test in another instance and order gives the same trials.
2. **The rules, with synthetic histories**, each with its known answer: a copy of a heritable partner (inherited, to it); a broken copy
   repaired by '+' (a birth); a loss by mutation repaired by '+' (assembled; entry 31: inherited); the transfers counted as written; the
   case "e", 31 to 33 identical bytes from a partner not heritable since the window's start (assembled for all three: the core of the
   cell's heredity is split between bytes it had and bytes copied from that partner, and copies are followed, not values; entry 31: older,
   older, a birth by renewal); a replacement by identical bytes from a heritable partner (to it); another replicator written in three
   steps (to the partner at the step whose bytes carry the new heredity; entry 31: the point that gave most); auditor 1's payload renewed
   and core acquired, with R1 and R22 (older, and inherited to the partner; entry 31: births), and the inverse (a birth; entry 31:
   inherited); a copy completed by a mutation (assembled), and a mutation of a core byte that keeps the heredity where an inert byte works
   there too (older; the case where the variant needs the byte written cannot be built with R1 or R22, and is said, not checked); a recombination (two donors, each with part of the core: marked recombined), a minority donor (the
   9 core bytes after 30 and 25 of payload: to it), a donor at two points (the cell); a window only in what the holder did not give (noted
   as its context, and the chain goes on) and in what it gave (given), and on a walk; a chimera holder that gave only R22's core, made there
   by a mutation, and holds R1's, heritable since the window's start (a birth at that mutation, not R1's lineage: prova-4); a line of 4,096
   copies (older) and of 4,097 (unresolved at the last hop); the class and the origin rule.
3. **The chains in test worlds** whose genealogy is known by construction, as entry 31's (one planting; two far apart; before the window;
   an earlier lineage; a loss and a re-acquisition; a repair in place; the variant beside the replicator; the origin rule; with mutations;
   auditor 1's A and B; two plantings side by side), and auditor 1's B with R22 written instead of the variant (a core that is not R1's).
   **The known answer of each world:** its origin, or an end where bytes made since the window's start by '+' and '-' or by a mutation,
   never in a heritable cell, complete the heredity (the bytes from heritable holders with them carry it; with those from the window's
   start, not), or a byte of the soup in place completes it (the cell's own since the window's start, at the same position with the same
   value, never moved between cells, in a cell not heritable until the stop), 5 % of the chains at most. The first run of the checks found
   the first kind in the worlds with no mutations (1 chain in 150, or none, in each world): '+' and '-' make bytes there too, and entry
   31's known answers had not counted them; the fourth, the second (copies of R1 that missed a core byte where the cell's own byte had the
   value needed). In the world where the replicator is a lineage detected before, a chain that follows fewer bytes than a window back to the
   planting ends there, the lineage's origin, which the origin rule gives to the lineage: that is its known answer too.
4. **The validator fails closed**, with a synthetic record (a stand-in census's test, heritable when the first two bytes are 1 and 2) and
   every impossible variant above; and accepts what can be (a holder after the step's point with bytes that entered during the walk, one
   cell at two points, the step's own cell before a later interaction, a holder with a lineage detected before in its context, a birth at a
   holder of the bytes it gave, a holder whose bytes given do not carry its heredity in its state and whose whole state is followed).
5. **The reading of an interval**, with [0.2, 0.8], [0.8, 1.2], [1.2, 2], none, [1, 1] and [NaN, 2].

## What the runs before the note found (`previ/`)

Everything run for this note before it, with its output, stderr, exit code, times and the SHA-256 of the code as git keeps it and as it was
in the working copy (`previ/registre.txt`; `previ/executa.sh`). No branch of the pilot; `prova.mjs` reads one thing of entry 31's record of
7037, the state R22, as auditor 1 took it at audit 48 (prova-1's line says it looked at nothing: from prova-2 on, the lines say so).

- **prova-1** (the checks, 2 h 13 min, stopped by the heap's limit, exit code 134). §1 passed. §2 passed but for one case, a construction
  error of mine: a mutation of R1's byte 28 (to 0) was to be one the variant needs (assembled), and the instrument said older; there an
  inert byte works too (the variant does not need the byte written), so older is right. The case now looks for both kinds (edited while
  the run went on: Node had loaded the file, and the run is the code whose SHA-256 the register keeps). §3 found three things:
  - **ends 'assembled' in the worlds with no mutations,** 1 or 2 chains of 150 in five worlds (a, b, c, g and B's control), none in
    the others: looked at in diag-1;
  - **9 of 150 chains unresolved at entry 31's cap of 64 hops** in B with R22 beside the replicator: every copy of a replicator that
    replaces a core is a hop now, and a fast one makes more than 64 in 150 epochs. The cap is now 4,096, a guard (above);
  - **auditor 1's A with mutations** had ends where a mutation, or '+' and '-', made a byte the heredity needs: assembled, as the rule
    says; entry 31's known answer (every chain at the planting) had not counted them.
  It then ran out of memory in world j (the last): looked at in diag-2.
- **diag-1** (`diag.mjs`, 20 s): the two first such ends, world a's cell 722 and world b's cell 8103, rebuilt. In a, the heredity of the
  state followed (most of it a copy of R1 shifted by four positions) needs byte 61, which '-' made at the acquisition (61 to 60): with it,
  the bytes from heritable holders carry it; without it, neither they nor the new bytes do. In b, the new bytes are 12 bytes '+' and '-' made, and the bytes
  from heritable holders carry the heredity with any one of eight of them. **'+' and '-' make bytes in the worlds with no mutations too,**
  and an assembly there is the rule's answer: the known answer of each world is now its origin, or an end where bytes made since the
  window's start, by '+' and '-' or by a mutation, complete the heredity, 5 % of the chains at most (above). To check it, the record saves
  the new bytes in three parts (from the window's start, made by a mutation, made by '+' and '-'), and the validator checks them.
- **diag-2** (`diag.mjs memory`, 15 min): two worlds with 150 chains each, as `prova.mjs` follows them: 600 to 700 MB at most each; after
  both and a collection, 12 MB. Nothing stays from one world to the next there; in `prova.mjs`, each world's history was kept in its result
  (the likely cause of prova-1's 4 GB). `testChains` no longer returns it, and clears the history and the caches after each world (the
  census's test of states now has a clear(): `createHeritability` is in `cadena3.mjs`, the same test as entry 30's; `cadenes.mjs` clears it
  after each census too).
- **prova-2** (stopped by me after §2, 1 min 11 s; exit code 127, as the shell reports it): §1 and §2 passed; R1 has no core byte that a
  mutation can change, keeping the heredity, where the variant needs the byte written. Stopped to look for it in R22's core too, rather than
  run §3 for nothing.
- **prova-3** (stopped by me after §2, 1 min 33 s): neither has one (no other value at any of their core bytes keeps the heredity and is
  needed there). That case cannot be built with these replicators: said, not checked; its counterpart by acquisition is built.
- **prova-4** (2 h 55 min, exit code 1): §1, §2, §4 and §5 passed (the cap at 4,096 and 4,097 too; case i said, not checked); in §3, 3
  checks of 40 failed:
  - **g and j** (the variant beside the replicator; two plantings side by side): one chain of 150 each ended 'assembled', and the bytes
    made since the window's start did not explain it;
  - **B with R22 written at 36 cells far**: 85 of the 150 chains of R22's carriers ended at an earlier lineage of a holder's context, the
    replicator's.
- **diag-3** (`diag.mjs prova4`, 1 min 41 s): the three worlds built again. In g and j, the byte the heredity needs is the cell's own,
  traced to the window's start, with the value a copy of R1 that missed it needed (in g, 44 at position 15: R1's byte 48 in the copy's
  mirrored alignment; in j, 91 at position 12): a byte of the soup in place. Its check that the cell was never heritable before took one point too many
  (the state after the step, heritable). In B, the three chains looked at end at one holder (cell 2206 at 188) whose state holds windows
  of R1 outside the bytes it gave. While it ran, the context stopped being an end in `cadena3.mjs` (Node had loaded the file: the run is
  the code its register line keeps).
- **diag-4** (the same, 1 min 41 s, with the points right and the context noted, not an end): in g and j the cells were never heritable
  until the stop, and the byte stayed in place with its value: the soup's. **The known answer of the test worlds now counts these ends
  too** (above), checked from the states while the history is there (`soupByte`). In B, the three chains still reach the replicator, one
  hop later, in the bytes a holder gave (cell 2269 at 187).
- **diag-5** (`diag.mjs heads`, 16 s): what carries the heredity of the 150 cells followed in B with R22 far: R22's bytes alone in 132
  (by the best alignment, forwards or mirrored, of each replicator), R1's in none, neither alone in 18. The cells are R22's; the chains
  were wrong: at a holder they followed its whole state, which R1's core kept heritable when R22's bytes were set aside. **At a holder
  chosen by the heredity of its bytes, the chain now follows those bytes** (above), and §2 has the case (a chimera holder).
- **prova-5** (`prova.mjs --without-worlds`, an option for these runs: §1, §2, §4 and §5; 1 min 8 s, exit code 1): one check failed, the
  validator's "what can be": three cases still ended at an earlier lineage of a holder's context. They now go on to the window's start.
- **prova-6** (the same, 1 min 7 s): every check passes.
- **prova-7** (the same, with the chimera holder, 1 min 9 s): every check passes.
- **prova-8** (the checks with the test worlds, 2 h 55 min, exit code 1): §1, §2, §4 and §5 passed; in §3, g, j and d passed with the
  known answers above, and no chain of R22's carriers reaches the replicator any more (B with R22 written at 36 cells far: 149 births at
  the writing). 7 checks failed, 14 chains in all: in a (1), h (2), the variant's control in B (1) and four of the five B with R22 (4, 2,
  1 and 3), a chain ended 'assembled' at a holder, by a renewal at the holder's first step.
- **diag-6** (`diag.mjs holders`, 1 min 38 s): six of those chains followed again (a, both of h, the variant's control, two of B with R22
  beside). Each ends at a holder that is heritable, by a renewal **with no byte entered**: the bytes it gave carried the heredity where
  they were received (16 of 16 trials, or 16 of 17) and do not in the holder's own state (0 of 17, or 2 of 19); their positions there are
  not the receiver's (the copy moved them). **At a holder, the bytes it gave are now tested in its state first, and the chain follows its
  whole state where they do not carry its heredity there** (above); the validator makes the test again, and rejects a renewal with no
  byte followed entered. While it ran, `cadena3.mjs` changed (Node had loaded the file: the run is the code its register line keeps).
- **prova-9** (`prova.mjs --without-worlds`, with the test at the holder, 1 min 10 s): every check passes; 91 of 91 impossible records
  rejected.
- **prova-10** (the checks with the test worlds, with the test at the holder, 2 h 56 min, exit code 0): every check passes. The seven of
  prova-8 end at their known answers: a, h, the variant's control in B and the B with R22 (each chain at the planting or at the writing,
  none at the earlier lineage; in a and h, 1 of 150 assembled where bytes made by a mutation or by '+' and '-' complete the heredity, within
  the 5 %); g, j and d as in prova-8; 91 of 91 impossible records rejected.

## The run: two real windows

- **The branches:** `7014-continue-natural`, the branch of entries 30 and 31's short tests, so the cost compares (entry 31: 2,224 s
  alone, 3,061 s in its full run at 6 at a time; entry 30: 4,524 s alone); and `7037-shuffle-all-natural`, the branch of the birth by
  renewal (entry 31: 3,758 s at 6 at a time). The list and the start captures are entry 31's; the captures are copied from the pilot's
  computation copy, with their SHA-256 (not in git). **The 55 appearances are not run again:** the recount does not depend on 7037 (the
  shuffled soup is not in its ratio), and the owner chose this note without it. The chains: 7014's census of 9,000 (window from 8,000),
  2 cells of 2 appearances and the cells of 7 reference lineages, 22 at most (each lineage's cells one after another, until one reaches a
  birth or an earlier lineage); 7037's census of 11,000 (window from 9,750), 1 cell of 1 appearance and 13 cells of 1 reference lineage at
  most. Every copy that replaces a core is a hop now, back to the window's start: the chains are longer than entry 31's.
- **The order:** `prova-sortida.txt` from the note's commit, every check passing; both branches at once from that commit, at low priority
  (`llanca.sh COMMIT`); the records into git before anything is read; `cost.mjs --code COMMIT`, its output into git as it comes out.
- **What is read:** only what `cost.mjs` prints: the records validated with every decision made again, the cost, and question 4. No other
  class, end or chain of the two records.
- **The budget:** entry 31's rule took 3,061 and 3,758 s on these branches, 6 at a time. **The limit:** one day; past it, the run stops and
  the note says what was done: the console's lines (one after each appearance and reference lineage, with the cost so far: no class, end or
  chain). A record is written after each census, but one without its end line is not complete, and nothing is read from it.

## How the run went

- **The checks from the note's commit** (`0ab5e57`, from 20.43 to 23.42 on 2 December 2026, exit code 0, stderr empty): every check
  passes (`prova-sortida.txt`, committed as `6185c70`).
- **The run** (from `6185c70`, both branches at once at low priority, 3 December 2026): 7037-shuffle-all-natural from 00.43.01 to
  01.07.26 and 7014-continue-natural to 01.20.01, each with exit code 0 and its final line, the consoles without an error. The records, the
  launcher's log and the consoles into git before anything was read (`35fd12e`).
- **The first analysis was refused by the validator** (`cost-sortida.txt`, as it came out, exit code 1, `49ae09c`): both records not valid,
  29 problems of one kind (11 in 7014, 18 in 7037), "a renewal without the cell itself, at its stop, holding exactly the bytes followed
  still its own". By the note's rule nothing more was read: no cost, and no answer to 7037's question.
- **Why** (after the note, outside the planned steps, recorded in `previ/`): **diag-7** (`diag-renovacio.mjs`, which reads only the
  renewal steps' masks: the positions followed, those still the cell's own, the cell itself as a holder and the new bytes' parts; no class,
  end or chain's result) found that the 29 are renewals where **every byte followed entered** (none of the bytes followed still the
  cell's own; in the twelve it lists, 34 to 60 positions followed, after a hop to a holder, where the bytes followed are the ones it
  gave); the 16 other renewal steps of the two records pass. There the instrument rightly has no holder in the cell itself (it holds none of the bytes followed), and the validator wanted
  one in every renewal: **an error of the validator, which no synthetic case of `prova.mjs` had** (its renewals all kept some bytes of the
  cell). The check now asks for the cell itself holding exactly the bytes followed still its own, and for no such holder when there are
  none; `prova.mjs` has the case both ways (a birth by renewal where every byte followed entered, accepted; the same with the cell itself as
  a holder of them, rejected). **prova-11** (`prova.mjs --without-worlds`, 1 min 9 s, exit code 0): every check passes, 92 of 92 impossible
  records rejected. The test worlds (§3) do not use the validator, and were not run again: their code did not change. Only the validator,
  `prova.mjs` and the diagnosis changed; the instrument (`cadena3.mjs`, `cadenes.mjs`) did not, nor the records.
- **The analysis again,** from the correction's commit (`bb337e1`), with the same records and `--code 6185c700`: `cost-sortida-2.txt`, as it
  came out (exit code 0, stderr empty; `0229ac8`; the first output stays).

## What came out (`cost-sortida-2.txt`)

1. **The records:** both valid, against the list, the pilot's records and the commit, with every stop's decision made again (11 chains;
   the validator made 657 census tests of states and 11,875 of kept and inert bytes). Not the walk between two stops, nor the state of a
   holder that is not the partner at the step: a re-run of the branch checks those, not the validator (AUD-250).
2. **The cost:**
   - **7014-continue-natural:** the chains 2,042 s, **0.72 times entry 31's** (its full run's total less its world, 6 branches at a time)
     and **1.00 times its short test's** (alone); in all 2,219 s against 3,061 s; 297 segments run again (entry 31: 308); 4,615 census tests
     of states and 10,895 of kept and inert bytes; peak memory 774 MB.
   - **7037-shuffle-all-natural:** the chains 668 s, **0.25 times entry 31's**; in all 1,464 s against 3,758 s; 63 segments run again (185);
     1,569 census tests of states and 2,357 of kept and inert bytes; peak memory 640 MB.
   - Entry 31's full run had 6 branches at a time and this one 2, so its times carry more contention: for 7014 the short test (alone, 1.00)
     is the fairer comparison. Entry 31's memory was taken after each census's chains, not at the peak.
3. **7037 (11000:1):** the chain of its one cell (83530) reaches cell 87124, and **its walk goes past the step of epoch 10,951 without
   stopping**; it ends at **an earlier lineage in the bytes given** (cell 88658 at 10,949, before the interaction), after 17 hops, none
   recombined. One holder's state holds a window of a lineage detected before outside the bytes it gave (cell 88147 at 10,950, before the
   interaction): noted on the hop, not an end. **At that hop (15), the bytes 88147 gave (22, from its positions 51 to 61, twice each) do not
   carry its heredity in its state, so the chain follows its whole state;** the instrument does not test that 88147 needs them. Auditor 1's
   test of necessity, a posteriori, finds that it does (without them, 0 of 200), so following its whole state is right there (AUD-249). And
   the step of 10,951 is **a deletion** (auditor 1, a posteriori): the cell's own program copied its first arm, reversed, over the centre and
   the second arm of the dominant group's replicator, which it had received from 88147 at 10,950; 7037's replicator is the dominant group's
   without its 13-byte centre, which its heredity does not need (the two arms alone carry it 186 times of 200).

## The reading, by the rules fixed in the note

- **The instrument** gives the known answers (`prova-sortida.txt`, from the note's commit; the validator's renewal check corrected after the
  run, prova-11), and the two records are valid with every stop's decision made again (AUD-250).
- **The cost:** three times or less on both, so **"the decision by heredity costs about what entry 31's rule cost on these windows"** (0.72
  and 0.25; against 7014's short test, 1.00); the peak memory, 774 and 640 MB, below 4 GB.
- **7037:** the walk goes past the step of epoch 10,951, so **"on real data, the corrected instrument does what auditor 1's functional test
  found: the heredity there rests on the bytes the cell had"**; its end, an earlier lineage in the bytes given, **"as auditor 1's test of
  entry 31's rule from the state before the renewal predicted"**: in its class (the dominant group), not in its place
  (the chain ends at 88658 after 88147, not in the same cell at (10,950, I)). **The chain reaches that end through a hop where it follows a
  holder's whole state** (hop 15, AUD-249): the instrument does not test that this is right; auditor 1's test of necessity, a posteriori,
  says it is.
- **We add:** one chain of one appearance, the case audit 48 was about, not a rate. Two windows give a cost, not a projection (the longest
  branch sets the wall clock). The validator's error showed up only on real chains: the synthetic cases did not cover every arrangement the
  real ones make, which is why a record is read only after it is validated with every stop's decision made again, as here; the walk
  between stops rests on the instrument and on a re-run of the branch (AUD-250).

## What next

**Audit 49** (3 December 2026; the corrections below): for both auditors, **the instrument is not yet ready** for the record of every
acquisition of heredity in a window, nor for a confirmatory series. First, a short note that closes it, with no pilot branch: a rule for
the windows that does not lose a lineage for one byte (AUD-248), a test of necessity at the holder (AUD-249), an end's class that says
whether the chain reached it through a recombined hop (auditor 1's N-3), and the validators (AUD-250, AU2-250), each with its known-answer
case (auditor 1's J and K, a window missing one byte, an end after a recombined hop) and measured on the test worlds d, A and B with R22 and
on the two present records. Then the budget on a real window, and then the record. A confirmatory series on appearance would need some five
times the pilot's worlds (the paper plan's claim C8). The owner chooses.

## What would change my mind (the reading, fixed before)

- **The instrument:** if a check of `prova.mjs` fails, nothing is run on the pilot. If a branch fails (a measure, the fingerprint, a
  checkpoint, an appearance's program or heritability at its census) or a record is not valid with every decision made again, nothing is
  read from it, and the failure is reported.
- **The cost** (question 3): the chains' time against entry 31's on the same branch (its total less its world). Three times or less on both:
  "the decision by heredity costs about what entry 31's rule cost on these windows"; more on either: "it costs more", with the factor, which
  the next step's budget uses. The peak memory while the chains are made, as it comes; above 4 GB on either, the next step runs fewer
  branches at a time.
- **7037** (question 4): **if the walk goes past the step of epoch 10,951** (no stop at cell 87124 there), "on real data, the corrected
  instrument does what auditor 1's functional test found: the heredity there rests on the bytes the cell had"; **if it stops there**, "it
  does not", and the instrument is not ready to be used again. Its end, as it comes: an earlier lineage in the bytes followed or given "as
  auditor 1's test of entry 31's rule from the state before the renewal predicted"; anything else, said as it is. The holders whose state
  holds a window of a lineage detected before outside the bytes they gave (no longer an end), listed as they come.

## What it is not

Exploratory. The tests calibrate the instrument on planted genealogies and synthetic histories: a known answer exists only where the test
made it, and several known answers here come from the instrument's own definitions (assembled, the holders' order). "Carries" is a
functional test of a set of positions in one state, with inert bytes around them: not a genealogy; two lineages with the same core are not
told apart by it, and copies (not values) decide what is the cell's own. Two windows give a cost, not a projection for every branch (the
longest branch sets the wall clock: auditor 1). The 55 appearances are not classified again; this note reads no class but 7037's question.
A birth is not "a replicator from nothing"; "earlier lineage" is descent by this rule, or a window's match. Not where maturation acts
(AUD-184 = AU2-151).

## Corrections after audit 49 (3 December 2026)

Both auditors reproduced the note and accept the instrument as exploratory on these two windows; neither asks for anything to be computed
again or planted. Auditor 1 ran `cost.mjs`, `prova.mjs` without the test worlds and **in full, with them** (2 h 59 min, every check passes:
after the validator's correction only the run without the test worlds had been made, prova-11; this confirms the test worlds pass with the
final code), and `npm test`; re-ran 7014 with `cadenes.mjs` (the note's record but for the seconds, peak memory 775 MB); read both records
with code of their own (the 11 chains, 358 hops, 1,511 saved tests); looked closely at 7037's step; and added known-answer cases. Auditor 2
checked both zips (21,171 and 33 files), ran `cost.mjs`, `prova.mjs` without the test worlds, the translation checker and `npm test`, and
ran counterexamples with the note's functions. Claude ran every script of both again from a clean clone (the same; three of auditor 2's
translation cases changed nothing, and were made again where they can). **The outputs do not change.** The text of "What came out", "The
reading" and "What next" is the corrected one; what the note fixed before computing is as it was, and is read with what follows.
- **An earlier lineage's window is missed by one byte** (AUD-248, open): a window counts only if its 16 bytes are all among the bytes the
  holder gave, but the chain follows the same bytes hop after hop, and once a byte of a window falls out of them no later holder can give it
  whole. In the two records, 205 of the 358 hops have a context; in 196 the window has 15 of its 16 bytes among the bytes given, in 8, 14.
  The reference lineage `9000:6` of 7014 goes through 65 such holders and ends at a birth that only the origin rule gives back to the earlier
  lineage. No appearance's class changes, nor 7037's answer; with 15 of 16, 156 hops instead of 358 (auditor 1, reading the records only).
- **A holder's whole state is followed without testing that it needs the bytes it gave** (AUD-249, open): in auditor 1's known-answer case
  J (R1's core bytes, in an order that does nothing, in a holder heritable by R22 that does not need them), the chain gives R22's lineage
  where R1 is made at the copy. In the records it happens twice (7037's hop 15, and 7014's `9000:4` at hop 0), and in both the holder needs
  them (0 of 200): 7037's answer stands, now said in "What came out" and "The reading".
- **The validator** does not compare the state followed after a hop to the step's own cell with that step's saved state (AUD-250, open:
  auditor 1's impossible record; the 8 such hops of the records are consistent), and does not check the pilot's records and the start
  captures against their SHA-256 (AU2-250, open: one measure changed in memory passes; `cadenes.mjs` checks them before building the chains).
  Fixed, each with its impossible case, before this code is used again. And "every decision made again" means every stop's decision: the
  walk between stops, and the state of a holder that is not the step's partner, are checked by re-running the branch. The correction of the
  renewal check closes AUD-247 = AU2-246 and AU2-249 for this note's code (both auditors), but for AUD-250 and AU2-250.
- **A new replicator made by a heritable cell from its own bytes comes out inherited** (auditor 1's N-2, case K): the bytes still the cell's
  own are always tested in the state the walk starts from, so the walk does not stop there. The instrument follows material, not
  arrangement; the next note fixes the answer it wants, with the case in `prova.mjs`.
- **An end's class does not say whether the chain reached it through a recombined hop** (N-3): 16 of the 358 hops are recombined, in 7 of the
  11 chains, and three chains end at a recombined hop's holder, one of them appearance `9000:2`'s.
- **The 5 % allowance** ("The instrument's checks"): it says "never in a heritable cell", but `made()` does not look where a byte was made,
  and two of the eight ends it admits are renewals by a mutation in a heritable cell (611@128 in test world h, 3092@262 in world A with the
  other seed): variants of the planted lineage, assembled by definition. It stays a limit, not an error rate: each end it admits is
  explained one by one (both auditors).
- **The runs before the note** ("What the runs before the note found"): five printed a failure, not four: prova-3's is the case that cannot
  be made with these replicators, not an error. `prova.mjs` changed between prova-9 and prova-10 (the case "can be" of a holder with its
  whole state followed), with no effect on the note's output.
- **The second final block of `previ/registre.txt`** is headed "the code as it enters the note's commit", as the first: it is the code as it
  enters `bb337e1`, the validator's correction (AU2-257). The register is kept as it was written.
- **diag-7** printed the cell, the hop and the epoch of twelve renewal steps, 7037's hop 4 among them: a little of a chain seen before the
  analysis, which could not change the answer (the question and the code were fixed). Next time, only counts (auditor 1).
- **The trailing spaces** that `git diff --check` finds (AU2-256) are in outputs kept as they came out (`previ/` and `prova-sortida.txt`,
  lines ending in "ends: " with an empty list): they stay.
