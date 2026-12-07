#!/usr/bin/env bash
# The instrument, closed (exploratory; the note, README.md): the note's computation, its four steps in order, from the root of a clean copy
# at COMMIT (the note's), at low priority (set by whoever launches it).
#
#   bash fase2/resultats/arrelament/tancament/llanca.sh COMMIT
#
#   1. elige.mjs --short   the short test (8 chains a world, no tria.json): elige-curta-sortida.txt
#   2. elige.mjs           the window rule chosen on the test worlds: elige-sortida.txt and tria.json
#   3. prova2.mjs          the instrument's checks, with every section and the rule of tria.json: prova-sortida.txt
#   4. relectura.mjs       entry 32's two records, read again: relectura-sortida.txt
# It stops before starting if the copy is not at COMMIT, if a followed file has changes or a .js or .mjs is not followed, if tria.json or
# an output is already there, or if another launch holds the lock; and at the first step that fails (its exit code, taken right after it
# ends, or no output), without starting the next. Each step's stderr in its own .err file; one line per step in llanca.log.
set -u
AQUI=fase2/resultats/arrelament/tancament
ts() { date '+%Y-%m-%d %H:%M:%S'; }
log() { echo "$(ts) $*" >> "$AQUI/llanca.log"; }
commit="${1:-}"
[ -n "$commit" ] && [ $# -eq 1 ] || { echo "usage: bash $AQUI/llanca.sh COMMIT"; exit 2; }
[ "$(git rev-parse HEAD)" = "$(git rev-parse "$commit")" ] || { log "stopped: the copy is not at $commit"; exit 1; }
[ -z "$(git status --porcelain --untracked-files=no)" ] || { log "stopped: a followed file has changes"; exit 1; }
[ -z "$(git status --porcelain -- '*.js' '*.mjs')" ] || { log "stopped: a .js or .mjs has changes or is not followed"; exit 1; }
for f in tria.json elige-curta-sortida.txt elige-sortida.txt prova-sortida.txt relectura-sortida.txt; do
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
step 'the short test of the choice' elige-curta-sortida.txt "$AQUI/elige.mjs" --short
step 'the choice of the window rule' elige-sortida.txt "$AQUI/elige.mjs"
[ -s "$AQUI/tria.json" ] || { log "stopped: no tria.json"; exit 1; }
step "the instrument's checks" prova-sortida.txt "$AQUI/prova2.mjs"
step 'the records read again' relectura-sortida.txt "$AQUI/relectura.mjs"
log "finished: the four steps"
