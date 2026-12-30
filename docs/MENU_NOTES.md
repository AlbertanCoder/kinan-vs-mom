# Why the menus stay between 8.1 and 8.3

Written 28 December 2026, from the last five blind reviews and from measuring every page.

## The scores

| Version | Whole | Finding a game | Beauty | Reading | Pages match | Small screens |
|---|---|---|---|---|---|---|
| f7ffb12 | 8.3 | 9.2 | 8.7 | 7.9 | 7.4 | 8.0 |
| 4c01331 | 8.1 | 9.0 | 8.7 | 7.6 | 7.9 | 7.9 |
| bde03b4 | 8.3 | 9.1 | 8.9 | 7.7 | 7.7 | 8.2 |
| 6acaa3d | 8.1 | 9.2 | 8.6 | 7.2 | 7.1 | 8.2 |
| f13df7c | 8.3 | 9.1 | 8.9 | 7.5 | 7.7 | 8.1 |

The whole score is close to the plain average of the other five. Finding a game and beauty are near their top. So 8.5 needs reading, matching and small screens all above 8. Fixing one fault at a time never did that: each review found the next fault in the same few places.

## Why reading stays under 8

1. **Words are shrunk until they fit.** There is no smallest size. On a phone held sideways (844 x 390) the share of words under 14 px is 86% on Pick a stage, 80% on Pick a track, 80% on the building screen, 56% on Pick a ride and 49% on Pick a fighter.
2. **Too many sizes.** 22 different word sizes across the pages, 12 of them on Pick a fighter alone. Nothing tells the eye what is a title, a button or a note.
3. **Too much at once.** The pages with the smallest words are the ones that try to show everything: 14 stages, 13 tracks, 28 buttons while building.
4. **Two letters read as another one.** Found on 29 December: the pixel font's own small c is almost shut, so "Pick" read as "Piok" and "10 locked" as "10 looked". Its a is an o with a tail. Both stand on every page, at every size.
5. **Words that need explaining.** "More", "Here", "Light", "Easy / Power".

## Why the pages do not match

1. **The building screen is an older design with new colours.** It is named in all five reviews. It has its own small buttons, its own panels, its own way to the menu and its own way out.
2. **The same thing sits in different places.** Help is on the first page of the race and fight menus but under More in a level. The Shop is in a level's menu but not in a race or a fight.
3. **Button heights are set page by page.** Pick a fighter has 7 different heights, the front page 3.

## The rules from now on

- Three word sizes on a phone: title 20 px, button 16 px, note 14 px. Nothing under 14 px. If it does not fit, it is cut or moved, never shrunk.
- On a tablet and a laptop also three: 34, 21 and 17 px. (There were 18, from 12 to 37.)
- Two button heights on a phone: 44 px and 52 px.
- A phone page shows at most about 12 things to press. The rest is one tap away, behind a word that says what is there.
- One pause menu for every game: same buttons, same order.

## The order of work

1. Done: the building screen on phones. 28 buttons became 13, and no word is under 14 px. A test keeps it that way on six phone sizes.
2. Done: the pick pages (fighter, stage, ride, track) and every other menu page on a phone use three word sizes: 14, 16 and a title. Locked stages and tracks stand behind one card. A test keeps it that way on four phone sizes.
3. Done: one pause menu. Resume, then the same six buttons in the same six places in a level, a race and a fight: Restart, the way out, the game's own one, Settings, How to play, All games. "More" is gone. The World Builder has four of them, and its help shows the first steps on the level he is building.
4. Done: the world map uses the same word sizes. A level's number is not said twice any more, and on a phone the map shows only the place, the candles and MENU. His belt is on the map's menu, and what he saves for is in the shop.
5. Done: the same three sizes on tablets and laptops, and a clear c and a in the game's letters.
6. Then one new blind review, not one after every step.

## The review after that: 7.8

14e05e4 was looked at blind on 29 December: whole 7.8, finding a game 8.6, beauty 8.0, reading 7.6, matching 7.5, small screens 7.2. Lower than before, although the main pages were better. Why:

1. **The rules reached only the main pages.** The front page, the shop, the map, the pause menu and the pick pages were called as good as a bought game. The pages one step deeper (moves, help, Christmas book, the online room, the track editor, the lists of the World Builder) still had their old look, and a reviewer opens every one of them.
2. **Bigger words made new faults.** Words that were 12 px became 14 or 16, in boxes made for 12. Some ran into each other on a phone held sideways.
3. **Four kinds of tabs**, four places for them.
4. **Pictures from the phone.** Emoji beside drawn icons, and they look different on every device.

What was done about each, as a rule for every page and not one by one:

- One strip of tabs, in the head of the page, beside Back.
- The deeper pages use the same three word sizes, the same solid cards and the same head. Back stands on the same spot everywhere.
- Fewer words. The moves, the help, the hints of the track editor and the rules of a fight were cut to what one needs. "Everyone for themselves" is "No teams".
- Every picture on a menu page and on the fight buttons is drawn in the game's own pixels.
- One name for one thing: Spring, Safe mode, Save and leave.
- An empty list is one card that says what goes there, with its button on it.
- Locked stages and tracks show their own picture in the dark. Back turns the page round first.
- `app/tests/e2e/menu-deeper.spec.ts` checks 19 of the deeper pages on five screen sizes.
- The how-to films use the same cream card, the same sheet at the end and a drawn hand. Two of them (a race track, a brawl stage) still pressed buttons from before the editor had pages: fixed.

## The review after that: 8.3

1f19c8f was looked at blind on 29 December: whole 8.3, finding a game 8.8, beauty 8.2, reading 8.2, matching 8.2, small screens 8.3. Good again, but the same spot as in four reviews before. Two causes, both in how it was checked and not in single pages:

1. **My checks used a new save.** Somebody who opens the game for the first time sees short lists. Somebody who has played for a week sees all fifteen worlds, eleven levels in one of them, results with five places, own tracks and stages. Those pages were never looked at, and that is where words were cut and rows fell off the page.
2. **No common frame on big screens.** On a tablet or a computer every page had its own width. One ended in the middle of the screen, the next went to the edge, and the lower half was often empty.

What was done, as a rule for every page:

- One page frame: the same left and right edge on every page, and what a page shows fills it. Few cards become big cards, many become small ones; nothing hangs in a corner.
- Results after a race and a fight stand on one page on every phone. What goes first when it is tight are the sums and the names of the rides, never the size of the words.
- The checks use three saves now: a new one, one with everything seen, and one with own levels, tracks and stages.
- `app/tests/e2e/menu-frame.spec.ts` measures the edges, the lowest point and cut words of 15 pages on four big and six small screens, the full lists of worlds and levels, and the results of a real race and a real fight.
- Tall upright phones got the same rule after the big screens: rides, fighters, rules, levels, moves, help and rooms use the page down to the bar. The Original's page shows its stages as a strip of numbers there, like its worlds.
- The lowest phones (568x320) show all sound settings on one page; before, the last one stood under the edge and nothing said so.
- The picture of a world no longer flashes up as a few big blocks while it loads.
- The World Builder is redesigned on a branch of its own; the faults found here are listed in `docs/menu-work/sections/1-builder.md`.

## The review after that: 8.3, and 8.6 without the World Builder

02213c5 was looked at blind on 29 December: finding a game 8.8, beauty 8.3, reading 8.5, matching 8.1, small screens 8.4. The World Builder is another branch's work; the rest had three causes:

1. **Few things stretched into big boxes.** Settings and the rules had one switch in a box as large as a television. The tidy version was already in the game (the settings in a level, the rules on a phone), only not on big screens.
2. **Help without pictures.** Six blocks of text with an icon the size of a letter. The keys of a fight were not named at all, and Christmas showed the main game's help word for word.
3. **Half sentences.** "9 levels" on a locked hat, and locked stages in no order.

What was done, as a rule for every page:

- Settings and rules are one framed list everywhere: the question on the left (with a short line that says what it does), the answers on the right.
- Every help card has a little scene from the game's own figures: the jump, the kick, the drift, the shield. The keys are named on a computer. Christmas has its own page.
- A locked thing says "Beat 9 levels", and locked stages stand in the order they open.
- On the widest screens the room, the buttons over a row and the lowest row end where everything else ends.
- `menu-frame.spec.ts` checks the scenes, the headings of a row, the lists and the locked words.

## Second polish, what was added after the page check (2026-12-29)
- Every level's card shows its own place on the map (`looks/levels/`, cut by `tools/menu-pics/shoot.cjs` + `pack.py`); cards without room (low phones, windows under 700 px high) stay plain.
- Every move on the Moves page shows a picture out of a real fight (`looks/moves.webp`, `tools/menu-pics/moves.cjs` + `movepack.py`: the game plays all fifty moves by itself).
- Pets still to find are dark in their own colours instead of six times the same grey.
- Faults found by looking at 99 pages at ten sizes, fixed: race rules on top of each other and a picked outfit cut (568 x 320), the family's words under Play on a low map, race buttons too tight (320 wide), the Moves title cut in the menu of a fight on an upright phone, level names too tall at 1280 x 720.

## After the blind review of 173ccb0 (8.0 for the whole menu, 8.2 without the World Builder; 2026-12-29)
- Shop: with few candles the cards had no colour at all (the progress to the price and the card's colour used the same variable `--f`; the progress is `--pf` now). Every new player saw white words on a pale floor.
- Map: the name sign stands in the row of the buttons (`signAt` in `map/engine.js`), Kinan a little higher on wide screens; the road and the next stop stay free.
- Locked tracks: each card says what opens it, all on one page; the smallest phones keep one line for all.
- The menu of a pause wears its game's colours. Messages in the shop and with the pets don't lie on what was tapped.
- Settings on narrow phones held sideways: no row has a picture instead of two of four. Times of drivers still on the road are as large as the others.
- The Builder's faults of that review went to its owner's list (`docs/menu-work/sections/1-builder.md`).
