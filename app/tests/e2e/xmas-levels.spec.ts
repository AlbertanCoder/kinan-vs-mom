import { expect, test, type Page } from '@playwright/test';

/* THE CHRISTMAS LEVELS (levels/xmas/, index.html "THE CHRISTMAS LEVELS"): open from ?xmas=1 on a fresh save, each finished
   level is saved apart from the main story, and the sixth one ends with a present Kinan really opens (a toque and a card). */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Dev = { teleport: (x: number) => void; godMode: () => void; levelInfo: () => { id: string | null; goal: { tx: number } };
  progress: () => { xmas: Record<string, number>; levelsBeaten: Record<string, number>; wmap: unknown; hat: string; wallet: number } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };

test.setTimeout(100_000);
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
/* 2026-12-22: the button list became four maps Kinan walks (map/worlds/xmas.js), like the main game's */
type MapState = { mounted: boolean; busy: boolean; world: number | null; at: number; walking: boolean };
const mapState = (page: Page) => page.evaluate(() => (window as unknown as { KINAN?: { state: () => MapState } }).KINAN?.state() ?? null);
async function onMap(page: Page, world: number, at: number) {   /* the map shows, Kinan stands on that stop, nothing is moving */
  await expect.poll(async () => { const s = await mapState(page); return s && s.mounted && !s.busy && !s.walking ? `${s.world}:${s.at}` : 'busy'; }, { timeout: 45_000 }).toBe(`${world}:${at}`);
  await expect(page.locator('#owHost .km-canvas')).toBeVisible();
}
async function jump(page: Page, world: number) {   /* JUMP: every world's first stop is always open */
  await page.locator('#owJump').click();
  await page.locator(`#jumpBody button[data-w="${world}"]`).click();
  await page.locator('#jumpBody button[data-at="0"]').click();
  await onMap(page, world, 0);
}
async function play(page: Page, id: string) {
  await page.locator('#owPlay').click();
  await page.waitForFunction((want) => (window as unknown as Win).__k11.levelInfo().id === want, id);
}
async function toGoal(page: Page, last: boolean) {
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(); k.teleport((k.levelInfo().goal.tx - 2) * 16); });
  await page.keyboard.down('ArrowRight');
  await expect(page.locator(last ? '#xpBtn' : '#owHost .km-canvas')).toBeVisible({ timeout: 60_000 });   /* (the last level holds Kinan still for the closing lines) */
  await page.keyboard.up('ArrowRight');
}

const GIFTS = [['gift', 'toque', 'Love, your big bro Shad'], ['gift2', 'antlers', ''], ['gift3', 'wizard', ''], ['gift4', 'topper', '']] as const;
for (const w of [1, 2, 3, 4]) test(`World ${w}: walk the map stop by stop, beat all six, open the present`, async ({ page }) => {
  test.setTimeout(300_000);
  const errors = watch(page), [gift, hat, card] = GIFTS[w - 1], first = (w - 1) * 6 + 1;
  await open(page);
  await onMap(page, 1, 0);
  if (w > 1) await jump(page, w);
  await page.keyboard.press('ArrowRight');   /* the next stop is shut until this one is beaten */
  await onMap(page, w, 0);
  for (let k = 0; k < 6; k++) {
    await onMap(page, w, k);
    await expect(page.locator('#xmasGift')).toBeHidden();   /* no peeking: the present opens after level 6 */
    await play(page, `xmas-${first + k}`);
    await toGoal(page, k === 5);
    if (k < 5) { await onMap(page, w, k); await page.locator('#owNext').click(); }
  }
  const before = await page.evaluate(() => (window as unknown as Win).__k11.progress().wallet), seen: string[] = [];
  const openIt = async () => {
    for (let k = 0; k < 9 && await page.locator('#xpBtn').isVisible(); k++) { seen.push(await page.locator('#xpSay').innerText()); await expect(page.locator('#xpBtn')).toBeInViewport({ ratio: 1 }); await page.locator('#xpBtn').click(); }
    await onMap(page, w, 5);
    await expect(page.locator('#xmasGift')).toBeInViewport({ ratio: 1 });
  };
  await openIt();
  expect(seen.join(' ')).toContain(card);
  await page.locator('#xmasGift').click();   /* opening it again is allowed, but pays nothing */
  await openIt();
  if (w < 4) { await page.locator('#owNext').click(); await onMap(page, w + 1, 0); }   /* the case is solved: the way on is open */
  await page.reload();
  await page.waitForFunction(() => !!(window as unknown as Win).__k11);
  await onMap(page, w < 4 ? w + 1 : 4, w < 4 ? 0 : 5);   /* he stands where he stopped */
  const p = await page.evaluate(() => (window as unknown as Win).__k11.progress());
  expect(p.xmas).toEqual({ ...Object.fromEntries(Array.from({ length: 6 }, (_, k) => [`xmas-${first + k}`, 1])), [gift]: 1 });
  expect(p.hat).toBe(hat);
  expect(p.wallet).toBe(before + 100);
  expect(p.levelsBeaten).toEqual({});   /* the main story is untouched */
  expect(p.wmap).toBeNull();
  expect(errors).toEqual([]);
});

test('a level that did not download is fetched when it is played, never a "can\'t load" message', async ({ page }) => {
  let shut = true;
  await page.route('**/levels/xmas/l01.js*', (r) => (shut ? r.abort() : r.continue()));
  await open(page);
  await onMap(page, 1, 0);
  shut = false;
  await play(page, 'xmas-1');
  await expect(page.locator('body')).not.toContainText("can't load");
});

/* 2026-12-22: the voices (every line recorded, fetched before it is needed, heard at once) and the Christmas powers */
test('voices: a level\'s clips are ready as it starts, and a line is heard within a third of a second', async ({ page }) => {
  const errors = watch(page);
  await open(page);
  await onMap(page, 1, 0);
  await play(page, 'xmas-1');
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
