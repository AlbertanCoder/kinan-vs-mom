/* Family Kart and Family Brawl, the round of 2026-12-26 (docs/KART-BRAWL-65.md): what was wrong stays right */
import { expect, test, type Page } from '@playwright/test';
type Any = any;
const PORT = process.env.KVM_PORT || '4173', URL_ = `http://127.0.0.1:${PORT}/index.html?devtools=1`;
const open = async (page: Page, save?: Any) => { await page.goto(URL_); await page.waitForFunction(() => !!(window as Any).__k11?.kart); if (save) { await page.evaluate((s) => localStorage.setItem('kinan-remaster-v1', JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}'), s))), save); await page.reload(); await page.waitForFunction(() => !!(window as Any).__k11?.kart); } };

test.describe('with thumbs', () => {
  test.use({ hasTouch: true, viewport: { width: 844, height: 390 } });
  test('the ride goes by itself, the GAS button makes room for HOP, and both can be had back', async ({ page }) => {
    await open(page);
    const v = () => page.evaluate(() => { const k = (window as Any).__k11; k.freeze(true); k.kart.start({ track: 0, players: [{ who: 'kinan' }] }); k.step(330, {}); const r = k.kart.state().karts[0].v; return [r, getComputedStyle(document.querySelector('#pad .gasb')!).display, (document.querySelector('#pad .jump') as HTMLElement).getBoundingClientRect().width]; });
    const touch = await page.evaluate(() => matchMedia('(pointer: coarse)').matches); test.skip(!touch, 'this browser says it has a mouse');
    const a = await v(); expect(a[0]).toBeGreaterThan(1.5); expect(a[1]).toBe('none'); expect(a[2]).toBeGreaterThan(68);
    await page.evaluate(() => { const k = (window as Any).__k11; k.freeze(false); k.kart.menu(); }); await page.locator('#kRace').click(); await expect(page.locator('#kGas')).toContainText('ON'); await page.locator('#kGas').click(); await expect(page.locator('#kGas')).toContainText('OFF');
    const b = await v(); expect(b[0]).toBeLessThan(0.2); expect(b[1]).not.toBe('none');
  });
});

test('eighteen tracks: three places of the rally are open for everybody, home on one opens the next, and it stays a family race', async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message));
  await open(page); await page.evaluate(async () => { const K = (window as Any).__k11.kart, M = await K.lap(); M.S().race[5] = { place: 1, t: 4000, ok: 1 }; K.menu(); }); await page.locator('#kRace').click();
  await expect.poll(() => page.locator('.arenabtn[data-track^="lap:"]').count()).toBe(12);
  expect(await page.evaluate(() => [...document.querySelectorAll('.arenabtn[data-track^="lap:"]:not([disabled])')].map((b) => (b as HTMLElement).dataset.track))).toEqual(['lap:1', 'lap:2', 'lap:3', 'lap:5']); await expect(page.locator('.arenabtn[data-track="lap:4"] .plock')).toContainText('Finish'); await page.locator('#partyShut').click(); await expect(page.locator('.arenabtn[data-track="lap:4"]')).toBeVisible();   /* (what is still locked has a page of its own) */
  await page.evaluate(() => { const k = (window as Any).__k11, K = k.kart; k.freeze(true); K.cpuRace('kinan', 'lap:5'); K.autopilot(true); let g = 0; while (g++ < 700 && K.state() && K.state().endT >= 0) k.step(20, {}); k.freeze(false); });
  await expect(page.locator('.overwrap .eyebrow')).toContainText(/Family Kart.*Mall/, { timeout: 15000 }); expect(await page.evaluate(() => JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}').kartBest?.['lap:5']?.place)).toBeGreaterThan(0);
  /* the last race of the story, as a family race: three whole laps, nothing breaks down */
  const quit = await page.evaluate(() => { const k = (window as Any).__k11, K = k.kart; let q = 0, g = 0; k.freeze(true); K.cpuRace('kinan', 'lap:12'); K.autopilot(true); while (g++ < 700 && K.state() && K.state().endT >= 0) { k.step(20, {}); const R = K.raw(); if (R && (R.quit || R.shot)) q = 1; } k.freeze(false); return q; }); expect(quit).toBe(0);
  await expect(page.locator('.overwrap .eyebrow')).toContainText(/Family Kart.*The Last Lap/, { timeout: 15000 });
  await page.locator('#kLeave').click(); await page.locator('#kRace').click(); await expect(page.locator('.arenabtn[data-track="lap:6"]')).toBeEnabled(); await expect(page.locator('.arenabtn[data-track="lap:7"]')).toBeDisabled(); await page.locator('#kBack').click(); await expect(page.locator('#kRace')).toBeVisible(); expect(errs).toEqual([]);
});

test('the story of the old car is open: its button in the menu leads into the garage', async ({ page }) => {
  await open(page); await page.evaluate(() => (window as Any).__k11.kart.menu()); await expect(page.locator('#kRace')).toBeVisible();
  if (!(await page.locator('#kLap').isVisible())) await page.locator('#homeMore').click(); await expect(page.locator('#kLap')).toContainText('The Last Lap'); await page.locator('#kLap').click(); await expect(page.locator('#kLap')).toHaveCount(0); await expect(page.locator('#kRace')).toHaveCount(0);
});

test('four in a fight: whoever plays here is at least a sixth of the picture high, and in it', async ({ page }) => {
  await open(page); const r = await page.evaluate(() => { const k = (window as Any).__k11, out: number[][] = []; k.freeze(true); for (let r = 0; r < 5; r++) { /* five fights: how close it comes in one of them is partly luck */ k.smash.start({ arena: 0, speed: 'fast', level: 'medium', players: ['kinan', 'mom', 'dad', 'shad'].map((who, i) => ({ who, cpu: i > 0 })) }); k.smash.autopilot(true);
    for (let i = 0; i < 60 && k.smash.state().state !== 'over'; i++) { k.step(20, {}); k.kart.frameMs(1); const S = k.smash.state(), e = k.smash.eye(), f = S.fighters[0]; if (S.state === 'fight' && e && f.ko === 0) out.push([e.z, (f.y - e.top) * e.z, (f.x - e.left) * e.z, (176 - e.top) * e.z]); } } return out; });
  expect(r.length).toBeGreaterThan(100); const z = r.map((q) => q[0]).sort((a, b) => a - b); expect(z[z.length >> 1]).toBeGreaterThan(1.35); for (const q of r) { expect(q[1]).toBeGreaterThan(-12); expect(q[2]).toBeGreaterThan(-5); expect(q[3], 'the floor').toBeLessThan(340); }
});

test('on Easy, pressing the punch and nothing else does not win every fight', async ({ page }) => {
  test.setTimeout(120000); await open(page); const won = await page.evaluate(async () => { const k = (window as Any).__k11, C = CanvasRenderingContext2D.prototype as Any; k.freeze(true); for (const q of ['drawImage', 'fill', 'stroke', 'fillRect', 'fillText', 'strokeText']) C[q] = () => {}; let win = 0;
    for (let g = 0; g < 7; g++) { k.smash.start({ arena: g % 6, speed: 'fast', level: 'easy', players: ['kinan', 'mom'].map((who, i) => ({ who, cpu: i > 0 })) }); k.smash.autopilot(false);
      for (let s = 0; s < 2400; s++) { const S = k.smash.state(); if (!S || S.state === 'over') break; const [me, o] = S.fighters; if (me.ko > 0 || o.ko > 0) { k.step(6, {}); continue; } const off = me.x < 112 || me.x > 512, d: Any = { left: off ? me.x > 312 : o.x < me.x, right: off ? me.x < 312 : o.x > me.x, up: false }; if (off && me.y > 150) k.smash.setInput(0, { jumpBuf: 8 }); if (off && me.y > 185) { k.smash.setInput(0, { fireBuf: 10, upT: 10 }); d.up = true; } else k.smash.setInput(0, { atkBuf: 6 }); k.step(6, d); if (s % 90 === 0) await new Promise((r) => setTimeout(r)); }
      const S = k.smash.state(); if (S && S.fighters[1].out) win++; } return win; });
  expect(won).toBeLessThan(7);
});

test('a program that plays without the test switch gets the look everybody gets, our tests the quick one', async ({ page }) => {
  const got: string[] = []; page.on('request', (r) => { if (/fx\/paper\.js/.test(r.url())) got.push(r.url()); }); const kart = () => page.evaluate(() => (document.getElementById('kartBtn') as HTMLElement).click());
  await open(page); await kart(); await expect(page.locator('#kRace')).toBeVisible(); await page.waitForTimeout(500); expect(got).toEqual([]);
  test.skip(!(await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))), 'no 3D in this browser');
  await page.goto(URL_.replace('?devtools=1', '')); await page.waitForTimeout(1200); await kart(); await expect.poll(() => got.length, { timeout: 15000 }).toBeGreaterThan(0);
});
