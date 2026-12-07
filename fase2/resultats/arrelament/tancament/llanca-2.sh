#!/usr/bin/env bash
# The instrument, closed (exploratory; the note, README.md): the note's steps 3 and 4 again, after the correction of one check of
# prova2.mjs (README, "How the run went"), from the root of a clean copy at COMMIT (the correction's), at low priority (set by whoever
# launches it). The first run's outputs stay as they came (llanca.log, prova-sortida.txt); the choice (tria.json) is not made again.
#
#   bash fase2/resultats/arrelament/tancament/llanca-2.sh COMMIT
#
#   3. prova2.mjs          the instrument's checks, with every section and the rule of tria.json: prova-sortida-2.txt
#   4. relectura.mjs       entry 32's two records, read again: relectura-sortida.txt
# It stops before starting if the copy is not at COMMIT, if a followed file has changes or a .js or .mjs is not followed, if tria.json is
# missing, if an output of this launch is already there, or if another launch holds the lock; and at the first step that fails (its exit
# code, taken right after it ends, or no output), without starting the next. Each step's stderr in its own .err file; one line per step in
# llanca-2.log.
set -u
AQUI=fase2/resultats/arrelament/tancament
ts() { date '+%Y-%m-%d %H:%M:%S'; }
log() { echo "$(ts) $*" >> "$AQUI/llanca-2.log"; }
commit="${1:-}"
[ -n "$commit" ] && [ $# -eq 1 ] || { echo "usage: bash $AQUI/llanca-2.sh COMMIT"; exit 2; }
[ "$(git rev-parse HEAD)" = "$(git rev-parse "$commit")" ] || { log "stopped: the copy is not at $commit"; exit 1; }
[ -z "$(git status --porcelain --untracked-files=no)" ] || { log "stopped: a followed file has changes"; exit 1; }
[ -z "$(git status --porcelain -- '*.js' '*.mjs')" ] || { log "stopped: a .js or .mjs has changes or is not followed"; exit 1; }
[ -s "$AQUI/tria.json" ] || { log "stopped: no tria.json"; exit 1; }
for f in prova-sortida-2.txt relectura-sortida.txt; do
  [ -e "$AQUI/$f" ] && { log "stopped: $f is already there"; exit 1; }
done
mkdir "$AQUI/llanca.lock" 2>/dev/null || { log "stopped: another launch holds the lock"; exit 1; }
trap 'rmdir "$AQUI/llanca.lock"' EXIT
log "starts at $(git rev-parse --short HEAD), $(node --version)"
step() {
  local name="$1" outf="$2"; shift 2
  log "starts $name"
  node "$@" > "$AQUI/$outf" 2> "$AQUI/${outf%.txt}.err"
  local codi=$?
  if [ $codi -ne 0 ] || [ ! -s "$AQUI/$outf" ]; then log "fails $name: exit code $codi"; log "stopped: $name"; exit 1; fi
  log "ends $name: exit code $codi"
}
step "the instrument's checks" prova-sortida-2.txt "$AQUI/prova2.mjs"
step 'the records read again' relectura-sortida.txt "$AQUI/relectura.mjs"
log "finished: steps 3 and 4"
