/* ============================================================
   KINAN vs. WORLDS — LEVEL REGISTRY (M4b "levels as files")
   One file per level: levels/wNN/<file>.js calls
     KinanLevels.register({ id: '1-5', world: 1, slot: 5, name: 'THE FRONT YARD', ... })
   This file owns the DATA CONTRACT only — shape checks (problems)
   and the design-rule lint. index.html's buildLevel() turns a
   registered level into terrain and plays it.
   Runs in the page (classic <script>) and in Node tooling (a vm
   context with `self`), so it touches the DOM only in the loader.
   Read docs/LEVEL-AUTHORING.md before writing a level.
   ============================================================ */
(function (root) {
  'use strict';
  var ROWS = 15, T = 16, SCREEN = 27;
  var MIN_COLS = SCREEN, MAX_COLS = 1200;
  var ID_RE = /^([1-9]|1[0-5])-([1-8]|fort|secret|castle)$/;   /* worlds 1-15 (Season 2: 12 the Bahamas, 13 Japan, 14 Mexico, 15 France) */
  /* Season 2 (2026-11-10): test levels that are never on the map (levels/lab/, not in the manifest; ?lab=<name> plays one) */
  var LAB_RE = /^lab-[a-z0-9-]{1,30}$/;
  /* THE CHRISTMAS LEVELS (2026-12): levels/xmas/, played from their own screen (index.html xmasScreen), never on the world map */
  var XMAS_RE = /^xmas-([1-9]|1[0-9]|2[0-9])$/;   /* six to a Christmas world; 25 to 28 are the bonus climbs, 29 the secret one */
  /* THE NEW YEAR'S EVE LEVELS (2026-12): levels/nye/, played from their own screen (index.html nyeScreen); 7 is the bonus climb, 8 the secret one */
  var NYE_RE = /^ny-[1-8]$/;
  var MAX_UP = 190;   /* Season 2: a tall level has up to 45 extra rows above the usual 15 (four screens tall); the big Christmas climbs up to 70, the speaker tower of World 18 up to 190 */
  var TOY_KEYS = ['gift', 'brick', 'spring', 'shelf', 'board', 'crack', 'crate'];   /* board: a wooden taekwondo board, only a KICK breaks it (2026-10-28) · crack, crate: only a BUTT SLAM breaks them (2026-10-29) */
  /* what a gift block can pop (index.html hitGift/giveItem); 'gold' marks the
     golden-candle block — its reward is not wired yet (ER-6), it pops nothing */
  var GIFT_PRIZES = ['candle', 'popper', 'cake', 'heart', 'hat', 'lasso', 'umbrella', 'tree', 'gold', 'toque', 'boots', 'mug', 'watch'];   /* the last four: one new Christmas power a world */
  /* B1 boss arenas (docs/LEVEL-AUTHORING.md §4.7): the bosses index.html knows (ARENA_KINDS) */
  var ARENA_BOSSES = ['mom', 'principal', 'neighbour', 'goalie',
    'moose', 'foreman', 'conductor', 'chenoa', 'barker', 'bronco',   /* B2: Worlds 3-5 */
    'magpies', 'robo-rex',   /* World 6: the magpie flock (6-fort), Robo-Rex (6-castle) */
    'banana-slug', 'drizzle',   /* World 7: the Giant Banana Slug (7-fort), Drizzle (7-castle) */
    'octopus', 'raccoon-king',   /* World 8: the Big Octopus (8-fort), the Raccoon King (8-castle) */
    'hunter-drone', 'firewall',   /* World 9: the hunter drone (9-fort), Annie's Firewall (9-castle) */
    'grandmas', 'mom-final',   /* World 10: the Grandmothers' Picnic (10-fort), Mom's Last Inspection (10-castle) */
    'brick-rex', 'droid-commander', 'alpha-rex', 'mirror-kinan',   /* World 11: the realm guardians (11-2 .. 11-5) */
    'xmas-magpies', 'xmas-king', 'xmas-mom', 'xmas-goalie', 'xmas-conductor', 'xmas-moose', 'xmas-elves', 'xmas-humbug', 'xmas-wizard', 'xmas-chenoa', 'xmas-foreman', 'xmas-rex', 'xmas-whumpf', 'xmas-snowman',   /* the Christmas levels: the same bosses, new lines (index.html "THE CHRISTMAS CAST") */
    'ny-chenoa', 'ny-annie', 'ny-dad', 'ny-shad', 'ny-mom', 'ny-motherboard',   /* New Year's Eve: five tiny grown-ups and the Motherboard */
    'core-guardian', 'glitchy-last'];   /* World 11: the Core Guardian (11-fort), Glitchy's Last Stand (11-castle) */
  /* the six family pets (index.html PET_DEFS): cat1 Ginger, dog1 Chikastino, cat2 Vader, dog2 Hunter, cat3 Duchess, cat4 Tuxedo */
  var PET_IDS = ['cat1', 'dog1', 'cat2', 'dog2', 'cat3', 'cat4'];
  var GAP_CAP = [3, 4, 5];   /* Playbook §2: widest pit in act 1 / 2 / 3 (thirds of the level) */
  var TRIAL_GAP = 16;        /* 2026-12-25: a level's one real test (`trial`), where a ride, a rope or a bridge carries him over */
  var CARRIERS = ['rides', 'boats', 'rollers', 'lifts', 'neons', 'hands', 'pulleys', 'circuit', 'studs', 'glass', 'vents', 'zips', 'ropes', 'bars', 'rings', 'updrafts'];
  var FLAT_MAX = 8;          /* Contract §2.3: no flat run over 8 tiles without a toy or a foe */

  var levels = {}, order = [], problems = [];

  function isInt(v) { return typeof v === 'number' && isFinite(v) && Math.floor(v) === v; }
  function isCell(c) { return Array.isArray(c) && c.length >= 2 && isInt(c[0]) && isInt(c[1]); }
  function areasOf(def) { return Array.isArray(def.areas) ? def.areas : [def]; }
  function kindOf(id) {
    if (XMAS_RE.test(id || '')) return 'xmas';
    if (NYE_RE.test(id || '')) return 'nye';
    var m = ID_RE.exec(id || '');
    if (!m) return null;
    return /^[1-8]$/.test(m[2]) ? 'level' : m[2];
  }
  /* the file a level must live in: levels/w01/l05.js for 1-5, w01/fort.js for 1-fort */
  function fileFor(id) {
    if (XMAS_RE.test(id || '')) return 'xmas/l' + ('0' + id.slice(5)).slice(-2) + '.js';
    if (NYE_RE.test(id || '')) return 'nye/l0' + id.slice(3) + '.js';
    var m = ID_RE.exec(id || '');
    if (!m) return null;
    var w = 'w' + (m[1].length === 1 ? '0' : '') + m[1];
    return w + '/' + (/^[1-8]$/.test(m[2]) ? 'l0' + m[2] : m[2]) + '.js';
  }

  /* ---- PROBLEMS: anything that would break the engine. A level with a
     problem is refused (never registered) and reported on console.error. */
  function problemsOf(def) {
    var out = [];
    if (!def || typeof def !== 'object') return ['the level must be an object'];
    var lab = LAB_RE.test(def.id || ''), xmas = XMAS_RE.test(def.id || '') || NYE_RE.test(def.id || '');
    var m = ID_RE.exec(def.id || '');
    if (!m && !lab && !xmas) out.push('id "' + def.id + '" must look like 1-5, 1-fort, 1-secret or 1-castle (worlds 1-15), xmas-1 for a Christmas level, ny-1 for a New Year level, or lab-<name> for a test level');
    else if (m && def.world !== Number(m[1])) out.push('world must be ' + m[1] + ' to match id ' + def.id);
    if (m && def.kind != null && def.kind !== kindOf(def.id)) out.push('kind must be "' + kindOf(def.id) + '" for id ' + def.id);
    if (!lab && (!isInt(def.slot) || def.slot < 1 || def.slot > 11)) out.push('slot (its stop on the world map trail) must be 1-11');
    /* Season 2: a tall level (docs/LEVEL-AUTHORING.md §3): up = extra rows above row 0, so its rows run from -up to 14 */
    if (def.up != null && (!isInt(def.up) || def.up < 0 || def.up > MAX_UP)) out.push('up (extra rows above the screen) must be a whole number 0-' + MAX_UP);
    var up = isInt(def.up) ? Math.max(0, Math.min(MAX_UP, def.up)) : 0;
    if (typeof def.name !== 'string' || !def.name.trim() || def.name.length > 40) out.push('name must be 1-40 characters');
    if (def.theme != null && (!isInt(def.theme) || def.theme < 0)) out.push('theme must be a stage index (0, 1, 2, ...)');
    var list = areasOf(def);
    if (!list.length) out.push('areas must hold at least one area');
    var goals = 0, spawns = def.spawn ? 1 : 0, arenas = 0, pets = 0, arenaEnd = -1, goalAt = -1, base = 0;
    list.forEach(function (a, k) {
      if (a && isInt(a.cols)) { if (a.goal && isInt(a.goal.col)) goalAt = base + a.goal.col; }
      var tag = list.length > 1 ? 'area ' + (a && a.id || k) + ': ' : '';
      if (!a || typeof a !== 'object') { out.push(tag + 'must be an object'); return; }
      if (list.length > 1 && (typeof a.id !== 'string' || typeof a.name !== 'string')) out.push(tag + 'each area of a multi-area level needs an id and a name');
      if (!isInt(a.cols) || a.cols < MIN_COLS || a.cols > MAX_COLS) { out.push(tag + 'cols must be a whole number ' + MIN_COLS + '-' + MAX_COLS); return; }
      var H = a.heights;
      if (!Array.isArray(H) || H.length !== a.cols) { out.push(tag + 'heights must list exactly cols (' + a.cols + ') values'); return; }
      var prev = null, prevD = 0;
      for (var c = 0; c < H.length; c++) {
        var h = H[c];
        if (h === null) { prev = null; prevD = 0; continue; }
        if (!isInt(h) || h < 32 - up * T || h > 224 || h % 8) { out.push(tag + 'heights[' + c + '] = ' + h + ': use null (pit) or a multiple of 8 from ' + (32 - up * T) + ' to 224'); continue; }
        var d = prev == null ? 0 : h - prev;
        if (d !== 0 && Math.abs(d) !== 8 && Math.abs(d) !== 16) out.push(tag + 'heights[' + c + ']: a step of ' + d + ' px — slopes step 8 (2:1) or 16 (1:1); build walls with solid blocks');
        if (d === 0 && h % 16) out.push(tag + 'heights[' + c + ']: a flat run must sit on a tile line (a multiple of 16)');
        if (Math.abs(d) === 16 && h % 16) out.push(tag + 'heights[' + c + ']: a 1:1 slope runs between tile lines (multiples of 16)');
        if (d && prevD && (d > 0) !== (prevD > 0)) out.push(tag + 'heights[' + c + ']: slopes must meet a flat between up and down (no zigzag, Contract §2.2)');
        prevD = d; prev = h;
      }
      var inside = function (cell) { return isCell(cell) && cell[0] >= 0 && cell[0] < a.cols && cell[1] >= -up && cell[1] < ROWS; };
      var tiles = a.tiles || {};
      Object.keys(tiles).forEach(function (key) {
        if (TOY_KEYS.indexOf(key) < 0) { out.push(tag + 'tiles.' + key + ' is not a tile kind (gift, brick, spring, shelf, board, crack, crate)'); return; }
        (tiles[key] || []).forEach(function (cell) { if (!inside(cell)) out.push(tag + 'tiles.' + key + ' cell ' + JSON.stringify(cell) + ' is outside the area'); });
      });
      (tiles.gift || []).forEach(function (cell) {
        if (cell && cell.length > 2 && GIFT_PRIZES.indexOf(cell[2]) < 0) out.push(tag + 'gift prize "' + cell[2] + '" — use one of ' + GIFT_PRIZES.join(', '));
      });
      ['candles', 'foes', 'pipes'].forEach(function (key) {
        (a[key] || []).forEach(function (cell) { if (!inside(cell)) out.push(tag + key + ' cell ' + JSON.stringify(cell) + ' is outside the area'); });
      });
      (a.foes || []).forEach(function (f) { if (f && f.length > 2 && typeof f[2] !== 'string') out.push(tag + 'foe type must be a name like "sock"'); });
      (a.solid || []).forEach(function (r) {
        if (!Array.isArray(r) || r.length !== 4 || !r.every(isInt) || r[0] > r[2] || r[1] > r[3] || !inside([r[0], r[1]]) || !inside([r[2], r[3]])) out.push(tag + 'solid ' + JSON.stringify(r) + ' must be [col0, row0, col1, row1] inside the area');
      });
      /* Season 2 pieces (docs/LEVEL-AUTHORING.md §3): ladders / vines [col, topRow, bottomRow], water [c0, r0, c1, r1],
         warps { col, row, kind: pipe | chute | door, to: { col, row } } */
      ['ladders', 'vines'].forEach(function (key) {
        (a[key] || []).forEach(function (l) { if (!Array.isArray(l) || l.length !== 3 || !l.every(isInt) || !inside([l[0], l[1]]) || !inside([l[0], l[2]])) out.push(tag + key + ' ' + JSON.stringify(l) + ' must be [col, topRow, bottomRow] inside the area'); });
      });
      (a.water || []).forEach(function (r) { if (!Array.isArray(r) || r.length !== 4 || !r.every(isInt) || r[0] > r[2] || r[1] > r[3] || !inside([r[0], r[1]]) || !inside([r[2], r[3]])) out.push(tag + 'water ' + JSON.stringify(r) + ' must be [col0, row0, col1, row1] inside the area'); });
      (a.warps || []).forEach(function (wp) {
        if (!wp || ['pipe', 'chute', 'door'].indexOf(wp.kind) < 0 || !inside([wp.col, wp.row]) || !wp.to || !inside([wp.to.col, wp.to.row])) out.push(tag + 'warp ' + JSON.stringify(wp) + ' needs kind (pipe|chute|door), col, row and to: { col, row } inside the area');
      });
      if (a.sea != null) seaProblems(a.sea, inside, a.cols).forEach(function (m) { out.push(tag + 'sea.' + m); });
      if (a.deck != null && !(Array.isArray(a.deck) && a.deck.length === 2 && a.deck.every(isInt) && a.deck[0] <= a.deck[1])) out.push(tag + 'deck must be [firstCol, lastCol]');
      if (a.fakeWall != null && !(Array.isArray(a.fakeWall) && a.fakeWall.length === 2 && a.fakeWall.every(isInt))) out.push(tag + 'fakeWall must be [firstCol, lastCol]');
      (a.secrets || []).forEach(function (s) {
        if (!s || ['visible', 'hidden', 'skill'].indexOf(s.kind) < 0 || !inside([s.col, s.row]) || typeof s.prize !== 'string') out.push(tag + 'secret ' + JSON.stringify(s) + ' needs kind (visible|hidden|skill), col, row and prize');
      });
      ['goldenCandle', 'checkpoint', 'goal', 'spawn'].forEach(function (key) {
        var p = a[key];
        if (p == null) return;
        if (!inside([p.col, p.row])) out.push(tag + key + ' must be { col, row } inside the area');
      });
      if (a.pet != null) {   /* QA fix: a pet crate (LEVEL-AUTHORING §4.4) */
        pets++;
        if (!a.pet || typeof a.pet !== 'object' || PET_IDS.indexOf(a.pet.id) < 0 || !inside([a.pet.col, a.pet.row])) out.push(tag + 'pet must be { id: ' + PET_IDS.join(' | ') + ', col, row } inside the area');
      }
      (a.nye || []).forEach(function (q) {   /* the New Year's Eve toys (index.html "PAST MOM'S BEDTIME"): ['kind', col, row, { w: columns, ... }] */
        if (!Array.isArray(q) || typeof q[0] !== 'string' || !inside([q[1], q[2]]) || (q[3] != null && typeof q[3] !== 'object')) out.push(tag + 'nye ' + JSON.stringify(q) + " must be ['kind', col, row, { options }] inside the area");
      });
      (a.cast || []).forEach(function (c) {   /* the Christmas levels: who stands where (index.html "THE CHRISTMAS CAST") */
        if (!inside(c) || typeof c[2] !== 'string' || !c[2] || (c[3] != null && typeof c[3] !== 'object')) out.push(tag + 'cast ' + JSON.stringify(c) + " must be [col, row, 'who', { options }?] inside the area");
      });
      if (a.trial && a.trial.at) trialProblems(a, tag, inside).forEach(function (m) { out.push(m); });   /* 2026-12-25: the one real test of a level in Worlds 4 to 7 */
      (a.flags || []).forEach(function (f) { if (!inside(f)) out.push(tag + 'flags ' + JSON.stringify(f) + ' must be [col, row] inside the area'); });   /* 2026-12-25: more checkpoints */
      /* 2026-12-25 (a reader: Worlds 1 to 11 ask for nothing, World 12 for everything at once): the level's one real test, `trial: { from, to }`,
         with a flag at most 14 columns before it, so that a miss never costs more than a few steps */
      if (a.trial != null && !a.trial.at) {
        var tr = a.trial, near = (a.flags || []).concat(a.checkpoint ? [[a.checkpoint.col, a.checkpoint.row]] : []).some(function (f) { return f[0] <= tr.from + 2 && f[0] >= tr.from - 14; });
        if (!isInt(tr.from) || !isInt(tr.to) || tr.to <= tr.from || !inside([tr.from, 12]) || !inside([tr.to, 12])) out.push(tag + 'trial must be { from, to }: the first and the last column of the level\'s test');
        else if (!near) out.push(tag + 'trial at col ' + tr.from + ' needs a checkpoint flag at most 14 columns before it');
      }
      if (a.play != null && !(Array.isArray(a.play) && a.play.every(function (q) { return Array.isArray(q) || q && Array.isArray(q.at) && q.at.length && q.at.every(function (r) { return Array.isArray(r) && r.length === 4 && r.every(isInt) && r[0] <= r[2] && r[1] <= r[3] && inside([r[0], r[1]]) && inside([r[2], r[3]]); }) && (q.how == null || ['in', 'fall', 'land'].indexOf(q.how) >= 0) && typeof q.tone === 'string'; }))) out.push(tag + "play must be [{ at: [[col0, row0, col1, row1], ...], say, tone, how: 'in' | 'fall' | 'land', end }] inside the area");   /* 2026-12-25: things to touch */
      (Array.isArray(a.play) ? a.play : []).filter(Array.isArray).forEach(function (q) { if ( typeof q[0] !== 'string' || !inside([q[1], q[2]]) || (q[3] != null && typeof q[3] !== 'object')) out.push(tag + 'play ' + JSON.stringify(q) + " must be ['kind', col, row, { options }?] inside the area"); });   /* 2026-12-25: a toy (index.html, TOY) */
      if (a.hot != null && !(isInt(a.hot.from) && isInt(a.hot.to) && a.hot.to > a.hot.from && inside([a.hot.from, 12]) && inside([a.hot.to, 12]))) out.push(tag + 'hot must be { from, to, word, end }: a pretend-lava rug on the floor, inside the level');
      if (a.notes != null && !(isInt(a.notes.col) && typeof a.notes.tune === 'string' && /^[cdefgabCDEFG]+$/.test(a.notes.tune) && inside([a.notes.col, 12]) && inside([a.notes.col + 2 * a.notes.tune.length - 1, 12]))) out.push(tag + "notes must be { col, tune: 'ggagCb' } (letters c d e f g a b C D E F G, two columns each) inside the area");
      (a.talk || []).forEach(function (t) {   /* World 6: a story line as Kinan passes a column (LEVEL-AUTHORING §4.4) */
        if (!Array.isArray(t) || !isInt(t[0]) || t[0] < 0 || t[0] >= a.cols || typeof t[1] !== 'string' || !t[1] || typeof t[2] !== 'string' || !t[2] || t[2].length > 140 || (t[3] != null && !(typeof t[3] === 'number' && t[3] > 0 && t[3] <= 8)) ||
            (t[4] != null && ['wheeze', 'laugh', 'walkoff', 'hold', 'now', 'call'].indexOf(t[4]) < 0)) {   /* t[4]: Dad's wheeze-laugh, Mom laughs, Mom walks off (2026-10-29); 'hold': Kinan stands still for the line (2026-11-04); 'now': said at once, over older talk, and he keeps running (2026-12-24); 'call': said before the black belt's video call, never after it (2026-12-25) */
          out.push(tag + 'talk ' + JSON.stringify(t) + " must be [col, 'WHO', 'what they say' (up to 140 letters), seconds?, 'wheeze'|'laugh'|'walkoff'|'hold'|'now'|'call'?] inside the area");
        }
      });
      if (a.goal) goals++;
      if (a !== def && a.spawn) spawns++;
      if (a.arena != null) { arenas++; arenaProblems(a, tag, H, inside, out, function (end) { arenaEnd = base + end; }); }
      base += a.cols;
    });
    if (goals !== 1) out.push('exactly one goal is required (found ' + goals + ') — the level ends there and returns to the map');
    if (spawns > 1) out.push('only one spawn (on the level or its first area)');
    if (arenas > 1) out.push('only one boss arena per level (found ' + arenas + ')');
    if (pets > 1) out.push('only one pet crate per level (found ' + pets + ')');
    if (arenaEnd >= 0 && goalAt >= 0 && goalAt <= arenaEnd) out.push("the goal must stand past the arena's right gate (the boss door)");
    return out;
  }
  /* WORLD 12 (docs/BAHAMAS-KIT.md): `sea` on a level or an area: { water: [[c0, r0, c1, r1, 'tide'?]], air, bubbles, currents, tide, decks, fish, grass, jelly, puffer, crab, things, toys: [['name', {}]] } */
  function seaProblems(S, inside, cols) {
    var out = [], rect = function (r) { return Array.isArray(r) && r.length >= 4 && isInt(r[0]) && isInt(r[1]) && isInt(r[2]) && isInt(r[3]) && r[0] <= r[2] && r[1] <= r[3] && inside([r[0], r[1]]) && inside([r[2], r[3]]); };
    if (typeof S !== 'object' || !S || !Array.isArray(S.water) || !S.water.length) return ['water must list at least one [c0, r0, c1, r1]'];
    ['water', 'air', 'currents'].forEach(function (k) { (S[k] || []).forEach(function (r) { if (!rect(r)) out.push(k + ' ' + JSON.stringify(r) + ' must be [c0, r0, c1, r1' + (k === 'currents' ? ', dx, dy' : '') + '] inside the area'); else if (k === 'currents' && typeof r[4] !== 'number') out.push('currents ' + JSON.stringify(r) + ' needs its speed: [c0, r0, c1, r1, dx, dy]'); }); });
    ['bubbles', 'fish', 'jelly', 'puffer', 'crab', 'decks'].forEach(function (k) { (S[k] || []).forEach(function (c) { if (!inside(c)) out.push(k + ' ' + JSON.stringify(c) + ' must start with [col, row] inside the area'); }); });
    (S.toys || []).forEach(function (t) { if (!Array.isArray(t) || typeof t[0] !== 'string' || (t[1] != null && typeof t[1] !== 'object')) out.push("toys " + JSON.stringify(t) + " must be ['name', { ... }]"); else if (t[1] && t[1].at && !(isInt(t[1].at[0]) && t[1].at[0] >= 0 && t[1].at[0] < cols)) out.push('toys ' + t[0] + ': at must start inside the area'); });
    return out;
  }
  /* B1: a boss arena is flat open ground between two gate columns (col - 1 and col + cols), wide enough to
     dodge in, with room before it for its checkpoint (docs/LEVEL-AUTHORING.md §4.7) */
  function arenaProblems(a, tag, H, inside, out, setEnd) {
    var A = a.arena;
    if (!A || typeof A !== 'object' || !isInt(A.col) || !isInt(A.cols)) { out.push(tag + 'arena must be { col, cols, boss } (docs/LEVEL-AUTHORING.md §4.7)'); return; }
    if (A.cols < 12 || A.cols > 60) out.push(tag + 'arena.cols must be 12-60 (24 fits one screen with its gates)');
    if (A.col < 4 || A.col + A.cols + 1 > a.cols - 1) { out.push(tag + 'arena needs room for its gates and checkpoint: col >= 4 and col + cols + 1 < the area\'s cols'); return; }
    setEnd(A.col + A.cols);
    var fh = H[A.col];
    for (var c = A.col - 1; c <= A.col + A.cols; c++) if (fh == null || H[c] !== fh) { out.push(tag + 'arena floor must be flat ground from its left gate (col - 1) to its right gate (col + cols)'); break; }
    if (ARENA_BOSSES.indexOf(A.boss) < 0) out.push(tag + 'arena.boss "' + A.boss + '" — use one of ' + ARENA_BOSSES.join(', '));
    if (A.phases != null && !((isInt(A.phases) && A.phases >= 1 && A.phases <= 3) || (Array.isArray(A.phases) && A.phases.length >= 1 && A.phases.length <= 3))) out.push(tag + 'arena.phases must be 1-3, or a list of 1-3 phase objects');
    if (A.checkpoint != null) {
      if (!inside([A.checkpoint.col, A.checkpoint.row])) out.push(tag + 'arena.checkpoint must be { col, row } inside the area');
      else if (A.checkpoint.col >= A.col - 1) out.push(tag + "arena.checkpoint must stand before the arena's left gate");
    } else if (H[A.col - 4] == null) out.push(tag + "the arena's checkpoint (col - 4, three tiles before the gate) is over a pit: give arena.checkpoint { col, row }");
    var gateRows = fh == null ? 0 : fh / T, inArena = function (c, r) { return c >= A.col - 1 && c <= A.col + A.cols && r < gateRows; };
    (a.solid || []).forEach(function (r) {
      if (!Array.isArray(r)) return;
      for (var c = r[0]; c <= r[2]; c++) if (inArena(c, r[1])) { out.push(tag + 'arena must be open ground: solid ' + JSON.stringify(r) + ' stands inside it (desks are shelves)'); return; }
    });
    ['gift', 'brick', 'spring', 'board', 'crack', 'crate'].forEach(function (key) {
      ((a.tiles || {})[key] || []).forEach(function (cell) { if (isCell(cell) && inArena(cell[0], cell[1])) out.push(tag + 'arena must be open ground: tiles.' + key + ' ' + JSON.stringify(cell) + ' stands inside it'); });
    });
  }

  /* ---- LINT: the design rules (docs/LEVEL-AUTHORING.md §5). A level with a
     lint warning still plays (so you can test it), but the gate refuses it. */
  /* the test of a level (index.html, THE ONE REAL TEST OF EVERY LEVEL): its columns, and every foothold on the grid */
  function trialProblems(a, tag, inside) {
    var D = a.trial, out = [], num = function (n) { return typeof n === 'number' && isFinite(n); };
    if (typeof D.art !== 'string' || !Array.isArray(D.at) || !inside([D.at[0], 0]) || !inside([D.at[1], 0]) || D.at[0] >= D.at[1]) return [tag + 'trial needs { art, at: [first column, last column] }'];
    (D.pads || []).concat(D.things || []).forEach(function (d, i) {
      if (!(d.stops ? d.stops.length === 6 && d.stops.every(num) : d.k ? d.k.length && d.k.every(function (q) { return q.slice(0, 3).every(num); }) && num(d.per) : d.swing ? d.swing.every(num) && num(d.per) : num(d.c) && num(d.r))) out.push(tag + 'trial: foothold or thing ' + (i + 1) + ' needs a place (c, r), a way (k, per) or a swing');
    });
    (D.pads || []).forEach(function (d, i) { if (!num(d.w)) out.push(tag + 'trial: foothold ' + (i + 1) + ' needs its width w'); });
    return out;
  }
  /* the widest part of a hole that no foothold ever covers: [first column, last column] */
  function openPart(p, base, pads) {
    var at = p[0], best = [p[0], p[0] - 1], spans = pads.map(function (d) {
      var lo, hi; if (d.swing) { var s = d.swing, r = Math.sin(s[3] * 0.01745) * s[2]; lo = s[0] + 0.5 - r - d.w / 2; hi = s[0] + 0.5 + r + d.w / 2; }
      else if (d.stops) { lo = d.stops[0]; hi = lo + d.stops[2] * d.stops[3] + d.w; }
      else if (d.k) { lo = Math.min.apply(null, d.k.map(function (q) { return q[1]; })); hi = Math.max.apply(null, d.k.map(function (q) { return q[1]; })) + d.w; } else { lo = d.c; hi = d.c + d.w; }
      return [base + lo, base + hi];
    }).sort(function (x, y) { return x[0] - y[0]; });
    spans.concat([[p[1] + 1, p[1] + 2]]).forEach(function (q) { var wide = Math.ceil(q[0]) - at; if (wide > best[1] - best[0] + 1) best = [at, at + wide - 1]; at = Math.max(at, Math.floor(q[1])); });
    return best;
  }

  function lint(def) {
    var out = [];
    if (problemsOf(def).length) return ['fix the problems first'];
    var list = areasOf(def), base = 0, cols = 0, pits = [], flats = [], trials = [], actCols = 0;
    var outOf = function (c) { return c; };
    var toys = {}, breaks = {};   /* by world column: a toy or foe stands here / the flat is broken here */
    list.forEach(function (a) { cols += a.cols; });
    actCols = cols;
    list.forEach(function (a) {
      var toy = function (cell) { toys[base + cell[0]] = breaks[base + cell[0]] = 1; };
      /* B1: a boss arena is the level's finale: the boss is its toy, and the acts (gap caps) are the thirds
         of the platforming before its left gate */
      if (a.arena) { for (var ac = a.arena.col - 1; ac <= a.arena.col + a.arena.cols; ac++) toy([ac, 0]); actCols = Math.min(actCols, base + a.arena.col - 1); }
      (Array.isArray(a.s2boss) ? a.s2boss : a.s2boss ? [a.s2boss] : []).forEach(function (b) { for (var bc = b.col0; bc <= b.col1; bc++) toy([bc, 0]); });   /* a boss's yard of Season 2: the same */
      TOY_KEYS.forEach(function (key) { ((a.tiles || {})[key] || []).forEach(toy); });
      (a.foes || []).forEach(toy); (a.pipes || []).forEach(toy);
      /* Christmas: the finish is a platform with a present on it, and nothing past it can be reached: the rule must not ask for a toy there
         (2026-12-24: it did, and 15 levels had a present behind the finish that nobody could ever get) */
      if (a.goal && /^(xmas|ny)-/.test(def.id)) for (var gc = a.goal.col - 1; gc < a.cols; gc++) toy([gc, 0]);
      (a.secrets || []).forEach(function (s) { toy([s.col, s.row]); });
      (a.candles || []).forEach(function (cell) { breaks[base + cell[0]] = 1; });   /* a candle run keeps a flat alive (WORLD1-LEVEL-DESIGN §2.1) but is not a screen's toy */
      (a.cast || []).forEach(function (m) { breaks[base + m[0]] = 1; });   /* somebody to meet (the Christmas levels) */
      ((a.circuit || {}).switches || []).forEach(toy);   /* a light switch to bonk */
      (a.puzzles || []).forEach(function (p) { for (var c = p.col; c < p.col + 28; c++) toy([c, 0]); });   /* a puzzle room */
      (a.toys4 || []).forEach(function (q) { for (var c = q[1]; c < q[1] + q[3].w; c++) toy([c, 0]); });   /* a toy of Christmas World 4 */
      (a.nye || []).forEach(function (q) { for (var c = q[1]; c < q[1] + Math.max(1, (q[3] || {}).w | 0); c++) toy([c, 0]); });   /* a toy of the New Year's Eve levels */
      if (a.trial && a.trial.at) for (var tc = a.trial.at[0]; tc <= a.trial.at[1]; tc++) toy([tc, 0]);   /* the test of a level: from its first column to its last */
      (a.toys2 || []).forEach(function (t) { for (var c = t[1], e = (t[3] || {}).end || c; c <= e; c++) toy([c, 0]); });   /* a toy of Christmas World 2 (a truck to drive, a cookie tower to eat): from its first column to its last */
      (a.solid || []).forEach(function (r) { for (var c = r[0]; c <= r[2]; c++) breaks[base + c] = 1; });   /* a wall or step is a height change */
      if (def.hot) for (var hc = def.hot.from; hc <= def.hot.to; hc++) toy([hc, 0]);   /* THE FLOOR IS LAVA (1-2) */
      (def.play || []).forEach(function (q) { if (Array.isArray(q)) { toy([q[1], 0]); return; } q.at.forEach(function (r) { for (var pc = r[0]; pc <= r[2]; pc++) toy([pc, r[1]]); }); });   /* a toy of the longer levels (1-5 to 2-3), or things to touch (2-5 to 3-5) */
      if (def.notes) for (var nc = def.notes.col; nc < def.notes.col + 2 * def.notes.tune.length; nc++) toy([nc, 0]);   /* a music mat to run over (1-1) */
      if (a.deck) for (var c = a.deck[0]; c <= a.deck[1]; c++) breaks[base + c] = 1;
      if (a.sea) {   /* World 12: the floor of the sea is not a flat to walk along; who lives there, what floats and a toy (its `at`: first and last column) count as toys */
        a.sea.water.forEach(function (r) { for (var c = r[0]; c <= r[2]; c++) breaks[base + c] = 1; });
        ['bubbles', 'jelly', 'puffer', 'crab', 'decks'].forEach(function (k) { (a.sea[k] || []).forEach(toy); }); (a.sea.air || []).concat(a.sea.currents || []).forEach(function (r) { for (var c = r[0]; c <= r[2]; c++) toy([c, 0]); });
        (a.sea.toys || []).forEach(function (t) { [t[1] && t[1].at, t[1] && t[1].at2].forEach(function (at) { if (at) for (var c = at[0]; c <= (at[1] == null ? at[0] : at[1]); c++) toy([c, 0]); }); });   /* (at2: a toy that comes back later in the level, as the crab with the chair in 12-1) */
      }
      if (a.trial && !a.trial.at) trials.push({ from: base + a.trial.from, to: base + a.trial.to, carry: CARRIERS.some(function (k) { return a[k] && (!Array.isArray(a[k]) || a[k].length); }) });
      var H = a.heights, x = 0;
      while (x < H.length) {
        var x0 = x;
        if (H[x] === null) { while (x < H.length && H[x] === null) x++; pits.push([base + x0, base + x - 1]); continue; }
        while (x < H.length && H[x] === H[x0]) x++;
        if (x - x0 > FLAT_MAX) flats.push([base + x0, base + x - 1]);
      }
      base += a.cols;
    });
    list.reduce(function (b, a) {   /* the test of a level (Worlds 4 to 7): a wide hole with footholds that move in it. What counts is the widest stretch that nothing ever comes to */
      if (a.trial && a.trial.at) { var t0 = b + a.trial.at[0], tn = a.trial.at[1] - a.trial.at[0] + 1; actCols -= tn; outOf = function (c) { return c > t0 ? Math.max(t0, c - tn) : c; }; }   /* (its columns do not count when the level is cut into thirds) */
      if (a.trial && a.trial.at) pits = pits.map(function (p) { return p[0] >= b + a.trial.at[0] && p[1] <= b + a.trial.at[1] ? openPart(p, b, a.trial.pads || []) : p; });
      return b + a.cols;
    }, 0);
    pits.forEach(function (p) {
      var wide = p[1] - p[0] + 1, act = Math.min(2, Math.floor(outOf(p[0]) / (actCols / 3))), cap = GAP_CAP[act];
      trials.forEach(function (t) { if (p[0] >= t.from && p[1] <= t.to && t.carry) cap = TRIAL_GAP; });   /* the level's one real test: something carries him over */
      if (wide > cap) out.push('pit at cols ' + p[0] + '-' + p[1] + ' is ' + wide + ' wide; act ' + (act + 1) + ' allows ' + cap + ' (Playbook §2)');
    });
    flats.forEach(function (f) {
      var ok = false; for (var c = f[0]; c <= f[1]; c++) if (breaks[c]) { ok = true; break; }
      if (!ok) out.push('flat run at cols ' + f[0] + '-' + f[1] + ' is ' + (f[1] - f[0] + 1) + ' tiles with no toy or foe (max ' + FLAT_MAX + ', Contract §2.3)');
    });
    for (var s = 0; s * SCREEN < cols; s++) {
      var any = false; for (var c = s * SCREEN; c < Math.min(cols, (s + 1) * SCREEN); c++) if (toys[c]) { any = true; break; }
      if (!any) out.push('screen ' + (s + 1) + ' (cols ' + s * SCREEN + '-' + (Math.min(cols, (s + 1) * SCREEN) - 1) + ') has no toy (Contract §2.4: bounce, break or discover)');
    }
    if ((kindOf(def.id) === 'level' || kindOf(def.id) === 'xmas' || kindOf(def.id) === 'nye') && !def.noSecrets) {
      var secrets = [], golden = 0;
      list.forEach(function (a) { secrets = secrets.concat(a.secrets || []); if (a.goldenCandle) golden++; });
      if (secrets.length !== 3) out.push('a regular level hides exactly 3 secrets (found ' + secrets.length + ') — or set noSecrets: "<why>"');
      if (golden !== 1) out.push('a regular level hides 1 golden candle (found ' + golden + ') — or set noSecrets: "<why>"');
    }
    return out;
  }

  function say(msg) { if (root.console && root.console.error) root.console.error('[levels] ' + msg); }

  function register(def) {
    var id = def && def.id, p = problemsOf(def);
    if (!p.length && levels[id]) p = ['registered twice (one file per level — see docs/LEVEL-AUTHORING.md §6)'];
    if (p.length) { p.forEach(function (m) { problems.push(id + ': ' + m); say(id + ': ' + m); }); return false; }
    levels[id] = def; order.push(id);
    return true;
  }

  var api = {
    ROWS: ROWS, T: T, SCREEN: SCREEN,
    register: register,
    get: function (id) { return levels[id] || null; },
    list: function () { return order.slice(); },
    problems: function () { return problems.slice(); },
    validate: problemsOf,
    lint: lint,
    kindOf: kindOf,
    isLab: function (id) { return LAB_RE.test(id || ''); },
    isXmas: function (id) { return XMAS_RE.test(id || ''); },
    isNye: function (id) { return NYE_RE.test(id || ''); },
    MAX_UP: MAX_UP,
    fileFor: fileFor,
    ready: false,
    whenReady: function (cb) { if (api.ready) cb(); else waiters.push(cb); }
  };
  var waiters = [];
  function done() {
    api.ready = true;
    var w = waiters.splice(0, waiters.length);
    for (var i = 0; i < w.length; i++) { try { w[i](); } catch (e) { say('whenReady: ' + e); } }
  }
  root.KinanLevels = api;

  /* ---- LOADER (page only): every file in levels/manifest.js, in order. async=false keeps the order; the game reads
     levels only after ready.
     2026-12-22 (Shad: "it said none of the levels will load"): each file is asked for by this build's number (?v=, window.KV_BUILD),
     so a browser that kept last week's list or level can never hand it to this week's page; a file that does not arrive is
     asked for again (4 tries); and recover() fetches the list fresh and loads whatever is still missing. */
  var doc = root.document;
  if (!doc || !doc.createElement) { done(); return; }
  var build = '?v=' + (root.KV_BUILD || '0'), WAIT = [300, 900, 2000];
  function script(f, fresh, cb) {
    var tries = 0;
    (function go() {
      var s = doc.createElement('script'), n = tries++;
      s.async = false;
      s.src = 'levels/' + f + build + (fresh || n ? '&r=' + (fresh ? Date.now() : n) : '');
      s.onload = function () { cb(true); };
      s.onerror = function () {
        if (s.parentNode) s.parentNode.removeChild(s);
        if (n < WAIT.length) { setTimeout(go, WAIT[n]); return; }
        cb(false);
      };
      (doc.head || doc.documentElement).appendChild(s);
    })();
  }
  /* World 12 stands on the sea (sea/*.js, in the page before this file): its level files make their bells, doors and boats out of it while they are
     read, so they are asked for when the sea is there. (2026-12-26: on a second visit everything came out of the browser's store at once, the level
     files ran first, and the things of World 12 were not there.) */
  var SEA = ['../sea/core.js', '../sea/scenes.js', '../sea/folk.js'];
  function seaIn() { return !!(root.KV_SEA && root.KV_SEA.art && root.KV_SEA.folk); }
  function seaFirst(cb) { var i = 0; (function next() { if (seaIn() || i === SEA.length) { cb(seaIn()); return; } script(SEA[i++], true, next); })(); }
  function loadAll(list, fresh, cb) {
    var left = list.length, wet = seaIn() ? [] : list.filter(function (f) { return /^w12\//.test(f); });
    if (!left) { cb(); return; }
    if (wet.length) seaFirst(function (ok) { ask(ok ? wet : [], fresh); if (!ok) wet.forEach(function (f) { came(f, false); }); });
    ask(list.filter(function (f) { return wet.indexOf(f) < 0; }), fresh);
    function came(f, ok) {
      if (!ok) { problems.push(f + ': failed to load'); say(f + ': failed to load'); }
      if (--left === 0) {
        var at = {}; (root.KINAN_LEVEL_FILES || []).forEach(function (q, i) { at[q] = i; });
        order.sort(function (a, b) { return at[fileFor(a)] - at[fileFor(b)]; });   /* a file that came on its second try keeps its place */
        cb();
      }
    }
    function ask(files, fresh) { files.forEach(function (f) { script(f, fresh, function (ok) { came(f, ok); }); }); }
  }
  var mending = null;
  /* a level the page expects is not here: the list fetched fresh, then every file still missing; cb(everything arrived) */
  api.recover = function (cb) {
    if (mending) { mending.push(cb); return; }
    mending = [cb];
    script('manifest.js', true, function () {
      var miss = (root.KINAN_LEVEL_FILES || []).filter(function (f) { return !order.some(function (id) { return fileFor(id) === f; }); });
      problems = problems.filter(function (m) { return !/failed to load$/.test(m); });
      loadAll(miss, true, function () {
        var q = mending, ok = !!order.length && !problems.length; mending = null;
        q.forEach(function (fn) { try { fn(ok); } catch (e) { say('recover: ' + e); } });
      });
    });
  };
  if ((root.KINAN_LEVEL_FILES || []).length) loadAll(root.KINAN_LEVEL_FILES, false, done);
  else script('manifest.js', true, function () { loadAll(root.KINAN_LEVEL_FILES || [], false, done); });   /* the list itself did not arrive */
})(typeof self !== 'undefined' ? self : this);
