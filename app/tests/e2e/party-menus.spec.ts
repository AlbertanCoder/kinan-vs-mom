/* 2026-12-24: the front pages of Family Brawl, Family Kart and Builder were pages of small print (a phone showed a heading and nothing
   else, or a slice of a card). 2026-12-28: the Brawl and the Kart have theirs on the shelf of the front page; the rules are cards on a page of their own. */
import { expect, test, type Page } from '@playwright/test';
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
type Win = { __k11: { state: () => { running: boolean } }; KinanLevels?: { ready?: boolean } };
async function open(page: Page, id: string) {
  await page.evaluate(() => (document.querySelector('#navGames') as HTMLElement).click()); await expect(page.locator('.homescr')).toHaveCount(1);
  await page.evaluate((i) => { const c = document.querySelector(i) as HTMLElement; if (!c.classList.contains('on')) c.click(); if (i === '#titleBuild') (document.querySelector('#buildGo') as HTMLElement).click(); }, id);
}
/* the things of a page that stand (whole) in the window now, and how many pages there are */
const look = (page: Page, want: string[]) => page.evaluate((w) => {
  const v = (document.querySelector('.scrv') || document.querySelector('.homescr')) as HTMLElement & { _pager?: { starts: number[] } }, V = v.getBoundingClientRect(), out: string[] = [];
  for (const q of w) {
    const e = document.querySelector(q); if (!e) { out.push('no ' + q); continue; }
    const r = e.getBoundingClientRect(), inHead = !v.contains(e);
    if (r.left < -1 || r.right > innerWidth + 1 || r.width < 40 || (!inHead && (r.top < V.top - 1 || r.bottom > V.bottom + 1))) out.push(q);
  }
  return { pages: v._pager ? v._pager.starts.length : 1, out };
}, want);
const SIZES = [[1366, 768], [1180, 820], [820, 1180], [844, 390], [667, 375], [568, 320], [390, 844], [320, 568]];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ unlocked: 30, beaten: [], introSeen: true, portraitOk: true, wallet: 220, totalCandles: 320 })); });
});

test('Family Brawl, Family Kart and Builder: one page with its big buttons, on every screen', async ({ page }) => {
  await page.goto(URL); await page.waitForFunction(() => (window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  for (const [id, want] of [['#titleBrawl', ['#titleBrawl', '#smCpu', '#homeMore']], ['#titleKart', ['#titleKart', '#kRace', '#homeMore']], ['#titleBuild', ['#bBack', '[data-folder="work"]', '[data-folder="race"]', '[data-folder="brawl"]', '[data-folder="worlds"]', '[data-folder="learn"]', '#bhCode', '#kkGo']]] as [string, string[]][]) {
    for (const [width, height] of SIZES) {
      await page.setViewportSize({ width, height }); await open(page, id);
      await expect.poll(() => look(page, want), { message: `${id} ${width}x${height}` }).toEqual({ pages: 1, out: [] });
      if (id !== '#titleBuild') { await page.locator('#homeMore').click(); await expect.poll(() => look(page, id === '#titleKart' ? ['#kOnline', '#kHow', '.hpop .hx'] : ['#smOnline', '#smHow', '.hpop .hx']), { message: `${id} ${width}x${height}, More` }).toEqual({ pages: 1, out: [] }); await page.locator('.hpop .hx').click(); }
    }
  }
});

test('their rules, the fighters and the rides open, and Back goes back', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto(URL); await page.waitForFunction(() => (window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  for (const [id, how, back, home, pick, go, back2] of [['#titleBrawl', '#smHow', '#smHowBack', '#smCpu', '#smCpu', '#smGo', '#smBack'], ['#titleKart', '#kHow', '#kHowBack', '#kRace', '#kRace', '#kGo', '#kBack']]) {
    await open(page, id); await page.locator('#homeMore').click(); await page.locator(how).click(); await expect(page.locator('.howto li')).toHaveCount(6);
    await page.locator(back).click(); await expect(page.locator(home)).toBeVisible();
    await page.locator(pick).click();
    await expect.poll(() => look(page, [go, '.pickgrid']).then((r) => r.out)).toEqual([]);   /* all five on the first page, and the button that starts */
    await expect(page.locator('.pickbtn')).toHaveCount(5); await page.locator('.pickbtn').nth(2).click(); await expect(page.locator('.pickbtn').nth(2)).toHaveClass(/on/);
    await page.locator(back2).click(); await expect(page.locator(home)).toBeVisible();
    await page.locator(pick).click(); await page.locator(go).click(); await expect(page.locator('#stage')).toBeVisible();
    expect(await page.evaluate(() => (window as unknown as Win).__k11.state().running)).toBe(true);
  }
});
