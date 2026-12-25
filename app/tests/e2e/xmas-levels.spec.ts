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
  await page.evaluate(() => (window as unknown as { __k11: { filmSeen: () => void } }).__k11.filmSeen());   /* (the 3D opening before Christmas 1 has tests of its own: xmas-films.spec.ts) */
  await page.locator('#owPlay').click();
  await page.waitForFunction((want) => (window as unknown as Win).__k11.levelInfo().id === want, id);
}
async function box(page: Page) {   /* a present on the screen (after Christmas 24 the 3D ending plays first: skipped here, xmas-films.spec.ts watches it) */
  await expect(async () => {
    const skip = page.locator('.xe-skip'); if (await skip.isVisible()) await skip.click({ timeout: 20_000 }); await expect(page.locator('#xpBtn')).toBeVisible({ timeout: 500 });   /* (a busy computer without a graphics card draws one picture of the film a second: 1.5 s was too short for the press) */
  }).toPass({ timeout: 90_000 });
}
async function toGoal(page: Page, last: boolean) {
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(); k.teleport((k.levelInfo().goal.tx - 2) * 16); });
  await page.keyboard.down('ArrowRight');
  if (last) await box(page);
  else await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 });   /* (the last level holds Kinan still for the closing lines) */
  await page.keyboard.up('ArrowRight');
}

const GIFTS = [['gift', 'toque', 'Love, your big bro Shad'], ['gift2', 'antlers', ''], ['gift3', 'wizard', ''], ['gift4', 'topper', '']] as const;
const CLIMBS: Record<number, [number, string]> = { 1: [2, 'THE TALLEST TREE'], 2: [2, 'THE SNORING HILL'], 3: [2, 'THE FROZEN WHEEL'], 4: [2, 'THE MIDNIGHT ROCKET'] };
for (const w of [1, 2, 3, 4]) test(`World ${w}: walk the map stop by stop, beat all six, open the present`, async ({ page }) => {
  test.setTimeout(300_000);
  const errors = watch(page), [gift, hat, card] = GIFTS[w - 1], first = (w - 1) * 6 + 1;
  await open(page);
  await onMap(page, 1, 0);
  if (w > 1) await jump(page, w);
  await page.keyboard.press('ArrowRight');   /* the next stop is shut until this one is beaten */
  await onMap(page, w, 0);
  const bonus = CLIMBS[w];   /* a map's bonus climb: its stop, and it opens once the level before it is beaten */
  const at = (k: number) => (bonus && k >= bonus[0] ? k + 1 : k);
  for (let k = 0; k < 6; k++) {
    if (bonus && k === bonus[0]) { await onMap(page, w, k); await expect(page.locator('#owHost')).toContainText(bonus[1]); await page.locator('#owNext').click(); }
    await onMap(page, w, at(k));
    await expect(page.locator('#xmasGift')).toBeHidden();   /* no peeking: the present opens after level 6 */
    await play(page, `xmas-${first + k}`);
    await toGoal(page, k === 5);
    if (k < 5) await onMap(page, w, at(k) + 1);   /* a level won for the first time: the map puts him on the next stop (2026-12-23) */
  }
  const before = await page.evaluate(() => (window as unknown as Win).__k11.progress().wallet), seen: string[] = [];
  const openIt = async () => {
    for (let k = 0; k < 60 && await page.locator('#xpBtn').isVisible(); k++) { await page.waitForTimeout(700);   /* (tapped like a person taps: a line stays for a moment) */ seen.push(await page.locator('#xpSay').innerText()); await expect(page.locator('#xpBtn')).toBeInViewport({ ratio: 1 }); await page.locator('#xpBtn').click(); }
    await onMap(page, w, at(5));
    await expect(page.locator('#xmasGift')).toBeInViewport({ ratio: 1 });
  };
  await openIt();
  expect(seen.join(' ')).toContain(card);
  if (w === 4) { const all = seen.join(' '); for (const q of ["I couldn't wrap this one, so I built it for you instead.", 'Every level, every joke, every silly cat.', 'you can play it any time you miss us.', 'Merry Christmas, little bro. Love you.']) expect(all).toContain(q); }   /* the very last box, from Shad */
  await page.locator('#xmasGift').click();   /* opening it again is allowed, but pays nothing */
  await box(page);
  await openIt();
  if (w < 4) { await page.locator('#owNext').click(); await onMap(page, w + 1, 0); }   /* the case is solved: the way on is open */
  await page.reload();
  await page.waitForFunction(() => !!(window as unknown as Win).__k11);
  await onMap(page, w < 4 ? w + 1 : 4, w < 4 ? 0 : at(5));   /* he stands where he stopped */
  const p = await page.evaluate(() => (window as unknown as Win).__k11.progress());
  expect(p.xmas).toEqual({ ...Object.fromEntries(Array.from({ length: 6 }, (_, k) => [`xmas-${first + k}`, 1])), [gift]: 1 });
  expect(p.hat).toBe(hat);
  expect(p.wallet).toBe(w === 4 ? before : before + 100);   /* (World 4's 100 came with the film, before this count: xmas-films.spec.ts) */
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

/* 2026-12-23: one new power a world, and an ice level opened first (it once broke while the level was being built) */
test('the Christmas powers: the toque takes a hit, the boots jump twice, hot chocolate melts ice, the stopwatch slows', async ({ page }) => {
  const errors = watch(page);
  await open(page);
  type G = { __k11: { playLevel: (id: string) => void; give: (k: string) => void; petWorld: () => { P: Record<string, number | boolean>; L: { iceBlk?: Map<number, { x: number; y: number }> } }; hurtMe: () => void } };
  const go = (id: string, kind: string) => page.evaluate(([i, k]) => { const D = (window as unknown as G).__k11; D.playLevel(i); D.give(k); }, [id, kind]);
  const P = () => page.evaluate(() => { const { P: q, L } = (window as unknown as G).__k11.petWorld(); return { hp: q.hp, toque: !!q.toque, jumps: q.airJumps, warm: q.warm || 0, slow: q.slow || 0, ice: L.iceBlk ? L.iceBlk.size : -1 }; });
  await go('xmas-15', 'mug');
  await expect.poll(async () => (await P()).ice).toBeGreaterThan(0);
  const ice = (await P()).ice;
  await page.evaluate(() => { const { P: q, L } = (window as unknown as G).__k11.petWorld(), b = [...L.iceBlk!.values()][3]; q.x = b.x - 14; q.y = b.y; });
  await expect.poll(async () => (await P()).ice).toBeLessThan(ice);
  await go('xmas-1', 'toque');
  const hp = (await P()).hp;
  await page.evaluate(() => (window as unknown as G).__k11.hurtMe());
  await expect.poll(async () => (await P()).toque).toBe(false);
  expect((await P()).hp).toBe(hp);
  await go('xmas-7', 'boots');
  await expect.poll(async () => (await P()).jumps).toBe(1);
  await go('xmas-19', 'watch');
  await expect.poll(async () => (await P()).slow).toBeGreaterThan(0);
  expect(errors).toEqual([]);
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

type Tree = { top: number; at: number; starT: number; nuts: unknown[]; tiers: { y: number; x0: number; x1: number }[]; cx: number };
type Boss = { state: string; hits: number; summitY: number; tree: Tree; crab: { x: number; st: string; t: number; up?: number } | null };
type PW = { __k11: { playLevel: (id: string) => void; godMode: () => void; petWorld: () => { P: { x: number; y: number; h: number; vy: number; hp: number; inv: number; prevBottom: number; onGround: boolean }; L: { s2: { bosses: Boss[] } } } } };
test('THE TALLEST TREE: branches light up, a lost climb goes on from the highest lit branch, the squirrel is befriended and the star goes up', async ({ page }) => {
  test.setTimeout(200_000);
  const errors = watch(page);
  await open(page);
  await page.evaluate(() => (window as unknown as PW).__k11.playLevel('xmas-25'));
  await page.waitForFunction(() => (window as unknown as Win).__k11.levelInfo().id === 'xmas-25');
  const stand = (k: number) => page.evaluate((q) => { const { P, L } = (window as unknown as PW).__k11.petWorld(), t = L.s2.bosses[0].tree, r = t.tiers[q]; P.x = t.cx - 60; P.y = r.y - P.h - 1; P.vy = 0; P.inv = 90; }, k);
  const tree = () => page.evaluate(() => { const { P, L } = (window as unknown as PW).__k11.petWorld(), B = L.s2.bosses[0]; return { state: B.state, top: B.tree.top, nuts: B.tree.nuts.length, starT: B.tree.starT, st: B.crab?.st ?? '', feet: P.y + P.h, y: B.tree.tiers.map((t) => t.y) }; });
  await page.evaluate(() => { const { P, L } = (window as unknown as PW).__k11.petWorld(), t = L.s2.bosses[0].tree; P.x = t.tiers[6].x0 + 48; P.y = 160; });
  await expect.poll(async () => (await tree()).state).toBe('rise');
  await stand(2);
  await expect.poll(async () => (await tree()).top).toBe(2);
  await expect.poll(async () => (await tree()).nuts, { timeout: 15_000 }).toBeGreaterThan(0);
  await page.evaluate(() => { const { P } = (window as unknown as PW).__k11.petWorld(); P.hp = 1; P.inv = 0; P.y = 40 * 16; });   /* his last heart, lost */
  await expect.poll(async () => { const t = await tree(); return Math.abs(t.feet - t.y[2]) < 4 && t.top === 2; }, { timeout: 15_000 }).toBe(true);
  await page.evaluate(() => (window as unknown as PW).__k11.godMode());
  await stand(6);
  await expect.poll(async () => (await tree()).state).toBe('crab');
  for (let h = 1; h <= 4; h++) {   /* four stomps while he is dizzy */
    await page.waitForTimeout(700);
    await page.evaluate(() => { const { P, L } = (window as unknown as PW).__k11.petWorld(), B = L.s2.bosses[0], c = B.crab!; c.st = 'tired'; c.t = 60; c.up = 0; P.x = c.x + 10; P.y = B.summitY - 70; P.vy = 2; P.prevBottom = P.y + P.h; });
    await expect.poll(() => page.evaluate(() => (window as unknown as PW).__k11.petWorld().L.s2.bosses[0].hits)).toBe(h);
  }
  await expect.poll(async () => (await tree()).state).toBe('friend');
  await expect.poll(async () => (await tree()).starT, { timeout: 45_000 }).toBeGreaterThan(480);   /* the star, then the whole tree over the city */
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 });
  await page.keyboard.up('ArrowRight');
  expect(errors).toEqual([]);
});

/* the big climbs after the tree (index.html THE BIG CLIMBS): floors are saved, the one at the top has a way to win of its own, the goal waits for the wide ending */
type Climb = { state: string; hits: number; summitY: number; waves: unknown[]; C: { cx: number; top: number; at: number; wide: number; sn?: number; tiers: { y: number }[]; pads: Record<string, { x: number; y: number }>; f: { st: string; t: number; run: number } } };
type CW = { __k11: { playLevel: (id: string) => void; godMode: () => void; petWorld: () => { P: Record<string, number | boolean | null>; L: { s2: { bosses: Climb[] } } } } };
const startClimb = async (page: Page, id: string) => {
  await open(page);
  await page.evaluate((i) => (window as unknown as CW).__k11.playLevel(i), id);
  await page.waitForFunction((i) => (window as unknown as Win).__k11.levelInfo().id === i, id);
  await page.evaluate(() => { const { P, L } = (window as unknown as CW).__k11.petWorld(), B = L.s2.bosses[0]; P.x = B.C.cx - 170; P.y = 150; P.vy = 0; });
  await expect.poll(async () => (await climb(page)).state).toBe('climb');
};
const climb = (page: Page) => page.evaluate(() => { const { P, L } = (window as unknown as CW).__k11.petWorld(), B = L.s2.bosses[0]; return { state: B.state, hits: B.hits, top: B.C.top, wide: B.C.wide, feet: (P.y as number) + (P.h as number), y: B.C.tiers.map((q) => q.y), summit: B.summitY, st: B.C.f?.st }; });
const standOn = (page: Page, k: number, dx: number) => page.evaluate(([q, d]) => { const { P, L } = (window as unknown as CW).__k11.petWorld(), C = L.s2.bosses[0].C; P.x = C.cx + d; P.y = C.tiers[q].y - (P.h as number) - 1; P.vy = 0; P.inv = 90; }, [k, dx]);

test('THE SNORING HILL: a lost climb goes on from the highest floor, his sneeze throws Kinan to the hat, four runs on the arrow turn the rooster north', async ({ page }) => {
  test.setTimeout(200_000);
  const errors = watch(page);
  await startClimb(page, 'xmas-26');
  await standOn(page, 2, 0);
  await expect.poll(async () => (await climb(page)).top).toBe(2);
  await page.evaluate(() => { const { P } = (window as unknown as CW).__k11.petWorld(); P.hp = 1; P.inv = 0; P.y = 40 * 16; });   /* his last heart, lost */
  await expect.poll(async () => { const c = await climb(page); return Math.abs(c.feet - c.y[2]) < 4 && c.top === 2; }, { timeout: 15_000 }).toBe(true);
  expect(await page.evaluate(() => (window as unknown as CW).__k11.petWorld().P.boots)).toBe(true);   /* the jingle boots come back with him */
  await page.evaluate(() => (window as unknown as CW).__k11.godMode());
  await standOn(page, 4, 80);   /* on his nose: he sneezes, and it lands Kinan on the hat with nobody touching a key */
  await expect.poll(async () => (await climb(page)).state, { timeout: 15_000 }).toBe('fight');
  for (let h = 1; h <= 4; h++) {
    await page.evaluate(() => { const { P, L } = (window as unknown as CW).__k11.petWorld(), B = L.s2.bosses[0]; B.C.f.st = 'rest'; B.C.f.t = 1; P.x = B.C.pads.arrow.x + 58; P.y = B.summitY - 74; P.vy = 0; });
    await expect.poll(async () => (await climb(page)).feet).toBeLessThan((await climb(page)).summit - 40);
    await page.keyboard.down(h % 2 ? 'ArrowRight' : 'ArrowLeft');
    await expect.poll(async () => (await climb(page)).hits, { timeout: 12_000 }).toBe(h);
    await page.keyboard.up(h % 2 ? 'ArrowRight' : 'ArrowLeft');
  }
  await expect.poll(async () => (await climb(page)).state).toBe('friend');
  await expect.poll(async () => (await climb(page)).wide, { timeout: 45_000 }).toBeGreaterThan(470);   /* he wakes, and tips his hat */
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 });
  await page.keyboard.up('ArrowRight');
  expect(errors).toEqual([]);
});

type WheelClimb = { w: { v: number; ice: number; fixed?: boolean }[]; f: { st: string; t: number; x: number; y: number; vx: number; vy: number; pan: number[] }; pads: Record<string, { x: number; y: number; w: number }> };
test('THE FROZEN WHEEL: three kicks thaw each motor, a cabin carries him up, and Yolanda the Yak gets her four turns', async ({ page }) => {
  test.setTimeout(200_000);
  const errors = watch(page);
  await startClimb(page, 'xmas-27');
  await page.evaluate(() => (window as unknown as CW).__k11.godMode());
  const wheel = () => page.evaluate(() => { const C = (window as unknown as CW).__k11.petWorld().L.s2.bosses[0].C as unknown as WheelClimb; return C.w.map((q) => ({ v: q.v, ice: q.ice })); });
  for (const [floor, n] of [[1, 0], [3, 1]]) {
    await standOn(page, floor, 0);
    await page.evaluate((k) => { const q = ((window as unknown as CW).__k11.petWorld().L.s2.bosses[0].C as unknown as WheelClimb).w[k]; q.v = 0; q.ice = 3; }, n);
    await expect.poll(() => page.evaluate(() => ((window as unknown as CW).__k11.petWorld().L.s2.bosses[0].C as unknown as { at: number }).at), { timeout: 5000 }).toBe(floor);
    for (let k = 2; k >= 0; k--) { await page.waitForTimeout(450); await page.keyboard.press('x', { delay: 60 }); await expect.poll(async () => (await wheel())[n].ice, { timeout: 5000 }).toBeLessThanOrEqual(k); }
    expect((await wheel())[n].v).not.toBe(0);   /* it turns */
  }
  /* a cabin on its way up carries him, with nobody touching a key */
  const y0 = await page.evaluate(() => { const { P, L } = (window as unknown as CW).__k11.petWorld(), C = L.s2.bosses[0].C as unknown as WheelClimb & { cx: number }; const m = Object.entries(C.pads).filter(([k]) => k.startsWith('g0')).map(([, q]) => q).sort((a, b) => b.y - a.y).find((q) => (C.w[0].v < 0 ? q.x + q.w / 2 > C.cx + 40 : q.x + q.w / 2 < C.cx - 40))!; P.x = m.x + m.w / 2 - 6; P.y = m.y - (P.h as number) - 2; P.vy = 0; return P.y as number; });
  await expect.poll(() => page.evaluate(() => (window as unknown as CW).__k11.petWorld().P.y as number), { timeout: 15_000 }).toBeLessThan(y0 - 60);
  await standOn(page, 4, -100);
  await expect.poll(async () => (await climb(page)).state, { timeout: 15_000 }).toBe('fight');
  for (let h = 1; h <= 4; h++) {   /* she lands on ice she has cracked already, and the wheel gives her a turn */
    await expect.poll(async () => page.evaluate(() => ((window as unknown as CW).__k11.petWorld().L.s2.bosses[0].C as unknown as WheelClimb).f.st), { timeout: 15_000 }).toBe('tell');
    await page.evaluate(() => { const B = (window as unknown as CW).__k11.petWorld().L.s2.bosses[0], f = (B.C as unknown as WheelClimb).f; f.pan[3] = 1; f.st = 'air'; f.t = 1; f.vx = 0; f.vy = 0; f.x = (B as unknown as { x0: number }).x0 + 3 * 72 + 36; });
    await expect.poll(async () => (await climb(page)).hits, { timeout: 12_000 }).toBe(h);
  }
  await expect.poll(async () => (await climb(page)).state).toBe('friend');
  await expect.poll(async () => (await climb(page)).wide, { timeout: 45_000 }).toBeGreaterThan(470);   /* every light comes on */
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 });
  await page.keyboard.up('ArrowRight');
  expect(errors).toEqual([]);
});

type RocketClimb = { cx: number; f: { st: string; t: number; next: number; num: number[]; burn: number[]; shots: unknown[]; shotT: number }; fly: { k: number; t: number; x: number; ring: { x: number; x0: number; y: number; sway: number } | null; things: unknown[] } | null; gone?: boolean; pads: Record<string, { x: number; y: number; w: number }> };
test('THE MIDNIGHT ROCKET: the lift rises only under his feet, three countdowns, then he steers through the rings and his name lights up', async ({ page }) => {
  test.setTimeout(200_000);
  const errors = watch(page);
  await startClimb(page, 'xmas-28');
  await page.evaluate(() => (window as unknown as CW).__k11.godMode());
  const cage = () => page.evaluate(() => { const { P, L } = (window as unknown as CW).__k11.petWorld(), m = (L.s2.bosses[0].C as unknown as RocketClimb).pads.cage; return { y: m.y, dy: (P.y as number) + (P.h as number) - m.y }; });
  const y0 = (await cage()).y;
  await page.waitForTimeout(400);
  expect((await cage()).y).toBe(y0);   /* nobody on it: it waits */
  await page.evaluate(() => { const { P, L } = (window as unknown as CW).__k11.petWorld(), m = (L.s2.bosses[0].C as unknown as RocketClimb).pads.cage; P.x = m.x + 38; P.y = m.y - (P.h as number) - 2; P.vy = 0; });
  await expect.poll(async () => (await cage()).y, { timeout: 10_000 }).toBeLessThan(y0 - 100);
  await standOn(page, 5, -200);
  await expect.poll(async () => (await climb(page)).state, { timeout: 15_000 }).toBe('fight');
  const fight = () => page.evaluate(() => { const C = (window as unknown as CW).__k11.petWorld().L.s2.bosses[0].C as unknown as RocketClimb; return { st: C.f.st, next: C.f.next, fly: C.fly ? C.fly.k : -1 }; });
  const landOn = (n: number) => page.evaluate((q) => { const { P, L } = (window as unknown as CW).__k11.petWorld(), B = L.s2.bosses[0] as unknown as { x0: number; gateCol: number; summitY: number; C: RocketClimb }, k = B.C.f.num.indexOf(q); B.C.f.shotT = 999; P.x = B.x0 + (k + 0.5) * (B.gateCol * 16 - B.x0) / 5 - 5; P.y = B.summitY - 60; P.vy = 0; }, n);
  for (let h = 1; h <= 3; h++) {
    await expect.poll(async () => (await fight()).st, { timeout: 15_000 }).toBe('count');
    const n0 = (await fight()).next;
    expect(n0).toBe(h + 2);   /* three numbers, then four, then five */
    await landOn(1);   /* the wrong one first: nothing is lost, he is only told which one */
    await page.waitForTimeout(500);
    expect((await fight()).next).toBe(n0);
    for (let n = n0; n >= 1; n--) { await landOn(n); await expect.poll(async () => (await fight()).next, { timeout: 5000 }).toBe(n - 1); }
    await expect.poll(async () => (await climb(page)).hits).toBe(h);
  }
  await expect.poll(async () => (await fight()).fly, { timeout: 10_000 }).toBe(0);
  const x0 = await page.evaluate(() => ((window as unknown as CW).__k11.petWorld().L.s2.bosses[0].C as unknown as RocketClimb).fly!.x);
  await page.keyboard.down('ArrowLeft');   /* he steers */
  await expect.poll(() => page.evaluate(() => ((window as unknown as CW).__k11.petWorld().L.s2.bosses[0].C as unknown as RocketClimb).fly!.x)).toBeLessThan(x0 - 60);
  await page.keyboard.up('ArrowLeft');
  await expect.poll(async () => {   /* every ring comes to him: five letters */
    await page.evaluate(() => { const F = ((window as unknown as CW).__k11.petWorld().L.s2.bosses[0].C as unknown as RocketClimb).fly; if (F) { F.things = []; if (F.ring) { F.ring.x0 = F.x; F.ring.sway = 0; } } });
    return (await climb(page)).state;
  }, { timeout: 45_000, intervals: [100] }).toBe('friend');
  expect((await climb(page)).hits).toBe(4);
  await expect.poll(async () => (await climb(page)).wide, { timeout: 45_000 }).toBeGreaterThan(560);   /* KINAN, all over the sky */
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 });
  await page.keyboard.up('ArrowRight');
  expect(errors).toEqual([]);
});

/* 2026-12-23: a tablet (or phone) turned with a map open: the map was split into pages, its room went to nothing and it covered the buttons */
for (const map of ['the Christmas map', "the main game's map"]) test(`${map} stays whole when a tablet or a phone is turned, again and again`, async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 990 });
  await open(page);
  if (map !== 'the Christmas map') await page.evaluate(() => (window as unknown as { __k11: { worldMap: () => void } }).__k11.worldMap());
  const size = async () => { const c = await page.locator('#owHost .km-canvas').boundingBox(), v = page.viewportSize()!; return c && c.height > 120 && c.x >= 0 && c.y >= 0 && c.x + c.width <= v.width && c.y + c.height <= v.height ? 'whole' : JSON.stringify(c); };
  await expect.poll(size).toBe('whole');
  for (const [width, height] of [[1180, 746], [820, 990], [1180, 746], [390, 844], [844, 390], [390, 844], [1024, 768], [768, 954]]) {
    await page.setViewportSize({ width, height });
    await expect.poll(size, { message: `${width} x ${height}`, timeout: 5000 }).toBe('whole');
    await expect(page.locator('#owPlay')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.screen.owmode .pager')).toBeHidden();
  }
});

/* 2026-12-23: Kinan came down from a good stomp onto a creature that hurt again already. (Until 2026-12-25 the World 12 to 15 castles shared this fight; those that have one of
   their own now are in late-bosses.spec.ts) */
type Summit = { state: string; hits: number; hitCd: number; summitY: number; x0: number; gateCol: number; crab: { x: number; w: number; h: number; st: string; t: number; up: number } | null };
type SW = { __k11: { playLevel: (id: string) => void; storyStop: () => void; petWorld: () => { P: Record<string, number | boolean>; L: { s2: { bosses: Summit[] } } } } };
for (const id of ['xmas-25', '13-castle', '14-castle', '15-castle']) test(`${id}: a good stomp is followed by a safe moment, standing still, steering away and pushing at him`, async ({ page }) => {
  await open(page);
  await page.evaluate((i) => { const k = (window as unknown as SW).__k11; k.storyStop(); k.playLevel(i); }, id);
  await page.waitForFunction((i) => (window as unknown as Win).__k11.levelInfo().id === i, id);
  const boss = () => page.evaluate(() => { const { P, L } = (window as unknown as SW).__k11.petWorld(), B = L.s2.bosses.find((q) => q.summitY != null)!; return { state: B.state, hits: B.hits, hp: P.hp, st: B.crab?.st }; });
  await expect.poll(async () => {
    await page.evaluate(() => { const { P, L } = (window as unknown as SW).__k11.petWorld(), B = L.s2.bosses.find((q) => q.summitY != null)!; if (B.state !== 'crab') { B.state = 'rise'; P.hp = 5; P.x = B.x0 + 30; P.y = B.summitY - (P.h as number) - 1; P.vy = 0; } });
    return (await boss()).state;
  }).toBe('crab');
  const ways = ['still', 'push', 'away'];
  for (let h = 0; h < 3; h++) {
    await page.evaluate(() => { const { P, L } = (window as unknown as SW).__k11.petWorld(), B = L.s2.bosses.find((q) => q.summitY != null)!, c = B.crab!; c.st = 'tired'; c.t = 60; c.up = 0; B.hitCd = 0; c.x = (B.x0 + B.gateCol * 16) / 2; P.hp = 5; P.inv = 0; P.vx = 0; P.x = c.x + c.w / 2 - 4; P.y = B.summitY - c.h - (P.h as number) - 22; P.vy = 2; });
    await expect.poll(async () => (await boss()).hits).toBe(h + 1);
    const key = ways[h] === 'push' ? 'ArrowLeft' : 'ArrowRight';   /* he is knocked to the left */
    if (ways[h] !== 'still') await page.keyboard.down(key);
    await page.waitForTimeout(1100);
    const after = await boss();
    if (ways[h] !== 'still') await page.keyboard.up(key);
    expect(after.hp, ways[h]).toBe(5);
  }
});

/* 2026-12-23: the three finales are each won in a way no other fight in the game is (index.html "THE THREE FINALES"),
   and never by landing on anybody. The built-in robot plays each one to the end in real time after the checks. */
type Fight = { state: string; hp: number; floorY: number; gateL: number; gateR: number; boss: { x: number; y: number; w: number; h: number; hp: number; phase: number; state: string }; log: { ev: string; xf?: string }[];
  xf: { present: { x: number; y: number } | null; carry: boolean; hidden: boolean; seen: number; caught: number; hide: number[]; loops: number; held: boolean; block: { x: number; st: string; cut: number; need: number } | null; done: string[] } };
type FW = { __k11: { arenaInfo: () => Fight; arenaPilot: () => void; arenaSetHp: (n: number) => number; petWorld: () => { P: Record<string, number>; L: { arena: { boss: Record<string, number | string>; xf: Record<string, unknown> } } } } };
const fightNow = (page: Page) => page.evaluate(() => (window as unknown as FW).__k11.arenaInfo());
const put = (page: Page, x: number, up = 0) => page.evaluate(([px, u]) => { const k = (window as unknown as FW).__k11, { P } = k.petWorld(); P.x = px - P.w / 2; P.y = k.arenaInfo().floorY - P.h - u; P.vx = 0; P.vy = 0; }, [x, up]);
async function startFinale(page: Page, id: string) {
  await open(page);
  await page.evaluate((i) => (window as unknown as CW).__k11.playLevel(i), id);
  await page.waitForFunction((i) => (window as unknown as Win).__k11.levelInfo().id === i, id);
  await page.evaluate(() => { const k = (window as unknown as FW & Win).__k11 as unknown as { teleport: (x: number) => void; arenaInfo: () => Fight }; k.teleport((k.arenaInfo().gateL + 5) * 16); });
  await expect.poll(async () => (await fightNow(page)).state).toBe('fight');
  await expect.poll(async () => (await fightNow(page)).boss.state, { timeout: 8000 }).not.toBe('intro');
}
/* landing on them is only a bounce: the meter does not move */
async function stompDoesNothing(page: Page) {
  const f = await fightNow(page), hp = f.boss.hp;
  await page.evaluate(() => { const { P, L } = (window as unknown as FW).__k11.petWorld(), b = L.arena.boss as Record<string, number>; P.inv = 0; P.x = b.x + b.w / 2 - P.w / 2; P.y = b.y - P.h - 14; P.vx = 0; P.vy = 2; });
  await page.waitForTimeout(500);
  expect((await fightNow(page)).boss.hp).toBe(hp);
  await page.evaluate(() => (window as unknown as FW).__k11.arenaSetHp(3));
}
async function finish(page: Page, kind: string) {
  await page.evaluate(() => { (window as unknown as FW).__k11.arenaSetHp(5); (window as unknown as FW).__k11.arenaPilot(); });
  await expect.poll(async () => (await fightNow(page)).boss.state, { timeout: 100_000 }).toBe('friend');
  const hits = (await fightNow(page)).log.filter((e) => e.ev === 'hit');
  expect(hits.length).toBe(3);
  expect(hits.every((h) => h.xf === kind)).toBe(true);   /* all three the new way */
}
test("MOM'S MIDNIGHT PATROL: the flashlight takes the present back, the couch hides him, and she is never stomped", async ({ page }) => {
  test.setTimeout(170_000);
  const errors = watch(page);
  await startFinale(page, 'xmas-6');
  const home = await page.evaluate(() => ((window as unknown as FW).__k11.petWorld().L.arena.xf.home as { x: number }).x);
  await put(page, home);
  await expect.poll(async () => (await fightNow(page)).xf.carry).toBe(true);
  /* right in her light: she sees him, and the present goes back where it was */
  await page.evaluate(() => { const { P, L } = (window as unknown as FW).__k11.petWorld(), A = L.arena, b = A.boss as Record<string, number | string>; A.xf.calm = 0; b.state = 'pace'; b.dir = -1; b.face = -1; b.x = (A.xf.hide as { x: number }[])[1].x + 112; P.x = (b.x as number) - 62; P.vx = 0; });
  await expect.poll(async () => (await fightNow(page)).xf.caught, { timeout: 5000 }).toBe(1);
  await expect.poll(async () => { const f = await fightNow(page); return f.xf.carry ? 'carry' : f.xf.present ? Math.round(f.xf.present.x) : 'none'; }).toBe(Math.round(home));
  /* behind the couch she walks right by */
  await expect.poll(async () => (await fightNow(page)).boss.state, { timeout: 12_000 }).toBe('pace');
  await page.evaluate(() => { const { P, L } = (window as unknown as FW).__k11.petWorld(), A = L.arena, b = A.boss as Record<string, number | string>, c = (A.xf.hide as { x: number }[])[1].x; A.xf.calm = 0; P.inv = 0; b.dir = -1; b.face = -1; b.state = 'pace'; b.x = c + 50; P.x = c - P.w / 2; P.y = (b.y as number) + (b.h as number) - P.h; P.vx = 0; P.vy = 0; });
  await expect.poll(async () => (await fightNow(page)).xf.hidden).toBe(true);
  await page.waitForTimeout(1600);
  const f = await fightNow(page);
  expect(f.xf.caught).toBe(1); expect(f.xf.seen).toBe(0); expect(f.xf.hidden).toBe(true);
  await stompDoesNothing(page);
  await finish(page, 'patrol');
  expect(errors).toEqual([]);
});
test("THE 'REINDEER': with the loose end in his hand, every jump over him takes a loop off; a stomp does nothing", async ({ page }) => {
  test.setTimeout(170_000);
  const errors = watch(page);
  await startFinale(page, 'xmas-12');
  await stompDoesNothing(page);
  const over = () => page.evaluate(() => { const { P, L } = (window as unknown as FW).__k11.petWorld(), b = L.arena.boss as Record<string, number | string>, m = (b.x as number) + (b.w as number) / 2, s = P.x < m ? 1 : -1; b.state = 'puff'; b.t = 200; P.inv = 0; P.x = m - s * 5 - P.w / 2; P.y = (b.y as number) - 44; P.vx = s * 2.6; P.vy = -1; });
  const loops = async () => (await fightNow(page)).xf.loops;
  const n = await loops();
  await over(); await page.waitForTimeout(700);
  expect(await loops()).toBe(n);   /* nothing in his hand: nothing unwinds */
  await page.evaluate(() => { const { P, L } = (window as unknown as FW).__k11.petWorld(), A = L.arena, b = A.boss as Record<string, number | string>, e = A.xf.end as { x: number; y: number }; b.state = 'puff'; b.t = 200; P.inv = 0; P.x = e.x - P.w / 2; P.y = (b.y as number) + (b.h as number) - P.h; P.vx = 0; P.vy = 0; });
  await expect.poll(async () => (await fightNow(page)).xf.held).toBe(true);
  await over();
  await expect.poll(loops, { timeout: 4000 }).toBe(n - 1);
  await finish(page, 'lights');
  expect(errors).toEqual([]);
});
test('THE BLIZZARD WIZARD: a KICK carves his ice block, three statues, and the swan comes first', async ({ page }, info) => {
  test.setTimeout(170_000);
  const errors = watch(page);
  await startFinale(page, 'xmas-18');
  await stompDoesNothing(page);
  await expect.poll(async () => (await fightNow(page)).xf.block?.st, { timeout: 8000 }).toBe('set');
  const touch = /touch|phone|mobile|tablet/.test(info.project.name);
  await page.evaluate(() => { const { P, L } = (window as unknown as FW).__k11.petWorld(), A = L.arena, B = A.xf.block as { x: number }; P.inv = 200; P.face = 1; P.x = B.x - 20; P.vx = 0; });
  if (touch) await page.locator('#powBtn').tap(); else await page.keyboard.press('x', { delay: 60 });
  await expect.poll(async () => { const f = await fightNow(page); return f.xf.done.length ? 9 : f.xf.block?.cut ?? 0; }, { timeout: 5000 }).toBeGreaterThan(0);
  await finish(page, 'statues');
  expect((await fightNow(page)).xf.done).toEqual(['snowman', 'moose', 'swan']);
  expect(errors).toEqual([]);
});
/* 2026-12-23: the big finish of MIDNIGHT (index.html "KNOCK, KNOCK"): the avalanche has a face, Mom throws her old sourdough
   and Kinan kicks it in. Real keys on the laptop, real taps on the tablet. */
type Bread = { hits: number; need: number; mouth: number; kicks: number; bonks: number; clonks: number; hat: number; mom: string; front: number; loaves: { x: number; y: number; st: string; big: boolean }[] };
const bread = async (page: Page) => (await fightNow(page)).xf as unknown as Bread;
const resting = (page: Page, big = false) => expect.poll(async () => (await bread(page)).loaves.some((l) => l.st === 'rest' && l.big === big), { timeout: 12_000 }).toBe(true);
test("MOM'S SOURDOUGH: a KICK or a landing sends a loaf into the snow, a shut mouth gives it back, and the little one is invited in", async ({ page }, info) => {
  test.setTimeout(170_000);
  const errors = watch(page), touch = /touch|phone|mobile|tablet/.test(info.project.name);
  const kick = async () => { await page.evaluate(() => { const { P, L } = (window as unknown as FW).__k11.petWorld(), l = (L.arena.xf.loaves as { x: number; st: string; r: number }[]).find((q) => q.st === 'rest')!; P.inv = 200; P.face = -1; P.x = l.x + l.r + 3; P.y = (window as unknown as FW).__k11.arenaInfo().floorY - P.h; P.vx = 0; P.vy = 0; }); if (touch) await page.locator('#powBtn').tap(); else await page.keyboard.press('x', { delay: 60 }); };
  const calm = (phase: number) => page.evaluate((n) => { const { P, L } = (window as unknown as FW).__k11.petWorld(), b = L.arena.boss; P.inv = 900; b.phase = n; b.state = 'pace'; b.t = 900; }, phase);   /* it waits: the test has the time it needs */
  await startFinale(page, 'xmas-24');
  await calm(1);
  await resting(page); await kick();
  await expect.poll(async () => (await bread(page)).hits).toBe(1);
  expect((await bread(page)).kicks).toBe(1);
  /* no kick needed: a landing on a loaf does it too */
  await resting(page);
  await put(page, (await bread(page)).loaves.find((l) => l.st === 'rest')!.x, 40);
  await expect.poll(async () => (await bread(page)).hits).toBe(2);
  expect((await bread(page)).bonks).toBe(1);
  /* the second round: the mouth is shut, the loaf comes back and lies there again */
  await calm(2);
  await expect.poll(async () => (await bread(page)).hits).toBe(0);
  await resting(page); await kick();
  await expect.poll(async () => (await bread(page)).clonks).toBe(1);
  expect((await bread(page)).hits).toBe(0);
  await resting(page);
  /* back to the start: the robot plays it out, three rounds, and nobody was bad */
  await calm(1);
  await finish(page, 'bread');
  const line = page.locator('#bossLine');
  await expect(line).toBeVisible();
  const first = await line.textContent();
  if (touch) await line.tap(); else await page.keyboard.press('Enter');   /* a finished reader goes on */
  await expect.poll(async () => (await line.isVisible()) ? await line.textContent() : first, { timeout: 8000 }).not.toBe(first);
  await expect.poll(async () => (await bread(page)).hat, { timeout: 40_000 }).toBe(1);
  await expect.poll(async () => (await fightNow(page)).state, { timeout: 40_000 }).toBe('open');
  /* in through the front door */
  await page.evaluate(() => { const { P, L } = (window as unknown as FW).__k11.petWorld(); P.inv = 0; P.x = ((L.arena as unknown as { gateR: number }).gateR - 3) * 16; });
  await page.keyboard.down('ArrowRight');
  await expect.poll(async () => page.evaluate(() => { const { P, L } = (window as unknown as FW).__k11.petWorld(); return P.x > ((L.arena as unknown as { gateR: number }).gateR + 5) * 16; }), { timeout: 8000 }).toBe(true);
  await page.keyboard.up('ArrowRight');
  expect(errors).toEqual([]);
});
for (const mode of ['easy', 'medium', 'hard']) test(`MOM'S SOURDOUGH on ${mode}: every attack can be dodged, and it is won in well under a minute and a half`, async ({ page }) => {
  const errors = watch(page);
  await open(page);
  const r = await page.evaluate(async (m) => {
    type K = { tough: (t: string) => void; playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; arenaBot: (n: number) => void; arenaInfo: () => { gateL: number; state: string; tries: number }; petWorld: () => { P: { hp: number } } };
    const k = (window as unknown as { __k11: K }).__k11; k.tough(m); k.playLevel('xmas-24'); await new Promise((s) => setTimeout(s, 300)); k.storyStop(); k.teleport((k.arenaInfo().gateL - 2) * 16);
    const hp = k.petWorld().P.hp; let f = 0; for (; f < 5400 && k.arenaInfo().state !== 'friend'; f += 2) k.arenaBot(2);
    const a = k.arenaInfo(), out = { state: a.state, tries: a.tries, lost: hp - k.petWorld().P.hp, seconds: f / 60 }; k.tough('medium'); return out;
  }, mode);
  expect(r).toMatchObject({ state: 'friend', tries: 1, lost: 0 });
  expect(r.seconds).toBeLessThan(90);
  expect(errors).toEqual([]);
});
