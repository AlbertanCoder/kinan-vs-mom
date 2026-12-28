import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test, type ConsoleMessage, type Page } from '@playwright/test';

/* C2 — one clean menu, no codes (2026-10-28, Shad; index.html block "THE MENU").
   2026-12-28 (the new front page): outside the map and the levels there is the bar instead (title-games.spec.ts).
   One ☰ MENU button in the top corner of the map and of every level opens one panel: Resume · World map · Pets · Shop ·
   Settings (sound / music / voice, Auto-run, Install the app, credits) ·
   How to play · Watch the intro · All games · Title screen. In a level it is the pause. The old scattered
   buttons are gone (the header's pause / sound / audio / install buttons, the map's bottom row, the title's tool
   row); the touch controls stay. The reward codes are gone: everything unlocks by playing.
   The donation link ("Support future worlds") was taken out on 2026-12-26: the last test here checks that it stays out. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html`;
const DEV_URL = `${BASE}?devtools=1`;
const CURRENT = 'kinan-remaster-v1';
const ROOT = fileURLToPath(new URL('../../../', import.meta.url));

type MapState = { mounted: boolean; busy: boolean; world: number | null; at: number; walking: boolean; crossing: boolean; banner: string | null };
type Dev = {
  mapState: () => MapState; state: () => { paused: boolean; running: boolean }; levelInfo: () => { id: string | null };
  progress: () => { autoRun: boolean; wmap: { w: number; at: number } | null; introSeen: boolean } & Record<string, unknown>;
  cut: () => { on: boolean; mode: string | null; replay: boolean }; cutSkip: () => unknown; menu: () => { open: boolean; page: string };
  step: (n: number, o?: Record<string, boolean>) => unknown;
};
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };

function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg: ConsoleMessage) => { if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`); });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  return errors;
}
async function seed(page: Page, data: Record<string, unknown>): Promise<void> {
  await page.addInitScript(({ key, d }) => {
    if (sessionStorage.getItem('c2-seeded')) return;
    sessionStorage.setItem('c2-seeded', '1');
    localStorage.setItem(key, JSON.stringify(Object.assign({ unlocked: 1, beaten: [] }, d)));
  }, { key: CURRENT, d: data });
}
async function boot(page: Page): Promise<void> {
  await page.goto(DEV_URL);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
}
const dev = <T>(page: Page, fn: (k: Dev) => T): Promise<T> => page.evaluate(`(${fn.toString()})(window.__k11)`) as Promise<T>;
const mapState = (page: Page) => page.evaluate(() => (window as unknown as Win).__k11.mapState());
async function mapUp(page: Page): Promise<void> {
  await page.waitForFunction(() => { const s = (window as unknown as Win).__k11.mapState(); return s.mounted && !s.busy && !s.walking; });
  await expect(page.locator('#owHost .km-canvas')).toBeVisible();
}
async function openMenu(page: Page): Promise<void> {
  await page.locator('#menuBtn').click();
  await expect(page.locator('#menu')).toBeVisible();
  await expect(page.locator('#menuMain')).toBeVisible();
}
const SAVED = { introSeen: true, levelsBeaten: { '1-1': 1 }, wmap: { w: 1, at: 1 } };
const ENTRIES = ['#resumeBtn', '#petsBtnP', '#shopBtn', '#settingsBtn', '#moreBtn', '#titleBtnP'];

test.describe('C2 · one menu button, nothing scattered', () => {
  test('one ☰ MENU button in the top corner on the title, the map and in a level; the old pause / sound / audio / install buttons and bottom rows are gone; the touch controls stay', async ({ page }, info) => {
    const errors = watchErrors(page);
    await seed(page, SAVED);
    await boot(page);
    const corner = async (where: string) => {
      const b = (await page.locator('#menuBtn').boundingBox())!, hud = (await page.locator('header.hud').boundingBox())!;
      expect(b, where).not.toBeNull();
      expect(b.y, `${where}: at the top`).toBeLessThan(90);
      expect(b.x + b.width, `${where}: in the top bar's right corner (the game is a centred column on a wide screen)`).toBeGreaterThan(hud.x + hud.width - 40);
      expect(b.height, `${where}: thumb-sized`).toBeGreaterThanOrEqual(30);
    };
    const gone = ['#pauseBtn', '#vol', '#installBtn', '#installBtn2', '#audioBox', '#volX', '#mobileFoot', '#owTitle', '#owPets', '#owShop', '#owHow', '#codeBtn', '#petsBtnT'];
    const noneOf = async (where: string) => { for (const id of gone) await expect(page.locator(id), `${where}: ${id}`).toHaveCount(0); };
    /* the title: a card for each game, one yellow button, everything else of the game behind More, and the bar (2026-12-28, Shad) */
    await expect(page.locator('#startBtn')).toHaveText('Continue');
    expect(await page.locator('.hacts button').evaluateAll((l) => l.map((b) => b.id))).toEqual(['startBtn', 'homeMore']);
    await expect(page.locator('#navBar .navin button')).toHaveCount(5); await expect(page.locator('#menuBtn')).toBeHidden();
    await expect(page.locator('#snd')).toBeHidden();   /* the sound switch lives in Settings now */
    await noneOf('title');
    /* the map: the picture and its own walk / PLAY buttons only */
    await page.locator('#startBtn').click({ force: true });
    await mapUp(page);
    await expect(page.locator('#screen .btnrow')).toHaveCount(0);
    for (const id of ['#owPrev', '#owNext', '#owPlay']) await expect(page.locator(id)).toBeVisible();
    await corner('map'); await noneOf('map');
    /* a level: the menu button, and on a touch screen the touch controls */
    await page.locator('#owPlay').click();
    await expect(page.locator('#stage')).toBeVisible();
    await corner('level'); await noneOf('level');
    if (info.project.use.hasTouch) {
      for (const k of ['left', 'right', 'jump']) await expect(page.locator(`#pad [data-k="${k}"]`)).toBeVisible();
    }
    expect(errors).toEqual([]);
  });

  test('the title is simple: a new save has no Levels and no Start over yet; Settings opens from the bar, and Back closes it', async ({ page }) => {
    const errors = watchErrors(page);
    await boot(page);
    await expect(page.locator('.htitle')).toHaveText('Kinan vs. Mom'); await expect(page.locator('#startBtn')).toHaveText('Play');
    expect(await page.locator('.hacts button').evaluateAll((l) => l.map((b) => b.id))).toEqual(['startBtn', 'homeMore']);
    await page.locator('#homeMore').click(); await expect(page.locator('#homeHow')).toBeVisible(); await expect(page.locator('#newBtn')).toHaveCount(0); await page.locator('.hpop .hx').click(); await expect(page.locator('.hpop')).toHaveCount(0);
    await page.locator('#navSet').click();
    await expect(page.locator('#menuSettings')).toBeVisible(); await expect(page.locator('#navSet')).toHaveClass(/\bon\b/);
    await page.locator('#navGames').click();
    await expect(page.locator('#menu')).toBeHidden();
    await expect(page.locator('#startBtn')).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test.describe('C2 · every menu entry works', () => {
  test('from the map: Resume, World map, Pets, Shop, Settings, How to play and Title screen each do their job and come back to the map', async ({ page }) => {
    test.setTimeout(120_000);
    page.setDefaultTimeout(15_000);   /* a step that hangs says so */
    const errors = watchErrors(page);
    await seed(page, SAVED);
    await boot(page);
    await page.locator('#startBtn').click({ force: true });
    await mapUp(page);
    /* Resume closes it; Esc opens and closes it; while it is open the map does not walk */
    await openMenu(page);
    for (const id of ENTRIES) await expect(page.locator(id), id).toBeVisible();
    await page.locator('#resumeBtn').click();
    await expect(page.locator('#menu')).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(page.locator('#menu')).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(400);
    expect((await mapState(page)).walking).toBe(false);
    expect((await mapState(page)).at).toBe(1);
    await page.keyboard.press('Escape');
    await expect(page.locator('#menu')).toBeHidden();
    /* on the map there is no "World map": Levels has its place (2026-12-28) */
    await openMenu(page); await expect(page.locator('#mapBtnP')).toBeHidden(); await expect(page.locator('#jumpBtnP')).toBeVisible(); await page.locator('#resumeBtn').click(); await mapUp(page);
    /* Pets */
    await openMenu(page); await page.locator('#petsBtnP').click();
    await expect(page.locator('.petcard')).toHaveCount(6);
    await page.locator('#petsBack').click(); await expect(page.locator('#resumeBtn')).toBeVisible(); await page.locator('#resumeBtn').click(); await mapUp(page);   /* back in the menu he came from (2026-12-28) */
    /* Shop */
    await openMenu(page); await page.locator('#shopBtn').click();
    await expect(page.locator('#walletN')).toBeVisible();
    await page.locator('#petsBack').click(); await expect(page.locator('#resumeBtn')).toBeVisible(); await page.locator('#resumeBtn').click(); await mapUp(page);   /* back in the menu he came from (2026-12-28) */
    /* How to play */
    await openMenu(page); await page.locator('#moreBtn').click(); await page.locator('#howBtn').click();
    await expect(page.locator('#screen .howto')).toBeVisible();
    await page.locator('#backBtn').click(); await expect(page.locator('#resumeBtn')).toBeVisible(); await page.locator('#resumeBtn').click(); await mapUp(page);
    /* Settings: the sound switch, the three volumes, Auto-run, Install the app, credits */
    await openMenu(page); await page.locator('#settingsBtn').click();
    await expect(page.locator('#menuSettings')).toBeVisible();
    /* (2026-12-28: four tabs on every device, each of them one page) */
    const setTab = (k: string) => page.locator(`.settab[data-tab="${k}"]`).click();
    for (const [k, l] of [['sound', ['#snd', '#volMusic', '#volSfx', '#volVo']], ['save', ['#installBtnP', '#creditsLine']], ['game', ['#autoRunBtn']]] as [string, string[]][]) { await setTab(k); for (const id of l) await expect(page.locator(id), id).toBeVisible(); }
    await expect(page.locator('#autoRunBtn')).toHaveText('Auto-run: ON');
    await page.locator('#autoRunBtn').click();
    await expect(page.locator('#autoRunBtn')).toHaveText('Auto-run: OFF');
    expect((await dev(page, (k) => k.progress())).autoRun).toBe(false);
    await page.locator('#autoRunBtn').click();
    await setTab('sound'); await page.locator('#volMusic').fill('30');
    expect((await dev(page, (k) => k.progress())).vol).toMatchObject({ music: 30 });
    await page.locator('#menuBack').click();
    await expect(page.locator('#menuMain')).toBeVisible();
    await page.locator('#resumeBtn').click();
    /* the films and the other games are on the front page (2026-12-28): Watch the opening plays it again, then the front page is back, and Continue finds him at the same spot */
    await openMenu(page); for (const id of ['#introBtn', '#partyBtn']) await expect(page.locator(id), id).toBeHidden(); await page.locator('#titleBtnP').click(); await expect(page.locator('.homescr')).toHaveCount(1);
    await page.locator('#homeMore').click(); await page.locator('#homeIntro').click();
    await expect(page.locator('#cut')).toBeVisible();
    expect(await dev(page, (k) => k.cut())).toMatchObject({ on: true, mode: 'intro', replay: true });
    await page.locator('#cutSkip').click();
    await expect(page.locator('#cut')).toBeHidden(); await expect(page.locator('.homescr')).toHaveCount(1);
    await page.locator('#startBtn').click(); await mapUp(page);
    expect(await mapState(page)).toMatchObject({ world: 1, at: 1 });
    /* Title screen */
    await openMenu(page); await page.locator('#titleBtnP').click();
    await expect(page.locator('#menu')).toBeHidden();
    await expect(page.locator('#startBtn')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('in a level the menu is the pause: Resume plays on; Shop and How to play come back to the paused level; World map leaves it; Support never shows during play', async ({ page }) => {
    test.setTimeout(120_000);
    const errors = watchErrors(page);
    await seed(page, SAVED);
    await boot(page);
    await page.locator('#startBtn').click({ force: true });
    await mapUp(page);
    await page.locator('#owPlay').click();
    await expect(page.locator('#stage')).toBeVisible();
    await expect.poll(() => dev(page, (k) => k.levelInfo().id)).toBe('1-2');
    await openMenu(page);
    expect(await dev(page, (k) => k.state())).toMatchObject({ paused: true, running: true });
    await expect(page.locator('#restartBtn')).toBeVisible();
    /* Settings during play */
    await page.locator('#settingsBtn').click();
    await expect(page.locator('#autoRunBtn')).toBeVisible();
    await page.locator('#menuBack').click();
    /* Shop, then back to the same paused level */
    await page.locator('#shopBtn').click();
    await expect(page.locator('#walletN')).toBeVisible();
    await page.locator('#petsBack').click();
    await expect(page.locator('#stage')).toBeVisible();
    await expect(page.locator('#menu')).toBeVisible();
    expect(await dev(page, (k) => k.state())).toMatchObject({ paused: true, running: true });
    expect(await dev(page, (k) => k.levelInfo().id)).toBe('1-2');
    /* How to play, then back */
    await page.locator('#moreBtn').click(); await page.locator('#howBtn').click();
    await expect(page.locator('#screen .howto')).toBeVisible();
    await page.locator('#backBtn').click();
    await expect(page.locator('#stage')).toBeVisible();
    await expect(page.locator('#menu')).toBeVisible();
    /* Resume: the game runs on */
    await page.locator('#resumeBtn').click();
    await expect(page.locator('#menu')).toBeHidden();
    expect(await dev(page, (k) => k.state())).toMatchObject({ paused: false, running: true });
    const x0 = await page.evaluate(() => (window as unknown as { __k11: { state: () => { px: number } } }).__k11.state().px);
    await page.keyboard.down('ArrowRight'); await page.waitForTimeout(600); await page.keyboard.up('ArrowRight');
    const x1 = await page.evaluate(() => (window as unknown as { __k11: { state: () => { px: number } } }).__k11.state().px);
    expect(x1, 'Kinan runs again').toBeGreaterThan(x0 + 20);
    /* P opens the menu too; World map leaves the level for the map */
    await page.keyboard.press('KeyP');
    await expect(page.locator('#menu')).toBeVisible();
    await page.locator('#mapBtnP').click(); await page.waitForTimeout(400); await page.locator('#mapBtnP').click();   /* (no flag yet: it asks once) */
    await mapUp(page);
    await expect(page.locator('#stage')).toBeHidden();
    expect(errors).toEqual([]);
  });
});

test.describe('C2 · no donation link', () => {
  test('nothing on the Settings page, in the credits or anywhere in the game asks for money or links to a donation page', async ({ page }) => {
    const errors = watchErrors(page);
    expect(readFileSync(`${ROOT}index.html`, 'utf8')).not.toMatch(/ko-?fi|support future worlds/i);
    await boot(page);
    await page.locator('#navSet').click();
    const save = page.locator('.settab[data-tab="save"]');   /* (a phone shows Settings one group at a time) */
    if (await save.isVisible()) await save.click();
    await expect(page.locator('#creditsLine')).toBeVisible();
    await expect(page.locator('#menu a[href^="http"]')).toHaveCount(0);
    expect(errors).toEqual([]);
  });
});
