import { test, expect } from '@playwright/test';

/* What a careful read-through of the New Year's Eve special found on 2026-12-25, so that none of it comes back */

const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Any = any;   // eslint-disable-line @typescript-eslint/no-explicit-any

test.setTimeout(180_000);
test.beforeEach(async ({ page }) => {
  await page.goto(URL);
  await page.waitForFunction(() => !!(window as Any).__nye && !!(window as Any).__k11 && !!(window as Any).KinanLevels?.ready);
});

test('a game controller moves the big zipper and chooses the way of the spark', async ({ page }) => {
  const r = await page.evaluate(async () => {
    const w = window as Any, K = w.__k11, N = w.__nye, toy = (k: string, n: number) => N.L().tw.t4.filter((t: Any) => t.k === k)[n];
    const pad = { axes: [1, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false })) };
    navigator.getGamepads = () => [pad as Any];
    N.tough('medium'); await K.playLevel('ny-4'); K.step(5, {}); K.storyStop(); K.clearFoes();
    const t = toy('zip', 0), m = t.z[0].m; K.place(m.x + 15, m.y - 20); let far = 0; for (let i = 0; i < 150; i++) { K.step(1, {}); far = Math.max(far, t.z[0].s); }
    pad.axes[0] = 0; pad.buttons[0].pressed = true;
    await K.playLevel('ny-6'); K.step(5, {}); K.storyStop(); K.clearFoes(); const q = toy('spark', 2), way: string[] = []; let last: Any = null;
    K.place(q.x + 8 * 16, q.y - 32); for (let i = 0; i < 900; i++) { K.step(1, {}); N.P().inv = 60; if (q.on && q.on.w !== last) { last = q.on.w; way.push(last.a + last.b); } if (!q.on && way.length) break; }
    navigator.getGamepads = () => []; return { far, way };
  });
  expect(r.far, 'the zipper goes all the way with the stick').toBeGreaterThan(10);
  expect(r.way.length).toBeGreaterThan(1); expect(r.way.join(' '), 'HOLD JUMP is heard: never the cut wire').not.toContain('x');
});

test('he may stand on the rubber duck as long as he likes', async ({ page }) => {
  const x = await page.evaluate(async () => {
    const w = window as Any, K = w.__k11, N = w.__nye; await K.playLevel('ny-3'); K.step(5, {}); K.storyStop(); K.clearFoes();
    const t = N.L().tw.t4.filter((q: Any) => q.k === 'wave')[1], P = N.P(); K.place(t.pad.x + 30, t.pad.y - 20); let best = -1e9;
    for (let i = 0; i < 1100; i++) { P.inv = 60; for (const s of t.small) s.hit = 1; K.step(1, {}); best = Math.max(best, P.x); } return { best, end: P.x };
  });
  expect(x.end, 'never pulled back to the start').toBeGreaterThan(x.best - 40);
});

test('a film ends when another screen opens, and leaves the keys alone', async ({ page }) => {
  const r = await page.evaluate(async () => {
    const w = window as Any, K = w.__k11, N = w.__nye; N.set({ open: 1 }); void N.film('ending'); N.filmStep(1); const on = !!N.filmState(); await K.playLevel('1-1'); return { on, after: !!N.filmState(), level: N.L().levelId };
  });
  expect(r).toEqual({ on: true, after: false, level: '1-1' });
});

test('an ending that was cut short by closing the page comes back', async ({ page }) => {
  const r = await page.evaluate(() => { const w = window as Any, N = w.__nye; N.set({ open: 1, 'ny-1': 1, 'ny-2': 1, 'ny-3': 1, 'ny-4': 1, 'ny-5': 1, 'ny-6': 1, at: 5 }); N.screen({}); return N.filmState() && N.filmState().name; });
  expect(r).toBe('ending');
  await page.keyboard.press('Escape');
  await expect(page.locator('#nyeFilms')).toBeVisible();
  expect(await page.evaluate(() => (window as Any).__nye.save().end)).toBe(1);
});

test('nobody comes at him while he is still reading at the start', async ({ page }) => {
  const lost = await page.evaluate(async () => {
    const w = window as Any, K = w.__k11, N = w.__nye, out: string[] = []; N.tough('hard');
    for (let i = 1; i <= 8; i++) { await K.playLevel('ny-' + i); const hp = N.P().hp; for (let f = 0; f < 1500; f++) K.step(1, {}); if (N.P().hp < hp || N.P().dead) out.push('ny-' + i); } return out;
  });
  expect(lost).toEqual([]);
});

test.describe('a phone held sideways', () => {
  test.use({ viewport: { width: 844, height: 390 }, hasTouch: true });
  test('the ground sits above the buttons, and a thumb that stays on the arrow counts again after Glitchy asked', async ({ page }) => {
    await page.evaluate(async () => { const w = window as Any, K = w.__k11; w.__nye.tough('easy'); await K.playLevel('ny-1'); });
    const press = () => page.evaluate(() => {
      const b = document.querySelector('#pad .dpad [data-k="right"]') as HTMLElement, r = b.getBoundingClientRect();
      b.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 7, pointerType: 'touch', bubbles: true, cancelable: true, clientX: r.left + r.width * 0.6, clientY: r.top + r.height / 2 }));
    });
    await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 6, pointerType: 'touch' }))); await page.waitForTimeout(300); await press();
    await page.waitForFunction(() => (window as Any).__nye.lift() > 25, null, { timeout: 15_000 });
    await page.waitForFunction(() => !(document.getElementById('glitchyAsk') as HTMLElement).hidden, null, { timeout: 90_000 });
    await page.waitForTimeout(500); const x0 = await page.evaluate(() => (window as Any).__nye.P().x);
    await page.evaluate(() => (document.getElementById('glitchyNo') as HTMLElement).click());
    await page.waitForFunction((x) => Math.abs((window as Any).__nye.P().x - x) > 12, x0, { timeout: 8_000 });
  });
});

for (const tough of ['easy', 'medium', 'hard']) test(`the pop-up book on ${tough}: a second hop on the page does not put the fresh lava out`, async ({ page }) => {
  await page.goto(`http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`);
  await page.waitForFunction(() => !!(window as any).__k11 && !!(window as any).__nye && (window as any).KinanLevels?.ready);
  const r = await page.evaluate((t) => {
    const w = window as any, k = w.__k11, none = { left: false, right: false, jump: false }; w.__nye.tough(t); k.playLevel('ny-5'); k.storyStop(); k.clearFoes(); k.step(3, none);
    const G = k.petWorld(), book = G.L.tw.t4.find((q: any) => q.k === 'book' && q.bal), P = G.P; k.teleport(book.tab.x + 10); k.step(2, none);
    P.x = book.tab.x + book.tab.w / 2 - P.w / 2; P.y = book.tab.y - P.h - 2; P.vx = 0; k.step(20, none); book.said.balloon = 1;
    const hop = () => { k.step(1, { ...none, jump: true, tapJump: true }); k.step(5, { ...none, jump: true }); for (let i = 0; i < 90; i++) { k.step(1, none); if (P.onGround && i > 8) break; } k.step(18, none); };
    hop(); const called = book.lw > 0 || book.lv > 0; for (let i = 0; i < 200 && !book.lv; i++) k.step(1, none);
    const up = book.lv, seen: number[] = []; for (let i = 0; i < 3; i++) { hop(); seen.push(book.lv); } return { called, up, seen, onPage: P.rideM === book.tab };
  }, tough);
  expect(r.called).toBe(true); expect(r.up).toBeGreaterThan(400); expect(r.onPage).toBe(true); expect(r.seen[0], JSON.stringify(r)).toBeGreaterThan(0); expect(r.seen[0]).toBeLessThan(r.up);
});
