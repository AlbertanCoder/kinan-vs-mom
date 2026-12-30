#!/bin/bash
# t.sh <port> <specs...>: one half of a test run, 2 browsers; run two of them side by side (4 cores). env T seconds, TO ms, P project
p=$1; shift; mkdir -p /dev/shm/kvm; L=/dev/shm/kvm/t$p.log; cd /tmp/claude-0/s/510948832596/scratchpad/bj/app
TMPDIR=/dev/shm/kvm NODE_PATH=$(npm root -g) PLAYWRIGHT_BROWSERS_PATH=/tmp/claude-0/s/510948832596/scratchpad/pw KVM_PORT=$p timeout ${T:-560} npx playwright test "$@" --workers=2 --project=${P:-desktop-chromium} --trace off --timeout=${TO:-90000} --reporter=line --output=/dev/shm/kvm/to$p > $L 2>&1; echo "== $p rc $?"
grep -v "^\[" $L | grep -v "^ *$" | grep "^  [0-9]*) \|Error:\|^    [-+]\|Expected\|Received\|waiting for\|passed\|failed\|did not run\|interrupted\|^    > " | cut -c1-230 | head -${N:-900}
