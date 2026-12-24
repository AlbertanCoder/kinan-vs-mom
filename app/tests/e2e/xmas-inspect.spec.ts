import { expect, test, type Page } from '@playwright/test';

/* What two hard inspections of the Christmas special found (2026-12-23), each with its fix pinned down here. */
type Box = { x: number; y: number };
type Toy = { k: string; c: number; done?: unknown; old?: unknown[]; left?: number; near?: number; x: number; R: number; n: (Box & { on: number; m: number })[] };
type Game = {
  playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, h?: object) => void; godMode: (on: boolean) => void;
  petWorld: () => { P: Box & { w: number; h: number; hp: number; dead: number; vx: number; onGround: boolean }; L: { goal: { x: number }; s2: { toy1: Toy[]; pz?: { x0: number; kind: string }[]; chases?: { startX: number }[] } } };
};
type Win = Window & { __k11: Game; KinanLevels: { ready: boolean }; KINAN: { state: () => { world: number; at: number } } };
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
const open = async (page: Page) => { await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready); };
const level = (page: Page, id: string) => page.evaluate((lvl) => { const k = (window as unknown as Win).__k11; k.playLevel(lvl); k.storyStop(); k.step(4, {}); }, id);
test.setTimeout(120_000);

test('a level won for the first time: the map puts him on the next one', async ({ page }) => {
  await open(page); await level(page, 'xmas-1');
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(true); k.teleport(k.petWorld().L.goal.x - 40); });
  await page.keyboard.down('ArrowRight');
  await page.waitForFunction(() => !!document.querySelector('#owHost .km-root'), undefined, { timeout: 60_000, polling: 300 }).catch(() => undefined);
  await page.keyboard.up('ArrowRight');
  await expect.poll(() => page.evaluate(() => { const s = (window as unknown as Win).KINAN.state(); return [s.world, s.at]; }), { timeout: 20_000 }).toEqual([1, 1]);
  await expect(page.locator('.km-cap b')).toHaveText('THE MAGPIE JOB');
});

test('the garland of bells: every bell rings at a touch, and a whole garland gives candy canes', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  for (const id of ['xmas-1', 'xmas-7', 'xmas-19', 'xmas-29']) {
    await level(page, id);
    const r = await page.evaluate(() => {
      const k = (window as unknown as Win).__k11, G = () => k.petWorld(), Q = G().L.s2.toy1.filter((q) => q.k === 'tune'), cane = () => Number(document.querySelector('#cnt b')?.textContent || 0); k.godMode(true);
      const out: unknown[] = [];
      for (const q of Q) {
        const c0 = cane(); k.teleport(q.n[0].x - 60); k.step(4, {});
        for (const b of q.n) { const P = G().P; P.x = b.x - P.w / 2; P.y = b.y - 10; P.vx = 0; for (let t = 0; t < 20 && !b.on; t++) k.step(1, {}); }
        out.push([q.n.length > 4, q.left, !!q.done, cane() - c0 >= 3]);
      }
      return out;
    });
    expect(r.length).toBeGreaterThan(0); for (const one of r) expect(one).toEqual([true, 0, true, true]);
  }
  expect(errors).toEqual([]);
});

test('level 1: a snowball that filled the pit comes back while the fort stands, and the fort says that kicks work too', async ({ page }) => {
  await open(page); await level(page, 'xmas-1');
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, G = () => k.petWorld(); k.godMode(true);
    const F = G().L.s2.toy1.find((q) => q.k === 'fort')!, B = G().L.s2.toy1.filter((q) => q.k === 'ball' && q.c < F.c).pop()!, home = B.x;
    k.teleport(B.x + 24); k.step(10, {}); for (let t = 0; t < 900 && !B.done; t++) k.step(1, { left: true, right: false });
    const fell = !!B.done; k.step(130, { left: false }); const back = !B.done && Math.abs(B.x - home) < 4;
    B.x = home - 40; k.teleport(F.c * 16 - 14); k.step(20, {}); F.near = 0; for (let t = 0; t < 400 && F.near >= 0; t++) k.step(1, { right: true });
    return { fell, back, stands: F.left! > 0, told: F.near < 0 };
  });
  expect(r).toEqual({ fell: true, back: true, stands: true, told: true });
});

test('Restart level asks once more in a Christmas level', async ({ page }) => {
  await open(page); await level(page, 'xmas-2');
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(true); k.teleport(60 * 16); k.step(5, {}); });
  const x = () => page.evaluate(() => (window as unknown as Win).__k11.petWorld().P.x);
  await page.locator('#menuBtn').click(); const b = page.locator('#restartBtn');
  await b.click(); await expect(b).toContainText('Sure?'); expect(await x()).toBeGreaterThan(40 * 16);
  await page.waitForTimeout(500); await b.click(); await expect.poll(x).toBeLessThan(12 * 16);
});

/* the first words of the line that explains the room */
const PZ: Record<string, string> = { lights: 'The gate has no power', puck: 'The puck slides until', clocks: 'Every row of clocks' };
test('what was said before a puzzle room is over at its door: the room explains itself at once', async ({ page }) => {
  await open(page);
  for (const id of ['xmas-13', 'xmas-8', 'xmas-20']) {
    await level(page, id);
    await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(true); const R = k.petWorld().L.s2.pz![0]; k.teleport(R.x0 - 40 * 16); k.step(30, {}); k.teleport(R.x0 - 14 * 16); k.step(20, {}); k.teleport(R.x0 + 30); k.step(40, {}); });
    const said = await page.locator('#storyLine').textContent(), room = await page.evaluate(() => (window as unknown as Win).__k11.petWorld().L.s2.pz![0].kind);
    expect(PZ[room], room).toBeTruthy(); expect(said || '').toContain(PZ[room]);
  }
});

test('back from the shop, the top bar counts the candy canes of the level again', async ({ page }) => {
  await open(page); await level(page, 'xmas-1');
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(true); k.teleport(30 * 16); k.step(60, { right: true }); k.step(20, { left: false, right: false, jump: false }); });   /* (what is held stays held: he lets go) */
  const count = page.locator('#cnt b'); let before = ''; for (let same = 0; same < 4;) { const now = await count.textContent() || ''; same = now === before ? same + 1 : 0; before = now; await page.waitForTimeout(250); }   /* (Vader pulls the canes near him over for a while: wait until he has them all) */
  await page.locator('#menuBtn').click(); await page.locator('#shopBtn').click();
  await page.locator('#petsBack').first().click(); if (await page.locator('#resumeBtn').isVisible().catch(() => false)) await page.locator('#resumeBtn').click();
  await expect(count).toHaveText(before); expect(await page.locator('#cnt').getAttribute('title')).toMatch(/of \d+/);
});

test('an upright phone: the talk stands under the picture, never over Kinan', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: browser.browserType().name() === 'chromium' }), page = await c.newPage();
  await open(page); await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.playLevel('xmas-13'); k.step(6, {}); });
  const up = page.getByText('Keep playing upright').first(); if (await up.isVisible().catch(() => false)) await up.click();
  await page.waitForTimeout(900);
  const line = await page.locator('#storyLine').boundingBox(), pic = await page.locator('canvas:visible').first().boundingBox();
  if (line && pic) expect(line.y).toBeGreaterThanOrEqual(pic.y + pic.height - 4);
  await c.close();
});

test('after the present of a case he walks on into the next world by himself', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('kinan-remaster-v1', JSON.stringify({ v: 1, xmas: { 'xmas-1': 1, 'xmas-2': 1, 'xmas-3': 1, 'xmas-4': 1, 'xmas-5': 1 } })); } });
  await open(page); await level(page, 'xmas-6');
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(true); k.teleport(k.petWorld().L.goal.x - 40); });
  await page.keyboard.down('ArrowRight');
  await page.locator('#xpBtn').waitFor({ timeout: 60_000 }); await page.keyboard.up('ArrowRight');
  for (let n = 0; n < 14 && await page.locator('#xpBtn').isVisible().catch(() => false); n++) { await page.locator('#xpBtn').click({ timeout: 4000 }).catch(() => undefined); await page.waitForTimeout(700); }
  await expect.poll(() => page.evaluate(() => { const s = (window as unknown as Win).KINAN?.state?.(); return s ? [s.world, s.at] : null; }), { timeout: 30_000 }).toEqual([2, 0]);
  expect(errors).toEqual([]);
});

test('whoever turned the music down keeps it down after a voice line and a bell', async ({ page }) => {
  await open(page); await page.locator('body').click({ position: { x: 5, y: 5 } }); await page.keyboard.press('ArrowUp'); await level(page, 'xmas-1');
  const band = () => page.evaluate(() => (window as unknown as { __k11: { audioInfo: () => { band: number | null } } }).__k11.audioInfo().band);
  const set = (v: string) => page.evaluate((x) => { const e = document.querySelector('#volMusic') as HTMLInputElement; e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  const ring = () => page.evaluate(() => { const k = (window as unknown as Win).__k11, q = k.petWorld().L.s2.toy1.filter((t) => t.k === 'tune').find((t) => t.n.some((b) => !b.on))!, b = q.n.find((t) => !t.on)!; k.godMode(true); k.teleport(b.x - 30); k.step(3, {}); const P = k.petWorld().P; P.x = b.x - P.w / 2; P.y = b.y - 10; for (let t = 0; t < 20 && !b.on; t++) k.step(1, {}); return b.on; });
  if (await band() == null) { test.skip(true, 'no sound on this machine'); return; }
  await set('0'); expect(await ring()).toBeTruthy(); await page.waitForTimeout(2200); expect(await band()).toBeLessThan(0.002);
  await set('100'); expect(await ring()).toBeTruthy(); await page.waitForTimeout(2400); expect(await band()).toBeGreaterThan(0.1);
});
