#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PLAN="$ROOT/jmeter/tpo4_test_plan.jmx"
mkdir -p "$ROOT/results/load" "$ROOT/reports/load"

for config in 1 2 3; do
  rm -f "$ROOT/results/load/config_${config}.jtl"
  rm -rf "$ROOT/reports/load/config_${config}"
  jmeter -n \
    -t "$PLAN" \
    -l "$ROOT/results/load/config_${config}.jtl" \
    -e -o "$ROOT/reports/load/config_${config}" \
    -Jhost=localhost \
    -Jport=8080 \
    -Jconfig="$config" \
    -Jthreads=13 \
    -Jramp=13 \
    -Jduration="${DURATION:-120}" \
    -JrpmPerUser=20 \
    -Jthroughput=260 \
    -JmaxResponseMs=500
done
