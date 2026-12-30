import { expect, test, type Page } from '@playwright/test';

/* Family Kart as a boy sees it on a phone held sideways (2026-12-25, a reviewer with a phone): strings of flags lay over his own ride, the results showed two
   of the five, "SLINGSHOT!" slid under the buttons, the little map had nothing behind it, and choosing was a page of names. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const WHO = ['kinan', 'shad', 'chenoa', 'mom', 'dad'];
/* a track of his own with everything that can get in the way: ramps and hills where the flags hang, and his things close beside the road on both sides */
const MINE = (() => {
  const pts = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.2832, k = 1 + 0.16 * Math.sin(a * 3); return [Math.round(768 + Math.cos(a) * 540 * k), Math.round(768 + Math.sin(a) * 520 * k)]; }), d: number[][] = [];
  const near = (x: number, y: number) => { let m = 1e9; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; for (let k = 0; k <= 20; k++) m = Math.min(m, Math.hypot(a[0] + (b[0] - a[0]) * k / 20 - x, a[1] + (b[1] - a[1]) * k / 20 - y)); }); return m; };
  for (let k = 0; k < 38; k++) { const a = k / 38 * 6.2832; for (let r = 700; r > 150; r -= 6) { const x = 768 + Math.cos(a) * r, y = 768 + Math.sin(a) * r, q = near(x, y); if (q > 84 && q < 92 && (k % 2 ? r < 520 : r > 560)) { d.push([[8, 11, 16, 14, 6, 15, 18][k % 7], Math.round(x / 8), Math.round(y / 8), 1 + d.length % 2]); break; } } }
  return { id: 'tmine', name: 'My track', theme: 'lego', w: 1, size: 1536, pts, ramp: [0.13, 0.28, 0.59, 0.89], boost: [0.5, 0.12], ice: [], mov: null, up: [[0.14, 2], [0.29, 3], [0.46, 3], [0.6, 2], [0.73, 3]], d };
})();
const STAGE = { id: 'amine', name: 'Sock Arena', theme: 2, f: [4, 22], t: [[8, 3, 7], [9, 3, 7], [10, 3, 7]] };
const PHONES = [[844, 390], [740, 360]];

test.use({ hasTouch: true, isMobile: true, deviceScaleFactor: 1, viewport: { width: 844, height: 390 } });
test.setTimeout(300_000);
let errors: string[] = [];
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

const run = <R, A>(page: Page, f: (k: Any, a: A) => R | Promise<R>, a?: A): Promise<R> => page.evaluate(([src, arg]) => new Function('k', 'a', `return (${src})(k, a)`)((window as Any).__k11, arg), [f.toString(), a] as [string, A]) as Promise<R>;
/* look: '' = the look of Low (a test browser's own), 'medium' = the paper world */
async function open(page: Page, look = '', more: Any = {}) {
  page.on('pageerror', (e) => { /* (a notice, not a fault: a size changed while sizes were being told, and it is told in the next picture) */ if (e.message !== 'ResizeObserver loop completed with undelivered notifications.') errors.push(e.message); });
  await page.addInitScript(([save, fx]) => {
    if (localStorage.getItem('seeded')) return; localStorage.setItem('seeded', '1'); localStorage.setItem('kinan-remaster-v1', save); localStorage.setItem('kinan-fx', JSON.stringify({ pick: fx || 'low' })); if (fx) localStorage.setItem('kinan-paper-test', '1');
  }, [JSON.stringify({ unlocked: 30, beaten: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, bTour: 1, myTracks: [MINE], myArenas: [STAGE], ...more }), look]);
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
}
async function paper(page: Page) {
  await run(page, (k) => { k.kart.menu(); }); if (!(await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2')))) return false;
  await page.waitForFunction(() => !!(window as Any).__k11.kart.paper(), undefined, { timeout: 60_000 }); return true;
}
/* the picture stands still between two looks at it: the test drives the game itself */
const hold = (page: Page) => page.evaluate(() => { const w = window as Any; w.__raf = w.__raf || window.requestAnimationFrame; window.requestAnimationFrame = () => 0; return new Promise((r) => setTimeout(r, 60)); });

test('nothing between the camera and your own ride hides it: flags, ramps, hills and his own things', async ({ page }) => {
  await page.setViewportSize({ width: 422, height: 195 });   /* (a phone's shape at half its size: it is about shares of the picture) */
  await page.addInitScript(() => {   /* get at the 3D picture just before it is drawn */
    let real: Any = null; const w = window as Any; w.__look = null;
    Object.defineProperty(window, 'KV_PAPER', { configurable: true, set: (f) => { real = f; }, get: () => real && ((T: Any, G: Any) => {
      class R2 extends T.WebGLRenderer { constructor(o: Any) { super(o); const r = (this as Any).render.bind(this); (this as Any).render = (sc: Any, cam: Any) => { if (sc.fog && w.__look) w.__look(sc, cam, this, r, T); r(sc, cam); }; } }
      G.still = true; return real(Object.assign({}, T, { WebGLRenderer: R2 }), G); }) });
  });
  await open(page, 'medium'); test.skip(!(await paper(page)), 'no 3D in this browser'); await hold(page);
  /* alone (then only things of the track can be in the way: 15 % is a wheel's worth; the mine's one post at a bend takes 10 to 17 % for a moment, by the line the computer drives), and once with the whole family round you */
  for (const [track, n, most] of [[1, 1, 0.15], ['tmine', 1, 0.2], [3, 5, 0.3]] as [Any, number, number][]) {
    const worst = await run(page, async (k, a: Any) => {
      const w = window as Any; let own: Any = null, rt: Any, buf: Uint8Array, white: Any, on = false, last = [0, 0], left = 0;
      k.kart.start({ track: a.track, players: a.who.map((who: string, i: number) => ({ who, cpu: i > 0 })) }); k.kart.autopilot(true); k.kart.frameMs(1);
      w.__look = (sc: Any, cam: Any, R: Any, r: Any, T: Any) => {   /* how much of the ride can be seen: white on black, alone and behind everything else */
        const me = k.kart.state().karts[0]; if (!own) own = sc.children.filter((g: Any) => g.isGroup && g.children.length > 6 && g.children[0].isGroup).sort((p: Any, q: Any) => Math.hypot(p.position.x - me.x, p.position.z - me.y) - Math.hypot(q.position.x - me.x, q.position.z - me.y))[0];
        if (!on) return; const s = R.getDrawingBufferSize(new T.Vector2()); if (!rt) { rt = new T.WebGLRenderTarget(s.x, s.y); buf = new Uint8Array(s.x * s.y * 4); white = new T.MeshBasicMaterial({ color: '#ffffff', fog: false, toneMapped: false, side: T.DoubleSide }); }
        const col = new T.Color(), was: Any[] = [], off = (o: Any) => { if (o.visible) { was.push(o); o.visible = false; } }, count = () => { R.readRenderTargetPixels(rt, 0, 0, s.x, s.y, buf); let n = 0; for (let i = 0; i < buf.length; i += 4) if (buf[i] > 100) n++; return n; };
        R.getClearColor(col); const al = R.getClearAlpha(); R.setClearColor(0, 1); R.shadowMap.autoUpdate = false; R.setRenderTarget(rt); own.traverse((o: Any) => { if (o.isSprite || (o.isMesh && o.geometry.type === 'ConeGeometry')) off(o); });
        const rest = sc.children.filter((o: Any) => o !== own && o.visible && !o.isLight), show = (v: boolean) => rest.forEach((o: Any) => { o.visible = v; });
        show(false); sc.overrideMaterial = white; r(sc, cam); const all = count();
        show(true); own.visible = false; sc.overrideMaterial = null; const thin: Any[] = []; sc.traverse((o: Any) => { if (o.visible && o.material && o.material.transparent && (o.material.opacity < 0.5 || !o.material.depthWrite)) { thin.push(o); o.visible = false; } }); r(sc, cam); thin.forEach((o) => { o.visible = true; });
        show(false); own.visible = true; sc.overrideMaterial = white; R.autoClear = false; R.clearColor(); r(sc, cam); last = [all, count()];
        R.autoClear = true; sc.overrideMaterial = null; show(true); was.forEach((o) => { o.visible = true; }); R.setRenderTarget(null); R.setClearColor(col, al); R.shadowMap.autoUpdate = true;
      };
      const len = k.kart.state().len, bad: number[][] = []; let looks = 0, most = 0, area = 0;
      for (let i = 0; i < 9000; i++) {
        const s = k.kart.state(), me = s.karts[0]; if (me.prog > len * 0.95 || me.done) break;
        /* where strings of flags hang (fractions of a lap), the ride is looked at closely from there until the camera is past; elsewhere now and then */
        const f = [0.14, 0.29, 0.46, 0.6, 0.73, 0.9].some((q) => me.prog > q * len - 20 && me.prog < q * len + 150), near = s.state !== 'countdown' && (f || i % 60 < 12);
        if (!near) { k.step(1, {}); left = 10; continue; }
        on = left <= 0 && i % (f ? 4 : 8) === 0; k.kart.frameMs(1); left--;   /* (first a few frames for the camera to swing in) */
        if (on) { looks++; const c = 1 - last[1] / Math.max(1, last[0]); most = Math.max(most, c); area = Math.max(area, last[0]); if (c > a.most) bad.push([Math.round(me.prog), Math.round(c * 100)]); }
        if (i % 40 === 0) await new Promise((r) => setTimeout(r, 0));
      }
      w.__look = null; return { looks, most, area, bad };
    }, { track, who: WHO.slice(0, n), most });
    expect(worst.looks, `track ${track}: looked at often enough`).toBeGreaterThan(40); expect(worst.area, 'and it is the ride that is looked at').toBeGreaterThan(400);
    expect(worst.bad, `track ${track}: [where, % of your ride that is hidden]`).toEqual([]);
  }
});

/* race or fight to the end */
const toEnd = (page: Page, game: 'kart' | 'smash', o: Any) => run(page, async (k, a: Any) => {
  k[a.game].start(Object.assign({ players: a.who.map((who: string, i: number) => ({ who, cpu: i > 0 })) }, a.o)); if (a.game === 'kart') k.kart.autopilot(true);
  for (let i = 0; i < 60000 && k[a.game].state(); i++) { if (a.game === 'smash') { const s = k.smash.state(); if (i > 60) s.fighters.forEach((f: Any, n: number) => { if (n && !f.out && f.stocks > 1) k.smash.tweak(n, { stocks: 1 }); }); if (i % 200 === 199) { const n = s.fighters.findIndex((f: Any, q: number) => q && !f.out); if (n > 0) k.smash.tweak(n, { y: 2000 }); } } k.step(1, {}); if (i % 400 === 0) await new Promise((r) => setTimeout(r, 0)); }
}, { game, o, who: WHO });
/* the page as it stands: how many pages, and what of these is not whole in the window */
const whole = (page: Page, want: string[]) => page.evaluate((w) => {
  const v = document.querySelector('.scrv') as Any, V = v.getBoundingClientRect(), out: string[] = [];
  for (const q of w) { const L = [...document.querySelectorAll(q)]; if (!L.length) out.push('no ' + q); L.forEach((e, i) => { const r = e.getBoundingClientRect(), in1 = v.contains(e); if (r.width < 8 || r.height < 8 || r.left < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5 || (in1 && (r.top < V.top - 1 || r.bottom > V.bottom + 1))) out.push(q + ' ' + (i + 1)); }); }
  return { pages: v._pager.starts.length, rows: document.querySelectorAll('.credits li').length, out };
}, want);

for (const [game, o, want] of [['kart', { track: 0 }, ['#kEarned', '#kAgain', '#kNext', '#kPick', '#kLeave']], ['kart', { track: 'tmine' }, ['#kEarned', '#kAgain', '#kBuild', '#kPick', '#kLeave']], ['smash', { arena: 0 }, ['#smEarned', '#smAgain', '#smPick', '#smLeave']], ['smash', { arena: 'amine' }, ['#smEarned', '#smAgain', '#smBuild', '#smPick', '#smLeave']]] as ['kart' | 'smash', Any, string[]][]) {
  test(`the results are one page on a phone: all five, his candles and the buttons (${game}, ${JSON.stringify(o)})`, async ({ page }) => {
    await open(page); await toEnd(page, game, o); await expect(page.locator(want[0])).toBeAttached();
    for (const [width, height] of [...PHONES, [667, 375], [390, 844], [1180, 820], [1440, 900]]) { await page.setViewportSize({ width, height }); await expect.poll(() => whole(page, ['.credits li', 'h1.title', ...want]), { message: `${width}x${height}` }).toEqual({ pages: 1, rows: 5, out: [] }); }
  });
}

test('the words over your ride stay in the free part of the picture, clear of the buttons, until they are gone', async ({ page }) => {
  await page.addInitScript(() => {   /* every word that is written, and where on the screen */
    const w = window as Any, F = CanvasRenderingContext2D.prototype.fillText; w.__words = [];
    CanvasRenderingContext2D.prototype.fillText = function (t: string, x: number, y: number, ...r: Any[]) {
      if (/^(SLINGSHOT!|OOPS!|PARTY POPPER TURBO!)$/.test(t) && this.canvas.isConnected) { const m = this.getTransform(), c = this.canvas.getBoundingClientRect(), kx = c.width / this.canvas.width, ky = c.height / this.canvas.height, h = this.measureText(t).width * m.a / 2, X = x * m.a + m.e, Y = y * m.d + m.f; w.__words.push({ t, col: String(this.fillStyle), l: c.left + (X - h) * kx, r: c.left + (X + h) * kx, t0: c.top + (Y - 9 * m.d) * ky, b: c.top + (Y + 2 * m.d) * ky }); }
      return F.call(this, t, x, y, ...(r as [])); };
  });
  await open(page); const bad: string[] = [], paperOn = [false];
  for (const look of ['low', 'medium']) {
    if (look === 'medium') { await page.evaluate(() => { localStorage.setItem('kinan-paper-test', '1'); localStorage.setItem('kinan-fx', '{"pick":"medium"}'); }); await page.reload(); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; }); if (!(await paper(page))) break; paperOn[0] = true; }
    for (const [width, height] of [...PHONES, [1180, 820], [390, 844]]) {
      await page.setViewportSize({ width, height });
      await run(page, (k) => { k.kart.start({ track: 2, players: [{ who: 'kinan' }] }); k.kart.autopilot(true); k.step(420, {}); }); await page.waitForTimeout(250); await hold(page);
      const seen = await run(page, async (k) => {
        const w = window as Any, out: Any[] = [], hud = document.querySelector('.hud')!.getBoundingClientRect().bottom, pad = [...document.querySelectorAll('#pad button')].map((b) => b.getBoundingClientRect()).filter((b) => b.width > 0);
        /* a slingshot at full speed, and three words at once at the edge of the road */
        for (const say of ['tow', 'special']) {
          if (say === 'tow') k.kart.tweak(0, { tow: 120 }); else { k.kart.meter(0, 100); k.kart.tweak(0, { tow: 120, spinT: 0 }); /* (nobody uses his special while he spins) */ window.dispatchEvent(new KeyboardEvent('keydown', { key: 'c', code: 'KeyC', bubbles: true })); }
          for (let f = 0; f < 44; f++) { w.__words = []; k.kart.frameMs(1); out.push({ say, f, words: w.__words.slice(-1), hud, pad: pad.map((p) => [p.left, p.top, p.right, p.bottom]) }); }
          window.dispatchEvent(new KeyboardEvent('keyup', { key: 'c', code: 'KeyC', bubbles: true }));
        }
        window.requestAnimationFrame = w.__raf; return out;
      });
      const where = `${look} ${width}x${height}`; expect(seen.filter((s) => s.say === 'tow' && s.words.length).length, where + ': the word is there as long as it is said').toBeGreaterThan(38); expect(seen.some((s) => s.words.some((q: Any) => /POPPER/.test(q.t))), where + ': his special\'s name too').toBe(true);
      for (const s of seen) for (const q of s.words) {
        if (q.l < 0 || q.r > width || q.b > height || q.t0 < s.hud - 1) bad.push(`${where} ${s.say} ${s.f}: ${q.t} is cut off ${[q.l, q.t0, q.r, q.b].map(Math.round)}`);
        if (s.pad.some((p: number[]) => q.l < p[2] && q.r > p[0] && q.t0 < p[3] && q.b > p[1])) bad.push(`${where} ${s.say} ${s.f}: ${q.t} is under a button`);
      }
    }
  }
  expect(bad.slice(0, 12)).toEqual([]);
});

test('the little map can be read on every track: it lies on a card, and its road stands out from it', async ({ page }) => {
  await page.addInitScript(() => {   /* where the map is painted: the only square picture of 78 (or four times as sharp) */
    const w = window as Any, D = CanvasRenderingContext2D.prototype.drawImage as Any;
    (CanvasRenderingContext2D.prototype as Any).drawImage = function (i: Any, ...a: number[]) { if (i instanceof HTMLCanvasElement && i.width === i.height && (i.width === 78 || i.width === 312) && this.canvas.isConnected) { const m = this.getTransform(), s = a.length > 2 ? a[2] : i.width; w.__map = [this.canvas, a[0] * m.a + m.e, a[1] * m.d + m.f, s * m.a]; } return D.call(this, i, ...a); };
  });
  await open(page, 'medium'); test.skip(!(await paper(page)), 'no 3D in this browser');
  for (const track of [0, 1, 2, 3, 4, 5, 'tmine']) {
    const m = await run(page, async (k, t: Any) => {
      const w = window as Any; w.__map = null; k.kart.start({ track: t, players: [{ who: 'kinan' }] }); k.step(300, {}); k.kart.frameMs(2);
      const [c, x, y, s] = w.__map, d = c.getContext('2d').getImageData(Math.round(x), Math.round(y), Math.round(s), Math.round(s)).data, lum: number[] = []; let solid = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 200) { solid++; lum.push(d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11); } }
      lum.sort((p, q) => p - q); return { solid: solid / (d.length / 4), dark: lum[Math.floor(lum.length * 0.03)], paper: lum[lum.length >> 1] };
    }, track);
    expect(m.solid, `track ${track}: how much of the map has something behind it`).toBeGreaterThan(0.97); expect(m.paper - m.dark, `track ${track}: the road against the card`).toBeGreaterThan(110);
  }
});

/* what a page of a paged screen shows of its buttons, cards and rows: each whole or not at all */
const cut = (page: Page) => page.evaluate(() => {
  const v = document.querySelector('.scrv') as Any, V = v.getBoundingClientRect(), c = v.querySelector('.scrcurtain'), end = c.offsetHeight > 0 ? c.getBoundingClientRect().top : V.bottom, bad: string[] = []; let low = 0;
  for (const e of v.querySelectorAll('button,.opt>b,canvas,img,li')) { const r = e.getBoundingClientRect(); if (r.width < 2 || r.bottom <= V.top + 1 || r.top >= Math.min(end, V.bottom) - 1) continue; low = Math.max(low, r.bottom); if (r.top < V.top - 1 || r.bottom > Math.min(end, V.bottom) + 1 || r.right > V.right + 1) bad.push((e.id || e.className || e.tagName) + ' "' + (e.textContent || '').trim().slice(0, 20) + '"'); }
  return { bad, full: (low - V.top) / V.height, pages: v._pager.starts.length, k: v._pager.k };
});
for (const [game, go, most] of [['kart', '#kRace', [4, 5]], ['smash', '#smCpu', [4, 5]]] as [string, string, number[]][]) {
  test(`choosing (${game}): a picture for every place, his own too, strengths on every card, and no page shows a piece of the next or is nearly empty`, async ({ page }) => {
    await open(page, '', { myTracks: [MINE], myArenas: [STAGE] }); await run(page, (k, g: Any) => { k[g].menu(); }, game); await page.locator(go).click();
    for (const [n, [width, height]] of [...PHONES, [667, 375], [390, 844], [1180, 820], [1440, 900]].entries()) {
      await page.setViewportSize({ width, height }); await page.waitForTimeout(250); const at = `${game} ${width}x${height}`, first = await cut(page); if (n < 2) expect(first.pages, at).toBeLessThanOrEqual(most[n]);
      for (let i = 0; i < first.pages; i++) await page.keyboard.press('PageUp');   /* (the pages are tabs with names since 2026-12-28; the keys go through them one by one) */
      for (let i = 0; i < first.pages; i++) { if (i) await page.keyboard.press('PageDown'); await page.waitForTimeout(60); const c = await cut(page); expect(c.k, at).toBe(i); const rules = (await page.locator('h1.title').textContent()) === 'The rules'; expect(c.bad, `${at}, page ${i + 1}`).toEqual([]); if (n < 2) expect(c.full, `${at}, page ${i + 1}: how far down it goes`).toBeGreaterThan(rules ? 0.45 : i === first.pages - 1 ? 0.4 : 0.6); }
    }
    /* the strengths are the numbers they really drive (or fight) with, and every picture is a picture of its own */
    const p = await page.evaluate(() => ({ stars: [...document.querySelectorAll('.pickbtn')].map((b) => ((b.textContent || '').match(/[★☆]{5}/g) || []).map((s) => s.split('★').length - 1)),
      pics: [...document.querySelectorAll('.arenabtn[data-track] canvas,.arenabtn[data-arena] canvas')].map((c) => { const q = c as HTMLCanvasElement, d = q.getContext('2d')!.getImageData(0, 0, q.width, q.height).data, s = new Set<number>(); for (let i = 0; i < d.length; i += 4 * 7) s.add((d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | d[i + 2] >> 4); return { n: s.size, u: q.toDataURL() }; }) }));
    expect(p.stars.length).toBe(5); expect(p.stars.every((s) => s.length >= 2)).toBe(true); expect(p.pics.length).toBe(game === 'kart' ? 19 : 16); expect(Math.min(...p.pics.map((q) => q.n)), 'colours in the plainest picture (an empty one has 1; Firefox makes them small with fewer in between)').toBeGreaterThan(4); expect(new Set(p.pics.map((q) => q.u)).size).toBe(p.pics.length);
    if (game === 'kart') { const by = Object.fromEntries(WHO.map((w, i) => [w, i])), order = await page.evaluate(() => [...document.querySelectorAll('.pickbtn')].map((b) => (b as HTMLElement).dataset.who!)); expect(order.length).toBe(Object.keys(by).length); const S = (w: string) => p.stars[order.indexOf(w)]; expect([S('dad')[0], S('kinan')[1], S('kinan')[2], S('dad')[3], S('kinan')[0], S('dad')[1], S('dad')[2]]).toEqual([5, 5, 5, 5, 1, 1, 1]); }
  });
}

test('an online room (kart and brawl): the code and who is in it on one page, no heading left alone, no piece of the next page', async ({ page }) => {
  await page.route((u) => u.hostname !== '127.0.0.1', () => { /* no answer: it stays at "Connecting" */ }); await open(page);
  for (const [game, online, make] of [['kart', '#kOnline', '#kMake'], ['smash', '#smOnline', '#smMake']]) {
    await page.setViewportSize({ width: 844, height: 390 }); await run(page, (k, g: Any) => { k[g].menu(); }, game); await page.locator('#homeMore').click(); await page.locator(online).click(); await page.locator(make).click(); await expect(page.locator('#lobbyList')).toBeVisible();
    for (const [width, height] of PHONES) {
      await page.setViewportSize({ width, height }); await page.waitForTimeout(250); const at = `${game} ${width}x${height}`, n = (await cut(page)).pages; expect((await whole(page, ['.roomcode', '#lobbyList li', '.why'])).out, at).toEqual([]);
      expect(n, at).toBeGreaterThan(2); for (let i = 0; i < n; i++) { await page.evaluate((k) => { const P = (document.querySelector('#screen .scrv') as Any)._pager; P.view.scrollTop = P.starts[k]; }, i); await page.waitForTimeout(90); const c = await cut(page); expect(c.bad, `${at}, page ${i + 1}`).toEqual([]); }
      await page.locator('[data-ptab="0"]').click();   /* (2026-12-29: the room is the first of the pick pages, each with its name on top) */
    }
  }
});
