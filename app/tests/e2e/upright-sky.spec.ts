import { expect, test } from '@playwright/test';

/* 2026-12-25: Safari's engine keeps a shift for good when the game reads its own picture inside save() and restore(), although getTransform() says 0: on a phone held upright
   the dark of the sky lay over the level, in every level. After real frames a dot meant for the corner must land in the corner, in flat and in tall levels. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Win = Window & { __k11: { playLevel: (id: string) => void; storyStop: () => void; godMode: (on: boolean) => void; teleport: (x: number) => void; petWorld: () => { camY: number; L: { w: number } } }; KinanLevels?: { ready: boolean; list: () => (string | { id: string })[] } };
test('a phone held upright: nothing stays shifted after a frame', async ({ page }) => {
  test.setTimeout(150_000);
  await page.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 60, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', xmasOpen: true })));
  await page.setViewportSize({ width: 430, height: 932 }); await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  const tall: string[] = [];
  const flat = ['1-1', '3-1', '5-2', '9-2', '13-5', '13-8', '13-3', '14-1', '15-3'].flatMap((id): [string, number][] => [[id, 0.1], [id, 0.5]]);
  for (const [id, part] of [...flat, ['15-castle', 0.1], ['14-3', 0.7], ['14-castle', 0.3]] as [string, number][]) {   /* (the last three: he stands high up there, the picture has moved up) */
    await page.evaluate(([i, q]) => { const k = (window as unknown as Win).__k11; k.playLevel(i as string); k.storyStop(); k.godMode(true); k.teleport((q as number) * k.petWorld().L.w * 16); }, [id, part] as [string, number]); await page.waitForTimeout(500);
    const r = await page.evaluate(() => { const c = document.querySelector<HTMLCanvasElement>('#stage canvas')!, g = c.getContext('2d')!; g.save(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#ff00fe'; g.fillRect(0, 0, 3, 3); g.restore();
      const at = (x: number, y: number) => { const d = g.getImageData(x, y, 1, 1).data; return d[0] === 255 && d[1] === 0 && d[2] === 254; }; return { up: c.height > 600, dot: [at(0, 0), at(2, 2), at(3, 3)], camY: (window as unknown as Win).__k11.petWorld().camY }; });
    expect([id, part, r.up, ...r.dot]).toEqual([id, part, true, true, true, false]); if (r.camY < -30) tall.push(id);
  }
  console.log('tall ' + tall.join(' ')); expect(tall.length).toBeGreaterThan(0);
});
