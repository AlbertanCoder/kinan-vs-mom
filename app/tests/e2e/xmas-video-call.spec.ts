import { expect, test, type Page } from '@playwright/test';

/* The video call (2026-12-24): Chenoa lives in Edmonton. Her two lines in the first Christmas level begin with "(on a video call)", and while one of
   them is said a phone with her face is on the screen: clear of Kinan, the top bar, the words and the touch buttons. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Box = { x: number; y: number; w: number; h: number };
type Call = { who: string; k: number; side: number; box: Box; kinan: Box } | null;
type Dev = { playLevel: (id: string) => void; storyStop: () => void; storyNext: () => void; storyLine: (id: string) => string; storyInfo: () => { cur: string | null; queue: string[]; levelSub: string; log: { id: string; clip: string | null }[] }; godMode: (on: boolean) => void;
  teleport: (x: number) => void; step: (n: number, h?: object) => void; talker: () => string; vcall: () => Call; petWorld: () => { P: { x: number } | null; L: { levelId: string; talk: { x: number; id: string; done: boolean }[] } | null } };
type W = Window & { __k11: Dev; KinanLevels: { ready: boolean } };
test.setTimeout(150_000);

async function open(page: Page) {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels?.ready);
  await page.evaluate(() => (window as unknown as W).__k11.playLevel('xmas-1'));
  await page.waitForFunction(() => { const w = (window as unknown as W).__k11.petWorld(); return w.L?.levelId === 'xmas-1' && !!w.P; });
  await page.evaluate(() => { const k = (window as unknown as W).__k11; k.step(3, {}); k.storyStop(); k.godMode(true); });
  return errors;
}
/* only this one line is said: Kinan walks past its spot */
async function say(page: Page, words: string) {
  await page.evaluate((words) => {
    const k = (window as unknown as W).__k11, L = k.petWorld().L!, t = L.talk.find((q) => k.storyLine(q.id).includes(words))!;
    k.storyStop(); for (const q of L.talk) q.done = q !== t; k.teleport(t.x + 4); k.step(2, {});
  }, words);
  await page.waitForFunction((words) => { const k = (window as unknown as W).__k11, c = k.storyInfo().cur; return !!c && k.storyLine(c).includes(words); }, words, { timeout: 20_000 });
}
const LINES = ['Snow forts, little bro?', 'Those are big city magpies'];
const callIn = (page: Page) => page.waitForFunction(() => (window as unknown as W).__k11.vcall()?.k === 1, null, { timeout: 20_000 });
const callGone = (page: Page) => page.waitForFunction(() => (window as unknown as W).__k11.vcall() === null, null, { timeout: 20_000 });

test('both of Chenoa\'s lines are a video call, with their recordings; the phone goes away afterwards; an ordinary line shows none', async ({ page }) => {
  const errors = await open(page);
  for (const words of LINES) {
    await say(page, words); await callIn(page);
    const r = await page.evaluate(() => { const k = (window as unknown as W).__k11, s = k.storyInfo(); return { who: k.vcall()!.who, sub: s.levelSub, line: k.storyLine(s.cur!), clip: s.log[s.log.length - 1].clip, street: k.talker() }; });
    expect(r.who).toBe('CHENOA'); expect(r.line).toMatch(/^\(on a video call\) /); expect(r.sub).toContain(words); expect(r.sub).not.toContain('(on a video call)');   /* the picture says it */
    expect(r.clip).toMatch(/^audio\/talk\/[0-9a-f]{8}\.mp3$/); expect((await page.request.get(URL.replace(/index\.html.*/, r.clip!))).status()).toBe(200);
    expect(r.street, 'nobody on the street moves the mouth').toBe('');
    await page.evaluate(() => (window as unknown as W).__k11.storyStop()); await callGone(page);
  }
  await say(page, 'Too many snowballs up ahead'); await page.waitForTimeout(700);
  expect(await page.evaluate(() => { const k = (window as unknown as W).__k11; return [k.storyInfo().cur !== null, k.vcall()]; })).toEqual([true, null]); expect(errors).toEqual([]);
});

test('running on from Mom\'s toque, the call comes after her words and is not cut off', async ({ page }) => {
  const errors = await open(page);
  const r = await page.evaluate(() => {
    const k = (window as unknown as W).__k11, L = k.petWorld().L!, x = (s: string) => L.talk.find((q) => k.storyLine(q.id).includes(s))!.x; k.teleport(x('SPARE toque') - 24); k.step(2, {}); k.storyStop();
    for (let i = 0; i < 90; i++) k.step(1, { right: true }); const s = k.storyInfo(); k.step(1, { right: false }); return { past: k.petWorld().P!.x > x('Snow forts, little bro?'), now: k.storyLine(s.cur!), next: s.queue.map((q) => k.storyLine(q)) };
  });
  expect(r.past).toBe(true); expect(r.now).toContain('SPARE toque'); expect(r.next[0]).toContain('Snow forts, little bro?');   /* (a 'now' line stops whoever talks before it) */
  await page.evaluate(() => (window as unknown as W).__k11.storyNext()); await callIn(page); expect(errors).toEqual([]);
});

for (const [w, h] of [[640, 360], [667, 375], [932, 430], [430, 932], [1180, 820], [1366, 768]]) test(`the phone is clear of Kinan, the top bar, the words and the buttons (${w} x ${h})`, async ({ page }) => {
  await page.setViewportSize({ width: w, height: h }); const errors = await open(page);
  await page.evaluate(() => { const g = document.querySelector<HTMLElement>('#portraitGate'), b = document.querySelector<HTMLElement>('#rotateAnyway'); if (g && !g.hidden) b!.click(); });
  for (const words of LINES) {
    await say(page, words); await callIn(page); await page.waitForTimeout(500);
    const r = await page.evaluate(() => {
      const k = (window as unknown as W).__k11, v = k.vcall()!, b = v.box, over: string[] = [], hit = (n: string, l: number, t: number, r: number, m: number) => { if (l < b.x + b.w - 1 && r > b.x + 1 && t < b.y + b.h - 1 && m > b.y + 1) over.push(n); };
      for (const e of document.querySelectorAll<HTMLElement>('header.hud, #storyLine, #pad button')) { const q = e.getBoundingClientRect(); if (q.width && !e.hidden) hit(e.id || e.className, q.left, q.top, q.right, q.bottom); }
      hit('Kinan', v.kinan.x - 20, v.kinan.y - 20, v.kinan.x + v.kinan.w + 100, v.kinan.y + v.kinan.h);   /* and what is right ahead of him */
      return { over, inside: b.x >= 0 && b.y >= 0 && b.x + b.w <= innerWidth && b.y + b.h <= innerHeight, wide: b.w, said: !document.querySelector<HTMLElement>('#storyLine')!.hidden };
    });
    expect(r).toMatchObject({ over: [], inside: true, said: true }); expect(r.wide).toBeGreaterThan(100);
    await page.evaluate(() => (window as unknown as W).__k11.storyStop()); await callGone(page);
  }
  expect(errors).toEqual([]);
});
