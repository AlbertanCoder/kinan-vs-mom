import { expect, test, type Browser, type Page } from '@playwright/test';

/* 2026-12-25, a play-test of Worlds 1 to 15 on a phone: at the top of a ladder ▶ dropped him down again half of the time, the thumb that had run for eleven worlds did nothing in
   World 12, "LADDER! Hold ▲" was tiny and gone in a second, a boss's bar, hint and talk box covered two fifths of the picture, creatures got lost in the painted places,
   and PLAY and MENU stood in the opening's flight over the map. */
const GAME = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;
const SAVE = { unlocked: 165, beaten: Array.from({ length: 60 }, (_, i) => i + 1), levelsBeaten: { '1-1': 1 }, introSeen: true, portraitOk: true, tough: 'medium', toughSet: true };
test.setTimeout(180_000);
async function device(browser: Browser, w: number, h: number, touch = true, save: Record<string, unknown> = {}): Promise<{ page: Page; done: () => Promise<void> }> {
  const cx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1, serviceWorkers: 'block' }), page = await cx.newPage(), errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', JSON.stringify(s)); }, { ...SAVE, ...save });
  await page.goto(GAME); await page.waitForFunction(() => !!(window as Any).__k11 && !!(window as Any).KinanLevels?.ready);
  return { page, done: async () => { expect(errors).toEqual([]); await cx.close(); } };
}
const go = async (page: Page, id: string) => { await page.evaluate((q) => { const k = (window as Any).__k11; k.playLevel(q); k.godMode(true); k.step(2, {}); }, id); await page.waitForTimeout(400); await page.evaluate(() => (window as Any).__k11.storyStop()); };

test('Worlds 12 to 15: at the top of a ladder he lets go of ▲ and presses the way he wants to go, and he is up there', async ({ browser }) => {
  const { page, done } = await device(browser, 844, 390);
  for (const [id, x] of [['14-2', 1328], ['12-2', 2992], ['15-3', 2608], ['15-6', 944]] as const) {
    await go(page, id);
    const r = await page.evaluate((at) => {
      const k = (window as Any).__k11, L = k.petWorld().L, P = k.petWorld().P, C = L.s2.climbs.find((c: Any) => c.x === at), Z = { up: false, jump: false, left: false, right: false, down: false }; let tries = 0; const fell: string[] = [];
      for (let hold = 41; hold <= 176; hold += 5) {
        k.clearFoes(); k.place(C.x + 2, C.bot - 16); k.step(4, Z); k.step(hold, { ...Z, up: true }); const top = P.y + P.h - C.top; k.step(1, Z); if (top >= 26) continue;
        let ok = false; for (let i = 0; i < 70; i++) { k.step(1, { ...Z, right: true }); if (P.onGround && P.y + P.h <= C.top + 2 && P.x > C.x + 10) ok = true; }
        tries++; if (!ok) fell.push(`${hold} frames up, ${Math.round(top)} under the top`);
      }
      k.step(1, Z); return { tries, fell };
    }, x);
    expect(r.tries, id).toBeGreaterThan(8); expect(r.fell, `${id}: he slid down again`).toEqual([]);
  }
  await done();
});

test('the thumb that runs in World 11 runs in World 12, at the very same place', async ({ browser }) => {
  for (const [w, h, x, y] of [[844, 390, 161, 333], [667, 375, 150, 325], [390, 844, 160, 790]] as const) {
    const { page, done } = await device(browser, w, h), cdp = await page.context().newCDPSession(page);
    for (const id of ['11-1', '12-1', '15-1']) {
      await go(page, id); const at = () => page.evaluate(() => (window as Any).__k11.petWorld().P.x as number), x0 = await at();
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] }); await page.waitForTimeout(900);
      const held = await page.evaluate(() => document.querySelector('#pad [data-k="right"]')!.classList.contains('held')); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      expect(held, `${w} x ${h}, ${id}: ▶ is down under the thumb`).toBe(true); expect(await at() - x0, `${w} x ${h}, ${id}: and he runs`).toBeGreaterThan(25);
    }
    await done();
  }
});

test('how a ladder is climbed stands in the message box, long enough to read, three times; a place\'s name does not wipe it away', async ({ browser }) => {
  const { page, done } = await device(browser, 844, 390);
  for (let n = 0; n < 4; n++) {
    await go(page, '12-2');
    const r = await page.evaluate(async () => {
      const k = (window as Any).__k11, C = k.petWorld().L.s2.climbs.find((c: Any) => c.x === 2992), t = document.querySelector('#toast') as HTMLElement; k.clearFoes(); k.place(C.x + 2, C.bot - 18); k.step(8, { right: false, up: false });
      const first = t.hidden ? '' : t.textContent, px = parseFloat(getComputedStyle(t).fontSize); await new Promise((q) => setTimeout(q, 2200)); return { first, px, later: t.hidden ? '' : t.textContent };
    }); await page.waitForTimeout(1600);
    if (n < 3) { expect(r.first).toContain('LADDER! Hold ▲ to climb'); expect(r.later, 'still there after two seconds').toBe(r.first); expect(r.px).toBeGreaterThanOrEqual(14); } else expect(r.first).not.toContain('LADDER!');
  }
  await done();
  const pc = await device(browser, 1366, 768, false); await go(pc.page, '12-3'); expect(await pc.page.locator('#keys').textContent()).toContain('↑ ↓ climb'); await go(pc.page, '1-1'); expect(await pc.page.locator('#keys').textContent()).not.toContain('climb'); await pc.done();
});

test('a boss\'s long hint on a sideways phone: the words leave the fight free', async ({ browser }) => {
  const { page, done } = await device(browser, 844, 390);
  for (const id of ['8-castle', '9-castle', '10-castle', '11-fort']) {   /* (7-castle left the list on 2026-12-25: its hint is short now) */
    await go(page, id);
    const r = await page.evaluate(async () => {
      const k = (window as Any).__k11, A = k.petWorld().L.arena; k.clearFoes(); k.place((A.gateL - 1) * 16, A.floorY - 20); for (let i = 0; i < 160 && A.state !== 'fight'; i++) k.step(1, { right: true }); k.step(20, { right: false }); await new Promise((q) => setTimeout(q, 500));
      const t = document.querySelector('#toast')!.getBoundingClientRect(), hud = document.querySelector('.hud')!.getBoundingClientRect(), bar = getComputedStyle(document.querySelector('.bossbar')!).visibility;
      return { state: A.state, words: (document.querySelector('#toast') as HTMLElement).textContent!.length, low: t.bottom / innerHeight, under: t.top - hud.bottom, bar };
    });
    expect(r.state, id).toBe('fight'); expect(r.words, id).toBeGreaterThan(110); expect(r.bar, `${id}: his name bar waits`).toBe('hidden'); expect(r.under, `${id}: not under the top bar`).toBeGreaterThanOrEqual(-1); expect(r.low, `${id}: how far down the words reach`).toBeLessThan(0.34);
  }
  await done();
});

test('LEVEL CLEAR says what he did well and what is still hidden', async ({ browser }) => {
  const { page, done } = await device(browser, 844, 390); await go(page, '1-4');
  const said = await page.evaluate(() => { const k = (window as Any).__k11, L = k.petWorld().L; k.clearFoes(); k.place(L.goal.x - 30, L.goal.y - 4); for (let i = 0; i < 90 && !L.cleared; i++) k.step(1, { right: true }); k.step(1, { right: false }); return (document.querySelector('#toast') as HTMLElement).textContent; });
  expect(said).toContain('LEVEL CLEAR!'); expect(said).toContain('The golden candle is still hiding here!'); expect(said).toContain('Not hurt once!'); expect(said).not.toMatch(/\b1 candles/); await done();
});

test('a creature is a cut-out in the new look: a cream edge runs round it, and the original look has none', async ({ browser }) => {
  const { page, done } = await device(browser, 844, 390);
  const edge = async (look: number) => {
    await page.evaluate((n) => { localStorage.setItem('kinan-look', JSON.stringify(n)); }, look); await page.reload(); await page.waitForFunction(() => !!(window as Any).__k11 && !!(window as Any).KinanLevels?.ready); await go(page, '1-1'); await page.waitForTimeout(700);
    return page.evaluate(async () => {   /* the cream dots next to the first creature he sees */
      const k = (window as Any).__k11, W = k.petWorld(), f = W.foes.find((q: Any) => q.alive); if (!f) return -1; k.place(f.x - 90, f.y); k.step(3, { right: false }); k.freeze(true); await new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q)));
      const c = document.querySelector('#cv') as HTMLCanvasElement, x = c.getContext('2d')!, cam = k.padView ? k.padView().cam : k.petWorld().camX, up = k.padView ? k.padView().y : 0, d = x.getImageData(Math.round(f.x - cam) - 6, Math.round(f.y + up) - 6, f.w + 12, f.h + 12).data; let n = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 255) < 14 && Math.abs(d[i + 1] - 243) < 14 && Math.abs(d[i + 2] - 214) < 18) n++; k.freeze(false); return n;
    });
  };
  const on = await edge(1), off = await edge(0); expect(on).toBeGreaterThan(14); expect(on).toBeGreaterThan(off + 10); await done();
});

test('the opening\'s flight over the map: only the map, the words and SKIP', async ({ browser }) => {
  const { page, done } = await device(browser, 844, 390);
  await page.evaluate(() => { const w = window as Any; w.__k11.worldMap(); }); await page.waitForTimeout(1500);
  const seen = () => page.evaluate(() => ['#owPlay', '#owJump', '#menuBtn'].map((q) => { const e = document.querySelector(q); return !!e && getComputedStyle(e).visibility !== 'hidden' && e.getBoundingClientRect().width > 0; }));
  expect(await seen()).toEqual([true, true, true]);
  await page.evaluate(() => { const c = document.querySelector('.cut') as HTMLElement; c.classList.add('onmap'); c.hidden = false; }); expect(await seen()).toEqual([false, false, false]);
  await page.evaluate(() => { const c = document.querySelector('.cut') as HTMLElement; c.classList.remove('onmap'); c.hidden = true; }); expect(await seen()).toEqual([true, true, true]); await done();
});
