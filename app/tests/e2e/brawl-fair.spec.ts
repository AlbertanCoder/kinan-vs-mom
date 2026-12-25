import { expect, test, type Page } from '@playwright/test';

/* Family Brawl is lost by being hit, not by jumping (2026-12-25, the review: 126 of 147 lost hearts went off the top, 90 of them without being hurled; running off cost a heart
   0.2 seconds later; on a phone everybody vanished behind the bars). Measured inside the page, one step of the fight at a time. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const SAVE = JSON.stringify({ unlocked: 60, beaten: Array.from({ length: 60 }, (_, i) => i + 1), introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 } });
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(150_000);
async function open(page: Page, more = '') {
  errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((s) => localStorage.setItem('kinan-remaster-v1', s), SAVE); await page.goto(BASE + more);
  await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
  await page.evaluate(() => { const w = window as Any, k = w.__k11;
    w.fight = (arena: number, others = 1) => { k.smash.start({ arena, speed: 'fast', players: ['kinan', 'mom', 'dad'].slice(0, 1 + others).map((who, i) => ({ who, cpu: i > 0 })) }); k.smash.set({ itemsOn: false }); k.smash.setInput(0, { left: false, right: false, up: false, down: false, jump: false, atk: false }); for (let i = 0; i < 600 && k.smash.state().state !== 'fight'; i++) k.step(1, {}); for (let i = 1; i <= others; i++) k.smash.cpu(i, false); k.step(30, {}); };
    w.me = () => k.smash.state().fighters[0]; });
}
test.afterEach(() => { expect(errors).toEqual([]); });

test('nobody loses a heart by jumping, on any stage, not even from the highest shelf with every jump he has', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any[] = [];
    for (let a = 0; a < 11; a++) { w.fight(a); let y = 200, x = 0;   /* the highest place somebody can stand on */
      for (let c = 6 * 16; c < 33 * 16; c += 8) { k.smash.tweak(0, { x: c, y: 0, vx: 0, vy: 1, ko: 0, out: false, stocks: 3, onGround: false, held: true, hurl: false, stun: 0, act: null, inv: 9 }); for (let i = 0; i < 60 && !w.me().onGround; i++) k.step(1, {}); const m = w.me(); if (m.onGround && m.y < y) { y = m.y; x = m.x; } }
      k.smash.tweak(0, { x, y, vx: 0, vy: 0, onGround: true, held: false, stun: 0, act: null, ko: 0, out: false, stocks: 3, airJumps: 1, upUsed: false }); k.step(4, {}); let top = 99;
      let two = false, sp = false; k.smash.setInput(0, { jumpBuf: 8 });   /* a jump, the second one at its top, and the up special at the top of that */
      for (let i = 0; i < 110; i++) { const v = w.me().vy; if (i > 5 && v > -2 && !two) { two = true; k.smash.setInput(0, { jumpBuf: 8 }); } else if (two && !sp && i > 30 && v > -2) { sp = true; k.smash.setInput(0, { fireBuf: 10, upT: 10 }); } k.step(1, { jump: true, up: sp }); if (w.me().ko > 0) break; top = Math.min(top, w.me().y); } k.step(1, { jump: false, up: false });
      out.push({ a, y, top, stocks: w.me().stocks }); } return out; });
  for (const q of r) { expect(q.y, `stage ${q.a}: he stood on its highest place`).toBeLessThan(120); expect(q.top, 'and really jumped').toBeLessThan(q.y - 70); expect(q.stocks, `stage ${q.a}: from y ${q.y} up to ${q.top}`).toBe(3); expect(q.top, `stage ${q.a}: he stays in the picture`).toBeGreaterThan(-70); }
});

test('a hard hit still sends somebody off the top', async ({ page }) => {
  await open(page);
  const n = await page.evaluate(() => { const w = window as Any, k = w.__k11; w.fight(0); const f = k.smash.state().fighters; k.smash.tweak(1, { dmg: 190 }); k.smash.setInput(0, { up: true, atkBuf: 6 });
    for (let i = 0; i < 14 && k.smash.state().fighters[1].dmg === 190; i++) { k.smash.tweak(1, { x: f[0].x, y: f[0].y - 15, inv: 0, onGround: false, vx: 0, vy: -0.5 }); k.step(1, { up: true }); }
    for (let i = 0; i < 90; i++) k.step(1, { up: false }); return k.smash.state().fighters[1].stocks; });
  expect(n).toBe(2);
});

test('he runs off the stage and lets go, or holds back: the edge catches him, on every stage and both sides', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any[] = [];
    for (const a of [0, 1, 3, 4, 5, 6, 7, 8, 9, 10]) for (const dir of [-1, 1])   /* (not the kitchen: a trampoline stands on both of its edges) */
      for (const back of [false, true]) { w.fight(a); const st = k.smash.state().fighters[0], y0 = st.y; let x = (6 + 13) * 16;   /* the floor's end on that side */
      for (; x > 0 && x < 40 * 16; x += dir * 4) { k.smash.tweak(0, { x, y: 176 - 18, vx: 0, vy: 0, onGround: false, held: true, hurl: false, stun: 0, act: null, ko: 0, inv: 9 }); k.step(16, {}); if (w.me().y > 176) break; }
      k.smash.tweak(0, { x: x - dir * 30, y: 176 - 40, vx: 0, vy: 0, onGround: false, held: false, hurl: false, stun: 0, act: null, ko: 0, stocks: 3, inv: 0, move: null }); for (let i = 0; i < 30 && !w.me().onGround; i++) k.step(1, {}); k.step(5, {});
      const go = dir > 0 ? { right: true } : { left: true }, ret = dir > 0 ? { left: true } : { right: true }; let off = false; for (let i = 0; i < 90 && !off; i++) { k.step(1, go); off = !w.me().onGround && w.me().y > y0 + 3; }
      let safe = false; for (let i = 0; i < 110 && !safe; i++) { k.step(1, back ? Object.assign({ left: false, right: false }, ret) : { left: false, right: false }); safe = w.me().onGround; } out.push({ a, dir, back, off, safe, stocks: w.me().stocks }); } return out; });
  for (const q of r) { expect(q.off, JSON.stringify(q)).toBe(true); expect(q.stocks, JSON.stringify(q)).toBe(3); expect(q.safe, JSON.stringify(q)).toBe(true); }
});

test('below the stage there is time for the second jump: a fall lasts more than half a second, and the second time in the air no edge helps', async ({ page }) => {
  await open(page);
  const n = await page.evaluate(() => { const w = window as Any, k = w.__k11; w.fight(5); k.smash.tweak(0, { x: 6 * 16 - 60, y: 170, vx: 0, vy: 2, onGround: false, held: true, stun: 0, act: null, ko: 0, stocks: 3 }); let t = 0; for (; t < 200 && w.me().stocks === 3; t++) k.step(1, {}); return t; });
  expect(n).toBeGreaterThan(30); expect(n).toBeLessThan(120);
});

test('whole fights of the computer players: nobody is out without having been hurt', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11; let lost = 0, fresh = 0;
    for (const a of [3, 5, 9]) { k.smash.start({ arena: a, speed: 'fast', players: ['kinan', 'mom', 'dad'].map((who, i) => ({ who, cpu: i > 0 })) }); k.smash.autopilot(true); let was: Any[] = [];
      for (let i = 0; i < 60 * 240; i++) { k.step(1, {}); const s = k.smash.state(); if (!s || s.state === 'over') break; s.fighters.forEach((f: Any, n: number) => { const q = was[n]; if (q && f.stocks < q.stocks) { lost++; if (q.dmg === 0) fresh++; } was[n] = { stocks: f.stocks, dmg: f.dmg }; }); } k.smash.autopilot(false); } return { lost, fresh }; });
  expect(r.lost).toBeGreaterThan(8); expect(r.fresh, `of ${r.lost} lost hearts`).toBeLessThanOrEqual(1);
});

test('two who stand at the same place make room for each other, and nobody is pushed off an edge', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11; w.fight(5); const s = k.smash.state().fighters; k.smash.tweak(1, { x: s[0].x, y: s[0].y + s[0].h - s[1].h || s[0].y, vx: 0, vy: 0, onGround: true }); k.step(90, {}); const q = k.smash.state().fighters; return { d: Math.abs(q[0].x - q[1].x), on: q[0].onGround && q[1].onGround }; });
  expect(r.d).toBeGreaterThan(5); expect(r.on).toBe(true);
});

test('a phone held sideways: his fighter is never behind the bars or out of the picture, the bars stand beside MENU, the words between the thumbs', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }); const page = await c.newPage(); await open(page, '&touch=1');
  await page.evaluate(() => { const k = (window as Any).__k11; k.smash.start({ arena: 9, speed: 'fast', players: ['kinan', 'mom', 'dad'].map((who, i) => ({ who, cpu: i > 0 })) }); k.smash.autopilot(true); }); await page.waitForTimeout(700);
  const r = await page.evaluate(() => { const k = (window as Any).__k11, menu = [...document.querySelectorAll('.hud button')].map((b) => b.getBoundingClientRect()).filter((b) => b.width > 4)[0]; let seen = 0, hid = 0, worst = 0;
    for (let i = 0; i < 60 * 60; i++) { k.step(1, {}); const s = k.smash.state(); if (!s || s.state === 'over') break; const f = s.fighters[0]; if (s.state !== 'fight' || f.ko > 0 || f.out) continue; const y = (f.y - s.cam.top) * s.cam.z; seen++; if (y < 30 || y > 236) { hid++; worst = Math.max(worst, 30 - y); } }
    const box = (e: Element) => e.getBoundingClientRect(), t = box(document.querySelector('#toast')!), F = k.fit(), px = innerHeight / F.h;
    return { seen, hid, worst, menuTop: menu.top, bars: (F.w - F.right) * px - menu.left, wide: (F.w - F.right - F.left) * px / innerWidth, over: [...document.querySelectorAll('#pad button')].filter((b) => { const q = box(b); return t.width && q.left < t.right && q.right > t.left && q.top < t.bottom && q.bottom > t.top; }).length }; });
  expect(r.seen).toBeGreaterThan(300); expect(r.hid / r.seen, `hidden ${r.hid} of ${r.seen}, worst ${r.worst}`).toBeLessThan(0.02); expect(r.menuTop).toBeLessThan(20); expect(r.bars, 'the bars end before MENU').toBeLessThanOrEqual(1); expect(r.wide, 'and reach from the left edge to it').toBeGreaterThan(0.78); expect(r.over, 'the words lie on no button').toBe(0);
  await c.close();
});

test('held upright the bars are twice as high, with words one can read, and nothing of a fight lies under them; everywhere else they are as before', async ({ browser }) => {
  for (const [w, h, high] of [[390, 844, 40], [360, 640, 40], [820, 1180, 80], [844, 390, 0], [1180, 820, 0]] as const) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), page = await c.newPage(); await open(page, '&touch=1');
    const r = await page.evaluate(async () => { const x = window as Any, k = x.__k11, F = CanvasRenderingContext2D.prototype.fillText, said: Any[] = []; x.fight(0, 2);
      CanvasRenderingContext2D.prototype.fillText = function (this: CanvasRenderingContext2D, t: string, ...q: Any[]) { if (this.canvas.id === 'cv' && /^(MOM|DAD|KINAN ◂|0%)$/.test(t)) said.push([t, parseFloat(/(\d+)px/.exec(this.font)![1]), q[0] + this.measureText(t).width, q[1]]); return (F as Any).call(this, t, ...q); };
      await new Promise((ok) => setTimeout(ok, 400)); CanvasRenderingContext2D.prototype.fillText = F; const f = k.fit(), b = document.querySelector('#cv')!.getBoundingClientRect(); return { f, s: b.width / f.w, said }; });
    const at = `${w} x ${h}`; expect(new Set(r.said.map((q: Any) => q[0])).size, at).toBe(4);
    if (!high) { expect(r.f.bars, at).toBe(30); await c.close(); continue; }
    expect(r.f.bars * r.s, at + ': how high').toBeGreaterThan(high); expect(r.f.top + r.f.bars, at + ': the arena starts below them').toBeLessThanOrEqual(r.f.y);
    for (const q of r.said) { expect(q[1] * r.s, `${at}: ${q[0]}`).toBeGreaterThan(q[0] === '0%' ? 14 : 9.5); expect(q[3], `${at}: ${q[0]} stands in the bars`).toBeLessThan(r.f.top + r.f.bars); }
    await c.close();
  }
});
