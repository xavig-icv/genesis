# The budget: the census of every acquisition in three windows, and what their chains cost (exploratory)

*The note, written before computing (the exploration lane: `docs/disseny.md`); the run, what came out and the reading were added after
it (from "How the run went" on). Everything run for it before it went into git, and after it outside the planned steps, is in `previ/`,
with the SHA-256 of the code as git keeps it, the modules imported or re-exported from other folders included.*

## Where it comes from

At audit 51 (8 and 9 December 2026) both auditors reproduced the counter note (entry 34, `../comptador/`) and closed what audit 50 had asked
for (AUD-253 = AU2-259, AU2-260, AUD-254). Both found one bound missing from the validator, and auditor 2 one field it does not read; neither
touches the real records, but both had to be in place before the validator validates any new record:
- **the positions held at a walk's earlier lineage end** (AU2-264, auditor 2; auditor 1's P-1): a record can declare more positions held
  than the bytes the last hop's holder gave the walk, or, with no byte moved, positions outside them, and `valida3.mjs` makes the window
  again from them as they are;
- **the start line's `tria`** (AU2-265, auditor 2): `valida3.mjs` does not check it;
- **a count that is negative or not an integer** (X-156, auditor 2): the validator already rejects it, but no check tried it.

Both auditors' "what next" was the same step: before the record of every acquisition of a window, a note that **fixes first what is counted
and for what** (auditor 1's list at audit 51: the universe of the acquisitions, the purpose, a window chosen blind, a count of the
acquisitions before any chain, the sampling, the limits), with the validator's amendments first. Auditor 2 also asked for a control with a
known answer at 12 to 16 bytes for the window rule; that is not in this note. On 10 December 2026 the owner chose this note ("endavant amb la
nota del pressupost").

## The questions

1. **The validator** (AU2-264, AU2-265, X-156): with the two amendments, does `valida4.mjs` still find the counter note's two real records
   valid, and reject each impossible variant for its own reason, where `valida3.mjs` accepted it?
2. **The universe:** in three windows of the pilot's part B, drawn blind (one per soup), how many acquisitions of heredity are there, at
   every cell and at both phases of every epoch? How many losses, and how many changes of a heritable cell? When in the window?
3. **The census's cost and its completeness:** the seconds, the census tests, the memory and the record's size; and does an independent
   check, on a 50-epoch segment drawn in each window, find the same events, one by one?
4. **The chains' cost:** for a random sample of 30 of each window's acquisitions (all of them if fewer), each chain made with the counter
   note's instrument as it is: the seconds, the segments run again, the census tests, the memory, the record's size.
5. **The budget:** would the record of every acquisition of each window (the census, and the chain of each of its acquisitions at the
   sample's cost) fit in the exploration lane's two days of one process? If not, how many chains would?

## The definitions

- **The census's test:** the test of the inert census (`fase2/inert.js`), as the chains' notes use it (`../comptador/cadena5.mjs`'s
  `createHeritability`: its conditions with the seed 3,000,000,000, 3 of them): "heritable" here is always "heritable by the census's
  test". It is a function of the cell's 64 bytes alone.
- **The window** (*w*0, *c*]: a census window of entry 31's list (`../regla-corregida/llista.json`, SHA-256 `8ac1c9ae…`, the one the
  chains' notes use), *c* a census of the pilot's part B where an appearance was detected and *w*0 the census before it (500 to 1,250
  epochs).
- **The phases:** each epoch, the mutations and then the interactions (the order of `sim.mjs`); the state after the mutations, (*e*, M),
  and after the interactions, (*e*, I). The window starts at (*w*0, I).
- **An acquisition:** a cell not heritable before a phase and heritable after it (its bytes changed at that phase); **a loss**, the other
  way round; **a change**, heritable before and after with its bytes changed (counted by the bytes changed, not listed). Every cell, at
  both phases of every epoch of the window, transient ones included (an acquisition lost at the next phase is one). A cell heritable at
  (*w*0, I) is not an acquisition: it is in the window's start (the line `w0`, and its status).
- **Why the census is exact:** the test is a function of the bytes, so a cell whose bytes did not change at a phase keeps its answer; every
  cell is tested at (*w*0, I), and after that every cell whose bytes changed at a phase is tested again (`censa.mjs`). Nothing is sampled.
- **The universe:** a window's acquisitions, all of them, counted and saved before any chain (the census record). The sample of chains is
  drawn from that list, after it is complete.

## The windows, drawn blind

One window per soup (continue, shuffle-all, reinit), from the list's census windows but entry 32's two (`7014-continue-natural:9000` and
`7037-shuffle-all-natural:11000`, which the instrument has already read): 16, 12 and 8 windows. `eines/tria.mjs`'s `pick` with the seed
**20261210**, one of each soup's windows in the list's order (`comu.mjs`). The draw is made by the launcher, after the note's commit: no
one has computed it before.

What was seen of the windows before the note (declared, `previ/`): the pilot's inert census over each of them (`finestres-1`; the pilot's
analysis and entries 30 to 34 had read it): at a window's end, from 1 to 366 heritable cells of the census's 4,096 (8.9 %, about 11,700 of
the world's 131,072 cells); at its start, none but in `7061-continue-natural:12500` (9 of 4,096). The draw does not depend on it: the seed
was in `comu.mjs` before (the declared block "by hand" of `previ/registre.txt` says when, and that the registry cannot prove it).

## The sample of chains

- **The draw:** `K` = **30** of each window's acquisitions (all of them if fewer), `pick` with the seed **20261211** on the census record's
  acquisitions, in the record's order. The chains run in the order the draw picked them (`comu.mjs`'s `drawOrder`, the same steps as
  `pick` before it sorts them): if the sample is stopped by its limit, the chains it did are a random part of the ones drawn.
- **Each chain:** `cadena5.mjs` as it is (the counter note's), with the closing note's window rule (`tria.json`, 15 of 16) and, as the
  earlier lineages, the lineages detected before the window's census (the list's `earlier`), from the acquisition (its cell, its epoch, its
  phase) back to the window's start. The world is run again from the branch's start capture and seed (`../regla-corregida/mon2.mjs`, as the
  counter note's `cadenes.mjs`), with a checkpoint every 50 epochs in the window, and every measure of the pilot's record and its final
  fingerprint checked. Before each chain: its cell holds, at its phase, the bytes the census saved after the acquisition, heritable, and at
  the phase before, the bytes saved before it, not heritable.
- **What it is for:** the cost. How the chains end is given, but as a description of 30 chains drawn for their cost: not the window's
  classes, and not stratified by anything.

## The checks

- **The validator** (`prova4.mjs`): (1) the counter note's two real records, valid by `valida4.mjs`; (2) impossible variants of them, each
  rejected for its reason, where `valida3.mjs` accepted them (AU2-264 after a hop: more positions held than bytes passed, and with no byte
  moved a position held outside them, with the window's fields made again from the false positions so that only the new bound can catch
  them; AU2-265: no `tria`, a false one), and X-156's counts (−1, 0.5, 1.5); (3) `walkHeldProblems()` on its own, at the three kinds of hop
  and with no hop; (4) auditor 1's synthetic histories C and L of audit 51; (5) `validateSample()` on a test sample of the runs before the
  note, and impossible variants of it (the draw, the order, the chain lines, the limit's fields, the head, the hours, `tria`, the cost, the
  census record's SHA-256).
- **Each census** (`comprova-cens.mjs`, by other means than the ones that made it): its lines agree with each other (one per epoch, the sums,
  one line per acquisition and per loss, each status's count equal to the last one's plus the acquisitions and minus the losses); every
  event made again by the census's test with a fresh cache; and **one 50-epoch segment drawn in each window** (`SEGMENTS` = 1, the seed
  **20261212**) made again with the chains' world (`mon2.mjs`, not `censa.mjs`), from the status the census saved at its start, every cell
  whose bytes changed at a phase tested: the events, the cells changed at each phase and the status at its end must be the census's, one by
  one.
- **Each census's events, from the record alone** (`descriu.mjs`, in the analysis): the status of every cell made again from the start and
  the events, phase by phase, must be every status line the census saved, cell by cell; it also says how long each acquisition stays
  heritable (lost at the next phase, within 50 epochs, later, or still heritable at the window's end) and, for each acquisition at an
  interaction, whether its partner was heritable just before it: the partner's status by the census's test, not a genealogy.
- **Each sample** (`valida4.mjs`'s `validateSample`): the sources, the census record complete, the draw and its order made again from the
  seed, one chain per acquisition drawn in that order (or per chain done before the limit), each head the census's acquisition by the
  census's test, the cost, every chain by `valida3.mjs`'s checks with the new bound, and the end line.

## The limits (the exploration lane's two days)

- **The census:** `CENSUS_HOURS` = **38** hours per window (`adquisicions.mjs --hours`, the three at once). When a census has taken longer
  at the end of an epoch, it stops counting there, and its record says so (`stopped`): it is not complete, its window has no sample, and the
  budget says that the census alone did not fit, with an extrapolation at the rate of the epochs counted, said to be one.
- **The samples:** `SAMPLE_HOURS` = **5** hours per window (`mostra.mjs --hours`, the world's run and the chains): no chain is started after
  it; a chain already started runs to its end. A sample stopped by it is read with the chains it did, and says so.
- **The checks:** one segment each, about an hour or two; no limit.
- **In all:** the world up to the window (under an hour), 38 hours, the world to the branch's end, and then the checks and the samples at
  once (5 hours): about 44 hours at most, on the PC (4 cores, 8 threads), at low priority. The virtual machine is not used.

## The computation

From the note's commit, a clean copy, at low priority (`llanca.sh`, which stops at the first step that fails and writes only the times and
the exit codes to `llanca.log`, never a count):
1. **the guards:** the copy at the commit, no code changed or untracked;
2. **the checks:** `prova4.mjs`, every section (section 5 reads temps-3's census and mostra-1's sample of `previ/`, in git):
   `prova-sortida.txt`. If any check fails, nothing more is run;
3. **the draw of the windows,** with the note's seed, after the list and `tria.json` are checked against their SHA-256; and the three
   windows' start captures against the list's;
4. **the three censuses** (`adquisicions.mjs`), at once; each must end with exit code 0 and its end line (stopped by the limit or not);
5. **the three census checks and the samples** (`comprova-cens.mjs`; `mostra.mjs` for each window whose census was not stopped and has an
   acquisition), all at once.

Then, as soon as the run ends, its outputs go into git before anything is read from them; then the analysis (`analisi.mjs --code COMMIT`,
the run's commit), as it comes out: `analisi-sortida.txt`. It reads nothing unless every record is of the run's commit, has its end line and
is valid, and every census check says "valid". **The budget, fixed:** for each window, the census's seconds as they were, plus the number of
its acquisitions times a chain's mean seconds in its sample, with a bootstrap interval of 90 % of the mean (10,000 resamples, the seed
**20261213**) and at the sample's 90th percentile, against 48 hours of one process; if it does not fit, the chains that would fit after the
census, at the mean, and their share. The records' sizes, the census's and the chains' at the sample's size per chain.

**The data:** three of the pilot's part B branches, run again from their start captures and seeds (entry 31's list; the captures copied
from the pilot's copy and checked against the list's SHA-256), with nothing planted and the simulator untouched; the counter note's two
records, as they are in git (for the checks). No seed of any plan; no data of an undecided series.

## What would change my mind (the reading, fixed before)

- **The validator:** if any check fails, the launcher stops and nothing is made; the failure is reported.
- **A census check:** if any finds a difference, or the status made again from a record's events (`descriu.mjs`) is not its status lines,
  the census is wrong where it looked: nothing of the budget is read (the analysis stops), and the note reports the difference.
- **A census stopped by the limit:** "the census of every acquisition of this window does not fit in two days on this machine": the record
  of every acquisition of such a window needs a cheaper census, a shorter window or more machine, before any chain; which of them, the note
  does not decide.
- **The budget, per window:** if the census and the chains of all its acquisitions fit in 48 hours at the mean and at the 90th percentile,
  **"the record of every acquisition of this window fits in the lane's two days"**; if at the mean but not at the 90th percentile, "it fits
  at the mean, not with margin"; if not at the mean, **"it does not fit: k chains would, after the census"**, and that share is what a
  record of a sample of the acquisitions could follow.
- **The cost's spread:** if a window's 90th percentile is more than three times its median, "a chain's cost is uneven: the budget at the
  mean is uncertain", whatever the interval says.
- **Three windows:** what fits in one window of a soup says nothing of the rest of its windows; the budget is of these three.

## What it is not

Exploratory. A budget, not a result about the soups: how much it costs to follow every acquisition in three windows, not where maturation
acts (AUD-184 = AU2-151). The census counts acquisitions of heredity by the census's test, not births of replicators from nothing, and not
appearances: an acquisition is any cell that becomes heritable at a phase, a copy into a partner included. The chains' ends are a
description of a sample drawn for its cost, not the windows' classes. The instrument is the counter note's, not changed, and not ready for
a confirmatory series (both auditors at audits 48 to 51). Auditor 2's control with a known answer at 12 to 16 bytes is not here.

## What the runs before the note found (`previ/`)

- **prova-1 and prova-2** (`prova4.mjs`, sections 1 to 4, 17 s each, exit code 0): every check passes. prova-2 adds, for each impossible
  variant, what `valida3.mjs` says of it: it accepts the AU2-264 and AU2-265 variants (the gaps) and rejects X-156's counts (as before).
- **temps-1** (`adquisicions.mjs` on entry 32's 7014 window, out of the draw, its first 20 epochs; 24 min): no cell heritable at the window's
  start, and none in the 20 epochs; testing every cell at (*w*0, I) took 296 s (131,065 different states of 131,072); then about 50 s an
  epoch: some 1,950 cells mutated and 22,700 changed at the interactions, about 24,500 new census tests an epoch (the cache almost never
  answers: almost every state is new); 195 MB.
- **temps-2** (entry 32's 7037 window, out of the draw, its first 60 epochs, with a cache of 200,000 states to see it emptied; 82 min): no
  heritable cell at the start; one acquisition and three changes; 273 s at the start and about 65 s an epoch (29,000 cells changed at the
  interactions); the cache emptied 9 times; 133 MB.
- **comprova-1** (`comprova-cens.mjs` on temps-2's record, the segment (9,750, 9,800]; 66 min, while temps-3 ran): valid; the segment made
  again with `mon2.mjs` has no event, as the record, and the cells changed at each phase and the status at its end are the record's, epoch
  by epoch: a check of the counts and of the code, not of the events.
- **By hand** (declared in `registre.txt`, with what each printed): reading temps-1's and temps-2's records; the list's and a pilot record's
  fields; and the table of the pilot's inert census over every census window of the list, printed again by **finestres-1**
  (`previ/finestres.mjs`, 1 s): at a window's end, up to 366 heritable cells of the census's 4,096 (8.9 %, about 11,700 of 131,072), so a
  window's end can be full. The draws' seeds were written in `comu.mjs` at 02:18, while temps-2 ran and before the table was looked at; the
  registry cannot show it (its SHA-256 of `comu.mjs` at temps-2 is of the file before them), and it says so. After it, the census got its
  limit (`--hours`), `--from` (the runs before the note only) and its record written at every status line.
- **temps-3** (the full end of entry 32's 7014 window, out of the draw: `--from 8950`, 50 epochs; 55 min): 4,504 heritable cells at
  8,950 and 5,193 at 9,000; about 56 s an epoch (the same as the empty windows: the census's cost is the cells that change, heritable or
  not); 5,551 acquisitions (35 at the mutations), 4,862 losses and 67,713 changes in 50 epochs; the record, 0.7 MB compressed; 313 MB. A
  1,250-epoch window would then take some 18 to 23 hours alone, and its record, compressed, some tens of megabytes at most.
- **descriu-1 and descriu-2** (`descriu.mjs` on temps-3's and temps-2's records, 1 s each): the status made again from the events, phase
  by phase, is every status line, cell by cell; of temps-3's 5,516 acquisitions at the interactions, the partner was heritable just before
  in 3,557 and not in 1,959; 19 acquisitions were lost at the next phase, 3,111 within 50 epochs, and 2,421 were still heritable at 9,000.
- **mostra-1** (`mostra.mjs --test` on temps-3's census, 3 chains drawn with the seed 7, no draw of the note's; 7 min): the world run again
  and checked in 181 s; the three chains, 79, 141 and 37 s (11, 20 and 5 segments run again), each ending at an earlier lineage after one
  hop; the memory grows with the segments the history keeps (477 MB after three chains), up to its cap of 300,000 records.
- **comprova-2** (`comprova-cens.mjs` on temps-3's record, the segment (8,950, 9,000]; 50 min): valid; **the 10,413 events (5,551
  acquisitions and 4,862 losses) made again with `mon2.mjs` are the record's, one by one**, with the cells changed at each phase, the changes
  of heritable cells at every epoch and the status at the end; every event made again with a fresh cache, 10,413 of 10,413.
- **prova-3** (`prova4.mjs` with section 5, 20 s, exit code 0): every check passes, 69 of 69; `validateSample()` finds mostra-1 valid in
  test mode, a sample stopped after its first chain valid, and rejects each impossible variant for its own reason.
- **analisi-1 and analisi-2** (`analisi.mjs --test` on temps-3, mostra-1 and comprova-2; under a minute each): the analysis runs from end
  to end (with three chains, the budget of that window's end would be 133 hours, over the limit, with 1,978 chains fitting after the
  census: a test of the code on 50 epochs and 3 chains, not a number of the note). analisi-1 showed three things to mend in what it prints
  (its head in test mode, the acquisitions per 50 epochs counted from the window's start rather than from where the census started, and the
  sample record's size in megabytes, 0.0); analisi-2, after them, prints the same but those three lines.

**The short test of every step** is these runs, on a window out of the draw: a census (temps-3, complete over its 50 epochs), its check
(comprova-2), a sample (mostra-1), the validator on it (prova-3) and the analysis (analisi-2). **Before the note,** also: the 31 start
captures of the list that the working copy did not have, copied from the pilot's copy and checked against the list's SHA-256 (33 of 33);
and `node --check` of every script.

## How the run went

- **The run:** launched from the app on 10 December 2026 at 05:31:07 (`llanca.sh 1898b868…`, at low priority) and finished on
  11 December at 07:35:34, 26 h 4 min: every step with exit code 0, every error stream empty, no restart (`llanca.log`, `consola/`,
  `comprova/`).
- **The checks** (`prova4.mjs`): every check passes, 69 of 69 (`prova-sortida.txt`).
- **The windows drawn** (the seed 20261210): `7016-continue-natural:13250` (of 16), `7018-shuffle-all-natural:15250` (of 12) and
  `7027-reinit-natural:8750` (of 8).
- **The three censuses,** at once from 05:31:27: 7027's ended on 10 December at 16:31 (11.0 h), 7016's on 11 December at 01:19
  (19.8 h) and 7018's at 02:25 (20.9 h). None was stopped by the 38-hour limit.
- **The census checks and the samples,** at once from 02:25:33. The three checks: valid. 7027's sample, 30 chains, ended at 02:57, and
  7016's, 30, at 03:40. **7018's was stopped by its 5-hour limit after 20 of its 30 chains** (the 20th started at 07:21 and ran to its end
  at 07:35); it is read with those 20, as the note fixed.
- **Into git before anything was read from them** (`5a1df2eb`); then the analysis (07:37 to 07:38, exit code 0, stderr empty) as it came
  out: `analisi-sortida.txt` (`18008ef0`, SHA-256 `0eed5681…6206`). It names the code `5a1df2eb`: the commit of the outputs, with no code
  changed since the note's.
- **One seed for three draws** (found after the analysis, while writing this; declared, with `previ/sorteig-1` and the hand runs of
  `previ/registre.txt`). The note drew the three soups' windows with one seed and the three windows' check segments with one seed.
  `pick` draws one item at its seed's first number times the list's length, so each kind of draw fell at the same place of its three
  lists. The seed 20261210's first number is 0.057: **each soup's window is the first of its list.** The seed 20261212's is 0.969: **each
  window's check segment is its last 50 epochs.** Each draw alone is uniform and was blind; the three are not independent of each other.
  The checks' segments hold 467 of 7016's 470 events, 6,390 of 7018's 14,217 and 461 of 7027's 687; before them, the censuses were
  checked by their lines' agreement, every event made again with a fresh cache, and the status made again from the events, not by a
  segment made again with the chains' world. The samples' draws (one seed, 30 of each window's own acquisitions) are each a uniform draw
  of their window, which is what the budget uses. We propose, for audit 52, that a later note draw each list with its own seed.

## What came out

**The censuses** (every cell, both phases of every epoch; the analysis's §2):

| | 7016 (continue) | 7018 (shuffle-all) | 7027 (reinit) |
|---|---|---|---|
| the window | (12,000, 13,250] | (14,000, 15,250] | (8,000, 8,750] |
| heritable at its start (of 131,072) | 0 | 0 | 0 |
| acquisitions (at the mutations) | 260 (0) | 8,662 (34) | 353 (0) |
| in the window's last 50 epochs | 258 | 3,807 | 230 |
| at an interaction, the partner heritable just before | 257 of 260 | 7,715 of 8,628 | 351 of 353 |
| losses; changes of a heritable cell | 210; 96 | 5,555; 59,909 | 334; 75 |
| lost at the next phase; within 50 epochs; later; still heritable at the end | 1; 209; 0; 50 | 27; 5,069; 459; 3,107 | 0; 334; 0; 19 |
| the census: hours; seconds an epoch (median) | 19.8; 55.9 | 20.9; 59.0 | 11.0; 50.0 |
| the census tests; memory; the record | 31.6 million; 408 MB; 0.1 MB | 33.3 million; 434 MB; 1.1 MB | 17.1 million; 405 MB; 0.1 MB |

- **In none of the three windows was any cell of the world heritable at its start** (by the census's test, every cell: the pilot's inert
  census, a sample of 4,096, said none either). The acquisitions come at the end: 7016's and 7027's almost all in their last 50 to 100
  epochs; 7018's grow over its last 300 (29, 165, 861, 1,350, 2,450 and 3,807 per 50 epochs).
- **The census's cost is the same in an empty window and in a full one** (50 to 59 s an epoch), as temps-1 to temps-3 had shown: it is the
  cells that change, heritable or not. A 1,250-epoch window's census takes some 20 hours of one process.
- **Every census is complete where it was checked:** the three checks valid (every event made again, 470, 14,217 and 687; the last 50
  epochs made again with `mon2.mjs`, the same events one by one), and each record's status made again from its events, every status line
  the same, cell by cell (25, 25 and 15).
- The partner's status is the census's test, not a genealogy.

**The samples** (by `validateSample`, all three valid; the analysis's §3):

| | 7016 | 7018 | 7027 |
|---|---|---|---|
| chains | 30 of 260 | 20 of 8,662 (stopped by the limit) | 30 of 353 |
| a chain's seconds: mean; median; 90th percentile; max | 96.0; 29.8; 290.1; 322.3 | 829.8; 869.3; 1,330.8; 1,581.4 | 16.2; 0.6; 65.8; 201.6 |
| hops: median; max | 19; 25 | 53; 79 | 16; 26 |
| segments run again; the world again | 315; 1,623 s | 2,261; 1,999 s | 56; 1,396 s |
| memory at the end; the record | 819 MB; 40 KB | 828 MB; 150 KB | 518 MB; 35 KB |

- **A chain's seconds follow the segments it runs again** (about 9, 7 and 9 s a segment), and the segments the hops: in 7018, where
  heredity has spread through thousands of cells, a chain has some 50 hops and takes some 14 minutes.
- **How they end** (a description of 80 chains drawn for their cost, not the windows' classes, and not a count of births: several chains
  can end at the same one): every chain ends at a birth in its window, 13 of 7018's 20 through recombined hops (1 to 6). With no cell
  heritable at a window's start, no chain could end "older than the window"; none ended at an earlier lineage.

**The budget** (the analysis's §4; 48 hours of one process):

| | the census | the chains of every acquisition: at the mean [90 %]; at the 90th percentile | in all, at the mean |
|---|---|---|---|
| 7016 | 19.8 h | 6.9 h [4.5; 9.6]; 21.0 h | 26.7 h (40.8 h at the 90th percentile) |
| 7018 | 20.9 h | 1,996.5 h [1,628.6; 2,357.9]; 3,202.1 h | 2,017.4 h: 117 chains fit after the census (1.4 %) |
| 7027 | 11.0 h | 1.6 h [0.4; 3.1]; 6.5 h | 12.6 h (17.5 h at the 90th percentile) |

The records of every acquisition would be small: the census's 0.1 to 1.1 MB, and all the chains' some 64 MB for 7018 at the sample's size
per chain.

## The reading (by the rules fixed before)

- **The validator:** every check passes (69 of 69): `valida4.mjs` finds the counter note's two real records valid and rejects each impossible
  variant for its own reason (AU2-264, AU2-265, X-156's counts), where `valida3.mjs` accepted the AU2-264 and AU2-265 ones.
- **The census checks:** none finds a difference, and the status made again from every record's events is its status lines: the budget is
  read. No census was stopped by its limit.
- **7016 (continue): "the record of every acquisition of this window fits in the lane's two days"** (26.7 h at the mean, 40.8 h at the
  90th percentile); **but "a chain's cost is uneven: the budget at the mean is uncertain"** (its 90th percentile, 290.1 s, is 9.7 times its
  median).
- **7027 (reinit): "the record of every acquisition of this window fits in the lane's two days"** (12.6 h; 17.5 h at the 90th
  percentile), **and "a chain's cost is uneven: the budget at the mean is uncertain"** (65.8 s against a median of 0.6 s).
- **7018 (shuffle-all): "it does not fit: 117 chains would, after the census"** (1.4 % of its 8,662 acquisitions): the chains alone at
  the mean are some 2,000 hours, about forty times the limit, and the interval's lower end, 1,629 hours. Its cost is not uneven by the rule
  (the 90th percentile, 1.5 times the median). Its sample was stopped by its limit: the budget is from its 20 chains, a random part of the
  30 drawn.
- **Three windows:** the budget is of these three, each the first of its soup's list (one seed); it says nothing of the rest of each
  soup's windows.

In plain words: where a window's heredity is a few hundred acquisitions at its end, the census and every chain fit in two days of one
process; where heredity spreads through thousands of cells, the census still fits (some 21 hours) but the chains do not, by some forty
times. The record of every acquisition of such a window needs a sample of its acquisitions, a cheaper chain or more machine first; which
of them, the note does not decide.

## What next (the owner chooses)

- **The record of every acquisition of 7016's and 7027's windows** fits (the censuses are in git; their chains, some 7 and 2 hours at the
  mean, with the uncertainty the rule says). But the instrument is not ready for a confirmatory series (audits 48 to 51), auditor 2's
  control with a known answer at 12 to 16 bytes for the window rule is still missing, and in these two windows heredity had only begun
  to spread at their census (260 and 353 acquisitions, almost all in the last 50 to 100 epochs).
- **For a full window like 7018's,** before any record of every acquisition: a record of a random sample of its acquisitions (117 chains
  fit after the census, at the mean), or a cheaper chain (its seconds follow the segments it runs again), or more machine.
- **Auditor 2's control** at 12 to 16 bytes, which this note did not include.
- **A proposal for audit 52:** any later note draws each list with its own seed.
- First, the audit of this note, in one round (the exploration lane).
