# 4. Join, one full test, report
**Waits for** New Year's to be live (`git fetch origin main`; look for its build number).
1. `git merge origin/main`. A try on 12-29 gave one clash only: line 2 of sw.js. Settle that one line only (line 2): taking the whole file from the other side loses `builder/home.js` from the list kept for no internet, and the Builder then does not open offline (seen in a try on 12-29; settled by line it works, and `builder nye title- last-lap party-menus` pass on the joined game in Chrome). Take the next free build number: `KV_BUILD`, every `?v=` in index.html, sw.js name and note.
2. New Year's changed things too: look at the title, the Builder with its pieces, and its own tests.
3. Once, on that exact commit: types, unit, levels:check, whole suite in Chrome (6 parts), chosen sets in Firefox and WebKit. Every failure compared with live.
4. Before and after pictures, phone and laptop, at double sharpness. Report to Shad: branch, exact commit, pictures, what moved one step deeper, what was not tested (real phone, sound). The Inspector scores it.
5. Only after the Inspector gives that exact commit an 8 or more, and main has not moved: publish, wait for the page, compare files, open an old save, make a race in the Builder.
