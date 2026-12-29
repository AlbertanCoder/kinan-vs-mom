#!/bin/bash
# go3.sh <out> <project> <list>: three workers share the list, ends when all are done
cd /tmp/claude-0/s/510948832596/scratchpad/ui1
for p in 5395 5396 5397; do ./run.sh $1 $p $2 $PWD/$3 & done; wait; cat $1/summary.txt | grep -v "rc0" ; wc -l < $1/summary.txt
