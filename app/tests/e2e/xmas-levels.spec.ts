import { expect, test, type Page } from '@playwright/test';

/* THE CHRISTMAS LEVELS (levels/xmas/, index.html "THE CHRISTMAS LEVELS"): open from ?xmas=1 on a fresh save, each finished
   level is saved apart from the main story, and the sixth one ends with a present Kinan really opens (a toque and a card). */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Dev = { teleport: (x: number) => void; godMode: () => void; levelInfo: () => { id: string | null; goal: { tx: number } };
  progress: () => { xmas: Record<string, number>; levelsBeaten: Record<string, number>; wmap: unknown; hat: string; wallet: number } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };

test.setTimeout(100_000);
const IDS = ['xmas-1', 'xmas-2', 'xmas-3', 'xmas-4', 'xmas-5', 'xmas-6'];
function watch(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}
async function open(page: Page) {
  await page.goto(URL);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
}
async function finish(page: Page, id: string) {   /* start it from the case board, walk in at the goal */
  await page.locator(`[data-xmas="${id}"]`).click();
  await page.waitForFunction((want) => (window as unknown as Win).__k11.levelInfo().id === want, id);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(); k.teleport((k.levelInfo().goal.tx - 2) * 16); });
  await page.keyboard.down('ArrowRight');
  await expect(page.locator(id === 'xmas-6' ? '#xpBtn' : '[data-xmas="xmas-1"]')).toBeVisible({ timeout: 45_000 });   /* (level 6 holds Kinan still for Shad's last line) */
  await page.keyboard.up('ArrowRight');
}

test('a fresh save finishes the first five; they are saved and the main story is untouched', async ({ page }) => {
  const errors = watch(page);
  await open(page);
  for (const id of IDS.slice(0, 5)) await finish(page, id);
  await expect(page.locator('#xmasGift')).toHaveCount(0);   /* no peeking: the present opens after level 6 */
  await page.reload();
  await page.waitForFunction(() => !!(window as unknown as Win).__k11);
  const p = await page.evaluate(() => (window as unknown as Win).__k11.progress());
  expect(p.xmas).toEqual({ 'xmas-1': 1, 'xmas-2': 1, 'xmas-3': 1, 'xmas-4': 1, 'xmas-5': 1 });
  expect(p.levelsBeaten).toEqual({});
  expect(p.wmap).toBeNull();
  expect(errors).toEqual([]);
});

test('level 6 ends with the present: every step, the card from Shad, and a toque that is kept (given once)', async ({ page }) => {
  const errors = watch(page);
  await open(page);
  await finish(page, 'xmas-6');
  const before = await page.evaluate(() => (window as unknown as Win).__k11.progress().wallet);
  const seen: string[] = [];
  const openIt = async () => {
    for (let k = 0; k < 8; k++) { seen.push(await page.locator('#xpSay').innerText()); await expect(page.locator('#xpBtn')).toBeInViewport({ ratio: 1 }); await page.locator('#xpBtn').click(); }
    await expect(page.locator('#xmasGift')).toBeVisible();
  };
  await openIt();
  expect(seen.join(' ')).toContain('Love, your big bro Shad');
  expect(seen[7]).toContain('BEEP');
  await page.locator('#xmasGift').click();   /* opening it again is allowed, but pays nothing */
  await openIt();
  await page.reload();
  await page.waitForFunction(() => !!(window as unknown as Win).__k11);
  const p = await page.evaluate(() => (window as unknown as Win).__k11.progress());
  expect(p.xmas).toEqual({ 'xmas-6': 1, gift: 1 });
  expect(p.hat).toBe('toque');
  expect(p.wallet).toBe(before + 100);
  expect(p.levelsBeaten).toEqual({});
  expect(errors).toEqual([]);
});

for (const [w, last, title, gift, hat] of [[2, 'xmas-12', 'The Case of the Lost Sleigh', 'gift2', 'antlers'], [3, 'xmas-18', 'The Case of the Frozen Festival', 'gift3', 'wizard'], [4, 'xmas-24', 'The Case of the Stolen Midnight', 'gift4', 'topper']] as const) test(`World ${w}: the board turns to it, and its last level gives its own present`, async ({ page }) => {
  const errors = watch(page);
  await open(page);
  await expect(page.locator('[data-xmas]')).toHaveCount(6);
  for (let k = 1; k < w; k++) await page.locator('#xmasWorld').click();
  await expect(page.locator('#screen')).toContainText(title);
  await page.locator(`[data-xmas="${last}"]`).click();
  await page.waitForFunction((id) => (window as unknown as Win).__k11.levelInfo().id === id, last);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(); k.teleport((k.levelInfo().goal.tx - 2) * 16); });
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#xpBtn')).toBeVisible({ timeout: 60_000 });
  await page.keyboard.up('ArrowRight');
  for (let k = 0; k < 7; k++) await page.locator('#xpBtn').click();
  await expect(page.locator('#xmasGift')).toBeInViewport({ ratio: 1 });
  await page.reload();
  await page.waitForFunction(() => !!(window as unknown as Win).__k11);
  const p = await page.evaluate(() => (window as unknown as Win).__k11.progress());
  expect(p.xmas).toEqual({ [last]: 1, [gift]: 1 });
  expect(p.hat).toBe(hat);
  expect(errors).toEqual([]);
});

/* 2026-12-22: the voices (every line recorded, fetched before it is needed, heard at once) and the Christmas powers */
test('voices: a level\'s clips are ready as it starts, and a line is heard within a third of a second', async ({ page }) => {
  const errors = watch(page);
  await open(page);
  await page.locator('[data-xmas="xmas-1"]').click();
  type Vo = { kept: number; starts: [string, number, boolean][] };
  const vo = () => page.evaluate(() => (window as unknown as { __k11: { storyInfo: () => { vo: Vo } } }).__k11.storyInfo().vo);
  await expect.poll(async () => (await vo()).kept, { timeout: 20_000 }).toBeGreaterThan(10);
  await page.keyboard.down('ArrowRight');
  await expect.poll(async () => (await vo()).starts.filter((s) => s[2]).length, { timeout: 30_000 }).toBeGreaterThan(1);
  await page.keyboard.up('ArrowRight');
  for (const s of (await vo()).starts.filter((x) => x[2])) expect(s[1], s[0]).toBeLessThan(330);
  expect(errors).toEqual([]);
});

test('the Christmas powers: snowballs fly, the tree power bonks a foe and runs out, the tinsel lasso is on', async ({ page }) => {
  const errors = watch(page);
  await open(page);
  type Pw = { giveItem: (k: string) => string; hero: () => { orb: number; lasso: boolean; power: string | null; blasts: number; foes: number; walker: number } };
  await page.evaluate(() => { const k = (window as unknown as { __k11: { playLevel: (id: string) => void } }).__k11; k.playLevel('xmas-13'); });
  await page.waitForFunction(() => (window as unknown as Win).__k11.levelInfo().id === 'xmas-13');
  const give = (kind: string) => page.evaluate((k) => (window as unknown as { __k11: Pw }).__k11.giveItem(k), kind);
  const hero = () => page.evaluate(() => (window as unknown as { __k11: Pw }).__k11.hero());
  await give('popper'); await give('lasso'); await give('tree');
  const h = await hero();
  expect(h.power).toBe('popper'); expect(h.lasso).toBe(true); expect(h.orb).toBeGreaterThan(600);
  await page.evaluate((x) => (window as unknown as Win).__k11.teleport(x - 34), h.walker);   /* right beside a foe: the ornaments reach it first */
  await expect.poll(async () => (await hero()).foes, { timeout: 15_000 }).toBeLessThan(h.foes);
  await expect.poll(async () => (await hero()).orb, { timeout: 30_000 }).toBe(0);
  expect(errors).toEqual([]);
});
