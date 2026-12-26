#!/bin/sh
set -eu
base=$(CDPATH='' cd "$(dirname "$0")" && pwd)
cd "${1:?Please provide the original game directory}"
test -f src/core/game.ts && test -f tools/report.ts || { echo "Missing game source" >&2; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for name in 首轮 时差 观察; do
  node "$base/$name.mjs" > "$tmp/out"
  cmp "$base/results/${name}结果.txt" "$tmp/out"
  echo "$name ✓"
done
node tools/report.ts --runs 40 --days 60 > "$tmp/out"
cmp "$base/results/陪伴模拟.txt" "$tmp/out"
echo '陪伴模拟 ✓'
