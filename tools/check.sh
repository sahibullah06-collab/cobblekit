#!/bin/sh
# Build the site and run every check. Usage: sh tools/check.sh
set -e
cd "$(dirname "$0")/.."
python3 -I tools/build.py
python3 -I tools/links.py
node tools/serve.js dist 8799 & S=$!
trap 'kill $S' EXIT
sleep 1
BASE=http://localhost:8799 node tools/test.js
BASE=http://localhost:8799 node tools/calc-test.js
