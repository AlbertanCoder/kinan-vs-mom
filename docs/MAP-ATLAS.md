# The world maps in the new look: how to dress one

The look Shad picked is the New Year's map ("That's the look"), "maybe even a bit more polished than that and a bit more alive. And animated."
One painter (`looks/maps.js`) gives every map the paper sea, the crayon land, the string of bulbs, lit windows, cars, clouds and birds.
One small file per map (`looks/maps/<n>.js`, Christmas: `x1`…`x4`) changes that map: coast, landmarks, movers. **World 13 (`looks/maps/13.js`) is the model.**

## The three rules that never bend
1. **The original look does not change by one dot.** Never edit `map/worlds/*.js` for the new look. Everything goes in `looks/maps/<n>.js`.
2. **Same stops, same order, same number.** A stop may move (`stops: [[at, via], …]` by index); it never disappears, and a stop with `hide` stays hidden.
3. **True and kind.** Real places where they really are, at their best. No stereotypes, no brand names, no flags with rays, no real attraction names that are not on the map already.

## A map file
```js
(function () {
  const A = window.KV_MAPS; if (!A) return;
  const { prop, move, edit, card, cut, oval, line, row, win, tower, mount, lit, dim, O, px, coast } = A.KIT;
  prop('m7_lighthouse', (X, Y) => { … });            // a new landmark: (X, Y) = the middle of its foot. Name: m<world>_…
  move('m7_ferry', (t, X, Y) => { … });              // a new mover: t = milliseconds
  A.def('7', (w, K, KIT) => ({                       // gets the world as it is, gives back the fields that change
    props: edit(w.props, [['w07_boat', 807, 324, [780, 340]], ['w07_storm', 625, 262]], [['m7_lighthouse', 100, 200], ['label', 100, 214, 'THE LIGHT']]),
    anim: edit(w.anim, [], [['m_sail', 60, 400, 1], ['m_whale', 90, 520, 0]])
  }));
})();
```
`edit(list, changes, more)`: `[name, x, y]` takes one out, `[name, x, y, [x2, y2]]` moves it, `[name, x, y, {put: [[…], …]}]` puts others in its place, `more` is added. A wrong name or place prints a warning.

Fields: `size, ground, cliff, path, rivers [{pts, w}], lakes [[x, y, rx, ry]], roads, rails (lines trees keep away from), bridges, zones [{k, r:[x,y,w,h] | e:[x,y,rx,ry] | f:(x,y,w)=>bool}] (first = top sheet), scatter, props, overProps (he walks behind these), under (flat things below roads and trail), extra [[prop, how many, only on this land]], anim, day, coast(x, y) (islands: KIT.coast(polygons, W, H, raggedness)), stops, J, edges, mood {sea, mul, lamp}, clouds (how many), air ('fly' | 'petal' | 'leaf' | 0), shine [[x, y, r, alpha, 'r,g,b']] (a glow), nocars, nolamps, nosky, fx`.
Land kinds: `LAND` in `looks/maps.js` (grass, forest, boreal, fern, wheat, sand, snow, rock, dirt, mud, gravel, paved, badlands, candy, metal, pink, purple, orange, blossom, meadow, teal, brick, night, x_snow, x_town, x_ice, x_rock). Seas: `SEA`. Moods per world: `MOOD`.

### The kit
- Shapes: `px(colour, x, y, w, h)`, `row(c, x0, x1, y)`, `seg(c, x0, y0, x1, y1, thick)`, `line(c, points, thick)`, `cut(c, points[, outline = 1])` (a cut-out with a dark edge), `oval(c or (dx)=>c, x, y, rx, ry[, outline])`, `card(c, x, y, w, h)` (a box with an edge), `word(text, x, y, c, size)`, `win(x, y, w, h)` (glass: the painter decides if it is lit), `tower(x, y, w, h, c, {…})`, `mount(x, y, w, h)`, `palm(x, y, size)`, `home(x, y, roof, wall)`, `pond(x, y, rx, ry, sea)`, `rail(points)`, `span(x0, y0, x1, y1, c)` (big bridge), `compass(x, y)`.
- Colours: `lit(c, 0…1)` towards warm light, `dim(c, 0…1)` towards night blue, `mix(a, b, t)`. Light falls from the upper right; the left side of a thing is darker.
- Movers ready to use in `anim`: `['m_boat', x, y, i, colour]`, `['m_sail', x, y, i, colour]`, `['m_ferry', points, ms, i, colour]`, `['m_train', points, ms, cars, colour, stripe]`, `['m_whale', x, y, i]`, `['m_fish', x, y, i]`, `['m_balloon', x, y, i, c1, c2]`, `['m_steam', x, y, i]`, `['m_flag', x, y, c1, c2, height]`; for your own: `KIT.along(t, points, ms, i, (x, y, direction, moving) => …)`.
- Old props are drawn by the world's own code and toned down to the evening by themselves; anything named `m…_` or registered with `prop` / `move` keeps its own colours. Use fewer than ~25 colours per thing, dark edge `O` round everything, one light side, one dark side, windows with `win`.

## Alive
Every phone screen (284 × 131 to 426 × 197 map dots) of a map shows **something moving that belongs there**: a ferry that sails between two piers, a train on its track, a waterfall, a flag, steam, animals, a crane, a ride. Slow and small; nothing blinks fast; nothing covers a stop, a name or Kinan. Movers draw every frame: under about 60 `px` each, nothing that makes a new canvas or reads pixels.

## Looks right
- `node tools/map-check.cjs . <n>` finds things on the trail, on a stop, on a road, on rails, in the water, and names that run off the edge. Clear every line of it, or know why it is right (a tunnel, a bridge the engine does not know).
- Things stand on something: trees on land, boats on water, signs on two legs, party flags on poles, tracks from somewhere to somewhere. Roads do not run into a wall.
- Names (`label`) lie on nothing important: not on the trail, not on a face or a door, not on another name.
- Worlds 1 to 10, 6.5 and 9.5 join at their edges: keep the land, the road or river and the trail where they cross the edge.
- World sizes may change only in 13, 14 and 15 and Christmas; then `stops`, `J` and everything else must fit the new size.

## Looking at it (scripts of this session, folder `$S/lk`)
- whole map: `node $S/lk/mapfull.cjs <root> <out dir> 1 <n | x>`
- as the player sees it: `node $S/lk/mapshot.cjs <root> 1 <n | x1> <stop> <phone | phoneup | tablet | laptop> <out.png> [how many stops beaten]`
- moving: `node $S/lk/mapclip.cjs <root> 1 <n> <stop> phone <out dir> <beaten> <seconds> R@1.2,R@3.6` (30 pictures a second; R = next stop, L = back)
- speed: `node $S/lk/mapspeed.cjs <root> 1 <1 | 4> <n …>` · the original look unchanged: `$S/lk/samelook.sh <root>`
