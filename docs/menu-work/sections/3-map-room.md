# 3. World map, room, moves

Open points
1. Room on phones: the things one can tap are 27 to 32 px; 40 wanted.
2. Fighter page at 1920x1080: the lowest row seems to lose its lower border.
3. Settings and rules at 1920x1080: same left and right edges as the other pages.
4. The word "SUPER" on the fight button is in the letters of the system.
5. The Original's page: worlds as one strip of numbers (done); its list of stages at 390x844 is cut at the bottom edge.

Files: `src/rest.css`, `index.html`. Tests: legacy-mapnav, overworld-map, room, smash.

Result (Dec 29): 1 every thing in the room has a tap area of 44 px round it; 2 and 3 all pages have the same two edges on 1920x1080 (tests: menu-frame); 4 drawn letters; 5 looked at in section 4. Also: tiles of tracks and stages fill the page, bigger results and Original's page on 1920x1080, few levels or worlds share the page, "Menu" is a whole button on tablets and computers.
