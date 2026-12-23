import { expect, test, type CDPSession, type Page } from '@playwright/test';

/* TOYS OF CHRISTMAS WORLD 2 (index.html, tools/season2/toys_w2.py): each toy used once with real keys (laptop) or real touches
   (tablet, phone), the way a player does it: walk up to it, kick or bonk, and go where it lets him. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Key = 'left' | 'right' | 'jump' | 'fire';
type Toy = { k: string; z0: number; z1: number; [q: string]: unknown };
type Dev = { teleport: (x: number) => void; playLevel: (id: string) => void; tough: (k: string) => unknown; storyStop?: () => void; toys2: () => Toy[];
  petWorld: () => { P: { x: number; w: number; vx: number; hp: number; onGround: boolean; dead: boolean }; L: { tw?: { toys2?: unknown[] } } } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };

test.setTimeout(90_000);
class Hands {
  cdp: CDPSession | null = null;
  errors: string[] = [];
  constructor(readonly page: Page, readonly touch: boolean) { page.on('pageerror', (e) => this.errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') this.errors.push(m.text()); }); }
  spot(k: Key) {
    return this.page.evaluate((key) => {
      const f = key === 'jump' || key === 'fire' ? null : document.querySelector('#pad .fpad')?.getBoundingClientRect();
      if (f && f.width) return { x: f.left + f.width * (key === 'left' ? 0.17 : 0.83), y: f.top + f.height / 2 };
      const r = document.querySelector(`#pad [data-k="${key}"]`)!.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }, k);
  }
  async down(k: Key) {
    if (!this.touch) return this.page.keyboard.down({ left: 'ArrowLeft', right: 'ArrowRight', jump: 'Space', fire: 'KeyX' }[k]);
    this.cdp = this.cdp || await this.page.context().newCDPSession(this.page);
    await this.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [await this.spot(k)] });
  }
  async up(k: Key) {
    if (!this.touch) return this.page.keyboard.up({ left: 'ArrowLeft', right: 'ArrowRight', jump: 'Space', fire: 'KeyX' }[k]);
    await this.cdp!.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  async tap(k: Key, ms = 90) { await this.down(k); await this.page.waitForTimeout(ms); await this.up(k); }
  toy(kind: string, n = 0) { return this.page.evaluate(([k, i]) => (window as unknown as Win).__k11.toys2().filter((q) => q.k === k)[i as number], [kind, n] as [string, number]); }
  me() { return this.page.evaluate(() => { const P = (window as unknown as Win).__k11.petWorld().P; return { x: P.x + P.w / 2, dead: P.dead }; }); }
  async level(n: number) {
    await this.page.goto(URL);
    await this.page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
    await this.page.evaluate((id) => { const k = (window as unknown as Win).__k11; k.tough('easy'); k.playLevel(id); }, `xmas-${n}`);
    await this.page.waitForFunction(() => (window as unknown as Win).__k11.toys2().length > 0);
  }
  async at(x: number) { await this.page.evaluate((to) => { const k = (window as unknown as Win).__k11; k.storyStop?.(); k.teleport(to); k.storyStop?.(); }, x); await this.page.waitForTimeout(350); }
  async walk(x: number, slack = 4) {   /* hold right till he is there */
    await this.down('right');
    await this.page.waitForFunction(([to, s]) => { const P = (window as unknown as Win).__k11.petWorld().P; return P.x + P.w / 2 + P.vx * s >= to; }, [x, slack], { polling: 'raf', timeout: 12_000 });
    await this.up('right'); await this.page.waitForTimeout(200);
  }
  async hopOn(x: number) {   /* a small hop up onto something low: the arrow, and a tap on JUMP with the other hand */
    if (!this.touch) { await this.down('right'); await this.tap('jump', 80); await this.over(x); await this.up('right'); await this.page.waitForTimeout(800); return; }
    this.cdp = this.cdp || await this.page.context().newCDPSession(this.page); const a = { ...(await this.spot('right')), id: 0 }, b = { ...(await this.spot('jump')), id: 1 }, send = (type: 'touchStart' | 'touchEnd', touchPoints: typeof a[]) => this.cdp!.send('Input.dispatchTouchEvent', { type, touchPoints });
    await send('touchStart', [a]); await send('touchStart', [a, b]); await this.page.waitForTimeout(60); await this.over(x); await send('touchEnd', []); await this.page.waitForTimeout(800);   /* (till he stands still) */
  }
  over(x: number) { return this.page.waitForFunction((to) => { const P = (window as unknown as Win).__k11.petWorld().P; return P.x + P.w / 2 >= to; }, x, { polling: 'raf', timeout: 4_000 }).catch(() => null); }
  async kick(x: number, did: () => Promise<boolean>) {   /* walk up to it from the left and kick; missed it, or walked past: back a step and again, like anybody */
    for (let i = 0; i < 5; i++) {
      if ((await this.me()).x > x - 6) { await this.down('left'); await this.page.waitForFunction((to) => { const P = (window as unknown as Win).__k11.petWorld().P; return P.x + P.w / 2 <= to; }, x - 40, { polling: 'raf', timeout: 8_000 }); await this.up('left'); await this.page.waitForTimeout(200); }
      await this.walk(x - 14); await this.tap('fire'); await this.page.waitForTimeout(380); if (await did()) return;
    }
    throw new Error(`five kicks at ${x} and nothing happened`);
  }
  till(what: string, kind: string, n: number, timeout = 12_000) {   /* wait for something the toy shows */
    return this.page.waitForFunction(([w, k, i]) => { const q = (window as unknown as Win).__k11.toys2().filter((z) => z.k === k)[i as number]; return !!new Function('q', `return (${w})`)(q); }, [what, kind, n] as [string, string, number], { polling: 'raf', timeout });
  }
}
const isTouch = (name: string) => /touch|phone|mobile|tablet/.test(name);
const num = (q: Toy, k: string) => q[k] as number;
async function start(page: Page, project: string, level: number) { const h = new Hands(page, isTouch(project)); await h.level(level); return h; }

test('the truck: a bonk on its remote, and it drives through the present fort', async ({ page }, info) => {
  const h = await start(page, info.project.name, 7), q = await h.toy('truck'); expect(q.up).toBe(true);
  const rx = (q.rx as number[])[0]; await h.at(rx - 50); await h.walk(rx); await h.tap('jump', 230);
  await h.till('!q.up && q.st === "end"', 'truck', 0); await h.walk(num(q, 'z1') + 20);
  expect(h.errors).toEqual([]);
});
test('the truck at the laundry pit: it left without him and came back; he steps on, and it drives', async ({ page }, info) => {
  const h = await start(page, info.project.name, 7), q = await h.toy('truck', 1), rx = (q.rx as number[])[0]; expect(q.pit).toBeTruthy();
  await h.at(rx - 50); await h.walk(rx); await h.tap('jump', 230); await h.till('q.v < -0.5', 'truck', 1, 20_000); await h.till('q.st === "home"', 'truck', 1, 15_000);
  for (let i = 0; i < 5 && !(await h.toy('truck', 1)).on; i++) { if (i) await h.at(rx + 10); await h.walk(num(q, 'xa') - 24); await h.hopOn(num(q, 'xa') - 2 + i * 3); }   /* (let go early: he glides on) */
  await h.till('q.on && q.v > 0.5', 'truck', 1); expect(h.errors).toEqual([]);
});
test('the curling stone: a kick sends it into the net, and the boards go up', async ({ page }, info) => {
  const h = await start(page, info.project.name, 8), q = await h.toy('stone'), x = (q.stones as [number, number, string][])[0][0];
  await h.at(x - 60); await h.kick(x, async () => Math.abs(((await h.toy('stone')).stones as [number][])[0][0] - x) > 10); await h.till('q.goals === 1', 'stone', 0); await h.walk(num(q, 'z1') + 10);
  expect(h.errors).toEqual([]);
});
test('the loose wagon: a kick calls it, a kick on its roof takes him over the gap', async ({ page }, info) => {
  const h = await start(page, info.project.name, 9), q = await h.toy('cart'); expect(q.side).toBe(1);
  await h.at(num(q, 'lever') - 45); await h.kick(num(q, 'lever'), async () => (await h.toy('cart')).side !== 1); await h.till('q.side === -1', 'cart', 0);
  await h.walk(num(q, 'xa') + 50); expect((await h.toy('cart')).on).toBe(true); await h.tap('fire'); await h.till('q.side === 1', 'cart', 0);
  await h.walk(num(q, 'z1') + 10); expect(h.errors).toEqual([]);
});
test('the cookie house: he eats his way through', async ({ page }, info) => {
  const h = await start(page, info.project.name, 10), q = await h.toy('cookie'); await h.at(num(q, 'front') - 50);
  for (let i = 0; i < 9 && (await h.toy('cookie')).front; i++) { await h.walk(num(await h.toy('cookie'), 'front') - 9, 1); await h.tap('fire'); await page.waitForTimeout(420); }
  expect((await h.toy('cookie')).front).toBe(0); await h.walk(num(q, 'z1') + 20); expect(h.errors).toEqual([]);
});
test('the cookie tower and the sugar cube: two bites make a bridge, one bite makes a raft', async ({ page }, info) => {
  const h = await start(page, info.project.name, 10), q = await h.toy('tower'); await h.at(num(q, 'front') - 50); await h.walk(num(q, 'front') - 9, 1);
  for (let i = 0; i < 4 && (await h.toy('tower')).st === 'up'; i++) { await h.tap('fire'); await page.waitForTimeout(420); }
  await h.till('q.st === "down"', 'tower', 0); await h.walk(num(q, 'far') + 20);
  const c = await h.toy('cube'); await h.at(num(c, 'front') - 50); await h.walk(num(c, 'front') - 9, 1); await h.tap('fire'); await h.till('q.st === "float"', 'cube', 0);
  await h.walk(num(c, 'xa') + 24); await h.till('q.on && q.x > q.xa + 40', 'cube', 0); expect(h.errors).toEqual([]);
});
test('the clouds: kicks paddle one over the gap; rain in the sun makes a rainbow', async ({ page }, info) => {
  const h = await start(page, info.project.name, 11), q = await h.toy('cloud', 1); expect(num(q, 'max')).toBeGreaterThan(2);
  await h.at(num(q, 'xa') - 45); await h.walk(num(q, 'x') + 30); await h.till('q.on', 'cloud', 1);
  for (let i = 0; i < 4 && (await h.toy('cloud', 1)).on && num(await h.toy('cloud', 1), 'x') + num(await h.toy('cloud', 1), 'w') < num(q, 'xb') - 6; i++) { await h.tap('fire'); await h.till('Math.abs(q.vx) < 0.7', 'cloud', 1); }
  await h.walk(num(q, 'xb') + 14);
  const r = await h.toy('cloud', 2); expect(r.rain).toBe(true); await h.at(num(r, 'x') - 60);   /* the grey one hangs over his head: under it, a jump and a kick */
  for (let i = 0; i < 6 && num(await h.toy('cloud', 2), 'x') + num(r, 'w') / 2 < num(r, 'sun') - 20; i++) { await h.walk(num(await h.toy('cloud', 2), 'x') - 8); await h.tap('fire'); await page.waitForTimeout(200); await h.till('Math.abs(q.vx) < 0.05', 'cloud', 2); }
  for (let i = 0; i < 8 && !(num(await h.toy('cloud', 2), 'bow') > 0); i++) {   /* it is in the sun now: jump up through it and stand on it, and it rains */
    const to = num(await h.toy('cloud', 2), 'x') + num(r, 'w') / 2, x = (await h.me()).x;
    if (x > to + 14) { await h.down('left'); await page.waitForFunction((t) => { const P = (window as unknown as Win).__k11.petWorld().P; return P.x + P.w / 2 <= t; }, to + 8, { polling: 'raf', timeout: 8_000 }); await h.up('left'); await page.waitForTimeout(200); }
    else if (x < to - 14) await h.walk(to - 4);
    await h.tap('jump', 260); await page.waitForTimeout(900);
  }
  expect(num(await h.toy('cloud', 2), 'bow')).toBeGreaterThan(0); expect((await h.me()).dead).toBeFalsy(); expect(h.errors).toEqual([]);
});
test('the red nose: a kick turns it, and what it shines on carries him over', async ({ page }, info) => {
  const h = await start(page, info.project.name, 12), n = await page.evaluate(() => (window as unknown as Win).__k11.toys2().filter((q) => q.k === 'lamp').findIndex((q) => q.mode === 'turn'));
  const q = await h.toy('lamp', n); await h.at(num(q, 'lx') - 55); await h.kick(num(q, 'lx'), async () => (await h.toy('lamp', n)).at === 1);
  const over = (q.pads as [number, number, number, number][]).reduce((a, p) => Math.max(a, p[1]), 0); await h.walk(over + 16); expect((await h.me()).x).toBeGreaterThan(over);
  expect(h.errors).toEqual([]);
});
