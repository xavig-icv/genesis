#!/usr/bin/env bash
# The counter (exploratory; the note, README.md): the note's computation, its two steps in order, from the root of a clean copy at COMMIT (the
# note's), at low priority (set by whoever launches it).
#
#   bash fase2/resultats/arrelament/comptador/llanca.sh COMMIT
#
#   1. prova3.mjs     the instrument's checks, with every section and the closing note's rule (tria.json): prova-sortida.txt
#   2. cadenes.mjs    entry 32's two windows made again, both at once: registres/ID.jsonl.gz, the console in consola/ID.log
# It stops before starting if the copy is not at COMMIT, if a followed file has changes or a .js or .mjs is not followed, if an output is
# already there, or if another launch holds the lock; after step 1 if any check failed (its exit code, taken right after it ends, and its
# last line, "every check passes"); and if a branch's exit code is not 0 or its record has no end line. Each step's stderr in its own file;
# one line per step in llanca.log. The analysis (analisi.mjs) is not run here: the outputs go into git first, as soon as the run ends.
set -u
AQUI=fase2/resultats/arrelament/comptador
ts() { date '+%Y-%m-%d %H:%M:%S'; }
log() { echo "$(ts) $*" >> "$AQUI/llanca.log"; }
complete() { [ -f "$1" ] && gzip -dc "$1" 2>/dev/null | tail -1 | grep -q '"type":"end"'; }
commit="${1:-}"
[ -n "$commit" ] && [ $# -eq 1 ] || { echo "usage: bash $AQUI/llanca.sh COMMIT"; exit 2; }
[ "$(git rev-parse HEAD)" = "$(git rev-parse "$commit")" ] || { log "stopped: the copy is not at $commit"; exit 1; }
[ -z "$(git status --porcelain --untracked-files=no)" ] || { log "stopped: a followed file has changes"; exit 1; }
[ -z "$(git status --porcelain -- '*.js' '*.mjs')" ] || { log "stopped: a .js or .mjs has changes or is not followed"; exit 1; }
for f in prova-sortida.txt registres consola; do
  [ -e "$AQUI/$f" ] && { log "stopped: $f is already there"; exit 1; }
done
mkdir "$AQUI/llanca.lock" 2>/dev/null || { log "stopped: another launch holds the lock"; exit 1; }
trap 'rmdir "$AQUI/llanca.lock"' EXIT
log "starts at $(git rev-parse --short HEAD), $(node --version)"
log "starts the instrument's checks"
node "$AQUI/prova3.mjs" > "$AQUI/prova-sortida.txt" 2> "$AQUI/prova-sortida.err"
codi=$?
if [ $codi -ne 0 ] || ! tail -1 "$AQUI/prova-sortida.txt" | grep -qx 'every check passes'; then log "fails the instrument's checks: exit code $codi"; log "stopped: the instrument's checks"; exit 1; fi
log "ends the instrument's checks: exit code $codi"
mkdir -p "$AQUI/registres" "$AQUI/consola"
one() {
  local id="$1" rec="$AQUI/registres/$1.jsonl.gz"
  log "starts $id"
  node "$AQUI/cadenes.mjs" "$id" > "$AQUI/consola/$id.log" 2>&1
  local c=$?
  if [ $c -ne 0 ] || ! complete "$rec"; then log "fails $id: exit code $c"; return 1; fi
  log "ends $id: exit code $c"
}
ids="7014-continue-natural 7037-shuffle-all-natural"
for id in $ids; do one "$id" & done
wait
done_all=1
for id in $ids; do complete "$AQUI/registres/$id.jsonl.gz" || done_all=0; done
if [ $done_all -eq 1 ]; then log "finished: the checks and both records"; else log "stopped: a record is not complete"; exit 1; fi
