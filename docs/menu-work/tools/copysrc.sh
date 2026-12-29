#!/bin/bash
# the style parts and my small tools, kept with the branch (docs/menu-work/ never goes into the published game)
S=/tmp/claude-0/s/510948832596/scratchpad; U=$S/ui1; T=$S/bj/docs/menu-work; mkdir -p $T/src $T/tools
cd $U && cp src/px.win1.css src/home.css src/home.js src/skin.css $T/src/
for f in $(sed -n 's/.*cat \(src\/px\.win1\.css .*\) > src\/px\.css.*/\1/p' build.sh); do case $f in src/*) ;; *) cp $f $T/src/;; esac; done
cp build.sh buildtry.sh wire.py mkall.py everyall.cjs ef.cjs skel.cjs dom.cjs why.cjs menu.cjs pics.cjs save.sh copysrc.sh unit.sh go3.sh n40.txt full.txt $T/tools/ 2>/dev/null
cp /dev/shm/kvm/cr/sh.py /dev/shm/kvm/t1.sh $T/tools/
