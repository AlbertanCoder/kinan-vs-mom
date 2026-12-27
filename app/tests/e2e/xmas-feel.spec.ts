import { expect, test, type Page } from '@playwright/test';

/* 2026-12-24, Shad after playing the Christmas levels: "The controls aren't really what I expected... it didn't feel as organic or as easy
   to navigate or play as the original... jumping on top of a block to get a Santa hat felt harder than it should have been."
   Christmas has to move, jump and look like Worlds 1 to 3: the same buttons in the same places, the same run and jump, a calm picture,
   a step up for a jump that is a hair short, prizes that come down to him, no throw off a block, no talk that takes the controls. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Hold = { left?: boolean; right?: boolean; jump?: boolean; tapJump?: boolean };
type Dev = { playLevel: (id: string) => void; godMode: (on: boolean) => void; clearFoes: () => void; storyStop: () => void; place: (x: number, y: number) => void; step: (n: number, h: Hold) => void;   /* (what is held stays held: O lets go) */
  tileAt: (c: number, r: number) => number; prizes: () => { x: number; y: number; kind?: string }[];
  petWorld: () => { P: { x: number; y: number; w: number; h: number; vx: number; vy: number; onGround: boolean; hat?: unknown; power?: string }; L: { w: number; up?: number; gifts: Record<string, string> }; camX: number; camY: number } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean; list: () => { id: string; areas?: unknown[] }[] } };
test.setTimeout(90_000);
async function open(page: Page) {
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ unlocked: 60, beaten: [], introSeen: true, portraitOk: true, difficulty: 'medium' })); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
}
const start = (page: Page, id: string) => page.evaluate((id) => { const k = (window as unknown as Win).__k11; k.playLevel(id); k.godMode(true); k.clearFoes(); k.storyStop(); }, id);

test('the buttons: one fixed cross on the left like a game controller\'s, KICK and JUMP on the right as in 1-1, and DOWN in the air is the slam', async ({ page }, info) => {
  test.skip(!/touch|phone|mobile|tablet/.test(info.project.name), 'touch buttons');
  await open(page); type B = { k: string; x: number; y: number; w: number; h: number };
  const pad = () => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('#pad button')].filter((e) => e.offsetParent !== null).map((e) => { const r = e.getBoundingClientRect(); return { k: e.id === 'slamBtn' ? 'slamBtn' : e.dataset.k || e.id, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; }).filter((q) => q.w > 0).sort((a, b) => a.k.localeCompare(b.k)));
  await start(page, '1-1'); await page.waitForTimeout(400); const first: B[] = await pad(); expect(first.map((q) => q.k)).toEqual(['fire', 'jump', 'left', 'right']);
  let same: B[] | null = null;
  for (const id of ['xmas-1', 'xmas-14', 'xmas-25']) {   /* KICK and JUMP where the original has them; up on top, left and right at the sides, down at the bottom (Shad: "up, left, right, and down... what a real analog game would be"), in every level the same */
    await start(page, id); await page.waitForTimeout(400); const now = await pad(); const acts = (l: B[]) => l.filter((q) => ['fire', 'jump'].includes(q.k)); expect(acts(now), id).toEqual(acts(first)); expect(now.map((q) => q.k), id).toEqual(['down', 'fire', 'jump', 'left', 'right', 'up']);
    if (same) expect(now, id).toEqual(same); same = now;
    const q = (k: string) => { const b = now.find((b) => b.k === k)!; return { ...b, cx: b.x + b.w / 2, cy: b.y + b.h / 2 }; }, [u, d, l, r] = ['up', 'down', 'left', 'right'].map(q);
    expect(Math.abs(u.cx - d.cx)).toBeLessThanOrEqual(2); expect(Math.abs(l.cy - r.cy)).toBeLessThanOrEqual(2); expect(Math.abs((l.cx + r.cx) / 2 - u.cx)).toBeLessThanOrEqual(2); expect(Math.abs((u.cy + d.cy) / 2 - l.cy)).toBeLessThanOrEqual(2);
    expect(u.cy).toBeLessThan(l.cy - 40); expect(l.cx).toBeLessThan(u.cx - 40); expect(r.x + r.w).toBeLessThan(q('fire').x);
    expect(Math.min(...[u, d, l, r].flatMap((b) => [b.w, b.h])), 'big enough for a thumb').toBeGreaterThanOrEqual(44);
  }
  await start(page, 'xmas-1'); await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.place(8 * 16, 11 * 16); });   /* a real finger: JUMP, then DOWN in the air */
  await page.waitForTimeout(500); const at = (k: string) => { const b = same!.find((q) => q.k === k)!; return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; };
  const cdp = await page.context().newCDPSession(page), touch = (type: 'touchStart' | 'touchEnd', touchPoints: { x: number; y: number; id: number }[]) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  await page.evaluate(() => { const w = window as unknown as Win & { slams: number }; w.slams = 0; const go = () => { if ((w.__k11.petWorld().P as unknown as { slam?: string }).slam) w.slams++; requestAnimationFrame(go); }; go(); });
  await touch('touchStart', [{ ...at('jump'), id: 1 }]); await page.waitForTimeout(220);
  expect(await page.evaluate(() => { const b = document.getElementById('slamBtn')!; return getComputedStyle(b).display; }), 'no second DOWN over JUMP').toBe('none');
  await touch('touchStart', [{ ...at('jump'), id: 1 }, { ...at('down'), id: 2 }]); await page.waitForTimeout(400); await touch('touchEnd', []);
  expect(await page.evaluate(() => (window as unknown as { slams: number }).slams), 'DOWN in the air slams').toBeGreaterThan(3);
});

test('the cross: a thumb that slides from left to right in a bow, drifts or lands beside it never fires up or down by accident, and it never moves', async ({ page }, info) => {
  test.skip(!/touch|phone|mobile|tablet/.test(info.project.name), 'touch buttons');
  await open(page); await start(page, 'xmas-1'); await page.waitForTimeout(400);
  const r = await page.evaluate(() => {
    const pad = document.getElementById('pad')!, box = pad.querySelector('.xplus')!.getBoundingClientRect(), R = box.width / 2, cx = box.x + R, cy = box.y + R;
    const ev = (t: string, x: number, y: number) => ((t === 'pointerdown' ? document.elementFromPoint(x, y) : pad) || pad).dispatchEvent(new PointerEvent(t, { pointerId: 9, clientX: x, clientY: y, bubbles: true, cancelable: true, pointerType: 'touch' }));
    const held = () => [...pad.querySelectorAll<HTMLElement>('button.held')].map((b) => b.dataset.k).join('+');
    const path = (pts: number[][]) => { const seen: string[] = []; pts.forEach(([x, y], i) => { ev(i ? 'pointermove' : 'pointerdown', cx + x * R, cy + y * R); const h = held(); if (h !== seen[seen.length - 1]) seen.push(h); }); ev('pointerup', cx, cy); return seen.join('>'); };
    const line = (n: number, f: (u: number) => number[]) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
    return { bows: [-0.34, -0.2, 0, 0.2, 0.34].flatMap((a) => [path(line(30, (u) => [-0.7 + 1.4 * u, a * Math.sin(Math.PI * u)])), path(line(30, (u) => [0.7 - 1.4 * u, a * Math.sin(Math.PI * u)]))]),
      drift: [path(line(20, (u) => [0.7, -1.05 * u])), path(line(20, (u) => [-0.7, 1.05 * u]))], toDown: path(line(20, (u) => [0.7 - 0.7 * u, 0.7 * u])), toUp: path(line(20, (u) => [0.7 - 0.7 * u, -0.7 * u])), climb: path(line(10, (u) => [0.3 * u, -0.7])),
      onDown: [[0.25, 0.42], [-0.3, 0.5], [0, 0.42], [0.3, 0.9]].map((to) => path([[0.7, 0], to])), middle: path([[0, 0], [0.4, 0]]), corners: [path([[0.7, 0.7]]), path([[0.7, -0.7]]), path([[-0.7, 0.7]]), path([[-0.7, -0.7]])], under: path([[-0.8, 1.05]]), stays: JSON.stringify(pad.querySelector('.xplus')!.getBoundingClientRect()) === JSON.stringify(box), left: held() };
  });
  expect(r.bows).toEqual(['left>right', 'right>left', 'left>right', 'right>left', 'left>right', 'right>left', 'left>right', 'right>left', 'left>right', 'right>left']);
  expect(r.drift).toEqual(['right', 'left']); expect(r.toDown).toBe('right>down'); expect(r.toUp).toBe('right>up'); expect(r.onDown, 'a running thumb that is on the drawn DOWN means DOWN').toEqual(Array(4).fill('right>down')); expect(r.climb).toBe('up'); expect(r.middle).toBe('>right'); expect(r.corners).toEqual(['right', 'right', 'left', 'left']); expect(r.under).toBe('left');
  expect(r.stays, 'the cross stays where it is').toBe(true); expect(r.left, 'every arrow let go').toBe('');
});

test('a tablet or a short phone held upright: every button of a Christmas level is wholly on the screen', async ({ page }, info) => {
  test.skip(!/touch|phone|mobile|tablet/.test(info.project.name), 'touch buttons');
  await open(page); await start(page, 'xmas-1');
  for (const [width, height] of [[768, 1024], [768, 954], [810, 1080], [820, 1106], [1024, 1366], [390, 664], [375, 553]]) {   /* 54% of an iPad's height for the deck, under a picture that takes 55%: half of KICK, JUMP and DOWN were below the glass */
    await page.setViewportSize({ width, height }); await page.waitForTimeout(300);
    const r = await page.evaluate(() => ({ up: document.documentElement.classList.contains('uprightplay'), cut: [...document.querySelectorAll<HTMLElement>('#pad button, #pad .xplus')].filter((e) => { const q = e.getBoundingClientRect(); return q.width > 0 && (q.left < -1 || q.right > innerWidth + 1 || q.bottom > innerHeight + 1); }).map((e) => e.dataset.k || 'cross'), jump: Math.round(document.querySelector('#pad .jump')!.getBoundingClientRect().height) }));
    expect(r, `${width}x${height}`).toEqual({ up: true, cut: [], jump: 84 });
  }
});

test('at the top of a ladder DOWN climbs down it', async ({ page }) => {
  await open(page); await start(page, 'xmas-1');
  const at = () => page.evaluate(() => Math.round((window as unknown as Win).__k11.petWorld().P.y)), l = await page.evaluate(() => { const k = (window as unknown as Win).__k11, c = (k.petWorld().L as unknown as { s2: { climbs: { x: number; top: number; bot: number }[] } }).s2.climbs[0]; k.place(c.x + 3, c.top - 16); return c; });
  await page.waitForTimeout(500); expect(await at()).toBe(l.top - 16); await page.keyboard.down('ArrowDown'); await page.waitForTimeout(1500); await page.keyboard.up('ArrowDown'); expect(await at()).toBe(l.bot - 16);
});

test('the first Christmas level: nobody\'s talk takes the controls, and it is made of the pieces of World 1', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    type A = { talk?: unknown[][]; tiles?: Record<string, number[][]>; hazards?: number[][] }; const K = (window as unknown as { KinanLevels: { get: (id: string) => { areas: A[] } } }).KinanLevels; const L = K.get('xmas-1'); let holds = 0, bricks = 0, gifts = 0, wide = 0;
    for (const a of L.areas) { for (const t of a.talk || []) if (t[4] === 'hold') holds++; bricks += (a.tiles?.brick || []).length; gifts += (a.tiles?.gift || []).length; for (const h of a.hazards || []) wide = Math.max(wide, h[2] - h[0] + 1); }
    return { holds, bricks, gifts, wide };
  });
  expect(r.holds).toBe(0); expect(r.bricks).toBeGreaterThanOrEqual(12); expect(r.gifts).toBeGreaterThanOrEqual(8); expect(r.wide, 'pits two wide, as in 1-1').toBeLessThanOrEqual(2);
});

test('he runs as fast and jumps as high as in 1-1, and the picture stays as calm', async ({ page }) => {
  await open(page); const out: Record<string, { run: number; jump: number; turns: number }> = {};
  for (const [id, c, r] of [['1-1', 14, 12], ['xmas-1', 8, 12]] as const) {
    out[id] = await page.evaluate(([id, c, r]) => {
      const k = (window as unknown as Win).__k11, O = { left: false, right: false, jump: false }; k.playLevel(id); k.godMode(true); k.clearFoes(); k.storyStop(); k.place(c * 16 + 3, r * 16 - 16); k.step(20, O); const x0 = k.petWorld().P.x; k.step(40, { right: true }); const run = k.petWorld().P.x - x0;
      k.step(30, O); k.place(c * 16 + 3, r * 16 - 16); k.step(20, O); const y0 = k.petWorld().P.y; let top = y0; k.step(1, { jump: true, tapJump: true }); for (let i = 0; i < 40; i++) { k.step(1, { jump: true }); top = Math.min(top, k.petWorld().P.y); } k.step(30, O);
      let turns = 0, was = 0, cam = k.petWorld().camY; for (let j = 0; j < 6; j++) { k.step(1, { jump: true, tapJump: true }); for (let i = 0; i < 60; i++) { k.step(1, { ...O, jump: i < 18 }); const d = k.petWorld().camY - cam; cam += d; if (Math.abs(d) > 0.2 && Math.sign(d) !== was) { turns++; was = Math.sign(d); } } }
      return { run: Math.round(run), jump: Math.round(y0 - top), turns };
    }, [id, c, r] as const);
  }
  expect(out['1-1'].run).toBeGreaterThan(90); expect(out['1-1'].jump).toBeGreaterThan(60);
  expect(out['xmas-1'].run).toBe(out['1-1'].run); expect(out['xmas-1'].jump).toBe(out['1-1'].jump); expect(out['xmas-1'].turns, 'the picture up and down in six jumps on one spot').toBeLessThanOrEqual(1);
});

test('the toque comes down beside him once its box is bonked', async ({ page }) => {
  await open(page); await start(page, 'xmas-1');
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, O = { left: false, right: false, jump: false }, W = k.petWorld(), L = W.L, up = (L.up || 0), g = Object.entries(L.gifts).find(([, v]) => v === 'toque')!, c = +g[0] % L.w, row = Math.floor(+g[0] / L.w) - up;
    let shelf = row + 1; while (!k.tileAt(c, shelf)) shelf++;
    k.place(c * 16 + 3, shelf * 16 - 16); k.step(20, O); k.step(1, { jump: true, tapJump: true }); k.step(14, { jump: true }); k.step(50, O); const hit = k.tileAt(c, row) === 4; k.step(150, O);
    const P = k.petWorld().P; return { hit, near: k.prizes().filter((q) => Math.abs(q.x + 6 - P.x - 5) < 24 && Math.abs(q.y - P.y) < 12).length, high: shelf - row };
  });
  expect(r.high).toBeLessThanOrEqual(4); expect(r.hit, 'one jump under the box').toBe(true); expect(r.near, 'the toque lies right beside him: one step').toBe(1);
});

test('a jump a hair short steps up on the block, and a second JUMP beside a block never throws him back', async ({ page }) => {
  await open(page); await start(page, 'xmas-1');
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, O = { left: false, right: false, jump: false }, L = k.petWorld().L, solid = (c: number, r: number) => k.tileAt(c, r) >= 1 && k.tileAt(c, r) <= 6; let at: number[] | null = null;
    for (let c = 20; c < L.w - 20 && !at; c++) for (let q = 4; q < 11 && !at; q++) if (solid(c, q) && !solid(c, q - 1) && !solid(c, q - 2) && !solid(c, q - 3) && [1, 2, 3].every((d) => !solid(c - d, q) && !solid(c - d, q - 1) && !solid(c - d, q - 2)) && solid(c - 1, q + 2) && !solid(c - 1, q + 1)) at = [c, q];
    const [c, q] = at!; const y = q * 16 - 16 + 5;   /* his feet 5 px under the top of the block, beside it, falling slowly */
    k.place(c * 16 - 10, y); k.petWorld().P.vy = 0.5; k.petWorld().P.onGround = false; k.step(6, { right: true }); const up = Math.round(k.petWorld().P.y + 16) <= q * 16 && k.petWorld().P.x + 5 > c * 16 - 6;
    k.place(c * 16 - 12, (q + 2) * 16 - 16); k.step(10, O); k.step(1, { right: true, jump: true, tapJump: true }); let min = 9; for (let i = 0; i < 40; i++) { k.step(1, { right: true, jump: i < 4 || (i > 12 && i < 16), tapJump: i === 12 }); min = Math.min(min, k.petWorld().P.vx); }
    return { up, min };
  });
  expect(r.up, 'he stands on it').toBe(true); expect(r.min, 'never pushed to the left while he holds right').toBeGreaterThanOrEqual(-0.01);
});

test('Robin\'s hose lets go: whoever got away goes on walking or flying, nobody is left standing in one spot', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    type Foe = { o: { x: number }; x: number; vx: number; alive: boolean; type: string; beh: string };
    const k = (window as unknown as { __k11: Dev & { famCall: (w: string) => void; foeScan: () => { foes: Foe[] } } }).__k11, O = { left: false, right: false, jump: false }, R = Math.random, stuck: string[] = []; let let_go = 0;
    const seen = () => { const w = k.petWorld(); return k.foeScan().foes.filter((f) => f.alive && f.x > w.camX - 10 && f.x < w.camX + 442); };
    for (const id of ['xmas-1', 'xmas-6', 'xmas-12']) for (const c of [31, 53, 86, 119]) {
      k.playLevel(id); k.storyStop(); k.godMode(true); k.step(5, O); let row = 1; while (row < 14 && !(k.tileAt(c, row) > 0 && !(k.tileAt(c, row - 1) > 0) && !(k.tileAt(c, row - 2) > 0))) row++;
      k.place(c * 16 + 3, row * 16 - 18); k.step(20, O); Math.random = () => 0.1; k.famCall('dad'); let held = new Set<Foe['o']>(), was = false;
      for (let i = 0; i < 500; i++) { k.step(1, O); const f = seen(), still = f.filter((q) => q.vx === 0); if (f.length && still.length >= f.length * 0.6) { was = true; held = new Set(still.map((q) => q.o)); } else if (was) break; }
      Math.random = R; const after = k.foeScan().foes.filter((f) => f.alive && held.has(f.o)).map((f) => ({ f, lo: f.x, hi: f.x })); if (!was) continue;
      for (let i = 0; i < 240; i++) { k.step(1, O); for (const a of after) { a.lo = Math.min(a.lo, a.f.o.x); a.hi = Math.max(a.hi, a.f.o.x); } }
      const alive = new Set(k.foeScan().foes.filter((f) => f.alive).map((f) => f.o)); for (const a of after) if (alive.has(a.f.o)) { let_go++; if (a.hi - a.lo < 3) stuck.push(`${id} c${c} ${a.f.type}`); }
    }
    return { let_go, stuck };
  });
  expect(r.let_go, 'some foes got away from the hose').toBeGreaterThan(2); expect(r.stuck).toEqual([]);
});

/* Shad, 2026-12-24: "There's a trampoline, with a wooden platform on top. No matter how hard Keenan tries, he can't jump to get to it.
   ... You can't have something he can't reach." The arch at the end of every part was only a picture. */
/* 2026-12-27, a bot run: the dog's bark stuns whoever is near; a bunny that hopped over a gap just then fell out of the level and was kept until it came to */
test('stunned in the air over a gap: it falls and is gone, not kept under the level', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.playLevel('1-6'); k.godMode(true); k.storyStop(); type Foe = { x: number; y: number; h: number; vy: number; alive: boolean; stun?: number };
    const w = k.petWorld() as unknown as { P: { x: number }; foes: Foe[]; ROWS: number; T: number; tileAt: (c: number, r: number) => number }, gap = [...Array(200).keys()].find((c) => c > 8 && [-1, 0, 1].every((d) => [...Array(w.ROWS).keys()].every((q) => !w.tileAt(c + d, q))))!;
    const f = w.foes.find((q) => q.alive)!; w.P.x = (gap - 6) * w.T; Object.assign(f, { x: gap * w.T, y: 60, vy: 0, stun: 400 }); let low = 0; for (let i = 0; i < 200 && f.alive; i++) { k.step(1, {}); low = Math.max(low, f.y); } return { gap, alive: f.alive, stun: f.stun, low: low - w.ROWS * w.T }; });
  expect(r.gap).toBeGreaterThan(8); expect(r.alive, JSON.stringify(r)).toBe(false); expect(r.stun).toBeGreaterThan(100); expect(r.low).toBeLessThan(45);
});

test('every arch is a platform he can jump on, and the golden present on it opens', async ({ page }) => {
  test.setTimeout(120_000); await open(page);
  const r = await page.evaluate(() => {
    type Arch = { tx: number; ty: number; open: boolean };
    const k = (window as unknown as Win).__k11, O = { left: false, right: false, jump: false }, bad: string[] = []; let n = 0; const W = () => k.petWorld() as unknown as { P: { x: number; y: number; onGround: boolean }; L: { arches: { list: Arch[] } } };
    for (let q = 1; q <= 29; q++) {
      const id = 'xmas-' + q; k.playLevel(id);
      for (let i = 0; i < W().L.arches.list.length; i++) {
        n++; let ok = false;
        for (const [from, wait] of [[0, 30], [-2, 30], [2, 30], [0, 400], [-2, 400]]) {   /* (now and then a wall stands beside it, or a line of talk holds him) */
          k.playLevel(id); k.godMode(true); k.clearFoes(); k.storyStop(); const L = W().L, a = L.arches.list[i]; k.place((a.tx + from) * 16 + 3, (a.ty + 1) * 16 - 16); k.step(wait, O); k.storyStop(); if (!W().P.onGround) continue;
          let on = false; k.step(1, { ...O, jump: true, tapJump: true });
          for (let f = 0; f < 70 && W().L === L; f++) { const d = a.tx * 16 + 3 - W().P.x; k.step(1, { left: d < -3, right: d > 3, jump: f < 30 }); if (W().P.onGround && f > 5) { on = Math.abs(W().P.y + 16 - (a.ty - 2) * 16) < 1; break; } }
          if (W().L === L) k.step(20, O); if (on && a.open) { ok = true; break; }
        }
        if (!ok) bad.push(id + ' c' + W().L.arches.list[i].tx);
      }
    }
    return { n, bad };
  });
  expect(r.n, 'an arch at the end of every part').toBeGreaterThan(80); expect(r.bad).toEqual([]);
});

test('Christmas 1: off the trampoline and onto the platform beside it, with plain keys', async ({ page }) => {
  await open(page); await start(page, 'xmas-1');
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, O = { left: false, right: false, jump: false }, P = () => k.petWorld().P; k.storyStop(); k.clearFoes(); k.place(83 * 16, 176); k.step(20, O); let top = 999;
    for (let f = 0; f < 300; f++) { const d = 92 * 16 + 3 - (P().x + P().vx * 9); k.step(1, { left: d < -10, right: d > 6, jump: false }); top = Math.min(top, P().y); if (P().onGround && P().y < 140) break; }
    return { top, x: P().x / 16, feet: P().y + 16 };
  });
  expect(r.top, 'the trampoline throws him up').toBeLessThan(60); expect(r.feet, 'he stands on the beam').toBe(144); expect(r.x).toBeGreaterThan(90); expect(r.x).toBeLessThan(94);
});
