# 1. Fresh eyes on the Builder
**Goal.** Shad called it a 5 or 6: "what if you wanted to just make a family brawl? How do you do that? … super hard to navigate"; wants at least an 8 for ease, design and power. Somebody who has not built it checks whether an 11-year-old finds his way with taps alone, and fixes the biggest thing in the way.
**Decided (do not reopen).** One front page with three big pictures (level, race, brawl); Keep building; ready-made roads and stages; ten named tools and More; Options holds size, can't-get-hurt, weight and Power; New level starts medium. Same pixel look as the opening screen.
**Files.** `builder/home.js` (pages, pictures, CSS), `builder/builder.js` (`builderMenu`, toolbar, `bOptsPanel`), `builder/party.js` (race and brawl makers), `builder/worlds.js`, `films.js`.
**Check.** Walk it with real taps (no `__k11` shortcuts after the start) at 667x375, 375x667, 1366x768 and 1024x768: from the opening screen make and play (a) a level with one brick and an enemy, (b) a drawn race and a ready-made one, (c) a brawl; share one, find it again, change it, delete it. Count taps, note every moment of doubt. Pictures of every page; look for cut words, empty halves, buttons under 40 px, two things that look alike.
**Known thin spots.** Laptop: large empty lower half on Make a race/level when nothing is made. A stage with a road or level never drawn shows an empty picture in Keep building. Upright: long names end in "…".
**Done.** Written grade for ease, design, power (each 8+), with before and after pictures; the fixes in; `builder*`, `nye-builder`, `party-menus`, `title-games` green in Chrome; section row updated.

## Results (2026-12-29)
Walked with real taps in Chrome at 667x375, 375x667, 1366x768, 1024x768, and also 844x390 and 568x320, by somebody who had not built it.

| | Before | After | Why |
|---|---|---|---|
| Ease | 6.5 | 8 | Every walk works by taps alone: 8 taps to a playing level with a brick and an enemy, 5 to a drawn race, 5 to a brawl. The tap counts did not change; the moments of doubt did (below). |
| Design | 6.5 | **7.5, not yet 8** | Phones are good. A laptop still has an empty lower third on Make a level and a lot of dark around the brawl picture. |
| Power | 8 | 8 | Nothing taken away. Sharing now also starts from the end of a fight. |

**Changed.**
- Race and brawl makers: the hint stands above the picture (it lay over the road or floor it spoke about). One step back at a time: Look, Things and More go back to the tools. Share goes back to where it was pressed. Bigger Race! and Fight!. Whole names upright. Four tools in a row on the smallest phones.
- A track never drawn shows a dashed loop, "No road yet" and "Draw it" instead of an empty square.
- After his own fight: "Share it". In the menu during his own race or fight: "Back to building" (it said "Somebody else, another stage").
- "Keep my things" opened on an empty page on a phone; now its first page has the buttons. Its button has a word.
- The chosen tool in the level toolbar is solid gold. Laptop: the start pictures are larger.
- Front page: one page at every size measured, 320x568 to 1366x768, in Chrome's and Safari's engines (844x390 and 812x375 ran onto a second page in Safari's).
- Opening screen at 320 wide: "Kinan vs. Worlds" was cut now and then (5 of 16 runs, on d9d6cf14 too); smaller letters there.

**Still weak.** The empty laptop third and the dark brawl frame. The first-level guide keeps saying "Drag your finger" after he picks another tool. The end of a race has no Share (racing code, left alone; it is under More in the maker). Locked places show a lock emoji, and there are emoji in deeper panels. The shared MENU button is 30 px high on phones held sideways. At 568x320 some lists and the menu need a second page or a scroll.

**Tests.** Chrome: `builder*`, `nye-builder`, `party-menus`, `title-games`, `fill-party`, `brawl-menus`, 150 passed. Unit: 514 passed. Safari's engine: `party-menus`, `builder-home` passed on the final code; `builder-party`, `builder-screens`, `builder-worlds` passed just before two last style changes. No test was changed.
**Firefox, two tests still red:** `builder-screens` "a practice level says all the time…" and "a practice level he wants to keep…". Nothing lies over the spot (the canvas is on top at both ends of the drag). Playwright's Firefox sends no pointer events for its mouse when `isMobile` and `hasTouch` are both on; an empty page shows the same. With only `isMobile` off, all 35 tests of the file pass in Firefox. They failed the same way before this section. The test's set-up needs that change for Firefox; left for section 3.

## Closed (2026-12-29, second look)
- The empty laptop third: under the three ways to begin, a big screen now shows four stages from the story to change at once. The brawl picture has no dark box around it any more.
- Design 8 after that. Chrome: 150 passed.
- Firefox's two red tests: only the set-up changed (`isMobile` off there); they failed on the live version too.
