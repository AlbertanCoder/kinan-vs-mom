/* ==== HOME START ====
   THE NEW FRONT DOOR (2026-12-28, Shad: "it has to be very, very easy to navigate. Each game has its own button ... it'll be easy to find each game ... a brand new,
   beautiful, modern game UI"). One screen for every game: a shelf with a card for each, always in the same order, and over it the whole screen is the chosen game's
   own world with ONE yellow button to play it, always in the same place, and beside it whatever else that game can do. A tap on a card shows the game, a tap on the
   chosen card (or the yellow button) plays it. A new game is one more line in homeGames(); the shelf slides when it is full.
   The bar (Games, Shop, Room, Pets, Settings) is on every page outside a level: always the same five, always in the same place. */
const HOME_AT = 'kinan-home-v1';   /* which game was chosen last on this device */
let homeAt = '', homeTok = 0;
/* a way in: [button id, its words, its picture, what it does] */
function homeGames() {
  const go = (f) => () => { AudioSys.init(); SFX.click(); f(); }, n = Object.keys(progress.levelsBeaten || {}).length, made = ['builds', 'myArenas', 'myTracks'].reduce((n, k) => n + (Array.isArray(progress[k]) ? progress[k].length : 0), 0), wm = progress.wmap, begun = !!wm || n > 0;
  const old = !!(progress.resume && LV[progress.resume.i]) || progress.beaten.length > 0 || progress.unlocked > 1, two = twoCan();
  const tough = ['homeTough', 'How tough? <em>' + toughWord() + '</em>', 'tough-' + (TOUGH[progress.tough] ? progress.tough : 'medium'), () => homePop('tough')], page = (q) => () => { menuFrom = 'title'; $(q).click(); };
  const list = [
    { id: 'mom', card: 'cardMom', gift: 'A birthday game from Shad', name: gameName(), word: 'Vs. Mom', line: !GUEST && (progress.levelsBeaten || {})['15-castle'] ? 'Worlds 16 to 18 · ' + spaceSub().replace(/ of 33.*/, ' of 33 levels') : titlePlaySub(),
      play: ['startBtn', begun ? 'Continue' : 'Play', go(() => { if (spaceOpen() && store.get('kinan-lastmap-v1', '') === 'space') spaceScreen(); else playEntry(); })], more: [...(spaceOpen() ? [['homeSpace', 'Worlds 16 to 18', 'globe', go(spaceScreen)]] : []), ...(begun && !GUEST ? [['homeLevels', 'Levels', 'jump', go(() => { jumpWorld = 0; menuShow(true, 'jump'); })]] : []), tough, ['homeHow', 'How to play', 'how', page('#howBtn')], ['homeIntro', 'Watch the opening', 'film', page('#introBtn')], ...(progress.endingSeen ? [['homeEnd', 'Watch the ending', 'film', page('#endingBtn')]] : []), ...(progress.s2FinalSeen ? [['homeFin', 'Watch the finale', 'film', page('#finaleBtn')]] : []), ...(hasGameToStartOver() ? [['newBtn', 'Start over', 'again', go(startOverScreen)]] : [])] },
    { id: 'xmas', card: 'xmasBtn', gift: 'A Christmas present from Shad', name: 'Christmas Special', word: 'Christmas', line: !xmasOpen() ? 'Still wrapped. No peeking!' : xmasDone() ? xmasDone() + ' of ' + xmasShown().length + ' levels solved' : '4 mysteries · 24 levels · 4 big climbs',
      play: ['xmasGo', xmasDone() ? 'Continue' : 'Play', go(xmasScreen)], more: [...(xmasOpen() ? [['homeBook', 'Christmas book', 'book', go(() => menuShow(true, 'book'))]] : []), tough, ['xmHow', 'How to play', 'how', go(howXmas)]] },
    { id: 'kart', card: 'titleKart', name: 'Family Kart', word: 'Kart', line: "Race the family's real rides", right: cupShelf(),
      play: ['kRace', 'Race', go(kartPickScreen)], side: lapStory() ? ['kLap', 'The Last Lap', go(() => lapThen((M) => M.enter()))] : null,   /* the racing story is a whole game: a button of its own, not behind More */
      more: [['kOnline', 'Race online', 'globe', go(kartOnlineScreen)], ['kHow', 'How to play', 'how', go(() => gameHow('kHowBack', 'Family Kart', KART_HOW(), kartMenu))]] },
    { id: 'brawl', card: 'titleBrawl', name: 'Family Brawl', word: 'Brawl', line: 'Bonk the family off the stage' + (two ? ' · 1 or 2 players' : ''),
      play: ['smCpu', 'Fight', go(() => smashPickScreen('cpu'))], more: [...(two ? [['smLocal', '2 players', 'glove', go(() => smashPickScreen('local'))]] : []), ['smOnline', 'Fight online', 'globe', go(smashOnlineScreen)], ['smPrac', 'Practice', 'spark', go(() => { picksLoad(); practiceStart(smashPicks.p1); })], ['smHow', 'How to play', 'how', go(() => gameHow('smHowBack', 'Family Brawl', BRAWL_HOW(), smashMenu))]] },
    { id: 'build', card: 'titleBuild', name: 'World Builder', word: 'Builder', line: 'Your own levels, races and brawls' + (made ? ' · ' + made + ' so far' : ''), play: ['buildGo', 'Build', go(builderHome)], more: [] }
  ];
  if (nyeButton()) list.push(nyeOpen()
    ? { id: 'nye', card: 'nyeBtn', name: "Past Mom's Bedtime", word: 'Bedtime', line: nyeSub(), play: ['nyeGo', 'Play', go(nyeScreen)], more: [tough] }
    : { id: 'nye', card: 'nyeBtn', name: 'Top Secret', word: 'Secret', line: 'You need the passcode', shut: 1, play: ['nyeGo', 'Passcode', go(nyeScreen), 'lock'], more: [] });
  if (old) list.push({ id: 'classic', card: 'cardOld', name: 'The 2026 Original', word: 'Original', line: oldSpot() || 'The very first birthday game', play: ['classicGo', oldSpot() ? 'Continue' : 'Play', () => $('#classicBtn').click()], more: [] });
  return list;
}
/* a stage of the 2026 original left half-played: where he was */
const oldSpot = () => { const r = progress.resume; return r && LV[r.i] ? stageName(r.i) + ' · ' + LV[r.i].place + (r.atBoss ? ' · at the boss' : r.cpHit ? ' · past the checkpoint' : '') : ''; };
const toughWord = () => { const n = tough().name; return n[0] + n.slice(1).toLowerCase(); };
const homeBtn = (id, words, pic, cls) => '<button class="hbtn' + (cls || '') + '" aria-label="' + words.replace(/<[^>]*>/g, '') + '" id="' + id + '" type="button">' + (pic ? uiImg(pic) : '') + '<span>' + words + '</span></button>';
/* a game's name as its logo: two lines of big letters in its own colours, on its own panel (2026-12-28, Shad's 6.5: white letters over a busy street were no title) */
function homeLogo(name) {
  const W = name.split(' '); let cut = 1, best = 99; for (let i = 1; i < W.length; i++) { const l = Math.max(W.slice(0, i).join(' ').length, W.slice(i).join(' ').length); if (l < best) { best = l; cut = i; } }
  const line = (a) => '<span>' + a.map((w) => (w === 'vs.' || w === 'The' ? '<i>' + w + '</i>' : escAttr(w))).join(' ') + '</span>'; return W.length < 2 ? line(W) : line(W.slice(0, cut)) + ' ' + line(W.slice(cut));
}
/* the name as a sign of blocks (home/<game>-logo.webp, built by tools/keyart); a friend's own name, or a picture that will not load: the drawn letters */
const homePic = (G) => (G.shut ? 'shut' : G.id), homeInfo = (G) => { const art = G.id !== 'mom' || G.name === 'Kinan vs. Mom', line = '<div class="hlines"><p class="hline"' + (G.id === 'mom' ? ' id="saveNote"' : '') + '>' + escAttr(G.line.replace(/ · /g, '\u00a0· ')) + (G.right || '') + '</p>' + (G.gift ? '<p class="hline hgift">' + G.gift + '</p>' : '') + '</div>'; return '<div class="hname"><h1 class="htitle' + (G.id === 'mom' && roomDone() ? ' gold' : '') + (G.name.length > 14 ? ' long' : '') + (art ? ' art' : '') + '">' + (art ? '<img src="home/' + homePic(G) + '-logo.webp" alt="" draggable="false">' : '') + homeLogo(G.name) + '</h1>' +
  '</div><div class="hdo"><div class="hacts"><button class="hplay go" id="' + G.play[0] + '" type="button">' + (G.play[3] ? uiImg(G.play[3]) : '<svg viewBox="0 0 7 8" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 0h2v1h2v1h2v1h1v2h-1v1h-2v1h-2v1h-2z"/></svg>') + '<span>' + G.play[1] + '</span></button>' +
  (G.side ? homeBtn(G.side[0], G.side[1], '') : '') + (G.more.length ? homeBtn('homeMore', 'More', '') : '') + '</div>' + line + '</div>'; };
function homeScreen(want) {
  if (smash) endSmash();
  if (kart) endKart();
  Story.stop(); Music.play('title'); xMenu = false;   /* (out of the Christmas level: the shop counts in candles again) */
  el.stageLbl.textContent = gameLabel() + ' · BIRTHDAY REMASTER';
  applyGameName(); setHearts(maxHearts(), maxHearts()); refreshMenuCounters(); renderPetStat();
  const list = homeGames(); homeAt = want || homeAt || store.get(HOME_AT, 'mom'); if (!list.some((G) => G.id === homeAt)) homeAt = 'mom';
  showScreen('');
  el.screen.classList.add('homescr'); el.screen.style.setProperty('--rows', Math.ceil(list.length / 3)); el.screen.style.setProperty('--n', list.length > 7 ? 6.5 : Math.max(6, list.length));   /* up to seven games fit side by side; from the eighth on half a card looks round the corner */
  el.screen.innerHTML = '<div class="hbg" aria-hidden="true"></div><canvas class="hair" id="titleCv" aria-hidden="true"></canvas>' +
    '<div class="hinfo" id="homeInfo" aria-live="polite"></div><div class="hshelf" id="homeShelf" role="group" aria-label="Games">' +
    list.map((G) => '<button class="hcard' + (G.id === 'mom' && roomDone() ? ' gold' : '') + '" id="' + G.card + '" data-game="' + G.id + '" type="button" aria-label="' + escAttr(G.name) + '"><i class="hpic" style="background-image:url(home/' + homePic(G) + '-face.webp)" aria-hidden="true"></i><b aria-hidden="true">' + G.word + '</b></button>').join('') + '</div><i class="hedge l" aria-hidden="true" hidden>◀</i><i class="hedge r" aria-hidden="true" hidden>▶</i>';
  curScreen = 'title';
  for (const G of list) $('#' + G.card).addEventListener('click', () => { AudioSys.init(); if (homeAt === G.id && el.screen.dataset.game === G.id) { homeNow().play[2](); return; } SFX.click(); homePick(G.id); });
  let press = -1e9; $('#homeShelf').addEventListener('pointerdown', () => { press = performance.now(); });
  $('#homeShelf').addEventListener('focusin', (e) => { const b = e.target.closest('.hcard'); if (b && performance.now() - press > 700 && (keyboardSeen || performance.now() - uiNavAt < 300) && b.dataset.game !== homeAt) homePick(b.dataset.game); });   /* the arrow keys walk along the shelf: the game under them is shown at once */
  homePick(homeAt, true); homeLive(); toughPaint();
  const sh = $('#homeShelf'), [hl, hr] = $$('.hedge', el.screen), edge = () => { const far = sh.scrollWidth - sh.clientWidth; hl.hidden = far < 12 || sh.scrollLeft < 12; hr.hidden = far < 12 || sh.scrollLeft > far - 12; };   /* more games than fit: an arrow at that end */
  sh.addEventListener('scroll', edge, { passive: true }); if (window.ResizeObserver) new ResizeObserver(edge).observe(sh); edge(); hl.addEventListener('click', () => sh.scrollBy({ left: -sh.clientWidth * 0.7, behavior: 'smooth' })); hr.addEventListener('click', () => sh.scrollBy({ left: sh.clientWidth * 0.7, behavior: 'smooth' }));
}
const homeNow = () => homeGames().find((G) => G.id === homeAt) || homeGames()[0];
function homePick(id, first) {
  homeAt = id; const G = homeNow(), bg = $('.hbg', el.screen); if (!bg) return; store.set(HOME_AT, G.id); el.screen.dataset.game = G.id; homePopOff();
  for (const b of $$('.hcard', el.screen)) { const on = b.dataset.game === G.id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); if (on) { const s = $('#homeShelf'), x = b.offsetLeft - (s.clientWidth - b.offsetWidth) / 2; s.scrollTo({ left: x, behavior: first ? 'auto' : 'smooth' }); } }
  homeLay(first);
  const box = $('#homeInfo'); box.innerHTML = homeInfo(G); if (!first) { box.classList.remove('in'); void box.offsetWidth; box.classList.add('in'); }
  const art = $('.htitle img', box); if (art) art.addEventListener('error', () => $('.htitle', box).classList.remove('art'));
  $('#' + G.play[0]).addEventListener('click', G.play[2]); if (G.side) $('#' + G.side[0]).addEventListener('click', G.side[2]); if (G.more.length) $('#homeMore').addEventListener('click', () => { AudioSys.init(); homePop('more'); });
}
/* the picture behind it all: one for a phone on its side, one for a tablet or a computer, one for a screen held upright */
const homeShape = () => { const r = el.screen.clientWidth / Math.max(1, el.screen.clientHeight); return r > 1.9 ? 'wide' : r > 0.95 ? 'desk' : 'tall'; };
function homeLay(first) {
  const bg = $('.hbg', el.screen), shape = homeShape(), lay = document.createElement('i'); lay.className = 'hlay' + (first ? ' now' : ''); lay.style.backgroundImage = 'url(home/' + homePic(homeNow()) + '-' + shape + '.webp)'; el.screen.dataset.shape = shape; bg.appendChild(lay);
  setTimeout(() => { while (bg.children.length > 1) bg.removeChild(bg.firstChild); }, 420);
}
/* a small list over the yellow button: how tough, or everything else of the main game */
function homePopOff() { const p = $('.hpop', el.screen); if (p) p.remove(); }
function homePop(kind) {
  const was = $('.hpop', el.screen); homePopOff(); if (was && was.dataset.kind === kind) return; SFX.click();
  const p = document.createElement('div'); p.className = 'hpop'; p.dataset.kind = kind; p.setAttribute('role', 'dialog');
  const G = homeNow(); p.setAttribute('aria-label', kind === 'tough' ? 'How tough?' : 'More');
  if (kind === 'tough') p.innerHTML = '<h2>How tough?</h2><div class="toughrow" id="toughTitle" role="radiogroup" aria-label="How tough?"></div>';
  else p.innerHTML = '<h2>' + escAttr(G.name) + '</h2>' + G.more.map(([id, words, pic]) => homeBtn(id, words, pic, ' row')).join('') + (G.id === 'mom' ? '<p class="hgold" id="goldTip">' + goldenTipHTML() + '</p>' : '');
  const x = document.createElement('button'); x.type = 'button'; x.className = 'hbtn hx'; x.textContent = 'Close'; x.addEventListener('click', () => { SFX.click(); homePopOff(); }); p.appendChild(x);
  x.classList.add('mback'); el.screen.appendChild(p); if (kind === 'more') for (const [q, , , f] of G.more) $('#' + q).addEventListener('click', () => { homePopOff(); f(); });   /* (mback: B on a gamepad closes it) */
  { const b = $('#homeMore') || $('.hplay', el.screen), R = b.getBoundingClientRect(), Q = el.screen.getBoundingClientRect(); if (Q.width > Q.height && Q.height > 500) { p.style.bottom = Math.max(20, Math.round((Q.height - p.offsetHeight) / 2)) + 'px'; } }
  if (kind === 'tough') toughPaint();
  if (keyboardSeen) { const f = p.querySelector('[aria-checked="true"]') || p.querySelector('button'); if (f) f.focus({ preventScroll: true }); }
}
window.addEventListener('pointerdown', (e) => { if ($('.hpop', el.screen) && !e.target.closest('.hpop,#homeTough,#homeMore')) homePopOff(); });
/* the arrow keys and a gamepad on this page: from the shelf up to the yellow button (wherever the card is), and down from the buttons to the chosen card; while the
   small list is open they stay in it (uiNav asks here first) */
function homeStep(at, dx, dy) {
  if (!at || !el.screen.classList.contains('homescr') || $('.hpop', el.screen)) return null;
  const r = at.getBoundingClientRect();
  if (dx) {   /* to the next one in the same row; at its end the light stays where it is (it jumped to another game's card) */
    const box = at.closest('.hacts,.hshelf,.navin'); if (!box) return null;
    return $$('button', box).filter((b) => { const s = b.getBoundingClientRect(); return b !== at && s.width > 1 && s.top < r.bottom - 6 && s.bottom > r.top + 6 && (dx > 0 ? s.left > r.left + 4 : s.left < r.left - 4); }).sort((a, b) => dx * (a.getBoundingClientRect().left - b.getBoundingClientRect().left))[0] || at;
  }
  const more = (q) => $$(q, el.screen).some((b) => { const s = b.getBoundingClientRect(); return dy < 0 ? s.bottom < r.top + 4 : s.top > r.bottom - 4; });
  if (dy < 0 && at.closest('.hcard') && !more('.hcard')) return $('.hplay', el.screen);
  if (dy > 0 && at.closest('.hacts') && !more('.hacts button')) return $('.hcard.on', el.screen);
  if (dy > 0 && at.closest('#navBar')) return $('.hplay', el.screen);
  return null;
}
/* what moves: the picture comes slowly nearer (CSS), and something small is in the air of every game: leaves, snow, sparks, confetti */
const HOME_AIR = { mom: [['#ffb03a', '#f07a22', '#d8501e', '#ffd05a'], 16, 0.034, 26, 2.4], xmas: [['#ffffff', '#e4eeff'], 44, 0.022, 9, 1.5], kart: [['#ffffff', '#ffe9a8'], 9, 0.02, 16, 1.4], brawl: [['#fff6c8', '#ffd95a', '#ffffff'], 18, -0.03, 6, 1.6], build: [['#ffffff', '#fff3b0'], 9, -0.012, 10, 1.4], classic: [['#ff6fae', '#ffd95a', '#6fc8ff', '#8ce65c'], 20, 0.026, 12, 1.9], nye: [['#c9d4ff', '#ffe9a0'], 12, -0.01, 8, 1.4] };
function homeAir(cv, t) {
  const W0 = cv.clientWidth, H0 = cv.clientHeight; if (!W0 || !H0) return cv; const u = Math.max(2, Math.round(Math.min(W0, H0) / 200)), W1 = Math.ceil(W0 / u), H1 = Math.ceil(H0 / u);
  if (cv.width !== W1 || cv.height !== H1) { const n = cv.cloneNode(); n.width = W1; n.height = H1; cv.replaceWith(n); cv = n; }   /* (a new size is a new canvas: Safari's engine kept the old picture when a canvas on the page changed its size) */
  const [cols, n, v, sway, size] = HOME_AIR[homeAt] || HOME_AIR.mom, g = cv.getContext('2d'); g.clearRect(0, 0, W1, H1);
  for (let i = 0; i < n; i++) { const q = Math.sin(i * 127.1 + 3) * 43758.5, r = q - Math.floor(q), far = 0.55 + (i % 4) * 0.2, span = H1 + 12, y = (((r * 977 + t * v * far * (2 / u) * 1.3) % span) + span) % span - 6, x = (((r * 7919 + Math.sin(t / 1500 + i * 2) * sway * far) % W1) + W1) % W1, turn = Math.abs(Math.sin(t / 420 + i)), s = Math.max(1, Math.round(size * far)); g.globalAlpha = 0.5 + far * 0.4; g.fillStyle = cols[i % cols.length]; g.fillRect(Math.round(x), Math.round(y), homeAt === 'xmas' ? s : Math.max(1, Math.round(s * (0.4 + turn))), s); }
  g.globalAlpha = 1; return cv;
}
function homeLive() {
  let cv = $('#titleCv'); const tok = ++homeTok, still = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches; let last = -99;
  const tick = (t) => {
    if (tok !== homeTok || !cv.isConnected) return;
    if (t - last > (menuEl.hidden ? 32 : 160) && !el.screen.hidden) { last = t; if (!still) cv = homeAir(cv, t); if (el.screen.dataset.shape !== homeShape()) homeLay(true); }
    if (still) setTimeout(() => tick(performance.now()), 600); else requestAnimationFrame(tick);
  };
  tick(performance.now());
  for (const w of [400, 700]) try { document.fonts.load(w + " 20px 'Pixelify Sans'", '257'); } catch (e) {}   /* the clear digits, for the map and the levels: nothing on this page needs them, and there they must not come late */
  setTimeout(() => { if (tok === homeTok && cv.isConnected) for (const G of homeGames()) for (const q of [homeShape(), 'logo']) new Image().src = 'home/' + homePic(G) + '-' + q + '.webp'; }, 900);   /* the other games' pictures: there before he taps a card */
  if (introDue() && newCuts()) setTimeout(() => { if (tok === homeTok && cv.isConnected) xfilmWarm('intro'); }, 1500);
}
/* THE BAR: on every page that is not a level, a map or a film */
UI_ART.paw = [['#ffb45e', 2, 5, 3, 4], ['#ffb45e', 5, 2, 3, 4], ['#ffb45e', 8, 2, 3, 4], ['#ffb45e', 11, 5, 3, 4], ['#ffb45e', 5, 8, 6, 5], ['#ffb45e', 4, 10, 8, 4], ['#ffe0b0', 5, 2, 2, 1], ['#ffe0b0', 8, 2, 2, 1], ['#ffe0b0', 6, 8, 3, 1]];
const NAV = [['navGames', 'Games', 'pad', () => homeScreen()], ['navShop', 'Shop', 'bag', () => { if (curScreen !== 'shop') shopCat = 'outfit'; backpackScreen(titleScreen); }], ['navRoom', 'Room', 'bed', () => roomScreen(titleScreen)], ['navPets', 'Pets', 'paw', () => petsScreen(titleScreen)], ['navSet', 'Settings', 'gear', () => menuShow(true, 'settings')]];
let navAway = false;   /* a page opened from the menu of a level or of the map: only Back is there, and it leads back to the level (menuBackTo) */
function navPaint() {
  const bar = $('#navBar'), root = document.documentElement, home = el.screen.classList.contains('homescr'), head = !!el.screen.querySelector('.scrhead,.askscr,.nylock');
  if (home || !el.stage.hidden || owOn || spOn) navAway = false;   /* (once he is back in the game or on the map) */
  const on = el.stage.hidden && !owOn && !el.screen.hidden && !el.screen.classList.contains('owmode') && !Cut.on && (home || head) && !cupOn() && !el.screen.querySelector('.smlobby');
  const away = on && navAway; if (root.classList.contains('navaway') !== away) { root.classList.toggle('navaway', away); root.classList.remove('navtab'); }
  if (bar.hidden !== (!on || away)) bar.hidden = !on || away; if (root.classList.contains('navon') !== on) { root.classList.toggle('navon', on); if (!on) { $('#petStat').before($('#nextUp')); delete root.dataset.tab; } } if (away) { const t = { shop: 'navShop', room: 'navRoom', pets: 'navPets' }[curScreen]; if (t && root.dataset.tab !== t) root.dataset.tab = t; } if (!on || away) return;   /* (the sign of what he saves for stands beside the candles: here in the bar, on the map in the corner) */
  if (!bar.firstChild) {
    bar.innerHTML = '<div class="navin">' + NAV.map(([id, words, pic]) => '<button type="button" id="' + id + '">' + uiImg(pic) + '<span>' + words + '</span></button>').join('') + '</div><span class="navcan" id="navCan" title="Candles for the Shop"></span>';
    NAV.forEach(([id, , , f]) => $('#' + id).addEventListener('click', () => { AudioSys.init(); SFX.click(); netLeave(); el.toast.hidden = true; if (id !== 'navSet') menuShow(false); f(); navPaint(); }));
  }
  const set = !menuEl.hidden && ['settings', 'move'].includes(menuPage), help = howSet && !!el.screen.querySelector('.scrhead~* .howto,.howtabs:not(.shoptabs)'), at = help ? 'navSet' : set ? 'navSet' : curScreen === 'room' ? 'navRoom' : curScreen === 'shop' ? 'navShop' : curScreen === 'pets' ? 'navPets' : 'navGames';
  for (const b of bar.querySelectorAll('button')) { const q = b.id === at; if (b.classList.contains('on') !== q) { b.classList.toggle('on', q); if (q) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); } }
  root.classList.toggle('navtab', at !== 'navGames' && !help);   /* (help keeps its Back button) */
  if (root.dataset.tab !== at) root.dataset.tab = at; if (root.dataset.game !== homeAt) root.dataset.game = homeAt;   /* (every page of the bar has a colour of its own) */
  const n = String(progress.wallet || 0), c = $('#navCan'); if (c.dataset.n !== n) { c.dataset.n = n; c.innerHTML = '<i class="candle-ico"></i><b>' + n + '</b>'; }
  if (c.previousElementSibling !== $('#nextUp')) c.before($('#nextUp')); nextChip();
  const N = progress.wallet > 0 && nextBuy(); $('#navShop').classList.toggle('can', !!N && !N.left && !N.room); $('#navRoom').classList.toggle('can', !!N && !N.left && !!N.room);   /* a gold dot: he can buy something there */
}
/* Esc and B on a page of the bar: its Back if it has one, else the games. false: he is there already (or not on such a page) */
function navHome() {
  if (!document.documentElement.classList.contains('navon') || !menuEl.hidden || el.screen.classList.contains('homescr')) return false;
  const b = $$('.mback', el.screen).filter((q) => q.getBoundingClientRect().width > 1)[0]; if (b) b.click(); else if (document.documentElement.classList.contains('navaway')) return false; else $('#navGames').click(); return true;
}
setInterval(navPaint, 200);
new MutationObserver(navPaint).observe(el.screen, { attributes: true, childList: true, attributeFilter: ['class', 'hidden'] });   /* (at once when a page changes, so nothing jumps) */
new MutationObserver(navPaint).observe(menuEl, { attributes: true, attributeFilter: ['hidden', 'data-page'] });
/* ==== HOME END ==== */
