import { expect, test, type Page } from '@playwright/test';

/* 2026-12-24, Shad: "It should fit the entire phone screen." and "the entire game fits every screen it's on." Family Brawl and Family Kart fill the screen like the
   levels do (fill-screen.spec.ts): the whole old 432 by 240 picture stays on the screen, under the top bar, and more of the arena or the road is drawn around it.
   Nothing is stretched, no fighter at his place and not the player's own kart is under a button or the bar, and a fight or a race with the same buttons ends the same. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Win = Window & { __k11: any; KinanLevels?: { ready: boolean }; go: (n: number) => void; seed: (n: number) => void }; // eslint-disable-line @typescript-eslint/no-explicit-any
type Notch = { top: number; right: number; bottom: number; left: number };
const SCREENS: [string, number, number, Notch?][] = [['iPhone 15 Pro Max', 932, 430], ['iPhone 15 Pro Max with its notch', 932, 430, { top: 0, right: 59, bottom: 21, left: 59 }], ['a phone in an app\'s viewer', 932, 352],
  ['iPhone SE', 667, 375], ['iPad Air', 1180, 820], ['laptop', 1366, 768], ['ultra wide', 1920, 800], ['phone upright', 430, 932], ['phone upright with its notch', 430, 932, { top: 59, right: 0, bottom: 34, left: 0 }], ['tablet upright', 820, 1180]];
const FAMILY = ['kinan', 'shad', 'chenoa', 'mom', 'dad'];
test.setTimeout(180_000);

async function open(page: Page) {
  await page.addInitScript(() => {
    for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify({ unlocked: 200, beaten: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], won: true, introSeen: true, portraitOk: true, tough: 'medium', toughSet: true }));
    const w = window as unknown as Win;
    w.go = (n) => { w.__k11.freeze(false); w.__k11.step(n); w.__k11.freeze(true); };   /* (only these steps move the game, however busy the machine is) */
    w.seed = (s) => { Math.random = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  });
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
}
async function size(page: Page, w: number, h: number, notch?: Notch) {
  await page.setViewportSize({ width: w, height: h });
  if (page.context().browser()?.browserType().name() === 'chromium') {   /* (only Chrome can pretend to have a notch; Firefox and Safari's engine check the same sizes without one) */
    const c = await page.context().newCDPSession(page); await c.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: notch || {} } as never); await c.detach();
  }
  await page.waitForTimeout(200);
}
const frames = (page: Page) => page.evaluate(() => new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q))));
/* (Family Brawl on a phone held sideways, 2026-12-25: only MENU stands up there, and the fighters' bars end before it instead of under it)
   what is wrong with the picture: not the whole window, stretched, dark somewhere, the old window not whole under the bar, something to scroll */
const picture = (page: Page) => page.evaluate(() => {
  const bad: string[] = [], c = document.querySelector('#cv') as HTMLCanvasElement, s = document.querySelector('#stage')!.getBoundingClientRect(), b = c.getBoundingClientRect(), hud = document.querySelector('.hud')!.getBoundingClientRect();
  const F = (window as unknown as Win).__k11.fit(), k = Math.min(b.width / c.width, b.height / c.height), x = c.getContext('2d')!;
  for (const [n, r] of [['stage', s], ['picture', b]] as [string, DOMRect][]) if (Math.abs(r.x) > 1 || Math.abs(r.y) > 1 || Math.abs(r.width - innerWidth) > 1 || Math.abs(r.height - innerHeight) > 1) bad.push(`the ${n} is ${r.x} ${r.y} ${r.width} ${r.height}`);
  if (b.width - c.width * k > innerWidth * 0.015 || b.height - c.height * k > innerHeight * 0.015) bad.push(`dark edges: ${c.width} x ${c.height}`);
  const lit = (px: number, py: number) => { const d = x.getImageData(px, py, 1, 1).data; return d[3] === 255 && d[0] + d[1] + d[2] > 12; };
  for (const [px, py] of [[2, F.top + 60], [c.width - 3, F.top + 60], [2, c.height - 3], [c.width - 3, c.height - 3], [c.width >> 1, c.height >> 1], [c.width >> 1, 1]]) if (!lit(px, py)) bad.push(`nothing painted at ${px} ${py}`);
  if (F.w !== c.width || F.h !== c.height || F.x < 0 || F.y < F.top || F.x + 432 > F.w || F.y + 239 > F.h || (hud.left > innerWidth / 2 ? (F.w - F.right) * k > hud.left + 1 || F.left * k > innerWidth * 0.1 : F.top * k < hud.bottom - 1)) bad.push('the old window is not whole: ' + JSON.stringify(F) + ' the bar ends at ' + hud.bottom / k);
  if (hud.left < 0 || hud.right > innerWidth + 1 || hud.top < 0) bad.push('the bar is off the screen');
  if (document.documentElement.scrollWidth > innerWidth + 1 || document.documentElement.scrollHeight > innerHeight + 1) bad.push('the page scrolls');
  for (const e of document.querySelectorAll('#pad button')) { const r = e.getBoundingClientRect(); if (r.width && (r.left < 0 || r.right > innerWidth + 0.5 || r.top < hud.bottom || r.bottom > innerHeight + 0.5 || (e as HTMLElement).scrollWidth > (e as HTMLElement).clientWidth + 1)) bad.push(`button ${e.textContent} is off the screen or on the bar, or its word is cut off`); }
  return bad;
});
/* boxes of the picture (left, top, right, bottom in picture pixels) that a button or the bar lies on */
const covered = (page: Page, boxes: [string, number, number, number, number][]) => page.evaluate((B) => {
  const c = document.querySelector('#cv') as HTMLCanvasElement, b = c.getBoundingClientRect(), k = Math.min(b.width / c.width, b.height / c.height), dx = (b.width - c.width * k) / 2, dy = (b.height - c.height * k) / 2, bad: string[] = [];
  for (const [n, l, t, r, m] of B) {
    if (l < 0 || t < 0 || r > c.width || m > c.height) bad.push(n + ' is out of the picture');
    for (const e of document.querySelectorAll('#pad button, .hud')) { const q = e.getBoundingClientRect(); if (q.width && l * k + dx < q.right && r * k + dx > q.left && t * k + dy < q.bottom && m * k + dy > q.top) bad.push(`${n} is under ${(e as HTMLElement).dataset.k || 'the bar'}`); }
  }
  return bad;
}, boxes);

test('Family Brawl fills every screen; he himself and the rival beside him are never under a button or the bar', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  for (const [name, w, h, notch] of SCREENS) {
    await size(page, w, h, notch);
    for (const arena of [3, 5, 9, 12]) {
      const at = await page.evaluate(({ who, a }) => {
        const k = (window as unknown as Win).__k11; k.freeze(false); k.smash.start({ arena: a, players: who.map((p) => ({ who: p, cpu: false })), speed: 'fast' }); (window as unknown as Win).go(60); k.drawOnce();
        const S = k.smash.state(), F = k.fit(), C = k.smash.eye() || S.cam;   /* (the eye: where the picture looks from; on most screens it stands closer than the camera of the rules) */
        return S.fighters.map((f: { name: string; x: number; y: number }) => [f.name, F.x + (f.x - C.left) * C.z, F.y + (f.y - C.top) * C.z, F.x + (f.x + 12 - C.left) * C.z, F.y + (f.y + 18 - C.top) * C.z]);
      }, { who: FAMILY, a: arena });
      await frames(page);
      expect(await picture(page), `${name}, arena ${arena}`).toEqual([]);
      if (name !== 'iPhone SE') {   /* he himself is never under anything; the others are never under the bar (at the countdown the shoes of the last of five may touch a button, and who is outside the picture has an arrow) */
        const all = at as [string, number, number, number, number][]; expect(await covered(page, all.slice(0, 1)), `${name}, arena ${arena}`).toEqual([]);
        expect((await covered(page, all.slice(1))).filter((q) => /the bar$/.test(q)), `${name}, arena ${arena}`).toEqual([]);
      }
      if (arena === 5 && name !== 'iPhone SE') for (const [end, x, by] of [['left', 129, 40], ['right', 482, -40]] as [string, number, number][]) {   /* the widest floor: he stands at its very end, a rival beside him */
        const ends = await page.evaluate(([end, x, by]) => {
          const k = (window as unknown as Win).__k11; k.freeze(false); k.smash.start({ arena: 5, players: [{ who: 'kinan' }, { who: 'chenoa' }], speed: 'fast' }); (window as unknown as Win).go(200);
          k.smash.tweak(0, { x: Number(x), y: 158, vx: 0 }); k.smash.tweak(1, { x: Number(x) + Number(by), y: 158, vx: 0 }); (window as unknown as Win).go(120); k.drawOnce(); const S = k.smash.state(), F = k.fit(), C = k.smash.eye() || S.cam;
          return S.fighters.map((f: { name: string; x: number; y: number }) => [`${f.name} at the ${end} end of the floor`, F.x + (f.x - C.left) * C.z, F.y + (f.y - C.top) * C.z, F.x + (f.x + 12 - C.left) * C.z, F.y + (f.y + 18 - C.top) * C.z]);
        }, [end, x, by]);
        expect(await covered(page, ends as [string, number, number, number, number][]), name).toEqual([]);
      }
      const bar = await page.evaluate(() => { const F = (window as unknown as Win).__k11.fit(), t = document.querySelector('#toast') as HTMLElement, c = document.querySelector('#cv')!.getBoundingClientRect(); return t.hidden ? 0 : t.getBoundingClientRect().top - (F.top + 30) * c.height / F.h; });
      expect(bar, `${name}: a message does not lie on the fighters' bar`).toBeGreaterThanOrEqual(0);
    }
  }
  expect(errors).toEqual([]);
});

test('Family Kart fills every screen; your own kart is never under a button or the bar', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  for (const [name, w, h, notch] of SCREENS) {
    await size(page, w, h, notch);
    for (const track of [0, 3, 5]) {
      await page.evaluate((t) => { const k = (window as unknown as Win).__k11; k.freeze(false); k.kart.cpuRace('kinan', t); k.kart.autopilot(true); (window as unknown as Win).go(420); }, track);
      await frames(page);
      expect(await picture(page), `${name}, track ${track}`).toEqual([]);
      const F = await page.evaluate(() => (window as unknown as Win).__k11.fit());
      expect(await covered(page, [['the kart', F.w / 2 - 34, F.y + 130, F.w / 2 + 34, F.y + 208], ['the lap', 8, F.top + 6, 60, F.top + 34], ['the item box', F.w / 2 - 17, F.top + 4, F.w / 2 + 17, F.top + 38]]), `${name}, track ${track}`).toEqual([]);
    }
  }
  await page.evaluate(() => (window as unknown as Win).__k11.kart.autopilot(false)); expect(errors).toEqual([]);
});

test('the same buttons give the same fight and the same race on every screen', async ({ page }) => {
  await open(page); const seen: string[][] = [];
  for (const [w, h] of [[932, 430], [430, 932], [1180, 820]]) {
    await size(page, w, h); await page.goto('about:blank'); await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);   /* (a fresh page each time: every run starts from the same point) */
    seen.push(await page.evaluate((who) => {
      const win = window as unknown as Win, k = win.__k11, out: string[] = [];
      for (const [a, speed] of [[3, 'normal'], [12, 'fast']] as [number, string][]) {
        k.freeze(false); k.smash.start({ arena: a, players: who.map((p, i) => ({ who: p, cpu: i > 0 })), speed, level: 'hard' }); win.seed(77 + a); k.smash.autopilot(true);
        for (let q = 0; q < 6; q++) { win.go(200); const S = k.smash.state(); out.push(JSON.stringify([S.fighters.map((f: { x: number; y: number; dmg: number; stocks: number }) => [f.x, f.y, f.dmg, f.stocks]), S.cam, S.shots, S.drops])); }
        k.smash.autopilot(false);
      }
      k.freeze(false); k.kart.cpuRace('kinan', 3); win.seed(5); k.kart.autopilot(true);
      for (let q = 0; q < 6; q++) { win.go(200); out.push(JSON.stringify(k.kart.state().karts.map((c: { x: number; y: number; a: number; v: number; place: number; item: string }) => [c.x, c.y, c.a, c.v, c.place, c.item]))); }
      k.kart.autopilot(false); return out;
    }, FAMILY));
  }
  expect(new Set(seen[0]).size, 'the fight and the race really go on').toBeGreaterThan(12);
  for (const s of seen) expect(s).toEqual(seen[0]);
});

test('turned while it is on, left for the menu, and a level after it: every picture fits', async ({ page }) => {
  await open(page); await size(page, 932, 430);
  for (const game of ['smash', 'kart']) {
    await page.evaluate((g) => { const k = (window as unknown as Win).__k11; k.freeze(false); if (g === 'smash') k.smash.start({ arena: 4, players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); else k.kart.cpuRace('kinan', 1); }, game);
    for (const [w, h] of [[932, 430], [430, 932], [820, 1180], [1180, 820], [932, 430]]) { await size(page, w, h); await frames(page); expect(await picture(page), `${game} turned to ${w} x ${h}`).toEqual([]); }
    await page.evaluate((g) => { const k = (window as unknown as Win).__k11; if (g === 'smash') k.smash.menu(); else k.kart.menu(); }, game);
    await expect(page.locator('#stage')).toBeHidden(); expect(await page.evaluate(() => document.documentElement.classList.contains('fill'))).toBe(false);
    const cv = await page.evaluate(async () => { const k = (window as unknown as Win).__k11; await k.playLevel('1-1'); await new Promise((q) => setTimeout(q, 400)); const c = document.querySelector('#cv') as HTMLCanvasElement; return [c.width, c.height, k.fit().x, k.fit().y]; });
    expect(cv.slice(2), 'a level after it is laid out as a level').toEqual([0, 0]);
    expect(cv[1], 'as high as a level is, or a little more where the buttons lie on the picture').toBeGreaterThanOrEqual(240); expect(cv[1]).toBeLessThanOrEqual(276); expect(Math.abs(cv[0] - cv[1] * 932 / 430)).toBeLessThanOrEqual(2);
  }
});

test('a laptop with a touchscreen, or a tablet with a trackpad: the first finger brings the buttons, and the picture makes room for them', async ({ browser }) => {
  test.setTimeout(120_000);
  for (const [w, h] of [[1366, 768], [1366, 560], [1180, 820], [820, 1180]]) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: false, isMobile: false, serviceWorkers: 'block' }), page = await c.newPage();   /* (it says it has a mouse) */
    for (const game of ['smash', 'kart']) {
      await open(page);
      await page.evaluate((g) => {
        const k = (window as unknown as Win).__k11;
        if (g === 'kart') { k.kart.cpuRace('kinan', 3); (window as unknown as Win).go(60); return; }
        k.smash.start({ arena: 5, players: [{ who: 'kinan' }, { who: 'chenoa' }], speed: 'fast' }); (window as unknown as Win).go(200);
        k.smash.tweak(0, { x: 129, y: 158, vx: 0 }); k.smash.tweak(1, { x: 482, y: 158, vx: 0 }); (window as unknown as Win).go(120);
      }, game);
      await frames(page); await expect(page.locator('#pad'), 'keys: no buttons').toBeHidden(); expect(await picture(page), `${game} ${w} x ${h}, keys`).toEqual([]);
      await page.evaluate(() => document.querySelector('#cv')!.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch', pointerId: 9 })));
      await frames(page); await expect(page.locator('#pad')).toBeVisible(); expect(await picture(page), `${game} ${w} x ${h}, a finger`).toEqual([]);
      const boxes = await page.evaluate((g) => {
        const k = (window as unknown as Win).__k11, F = k.fit(); if (g === 'kart') return [['the kart', F.w / 2 - 34, F.y + 130, F.w / 2 + 34, F.y + 208]];
        const S = k.smash.state(), C = S.cam; return S.fighters.map((f: { name: string; x: number; y: number }) => [f.name, F.x + (f.x - C.left) * C.z, F.y + (f.y - C.top) * C.z, F.x + (f.x + 12 - C.left) * C.z, F.y + (f.y + 18 - C.top) * C.z]);
      }, game);
      expect(await covered(page, boxes as [string, number, number, number, number][]), `${game} ${w} x ${h}, a finger`).toEqual([]);
      const same = await page.evaluate(() => { const k = (window as unknown as Win).__k11, a = JSON.stringify(k.fit()); window.dispatchEvent(new Event('resize')); return [a, JSON.stringify(k.fit())]; });
      expect(same[0], 'laid out anew the moment the buttons came').toBe(same[1]);
    }
    await c.close();
  }
});
