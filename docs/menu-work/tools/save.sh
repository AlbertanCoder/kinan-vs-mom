#!/bin/bash
# save.sh "message": scan, commit what I changed, push to the work branch
cd /tmp/claude-0/s/510948832596/scratchpad/bj || exit 1
../ui1/copysrc.sh
git checkout -- app/kick-shots app/v2-shots 2>/dev/null
git add index.html sw.js map/engine.js app/tests docs/menu-pictures docs/MENU_NOTES.md tools/font home tools/menu-pics looks/worlds looks/levels looks/moves.webp looks/films docs/menu-work
C="$(cat ../gift.code)"; n=$(git diff --cached origin/main -- . ':(exclude)present' | grep -aciF -e "$C" -e "${C// /}"); [ "$n" = 0 ] || { echo "SECRET FOUND $n"; exit 1; }
echo "$1" > ../ui1/msg9.txt; cat ../ui1/msgt.txt >> ../ui1/msg9.txt
git commit -q -F ../ui1/msg9.txt && git push origin HEAD:claude/determined-cray-ix5kc5 2>&1 | tail -1; git status --short | grep -v '^??' | head -5; git log -1 --format=%h
