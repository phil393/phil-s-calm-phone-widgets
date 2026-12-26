#!/bin/bash
# Checks Day in each mode with the iphone-widget-builder checker. Scratch goes to .build/
# Usage: CHECKER=/path/to/iphone-widget-builder tools/check_day.sh
set -u
S=${CHECKER:?set CHECKER to the iphone-widget-builder folder}
ROOT=$(cd "$(dirname "$0")/.." && pwd); D=$ROOT/.build/day
mkdir -p "$D"; cp "$ROOT"/widgets/day/* "$D"/
cd "$ROOT/.build"
[ $# = 0 ] && set -- morning today night today-done night-done empty
one(){ m=$1; mkdir -p m-$m; cp $D/look.json $D/widget.json m-$m/; k=${m%-done}; [ $m = empty ] && k=today
sed "s/^const modeAt = .*/const modeAt = () => \"$k\";/" $D/widget.js > m-$m/base.js
[ $m = empty ] && sed -i '/^  today:/s/lines: .*/lines: [] },/' m-$m/base.js
case $m in *-done) sed -i 's/^const doneOf = .*/const doneOf = ctx => { const k = modeAt(ctx.now), all = MODES[k].lines.map(l => k + ":" + l.t), s = ctx.state.done; return all.filter(x => !s.includes(x)); };/' m-$m/base.js;; esac
for i in 1 2 3 4 5 6 7 8; do (cat m-$m/base.js; echo "// $i") > m-$m/widget.js; node $S/check.mjs $ROOT/.build/m-$m > m-$m/out.txt 2>&1; [ -f m-$m/large.svg ] && break; done; }
for m in "$@"; do rm -f "m-$m"/*.svg; done
for m in "$@"; do one $m & done
(node $S/check.mjs $D > main.txt 2>&1) & wait
for o in main.txt m-*/out.txt; do echo "== $o"; grep "^- [a-z]*(\|^- [a-z]*,\|^Kind" $o | cut -c1-200; done; ls -d m-*/large.svg
