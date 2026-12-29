import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute } from './bahamas';

/* 12-secret THE LOBSTER PARADE: the robot leads forty-two lobsters over the ground of the sea with real keys, in both looks, and gets to all three secrets */
test.setTimeout(300_000);
type Parade = { n: number; met: number; lost: number; cuts: number; held: number; knots: number; ring: string | null; danced: boolean; ray: string; sung: boolean; sangN: number };

for (const look of [1, 0]) test(`12-secret from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-secret', look), r = await playRoute(page, 'bahamas-secret.route.js');
  clean(r, errors); const p = r.sea.toys['bimini-parade'] as unknown as Parade; expect(p.met, 'everybody joined').toBe(42); expect(p.sangN, 'the whole song').toBe(42); expect(p.danced, 'they danced round the stone').toBe(true); expect(r.secs, 'seconds, the robot').toBeLessThan(150);
});

test('12-secret: every secret can be reached: under the terrace, over the grass, in the window of the knot', async ({ page }) => {
  const errors = await openSea(page, '12-secret', 1); await page.addScriptTag({ path: 'tests/e2e/bahamas-secret.route.js' });
  const r = await playRoute(page, 'bahamas-secret.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

test('12-secret: a line that is cut, tangled or scattered can always be mended: he knocks on the pot', async ({ page }) => {
  const errors = await openSea(page, '12-secret', 0); await page.addScriptTag({ path: 'tests/e2e/bahamas-secret.route.js' });
  const o = await page.evaluate<Record<string, number | string | null>>(`(() => {
    const K = window.__k11; K.freeze(false); const R = window.seaBot();
    const H = window.paradeBot(R, K), st = H.st, from = (c, r) => { K.playLevel('12-secret'); K.seaPut(c, r); R.wait(3); }, out = {};
    from(132, 7); out.flag2 = st().n; from(240, 9); out.flag3 = st().n;                                                             /* who goes on from a flag has his line */
    H.go(255, { near: 2 }).until(() => K.probe().y < 48, 300, { jump: true }); for (let i = 0; i < 60; i++) R.frame({ left: true }); H.go(250, { any: true }).go(258, { stop: () => st().ring });
    out.knot = st().ring; H.bong().wait(90); out.untied = st().ring; out.afterKnot = st().n;                                        /* the short way round ties a knot */
    from(160, 7); H.go(168, { calm: true, max: 900 }).bong().wait(20); out.ray = st().ray; out.scattered = st().lost; H.bong().wait(200); out.afterRay = st().n; out.left = st().lost; H.go(190); out.x = Math.round(H.X() / 16);
    from(186, 7); H.brave = true; H.until(() => st().cuts > 0, 2400, { right: true }).wait(60); out.cut = st().lost; H.brave = false; H.bong().wait(150); out.afterCut = st().lost; K.freeze(true); return out;
  })()`);
  expect(o.flag2).toBe(22); expect(o.flag3).toBe(36); expect(o.knot).toBe('knot'); expect(o.untied).toBeNull(); expect(o.afterKnot).toBe(36);
  expect(o.ray).toBe('up'); expect(o.scattered).toBeGreaterThan(20); expect(o.left).toBe(0); expect(o.afterRay).toBeGreaterThan(27); expect(o.x, 'and he walks on').toBeGreaterThan(184);
  expect(o.cut).toBeGreaterThan(0); expect(o.afterCut).toBe(0); expect(errors).toEqual([]);
});
