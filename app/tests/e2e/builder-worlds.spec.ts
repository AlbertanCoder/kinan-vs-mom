import { expect, test, type Page } from '@playwright/test';

/* The big editor, step 5 (2026-12-25): his own worlds, and sharing by code, QR picture or link (builder/worlds.js). */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const KEY = 'kinan-remaster-v1';
const SAVE = { unlocked: 1, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, beltSeen: 0, bTour: 1, bonus3dMoved: true, bah12: true };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(150_000);
test.beforeEach(() => { errors = []; });
test.afterEach(() => { expect(errors).toEqual([]); });

const run = <R, A>(page: Page, f: (k: Any, a: A) => R | Promise<R>, a?: A): Promise<R> => page.evaluate(([src, arg]) => new Function('k', 'a', `return (${src})(k, a)`)((window as Any).__k11, arg), [f.toString(), a] as [string, A]) as Promise<R>;
async function open(page: Page, hash = '') {
  page.on('pageerror', (e) => errors.push(e.message)); page.on('dialog', (d) => { errors.push('a dialog: ' + d.message()); void d.dismiss(); });
  await page.addInitScript(([k, a]) => { if (!localStorage.getItem('seeded')) { localStorage.setItem('seeded', '1'); localStorage.setItem(k, a); localStorage.setItem(k + '-backup', a); } }, [KEY, JSON.stringify(SAVE)]);
  await page.goto(BASE + hash); await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
  await run(page, (k) => { k.builder.menu(); }); await page.waitForFunction(() => !!(window as Any).KV_WORLDS);
}
const press = async (page: Page, q: string) => { await page.locator(q).first().waitFor({ state: 'attached' }); await page.evaluate((s) => (document.querySelector(s) as HTMLElement).click(), q); };
const saved = (page: Page): Promise<Any> => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
/* some small levels: a candle on the way, and the flag close by */
const make = (page: Page, n: number) => run(page, (k, m: number) => { for (let i = 0; i < m; i++) { k.builder.make('short'); const b = k.builder.build(); b.name = 'Lev ' + (i + 1); b.candles = [[5, 10]]; b.goal = [12, 10]; b.id = 'bx' + i; } k.builder.menu(); }, n);
const beat = async (page: Page) => { await page.waitForTimeout(120); await run(page, (k) => { for (let i = 0; i < 400 && k.where().x < 11.5 * 16; i++) k.step(1, { right: true, jump: false }); k.step(3, { right: true }); }); };
const add = async (page: Page, q: string, name: string) => { await press(page, q); await page.locator('.bcard', { hasText: name }).locator('[data-use]').click(); };

test('a world made with taps: levels, order, a moved place, a look, a secret; saved and there after a reload', async ({ page }) => {
  await open(page); await make(page, 4); await press(page, '[data-folder=worlds]'); await press(page, '#kwNew'); await expect(page.locator('.kwtip')).toContainText('+ Level');
  await add(page, '#kwAdd', 'Lev 1'); await add(page, '#kwAdd', 'Lev 2'); await add(page, '#kwAdd', 'Lev 3'); await expect(page.locator('.kwnode')).toHaveCount(3);
  const n = (await page.locator('.kwnode').nth(1).boundingBox())!, m = (await page.locator('#kwMap').boundingBox())!, x = n.x + n.width / 2, y = n.y + n.height / 2, up = m.height > m.width * 1.05, before = (await saved(page)).myWorlds[0].lv[1].at;
  await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + 20, y + 20, { steps: 3 }); await page.mouse.move(m.x + m.width * (up ? 0.92 : 0.96), m.y + m.height * (up ? 0.96 : 0.92), { steps: 5 }); await page.mouse.up();
  expect(before).toEqual([1, 2]); expect((await saved(page)).myWorlds[0].lv[1].at).toEqual([11, 5]); await expect(page.locator('.kwtip')).toContainText('Play');
  await page.locator('.kwnode').nth(0).click(); await press(page, '#kwLate'); expect((await saved(page)).myWorlds[0].lv.map((q: Any) => q.b)).toEqual(['bx1', 'bx0', 'bx2']);
  await page.locator('.kwnode.sel').click(); await add(page, '#kwSecret', 'Lev 4'); await press(page, '#kwLook'); await page.locator('#kwName').fill('Snack <Land>'); await page.locator('#kwName').blur();
  await page.reload(); await page.waitForFunction(() => (window as Any).__k11 && (window as Any).KinanLevels?.ready); await run(page, (k) => { k.builder.menu(); }); await press(page, '[data-folder=worlds]'); await expect(page.locator('.kwname')).toHaveText('Snack Land');
  const w = (await saved(page)).myWorlds[0]; expect([w.look, w.secret.b, w.secret.on]).toEqual([1, 'bx3', 'bx2']);
});

test('playing it: one after the other, the secret after every candle, then the castle; the world is beaten', async ({ page }) => {
  await open(page); await make(page, 4);
  await run(page, (k) => { const B = k.builder; B.edit(3); const b = B.build(); b.x.boss = { look: 'a:snowman' }; b.x.t.push(['boss', 20, 4, 14, 7]); b.x.goal = { k: 'flag' }; B.menu(); });
  await press(page, '[data-folder=worlds]'); await press(page, '#kwNew'); await add(page, '#kwAdd', 'Lev 1'); await add(page, '#kwAdd', 'Lev 2'); await add(page, '#kwSecret', 'Lev 3');
  await press(page, '#kwCastle'); await expect(page.locator('[data-use]')).toHaveCount(1); await page.locator('[data-use]').click(); await press(page, '#kwPlay');
  await expect(page.locator('.kwnode')).toHaveCount(3); await expect(page.locator('.kwnode.shut')).toHaveCount(2); await press(page, '.kwnode.castle'); await expect(page.locator('#toast')).toContainText('every level');
  await press(page, '#kwGo'); await beat(page); await expect(page.locator('.kwnode.done')).toHaveCount(1); await expect(page.locator('#kwBar')).toContainText('Lev 2');
  await press(page, '#kwGo'); await page.waitForTimeout(120); await page.locator('#menuBtn').click(); await expect(page.locator('#mapBtnP')).toContainText('My world'); await press(page, '#mapBtnP'); await expect(page.locator('#kwMap')).toBeVisible();
  await press(page, '#kwGo'); await beat(page); await expect(page.locator('#toast')).toContainText('secret'); await expect(page.locator('.kwnode.secret')).toBeVisible(); await expect(page.locator('.kwnode.shut')).toHaveCount(0);
  await press(page, '.kwnode.castle'); await press(page, '#kwGo'); await beat(page); await expect(page.locator('#kwOn')).toBeVisible(); await expect(page.locator('.screen')).toContainText('the whole world!'); expect((await saved(page)).myWorlds[0].won).toBe(1);
  await press(page, '#kwOn'); await expect(page.locator('.kwnode')).toHaveCount(4); await press(page, '#kwEdit'); await expect(page.locator('.kwtip')).toHaveCount(0); await press(page, '#kwHelp'); await expect(page.locator('.kwtip')).toBeVisible();   /* the little guide goes once he has done it, and 🎓 brings it back */
});

test('a level can be shared once it is beaten: the code brings the same level to another device', async ({ page, browser }) => {
  await open(page); await make(page, 1); await press(page, '[data-folder=work]'); await press(page, '[data-share="0"]'); await expect(page.locator('.screen')).toContainText('first'); await press(page, '#kwTry'); await beat(page); await press(page, '#bMenu'); if (await page.locator('.bhome').count()) await press(page, '[data-folder=work]'); await press(page, '[data-share="0"]');
  await expect(page.locator('#kwQr')).toBeVisible(); const code = await page.locator('#kwTxt').inputValue(); expect(code).toMatch(/^KL[01]\.[\w-]+\.[0-9a-z]{7}$/); const b0 = (await saved(page)).builds[0];
  const ctx = await browser.newContext(), two = await ctx.newPage(); await open(two); await press(two, '[data-folder=worlds]'); await press(two, '#kwCode'); await two.locator('#kwIn').fill('look at this: ' + code); await press(two, '#kwOpen'); await expect(two.locator('.kwmail')).toContainText('Lev 1'); expect((await saved(two)).builds || []).toHaveLength(0);
  await press(two, '#kwKeep'); await two.waitForTimeout(150); const b1 = (await saved(two)).builds[0]; for (const k of ['name', 'g', 'candles', 'goal', 'w', 'e']) expect(b1[k]).toEqual(b0[k]); expect(b1.won).toBeUndefined(); expect(b1.id).not.toBe(b0.id); expect(await run(two, (k) => !!k.where())).toBe(true); await ctx.close();
  /* and by the link: everything is in the part after the # */
  const c3 = await browser.newContext(), three = await c3.newPage(), asked: string[] = []; three.on('request', (r) => asked.push(r.url())); await three.addInitScript(([k, a]) => localStorage.setItem(k, a), [KEY, JSON.stringify(SAVE)]); await three.goto(BASE + '#k=' + code); await expect(three.locator('.kwmail')).toContainText('Lev 1', { timeout: 20_000 }); expect(three.url()).not.toContain('KL'); expect(asked.some((u) => u.includes(code.slice(4, 30)))).toBe(false); await c3.close();
});

test('a whole world travels in one code, map and secret and all', async ({ page, browser }) => {
  await open(page); await make(page, 3); await run(page, (k) => { k.builder.make('short'); k.builder.menu(); }); await press(page, '[data-folder=worlds]'); await press(page, '#kwNew'); await add(page, '#kwAdd', 'Lev 1'); await add(page, '#kwAdd', 'Lev 2'); await add(page, '#kwSecret', 'Lev 3'); await press(page, '#kwShare'); await expect(page.locator('.screen')).toContainText('must be beaten');
  const code = await run(page, (k) => k.builder.worlds().worldCode(k.builder.worlds().worlds()[0])); const ctx = await browser.newContext(), two = await ctx.newPage(); await open(two);
  await run(two, (k, c: string) => { void k.builder.worlds().enter(c); }, code); await expect(two.locator('.kwmail')).toContainText('2 levels'); await press(two, '#kwKeep'); await expect(two.locator('.kwnode')).toHaveCount(2); const p = await saved(two); expect(p.builds.map((b: Any) => b.name)).toEqual(['Lev 1', 'Lev 2', 'Lev 3']); const w = p.myWorlds[0]; expect(w.secret.on).toBe(w.lv[1].b); expect(w.done).toEqual({}); await ctx.close();
});

test('a wrong, cut, mean or giant code changes nothing', async ({ page }) => {
  await open(page); await make(page, 1);
  const bad = await run(page, async (k) => {
    const W = k.builder.worlds(), good = await W.levelCode(k.builder.saved && JSON.parse(localStorage.getItem('kinan-remaster-v1')!).builds[0]), out: Any[] = [];
    const check = (s: string) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36).padStart(7, '0'); };
    const raw = (head: string, o: Any) => { const d = btoa(unescape(encodeURIComponent(typeof o === 'string' ? o : JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); return head + '.' + d + '.' + check(head + d); };
    const x = '<img src=x onerror=alert(1)>', b = JSON.parse(localStorage.getItem('kinan-remaster-v1')!).builds[0];
    for (const c of ['', 'hello', good.slice(0, -9), good.replace(/.\.(.{7})$/, 'A.$1'), 'K1.abcdefgh.1234567', raw('KL0', 'not json'), raw('KL0', []), raw('KL0', { w: 1e9 }), raw('KW0', { n: 1, lv: [null] }), raw('KW0', { n: 3, lv: [b] })]) out.push(!!(await W.read(c)).bad);
    const big = new Uint8Array(await new Response(new Blob([new Uint8Array(20_000_000)]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); let s = ''; big.forEach((q) => { s += String.fromCharCode(q); }); const d = btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); out.push(!!(await W.read('KL1.' + d + '.' + check('KL1' + d))).bad);
    const evil = await W.read(raw('KL0', { ...b, name: x, won: 'yes', id: x, practice: true, look: { song: x, time: x }, foes: [[8, 10, x], [9, 10, 'sock', { name: x, look: x }], 7], gifts: { [x]: x, 5: x }, x: { ...b.x, foes: [{ id: 'e1', name: x, look: x }], rules: [{ w: { k: 'start' }, d: [{ k: 'say', p: x, t: x }] }], nums: [{ id: x, name: x }], scene: { a: [{ p: x, t: x }] }, boss: { name: x, look: x }, t: [['boss', 20, 4, 14, 7], [x, 1, 1, 1, 1]] } }));
    return { out, evil: JSON.stringify(evil), lev: evil.level, code: raw('KL0', { ...b, name: x, x: { ...b.x, rules: [{ w: { k: 'start' }, d: [{ k: 'say', p: x, t: x }] }], nums: [{ id: 'n1', name: x }], scene: { a: [{ p: x, t: x }] } } }) };
  });
  expect(bad.out).toEqual(new Array(11).fill(true)); expect(bad.evil).not.toMatch(/[<>]/); expect([bad.lev.won, bad.lev.id, bad.lev.practice]).toEqual([undefined, undefined, undefined]);
  await run(page, (k, c: string) => { void k.builder.worlds().enter(c); }, bad.code); await press(page, '#kwKeep'); await page.waitForTimeout(400); expect(await page.locator('img[src="x"]').count()).toBe(0); expect((await saved(page)).builds).toHaveLength(2);
});

test('a broken save of worlds is mended, a deleted level leaves the map, and 50 levels stay the most', async ({ page }) => {
  await open(page); await make(page, 2);
  const w = await run(page, (k) => { const W = k.builder.worlds(); return [null, 7, {}, { lv: 'no' }, { id: '<b>', name: '<i>x', look: 99, lv: [{ b: 'bx0', at: [99, -1] }, { b: 'bx0' }, { b: 'gone' }, { b: 'bx1', at: [0, 4] }, null], castle: { b: 'gone' }, secret: 5, done: { bx0: 1, gone: 1 } }].map((q) => W.norm(q)); });
  expect(w[0]).toBeNull(); expect(w[1]).toBeNull(); expect([w[4].name, w[4].look, w[4].lv.length, w[4].castle, w[4].secret]).toEqual(['ix', 0, 2, null, null]); expect(w[4].done).toEqual({ bx0: 1 }); expect(w[4].lv[0].at).not.toEqual(w[4].lv[1].at);
  await press(page, '[data-folder=worlds]'); await press(page, '#kwNew'); await add(page, '#kwAdd', 'Lev 1'); await add(page, '#kwAdd', 'Lev 2'); await press(page, '#kwBack'); await press(page, '#bBack'); await press(page, '[data-folder=work]'); await press(page, '[data-del="0"]'); await press(page, '[data-del="0"]'); await press(page, '#bBack'); await press(page, '[data-folder=worlds]'); await expect(page.locator('.bcard')).toContainText('1 level');
  const code = await run(page, async (k) => { const W = k.builder.worlds(), b = JSON.parse(localStorage.getItem('kinan-remaster-v1')!).builds[0], c = await W.levelCode({ ...b, name: 'New one', candles: [[7, 10]] }); while (k.builder.saved().length < 50) k.builder.make('short'); k.builder.menu(); return c; });
  await run(page, (k, c: string) => { void k.builder.worlds().enter(c); }, code); await expect(page.locator('.kwmail')).toContainText('no room'); await expect(page.locator('#kwKeep')).toBeDisabled();
});
