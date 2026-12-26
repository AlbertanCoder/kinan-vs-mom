import { expect, type Page } from '@playwright/test';

/* What every browser test of World 12 needs (docs/BAHAMAS-KIT.md): the level is opened, the real-time loop stands still, and the sea robot
   (tools/sea-bot.js) plays the level's route file with real keys, frame by frame. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
export type Sea = { in: boolean; under: boolean; d: number | null; breath: number; ride: boolean; rides: number; leaps: number; dives: number; toys: Record<string, Record<string, unknown>> };
type K11 = { playLevel(id: string): void; freeze(on: boolean): void; step(n: number, h?: object): { x: number; y: number }[]; sea(): Sea; seaPut(c: number, r?: number): void; probe(): { x: number; y: number }; petWorld(): { P: { hp: number }; L: { secretsFound: boolean[] } } };
type Bot = { t: number; log: string[]; done(): boolean };
export type Win = Window & { __k11: K11; KinanLevels?: { ready: boolean }; seaBot: () => Bot; seaRoute: (r: Bot, k: K11) => unknown };
export type Run = { ret: Record<string, unknown> | null; err: string | null; done: boolean; secs: number; hp: number; secrets: boolean[]; sea: Sea; log: string[] };

export async function openSea(page: Page, id: string, look: number, tough = 'medium'): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (/^(look|sea)\b/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript((t) => { localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 165, beaten: [], introSeen: true, portraitOk: true, tough: t })); }, tough);
  await page.goto(`${BASE}&look=${look}`);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  await page.evaluate((lv) => { const k = (window as unknown as Win).__k11; k.playLevel(lv); k.freeze(true); }, id);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11.sea());
  await page.addScriptTag({ path: '../tools/sea-bot.js' });
  return errors;
}
/* the robot plays window.seaRoute of this file (or the route given as text of a function) */
export async function playRoute(page: Page, file: string): Promise<Run> {
  await page.addScriptTag({ path: `tests/e2e/${file}` });
  return page.evaluate(() => {
    const w = window as unknown as Win, k = w.__k11; k.freeze(false); const R = w.seaBot(); let ret = null, err = null;
    try { ret = w.seaRoute(R, k) as Record<string, unknown>; } catch (e) { err = String((e as Error).message); }
    k.freeze(true); const { P, L } = k.petWorld(); return { ret, err, done: R.done(), secs: Math.round(R.t / 60), hp: P.hp, secrets: L.secretsFound.slice(), sea: k.sea(), log: R.log };
  });
}
export function clean(r: Run, errors: string[]): void { expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.done, 'he is at the finish').toBe(true); expect(r.hp).toBeGreaterThan(0); expect(r.sea.rides, 'never out of breath').toBe(0); expect(errors).toEqual([]); }
