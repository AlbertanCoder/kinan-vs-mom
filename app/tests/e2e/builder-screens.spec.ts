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
  const cx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch && browser.browserType().name() !== 'firefox' /* Playwright's Firefox sends no pointer events from its mouse with both on, on an empty page too */, deviceScaleFactor: 1, serviceWorkers: 'block' }), page = await cx.newPage(), said: string[] = [];
  page.on('pageerror', (e) => said.push(e.message)); page.on('console', (m) => { if (m.type() === 'warning' && /^(look|picture|film) /.test(m.text())) said.push(m.text()); });
  await page.addInitScript(([k, s]) => { (window as Any).KV_TRY = 1; if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, s); } }, [KEY, JSON.stringify({ ...SAVE, ...save })] as const);
  await page.goto(BASE + (touch ? '&touch=1' : '')); await page.waitForFunction(() => !!(window as Any).__k11 && (window as Any).KinanLevels?.ready);
  await page.evaluate(() => (window as Any).__k11.builder.menu()); await page.waitForFunction(() => !!document.querySelector('[data-folder]')); await page.waitForTimeout(150);
  return { page, said, done: () => cx.close() };
}
const K = <T,>(page: Page, f: (k: Any, a: Any) => T | Promise<T>, a?: Any): Promise<T> => page.evaluate(`(${f.toString()})(window.__k11, ${JSON.stringify(a ?? null)})`) as Promise<T>;
const tap = (page: Page, q: string) => page.evaluate((s) => { const n = document.querySelector<HTMLElement>(s); if (!n) throw new Error('no ' + s); n.click(); }, q);
const goF = async (page: Page, f: string) => { await K(page, (k) => k.builder.home()); await page.waitForTimeout(60); await tap(page, `[data-folder=${f}]`); };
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
    const { page, done } = await phone(browser, w, h, {}, w < 1400), at = `${w}x${h}`; await goF(page, 'learn'); await page.waitForTimeout(150);
    for (let i = 0; i < 7; i++) { await tap(page, `[data-shelf="${i}"]`); await page.waitForTimeout(80); expect(await onFirst(page, '[data-film]'), `${at} shelf ${i}`).toBeGreaterThan(0); }
    for (const n of [1, 6]) { await K(page, (k, m) => { for (let i = 0; i < m; i++) k.builder.make('short'); k.builder.menu(); }, n); await goF(page, 'work'); await page.waitForTimeout(150); expect(await onFirst(page, '[data-new]'), `${at}: ${n} more`).toBe(1); }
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

/* ---- the second reviewer's list (2026-12-25): somebody played it for the first time ---- */
const seen = (page: Page, q: string) => page.evaluate((s) => [...document.querySelectorAll<HTMLElement>(s)].filter((n) => n.getClientRects().length && getComputedStyle(n).visibility !== 'hidden').length, q);
async function pull(page: Page, x0: number, y0: number, x1: number, y1: number) {   /* a real drag over the squares of the level */
  const p = await page.evaluate(([a, b, c, d]) => { const s = (window as Any).__k11.builder.state(), r = document.querySelector('#cv')!.getBoundingClientRect(), z = s.zoom * r.width / 432, at = (x: number, y: number) => [r.left + ((x + 0.5) * 16 - s.cam) * z, r.top + ((y + 0.5) * 16 - s.camY) * z]; return [...at(a, b), ...at(c, d)]; }, [x0, y0, x1, y1]);
  await page.mouse.move(p[0], p[1]); await page.mouse.down(); await page.mouse.move(p[2], p[3], { steps: 5 }); await page.mouse.up();
}
const builds = (page: Page) => page.evaluate((k) => (JSON.parse(localStorage.getItem(k)!).builds || []) as Any[], KEY);
/* how well the words of a button can be read: the color of its letters against what is behind them */
const contrast = (page: Page, q: string) => page.evaluate((s) => {
  const n = document.querySelector<HTMLElement>(s)!, rgb = (c: string) => (c.match(/[\d.]+/g) || []).map(Number), lum = (c: number[]) => { const f = c.slice(0, 3).map((v) => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
  let p: HTMLElement | null = n, back = [0, 0, 0]; while (p) { const c = rgb(getComputedStyle(p).backgroundColor); if (c.length === 3 || c[3] > 0.9) { back = c; break; } p = p.parentElement; }
  const a = lum(rgb(getComputedStyle(n).color)), b = lum(back); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}, q);
/* the first lesson as the reviewer did it: Show me, the step, Play, Back to building */
async function hillLesson(page: Page) {
  await K(page, (k) => k.builder.startLesson('hill')); await page.waitForTimeout(150); await pull(page, 10, 10, 19, 6); await expect.poll(() => K(page, (k) => k.builder.state().tour)).toBe(1);
  await tap(page, '#bPlay'); await page.waitForTimeout(200); await tap(page, '#bBackBtn'); await page.waitForTimeout(100);
}

test('a practice level says all the time that it is one, and what he builds in it is never lost without a word', async ({ browser }) => {
  const { page, said, done } = await phone(browser, 844, 390); await K(page, (k) => k.builder.make('short')); await K(page, (k) => k.builder.tool('brick')); await square(page, 5, 7); expect(await brick(page, 5, 7)).toBe(2);
  /* a lesson and nothing more: no question */
  await K(page, (k) => k.builder.startLesson('hill')); await expect(page.locator('.btag')).toHaveText(/Practice level/); await tap(page, '#bTourSkip'); expect(await seen(page, '#bAsk')).toBe(0);
  await hillLesson(page); await expect(page.locator('.btag')).toBeInViewport(); await tap(page, '#bDone'); expect(await seen(page, '#bAsk')).toBe(0); expect(await builds(page)).toHaveLength(1);
  /* his own level still knows its undo steps */
  expect(await brick(page, 5, 7)).toBe(2); expect(await K(page, (k) => k.builder.state().undo)).toBe(1); await tap(page, '#bUndo'); expect(await brick(page, 5, 7)).toBe(0); await tap(page, '#bRedo');
  /* now he builds something of his own in the practice level: one question, two big buttons */
  await hillLesson(page); await K(page, (k) => k.builder.tool('brick')); await K(page, (k) => k.builder.view(0, 0)); await square(page, 8, 7); expect(await brick(page, 8, 7)).toBe(2); await tap(page, '#bDone');
  await expect(page.locator('#bAsk')).toBeVisible(); await expect(page.locator('#baKeep')).toHaveText('Keep it as my level'); await expect(page.locator('#baThrow')).toHaveText('Throw it away');
  for (const q of ['#baKeep', '#baThrow', '#baStay']) { const r = (await page.locator(q).boundingBox())!; expect(Math.min(r.width, r.height), q).toBeGreaterThanOrEqual(40); }
  await tap(page, '#baStay'); expect(await brick(page, 8, 7), 'he goes on building').toBe(2);
  /* THE MENU is a way out as well */
  await tap(page, '#menuBtn').catch(() => K(page, () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))); await page.waitForTimeout(150);
  await tap(page, '#mapBtnP'); await expect(page.locator('#bAsk')).toBeVisible(); await tap(page, '#baStay'); await page.keyboard.press('Escape'); await page.waitForTimeout(150);
  await tap(page, '#bDone'); await tap(page, '#baKeep'); await page.waitForTimeout(150);
  const b = await builds(page); expect(b).toHaveLength(2); expect(b[1].folder).toBe('work'); expect(b[1].temp).toBeUndefined(); expect(await brick(page, 5, 7), 'back in his own level').toBe(2); expect(await K(page, (k) => k.builder.state().undo)).toBe(1);
  /* thrown away: only when he says so */
  await hillLesson(page); await K(page, (k) => k.builder.tool('brick')); await K(page, (k) => k.builder.view(0, 0)); await square(page, 8, 7); await tap(page, '#bDone'); await tap(page, '#baThrow'); expect(await builds(page)).toHaveLength(2); expect(await brick(page, 5, 7)).toBe(2);
  expect(said).toEqual([]); await done();
});

test('a practice level he wants to keep while his list is full waits until he has made room', async ({ browser }) => {
  const { page, done } = await phone(browser, 844, 390); await K(page, (k) => { for (let i = 0; i < 50; i++) k.builder.make('short'); }); await hillLesson(page); await K(page, (k) => k.builder.tool('brick')); await K(page, (k) => k.builder.view(0, 0)); await square(page, 8, 7); await tap(page, '#bDone');
  await expect(page.locator('#bAsk')).toContainText('Your list is full: 50 levels is the most.'); await tap(page, '#baKeep'); await expect(page.locator('.bheld')).toBeVisible(); expect(await builds(page)).toHaveLength(50);
  await tap(page, '[data-del]'); await tap(page, '[data-del]'); expect(await builds(page)).toHaveLength(49); await tap(page, '[data-hkeep]'); const b = await builds(page); expect(b).toHaveLength(50); expect(b.filter((q) => q.name === 'Hill level')).toHaveLength(1); expect(await seen(page, '.bheld')).toBe(0); await done();
});

test('every button that asks twice can be read while it asks', async ({ browser }) => {
  const { page, done } = await phone(browser, 844, 390); await K(page, (k) => { k.builder.make('short'); }); await goF(page, 'work'); await page.waitForTimeout(150);
  const asks = async (q: string) => { await tap(page, q); await page.waitForTimeout(250); expect(await contrast(page, q), q).toBeGreaterThanOrEqual(4.5); expect(await seen(page, q)).toBeGreaterThan(0); };
  await tap(page, '[data-cmore]'); await asks('[data-del]'); expect(await builds(page)).toHaveLength(1);
  await goF(page, 'worlds'); await tap(page, '#kwNew'); await K(page, (k) => k.builder.menu()); await goF(page, 'worlds'); await page.waitForTimeout(100); await asks('[data-wdel]');
  await goF(page, 'brawl'); await page.waitForTimeout(100); await tap(page, '#kpStage'); await page.waitForTimeout(300); await K(page, (k) => k.builder.menu()); await goF(page, 'brawl'); await page.waitForTimeout(100); await asks('[data-pdel]');
  await done();
});

test('a long list: the level he worked on comes first, he comes back to the one he left, and a full list says why there is no new one', async ({ browser }) => {
  const { page, done } = await phone(browser, 844, 390); await K(page, (k) => { for (let i = 0; i < 14; i++) k.builder.make('short'); }); await goF(page, 'work'); await page.waitForTimeout(200);
  const names = () => page.evaluate(() => [...document.querySelectorAll<HTMLInputElement>('input.bname')].map((n) => n.value)); expect((await names()).slice(0, 2)).toEqual(['My level 14', 'My level 13']); expect(await onFirst(page, '[data-new]')).toBe(1);
  /* looked at the fifth and left it as it was: he is on its page again. Changed it: it comes first */
  const at = () => page.evaluate(() => { const v = document.querySelector<Any>('.scrv'), c = document.querySelector('.bname[value="My level 5"]')!.closest('.bcard')!.getBoundingClientRect(), r = v.getBoundingClientRect(); return c.top >= r.top - 2 && c.bottom <= r.bottom + 2; });
  await tap(page, '[data-edit="4"]'); await tap(page, '#bDone'); await page.waitForTimeout(200); expect(await at(), 'My level 5 is on the page he sees').toBe(true);
  await tap(page, '[data-edit="4"]'); await K(page, (k) => k.builder.tool('brick')); await square(page, 8, 7); await tap(page, '#bDone'); await page.waitForTimeout(200); expect((await names())[0]).toBe('My level 5'); expect(await at()).toBe(true);
  await K(page, (k) => { for (let i = 0; i < 36; i++) k.builder.make('short'); }); await goF(page, 'work'); await page.waitForTimeout(200); await expect(page.locator('.bfull')).toContainText('50 levels is the most. Delete one to make another.'); await expect(page.locator('[data-new]')).toHaveCount(0); await done();
});

for (const [w, h] of [[844, 390], [390, 844]] as const) test(`the first guide does not end by an accident (${w}x${h}): Skip has no edge one can't see, and asks once`, async ({ browser }) => {
  const { page, done } = await phone(browser, w, h); await goF(page, 'work'); await tap(page, '#bTourGo'); await page.waitForTimeout(300);
  const near = await page.evaluate(() => { const r = document.querySelector('#bTourSkip')!.getBoundingClientRect(), own = (x: number, y: number) => !!document.elementFromPoint(x, y)?.closest('#bTourSkip'), out: number[][] = []; for (let d = 4; d <= 12; d += 2) for (const [x, y] of [[r.left - d, r.top + r.height / 2], [r.right + d, r.top + r.height / 2], [r.left + r.width / 2, r.top - d], [r.left + r.width / 2, r.bottom + d]]) if (own(x, y)) out.push([d, x, y]); return out; }); expect(near).toEqual([]);
  await tap(page, '#bTourSkip'); expect(await K(page, (k) => k.builder.state().tour), 'one tap: it asks').toBe(0); await expect(page.locator('#bTourSkip')).toHaveText(/Sure/); expect(await contrast(page, '#bTourSkip')).toBeGreaterThanOrEqual(4.5);
  await tap(page, '#bTourSkip'); expect(await K(page, (k) => k.builder.state().tour)).toBe(null); await done();
});

test('a copy of a stage has all the pieces at once, with its boss, its checkpoint and its jump', async ({ browser }) => {
  const { page, said, done } = await phone(browser, 844, 390, { bPower: 1, bLearn: { point: 1 } }); await goF(page, 'work'); await tap(page, '#bCopyOpen'); await tap(page, '[data-copy="0"]'); await page.waitForTimeout(300);
  expect(await seen(page, '#pwMake')).toBe(1); await tap(page, '#pwBuild'); await page.waitForTimeout(150); expect(await seen(page, '#xRenew'), '"This level was made before them"').toBe(0); expect(await seen(page, '[data-piece=ladder]')).toBe(1); await page.keyboard.press('Escape');
  const s = await K(page, (k) => k.builder.state()); expect(s.boss).toBe(0); expect(s.checkpoint).toBeTruthy();
  /* the jump: five blocks, the same as in the stage */
  const high = () => K(page, (k) => { k.step(40, {}); const y = k.where().y; let top = y; for (let i = 0; i < 60; i++) { k.step(1, { jump: true, tapJump: i === 0 }); top = Math.min(top, k.where().y); } k.freeze(false); return (y - top) / 16; });
  await K(page, (k) => k.freeze(true)); await tap(page, '#bPlay'); const j = await high(); expect(j).toBeGreaterThan(4.9);
  /* its boss: a lost fight starts again, a won one wins the level */
  await K(page, (k) => k.warpBoss()); await expect.poll(() => page.evaluate(() => { const d = document.querySelector<HTMLElement>('#dialog')!; if (!d.hidden) d.click(); return (window as Any).__k11.state().boss; }), { timeout: 20_000 }).toBe('fight');
  await K(page, (k) => { for (let i = 0; i < 9; i++) k.hurtMe(); }); await page.waitForTimeout(1500);
  await K(page, (k) => k.killBosses()); await expect(page.locator('#bShare')).toBeVisible({ timeout: 15_000 }); expect(said).toEqual([]);
  /* saved, and sent to a friend as a code: the same level */
  const b = (await builds(page))[0]; expect([b.e, b.x.old, b.boss]).toEqual([2, 1, 0]);
  const c = await K(page, async (k, q) => { const W = k.builder.worlds(), r = await W.read(await W.levelCode(q)); return JSON.stringify(r); }, b); expect(c).toContain('"old":1'); expect(c).toContain('"boss":0'); expect(c).toContain('"bossAt":' + b.bossAt); await done();
});

test('a level of the time before, with a boss: its copy with the new pieces keeps the boss and the jump', async ({ browser }) => {
  const { page, done } = await phone(browser, 844, 390); await K(page, (k) => { k.builder.copy(0); const b = k.builder.build(); delete b.e; delete b.x; k.builder.edit(0); }); await goF(page, 'work'); await page.waitForTimeout(200); await tap(page, '[data-renew]'); await page.waitForTimeout(200);
  const b = (await builds(page)); expect(b).toHaveLength(2); expect(b[0].e, 'the old one is as it was').toBeUndefined(); expect([b[1].e, b[1].boss, b[1].x.old, b[1].checkpoint]).toEqual([2, b[0].boss, 1, b[0].checkpoint]); await expect(page.locator('#bPanel')).toContainText('The boss and the jumps are just like before'); await done();
});

test('back to building: nobody talks over his tools', async ({ browser }) => {
  const { page, done } = await phone(browser, 390, 844, { bPower: 1, bLearn: { point: 1 } }); await K(page, (k) => k.builder.make('short')); await tap(page, '#bPlay'); await page.waitForTimeout(500);
  await expect.poll(async () => { await K(page, (k) => { if (k.state().hp > 1) k.hurtMe(); }); return seen(page, '#storyLine'); }, { timeout: 20_000 }).toBe(1); await tap(page, '#bBackBtn'); await page.waitForTimeout(150);
  const free = () => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('#btools button')].filter((n) => n.getBoundingClientRect().width).filter((n) => { const r = n.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !(t && n.contains(t)); }).map((n) => n.id));
  expect(await free()).toEqual([]); expect(await seen(page, '#storyLine')).toBe(0);
  /* not even a line that comes a moment later */
  await page.evaluate(() => { const n = document.querySelector<HTMLElement>('#storyLine')!; n.innerHTML = '<b>MOM:</b> A long line of the family that goes on over two rows, or three.'; n.hidden = false; }); expect(await free()).toEqual([]); await done();
});

for (const [w, h] of [[844, 390], [667, 375], [390, 844]] as const) test(`every maker has buttons for a finger (${w}x${h}): 40 px, inside the page`, async ({ browser }) => {
  const { page, said, done } = await phone(browser, w, h, { bPower: 1, bLearn: { point: 1 } });
  const small = async (n: string) => { await page.waitForTimeout(120); expect(await page.evaluate(() => { const p = document.querySelector<HTMLElement>('#bPanel')!, out: string[] = []; if (p.hidden) return ['no page']; for (const q of p.querySelectorAll<HTMLElement>('button,input,select')) { if (!q.offsetParent) continue; const r = q.getBoundingClientRect(); if (r.width < 39.5 || r.height < 39.5) out.push(`${q.id || q.className} ${Math.round(r.width)}x${Math.round(r.height)}`); if (r.left < -1 || r.right > innerWidth + 1) out.push((q.id || q.className) + ' sticks out'); } return out; }), n).toEqual([]); };
  const tabs = async (n: string) => { for (const t of await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('#bPanel [data-mt]')].map((q) => q.dataset.mt!))) { await tap(page, `#bPanel [data-mt="${t}"]`); await small(n + ' ' + t); } };
  await K(page, (k) => { k.builder.make('medium'); k.builder.makers().start('paint'); }); await small('paint');
  await K(page, (k) => { k.builder.make('medium'); k.builder.makers().start('foemaker'); }); await small('enemy'); await tabs('enemy');
  await K(page, (k) => { k.builder.make('medium'); k.builder.makers().start('powmaker'); }); await small('power-up'); await tabs('power-up');
  await K(page, (k) => { k.builder.make('medium'); const b = k.builder.build(); b.x.boss = k.builder.lab().norm({ name: 'Bo', look: 'b:moose' }); b.x.t.push(['boss', 20, 2, 20, 9]); k.builder.lab().maker(); }); await small('boss'); await tabs('boss');
  await K(page, (k) => { k.builder.make('medium'); k.builder.makers().makersPanel(); }); await small('makers'); await K(page, (k) => k.builder.makers().worldPanel()); await small('world');
  for (const t of ['rules', 'goal', 'story']) { await K(page, (k, q) => k.builder.rules().panel(q), t); await small(t); }
  await K(page, (k) => k.builder.rules().add({ w: { k: 'spot' }, i: { k: 'once' }, d: [{ k: 'say', p: 'MOM', t: 'Hi there' }, { k: 'heart' }] })); await small('one rule'); expect(said).toEqual([]); await done();
});

test('the first Power lesson: the card never says a step that is done already', async ({ browser }) => {
  const { page, done } = await phone(browser, 844, 390); await K(page, (k) => { k.builder.make('short'); k.builder.startLesson('point'); }); await page.waitForTimeout(300);
  const says = () => page.evaluate(() => { const q = (window as Any).__k11.builder, s = q.lesson()[q.state().tour]; const d = document.createElement('div'); d.innerHTML = s.say; return [d.textContent!.trim(), document.querySelector('.btour')?.textContent?.trim() ?? '', document.querySelector('#bPanel')!.textContent!]; });
  const m = await K(page, (k) => k.builder.lesson()[0].mark); await square(page, m[0], m[1]); await page.waitForTimeout(300); const r = await says(); expect(r[1]).toContain('Tiny'); expect(r[2], 'he is tapped already').not.toMatch(/Tap him/); await done();
});

test('Makers in a second level: what he made in his other levels is right there, one tap to use it', async ({ browser }) => {
  const { page, said, done } = await phone(browser, 844, 390, { bPower: 1, bLearn: { point: 1 } });
  await K(page, (k) => { const q = k.builder; q.make('short'); q.makers().start('foemaker'); const b = q.build(); b.x.foes[0].name = 'Zappo'; b.x.pows = [{ id: 'p1', name: 'Magic star', look: 'k:star', does: ['float'], time: 1 }]; b.x.boss = q.lab().norm({ name: 'Boss Bo', look: 'b:moose' }); (document.querySelector('#mkOk') as Any).click(); (document.querySelector('#bDone') as Any).click(); q.make('short'); q.makers().makersPanel(); }); await page.waitForTimeout(250);
  const far = await page.evaluate(() => [...document.querySelectorAll('[data-far]')].map((n) => { const c = n.querySelector('canvas')!, d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data; let dots = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) dots++; return [n.textContent!.trim(), dots > 20]; }));
  for (const n of ['Zappo', 'Magic star', 'Boss Bo']) expect(far.filter((q) => String(q[0]).includes(n) && q[1]), n + ' with a picture').toHaveLength(1);
  await page.evaluate(() => { [...document.querySelectorAll<HTMLElement>('[data-far]')].filter((n) => n.textContent!.includes('Zappo'))[0].click(); }); await page.waitForTimeout(100);
  expect(await K(page, (k) => { const b = k.builder.build(); return [b.x.foes.length, b.x.foes[0].name, k.builder.state().tool]; })).toEqual([1, 'Zappo', 'foe']); await K(page, (k) => k.builder.view(0, 0)); await square(page, 9, 10); expect(await K(page, (k) => k.builder.state().foes)).toBe(1);
  await tap(page, '#bPlay'); await page.waitForTimeout(300); expect(await K(page, (k) => k.foes().length)).toBe(1); expect(said).toEqual([]); await done();
});

test('he beats his own level: Share is on that screen, ◀ Back comes back to it, and there are no golden candles to miss', async ({ browser }) => {
  const { page, said, done } = await phone(browser, 844, 390); await K(page, (k) => { k.builder.make('short'); k.builder.build().goal = [6, 10]; k.freeze(true); }); await tap(page, '#bPlay');
  expect(await seen(page, '#scoreEl'), '"0/3" golden candles that do not exist').toBe(0); await K(page, (k) => { for (let i = 0; i < 90; i++) k.step(1, { right: true }); k.freeze(false); });
  await expect(page.locator('#bShare')).toBeVisible({ timeout: 15_000 }); await tap(page, '#bShare'); await expect(page.locator('#kwBack')).toBeVisible(); await tap(page, '#kwBack'); await expect(page.locator('#bShare')).toBeVisible(); expect(said).toEqual([]); await done();
});

test('the castle of his world: a boss level that is on the map already can move in', async ({ browser }) => {
  const { page, done } = await phone(browser, 844, 390); await K(page, (k) => { const q = k.builder; q.make('short'); q.build().x.t.push(['boss', 40, 2, 20, 9]); q.build().x.boss = q.lab().norm({ look: 'b:moose' }); q.build().name = 'Boss lev'; }); await tap(page, '#bDone');
  await goF(page, 'worlds'); for (const q of ['#kwNew', '#kwAdd', '[data-use]', '#kwMap', '#kwCastle']) { await tap(page, q); await page.waitForTimeout(150); }
  await expect(page.locator('.screen')).not.toContainText('Put a boss in one of your levels'); await expect(page.locator('[data-use]')).toHaveText(/castle/); await tap(page, '[data-use]'); await page.waitForTimeout(150);
  const w = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).myWorlds[0], KEY); expect(w.castle.b).toBeTruthy(); expect(w.lv).toEqual([]); await done();
});

test('a laptop: the wheel scrolls and zooms, the right button erases, Esc opens the menu, and the keys line is the Builder\'s', async ({ browser }) => {
  const { page, said, done } = await phone(browser, 1440, 900, {}, false); await K(page, (k) => k.builder.make('long')); await page.waitForTimeout(250); const st = () => K(page, (k) => k.builder.state());
  await page.mouse.move(700, 450); await page.mouse.wheel(0, 300); await page.waitForTimeout(100); const a = await st(); expect(a.cam).toBeGreaterThan(40); await page.keyboard.down('Control'); await page.mouse.wheel(0, 200); await page.keyboard.up('Control'); await page.waitForTimeout(100); expect((await st()).zoom).toBeLessThan(a.zoom);
  await page.keyboard.down('Control'); await page.mouse.wheel(0, -200); await page.keyboard.up('Control'); await page.waitForTimeout(400); await K(page, (k) => { k.builder.tool('brick'); k.builder.view(0, 0); }); const n = (await st()).tiles;
  const p = await page.evaluate(() => { const s = (window as Any).__k11.builder.state(), r = document.querySelector('#cv')!.getBoundingClientRect(), z = s.zoom * r.width / 432; return [r.left + (12.5 * 16 - s.cam) * z, r.top + (7.5 * 16 - s.camY) * z]; });
  await page.mouse.click(p[0], p[1], { button: 'right' }); expect((await st()).tiles, 'no brick by the right button').toBe(n); await page.mouse.click(p[0], p[1]); expect((await st()).tiles).toBe(n + 1); await page.mouse.click(p[0], p[1], { button: 'right' }); expect((await st()).tiles).toBe(n); expect((await st()).tool).toBe('brick');
  await expect(page.locator('#keys, .keys').first()).toContainText('right button erases'); await page.keyboard.press('Escape'); await expect(page.locator('#menu')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('#menu')).toBeHidden();
  await K(page, (k) => k.builder.view(0, 0)); await tap(page, '#bPlay'); await page.waitForTimeout(300); await expect(page.locator('#keys, .keys').first()).not.toContainText('erases'); expect(said).toEqual([]); await done();
});

for (const [w, h] of [[844, 390], [390, 844]] as const) test(`zoomed in the ground has the light it always has (${w}x${h}): no dark band`, async ({ browser }) => {
  const { page, done } = await phone(browser, w, h); await K(page, (k) => k.builder.make('medium')); await looks(page); await page.waitForTimeout(250);
  const rows = (y: number) => page.evaluate((q) => new Promise<Any>((ok) => { const B = (window as Any).__k11.builder; B.view(200, q); requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.querySelector<HTMLCanvasElement>('#cv')!, s = B.state(), o: Any = {}, d = c.getContext('2d')!.getImageData(Math.round(210 - s.cam), 0, 90, c.height).data; for (let r = 0; r < c.height; r++) { let n = 0; for (let i = r * 360; i < r * 360 + 360; i += 4) n += d[i] + d[i + 1] + d[i + 2]; o[Math.round(r + s.camY)] = n; } ok(o); })); }), y);
  const far = await rows(0); await tap(page, '#bZoomIn'); await page.waitForTimeout(150); const near = await rows(100), k: number[] = [];   /* (the rows of the grid's lines are left out) */
  for (let y = 180; y < 236; y++) if (y % 16 > 1 && far[y] > 1000 && near[y]) k.push(near[y] / far[y]);
  expect(k.length).toBeGreaterThan(20); expect(Math.max(...k) / Math.min(...k)).toBeLessThan(1.12); await done();
});

for (const [w, h] of [[1180, 820], [1024, 768], [820, 1180]] as const) test(`a tablet (${w}x${h}): the level fills the screen, and a tap lands where he taps`, async ({ browser }) => {
  const { page, said, done } = await phone(browser, w, h); await K(page, (k) => k.builder.make('short')); await looks(page); await page.waitForTimeout(250); const r = (await page.locator('#cv').boundingBox())!, b = await buttons(page);
  expect(r.y + r.height).toBeGreaterThan(h - 20); expect(r.height / h).toBeGreaterThan(0.9); expect(b.bad).toEqual([]); await K(page, (k) => k.builder.tool('brick')); await square(page, 5, 8); expect(await brick(page, 5, 8)).toBe(2);
  const c = await page.evaluate(() => { const n = document.querySelector<HTMLCanvasElement>('#cv')!, q = n.getBoundingClientRect(); return n.width / n.height / (q.width / q.height); }); expect(Math.abs(c - 1), 'nothing is squashed').toBeLessThan(0.01); expect(said).toEqual([]); await done();
});

test('the first build: another tool before the bricks are painted brings back "Tap Bricks"', async ({ browser }) => {
  const { page, done } = await phone(browser, 667, 375, { bTour: 0 }); await goF(page, 'work'); await tap(page, '[data-new]'); await page.waitForSelector('[data-tool="brick"]');
  const step = () => K(page, (k) => k.builder.state().tour), say = () => page.evaluate(() => document.body.innerText);
  expect(await step()).toBe(0); await tap(page, '[data-tool="brick"]'); await expect.poll(step).toBe(1); expect(await say()).toContain('Drag your finger');
  await tap(page, '[data-tool="candle"]'); await expect.poll(step).toBe(0); expect(await say()).not.toContain('Drag your finger'); await tap(page, '[data-tool="brick"]'); await expect.poll(step).toBe(1); await done();
});
