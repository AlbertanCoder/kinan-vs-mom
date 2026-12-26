# Cutscene fixes, Dec 26

Every scene was played by the game's own code against a clock, and the start, end and length of every voice was written down (normal speed, 1.2 s internet delay, 8 to 10 pictures a second, skipping). No sound was listened to, and no real phone or browser was used: please run your own scene tests after putting a patch in.

## 1. christmas-and-worlds-1-to-15.patch
For the build on `claude/determined-cray-ix5kc5`, commit `6ad834a` (only `index.html`). The commit before this folder on this branch, `claude/cutscene-fixes`, is the same change already put in, so it can also be cherry-picked. It also goes onto `claude/bahamas-world-12` at `b8952e3` with `git apply --3way`, without a conflict. Raise the build number in `index.html` and `sw.js` yourself.

Nobody talks over anybody by accident at normal speed. Two faults were found:

**A. Slow internet cuts off last words** (World 11 ending, final ending, the ten escapes). A line only began to load when its moment came, so it began late and the next line cut it. Now a scene's recordings are fetched when it starts, and a line that still began late is heard to its end, 4 seconds more at most.

| scene, 1.2 s delay | lines that lost speech, before | after |
|---|---|---|
| World 11 ending | 8 of 15 (0.13 to 0.29 s each) | 0 |
| final ending | 4 of 10 (0.22 to 0.29 s each) | 0 |
| escapes 2, 3, 7, 8 (1.5 s delay) | 6 (0.30 to 0.89 s each) | 0 |

At normal speed every line starts within 0.04 s of where it did.

**B. A film did not silence who was still talking.** The films play voices on a player of their own, and only the story line was stopped, not a boss's line or a shout. Made to happen on purpose (a long line started just before the film): a belt film 7.44 s of two voices before, 0 after; the last Christmas film 7.71 s before, 0 after. It was not seen to happen by itself.

Left alone on purpose: the two laughs under Kinan's sliding line in the Christmas opening (about 70 and 72 s). They are written as a voice over a voice.

## 2. New Year's build: nothing to put in
`new-years-eve` at `d44f882` (build 124) already has its own fix, and it measures clean.

| opening | 0b187b6 (build 123) | d44f882 (build 124) |
|---|---|---|
| lines cut off | 3 (2.8, 2.3 and 4.9 s lost) | 0 |
| two voices at once | 0 | 0 |
| length, flat pictures / 3D start | 74.7 / 80.7 s | 86.3 / 92.4 s |

Also clean with a 1.2 s delay, at 8 pictures a second and after skips; the other film too.
