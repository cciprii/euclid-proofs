#!/usr/bin/env bash
# Run from any directory. The test process must propagate failures to the shell.
set -euo pipefail
cd "$(dirname "$0")/.."
if command -v node >/dev/null; then
  runtime=node
elif [[ -x /usr/share/code/code ]]; then
  export ELECTRON_RUN_AS_NODE=1
  runtime=/usr/share/code/code
else
  echo "Install Node.js 24 to run the test suite." >&2
  exit 1
fi
mkdir -p reports
"$runtime" --test --test-isolation=none --experimental-test-coverage \
  --test-coverage-include='app/**/*.mjs' \
  --test-coverage-lines=99 --test-coverage-functions=99 --test-coverage-branches=99 \
  --test-reporter=spec --test-reporter-destination=stdout \
  --test-reporter=lcov --test-reporter-destination=reports/coverage.info \
  tests/*.test.mjs
"$runtime" scripts/reference.mjs
