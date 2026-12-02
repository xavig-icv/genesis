#!/usr/bin/env bash
# The instrument, decided by heredity (exploratory; the note, README.md): the two real windows through cadenes.mjs, both at once, from the
# root of a clean copy at COMMIT, at low priority (set by whoever launches it).
#
#   bash fase2/resultats/arrelament/herencia/llanca.sh COMMIT
#
# It stops before starting if the copy is not at COMMIT, if a followed file has changes or a .js or .mjs is not followed, if the
# instrument's checks (prova-sortida.txt) did not all pass, or if another launch holds the lock. A branch whose record is complete (its final
# line) is skipped. One line per step in llanca.log, with each branch's exit code taken right after it ends; the console of each branch in
# consola/ID.log.
set -u
AQUI=fase2/resultats/arrelament/herencia
ts() { date '+%Y-%m-%d %H:%M:%S'; }
log() { echo "$(ts) $*" >> "$AQUI/llanca.log"; }
complete() { [ -f "$1" ] && gzip -dc "$1" 2>/dev/null | tail -1 | grep -q '"type":"end"'; }
commit="${1:-}"
[ -n "$commit" ] && [ $# -eq 1 ] || { echo "usage: bash $AQUI/llanca.sh COMMIT"; exit 2; }
[ "$(git rev-parse HEAD)" = "$(git rev-parse "$commit")" ] || { log "stopped: the copy is not at $commit"; exit 1; }
[ -z "$(git status --porcelain --untracked-files=no)" ] || { log "stopped: a followed file has changes"; exit 1; }
[ -z "$(git status --porcelain -- '*.js' '*.mjs')" ] || { log "stopped: a .js or .mjs has changes or is not followed"; exit 1; }
tail -1 "$AQUI/prova-sortida.txt" 2>/dev/null | grep -qx 'every check passes' || { log "stopped: the instrument's checks did not all pass"; exit 1; }
mkdir "$AQUI/llanca.lock" 2>/dev/null || { log "stopped: another launch holds the lock"; exit 1; }
trap 'rmdir "$AQUI/llanca.lock"' EXIT
mkdir -p "$AQUI/registres" "$AQUI/consola"
log "starts at $(git rev-parse --short HEAD), $(node --version)"
one() {
  local id="$1" rec="$AQUI/registres/$1.jsonl.gz"
  if complete "$rec"; then log "already done $id"; return 0; fi
  log "starts $id"
  node "$AQUI/cadenes.mjs" "$id" > "$AQUI/consola/$id.log" 2>&1
  local codi=$?
  if [ $codi -ne 0 ] || ! complete "$rec"; then log "fails $id: exit code $codi"; return 1; fi
  log "ends $id: exit code $codi"
}
ids="7014-continue-natural 7037-shuffle-all-natural"
for id in $ids; do one "$id" & done
wait
done_all=1
for id in $ids; do complete "$AQUI/registres/$id.jsonl.gz" || done_all=0; done
if [ $done_all -eq 1 ]; then log "finished: both branches complete"; else log "stopped: a branch is not complete"; fi
