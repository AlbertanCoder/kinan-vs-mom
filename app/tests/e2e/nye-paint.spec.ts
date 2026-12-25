import { test, expect } from '@playwright/test';

/* The painted places and rooms of the New Year's Eve special (nye/) in a real browser: they load, none of them breaks, and without them the special still plays */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Any = any;   // eslint-disable-line @typescript-eslint/no-explicit-any
const ready = () => !!(window as Any).__nye && !!(window as Any).__k11 && !!(window as Any).KinanLevels?.ready;
test.setTimeout(180_000);

test('every level shows its painted places, and no picture fails', async ({ page }) => {
  await page.goto(URL); await page.waitForFunction(ready);
  for (let n = 1; n <= 8; n++) {
    const ends = await page.evaluate(async (id) => { const w = window as Any; await w.__k11.playLevel(id); w.__k11.step(5, {}); w.__k11.storyStop(); return w.__nye.L().areas.map((a: Any) => a.from) as number[]; }, `ny-${n}`);
    expect(ends.length).toBeGreaterThanOrEqual(3);
    await expect.poll(() => page.evaluate(() => { const q = (window as Any).__nye.pic(); return q.bad.length ? `bad ${q.bad}` : String(q.on); }), { message: `ny-${n}`, timeout: 20_000 }).toMatch(new RegExp(`^${n}-\\d$`));
  }
  expect(await page.evaluate(() => (window as Any).__nye.pic())).toMatchObject({ bad: [], rooms: true });
});

test('if the pictures cannot be fetched, the drawn places stay and the level plays on', async ({ page }) => {
  await page.route(/:\d+\/nye\/[a-z0-9]+\.js/, (r) => r.abort()); const errs: string[] = []; page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(URL); await page.waitForFunction(ready);
  const x = await page.evaluate(async () => { const w = window as Any, K = w.__k11; await K.playLevel('ny-5'); K.step(5, {}); K.storyStop(); const a = w.__nye.P().x; K.step(60, { right: true }); return w.__nye.P().x - a; });
  await page.waitForTimeout(1200); expect(x).toBeGreaterThan(30);
  expect(await page.evaluate(() => (window as Any).__nye.pic().on)).toBeNull(); expect(errs).toEqual([]);
});
