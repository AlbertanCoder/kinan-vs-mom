import { test, expect } from '@playwright/test';

/* EVERY LEVEL, EVERY PLACE (2026-12-26): he is put down every 14 columns, runs, hops, and the picture is drawn, in the new look and in the original one. Two levels had stopped with an error at one
   place only (8-2: two moving things with the same name; the 12-castle: a wall that did not get its windows), and no other test came by there. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
for (const look of [1, 0]) for (const w of ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', 'x']) {
  test(`${w === 'x' ? 'the Christmas levels' : 'World ' + w}: every place steps and draws without an error, ${look ? 'new' : 'original'} look`, async ({ page }) => {
    test.setTimeout(400_000); const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e)));
    await page.addInitScript((l) => { localStorage.setItem('kinan-look', String(l)); localStorage.setItem('kinan-fx', JSON.stringify({ pick: 'low' })); localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 165, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true })); }, look);
    await page.goto(BASE); await page.waitForFunction(() => (window as Any).__k11 && (window as Any).KinanLevels?.ready);
    const ids: string[] = await page.evaluate((w) => (window as Any).KinanLevels.list().filter((id: string) => (w === 'x' ? !/^\d+-/.test(id) : id.startsWith(w + '-'))), w); expect(ids.length).toBeGreaterThan(w === 'x' ? 20 : 8);
    for (const id of ids) {
      const r = await page.evaluate(async (id) => { const k = (window as Any).__k11, err: string[] = []; await k.playLevel(id); const L = k.petWorld().L, len = L.w || L.len || 200; let spots = 0;
        for (let c = 4; c < len - 4; c += 14) { spots++; try { k.freeze(false); k.storyStop(); k.clearFoes(); k.teleport(c * 16); for (let i = 0; i < 14; i++) { k.step(1, { right: i > 6, left: false, jump: i === 8 }); if (i % 4 === 0) k.drawOnce(); } } catch (e) { err.push(`column ${c}: ` + String((e as Error).stack).split('\n').slice(0, 3).join(' | ')); } }
        return { spots, err }; }, id);
      expect(r.err, id).toEqual([]); expect(r.spots, id).toBeGreaterThan(0);
    }
    expect(errors).toEqual([]);
  });
}
