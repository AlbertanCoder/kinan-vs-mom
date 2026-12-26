# Why Family Kart and Family Brawl got 6.5 (2026-12-26), and what changes

The Inspector scored build 108: Kart look 6, tracks 6; Brawl look 5.5, fighting 6.5, controls 6.5. Found by playing the same spots, before any fix.

1. **Most likely it saw the backup look.** `paperWarm()` kept the 3D paper look off for every browser that is driven by a program (`navigator.webdriver`), so that tests run fast.
   A checker that plays by script got the simple look that is meant for very weak phones: block vehicles that fill the road, plain backgrounds. This cannot be proven from here, but its words fit that look and not the other.
2. **Kart, both looks:** GAS has to be held on a phone, and with GAS, BRAKE, HOP, ITEM and the special there are five buttons over the right half of the road.
3. **Kart:** six tracks in the list. The ten places of The Last Lap were not in it.
4. **Kart, simple look:** the bus, the vac truck and the washer are drawn at full size right in front of the camera.
5. **Brawl, both looks:** the camera keeps all four fighters in the picture, so on a phone each is about 45 to 55 dots of 390 high.
6. **Brawl:** the word of a hit is written over the fighters.
7. **Brawl:** on Easy the computer hardly blocks, never punishes and hardly learns, and the same punch is worth as much the tenth time as the first: mashing wins.
8. **Brawl:** eight round buttons, up and down the smallest.

## What changed (build 113)
1. Only our own tests (`?devtools=1` without `kinan-paper-test`) get the quick look. Any other program sees what a person sees, and is not moved to the simple look because its computer draws slowly. A checker's browser needs WebGL switched on. `?devtools=1&look3d` gives the 3D look with the test hooks.
2. Phones and tablets: automatic gas is on until he switches it off. The GAS button is gone then, HOP is big in its place, BRAKE still brakes. HOP at the last candle is the quick start.
3. Sixteen tracks: the ten rally places are in the list. Three are open for everybody, the others once he has raced there in the story. With the family's own rides nobody tells the story, and what happens on the road happens all the same.
4. The big rides are about 30 % smaller in the simple look.
5. The picture of a brawl stays close to him and whoever is nearest (it starts with everybody) and goes back as far as it must, so that he and the floor are always in it; arrows show the others. The camera of the rules is as it was, so online fights stay the same. Measured on a phone held sideways, 5000 pictures each: fighters about 50 to 60 % bigger (middle zoom 1.02 to 1.50 with two, 0.92 to 1.47 with four); he and the floor in 100 %, the nearest rival in 95 to 99 %. The camera also counts the fight's own time, so a program that plays step by step sees what a person sees.
6. The word of a hit flies off to the side of the hit.
7. Easy has a second face (`CPU_WISE`) for whoever only presses the punch. Measured with two robots that run at them and punch, against one and three rivals: 43 of 48 before, 31 of 60 now. A robot that mixes like a child: 18 of 24 before, 27 of 32 now.
8. Bigger buttons in a brawl on phones (fist 64, JUMP 72, up and down 54 dots at least).

## Our own grade (from pictures and robots, before the Inspector)
| | Kart | Brawl |
|---|---|---|
| Driving / fighting (30) | 8 | 8 |
| Tracks, racers / fighters, stages (30) | 8.5 | 8 |
| Look (20) | 8.5 | 8.5 |
| Controls (8) | 8 | 8 |
| New player (5) | 8 | 7.5 |
| Bugs (5) | 8 | 7.5 |
| Together | 8.3 | 8.1 |

Known and small: the YOU sign covers his face for a moment at the very top; the simple look is still plain (about 7); buttons can cover a rival near the right edge (they turn faint). Not tried: real phones, sound by ear.
