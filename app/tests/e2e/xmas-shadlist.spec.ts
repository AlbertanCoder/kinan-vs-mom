import { expect, test, type Page } from '@playwright/test';

/* 2026-12-24, what Shad found when he played the Christmas special himself: "Once you've done something, if you screw up, there should be a
   forgiven" (the magpies of Christmas 2), snowballs that "didn't ever unstuck" (Christmas 1), "I'm going through them and they're not lifting me up"
   (the chimneys of Christmas 3), "I'm still seeing candles coming out of boxes", the crawl, "That paper feeling". And the dead ends his bug hunters found. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Win = Window & { __k11?: unknown; KinanLevels?: { ready: boolean } };
test.setTimeout(150_000);
const KEYS = '[[0,20],[14,1],[6,9],[2,1],[48,1],[0,39],[1,1],[48,1],[0,9],[2,54],[1,9],[48,1],[0,2],[1,1],[48,1],[0,2],[1,14],[2,1],[48,1],[0,39],[2,28],[1,24],[48,1],[0,2],[14,1],[6,18],[2,11],[48,1],[0,15],[2,20],[48,1],[0,31]]';   /* 6 seconds of plain keys that sent both stones into the crack: [keys, frames] */
/* `code` runs in the page with: st(keys) one frame, W() the world, pc() his middle, O nothing held */
async function run(page: Page, code: string) {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ unlocked: 60, beaten: [], introSeen: true, portraitOk: true, difficulty: 'medium' })); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as Win).__k11 && !!(window as Win).KinanLevels?.ready);
  const out = await page.evaluate((src) => (0, eval)(src) as unknown, `(() => { const k = window.__k11, W = () => k.petWorld(), O = { left: false, right: false, jump: false, down: false, up: false, tapJump: false };
    const st = (i) => { k.storyStop(); k.step(1, { ...O, ...i }); }, pc = () => W().P.x + W().P.w / 2, gold = () => W().items.find((i) => i.kind === 'gold');
    const until = (f, n, keys) => { for (let i = 0; i < n && !f(); i++) st(typeof keys === 'function' ? keys() : keys || {}); return !!f(); }; const go = (id) => { k.playLevel(id); k.storyStop(); };
    ${code} })()`);
  expect(errors).toEqual([]); return out;
}

test('Christmas 2: he can always go up with the magpies again: after a trade and a fall, and after a death', async ({ page }) => {
  expect(await run(page, `go('xmas-2'); const q = W().L.s2.toy1.find((t) => t.o && t.o.lift), house = (q.c + q.o.house[0]) * 16, out = []; k.place(262 * 16, 8 * 16); st({}); k.clearFoes();
    const up = () => { if (!until(() => q.s === 'carry', 1500, () => ({ right: pc() < q.x - 3, left: pc() > q.x + 3, jump: (W().P.onGround && Math.abs(W().P.vx) < 0.2) || W().P.vy < 0 }))) return 'no shiny: ' + q.s;
      until(() => q.up && W().P.onGround, 700); until(() => Math.abs(pc() - house + 50) < 5 && W().P.onGround, 600, () => ({ right: pc() < house - 50, left: pc() > house - 46 })); until(() => q.up, 300);
      st({ jump: true, tapJump: true }); until(() => W().P.y < -40, 500, { jump: true }); until(() => pc() > house + 40, 300, { jump: true, right: true }); return until(() => W().P.onGround, 300) && W().P.y < 20 ? 'up' : 'not up'; };
    for (let r = 0; r < 2; r++) { out.push(up()); until(() => q.fat.got, 300, { right: true }); out.push(!!q.fat.got); out.push(until(() => W().P.y > 120 && W().P.onGround, 900, { left: true }) ? 'down' : 'still up'); until(() => false, 60, { left: true }); }
    k.godMode(false); W().P.hp = 1; W().P.y = 400; until(() => !W().P.dead && W().P.onGround, 900); k.clearFoes(); out.push(up()); out.push(until(() => pc() > (q.c + q.o.to + 3) * 16, 900, { right: true })); return out;`)).toEqual(['up', true, 'down', 'up', true, 'down', 'up', true]);
});

test('the dog barks: snowballs, gingerbread men and all the others stop, and then they walk on (every Christmas level)', async ({ page }) => {
  expect(await run(page, `const bad = []; let n = 0; for (let l = 1; l <= 29; l++) { go('xmas-' + l); k.godMode(true); st({});
      for (const f of W().foes.filter((f) => f.def && f.def.beh === 'walker').slice(0, 5)) { if (!f.alive) continue; k.place(f.x - 60, f.y - 20); st({}); if (!f.alive || !f.vx) continue; n++; for (const d of W().pets.dogs) d.t = 0; if (n % 2) { const d = W().pets.dogs.find((q) => q.id === 'dog1'); if (d) d.t = 841; } else f.stun = 60; for (let i = 0; i < 100; i++) { k.place(f.x - 60, f.y - 30); st({}); }
        const x0 = f.x; let far = 0; for (let i = 0; i < 150 && f.alive; i++) { k.place(f.x - 60, f.y - 30); st({}); far = Math.max(far, Math.abs(f.x - x0)); } if (f.alive && far < 6) bad.push('xmas-' + l + ' ' + f.kind + ' c' + Math.round(f.x / 16)); } }
    return n > 60 ? bad : ['only ' + n];`)).toEqual([]);
});

test('Christmas 3: a cloud that touches him takes him along, whenever he jumps into it', async ({ page }) => {
  expect(await run(page, `const bad = []; go('xmas-3'); st({}); const N = W().L.s2.toy1.map((q, i) => (q.k === 'chim' ? i : -1)).filter((i) => i >= 0); let up = 0;
    for (const i of N) for (let ph = 0; ph < 118; ph += 9) { go('xmas-3'); k.clearFoes(); k.godMode(true); until(() => false, 3); const q = W().L.s2.toy1[i], P = W().P; k.place(q.x - 5, q.y - 16); until(() => false, ph); let run = 0, top = P.y; st({ jump: true, tapJump: true });
      for (let f = 0; f < 150; f++) { const d = q.x - pc(), tp = q.y - q.tall; st({ jump: f < 20, right: d > 2, left: d < -2 }); top = Math.min(top, P.y);
        const see = q.J.some((j) => (j.y < tp ? (tp - j.y) / 60 : 0) < 0.7 && Math.abs(pc() - q.x) < 20 && Math.abs(P.y + 8 - Math.max(j.y, tp) - 10) < 16); if (see && P.y + 16 <= q.y + 6 && P.vy > 1.2) run++; else run = 0; if (run === 5) bad.push('chimney c' + q.c + ' at ' + ph); }
      if (q.y - 16 - top > q.tall - 20) up++; } return N.length === 6 && up === N.length * 14 ? bad : ['up ' + up + ' of ' + N.length * 14].concat(bad);`)).toEqual([]);
});

test('Christmas 3: the two chimneys: kick the present into the first, ride the second onto the wall, and all that again and again', async ({ page }) => {
  expect(await run(page, `go('xmas-3'); st({}); k.godMode(true); k.clearFoes(); const C = W().L.s2.toy1.filter((q) => q.k === 'chim'), A = C[4], B = C[5], out = []; k.place(B.x - 5, B.y - 16); until(() => false, 2); let top = 999; for (let i = 0; i < 200; i++) { st({}); top = Math.min(top, W().P.y); } out.push(top > 8);   /* alone it is too weak: the wall is higher */
    const to = (x) => until(() => Math.abs(pc() - x) < 3 && Math.abs(W().P.vx) < 0.5, 400, () => { const d = x - pc() - W().P.vx * 5; return d > 2 ? { right: true } : d < -2 ? { left: true } : {}; });
    for (let r = 0; r < 3; r++) { k.place(A.gx - 60, A.y); until(() => W().P.onGround, 60); to(A.gx - 18); st({ right: true }); st({ fire: true, tapFire: true }); until(() => false, 60); st({ fire: false }); out.push(A.g.s);
      until(() => pc() > B.x - 44 && W().P.onGround, 700, () => ({ right: true, jump: (W().P.x < A.x && W().P.x > A.x - 50) || (W().P.vy < 0 && !W().P.onGround) }));
      for (let t = 0; t < 6 && !(W().P.onGround && Math.abs(W().P.y + 16 - B.y) < 3 && Math.abs(pc() - B.x) < 20) && W().P.y > B.y - 60; t++) { st({ jump: true, tapJump: true, right: true }); until(() => W().P.onGround || W().P.y < B.y - 70, 90, () => { const d = B.x - pc() - W().P.vx * 6; return { right: d > 2, left: d < -2, jump: W().P.vy < 0 }; }); }
      until(() => W().P.y < -20, 500); until(() => W().P.onGround, 400, { right: true }); out.push(W().P.y < 0 ? 'on the wall' : 'below'); out.push(until(() => A.g.s === 'home', 1500)); } return out;`)).toEqual([true, 'in', 'on the wall', true, 'in', 'on the wall', true, 'in', 'on the wall', true]);
});

test('Christmas 8: both curling stones cannot fall into the crack: one always stays, and the boards open', async ({ page }) => {
  expect(await run(page, `go('xmas-8'); k.clearFoes(); k.place(279 * 16 + 3, 176); for (const [v, n] of KEYS) for (let i = 0; i < n; i++) st({ left: !!(v & 1), right: !!(v & 2), jump: !!(v & 4), tapJump: !!(v & 8), fire: !!(v & 16), tapFire: !!(v & 32) }); st({ fire: false, tapFire: false });
    until(() => false, 90); const s = k.toys2()[2].stones.map((q) => q[2]); return [s.includes('ice') || s.includes('in'), s.filter((q) => q === 'fall').length];`.replace('KEYS', KEYS))).toEqual([true, 0]);
});

test('Glitchy keeps his promise: over every pit of every Christmas level he makes the safe path he offers', async ({ page }) => {
  expect(await run(page, `const bad = [], box = document.querySelector('#glitchyAsk'); let n = 0; for (let l = 1; l <= 28; l++) { go('xmas-' + l); st({}); const H = W().L.s2.hazards.filter((z) => !z.soft).map((z) => [Math.round(z.x0 / 16), Math.round(z.x1 / 16)]);
      for (const [a, b] of [H[0], H[H.length - 1]].filter(Boolean)) { go('xmas-' + l); k.clearFoes(); until(() => false, 3); let f = 0; while (box.hidden && f++ < 9) { k.place((a + b) * 8 - 5, 12 * 16); W().P.inv = 0; until(() => W().P.dead || W().P.hp < 3, 200); W().P.hp = 1; until(() => !W().P.dead || !box.hidden, 400); W().P.hp = 3; }
        if (box.hidden) { bad.push('xmas-' + l + ' c' + a + ' never asks'); continue; } document.querySelector('#glitchyYes').click(); const T = (W().L.helperTiles || []).map((q) => q.tx); n++; for (let c = a; c < b; c++) if (!T.includes(c) && !k.solidAt(c, 11)) { bad.push('xmas-' + l + ' c' + c + ' no path'); break; } } }
    return n > 40 ? bad : ['only ' + n].concat(bad);`)).toEqual([]);
});

test('no birthday candles in Christmas: a candy cane comes out of every box, and Worlds 1 to 15 keep their candles', async ({ page }) => {
  expect(await run(page, `const pic = () => [k.candlePic(false), k.candlePic(true)], out = []; go('1-1'); st({}); const old = pic(); for (const id of ['xmas-1', 'xmas-9', 'xmas-29']) { go(id); st({}); const p = pic(); out.push(p[0] !== old[0] && p[1] !== old[1]); } go('6-1'); st({}); const again = pic(); out.push(again[0].length === old[0].length && again[1].length === old[1].length); return out;`)).toEqual([true, true, true, true]);
});

test('Christmas: hands and knees through a low gap, and a turn like a paper figure; Worlds 1 to 15 in the original look as they were', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('kinan-look', '0'));   /* (in the new look he turns like paper there too: paper-turn.spec.ts) */
  await run(page, 'return 1;');
  const see = (id: string, x: number, y: number, keys: string) => page.evaluate(([i, px, py, ks]) => new Promise<{ crawl: boolean; turn: boolean }>((done) => {
    const k = (window as unknown as { __k11: Record<string, (...a: unknown[]) => unknown> }).__k11, O = { left: false, right: false, jump: false }; k.playLevel(i); k.storyStop(); k.step(3, O); k.clearFoes(); k.godMode(true); if (px) k.place(px, py); k.step(20, O); k.storyStop(); k.step(4, { ...O, right: true }); let crawl = false, turn = false, n = 0;
    const tick = () => { if (n % 8 === 0) k.step(1, { ...O, ...((JSON.parse(ks as string) as object[])[(n / 8) % 2]) }); const d = (window as unknown as { __k11Draw?: { crawl?: number; turn?: number } }).__k11Draw; if (d && d.crawl) crawl = true; if (d && d.turn && d.turn < 1) turn = true; if (++n < 120) requestAnimationFrame(tick); else done({ crawl, turn }); }; requestAnimationFrame(tick);
  }), [id, x, y, keys] as const);
  const lr = '[{"left":true},{"right":true}]';
  expect(await see('xmas-1', 111 * 16 + 4, 128, lr)).toMatchObject({ crawl: true });
  expect(await see('xmas-1', 0, 0, lr)).toEqual({ crawl: false, turn: true });
  expect(await see('1-1', 0, 0, lr)).toEqual({ crawl: false, turn: false });
});

/* ---- what the bug hunters found the same day ---- */
test('the climbs: on the top, while somebody still talks, he cannot hop over the wall and fall out of the level', async ({ page }) => {
  expect(await run(page, `const out = {}; for (const id of ['xmas-26', 'xmas-27', 'xmas-28']) { go(id); until(() => false, 3); k.godMode(true); const B = W().L.s2.bosses[0]; k.place(B.startX - 20, 160); until(() => false, 60, { right: true }); k.place(B.x0 + 80, B.summitY - 16); until(() => false, 30); k.xcWin();
      let f = 0, over = false; until(() => { over = over || W().P.x > B.x1 + 8; return over || W().L.cleared; }, 3600, () => { const i = { right: true, jump: f % 24 < 14, tapJump: f % 24 === 0 }; f++; return i; }); out[id] = over ? 'over the wall' : W().L.cleared ? 'home' : 'still there'; } return out;`)).toEqual({ 'xmas-26': 'home', 'xmas-27': 'home', 'xmas-28': 'home' });
});

test('he leaves in the middle of a boss fight and comes back: he stands in front of the boss\'s door, not far behind it', async ({ page }) => {
  expect(await run(page, `const bad = []; let n = 0; for (let l = 1; l <= 29; l++) { k.xflag(null); go('xmas-' + l); st({}); const A = W().L.arena; if (!A || !A.cp || A.cp.x >= A.gateL * 16) continue; n++; for (const c of W().L.s2.cps) if (c.x < A.gateL * 16) { k.teleport(c.x); until(() => false, 40); }
      k.godMode(true); k.place(A.cp.x - 64, (A.floorRow - 1) * 16 - 16); if (!until(() => A.state === 'fight', 900, { right: true })) { bad.push('xmas-' + l + ' no fight'); continue; } until(() => false, 30); k.playLevel('xmas-' + l); if (!k.xflagBack('xmas-' + l)) bad.push('xmas-' + l + ' no flag'); k.storyStop(); until(() => false, 20); const back = A.gateL - pc() / 16; if (back > 12 || back < 0) bad.push('xmas-' + l + ' ' + back.toFixed(0) + ' columns before the door'); }
    k.xflag(null); return n >= 10 ? bad : ['only ' + n];`)).toEqual([]);
});

test('Christmas 14: the marshmallow that goes first does not push him into the hot chocolate', async ({ page }) => {
  expect(await run(page, `go('xmas-14'); st({}); k.clearFoes(); const M = W().L.s2.w3.filter((o) => o.k === 'mallow')[1], P = () => W().P; k.place(184 * 16, 9 * 16 - 16); until(() => P().onGround, 60);
    for (let t = 0; t < 2; t++) { until(() => pc() > M.Z.x0 - 10, 600, () => (pc() < M.x && pc() > M.x - 30 && P().onGround ? { right: true, jump: true, tapJump: true } : { right: true, jump: !P().onGround && P().vy < 0 })); const h = P().hp; st({ right: true, jump: true, tapJump: true }); until(() => P().hp < h || P().dead, 200, { right: true, jump: true }); until(() => false, 2); }
    const h = P().hp, c0 = pc(); let far = 0, hurt = false; for (let i = 0; i < 300; i++) { st({}); if (P().dead || P().hp < h) hurt = true; else far = Math.max(far, Math.abs(pc() - c0)); } return { hurt, still: far < 24 };`)).toEqual({ hurt: false, still: true });
});

test('ladders beside a wall: at the top he lets go and presses the arrow into the wall, and he is up there, not down on the floor again', async ({ page }) => {
  expect(await run(page, `go('xmas-17'); st({}); const c = W().L.s2.climbs.find((q) => q.x > 120 * 16 && q.x < 130 * 16), bad = []; if (!c) return ['no ladder']; const P = () => W().P;
    for (let hold = 60; hold <= 144; hold += 6) { W().P.hp = W().P.max; k.clearFoes(); k.place(c.x - 12, c.bot - 16); until(() => false, 20); st({ up: true, right: true }); until(() => P().s2climb, 60, { right: true, up: true }); until(() => false, hold, { up: true }); const on = !!P().s2climb || P().y < c.bot - 64; until(() => P().onGround && P().x > c.x + 14, 200, { right: true }); if (!on || P().y > c.top || P().x < c.x + 10) bad.push(hold + ': ' + (P().x / 16).toFixed(1) + ' ' + ((P().y + 16) / 16).toFixed(1)); } return bad;`)).toEqual([]);
});

test('Christmas 5: put back beside the lamp while its lights still fade, he runs through it and they are whole again', async ({ page }) => {
  expect(await run(page, `go('xmas-5'); st({}); k.clearFoes(); const q = W().L.s2.toy1.filter((t) => t.k === 'lamp' && t.o.road)[1]; k.place((q.c - 3) * 16, q.r * 16); until(() => q.lit, 100, { right: true }); until(() => false, 175); const f0 = W().L.falls | 0; until(() => W().P.x > (q.c + 20) * 16 || W().P.dead, 500, { right: true }); return { falls: (W().L.falls | 0) - f0 <= 1, over: W().P.x > (q.c + 20) * 16 };`)).toEqual({ falls: true, over: true });
});

/* Shad, Christmas 11: "to jump on top of the square to get the heart, I don't feel like Keenan jumps high enough" */
test('every prize he opens is his: from below or by a slam, over a pit, or high on a climb, in all 29 levels', async ({ page }) => {
  expect(await run(page, `const bad = []; let n = 0, air = 0; for (let l = 1; l <= 29; l++) { go('xmas-' + l); st({}); const L = W().L, up = L.up | 0, G = Object.keys(L.gifts).map((q) => [q % L.w, Math.floor(q / L.w) - up, L.gifts[q]]).filter((g) => g[2] !== 'candle' && g[2] !== 'gold');
      for (const g of G) for (const from of [undefined, 'slam']) { go('xmas-' + l); st({}); k.clearFoes(); const x = (g[0] - 3) * 16, y = (g[1] + 4) * 16, had = W().items.length; k.bumpGift(g[0], g[1], from); if (W().items.length === had) { bad.push('xmas-' + l + ' c' + g[0] + ' no prize'); continue; }
        const it = W().items[W().items.length - 1]; for (let f = 0; f < 900 && !it.got; f++) { const P = W().P; P.x = x; P.y = y; P.vx = P.vy = 0; P.inv = 9; st({}); } n++; if (it.fly) air++; if (!it.got) bad.push('xmas-' + l + ' c' + g[0] + ' r' + g[1] + ' ' + g[2] + (from ? ' slam' : '')); } }
    if (n < 150 || air < 4) bad.push('only ' + n + ' prizes, ' + air + ' in the air'); return bad;`)).toEqual([]);
});

/* Shad, the elves of Christmas 14: "maybe make it a little bit clearer. Like, don't give the hint away" */
test('the elf room says its rule in words, and who told the truth only once that round is won', async ({ page }) => {
  expect(await run(page, `const bad = [], words = [], C = CanvasRenderingContext2D.prototype, fr = C.fillRect; /* (the game draws its letters as dots, so watch for the sign and the tags they stand on) */
      C.fillRect = function (x, y, w, h) { if (w === 288 && h === 15) words.push('SIGN'); if (w === 50 && h === 12) words.push(this.fillStyle === '#d6f7dc' ? 'TRUE!' : 'A FIB!'); return fr.call(this, x, y, w, h); };
    const look = () => { words.length = 0; return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(words.join('|'))))); };
    return (async () => { for (const lv of ['easy', 'medium', 'hard']) { k.tough(lv); go('xmas-14'); st({}); const R = W().L.s2.pz[0]; k.clearFoes(); k.place(R.x0 + 48, R.fy - 18); for (let i = 0; i < 5; i++) st({});
        const n = R.s.n, hit = (c) => { k.place(R.x0 + c * 16 + 10, R.fy - 60); until(() => R.deal > 0, 60); }, col = (key) => R.ctl.find((b) => b.k === key).c, told = () => k.puz().see.told;
        let w = await look(); if (!w.includes('SIGN') || k.puz().see.rule !== 'ONLY 1 ELF TELLS THE TRUTH. THE OTHER ' + (n - 1) + ' FIB!') bad.push(lv + ': the rule is not on the wall'); if (/TRUE!|A FIB!/.test(w) || told()) bad.push(lv + ': given away at the start');
        hit(col((R.s.key + 1) % n)); w = await look(); if (/TRUE!|A FIB!/.test(w) || told()) bad.push(lv + ': given away after a wrong hat'); until(() => !(R.deal > 0), 200); if (told()) bad.push(lv + ': given away in the new round');
        k.place(R.x0 + 48, R.fy - 18); st({}); hit(col(R.s.key)); if (R.s.round < 1) { bad.push(lv + ': the right hat did not count'); continue; } w = await look(); if ((w.match(/TRUE!/g) || []).length < 1 || !told()) bad.push(lv + ': a won round does not say who told the truth');
        until(() => !(R.deal > 0), 300); w = await look(); if (/TRUE!|A FIB!/.test(w) || told()) bad.push(lv + ': given away in round two'); } return bad; })();`)).toEqual([]);
});
