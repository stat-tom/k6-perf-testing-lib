#!/usr/bin/env bash
exec "$(dirname "$0")/_run.sh" tests/smoke/smoke-test.js smoke "$@"
