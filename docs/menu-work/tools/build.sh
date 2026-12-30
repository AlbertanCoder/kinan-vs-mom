#!/bin/bash
[ "$LOCKED" ] || exec env LOCKED=1 flock /dev/shm/kvm/build.lock "$0" "$@"
# the style parts, in this order, into the page
cd /tmp/claude-0/s/510948832596/scratchpad/ui1 && cat src/px.win1.css bfront.css bfront2.css bfront3.css win4.css win5.css win6.css build.css panel.css r9.css phb.css pick.css scale.css mapw.css rooms.css tabs1.css moves.css edit.css small1.css small2.css small3.css small4.css levels.css frame.css shop.css bframe.css kb.css rest.css hlines.css > src/px.css && python3 nobuild.py && python3 wire.py next.html next.html && cp ../bj/next.html ../bj/index.html
