# Fixes that wait for a yes (not in the game on this branch)
- `bugs-only/`: dark levels and boss lines on upright phones (for the December 26 release, on top of commit a2f61dc).
- `0001-Phone-held-sideways...`: the same plus the three phone fixes: buttons no longer stand on Kinan, bigger talk, no donation link (on top of a2f61dc).
- `tryout-pack.cjs`: makes the private try-out copy of the new look (node tryout-pack.cjs <game folder> <new folder>).

- `0002-Upright-phones-Safari...`: on top of 0001: the dark of the sky no longer lies over the level on an upright phone in Safari's engine (answer A, December 25: 0001 and 0002 together are the December 26 version).

## Checks for the December 26 version (2026-12-25)

- `upgrade-check.cjs <old folder> <new folder>`: a device plays on build 102 with its offline copy, then build 103 comes to the same address. Save, volumes, difficulty and map place stay; the old offline copy goes away; levels start with and without internet.
- `device-check.cjs`: Firefox and Safari's engine (WebKitGTK) at phone, tablet and laptop size. WebKitGTK is a desktop browser: it always answers "there is a mouse", and its driver's taps arrive as `mouse`. So no touch buttons show there until a real `touch` pointer event comes (the check sends one). An iPhone or iPad answers "no mouse" by itself. A missing button in this engine without that event is not a bug in the game.
