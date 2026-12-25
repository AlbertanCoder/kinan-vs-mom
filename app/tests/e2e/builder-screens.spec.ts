import { expect, test, type Browser, type Page } from '@playwright/test';

/* The Builder on every screen (2026-12-25, a reviewer's list): a monster never switches the new look off, a film brings the view it needs, the films and "New level"
   are on the first page, what can be read can be read, and on a phone every button and every block is big enough for a finger. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`, KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 60, beaten: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], introSeen: true, portraitOk: true, tough: 'medium', xmasOpen: true, levelsBeaten: { '1-1': 1 }, bTour: 1 };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const PHONES = [[844, 390], [740, 360], [667, 375]] as const, UPRIGHT = [[390, 844], [390, 664], [375, 553]] as const;
test.setTimeout(150_000);

async function phone(browser: Browser, w: number, h: number, save: object = {}, touch = true) {
  const cx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1, serviceWorkers: 'block' }), page = await cx.newPage(), said: string[] = [];
  page.on('pageerror', (e) => said.push(e.message)); page.on('console', (m) => { if (m.type() === 'warning' && /^(look|picture|film) /.test(m.text())) said.push(m.text()); });
  await page.addInitScript(([k, s]) => { (window as Any).KV_TRY = 1; if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, s); } }, [KEY, JSON.stringify({ ...SAVE, ...save })] as const);
  await page.goto(BASE + (touch ? '&touch=1' : '')); await page.waitForFunction(() => !!(window as Any).__k11 && (window as Any).KinanLevels?.ready);
  await page.evaluate(() => (window as Any).__k11.builder.menu()); await page.waitForFunction(() => !!document.querySelector('[data-folder]')); await page.waitForTimeout(150);
  return { page, said, done: () => cx.close() };
}
const K = <T,>(page: Page, f: (k: Any, a: Any) => T | Promise<T>, a?: Any): Promise<T> => page.evaluate(`(${f.toString()})(window.__k11, ${JSON.stringify(a ?? null)})`) as Promise<T>;
const tap = (page: Page, q: string) => page.evaluate((s) => { const n = document.querySelector<HTMLElement>(s); if (!n) throw new Error('no ' + s); n.click(); }, q);
const looks = (page: Page) => expect.poll(() => K(page, (k) => k.lookNow())).toBeTruthy();
/* how much of what q finds is whole on the first page */
const onFirst = (page: Page, q: string) => page.evaluate((s) => {
  const v = document.querySelector<Any>('.scrv'), P = v._pager, top = v.getBoundingClientRect().top, end = Math.min(P.H, P.starts.length > 1 ? P.starts[1] : 1e9); if (v.scrollTop) return -1;
  return [...document.querySelectorAll(s)].filter((n) => { const r = n.getBoundingClientRect(); return r.width > 0 && r.top >= top - 1 && r.bottom - top <= end + 1; }).length;
}, q);

test('every monster, every piece and every boss there is, in one level: the new look stays on', async ({ browser }) => {
  const { page, said, done } = await phone(browser, 1280, 720, {}, false); await K(page, (k) => k.builder.make('xlong')); await looks(page);
  const r = await K(page, async (k) => {
    const nap = (n: number) => new Promise((ok) => setTimeout(ok, n)), b = k.builder.build(), D = document as Any, sizes: Any = { ladder: [1, 4], vine: [1, 4], rope: [1, 5], bars: [6, 1], ring: [1, 1], mover: [8, 1], belt: [6, 1], draft: [3, 6], skate: [8, 1], pipe: [2, 2], door: [1, 2], flag: [1, 1], water: [6, 3], lava: [4, 2], spot: [3, 3] };
    k.builder.tool('foe'); D.querySelector('#xFoes').click(); await nap(100); const kinds = [...D.querySelectorAll('[data-pick]')].map((n: Any) => n.dataset.pick); D.querySelector('#xClose').click();
    kinds.forEach((q: string, i: number) => b.foes.push([4 + i * 2, 10, q])); Object.keys(sizes).forEach((q, i) => b.x.t.push([q, 6 + i * 12, 4, ...sizes[q], ...(q === 'spot' ? [0] : [])]));
    k.builder.edit(0); for (let i = 0; i < 100 && !k.lookNow(); i++) await nap(50);
    const lost: string[] = [], see = (what: string) => { k.drawOnce(); if (!k.lookNow()) lost.push(what); }; for (let c = 0; c < 300 * 16; c += 300) { k.builder.view(c, 0); see('column ' + c / 16); }
    const lab = k.builder.lab(), all = lab.LOOKS.map((q: string) => 'b:' + q).concat(kinds.map((q: string) => 'f:' + q)); b.x.t.push(['boss', 200, 2, 28, 9]);
    for (const q of all) { b.x.boss = lab.norm({ look: q, hat: 'crown' }); k.builder.edit(0); k.builder.view(200 * 16, 0); see(q); }
    return { kinds: kinds.length, bosses: all.length, lost };
  });
  expect(r.kinds).toBeGreaterThan(60); expect(r.bosses).toBeGreaterThan(90); expect(r.lost).toEqual([]); expect(said).toEqual([]); await done();
});

test('one picture that goes wrong costs one picture, not the new look; one that always goes wrong gives up for this level only', async ({ browser }) => {
  const { page, done } = await phone(browser, 1280, 720, {}, false); await K(page, (k) => k.builder.make('short')); await looks(page);
  await page.evaluate(() => { const w = window as Any, g = document.querySelector<HTMLCanvasElement>('#cv')!.getContext('2d') as Any, was = g.drawImage; w.boom = 0; w.booms = 0; g.drawImage = function (...a: Any[]) { if (w.boom && w.__k11.lookNow()) { w.boom--; w.booms++; throw new Error('boom'); } return was.apply(this, a); }; w.boom = 1; });
  await page.waitForTimeout(400); expect(await page.evaluate(() => [(window as Any).booms, !!(window as Any).__k11.lookNow()])).toEqual([1, true]);
  await page.evaluate(() => { (window as Any).boom = 1e9; }); await page.waitForTimeout(700); expect(await K(page, (k) => k.lookNow())).toBeNull(); const n = await page.evaluate(() => (window as Any).booms); expect(n).toBeLessThan(6);
  await page.waitForTimeout(300); expect(await page.evaluate(() => (window as Any).booms)).toBe(n);   /* it does not try for ever */
  await tap(page, '#bLook'); await expect(page.locator('#bPanel')).toContainText('went wrong'); await page.evaluate(() => { (window as Any).boom = 0; }); await K(page, (k) => k.builder.edit(0)); await looks(page); await done();
});

for (const power of [0, 1]) test(`"Your first level" builds a level, with the ${power ? 'Power' : 'Easy'} view used last, and his own view is as he left it`, async ({ browser }) => {
  const { page, said, done } = await phone(browser, 844, 390, { bPower: power }); await K(page, (k) => { const F = k.builder.films(); F.speed(12); F.watch('first'); });
  await page.waitForFunction(() => !!document.querySelector('.fmend'), null, { timeout: 60_000 });
  const r = await K(page, (k) => { const b = k.builder.build(); return { foes: b.foes.length, candles: b.candles.length, flag: b.goal[0], done: k.builder.films().state().done }; }); expect(r).toMatchObject({ foes: 1, candles: 1, flag: 21 }); expect(r.done.length).toBeGreaterThan(5); expect(r.done).not.toContain(false);
  expect(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).bPower, KEY)).toBe(power);
  /* and "Now I try it": the guide says "tap Bricks at the top", so they are there */
  await tap(page, '#fmMine'); await expect(page.locator('#bTourMsg')).toContainText('Bricks'); await expect(page.locator('[data-tool=brick]')).toBeVisible();
  await tap(page, '#bTourSkip'); await tap(page, '#bTourSkip');   /* (it asks once) */ await K(page, (k) => k.builder.make('short')); expect(await page.locator('#pwBuild').count()).toBe(power); expect(said).toEqual([]); await done();
});

test('the Next button at the end of a film can be read', async ({ browser }) => {
  const { page, done } = await phone(browser, 844, 390); await K(page, (k) => { const F = k.builder.films(); F.speed(14); F.watch('first'); }); await page.waitForFunction(() => !!document.querySelector('#fmNext'), null, { timeout: 60_000 });
  const c = await page.evaluate(() => ['#fmMine', '#fmNext', '#fmAll'].map((q) => {
    const n = document.querySelector(q)!, s = getComputedStyle(n), rgb = (v: string) => (v.match(/[\d.]+/g) || []).slice(0, 3).map(Number), lum = (v: string) => { const [r, g, b] = rgb(v).map((x) => { const y = x / 255; return y <= 0.03928 ? y / 12.92 : ((y + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    let bg = n as Element, b = s.backgroundColor; while (/, 0\)$|transparent/.test(b) && bg.parentElement) { bg = bg.parentElement; b = getComputedStyle(bg).backgroundColor; } const x = lum(s.color), y = lum(b); return [q, Math.round((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) * 10) / 10] as const; }));
  for (const [q, v] of c) expect(v, q).toBeGreaterThan(4.5); await done();
});

test('the first page shows films at once, and "New level" is always on it', async ({ browser }) => {
  for (const [w, h] of [...PHONES, ...UPRIGHT, [1180, 820], [1440, 900]] as const) {
    const { page, done } = await phone(browser, w, h, {}, w < 1400), at = `${w}x${h}`; await tap(page, '[data-folder=learn]'); await page.waitForTimeout(150);
    for (let i = 0; i < 7; i++) { await tap(page, `[data-shelf="${i}"]`); await page.waitForTimeout(80); expect(await onFirst(page, '[data-film]'), `${at} shelf ${i}`).toBeGreaterThan(0); }
    for (const n of [1, 6]) { await K(page, (k, m) => { for (let i = 0; i < m; i++) k.builder.make('short'); k.builder.menu(); }, n); await tap(page, '[data-folder=work]'); await page.waitForTimeout(150); expect(await onFirst(page, '[data-new]'), `${at}: ${n} more`).toBe(4); }
    await done();
  }
});

test('the enemy picker shows the enemy', async ({ browser }) => {
  const { page, said, done } = await phone(browser, 844, 390); await K(page, (k) => k.builder.make('short')); await looks(page); await K(page, (k) => { k.builder.tool('foe'); });
  const solid = (q: string) => page.evaluate((s) => [...document.querySelectorAll<HTMLCanvasElement>(s)].map((c) => { const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 200) n++; return n; }), q);
  await tap(page, '#xFoes'); const all = await solid('[data-pick] canvas'); expect(all.length).toBeGreaterThan(60); expect(all.filter((n) => n < 5)).toEqual([]);
  await tap(page, '[data-pick=roomba]'); const one = await solid('#btools .xfoe canvas'); expect(one.length).toBe(1); expect(one[0]).toBeGreaterThan(40); expect(said).toEqual([]); await done();
});

/* every button of the toolbars: how much room a finger has on it (half of the gap to the next one counts), and that it is whole, on the screen and on no other */
const buttons = (page: Page) => page.evaluate(() => {
  const wide = (n: HTMLElement) => { const g = document.createRange(); g.selectNodeContents(n); return g.getBoundingClientRect().width; };
  const B = [...document.querySelectorAll<HTMLElement>('#btools button')].map((n) => ({ n: n.id || n.dataset.tool || n.textContent!.trim(), r: n.getBoundingClientRect(), cut: wide(n) > n.clientWidth + 1 })).filter((b) => b.r.width > 0), bad: string[] = [];
  for (const b of B) { if (b.r.width + 3 < 40 || b.r.height + 3 < 40) bad.push(`${b.n} ${Math.round(b.r.width)}x${Math.round(b.r.height)}`); if (b.cut) bad.push(b.n + ' is cut off'); if (b.r.left < 0 || b.r.top < 0 || b.r.right > innerWidth + 0.5 || b.r.bottom > innerHeight + 0.5) bad.push(b.n + ' is off the screen'); }
  for (const a of B) for (const b of B) if (a !== b && a.r.left < b.r.right - 1 && b.r.left < a.r.right - 1 && a.r.top < b.r.bottom - 1 && b.r.top < a.r.bottom - 1) bad.push(a.n + ' lies on ' + b.n);
  const c = document.querySelector('#cv')!.getBoundingClientRect(); return { bad, n: B.length, pic: [Math.round(c.width), Math.round(c.height)] };
});
for (const power of [0, 1]) test(`a phone held sideways: every button of the ${power ? 'Power' : 'Easy'} view is 40 px for his finger, and the picture is as big as it was`, async ({ browser }) => {
  for (const [w, h, pw] of [[844, 390, 674], [740, 360, 620], [667, 375, 640]] as const) {
    const { page, done } = await phone(browser, w, h, { bPower: power }); await K(page, (k) => k.builder.make('short')); await page.waitForTimeout(250);
    for (const t of power ? ['point', 'hill'] : ['ground', 'foe', 'fill', 'gift']) { await K(page, (k, q) => k.builder.tool(q), t); await page.waitForTimeout(60); const r = await buttons(page); expect(r.bad, `${w}x${h} ${t}`).toEqual([]); expect(r.n).toBeGreaterThan(18 - power * 4); expect(r.pic[0], 'the picture').toBeGreaterThanOrEqual(pw); }
    await done();
  }
});

/* a real tap on a square of the level */
async function square(page: Page, x: number, y: number) {
  const p = await page.evaluate(([a, b]) => { const s = (window as Any).__k11.builder.state(), c = document.querySelector<HTMLCanvasElement>('#cv')!, r = c.getBoundingClientRect(), z = s.zoom * r.width / 432; return [r.left + ((a + 0.5) * 16 - s.cam) * z, r.top + ((b + 0.5) * 16 - s.camY) * z]; }, [x, y]);
  await page.touchscreen.tap(p[0], p[1]);
}
const brick = (page: Page, x: number, y: number) => K(page, (k, q) => k.builder.cell(q[0], q[1]), [x, y]);
const block = (page: Page) => page.evaluate(() => (window as Any).__k11.builder.state().zoom * 16 / 432 * document.querySelector('#cv')!.getBoundingClientRect().width);

for (const [w, h] of UPRIGHT) test(`a phone held upright (${w}x${h}): a tall picture, blocks for a finger, and he can look nearer too`, async ({ browser }) => {
  const { page, said, done } = await phone(browser, w, h); await K(page, (k) => k.builder.make('short')); await looks(page); await page.waitForTimeout(250);
  for (const t of ['foe', 'fill', 'gift', 'ground']) { await K(page, (k, q) => k.builder.tool(q), t); await page.waitForTimeout(60); expect((await buttons(page)).bad, t).toEqual([]); }
  const r = await buttons(page); expect(r.pic[0]).toBe(w); expect(r.pic[1] / h).toBeGreaterThan(0.45); expect(await block(page)).toBeGreaterThanOrEqual(22);
  const c = await page.evaluate(() => { const n = document.querySelector<HTMLCanvasElement>('#cv')!, q = n.getBoundingClientRect(); return [n.width / n.height, q.width / q.height]; }); expect(Math.abs(c[0] / c[1] - 1), 'nothing is squashed').toBeLessThan(0.01);
  await K(page, (k) => k.builder.tool('brick')); expect(await brick(page, 5, 8)).toBe(0); await square(page, 5, 8); expect(await brick(page, 5, 8)).toBe(2);
  const b0 = await block(page); await tap(page, '#bZoomIn'); expect(await block(page)).toBeGreaterThan(b0 * 1.2); await square(page, 6, 8); expect(await brick(page, 6, 8)).toBe(2);
  await tap(page, '#bZoom'); expect(await block(page)).toBeCloseTo(b0, 1); await tap(page, '#bZoom'); expect(await block(page)).toBeLessThan(b0); await square(page, 7, 8); expect(await brick(page, 7, 8)).toBe(2);
  /* turned on its side and back: the picture is the old one, and tall again */
  await page.setViewportSize({ width: h, height: w }); await page.waitForTimeout(300); const side = await page.evaluate(() => { const n = document.querySelector<HTMLCanvasElement>('#cv')!; return n.width / n.height; }); expect(side).toBeCloseTo(1.8, 1);
  await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(300); expect((await buttons(page)).pic[1] / h).toBeGreaterThan(0.45);
  /* and playing it is the same picture as ever */
  await tap(page, '#bPlay'); await page.waitForTimeout(300); expect(await page.evaluate(() => { const n = document.querySelector<HTMLCanvasElement>('#cv')!; return [n.width, document.querySelector<HTMLElement>('#btools')!.hidden]; })).toEqual([432, true]); expect(said).toEqual([]); await done();
});

test('looking nearer works on a big screen as well: 🔍+ doubles the blocks, 🔍− brings the old picture back', async ({ browser }) => {
  const { page, done } = await phone(browser, 1440, 900, {}, false); await K(page, (k) => k.builder.make('long')); await page.waitForTimeout(250); const b0 = await block(page), size = () => page.evaluate(() => { const n = document.querySelector<HTMLCanvasElement>('#cv')!; return [n.width, n.height]; });
  expect(await size()).toEqual([432, 240]); await tap(page, '#bZoomIn'); expect(await size()).toEqual([216, 120]); expect(await block(page)).toBeCloseTo(b0 * 2, 1); await expect(page.locator('#bZoomIn')).toBeDisabled();
  await tap(page, '#bZoom'); expect(await size()).toEqual([432, 240]); await tap(page, '#bZoom'); expect(await block(page)).toBeCloseTo(b0 / 2, 1); await tap(page, '#bZoom'); await tap(page, '#bZoom'); await expect(page.locator('#bZoom')).toContainText('all'); await tap(page, '#bZoomIn'); expect(await block(page)).toBeCloseTo(b0 / 4, 1); await done();
});
