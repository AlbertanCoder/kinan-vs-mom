import { expect, test, type Page } from '@playwright/test';

/* 2026-12-26, a second visit: every file came out of the browser's store at once, the level files of World 12 ran before the sea they are built of (sea/core.js), and the bells,
   doors and boats of its levels were not there, without a word. Every other test starts with an empty browser, so none of them saw it. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Toy = { name: string; K?: object };
type Win = Window & { __k11: { playLevel(id: string): void; petWorld(): { L: { levelId: string; s2: { sea: { toys: Toy[] } } } } }; KinanLevels: { ready: boolean; list(): unknown[]; problems(): string[]; recover(cb: (ok: boolean) => void): void }; KV_SEA?: { toys: Record<string, object> } };
const LEVELS = ['1', '2', '3', '4', 'fort', '5', '6', '7', '8', 'secret', 'castle'].map((n) => `12-${n}`);
test.setTimeout(120_000);

const ready = (page: Page) => page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready, null, { timeout: 60_000 });
async function missing(page: Page): Promise<string[]> {
  return page.evaluate((ids) => { const w = window as unknown as Win, out: string[] = [];
    for (const id of ids) { w.__k11.playLevel(id); const L = w.__k11.petWorld().L; if (L.levelId !== id) { out.push(id + ' did not start'); continue; } const toys = L.s2.sea.toys; if (!toys.length) out.push(id + ' has nothing in it'); for (const t of toys) if (!t.K || !Object.keys(t.K).length) out.push(id + ' ' + t.name); }
    return out; }, LEVELS);
}
async function save(page: Page) { await page.addInitScript(() => { localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 200, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true, muted: true, bah12: true })); }); }

test('the sea comes in late (everything else is there at once): nothing of World 12 is missing', async ({ page }) => {
  await save(page); await page.route(/\/sea\/(core|scenes|folk)\.js/, async (r) => { await new Promise((ok) => setTimeout(ok, 1200)); await r.continue(); });
  await page.goto(URL); await ready(page); expect(await missing(page)).toEqual([]);
});
for (const file of ['core', 'scenes', 'folk']) test(`sea/${file}.js does not arrive twice: World 12 waits for it, and nothing is missing; the other worlds do not wait`, async ({ page }) => {
  let n = 0; await save(page); await page.route(new RegExp(`/sea/${file}\\.js`), (r) => (++n <= 2 ? r.abort() : r.continue()));
  await page.goto(URL); await ready(page); expect(n).toBeGreaterThan(2); expect(await missing(page)).toEqual([]);
  expect(await page.evaluate(() => (window as unknown as Win).KinanLevels.problems())).toEqual([]);
});
test('a second and a third visit, with everything already in the browser: nothing of World 12 is missing', async ({ browser, baseURL }) => {
  const cx = await browser.newContext({ serviceWorkers: 'allow', baseURL }), page = await cx.newPage(); await save(page);
  for (let visit = 1; visit < 5; visit++) { await page.goto(URL); await ready(page); expect(await missing(page), `visit ${visit}`).toEqual([]); if (visit === 1) await page.waitForTimeout(3000); }
  await cx.close();
});
test('the sea never arrives: the game is there without World 12, and asks for it again', async ({ page }) => {
  let shut = true; await save(page); await page.route(/\/sea\/core\.js/, (r) => (shut ? r.abort() : r.continue()));
  await page.goto(URL); await ready(page); const L = () => page.evaluate(() => { const w = window as unknown as Win; return { n: w.KinanLevels.list().length, bad: w.KinanLevels.problems().length }; });
  const first = await L(); expect(first.n).toBeGreaterThan(150); expect(first.bad).toBe(11);
  shut = false; expect(await page.evaluate(() => new Promise<boolean>((ok) => (window as unknown as Win).KinanLevels.recover(ok)))).toBe(true); expect((await L()).n).toBe(first.n + 11); expect(await missing(page)).toEqual([]);
});
