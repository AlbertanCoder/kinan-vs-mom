# The menus: what is left, in small sections

How to use this file: read this index, open ONE section, finish it, write down its result here, close it, open the next one.
This folder stays on the work branch. It never goes into the published game (take out `docs/menu-work` and `docs/menu-pictures` before publishing).

Goal: every page of the menus looks like one finished game somebody would pay for; easy to find, not crowded, nothing cut, nothing half empty, on phones, tablets and computers. A fresh blind reviewer grades the whole menu; the aim is 8.5.
Pass mark (changed Dec 29): two more real polishes, then online with 8 or more from the outside Inspector on the exact commit; polishing goes on after that.
Usage: at 90% of the week start nothing new, commit, push, write down where things are; stopped by 95%.

| # | Section | Status | Commit |
|---|---------|--------|--------|
| 0 | One page frame: shop, help, films, settings, levels, race and fight pages, the Original's page | done | first commit with this file |
| 1 | [World Builder: list of faults for its owner](sections/1-builder.md) | handed over: another branch redesigns the Builder, its `builder/` wins at the join | set aside in a commit of its own, taken back out |
| 2 | [Small phones: 568x320, 320x568, 360x640, 667x375](sections/2-small-phones.md) | done |  this one |
| 3 | [World map, room, moves, editor and practice buttons](sections/3-map-room.md) | done |  this one |
| 4 | [Whole check at ten sizes, and tests that keep it so](sections/4-check.md) | done | this one |
| 5 | [Fresh blind review](sections/5-review.md) | done: 8.0, 8.2 without the Builder; its faults fixed after it | this one |
| 6 | [Join with the live game, full tests, report the commit](sections/6-join.md) | waits for the release before it | |
| 7 | [Map list of Dec 26: small spots on the maps](sections/7-maps.md) | fixed on a local branch, waits | |

Scores of the blind reviews so far: 8.1, 8.3, 8.1, 8.3, 7.8, 8.3, 8.3 (last: 02213c5; 8.6 without the World Builder). What held them back, and why: `docs/MENU_NOTES.md`.

## Decided, not to be opened again
- Front page: big picture, one yellow button, small cards of the games below. One colour per game. Yellow is only for the one main action, cream is "chosen".
- Bar with Games, Shop, Room, Pets, Settings: on top on wide screens, at the bottom on upright phones, with icons.
- One pause menu for every game. Pages instead of scrolling. Three word sizes: `--w1`, `--w2`, `--w3`.
- Buttons are drawn as pixel keys. Pixelify for titles and buttons, Nunito for sentences. Drawn icons, no emoji.
- Left and right on the left thumb, kick and jump on the right.
- Nothing in the public version tells what is not out yet.

## Where things are
- `index.html`: the game. The menu styles stand between `HOME CSS START` and `HOME CSS END`, made from `docs/menu-work/src/*.css` in the order in `tools/build.sh`. The front page's code stands between `HOME START` and `HOME END` and comes from `src/home.js`. Change the parts, not the block.
- `builder/*.js`: World Builder. `map/engine.js`, `looks/maps.js`: maps. `looks/worlds`, `looks/films`: pictures made by `tools/menu-pics`.
- Tools (`tools/`): `everyall.cjs <port> <sizes> <folder> <pages>` photographs every page and lists cut, low, empty and doubled words; `skel.cjs` prints a page's boxes; `dom.cjs` its markup; `sh.py` puts pictures on one sheet; `menu.cjs` runs the menu in Safari's engine; `t1.sh` runs single test files.
- Sizes: P 844x390, p 667x375, S 568x320, U 390x844, u 360x640, s 320x568, T 1180x820, t 820x1180, L 1366x768, H 1920x1080.

## The join of 30 December (build 135)
- Base: f6a80e5 (World Builder's front door, racing, New Year's). `builder/` and its tests are theirs, whole. The voice list is both lists together.
- My styles for the Builder's pages are out: `tools/nobuild.py` takes every rule away that names something only `builder/*.js` makes. `src/bjoin.css` holds what their pages need in this frame (solid grounds under words, air between keys, words that fit).
- Kept from theirs in the page: `gamePics` / `GAME_PICS`, the moving pictures of their front page.
- The Last Lap has a button of its own on the Family Kart card.
