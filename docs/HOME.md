# The opening screen and the bar (2026-12-28, build 131)

What Shad asked for: a clean, modern menu that is very easy to find your way in, where every game has its own button, with room for the games still to come.

## How it works for the player

- **One shelf, one card per game**, always in the same order. The chosen game fills the screen with its own place and its own family figures.
- **One yellow button** starts the chosen game. It is always in the same place. Tapping the chosen card a second time starts it too.
- **One bar** outside play: Games, Shop, Room, Pets, Settings, and the candles. On top on a computer, a tablet and a phone held sideways; at the bottom, under the thumb, on a phone held upright.
- In a level, on the map, in a race or a fight there is only the MENU button. Resume is always first in it, and "All games" leads back to the shelf.
- Colours mean the same everywhere: yellow = go, white = chosen, blue = everything else, red = careful.

## Adding a game

One more entry in the list in `homeGames()` in `index.html` (block `HOME START`):

```js
{ id: 'mygame', card: 'titleMyGame', name: 'My Game', line: 'One short line about it',
  pic: 'mygame',                                  // home/mygame.webp, 760 x 240
  play: ['myGo', 'Play', go(myGameMenu)],         // the yellow button: id, word, what it does
  more: [['myHow', 'How to play', 'how', go(myHow)]] }   // the quiet buttons beside it
```

Then:

1. its card picture: a small drawing in `GAME_PICS.mygame`;
2. its figures: a small drawing in `HOME_CAST.mygame`;
3. its picture `home/mygame.webp`, also named in `HOME_FILES` in `sw.js`, so it is there without internet.

The shelf makes room by itself: a row that slides on wide screens, rows of three on a phone or a tablet held upright.

A game that is not open yet must not be in the list at all, or stands there with `shut: 1`, when its door may be seen.
