import { expect, test, type Page } from '@playwright/test';

/* Family Kart's signs, pages and words (2026-12-25, a second reviewer): the arrow boards were blank, "How to play" in a race told how to jump on monsters, nothing said
   which track RACE! would start, one tap on Restart threw the race away, long names ran off the score card, and there was no cup to win. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const WHO = ['kinan', 'shad', 'chenoa', 'mom', 'dad'], NAMES = ['Kinan', 'Shad', 'Chenoa', 'Mom', 'Dad'], KEY = 'kinan-remaster-v1';
const MINE = { id: 'tmine', name: 'My track', theme: 'lego', w: 1, size: 1536, pts: Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.2832, k = 1 + 0.32 * Math.sin(a * 3); return [Math.round(768 + Math.cos(a) * 540 * k), Math.round(768 + Math.sin(a) * 520 * k)]; }), ramp: [], boost: [], ice: [], mov: null, up: [], d: [] };
const SIZES = [[844, 390], [667, 375], [390, 844], [1180, 820]], ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

test.use({ hasTouch: true, isMobile: true, deviceScaleFactor: 1, viewport: { width: 844, height: 390 } });
test.setTimeout(300_000);
let errors: string[] = [];
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

const run = <R, A>(page: Page, f: (k: Any, a: A) => R | Promise<R>, a?: A): Promise<R> => page.evaluate(([src, arg]) => new Function('k', 'a', `return (${src})(k, a)`)((window as Any).__k11, arg), [f.toString(), a] as [string, A]) as Promise<R>;
async function open(page: Page, look = '', more: Any = {}) {
  page.on('pageerror', (e) => { /* (a notice, not a fault: a size changed while sizes were being told, and it is told in the next picture) */ if (e.message !== 'ResizeObserver loop completed with undelivered notifications.') errors.push(e.message); });
  await page.addInitScript(([save, fx, key]) => {
    if (localStorage.getItem('seeded')) return; localStorage.setItem('seeded', '1'); localStorage.setItem(key, save); localStorage.setItem('kinan-fx', JSON.stringify({ pick: fx || 'low' })); if (fx) localStorage.setItem('kinan-paper-test', '1');
  }, [JSON.stringify({ unlocked: 30, beaten: ALL, introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, bTour: 1, myTracks: [MINE], ...more }), look, KEY]);
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
}
async function paper(page: Page) {
  await run(page, (k) => { k.kart.menu(); }); if (!(await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2')))) return false;
  await page.waitForFunction(() => !!(window as Any).__k11.kart.paper(), undefined, { timeout: 60_000 }); return true;
}
const saved = (page: Page): Promise<Any> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
const hold = (page: Page) => page.evaluate(() => { const w = window as Any; w.__raf = w.__raf || window.requestAnimationFrame; window.requestAnimationFrame = () => 0; return new Promise((r) => setTimeout(r, 60)); });
const race = (page: Page, o: Any = {}) => run(page, (k, a: Any) => { k.kart.start(Object.assign({ track: 0, players: a.who.map((who: string, i: number) => ({ who, cpu: i > 0 })) }, a.o)); k.step(400, {}); }, { o, who: WHO });
/* the race that runs now comes to its end at once, home in this order (all as if they had driven it) */
const home = (page: Page, order: string[]) => run(page, async (k, a: string[]) => {
  k.kart.autopilot(true); for (let i = 0; i < 300 && k.kart.state().state === 'countdown'; i++) k.step(1, {}); const s = k.kart.state();
  a.forEach((w, i) => k.kart.tweak(s.karts.findIndex((q: Any) => q.who === w), { prog: s.len * s.laps - 30 - i * 90, lap: s.laps, v: 0 })); a.forEach((w, i) => { for (let n = 0; n < 1; n++) k.kart.tweak(s.karts.findIndex((q: Any) => q.who === w), { prog: s.len * s.laps + (i ? -1e9 : 5) }); k.step(1, {}); if (i) k.kart.tweak(s.karts.findIndex((q: Any) => q.who === w), { prog: s.len * s.laps + 5 }); k.step(3, {}); });
  for (let i = 0; i < 900 && k.kart.state(); i++) k.step(1, {}); await new Promise((r) => setTimeout(r, 30));
}, order);
/* what is not whole in the window, and how many pages there are */
const whole = (page: Page, want: string[]) => page.evaluate((w) => {
  const v = document.querySelector('.scrv') as Any, V = v.getBoundingClientRect(), out: string[] = [];
  for (const q of w) { const L = [...document.querySelectorAll(q)]; if (!L.length) out.push('no ' + q); L.forEach((e, i) => { const r = e.getBoundingClientRect(), in1 = v.contains(e); if (r.width < 8 || r.height < 8 || r.left < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5 || (in1 && (r.top < V.top - 1 || r.bottom > V.bottom + 1))) out.push(q + ' ' + (i + 1)); }); }
  return { pages: v._pager.starts.length, out };
}, want);
const title = (page: Page) => page.locator('.scrhead h1.title').innerText();

test('the arrow boards stand before the sharp bends of every track, their arrows can be seen and show the way the bend goes', async ({ page }) => {
  await page.addInitScript(() => {   /* get at the 3D picture just before it is drawn */
    let real: Any = null; const w = window as Any; w.__look = null;
    Object.defineProperty(window, 'KV_PAPER', { configurable: true, set: (f) => { real = f; }, get: () => real && ((T: Any, G: Any) => {
      class R2 extends T.WebGLRenderer { constructor(o: Any) { super(o); const r = (this as Any).render.bind(this); (this as Any).render = (sc: Any, cam: Any) => { r(sc, cam); if (sc.fog && w.__look) w.__look(sc, cam, this, r, T); }; } }
      G.still = true; return real(Object.assign({}, T, { WebGLRenderer: R2 }), G); }) });
  });
  await open(page, 'medium'); test.skip(!(await paper(page)), 'no 3D in this browser'); await hold(page);
  for (const track of [0, 1, 2, 3, 4, 5, 'tmine']) {
    const got = await run(page, async (k, t: Any) => {
      const w = window as Any; k.kart.start({ track: t, players: [{ who: 'kinan' }] }); k.kart.frameMs(1); k.step(300, {}); if (!k.kart.signs) return null; const L = k.kart.signs(), len = k.kart.state().len, out: Any[] = [];
      const at = (s: number) => { k.kart.put(0, ((s % len) + len) % len, 0); return k.kart.state().karts[0]; }, turn = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
      /* every sharp bend (the road turns more than 55 degrees within 90) has a board that he passes at the latest where it begins */
      const n = Math.ceil(len / 20), way = Array.from({ length: n }, (_, i) => { const d = turn(at(i * 20 - 45).a, at(i * 20 + 45).a); return Math.abs(d) < 0.96 ? 0 : d > 0 ? 1 : -1; });
      const none = way.map((v, i) => (v && !way[(i + n - 1) % n] && !L.some((q: Any) => q.way === v && ((i * 20 - q.s + len + 40) % len) < 170) ? i * 20 : -1)).filter((q) => q >= 0);
      for (const q of L) {
        const turns = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110].map((d) => turn(at(q.s + d - 45).a, at(q.s + d + 45).a)).sort((a, b) => Math.abs(b) - Math.abs(a)).filter((d) => d * q.way > 0.45).length ? q.way : -q.way; let see: Any = null, best = 0, wrong = 0;
        for (const back of [100, 60]) { for (let i = 0; i < 20; i++) { k.kart.put(0, (q.s - back + len) % len, 0, { v: 3 }); k.step(1, {}); }
        w.__look = (sc: Any, cam: Any, R: Any, r: Any, T: Any) => {   /* the board on the picture: how much of it is light, and is the middle of the arrows further on than their ends? */
          const s = R.getDrawingBufferSize(new T.Vector2()), rt = new T.WebGLRenderTarget(s.x, s.y), buf = new Uint8Array(s.x * s.y * 4), c = Math.cos(q.a), d = Math.sin(q.a); w.__look = null; R.shadowMap.autoUpdate = false; R.setRenderTarget(rt); r(sc, cam); R.readRenderTargetPixels(rt, 0, 0, s.x, s.y, buf); R.setRenderTarget(null); R.shadowMap.autoUpdate = true; rt.dispose();
          /* how well do arrows to the right, and to the left, fit what is on it (a little higher or lower too)? */
          const arrow = (u: number, v: number, e: number) => [-13, 0, 13].some((m) => { const x = (u - m) * e, z = Math.abs(v) / 8.6; return z <= 1 && x > 0.4 - 5.4 * z && x < 6 - 5.4 * z; }), fit = [1, -1].map(() => [0, 0, 0, 0, 0]), G: number[][] = [];
          for (let v = -8; v <= 8; v++) for (let u = -19; u <= 19; u += 0.5) {
            const p = k.kart.at(q.x - 1.5 * c - u * d, q.y - 1.5 * d + u * c, 24 + v); if (!p) continue; const X = Math.round(p[0] * s.x), Y = Math.round((1 - p[1]) * s.y); if (X < 0 || Y < 0 || X >= s.x || Y >= s.y) continue;
            const i = (Y * s.x + X) * 4; G.push([u, v, buf[i + 1] / Math.max(1, buf[i])]);
          }
          /* light or red: by how green it is, against the rest of the board (the light is warm in one world and cool in another); all alike: it is blank */
          const n = G.length, by = G.map((g) => g[2]).sort((g, h) => g - h), lo = by[Math.floor(n * 0.15)], hi = by[Math.floor(n * 0.85)], cut = hi - lo > 0.18 ? (lo + hi) / 2 : 9;
          for (const [u, v, g] of G) [1, -1].forEach((e, j) => [-2, -1, 0, 1, 2].forEach((dv, m) => { if (arrow(u, v + dv, e) === g > cut) fit[j][m]++; }));
          see = n < 900 ? null : { right: Math.max(...fit[0]) / n, left: Math.max(...fit[1]) / n };
        }; k.kart.frameMs(1); if (see) { const yes = q.way > 0 ? see.right : see.left, no = q.way > 0 ? see.left : see.right; best = Math.max(best, yes); if (no > 0.8 && no > yes) wrong++; } }
        out.push({ s: q.s, way: q.way, turns, best, wrong }); await new Promise((r) => setTimeout(r, 0));
      }
      return { none, out };
    }, track);
    expect(got, 'there are arrow boards').toBeTruthy(); expect(got!.out.length, `track ${track}`).toBeGreaterThan(2); expect(got!.none, `track ${track}: sharp bends without a board`).toEqual([]);
    expect(got!.out.filter((q) => q.way !== q.turns).map((q) => q.s), `track ${track}: boards that show the other way`).toEqual([]);
    /* its arrows are light on red. (A board can have a tree or the next board before it: most of them must be seen as a whole from 100 or 60 before them, and none may point the wrong way) */
    expect(got!.out.filter((q) => q.wrong).map((q) => q.s), `track ${track}: arrows that point the wrong way`).toEqual([]); expect(got!.out.filter((q) => q.best > 0.85).length / got!.out.length, `track ${track}: boards whose arrows can be seen`).toBeGreaterThan(0.6);
  }
});
test('on Low the arrow boards are there too', async ({ page }) => {
  await page.addInitScript(() => { const w = window as Any, D = CanvasRenderingContext2D.prototype.drawImage as Any; w.__imgs = []; (CanvasRenderingContext2D.prototype as Any).drawImage = function (i: Any, ...a: number[]) { if (i instanceof HTMLCanvasElement && Math.abs(i.width / i.height - 46 / 40) < 0.001) w.__imgs.push(i); return D.call(this, i, ...a); }; });
  await open(page); await race(page, { players: [{ who: 'kinan' }] });
  for (const track of [0, 3, 5]) {
    const got = await run(page, (k, t: number) => {
      const w = window as Any; k.kart.start({ track: t, players: [{ who: 'kinan' }] }); k.step(300, {}); if (!k.kart.signs) return null; const len = k.kart.state().len;
      return k.kart.signs().map((q: Any) => {
        for (let i = 0; i < 26; i++) { k.kart.put(0, (q.s - 90 + len) % len, 0, { v: 3 }); k.step(1, {}); } w.__imgs = []; k.kart.frameMs(1); const c = w.__imgs.pop() as HTMLCanvasElement; if (!c) return { way: q.way, lead: 0 };
        const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data, z = c.width / 46, m = [0, 0, 0, 0]; for (let y = 5; y < 22; y++) for (let x = 3; x < 43; x++) { const i = (Math.floor(y * z) * c.width + Math.floor(x * z)) * 4; if (d[i + 1] < 200) continue; if (Math.abs(y - 13) < 3) { m[0] += x; m[1]++; } else if (Math.abs(y - 13) > 6) { m[2] += x; m[3]++; } }
        return { way: q.way, lead: m[1] && m[3] ? m[0] / m[1] - m[2] / m[3] : 0 };
      });
    }, track);
    expect(got, 'there are arrow boards').toBeTruthy(); expect(got!.length).toBeGreaterThan(2); expect(got!.filter((q: Any) => q.lead).length, `track ${track}: near a board a board is painted`).toBe(got!.length);
  }
});

test('MENU, How to play: the race\'s own help in a race, the fight\'s in a fight, and Back goes back to it', async ({ page }) => {
  await open(page);
  for (const [game, name, not] of [['kart', /Family Kart/, /monsters/i], ['smash', /Family Brawl/, /monsters|GAS/]] as [string, RegExp, RegExp][]) {
    if (game === 'kart') await race(page); else await run(page, (k) => { k.kart.menu(); k.smash.start({ arena: 0, players: [{ who: 'kinan' }, { who: 'dad', cpu: true }] }); k.step(200, {}); });
    await page.locator('#menuBtn').click(); await expect(page.locator('#menu')).toBeVisible(); const t = await run(page, (k, g: string) => k[g].state().t, game); await page.locator('#howBtn').click();
    await expect(page.locator('.scrhead h1.title')).toHaveText(name); const words = await page.locator('.howto').evaluate((e) => e.textContent || ''); expect(words).not.toMatch(not);
    if (game === 'kart') { expect(words).toMatch(/GAS/); expect(words).toMatch(/special/i); expect(await page.locator('.howto>li').count()).toBe(6); }
    await page.locator('.scrhead .mback').click(); await expect(page.locator('#menu')).toBeVisible(); expect(await run(page, (k, g: string) => k[g].state()?.t, game), 'the same one still waits').toBe(t);
    await page.locator('#menuX').click(); await expect.poll(() => run(page, (k, g: string) => k[g].state()?.t, game)).toBeGreaterThan(t + 40);
  }
});

test('Restart in a race asks once, and does not look like "Back on track"', async ({ page }) => {
  await open(page); await race(page); await page.locator('#menuBtn').click(); const t = await run(page, (k) => k.kart.state().t);
  const L = await page.evaluate(() => ['#restartBtn', '#resetKartBtn'].map((q) => { const e = document.querySelector(q) as HTMLElement, r = e.getBoundingClientRect(); return { ico: e.style.getPropertyValue('--ico'), text: e.textContent!.trim(), x: r.left, y: r.top }; }));
  expect(L[0].ico).not.toBe(L[1].ico); expect(L[1].text).toBe('Back on track'); expect(L[0].text).toMatch(/Restart/);
  await page.locator('#restartBtn').click(); await expect(page.locator('#restartBtn')).toHaveText(/Sure\?/); await expect(page.locator('#menu')).toBeVisible(); expect(await run(page, (k) => k.kart.state().t), 'the race is still there').toBeGreaterThanOrEqual(t);
  const fits = await page.locator('#restartBtn').evaluate((e) => e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().height > 34); expect(fits, 'the question can be read').toBe(true);
  await page.waitForTimeout(450); await page.locator('#restartBtn').click(); await expect(page.locator('#menu')).toBeHidden(); expect(await run(page, (k) => k.kart.state().t)).toBeLessThan(200);
  /* and the question goes away by itself, or with the menu */
  await page.locator('#menuBtn').click(); await page.locator('#restartBtn').click(); await expect(page.locator('#restartBtn')).toHaveText(/Sure\?/); await page.locator('#menuX').click(); await page.locator('#menuBtn').click(); await expect(page.locator('#restartBtn')).toHaveText(/Restart/);
});

for (const [game, go, where, start, say, names, own] of [['kart', '#kRace', '#kWhere', '#kGo', 'Pick a track', ['Bedroom Speedway', 'Bricktown Loop'], 'track'], ['smash', '#smCpu', '#smWhere', '#smGo', 'Pick a stage', ["Kinan's Bedroom", 'Brick City'], 'arena']] as [string, string, string, string, string, string[], string][]) {
  test(`page 1 of the choice says where it will be, and takes him there (${game})`, async ({ page }) => {
    await open(page); const here = () => page.locator(where);
    if (game === 'smash') {   /* the first time: the newest stage he has opened; then the one he picked last */
      await run(page, (k) => { k.smash.menu(); }); await page.locator(go).click(); await expect(here()).toHaveText('Birthday Cake Volcano'); await page.locator('.arenabtn[data-arena="0"]').evaluate((e: Any) => e.click());
    }
    for (const [width, height] of SIZES) {
      await page.setViewportSize({ width, height }); await run(page, (k, g: string) => { k[g].menu(); }, game); await page.locator(go).click(); await page.waitForTimeout(200); const at = `${game} ${width}x${height}`;
      await expect(here(), at).toHaveText(names[0]); expect((await whole(page, [where, start, '.pickbtn'])).out, at + ': the place, the button and the five on page 1').toEqual([]); const first = await title(page), pages = (await whole(page, [])).pages;
      const near = await page.evaluate(([a, b]) => { const p = document.querySelector(a)!.getBoundingClientRect(), q = document.querySelector(b)!.getBoundingClientRect(); return Math.abs((p.top + p.bottom) / 2 - (q.top + q.bottom) / 2) < 8 && q.left - p.right < 76 && q.left > p.left; }, [where, start]); expect(near, at + ': beside the big button').toBe(true);
      const pic = await here().locator('canvas').evaluate((c: Any) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, s = new Set<number>(); for (let i = 0; i < d.length; i += 28) s.add((d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | d[i + 2] >> 4); return s.size; }); expect(pic, at + ': its picture').toBeGreaterThan(6);
      await here().click(); await page.waitForTimeout(120); const on = `.arenabtn[data-${own}="0"]`; expect((await whole(page, [on])).out, at + ': the choice').toEqual([]); if (pages > 1) { expect(await title(page), at).toMatch(new RegExp(say.replace(/ /g, '\\s+'), 'i')); expect(first).not.toBe(await title(page)); }
    }
    /* another one: the button says so, and it is the first one offered next time, also after a new start of the game */
    await page.locator(`.arenabtn[data-${own}="2"]`).evaluate((e: Any) => e.click()); if (game === 'smash') await page.locator('.arenabtn[data-arena="3"]').evaluate((e: Any) => e.click());
    await expect(here()).toHaveText(names[1]); await page.locator(start).click(); await expect.poll(() => run(page, (k, a: string[]) => k[a[0]].state()?.[a[1]], [game, own])).toBe(game === 'kart' ? 2 : 3);
    await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); await run(page, (k, g: string) => { k[g].menu(); }, game); await page.locator(go).click(); await expect(here()).toHaveText(names[1]);
  });
}

test('the score card, the item\'s words and the words over his ride: inside their cards, clear of the names, and bigger on a phone held upright', async ({ page }) => {
  await page.addInitScript(() => {   /* every word that is written on the race's picture, and where (in screen pixels), and every card behind them */
    const w = window as Any, P = CanvasRenderingContext2D.prototype as Any, F = P.fillText, R = P.fillRect; w.__words = []; w.__cards = [];
    const box = (g: Any, x: number, y: number, x2: number, y2: number) => { const m = g.getTransform(), c = g.canvas, r = c.getBoundingClientRect(), kx = r.width / c.width, ky = r.height / c.height; return { l: r.left + (x * m.a + m.e) * kx, t: r.top + (y * m.d + m.f) * ky, r: r.left + (x2 * m.a + m.e) * kx, b: r.top + (y2 * m.d + m.f) * ky }; };
    P.fillText = function (t: string, x: number, y: number, ...r: Any[]) { if (w.__rec && this.canvas.isConnected) { const n = this.measureText(t).width, s = parseFloat(/([\d.]+)px/.exec(this.font)![1]), l = this.textAlign === 'center' ? x - n / 2 : this.textAlign === 'right' ? x - n : x; w.__words.push({ say: t, px: s, ...box(this, l, y - s * 0.72, l + n, y + 1) }); } return F.call(this, t, x, y, ...r); };
    P.fillRect = function (x: number, y: number, a: number, b: number) { if (w.__rec && this.canvas.isConnected) w.__cards.push({ a: this.globalAlpha, col: String(this.fillStyle), ...box(this, x, y, x + a, y + b) }); return R.call(this, x, y, a, b); };
    let real: Any = null; Object.defineProperty(window, 'KV_PAPER', { configurable: true, set: (f) => { real = f; }, get: () => real && ((T: Any, G: Any) => {
      class R2 extends T.WebGLRenderer { constructor(o: Any) { super(o); const r = (this as Any).render.bind(this); (this as Any).render = (sc: Any, cam: Any) => { r(sc, cam); if (sc.fog && w.__rec) { const v = document.querySelector('#stage canvas')!.getBoundingClientRect(), H2 = v.height / 2; w.__tags = sc.children.filter((s: Any) => s.isSprite && s.visible && s.userData.r).map((s: Any) => { const p = s.position.clone().project(cam), d = s.position.distanceTo(cam.position), h = s.scale.y / d * H2 / Math.tan(cam.fov * Math.PI / 360), a = s.scale.x / s.scale.y * h / 2, x = v.left + (p.x + 1) / 2 * v.width, y = v.top + (1 - p.y) / 2 * v.height; return { l: x - a, r: x + a, t: y - h, b: y }; }); } }; } }
      G.still = true; return real(Object.assign({}, T, { WebGLRenderer: R2 }), G); }) });
  });
  await open(page); const size: Any = {}, bad: string[] = [];
  for (const look of ['low', 'medium']) {
    if (look === 'medium') { await page.evaluate(() => { localStorage.setItem('kinan-paper-test', '1'); localStorage.setItem('kinan-fx', '{"pick":"medium"}'); }); await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); if (!(await paper(page))) break; }
    for (const [width, height] of [[844, 390], [667, 375], [390, 844]]) for (const who of ['kinan', 'shad']) {
      await page.setViewportSize({ width, height }); await run(page, (k, a: Any) => { k.kart.start({ track: 3, players: [{ who: a.who }].concat(a.all.filter((w: string) => w !== a.who).map((w: string) => ({ who: w, cpu: true }))) }); k.step(420, {}); }, { who, all: WHO }); await page.waitForTimeout(200); await hold(page);
      const at = `${look} ${width}x${height} ${who}`, S = await run(page, async (k) => {
        const w = window as Any, s = k.kart.state().len * 0.24, out: Any[] = []; k.kart.put(0, s, 12, { v: 4.4 }); [1, 2, 3, 4].forEach((i) => k.kart.put(i, s + 70 + i * 40, i % 2 ? -10 : 14, { v: 4.4 })); k.kart.tweak(0, { roulette: 1, item: null }); k.kart.frameMs(8); k.kart.tweak(0, { tow: 120 });
        for (let i = 0; i < 40; i++) { k.kart.tweak(0, { meter: 100 }); w.__words = []; w.__cards = []; w.__tags = null; w.__rec = i % 4 === 3; k.kart.frameMs(1); if (w.__rec) out.push({ words: w.__words, cards: w.__cards, tags: w.__tags }); w.__rec = false; if (i % 8 === 0) await new Promise((r) => setTimeout(r, 0)); }
        window.requestAnimationFrame = w.__raf; return out;
      });
      const q = S[1], lap = q.words.filter((z: Any) => /^LAP/.test(z.say)).pop(), sp = q.words.filter((z: Any) => /^★/.test(z.say)).pop(), note = q.words.filter((z: Any) => z.px >= 9 && /boost|slip|ahead|behind|stops|candles$/.test(z.say)).pop(); expect(lap && sp && note, at + ': all is written ' + JSON.stringify(q.words.map((z: Any) => z.say))).toBeTruthy();
      /* a card: the biggest filled box a word lies in, of those that are no bigger than a third of the picture */
      const card = (z: Any) => q.cards.filter((c: Any) => c.l <= z.l + 0.5 && c.r >= z.r - 0.5 && c.t <= z.t + 1 && c.b >= z.b - 1 && (c.r - c.l) * (c.b - c.t) < width * height * 0.15 && c.b - c.t > 8)[0];
      if (!card(lap)) bad.push(at + ': the lap has no card'); if (!card(sp)) bad.push(at + ': ' + sp.say + ' is wider than its card'); if (!card(note)) bad.push(at + ': "' + note.say + '" has nothing behind it');
      size[at] = { lap: lap.b - lap.t, note: note.b - note.t };
      let said = 0; for (const f of S) { const word = f.words.filter((z: Any) => z.say === 'SLINGSHOT!').pop(); if (!word) continue; said++; const tags = f.tags || f.words.filter((z: Any) => NAMES.includes(z.say) && z.px <= 9); for (const g of tags) if (word.l < g.r - 1 && word.r > g.l + 1 && word.t < g.b - 1 && word.b > g.t + 1) { bad.push(at + ': SLINGSHOT! lies over a name'); break; } } expect(said, at).toBeGreaterThan(5);
    }
  }
  expect([...new Set(bad)]).toEqual([]);
  for (const look of ['low', 'medium']) if (size[`${look} 390x844 kinan`]) { const u = size[`${look} 390x844 kinan`], s = size[`${look} 844x390 kinan`]; expect(u.lap, `${look}: LAP held upright against sideways`).toBeGreaterThan(s.lap * 0.85); expect(u.note).toBeGreaterThan(s.note * 0.78); }
});

test('the results show his laps and his best, New best! only when he beat it, and the track\'s card shows it; a save from before counts', async ({ page }) => {
  await open(page, '', { kartBest: { 0: { place: 2, t: 9000 }, 1: { place: 1, t: 7000 } } }); await run(page, (k) => { k.kart.menu(); }); await page.locator('#kRace').click();
  await expect(page.locator('.arenabtn[data-track="1"] .pbest')).toHaveText('1st 1:56.7'); await expect(page.locator('.arenabtn[data-track="2"] .pbest')).toHaveCount(0);
  const kt = (t: string) => { const [m, s] = t.split(':').map(Number); return m * 60 + s; }, drive = (track: Any) => run(page, async (k, a: Any) => {
    k.kart.start({ track: a.track, players: a.who.map((who: string, i: number) => ({ who, cpu: i > 0 })) }); k.kart.autopilot(true); const at: number[] = []; let lap = 1, end = 0;
    for (let i = 0; i < 30000 && k.kart.state(); i++) { k.step(1, {}); const s = k.kart.state(), me = s && s.karts[0]; if (!me) break; if (!me.done && me.lap > lap) { lap = me.lap; at.push(s.raceT); } if (me.done && !end) { end = me.finishT; at.push(end); } if (i % 400 === 0) await new Promise((r) => setTimeout(r, 0)); } return at;
  }, { track, who: WHO });
  const at = await drive(0); await expect(page.locator('#kLaps span')).toHaveCount(3); const laps = at.map((t, i) => (t - (at[i - 1] || 0)) / 60), shown = await page.locator('#kLaps span b').allInnerTexts(), fast = laps.indexOf(Math.min(...laps));
  shown.forEach((s, i) => expect(kt(s), `lap ${i + 1}`).toBeCloseTo(laps[i], 0)); await expect(page.locator('#kLaps span').nth(fast)).toHaveClass('fast'); await expect(page.locator('#kLaps .fast')).toHaveCount(1);
  await expect(page.locator('#kBestSay')).toHaveText(/New best! .* It was 2:30\.0/); for (const [width, height] of SIZES) { await page.setViewportSize({ width, height }); await expect.poll(() => whole(page, ['#kLaps', '#kEarned', '.credits li', '#kAgain', '#kLeave']), { message: `${width}x${height}` }).toEqual({ pages: 1, out: [] }); }
  let s = await saved(page); expect(s.kartTime[0].t).toBe(at[2]); expect(s.kartBest[1]).toEqual({ place: 1, t: 7000 }); const best = at[2];
  await page.locator('#kPick').click(); expect(kt((await page.locator('.arenabtn[data-track="0"] .pbest').innerText()).replace(/^\S+ (?=\d)/, ''))).toBeCloseTo(best / 60, 0);
  /* slower than his best: no star, and the best one stays */
  await page.evaluate(([k]) => { const q = JSON.parse(localStorage.getItem(k)!); q.kartTime[0] = { t: 600, lap: 100 }; for (const n of [k, k + '-backup']) localStorage.setItem(n, JSON.stringify(q)); }, [KEY]); await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
  await drive(0); await expect(page.locator('#kBestSay')).toHaveText(/Your best here is 0:10\.0/); s = await saved(page); expect(s.kartTime[0]).toEqual({ t: 600, lap: 100 });
  /* his own track: kept for the shape it has now */
  await drive('tmine'); await expect(page.locator('#kBestSay')).toHaveText(/Your time to beat here/); s = await saved(page); expect(s.kartTime.tmine.len).toBeGreaterThan(1000);
});

/* the points as a person would count them */
const PTS = [10, 7, 5, 3, 1];
test('the Family Cup: four races with points, the standing between them, the podium, a cup and candles', async ({ page }) => {
  await open(page, '', { wallet: 0 }); await run(page, (k) => { k.kart.menu(); }); await page.locator('#kRace').click();
  await expect(page.locator('[data-kmode="one"]')).toHaveClass(/on/); await page.locator('[data-kmode="cup"]').click(); await expect(page.locator('#kWhere')).toHaveText(/Family Cup.*4 races/); await expect(page.locator('.arenabtn.incup')).toHaveCount(4); await expect(page.locator('.arenabtn[data-track="tmine"]')).not.toHaveClass(/incup/);
  for (const [width, height] of SIZES) { await page.setViewportSize({ width, height }); for (const [tab, q] of [['Ride', '.pickbtn'], ['Rules', '[data-kmode]']]) { const b = page.locator('.ptab', { hasText: tab }); await page.waitForTimeout(250); if (await b.count()) await b.click(); await expect.poll(async () => (await whole(page, ['#kWhere', '#kGo', q])).out, { message: `${width}x${height} ${tab}` }).toEqual([]); } }   /* (2026-12-28: on a phone the rules have a tab of their own) */
  await page.locator('.pickbtn[data-who="chenoa"]').click(); await page.locator('#kGo').click(); await page.setViewportSize({ width: 844, height: 390 });
  const orders = [['dad', 'chenoa', 'kinan', 'mom', 'shad'], ['chenoa', 'kinan', 'dad', 'shad', 'mom'], ['kinan', 'dad', 'chenoa', 'mom', 'shad'], ['chenoa', 'dad', 'shad', 'kinan', 'mom']], pts: Record<string, number> = {}, tracks: number[] = [], skills = new Set<string>(); let was: string[] = [];
  for (const [r, order] of orders.entries()) {
    await expect.poll(() => run(page, (k) => k.kart.state()?.state)).toBe('countdown'); const st = await run(page, (k) => { const s = k.kart.state(); return { track: s.track, who: s.karts.map((q: Any) => q.who + (q.cpu ? ' cpu' : '')), players: JSON.stringify(s.cup.players) }; });
    tracks.push(st.track); skills.add(st.players); expect(st.who[0]).toBe('chenoa'); expect(st.who.filter((q: string) => / cpu/.test(q)).length).toBe(4);
    if (r === 1) { await page.locator('#menuBtn').click(); await expect(page.locator('#mapBtnP')).toHaveText(/Leave the cup/); await page.locator('#mapBtnP').click(); await expect(page.locator('#mapBtnP')).toHaveText(/Sure\?/); await page.locator('#menuX').click(); expect(await run(page, (k) => !!k.kart.state()), 'one tap does not leave it').toBe(true); }
    await home(page, order); await expect(page.locator('#cupNext')).toBeVisible(); order.forEach((w, i) => { pts[w] = (pts[w] || 0) + PTS[i]; });
    const now = order.slice().sort((a, b) => pts[b] - pts[a] || order.indexOf(a) - order.indexOf(b)), rows = await page.locator('.credits li:not(.lhead)').evaluateAll((L) => L.map((e) => ({ name: e.querySelector('b')!.textContent!, pts: parseInt(e.querySelector('em')!.textContent!, 10), words: e.querySelector('span')!.textContent!, me: e.classList.contains('me') })));
    expect(rows.map((q) => q.name.toLowerCase()), `race ${r + 1}: the standing`).toEqual(now); expect(rows.map((q) => q.pts)).toEqual(now.map((w) => pts[w])); expect(rows.filter((q) => q.me).map((q) => q.name)).toEqual(['Chenoa']);
    if (was.length) now.forEach((w, i) => { const d = was.indexOf(w) - i; expect(rows[i].words, `race ${r + 1}: ${w} moved ${d}`).toMatch(d > 0 ? new RegExp('up ' + d) : d < 0 ? new RegExp('down ' + -d) : /for \d..( better in the last race)?$/); }); was = now;
    now.forEach((w, i) => expect(/better in the last race/.test(rows[i].words), `race ${r + 1}: ${w} and the next one, why who is first`).toBe(i < 4 && pts[w] === pts[now[i + 1]]));
    if (r === 0) {
      for (const [width, height] of SIZES) { await page.setViewportSize({ width, height }); await expect.poll(() => whole(page, ['.credits li', '#kLaps', '#kEarned', '#cupNext', '#cupLeave']), { message: `standing ${width}x${height}` }).toEqual({ pages: 1, out: [] }); } await page.setViewportSize({ width: 844, height: 390 });
      /* the menu, its help and back: the standing is still there; leaving asks once */
      await page.locator('#menuBtn').click(); await page.locator('#howBtn').click(); await page.locator('.scrhead .mback').click(); await expect(page.locator('#cupNext')).toBeVisible(); await page.locator('#menuBtn').click(); await page.locator('#titleBtnP').click(); await expect(page.locator('#titleBtnP')).toHaveText(/Sure\?/); await page.locator('#menuX').click(); await expect(page.locator('#cupNext')).toBeVisible();
      await page.locator('#cupLeave').click(); await expect(page.locator('#cupLeave')).toHaveText(/Sure\?/); await expect(page.locator('#cupLeave')).toHaveText('Leave the cup', { timeout: 6000 }); expect((await saved(page)).kartCups).toBeUndefined();
    }
    await page.locator('#cupNext').click();
  }
  expect(new Set(tracks).size).toBe(4); expect(tracks.every((t) => typeof t === 'number')).toBe(true); expect(skills.size, 'the same drivers, as quick as before').toBe(1);
  await expect(page.locator('.podium li')).toHaveCount(5); expect(await page.locator('.podium .p1 b').innerText()).toMatch(/Chenoa/i); await expect(page.locator('h1.title')).toHaveText('You won the cup!'); for (const [width, height] of SIZES) { await page.setViewportSize({ width, height }); await expect.poll(() => whole(page, ['.podium li', '.overpic img', '#cupEarned', '#cupAgain', '#kPick', '#kLeave']), { message: `podium ${width}x${height}` }).toEqual({ pages: 1, out: [] }); }
  const s = await saved(page); expect(s.kartCups).toEqual({ n: 1, gold: 1 }); expect(s.wallet).toBeGreaterThanOrEqual(60 + 10 + 15 + 6 + 15); await page.locator('#kLeave').click(); await expect(page.locator('.cups')).toHaveText('1');
  /* the next cup has other tracks */
  await page.locator('#kRace').click(); if (!(await page.locator('.arenabtn.incup').count())) await page.locator('[data-kmode="cup"]').click(); const next = await page.locator('.arenabtn.incup').evaluateAll((L) => L.map((e) => Number((e as HTMLElement).dataset.track))); expect(next.length).toBe(4); expect(next).not.toEqual(tracks);
  /* a tap on a track is one race there again */
  await page.locator('.arenabtn[data-track="tmine"]').evaluate((e: Any) => e.click()); await expect(page.locator('#kWhere')).toHaveText('My track'); await expect(page.locator('[data-kmode="one"]')).toHaveClass(/on/);
});
test('a new player: three tracks and the cup are open, coming home on a track opens the next one; leaving the cup for good asks once and is over', async ({ page }) => {
  await open(page, '', { unlocked: 1, beaten: [], mine: undefined }); await run(page, (k) => { k.kart.menu(); }); await page.locator('#kRace').click(); await expect(page.locator('#kWhere')).toHaveText('Bedroom Speedway');
  const shut = () => run(page, (k) => k.kart.tracks().map((t: Any) => t.unlocked)); expect(await shut()).toEqual([true, true, true, false, false, false]);
  await run(page, (k) => { k.kart.cpuRace('kinan', 2); }); await home(page, ['kinan', 'shad', 'mom', 'dad', 'chenoa']); await expect(page.locator('#toast')).toHaveText(/New track!/); await expect(page.locator('#kNext')).toContainText(await run(page, (k) => k.kart.tracks()[3].name)); expect(await shut()).toEqual([true, true, true, true, false, false]);
  await page.locator('#kNext').click(); await expect.poll(() => run(page, (k) => k.kart.state()?.track)).toBe(3); await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); expect(await shut(), 'after a reload').toEqual([true, true, true, true, false, false]);
  await page.evaluate(([k]) => { const q = JSON.parse(localStorage.getItem(k)!); delete q.kartTime; delete q.kartBest; delete q.kartLast; for (const n of [k, k + '-backup']) localStorage.setItem(n, JSON.stringify(q)); }, [KEY]); await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
  await run(page, (k) => { k.kart.menu(); }); await page.locator('#kRace').click(); await page.locator('[data-kmode="cup"]').click(); await expect(page.locator('#kWhere')).toHaveText(/3 races/); await page.locator('#kGo').click(); await expect.poll(() => run(page, (k) => k.kart.state()?.cup?.tracks)).toEqual([0, 1, 2]);
  await home(page, ['kinan', 'shad', 'mom', 'dad', 'chenoa']); await page.locator('#cupLeave').click(); await page.waitForTimeout(450); await page.locator('#cupLeave').click(); await expect(page.locator('#kRace')).toBeVisible();
  /* it is really over: the menu does not ask any more, and a single race is a single race */
  await race(page); expect(await run(page, (k) => k.kart.state().cup)).toBeNull(); await run(page, (k) => { k.step(400, {}); }); await page.locator('#menuBtn').click(); await expect(page.locator('#mapBtnP')).toHaveText('Leave'); await page.locator('#mapBtnP').click(); await expect(page.locator('#mapBtnP')).toHaveText(/Sure\?/); await page.waitForTimeout(450); await page.locator('#mapBtnP').click(); await expect(page.locator('#kGo')).toBeVisible(); expect((await saved(page)).kartCups).toBeUndefined();
});
test('Best time: alone on the track without gift boxes, against his own best; it gives no place and no medal', async ({ page }) => {
  await open(page, '', { kartTime: { 0: { t: 20000, lap: 6000 } } }); await run(page, (k) => { k.kart.menu(); }); await page.locator('#kRace').click(); await page.locator('[data-kmode="alone"]').click(); await expect(page.locator('#kWhere')).toHaveText('Bedroom Speedway'); await page.locator('#kGo').click();
  await expect.poll(() => run(page, (k) => { const s = k.kart.state(); return s && [s.alone, s.karts.length, s.boxes, s.track]; })).toEqual([true, 1, 0, 0]);
  /* Restart keeps it what it is */
  await page.locator('#menuBtn').click(); await page.locator('#restartBtn').click(); await page.waitForTimeout(450); await page.locator('#restartBtn').click(); expect(await run(page, (k) => k.kart.state().karts.length)).toBe(1);
  await home(page, ['kinan']); await expect(page.locator('h1.title')).toHaveText('New best!'); await expect(page.locator('#kBestSay')).toHaveText(/New best! .* It was 5:33\.3/); const s = await saved(page); expect(s.kartTime[0].t).toBeLessThan(20000); expect(s.kartBest?.[0]).toBeUndefined();
  await page.locator('#kAgain').click(); await expect.poll(() => run(page, (k) => k.kart.state()?.alone)).toBe(true); await page.locator('#menuBtn').click(); await page.locator('#mapBtnP').click(); await expect(page.locator('#mapBtnP')).toHaveText(/Sure\?/); await page.waitForTimeout(450); await page.locator('#mapBtnP').click(); await expect(page.locator('#kGo')).toBeVisible();   /* (it asks from the countdown on) */
});
test('in an online room the host gets to every track and every stage: the pages come to an end and the heading is there', async ({ page }) => {
  await page.route((u) => u.hostname !== '127.0.0.1', () => { /* no answer: it stays at "Connecting" */ }); await open(page);
  for (const [game, online, make, card] of [['kart', '#kOnline', '#kMake', 'track'], ['smash', '#smOnline', '#smMake', 'arena']]) for (const [width, height] of [[844, 390], [740, 360], [390, 844]]) {
    const at = `${game} ${width}x${height}`; await page.setViewportSize({ width, height }); await run(page, (k, g: Any) => { k[g].menu(); }, game); await page.locator('#homeMore').click(); await page.locator(online).click(); await page.locator(make).click(); await expect(page.locator('#lobbyList')).toBeVisible(); await page.waitForTimeout(250);
    const tabs = page.locator('[data-ptab]'); expect(await tabs.allInnerTexts(), at).toEqual(game === 'kart' ? ['Room', 'Ride', 'Track'] : ['Room', 'Fighter', 'Rules', 'Stage']); await tabs.last().click(); await page.waitForTimeout(120);
    const next = page.locator('[data-pg="1"]'); for (let i = 0; i < 9 && await next.isVisible() && await next.isEnabled(); i++) { await next.click(); await page.waitForTimeout(120); }
    await expect(page.locator(`.pgnew [data-${card}], .pgnew #partyShut`).last(), `${at}: the last card`).toBeInViewport({ ratio: 0.98 }); await expect(page.locator('.scrhead h1.title .t2'), `${at}: its name`).toHaveText(game === 'kart' ? 'Pick a track' : 'Pick a stage');
  }
});
test('a save from before loads as it was: nothing new is written into it until he plays', async ({ page }) => {
  await open(page, '', { kartBest: { 0: { place: 1, t: 5000 } }, wallet: 7 }); await run(page, (k) => { k.kart.menu(); }); await page.locator('#kRace').click(); const s = await saved(page); for (const k of ['kartTime', 'kartCups', 'kartLast', 'smashLast']) expect(s[k], k).toBeUndefined(); expect(s.kartBest).toEqual({ 0: { place: 1, t: 5000 } }); expect(s.wallet).toBe(7);
});

test('the start tells a new driver what to hold; the menu closes with 3, 2, 1; the candles at the top count at once; Auto GAS drives', async ({ page }) => {
  await open(page, '', { unlocked: 1, beaten: [], wallet: 12, kartGas: false }); const st = () => run(page, (k) => k.kart.state());
  await page.evaluate(() => { (window as Any).__kartGas = false; }); await run(page, (k) => { k.freeze(false); k.kart.cpuRace('kinan', 0); k.step(120, {}); }); expect(await run(page, (k) => k.kart.goSay())).toMatch(/^Hold (GAS|↑)/); await expect(page.locator('#pad .gasb')).toHaveClass(/goon/);
  await run(page, (k) => { k.step(260, {}); }); expect((await st()).state).toBe('race'); expect(await run(page, (k) => k.kart.goSay()), 'he still stands there').toMatch(/^Hold/);
  await page.evaluate(() => { (window as Any).__kartGas = true; }); await run(page, (k) => { k.step(60, {}); }); expect(await run(page, (k) => k.kart.goSay())).toBe(''); await expect(page.locator('#pad .gasb')).not.toHaveClass(/goon/);
  /* back from the menu */
  await page.locator('#menuBtn').click(); await page.locator('#resumeBtn').click(); const a = await st(); await run(page, (k) => { k.step(20, {}); }); expect((await st()).raceT, 'it waits').toBe(a.raceT); await run(page, (k) => { k.step(140, {}); }); expect((await st()).raceT).toBeGreaterThan(a.raceT);
  await home(page, ['kinan', 'shad', 'mom', 'dad', 'chenoa']); const s = await saved(page); expect(s.wallet).toBeGreaterThan(12); await expect(page.locator('#cnt')).toHaveText(String(s.wallet));
  /* the GAS by itself */
  await page.locator('#kPick').click(); await expect(page.locator('#kGas')).toContainText('OFF'); await page.locator('#kGas').click(); await expect(page.locator('#kGas')).toContainText('ON'); expect((await saved(page)).kartGas).toBe(true);
  await page.evaluate(() => { (window as Any).__kartGas = false; }); await page.locator('#kGo').click(); await expect.poll(() => run(page, (k) => k.kart.state()?.state)).toBe('countdown'); await run(page, (k) => { k.step(330, {}); }); expect((await st()).karts[0].prog).toBeGreaterThan(60); expect(await run(page, (k) => k.kart.goSay())).toBe('');
});

test('Mirror: a switch among the choices, remembered; the little maps turn round, the race is mirrored and says so; the cup has none', async ({ page }) => {
  await open(page);
  await run(page, (k) => { k.kart.menu(); }); await page.locator('#kRace').click();
  const b = page.locator('[data-mirror]'); await expect(b).toHaveCount(1); await expect(b).toHaveText(/Mirror OFF/);
  await b.click(); await expect(b).toHaveText(/Mirror ON/); await expect(page.locator('.pgnew.kmirrored')).toHaveCount(1);
  await page.locator('#kGo').click(); await expect(page.locator('#stage')).toBeVisible(); await expect(page.locator('#stageLbl')).toHaveText(/MIRROR/);
  await run(page, (k) => { k.kart.menu(); }); await page.locator('#kRace').click(); await expect(b).toHaveText(/Mirror ON/);
  await page.locator('[data-kmode="cup"]').click(); await expect(b).toHaveCount(0);
  await page.locator('[data-kmode="one"]').click(); await b.click(); await expect(b).toHaveText(/Mirror OFF/);
});

test('a new player starts on Easy and stays there; last twice in a row on Normal or Hard brings a button to easier drivers, which starts the race again', async ({ page }) => {
  await open(page); const level = () => run(page, (k) => { k.kart.menu(); (document.querySelector('#kRace') as HTMLElement).click(); return (document.querySelector('.kartlvl.on') as HTMLElement).dataset.lvl; });
  const LAST = ['shad', 'chenoa', 'mom', 'dad', 'kinan'], FIRST = [...LAST].reverse(), end = async (order: string[], o: Any = {}) => { await race(page, o); await home(page, order); }, ask = page.locator('#kSofter');
  expect(await level(), 'nobody has raced yet').toBe('easy');
  await end(LAST); await expect(ask, 'Easy has nothing easier').toHaveCount(0); expect((await saved(page)).kartLevel, 'the second race is as easy as the first').toBe('easy'); expect(await level()).toBe('easy');
  await page.locator('.kartlvl[data-lvl="hard"]').click();
  await end(LAST); await expect(ask, 'once can happen').toHaveCount(0); await end(FIRST); await end(LAST); await expect(ask, 'not in a row').toHaveCount(0);
  await end(LAST); await expect(ask).toHaveText('Try Normal?');
  for (const [width, height] of SIZES) { await page.setViewportSize({ width, height }); await page.waitForTimeout(250); expect((await whole(page, ['#kSofter', '#kAgain', '#kLeave', '#kPick', '.overlist li'])).out, `${width}x${height}`).toEqual([]); }
  await ask.click(); expect((await saved(page)).kartLevel).toBe('normal'); expect(await run(page, (k) => { const s = k.kart.state(); return [s.track, s.karts.length, s.state]; }), 'the same race again').toEqual([0, 5, 'countdown']);
  await home(page, LAST); await expect(ask, 'he begins to count again').toHaveCount(0); await end(LAST); await expect(ask).toHaveText('Try Easy?'); await ask.click(); expect((await saved(page)).kartLevel).toBe('easy');
});

test('who has raced before keeps his level: Normal when he never chose, his own choice when he did', async ({ page }) => {
  await open(page, '', { kartBest: { 0: { place: 3, t: 5000 } } }); const level = () => run(page, (k) => { k.kart.menu(); (document.querySelector('#kRace') as HTMLElement).click(); return (document.querySelector('.kartlvl.on') as HTMLElement).dataset.lvl; });
  expect(await level()).toBe('normal'); await run(page, () => { const s = JSON.parse(localStorage.getItem('kinan-remaster-v1')!); s.kartBest = {}; s.kartLevel = 'hard'; localStorage.setItem('kinan-remaster-v1', JSON.stringify(s)); }); await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
  expect(await level(), 'he chose before he ever came home').toBe('hard');
});

test('the cup with two on the same points: the podium says who was better in the last race, on one page', async ({ page }) => {
  await open(page); await run(page, (k) => { k.kart.menu(); }); await page.locator('#kRace').click(); await page.locator('[data-kmode="cup"]').click(); await page.locator('.pickbtn[data-who="kinan"]').click(); await page.locator('#kGo').click();
  const A = ['shad', 'kinan', 'mom', 'chenoa', 'dad'], B = ['kinan', 'shad', 'mom', 'chenoa', 'dad']; for (const order of [A, B, A, B]) { await expect.poll(() => run(page, (k) => k.kart.state()?.state)).toBe('countdown'); await home(page, order); await page.locator('#cupNext').click(); }
  await expect(page.locator('#cupTie')).toHaveText('The same points: Kinan was better in the last race than Shad.'); expect(await page.locator('.podium .p1 b').innerText()).toMatch(/Kinan/i);
  for (const [width, height] of SIZES) { await page.setViewportSize({ width, height }); await expect.poll(() => whole(page, ['.podium li', '#cupEarned', '#cupTie', '#cupAgain', '#kPick', '#kLeave']), { message: `podium ${width}x${height}` }).toEqual({ pages: 1, out: [] }); }
});

test('in both looks: names never lie on each other, the words over the rides stand clear of them (in the paper look on labels), and a shot that chases you shows at the lower edge', async ({ page }) => {
  await page.addInitScript(() => { const w = window as Any, P = CanvasRenderingContext2D.prototype as Any, F = P.fillText; w.__ink = {}; P.fillText = function (t: string, ...r: Any[]) { if (this.canvas.isConnected) w.__ink[t] = String(this.fillStyle); return F.call(this, t, ...r); };   /* and the labels of the 3D picture alone, drawn by the real thing (the hills are put in by the graphics card: a place worked out from the scene is wrong on a slope) */
    let real: Any = null, last: Any = null, rt: Any; Object.defineProperty(window, 'KV_PAPER', { configurable: true, set: (f) => { real = f; }, get: () => real && ((T: Any, G: Any) => {
      class R2 extends T.WebGLRenderer { constructor(o: Any) { super(o); const r = (this as Any).render.bind(this); (this as Any).render = (sc: Any, cam: Any) => { if (sc.fog) last = [sc, cam, this, r, T]; r(sc, cam); }; } }
      G.still = true; return real(Object.assign({}, T, { WebGLRenderer: R2 }), G); }) });
    w.__labels = (V: number[], boxes: number[][]) => {   /* how much of each box is label, and how much label lies outside all of them */
      const [sc, cam, R, r, T] = last, z = R.getDrawingBufferSize(new T.Vector2()), bg = sc.background, col = new T.Color(), was: Any[] = []; if (!rt || rt.width !== z.x || rt.height !== z.y) rt = new T.WebGLRenderTarget(z.x, z.y); const buf = new Uint8Array(z.x * z.y * 4);
      sc.children.forEach((o: Any) => { if (o.visible && !(o.isSprite && o.userData.r)) { was.push(o); o.visible = false; } }); R.getClearColor(col); const al = R.getClearAlpha(); sc.background = null; R.setClearColor(0, 0); R.shadowMap.autoUpdate = false; R.setRenderTarget(rt); R.clear(); r(sc, cam); R.readRenderTargetPixels(rt, 0, 0, z.x, z.y, buf);
      R.setRenderTarget(null); R.setClearColor(col, al); R.shadowMap.autoUpdate = true; sc.background = bg; was.forEach((o) => { o.visible = true; });
      const px = boxes.map((b) => [Math.max(0, b[0] / V[0] * z.x), Math.max(0, b[1] / V[1] * z.y), Math.min(z.x, b[2] / V[0] * z.x), Math.min(z.y, b[3] / V[1] * z.y)]), n = px.map(() => 0); let all = 0, out = 0;
      for (let y = 0; y < z.y; y++) for (let x = 0; x < z.x; x++) if (buf[((z.y - 1 - y) * z.x + x) * 4 + 3] > 120) { all++; const i = px.findIndex((b) => x >= b[0] - 2 && x <= b[2] + 2 && y >= b[1] - 2 && y <= b[3] + 2); if (i < 0) out++; else n[i]++; }
      return { full: px.map((b, i) => Math.round(n[i] / Math.max(1, (b[2] - b[0]) * (b[3] - b[1])) * 100)), out: all ? Math.round(out / all * 100) : 0 };
    };
  });
  await open(page); const ALLWHO = (who: string) => [{ who }].concat(WHO.filter((w) => w !== who).map((w) => ({ who: w, cpu: true })) as Any[]);
  for (const look of ['low', 'medium']) {
    if (look === 'medium') { await page.evaluate(() => { localStorage.setItem('kinan-paper-test', '1'); localStorage.setItem('kinan-fx', '{"pick":"medium"}'); }); await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); if (!(await paper(page))) break; }
    for (const [width, height] of [[844, 390], [390, 844]]) {
      await page.setViewportSize({ width, height }); await run(page, (k, who: Any) => { k.kart.start({ track: 4, players: who }); k.step(300, {}); }, ALLWHO('mom')); await page.waitForTimeout(200); await hold(page); const at = `${look} ${width}x${height}`;
      const r = await run(page, async (k) => {
        const K = k.kart, out: Any = { two: [], word: [], names: 0, words: 0, off: [], full: [], shot: {} }, over = (a: Any, b: Any) => a[0] < b[2] - 1 && a[2] > b[0] + 1 && a[1] < b[3] - 1 && a[3] > b[1] + 1, len = K.state().len;
        /* the steepest way up and down, and a bend: a whole crowd in front of him */
        let up = 300, dn = 300; for (let s = 300; s < len - 500; s += 20) { if (K.hill(s).up > K.hill(up).up) up = s; if (K.hill(s).up < K.hill(dn).up) dn = s; }
        for (const s of [up - 150, dn - 120, len * 0.24]) { K.put(0, s, 5, { v: 3 }); [[70, 12], [95, -6], [150, -24], [170, 8]].forEach((q, i) => K.put(i + 1, s + q[0], q[1], { v: 3 })); K.meter(0, 100);
          for (let f = 0; f < 34; f++) { if (f === 4) { K.tweak(0, { tow: 120 }); K.spin(1); } if (f === 8) for (const t of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(t, { code: 'KeyC', key: 'c', bubbles: true })); K.frameMs(1); const T = K.tags(), Q = K.words().map((q: Any) => q.slice(2)); out.names += T.length; out.words += Q.length;
            T.forEach((a: Any, i: number) => T.slice(i + 1).forEach((b: Any) => { if (over(a, b)) out.two.push([s, f]); })); Q.forEach((a: Any) => T.forEach((b: Any) => { if (over(a, b)) out.word.push([s, f]); }));
            if (K.paper() && f > 8 && f % 6 === 0 && T.length) { const q = (window as Any).__labels(K.view(), T); out.full.push(...q.full); out.off.push(q.out); }
            if (f % 8 === 0) await new Promise((q) => setTimeout(q, 0)); } }
        out.ink = (window as Any).__ink['LAUNDRY LOB!'];
        /* what is after him, and what is not */
        for (const [item, i, name] of [['popper', 1, 'after me'], ['balloon', 1, 'flies straight on'], ['popper', 4, 'after somebody else']] as Any[]) { K.start({ track: 0, players: ['mom', 'kinan', 'shad', 'chenoa', 'dad'].map((who, n) => ({ who, cpu: n > 0 })) }); k.step(260, {}); const S = [1500, 1290, 2600, 1100, 1040]; if (i === 4) S[3] = 1200; S.forEach((s, n) => K.put(n, s, n * 8 - 16, { v: 3, prog: s, lap: 1 })); K.frameMs(1); K.tweak(i, { item, roulette: 0, itemT: 301, spinT: 0 }); let seen = 0; for (let f = 0; f < 26; f++) { K.frameMs(1); if (K.near().some((q: Any) => ['popper', 'laundry', 'plate', 'balloon'].includes(q[0]))) seen++; } out.shot[name] = seen; }
        window.requestAnimationFrame = (window as Any).__raf; return out;
      });
      expect(r.names, at).toBeGreaterThan(60); expect(r.words, at).toBeGreaterThan(20); expect(r.two.slice(0, 5), at + ': two names on each other').toEqual([]); expect(r.word.slice(0, 5), at + ': a word on a name').toEqual([]);
      expect(r.ink, at).toBe(look === 'low' ? '#f39ac0' : '#2b1a24'); if (look === 'medium') { const say = `${at}: label in each box ${r.full}, label outside ${r.off} (%)`; expect(r.full.length, say).toBeGreaterThan(8); expect(Math.min(...r.full), say).toBeGreaterThan(50); expect(Math.max(...r.off), say).toBeLessThan(10); }
      expect(r.shot['after me'], at).toBeGreaterThan(12); expect(r.shot, at).toMatchObject({ 'flies straight on': 0, 'after somebody else': 0 });
    }
  }
});

test('the drift is taught while he drives: at a big bend, with this device\'s own button, "Let go!" at the sparks, three times at most and then never again', async ({ page }) => {
  await open(page, '', { kartLevel: 'easy' });
  const r = await run(page, async (k) => {
    const K = k.kart, w = window as Any, hop = document.querySelector('#pad [data-k="jump"]')!, out: Any = { said: [], pulse: 0, race2: 0 }; let was = '';
    const drive = (t: number, n: number, each: (say: string) => void) => { K.cpuRace('kinan', t, false); K.autopilot(true); for (let i = 0; i < n && !K.state().karts[0].done; i++) { k.step(1, {}); each(K.lesson()); } };
    drive(1, 9000, (say) => { if (say && say !== was) out.said.push(say); if (/^Hold/.test(say) && hop.classList.contains('goon')) out.pulse++; if (!say && hop.classList.contains('goon')) out.pulse = -1e9; was = say; }); out.kept = K.taught(); drive(1, 4000, (say) => { if (say) out.race2++; });
    /* he does what it says */
    K.taught(0); K.autopilot(false); K.start({ track: 1, players: [{ who: 'kinan' }], mirror: false }); w.__kartGas = true; k.step(420, {}); K.put(0, 640, 0, { v: 3, prog: 640, lap: 1 }); let n = 0; while (!K.lesson() && n++ < 200) k.step(1, {}); out.first = K.lesson(); K.tweak(0, { drift: 1, driftT: 60, v: 3 }); k.step(1, { jump: true, right: true }); out.sparks = K.lesson(); k.step(8, { jump: false, right: false }); out.after = K.lesson(); out.boost = K.state().karts[0].boost;
    /* and one who knows it hears nothing */
    K.taught(0); K.start({ track: 1, players: [{ who: 'kinan' }], mirror: false }); k.step(420, {}); K.put(0, 200, 0, { v: 3, prog: 200, lap: 1, drift: 1, driftT: 60 }); k.step(2, { jump: true, right: true }); out.knows = [K.taught(), K.lesson()]; w.__kartGas = false; return out; });
  expect(r.said).toEqual(['Hold HOP and turn!', 'Hold HOP and turn!', 'Hold HOP and turn!']); expect(r.pulse, 'the button pulses with it and stops').toBeGreaterThan(60); expect(r).toMatchObject({ kept: 3, race2: 0, first: 'Hold HOP and turn!', sparks: 'Let go!', after: '', knows: [3, ''] }); expect(r.boost).toBeGreaterThan(10);
  expect((await saved(page)).kartDrift).toBe(3);
});
