#!/bin/bash
# Checks Day as it is and at fixed moments, with the iphone-widget-builder checker. Scratch goes to .build/
# Usage: CHECKER=/path/to/iphone-widget-builder tools/check_day.sh [moments]
# DATA=/path/to/data.json takes other data than the sample. Keep real data out of this repository.
set -u
S=${CHECKER:?set CHECKER to the iphone-widget-builder folder}
export TZ=America/Los_Angeles
ROOT=$(cd "$(dirname "$0")/.." && pwd); B=$ROOT/.build; DATA=${DATA:-$ROOT/widgets/day/data.json}
[ $# = 0 ] && set -- main morning live today night done empty
one(){ m=$1; d=$B/$m; mkdir -p "$d"; rm -f "$d"/*.svg "$d"/.rounds.json; cp "$ROOT"/widgets/day/{widget.js,widget.json,look.json} "$d"/; cp "$DATA" "$d/data.json"; echo "Sample task for the checker only. The real one stays out of this repository." > "$d/task.txt"
[ $m = main ] || node "$ROOT/tools/at.js" $m "$d"
for i in 1 2 3 4; do echo "// $i" >> "$d/widget.js"; node "$S/check.mjs" "$d" > "$d/out.txt" 2>&1; [ -f "$d/large.svg" ] && break; done; }
for m in "$@"; do one $m & while [ $(jobs -rp | wc -l) -ge 3 ]; do wait -n; done; done; wait
for m in "$@"; do echo "== $m"; sed '/^Kind/q' "$B/$m/out.txt" | grep "^- \|^Kind" | cut -c1-330; done
