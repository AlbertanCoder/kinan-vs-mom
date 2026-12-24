import { expect, test, type Page } from '@playwright/test';

/* CHENOA'S LAST COOKIE (4-2, index.html XF.lids): one cookie, silver lids, watch closely. The right lid is a point; a wrong
   one costs nothing but time (and her plates), shows where the cookie was, and she shuffles again. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Lid = { k: number; slot: number; x: number };
type Win = Window & { KinanLevels: { ready: boolean }; __k11: { playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, h?: Record<string, boolean>) => void; tough: (k: string) => void; hurtMe: () => void;
  petWorld: () => { P: { x: number; y: number; w: number; h: number; vy: number; hp: number; inv: number; dead: boolean; face: number }; L: { arena: { state: string; gateL: number; floorY: number; boss: { hp: number; phase: number; state: string }; xf: { st: string; t: number; lids: Lid[]; cookie: number; picks: number; miss: number } } } } } };

async function toPick(page: Page) {
  return page.evaluate(() => {
    const k = (window as unknown as Win).__k11; let n = 0;
    const A = () => k.petWorld().L.arena;
    for (; n < 4000 && !(A().state === 'fight' && A().xf?.st === 'pick'); n++) { const { P } = k.petWorld(); P.inv = 99; k.step(1, { left: false, right: A().state === 'wait', jump: false }); }
    return { st: A().xf.st, n: A().xf.lids.length, hp: A().boss.hp, slots: A().xf.lids.map((l) => l.slot).sort().join() };
  });
}
/* over the lid he wants, then let him fall on it */
const hop = (page: Page, right: boolean) => page.evaluate((right) => {
  const k = (window as unknown as Win).__k11, { P, L } = k.petWorld(), X = L.arena.xf, l = right ? X.lids[X.cookie] : X.lids.find((q) => q.k !== X.cookie)!;
  P.x = l.x - P.w / 2; P.y = L.arena.floorY - 60; P.vy = 2; k.step(14, { left: false, right: false, jump: false }); return { st: X.st, hp: L.arena.boss.hp, picks: X.picks, miss: X.miss };
}, right);
const kick = (page: Page) => page.evaluate(() => {
  const k = (window as unknown as Win).__k11, { P, L } = k.petWorld(), X = L.arena.xf, l = X.lids[X.cookie];
  P.x = l.x - 24 - P.w / 2; P.y = L.arena.floorY - P.h; P.vy = 0; P.face = 1; k.step(2, { left: false, right: true, jump: false }); k.step(16, { right: false, tapFire: true }); return { st: X.st, hp: L.arena.boss.hp };
});

test('the last cookie: a wrong lid shuffles again, the right one counts (from round two on MEDIUM twice in a row: once is luck), KICK works too, and a lost fight keeps the points he had', async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); }); page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.tough('medium'); k.playLevel('xmas-20'); });
  await page.waitForFunction(() => !!(window as unknown as Win).__k11.petWorld()?.L?.arena);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.storyStop(); k.teleport((k.petWorld().L.arena.gateL - 2) * 16); });
  expect(await toPick(page)).toMatchObject({ st: 'pick', n: 3, hp: 3, slots: '0,1,2' });
  expect(await hop(page, false)).toMatchObject({ st: 'wrong', hp: 3, miss: 1 });
  expect(await toPick(page)).toMatchObject({ st: 'pick', hp: 3 });
  expect(await hop(page, true)).toMatchObject({ hp: 2 });
  expect(await toPick(page)).toMatchObject({ st: 'pick', n: 3, hp: 2 });
  expect(await kick(page)).toMatchObject({ st: 'wrong', hp: 2 });   /* 'LUCKY! ONCE MORE!': she shuffles again, and nothing is lost */
  expect(await toPick(page)).toMatchObject({ st: 'pick', n: 3, hp: 2 });
  expect(await kick(page)).toMatchObject({ hp: 1 });
  expect(await toPick(page)).toMatchObject({ st: 'pick', n: 4, hp: 1, slots: '0,1,2,3' });
  /* out of hearts in round 3: he is back in round 3 (every Christmas boss keeps the points he made), nothing picked yet */
  const again = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; for (let i = 0; i < 9 && k.petWorld().L.arena.state === 'fight'; i++) { k.petWorld().P.hp = 1; k.hurtMe(); k.step(30, { left: false, right: false, jump: false }); }
    for (let i = 0; i < 900 && k.petWorld().P.dead; i++) k.step(1, {}); for (let i = 0; i < 400 && k.petWorld().L.arena.state !== 'fight'; i++) k.step(1, { right: true });
    const A = k.petWorld().L.arena; return { dead: !!k.petWorld().P.dead, hp: A.boss?.hp ?? 3, picks: A.xf?.picks ?? 0 };
  });
  expect(again).toMatchObject({ dead: false, hp: 1, picks: 0 });
  expect(errors).toEqual([]);
});
