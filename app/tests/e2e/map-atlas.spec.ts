/* The world maps in the new look (looks/maps.js and looks/maps/<n>.js, 2026-12-26): every map paints without a complaint, the stops are the same ones in the
   same order, every trail can be walked, nothing stands on a stop, and with the look switched off again the original is back, dot for dot. */
import { expect, test } from '@playwright/test';

/* eslint-disable @typescript-eslint/no-explicit-any */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&look=0`;
test.setTimeout(240_000);
for (const xmas of [false, true]) test(`${xmas ? 'the four Christmas maps' : 'the maps of Worlds 1 to 15 and the two trips'}: all painted, same stops, off again = the original`, async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => { if (/look map|\[map\]/.test(m.text())) errors.push(m.text().slice(0, 300)); });
  await page.addInitScript(() => { (window as any).KV_MAPCHECK = {}; const s = JSON.stringify({ unlocked: 165, beaten: [], introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', xopen: true, bonus3dMoved: true, bah12: true, beltSeen: 12, endingSeen: true, s2FinalSeen: true, muted: true }); for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, s); });
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as any; return w.__k11 && w.KinanLevels && w.KinanLevels.ready; });
  if (xmas) await page.locator('#xmasBtn').click(); await page.locator(xmas ? '#xmasGo' : '#startBtn').click(); await page.waitForFunction(() => { const K = (window as any).KINAN; return !!K && K.state().mounted; }, undefined, { timeout: 60_000 });
  expect(await page.evaluate(() => (window as any).KINAN.looked())).toBe(false);
  const r = await page.evaluate(async (x) => {
    const w = window as any, K = w.KINAN, W = x ? K.X : K.W, sum = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0) + ':' + s.length; };
    const told = () => W.map((q: any) => JSON.stringify([q.n, q.size, q.stops.map((s: any) => [s.id, s.name, s.at, s.via, s.hide]), q.props, q.anim, q.roads, q.rivers, q.lakes, q.bridges, q.scatter, q.J, q.edges, q.night]));
    const a = K.full().map(sum), ta = told(), ids = W.map((q: any) => q.stops.map((s: any) => s.id + '|' + s.name).join(','));
    const src = await (await fetch('index.html')).text(), list = (/const MAP_LOOKS = \[([^\]]+)\]/.exec(src) as RegExpExecArray)[1].match(/[\dx][\d.]*/g) as string[];
    for (const f of ['looks/maps.js', ...list.map((n) => `looks/maps/${n}.js`)]) if (!w.KV_MAPS || f !== 'looks/maps.js') await new Promise((ok, no) => { const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = no; document.head.append(s); });
    K.look(w.KV_MAPS); const n = K.full().map(sum), looked = W.filter((q: any) => !q.bonus).every((q: any) => !!q.lk || !q.base), ids2 = W.map((q: any) => q.stops.map((s: any) => s.id + '|' + s.name).join(','));
    const walk: string[] = []; for (const q of W) if (!q.bonus) for (let i = 1; i < q.stops.length; i++) { const g = q.SEGS[i - 1]; if (!g || g.length < 2 || !q.used[i - 1].length) walk.push(`${q.n}: no trail to stop ${i + 1}`); }
    const bad = Object.entries(w.KV_MAPCHECK as Record<string, any[]>).flatMap(([k, v]) => v.filter((e) => /^(stop hidden|name cut off)$/.test(e[0])).map((e) => `${k}: ${e.join(' ')}`)).filter((q) => !/^5: stop hidden .* stop 6/.test(q));   /* (Calgary's sixth stop stands inside the red lattice of the Peace Bridge, as it always did) */
    K.look(null); const b = K.full().map(sum), tb = told();
    return { same: a.map((q: string, i: number) => q === b[i] || W[i].n), changed: n.filter((q: string, i: number) => q !== a[i]).length, count: W.filter((q: any) => !q.bonus).length, told: ta.map((q: string, i: number) => q === tb[i] || W[i].n), ids: ids.map((q: string, i: number) => q === ids2[i] || W[i].n), looked, walk, bad };
  }, xmas);
  expect(errors).toEqual([]); expect(r.looked).toBe(true); expect(r.changed).toBe(r.count);
  expect(r.ids.filter((q: any) => q !== true)).toEqual([]); expect(r.walk).toEqual([]); expect(r.bad).toEqual([]);
  expect(r.told.filter((q: any) => q !== true), 'the world lists are put back').toEqual([]); expect(r.same.filter((q: any) => q !== true), 'the original pictures are back').toEqual([]);
});

test('one map that cannot be painted shows the original; its neighbours keep the new look', async ({ page }) => {
  await page.addInitScript(() => { const s = JSON.stringify({ unlocked: 165, beaten: [], introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', xopen: true, bonus3dMoved: true, beltSeen: 12, endingSeen: true, bah12: true, s2JapanSeen: true, s2FinalSeen: true, muted: true }); for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, s); });
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as any; return w.__k11 && w.KinanLevels && w.KinanLevels.ready; });
  await page.evaluate(() => document.getElementById('startBtn')!.click()); await page.waitForFunction(() => { const K = (window as any).KINAN; return !!K && K.state().mounted; }, undefined, { timeout: 60_000 });
  const r = await page.evaluate(async () => {
    const w = window as any, K = w.KINAN; for (const f of ['maps', 'maps/7', 'maps/8', 'maps/10']) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = `looks/${f}.js`; s.onload = ok; s.onerror = no; document.head.append(s); });
    w.KV_MAPS.def('8', () => { throw new Error('torn paper'); }); K.look(w.KV_MAPS); K.full(); return ['7', '8', '10'].map((n) => { const q = K.W.find((v: any) => String(v.n) === n); return [n, !!q.lk]; });   /* (only the nearest maps keep their pictures) */
  });
  expect(r).toEqual([['7', true], ['8', false], ['10', true]]);
});

/* the first seven worlds beaten, he stands in the seventh, new look on */
async function atSeven(page: import('@playwright/test').Page) {
  await page.addInitScript(() => {
    const lb: Record<string, number> = {}; for (let w = 1; w <= 7; w++) for (const q of ['1', '2', '3', '4', 'fort', '5', '6', 'secret', '7', '8', 'castle']) lb[`${w}-${q}`] = 1;
    const s = JSON.stringify({ unlocked: 165, beaten: [], levelsBeaten: lb, wmap: { w: 7, at: 1 }, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', xopen: true, bonus3dMoved: true, beltSeen: 12, endingSeen: true, bah12: true, s2JapanSeen: true, s2FinalSeen: true, bTour: 1, muted: true });
    for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, s);
  });
  await page.goto(BASE.replace('look=0', 'look=1')); await page.waitForFunction(() => { const w = window as any; return w.__k11 && w.KinanLevels && w.KinanLevels.ready; });
  await page.evaluate(() => document.getElementById('startBtn')!.click()); await page.waitForFunction(() => { const K = (window as any).KINAN; return !!K && K.state().mounted; }, undefined, { timeout: 60_000 });
}
test('a map painted a little at a time is the same map as one painted at once, and the page stays awake meanwhile', async ({ page }) => {
  await atSeven(page);
  const r = await page.evaluate(async () => {
    const w = window as any, K = w.KINAN, out: any[] = [], sum = (c: HTMLCanvasElement) => { const d = new Uint32Array(c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.buffer); let h = 0; for (let i = 0; i < d.length; i++) h = Math.imul(h ^ d[i], 16777619); return h >>> 0; };
    const print = (q: any) => [sum(q.base), ...q.overs.map((o: any) => sum(o.c)), JSON.stringify([q.wins, q.cars, q.smokes])].join(' ');
    for (const n of [4, 6, 11]) {
      const q = K.W.find((v: any) => v.n === n && !v.bonus); K.unmount(); q.base = null; let ticks = 0; const iv = setInterval(() => ticks++, 0); await K.ready('main', n); clearInterval(iv); const slowly = print(q);
      q.base = null; K.mount(document.querySelector('#owHost'), { world: 1, at: 0 }); K.warp(n, 0); out.push([n, print(q) === slowly, ticks > 5]);
    }
    return out;
  });
  expect(r).toEqual([[4, true, true], [6, true, true], [11, true, true]]);
});
test('the worlds on both sides get painted while he stands in this one', async ({ page }) => {
  await atSeven(page);
  await page.waitForFunction(() => (window as any).KINAN.W.filter((q: any) => q.base && q.lk).map((q: any) => q.n).sort((a: number, b: number) => a - b).join() === '6.5,7,8', undefined, { timeout: 90_000 });
});
