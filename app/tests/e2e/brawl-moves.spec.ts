/* The fight is alive (2026-12-25, the review: "attackers never move a limb"): every move has a picture for winding up, for hitting and
   for coming back, each fighter's own things are in their hands, and nothing about it changes a rule. */
import { expect, test, type Page } from '@playwright/test';

const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
test.setTimeout(150_000);

async function boot(page: Page, params = ''): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 60, beaten: Array.from({ length: 60 }, (_, i) => i + 1), introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 } })));
  await page.goto(BASE + params); await page.waitForFunction(() => { const w = window as any; return w.__k11 && w.KinanLevels && w.KinanLevels.ready; }); return errors;
}

test('every attack winds up, hits and comes back, and ends in the ordinary picture', async ({ page }) => {
  const errors = await boot(page);
  const seen = await page.evaluate(() => { const k = (window as any).__k11, out: any = {}; k.freeze(true);
    for (const who of ['kinan', 'shad', 'chenoa', 'mom', 'dad']) { k.smash.start({ arena: 5, players: [{ who }, { who: who === 'mom' ? 'dad' : 'mom', cpu: true }] }); k.smash.tweak(1, { cpu: false }); k.step(260, { left: false, right: false, up: false, down: false, jump: false });
    for (const id of ['jab', 'jab2', 'jab3', 'dash', 'utilt', 'dtilt', 'fsmash', 'usmash']) { k.smash.tweak(0, { move: { id, t: 0, hit: [], p: 1, again: false }, onGround: true }); const s: string[] = []; for (let i = 0; i < 70; i++) { const q = k.smash.pose(0); if (q && s[s.length - 1] !== q) s.push(q); k.step(1, {}); } out[who + ' ' + id] = s.join(' ') + ' / ' + (k.smash.pose(0) || 'ordinary'); } }
    return out; });
  /* (2026-12-25: every fighter has attacks of his own: Kinan slides where the others dash) */
  expect(Object.keys(seen).length).toBe(40); for (const id of Object.keys(seen)) expect(seen[id], id).toMatch(/^(\w+)_a \1_b( \1_\w)* \1_c \/ ordinary$|^(\w+)_a \3_b \3_c \/ ordinary$/);
  expect(seen['kinan dash']).toContain('slide_a'); expect(new Set(['kinan', 'shad', 'chenoa', 'mom', 'dad'].map((w) => ['jab', 'jab2', 'jab3', 'dash', 'utilt', 'dtilt', 'fsmash', 'usmash'].map((m) => seen[w + ' ' + m]).join())).size, 'no two fighters hit alike').toBe(5);
  expect(errors).toEqual([]);
});

test('all pictures of all five are different, and costumes come along', async ({ page }) => {
  const errors = await boot(page);
  const n = await page.evaluate(() => { const k = (window as any).__k11; const five = k.smash.poses(), one = ['kinan', 'shad', 'chenoa', 'mom', 'dad'].map((w) => k.smash.poses([w])); return { five: five.length, all: new Set(one).size, least: Math.min(...one.map((q: string) => q.length)) }; });
  expect(n.all).toBe(5); expect(n.least).toBeGreaterThan(8000); expect(n.five).toBeGreaterThan(n.least * 3); expect(errors).toEqual([]);
});

test('the specials hold what they are named after', async ({ page }) => {
  const errors = await boot(page);
  const got = await page.evaluate(() => { const k = (window as any).__k11, out: any = {}; k.freeze(true);
    for (const who of ['kinan', 'shad', 'chenoa', 'mom', 'dad']) for (const dir of ['side', 'up', 'down']) {
      k.smash.start({ arena: 5, players: [{ who }, { who: who === 'mom' ? 'dad' : 'mom', cpu: true }] }); k.smash.tweak(1, { cpu: false }); k.step(260, { left: false, right: false, up: false, down: false, jump: false });
      const f = k.smash.state().fighters[0]; k.smash.tweak(1, { x: f.x + 120 }); const s: string[] = []; k.step(1, { up: dir === 'up', down: dir === 'down', tapFire: true }); for (let i = 0; i < 24; i++) { const q = k.smash.pose(0); if (q && s[s.length - 1] !== q) s.push(q); k.step(1, {}); } k.step(1, { up: false, down: false }); out[who + ' ' + dir] = s[0] + (s[1] && /serve|lob|swing|stomp|back|hug/.test(s[1]) ? ' ' + s[1] : ''); } return out; });
  expect(got).toEqual({ 'kinan side': 'popper', 'kinan up': 'lift', 'kinan down': 'put', 'shad side': 'swing_a swing_b', 'shad up': 'rocket', 'shad down': 'rocket', 'chenoa side': 'serve_a serve_b', 'chenoa up': 'trays', 'chenoa down': 'back_a back_b', 'mom side': 'lob_a lob_b', 'mom up': 'vault', 'mom down': 'hug_a hug_b', 'dad side': 'vac', 'dad up': 'jet', 'dad down': 'stomp_a stomp_b' });
  expect(errors).toEqual([]);
});
