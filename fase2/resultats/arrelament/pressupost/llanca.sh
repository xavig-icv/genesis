#!/bin/bash
# The budget (exploratory; the note, README.md): the computation, from the root of a clean copy at the note's commit.
#
#   bash fase2/resultats/arrelament/pressupost/llanca.sh COMMIT
#
#  1. the guards: the copy at COMMIT, no change and no untracked file of code (git status);
#  2. the checks: prova4.mjs, every section, its output to prova-sortida.txt; if any check fails, nothing more is run;
#  3. the list and tria.json with their SHA-256 (the scripts check them too), the three windows drawn with the note's seed (comu.mjs: one
#     per soup, entry 32's two left out), and their start captures with the list's SHA-256 (they are not in git);
#  4. the census of the three windows (adquisicions.mjs, with the note's limit), at once; each must end with exit code 0 and its end line
#     (a census stopped by the limit has one too, and says so: the log says it, and its window has no sample);
#  5. the census checks (comprova-cens.mjs, the note's segments and seed) and the samples (mostra.mjs, the note's K, seed and limit; only
#     of the windows whose census was not stopped and has an acquisition), all at once; the checks' outputs in comprova/ as they come out,
#     each must end with exit code 0 (it says "valid"); each sample must end with exit code 0 and its end line.
# It stops at the first step that fails, and says so. What it does goes to llanca.log (the times, the exit codes, never a count); the
# consoles to consola/. Nothing is read from the records here: the analysis comes after, from their commit. Started at low priority
# (BelowNormal, from PowerShell), its children inherit it.
set -u
here=fase2/resultats/arrelament/pressupost
log=$here/llanca.log
ts() { date '+%Y-%m-%d %H:%M:%S'; }
say() { echo "$(ts) $*" >> "$log"; }
die() { say "stopped: $*"; exit 1; }
[ $# -eq 1 ] || { echo 'usage: llanca.sh COMMIT' >&2; exit 2; }
mkdir -p $here/registres $here/consola $here/comprova
say "starts at $(git rev-parse --short HEAD), $(node --version)"
[ "$(git rev-parse HEAD)" = "$(git rev-parse "$1^{commit}")" ] || die "the copy is not at $1"
[ -z "$(git status --porcelain -- '*.js' '*.mjs' '*.sh')" ] || die 'code changed or untracked in the copy'
# 2. the checks
node $here/prova4.mjs > $here/prova-sortida.txt 2> $here/consola/prova4.err; code=$?
say "the checks (prova4.mjs): exit code $code"
[ $code -eq 0 ] || die 'the checks'
wins=$(node --input-type=module -e "
import { readFileSync } from 'fs';
import { createHash } from 'crypto';
import { pick } from './eines/tria.mjs';
import { LIST, LIST_SHA256, SOUPS, EXCLUDED, WINDOW_SEED } from './$here/comu.mjs';
import { readTria } from './fase2/resultats/arrelament/comptador/comu.mjs';
readTria();
const t = readFileSync(LIST);
if (createHash('sha256').update(t).digest('hex') !== LIST_SHA256) throw new Error('the list');
const L = JSON.parse(t.toString());
const out = [];
for (const soup of SOUPS) {
  const all = [];
  for (const b of L.branches) if (b.soup === soup) for (const c of b.censuses) if (!EXCLUDED.includes(b.id + ':' + c.epoch)) all.push(b.id + ':' + c.epoch);
  const [w] = pick(WINDOW_SEED, 1, all);
  const b = L.branches.find((x) => x.id === w.split(':')[0]);
  if (createHash('sha256').update(readFileSync(b.capture)).digest('hex') !== b.captureSha256) throw new Error('the start capture of ' + b.id);
  out.push(w);
}
console.log(out.join(' '));
") || die 'the windows, the list, tria.json or a start capture'
say "the windows: $wins"
# 4. the census
pids=()
for w in $wins; do
  id=${w%:*}; cen=${w#*:}
  node $here/adquisicions.mjs "$id" "$cen" > "$here/consola/$id-$cen.census.log" 2>&1 &
  pids+=($!)
done
say "the census of the three windows: started"
i=0
for w in $wins; do
  wait "${pids[$i]}"; code=$?
  id=${w%:*}; cen=${w#*:}
  say "the census of $id-$cen: exit code $code"
  [ $code -eq 0 ] || die "the census of $id-$cen"
  # the end line, of the whole window (no --from, no --epochs); 'stopped' if the note's limit stopped it
  st=$(node -e "const z=require('zlib'),f=require('fs');const L=z.gunzipSync(f.readFileSync('$here/registres/$id-$cen.census.jsonl.gz')).toString().trim().split('\n');const S=JSON.parse(L[0]),E=JSON.parse(L.at(-1));if(E.type!=='end'||S.limited!==null||S.from!==null)process.exit(1);console.log(E.stopped===null?'complete':'stopped')") || die "the census record of $id-$cen has no end line, or is not of the whole window"
  [ "$st" = complete ] || say "the census of $id-$cen: stopped by the note's limit (no sample)"
  i=$((i + 1))
done
# 5. the census checks and the samples, at once
seg=$(node --input-type=module -e "import { SEGMENTS, SEGMENT_SEED } from './$here/comu.mjs'; console.log(SEGMENTS + ' ' + SEGMENT_SEED)")
ks=$(node --input-type=module -e "import { K, SAMPLE_SEED } from './$here/comu.mjs'; console.log(K + ' ' + SAMPLE_SEED)")
cpids=(); spids=()
for w in $wins; do
  id=${w%:*}; cen=${w#*:}
  node $here/comprova-cens.mjs "$here/registres/$id-$cen.census.jsonl.gz" --segments ${seg% *} --seed ${seg#* } > "$here/comprova/$id-$cen.txt" 2> "$here/comprova/$id-$cen.err" &
  cpids+=($!)
  n=$(node -e "const z=require('zlib'),f=require('fs');const L=z.gunzipSync(f.readFileSync('$here/registres/$id-$cen.census.jsonl.gz')).toString().trim().split('\n');const E=JSON.parse(L.at(-1));console.log(E.stopped===null?Math.min(${ks% *},E.acquisitions):0)")
  if [ "$n" -eq 0 ]; then say "the sample of $id-$cen: none (no acquisition, or the census stopped)"; spids+=(0); continue; fi
  node $here/mostra.mjs "$id" "$cen" --k "$n" --seed ${ks#* } > "$here/consola/$id-$cen.sample.log" 2>&1 &
  spids+=($!)
done
say "the census checks and the samples: started"
i=0; failed=''
for w in $wins; do
  id=${w%:*}; cen=${w#*:}
  wait "${cpids[$i]}"; code=$?
  say "the census check of $id-$cen: exit code $code"
  [ $code -eq 0 ] || failed="$failed check-$id-$cen"
  if [ "${spids[$i]}" != 0 ]; then
    wait "${spids[$i]}"; code=$?
    say "the sample of $id-$cen: exit code $code"
    [ $code -eq 0 ] || failed="$failed sample-$id-$cen"
  fi
  i=$((i + 1))
done
[ -z "$failed" ] || die "these did not end with exit code 0:$failed"
say "finished: the census, the checks and the samples of the three windows"
