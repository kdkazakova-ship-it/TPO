#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <selected_config> [thread counts...]" >&2
  echo "Example: $0 3 13 16 20 24 28 32" >&2
  exit 1
fi

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PLAN="$ROOT/jmeter/tpo4_test_plan.jmx"
CONFIG="$1"
shift

THREADS=("$@")
if [[ ${#THREADS[@]} -eq 0 ]]; then
  THREADS=(13 16 20 24 28 32 36 40)
fi

mkdir -p "$ROOT/results/stress" "$ROOT/reports/stress"

for threads in "${THREADS[@]}"; do
  rm -f "$ROOT/results/stress/config_${CONFIG}_${threads}_users.jtl"
  rm -rf "$ROOT/reports/stress/config_${CONFIG}_${threads}_users"
  throughput=$((threads * 20))
  jmeter -n \
    -t "$PLAN" \
    -l "$ROOT/results/stress/config_${CONFIG}_${threads}_users.jtl" \
    -e -o "$ROOT/reports/stress/config_${CONFIG}_${threads}_users" \
    -Jhost=localhost \
    -Jport=8080 \
    -Jconfig="$CONFIG" \
    -Jthreads="$threads" \
    -Jramp="$threads" \
    -Jduration="${DURATION:-120}" \
    -JrpmPerUser=20 \
    -Jthroughput="$throughput" \
    -JmaxResponseMs=500
done
