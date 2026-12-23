import { expect, test, type CDPSession, type Page } from '@playwright/test';

/* The toys of Christmas World 1 (index.html "TOYS OF CHRISTMAS WORLD 1"), played with real keys (laptop) and real touches (tablet,
   phone): the snowball, the shiny and the magpies, the chimneys, the wrapping machine, the lanterns, the sleeper in the armchair. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
/* (the garlands of bells hang in the same list since 2026-12-23: they are left out of the counting) */
type Toy = { k: string; c: number; r: number; x: number; y: number; o: Record<string, unknown>; s: string; done?: boolean; left?: number; press: number; stuck: number; lit: number; calm?: number; n: number; f: number; free?: number; has?: boolean };
type Dev = { teleport: (x: number) => void; playLevel: (id: string) => void; tough: (k: string) => unknown; storyStop: () => void; s2audit: () => { unreach: unknown[]; issues: unknown[] }; foes: () => { alive: boolean }[];
  petWorld: () => { P: { x: number; y: number; w: number; h: number; vx: number; hp: number; onGround: boolean }; L: { t1?: { box: unknown }; s2: { toy1: Toy[] } } } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };
type Key = 'left' | 'right' | 'jump' | 'fire';
test.setTimeout(120_000);
class Hands {   /* Kinan's hands: the keyboard, or fingers on the game's own cross and buttons (several at once) */
  cdp: CDPSession | null = null; held: Key[] = []; errors: string[] = [];
  constructor(readonly page: Page, readonly touch: boolean) { page.on('pageerror', (e) => this.errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') this.errors.push(m.text()); }); }
  spot(k: Key) {
    return this.page.evaluate((key) => {
      const f = key === 'left' || key === 'right' ? document.querySelector('#pad .fpad')?.getBoundingClientRect() : null;
      if (f && f.width) return { x: f.left + f.width * (key === 'left' ? 0.17 : 0.83), y: f.top + f.height / 2 };
      const r = document.querySelector(`#pad [data-k="${key}"]`)!.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }, k);
  }
  async fingers(up = false) {   /* (a finger that goes up: all of them up, and the others down again at once) */
    this.cdp = this.cdp || await this.page.context().newCDPSession(this.page); const pts = [];
    for (const k of this.held) pts.push({ ...await this.spot(k), id: ['left', 'right', 'jump', 'fire'].indexOf(k) + 1 });
    if (up) await this.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); if (pts.length) await this.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pts });
  }
  async down(k: Key) { this.held.push(k); if (this.touch) await this.fingers(); else await this.page.keyboard.down({ left: 'ArrowLeft', right: 'ArrowRight', jump: 'Space', fire: 'KeyX' }[k]); }
  async up(k: Key) { this.held = this.held.filter((q) => q !== k); if (this.touch) await this.fingers(true); else await this.page.keyboard.up({ left: 'ArrowLeft', right: 'ArrowRight', jump: 'Space', fire: 'KeyX' }[k]); }
  async tap(k: Key, ms = 90) { await this.down(k); await this.page.waitForTimeout(ms); await this.up(k); }
  async enter(level: number, toy: number, from: number, tough = 'medium') {   /* start `from` columns beside a toy */
    await this.page.goto(URL);
    await this.page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
    await this.page.evaluate(([id, t]) => { const k = (window as unknown as Win).__k11; k.tough(t); k.playLevel(id); }, [`xmas-${level}`, tough]);
    const a = await this.page.evaluate(() => { const r = (window as unknown as Win).__k11.s2audit(); return r.unreach.length + r.issues.length; }); expect(a, 'reach check').toBe(0);
    await this.go(toy, from);
  }
  async go(toy: number, from: number) { await this.page.evaluate(([i, d]) => { const k = (window as unknown as Win).__k11; k.teleport((k.petWorld().L.s2.toy1.filter((q) => q.k !== 'tune')[i].c + d) * 16); k.storyStop(); }, [toy, from]); await this.page.waitForFunction(() => { const w = (window as unknown as Win).__k11; w.storyStop(); return w.petWorld().P.onGround && !!w.petWorld().L.t1; }, null, { polling: 'raf' }); }
  /* until something is true of the toy (t), all toys (a), Kinan (p: col, row of his feet, hp) or the box he is in (b) */
  until(toy: number, what: string, timeout = 15_000) {
    return this.page.waitForFunction(([i, src]) => { const k = (window as unknown as Win).__k11, w = k.petWorld(), P = w.P; k.storyStop(); return !!new Function('t', 'a', 'p', 'b', `return ${src}`)(w.L.s2.toy1.filter((q) => q.k !== 'tune')[i as number], w.L.s2.toy1.filter((q) => q.k !== 'tune'), { c: (P.x + P.w / 2) / 16 - w.L.s2.toy1.filter((q) => q.k !== 'tune')[i as number].c, r: (P.y + P.h) / 16 - 1 - w.L.s2.toy1.filter((q) => q.k !== 'tune')[i as number].r, hp: P.hp, g: P.onGround, vx: P.vx }, w.L.t1?.box); }, [toy, what] as const, { polling: 'raf', timeout });
  }
  /* nobody else about: the monsters walk where they like, and these two tests are about the toy alone */
  alone() { return this.page.evaluate(() => { for (const m of (window as unknown as Win).__k11.foes()) m.alive = false; }); }
  hp() { return this.page.evaluate(() => (window as unknown as Win).__k11.petWorld().P.hp); }
}
const isTouch = (name: string) => /touch|phone|mobile|tablet/.test(name);
const hands = (page: Page, name: string) => new Hands(page, isTouch(name));

test('1 the snowball: walking behind it is enough to plug the pit; from the hill it bowls over the snowmen and is the step over the wall', async ({ page }, info) => {
  const h = hands(page, info.project.name); await h.enter(1, 0, -3); const hp = await h.hp();
  await h.down('right'); await h.until(0, 't.done'); await h.until(0, 'p.c > 16 && p.g'); await h.up('right'); expect(await h.hp()).toBe(hp);
  await h.go(4, -3); await h.down('right'); await h.until(4, 'a[5].left === 0'); await h.until(4, 'Math.abs(p.vx) < 0.1 && p.c > 20'); await h.down('jump'); await page.waitForTimeout(350); await h.up('jump');
  await h.until(4, 'p.g && p.r < 2'); await h.down('jump'); await h.until(4, 'p.c > 27'); await h.up('jump'); await h.up('right'); expect(h.errors).toEqual([]);
});
test('2 the shiny: thrown on the plate, three magpies hold the bridge down; six of them carry him over the house', async ({ page }, info) => {
  const h = hands(page, info.project.name); await h.enter(2, 1, -2); const hp = await h.hp();
  await h.down('right'); await h.until(1, "t.s === 'carry' && p.c > 7"); await h.up('right'); await h.tap('fire'); await h.until(1, 't.press === 10'); await h.down('right'); await h.until(1, 'p.c > 28 && p.g'); await h.up('right'); expect(await h.hp()).toBe(hp);
  await h.go(2, -2); await h.down('right'); await h.until(2, "t.s === 'carry' && p.c > 7"); await h.up('right'); await h.until(2, 't.up'); await h.down('jump'); await h.until(2, 'p.r < -10'); await h.down('right'); await h.until(2, 'p.c > 13'); await h.up('jump'); await h.until(2, 'p.g && p.r < -7'); await h.up('right'); expect(h.errors).toEqual([]);
});
test('3 the chimneys: one puffs him up on the roof; a present in the first makes the second puff for two', async ({ page }, info) => {
  const h = hands(page, info.project.name); await h.enter(3, 0, -4); await h.down('right'); await h.until(0, 'p.c > -1.2'); await h.tap('jump', 260); await h.until(0, 'p.g && p.r < -5 && p.c > 2'); await h.up('right');
  await h.go(4, -6); await h.down('right'); await h.until(4, 'p.c > -3.6'); await h.up('right'); await h.tap('fire'); await h.until(4, 't.stuck > 0');
  await h.go(5, -3); await h.down('right'); await h.until(5, 'p.c > -1.4'); await h.tap('jump', 260); await h.until(5, 'p.g && p.r < -8 && p.c > 2'); await h.up('right'); expect(h.errors).toEqual([]);
});
test('4 the wrapping machine: a present walks past the monsters and through the door; the claw carries it over the cocoa; KICK bursts out', async ({ page }, info) => {
  const h = hands(page, info.project.name); await h.enter(4, 0, -3); const hp = await h.hp(); await h.down('right'); await h.until(0, 'b && t.busy === 0'); await h.until(0, '!b && p.c > 22'); await h.up('right'); expect(await h.hp()).toBe(hp);
  await h.go(3, -3); await h.down('right'); await h.until(4, 'b && p.c > 0'); await h.up('right'); await h.until(4, 't.has', 9_000).catch(async () => { await h.tap('left', 60); }); await h.until(4, '!t.has && p.g && p.c > 18'); await h.tap('fire'); await h.until(4, '!b'); expect(await h.hp()).toBe(hp); expect(h.errors).toEqual([]);
});
test('5 the lanterns: a lit one unrolls a road over the pit; the four in the white-out blow the storm away', async ({ page }, info) => {
  const h = hands(page, info.project.name); await h.enter(5, 0, -3); await h.alone(); const hp = await h.hp(); await h.down('right'); await h.until(0, 't.lit && p.c > 14 && p.g'); await h.up('right'); expect(await h.hp()).toBeGreaterThanOrEqual(hp);
  for (const [i, from] of [[6, -2], [7, 0], [8, -1]] as const) { await h.go(i, from); await h.down('right'); await h.until(i, 't.lit'); await h.up('right'); } expect(await page.evaluate(() => (window as unknown as Win).__k11.petWorld().L.s2.toy1[6].calm || 0)).toBe(0);
  await h.go(8, 0); await h.down('right'); await h.until(6, 't.calm'); await h.until(9, 'p.c > 15 && p.g'); await h.up('right'); expect(h.errors).toEqual([]);
});
test('6 the sleeper: CREAK, then standing still is enough and walking on is not; the duck makes Mom look away', async ({ page }, info) => {
  const h = hands(page, info.project.name); await h.enter(6, 0, -8); await h.alone(); const hp = await h.hp(); await h.down('right'); await h.until(0, "t.s === 'hm'"); await h.up('right'); await h.until(0, "t.s === 'zz' && p.c > -6");
  await page.waitForTimeout(900); await h.down('right'); await h.until(0, "t.s === 'got'"); await h.up('right'); await h.until(0, "t.s === 'zz' && p.c < -8.5"); expect(await h.hp()).toBeGreaterThanOrEqual(hp);   /* back to the start, no heart lost */
  await h.go(2, -16); await h.down('right'); await h.until(2, 'p.c > -15'); await h.up('right'); await h.tap('fire'); await h.until(2, 't.f > 0'); await h.down('right'); await h.until(2, 'p.c > -0.6'); await h.up('right'); await h.until(2, 't.f < 0'); await h.down('right'); await h.until(2, 'p.c > 13'); await h.up('right'); expect(await h.hp()).toBeGreaterThanOrEqual(hp); expect(h.errors).toEqual([]);
});
