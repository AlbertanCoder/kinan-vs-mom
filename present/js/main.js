
{
  CONCEPTS.sort((a, b) => (a.v || 99) - (b.v || 99));
  const $ = (id) => document.getElementById(id), home = $('home'), play = $('play'), gl = $('gl');
  let R = null, S = null, cur = 0, sayT = 0, raf = 0, last = 0, dpr = 1, pace = { t: 0, n: 0, bad: 0, was: 0, off: false }, fr = 0;
  /* how sharp the picture is, and how fine the shadows are, on each level. Nothing here makes the phone stop to prepare something new */
  const sharp = () => Math.min(devicePixelRatio || 1, [2, 1.5, 1][GFX.lv]), level = (lv) => { GFX.lv = clamp(lv, 0, 2); dpr = sharp(); size(); if (S && S.sun) trim(S); }, trim = (s) => { const h = s.sun.shadow, z = [matchMedia('(pointer: fine)').matches && R.capabilities.maxTextureSize > 8191 ? 2048 : 1024, 768, 512][GFX.lv]; if (h.mapSize.x !== z) { h.mapSize.set(z, z); if (h.map) { h.map.dispose(); h.map = null; } } R.shadowMap.needsUpdate = true; };
  const card = (c, n, big) => `<button class="card${big ? ' big' : ''}" id="c-${c.id}"><img src="img/${c.id}.jpg" alt="" width="1200" height="${big ? 750 : 900}"><div><h2><i>${n}</i> ${c.name}</h2><span>${c.does}</span>${big ? '<b class="go">Unwrap it</b>' : ''}</div></button>`, news = CONCEPTS.filter((c) => c.v), olds = CONCEPTS.filter((c) => !c.v);
  const solo = !$('new'); 
  if (!solo) { $('new').innerHTML = news.map((c, i) => card(c, c.n || c.v, !i)).join(''); $('cards').innerHTML = olds.map((c, i) => card(c, i + 1)).join(''); }
  /* the cover: his present, ready to unwrap, or right where he left it */
  const one = Math.max(0, CONCEPTS.findIndex((c) => c.id === 'one')), cover = $('cover');
  function greet() { const li = KEPT.layer(), on = (S && cur === one && S.phase !== 'done') || li > 0; $('start').textContent = on ? 'Keep going' : 'Unwrap it'; $('fresh').hidden = !on; const got = KEPT.opened(), cp = $('cplay'); cp.hidden = !got || !GIFT.play; $('go').classList.toggle('got', got && !!GIFT.play); if (got) { if (GIFT.play) cp.href = GIFT.play; if (!on) $('start').textContent = 'See my ticket'; $('fresh').hidden = false; $('fresh').textContent = on ? 'Start over' : 'Unwrap it again'; } $('tip').textContent = got ? 'You opened it! The magic words: ' + GIFT.code : on ? 'You are on layer ' + (((S && cur === one && S.phase !== 'done') ? S.li || 0 : li) + 1) + ' of 5.' : 'Turn your sound on first.'; }
  if (cover) { const start = (fresh) => { SND.wake(); if (fresh) { KEPT.clear(); if (S) { S.dispose(); S = null; } } solo ? open(one) : go(one); }; $('start').onclick = () => { const mid = (S && !S.dead && cur === one && S.phase !== 'done') || KEPT.layer() > 0; if (KEPT.opened() && !mid) { SND.wake(); ticket(); } else start(false); }; $('fresh').onclick = () => start(true); if ($('others')) $('others').onclick = () => { cover.hidden = true; $('all').hidden = false; scrollTo(0, 0); }; }
  if (!solo) CONCEPTS.forEach((c, i) => { $('c-' + c.id).onclick = () => { SND.wake(); go(i); }; });
  
  function go(i) { try { location.hash = CONCEPTS[i].id; } catch (e) { /* the address stays as it was */ } setTimeout(() => { if (play.hidden || cur !== i) open(i); }, 80); }

  const FACES = { MOM: 'mom', DAD: 'robin', SHAD: 'shad', ANNIE: 'annie', CHENOA: 'chenoa', GLITCHY: 'glitchy', 'THE BLIZZARD WIZARD': 'wizard' };
  const ui = {
    say(who, text, secs = 4) { const b = $('say'), f = face2d(FACES[who] || 'kinan'), c = b.querySelector('canvas'); c.width = f.width; c.height = Math.min(f.height, 12); c.getContext('2d').drawImage(f, 0, 0); b.querySelector('b').textContent = who; b.querySelector('p').textContent = text; b.hidden = true; void b.offsetWidth; b.hidden = false; clearTimeout(sayT); sayT = setTimeout(() => { b.hidden = true; }, secs * 1000); },
    hold(secs) { clearTimeout(sayT); sayT = setTimeout(() => { $('say').hidden = true; }, secs * 1000); },
    hint(t) { const h = $('hint'); h.textContent = t; h.hidden = !t; },
    meter(kind, n, of) { const m = $('meter'); m.hidden = !kind; if (!kind) return; m.querySelector('b').style.width = clamp(n / of, 0, 1) * 100 + '%'; m.classList.toggle('pull', kind === 'pull'); m.classList.toggle('ice', kind === 'frost'); m.querySelector('span').textContent = kind === 'frost' ? 'Ice off: ' + Math.min(100, Math.floor(n / of * 100)) + '%' : kind === 'pull' ? 'PULL!' : kind === 'tape' ? 'Tape ' + n + ' of ' + of : (ui.layer || 'Paper off: ') + Math.min(99, Math.floor(n * 100)) + '%'; },
    combo(n) { const c = $('combo'); c.textContent = n > 9 ? 'RIP MACHINE x' + n : n > 6 ? 'SHRED x' + n : n > 4 ? 'RIP RIP RIP x' + n : 'COMBO x' + n; c.classList.remove('z'); void c.offsetWidth; c.classList.add('z'); },
    /* which way to spin it to find the tape: that button glows */
    turn(d) { $('tl').classList.toggle('glow', d < 0); $('tr').classList.toggle('glow', d > 0); },
    hand(x, y) { const h = $('hand'); h.toggleAttribute('hidden', x === null); if (x !== null) h.style.transform = `translate(${x}px,${y}px)`; },
    touch() { SND.wake(); },
    /* the Christmas card: a real picture, so holding a finger on it saves it on any phone. Play is there the whole time */
    card(c, shown, plain) {
      const e = $('xmas'), im = $('xmasimg'), sv = $('save'), tip = $('savetip'), name = 'Merry Christmas Kinan.jpg'; let file = null; im.src = c.toDataURL('image/jpeg', 0.92); if (solo && !plain) KEPT.keepCard(c.toDataURL('image/jpeg', 0.8)); try { c.toBlob((b) => { if (b) try { file = new File([b], name, { type: 'image/jpeg' }); } catch (x) { file = null; } }, 'image/jpeg', 0.92); } catch (x) { /* the picture itself can still be held */ }
      $('xcode').textContent = GIFT.code; tip.textContent = ''; $('say').hidden = true; ui.hint(''); ui.hand(null); ui.meter(null); $('tl').hidden = $('tr').hidden = true; setAuto(false); e.hidden = false; setTimeout(() => shown && shown(), 700);
      sv.onclick = async () => { SND.pop(); const hold = 'Press and hold the card, then pick Save.'; try { if (file && navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer: coarse)').matches) { await navigator.share({ files: [file] }); tip.textContent = 'There it goes!'; return; } } catch (x) { if (x && x.name === 'AbortError') return; } try { const a = document.createElement('a'), u = file ? URL.createObjectURL(file) : im.src; a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => file && URL.revokeObjectURL(u), 9000); tip.textContent = 'Saved with your downloads. ' + (matchMedia('(pointer: coarse)').matches ? 'Not there? ' + hold : ''); } catch (x) { tip.textContent = hold; } };
      $('xplay').onclick = () => { SND.pop(); tip.textContent = GIFT.play ? 'If the game asks for the magic words: ' + GIFT.code : ''; };
    },
    finale(o) { const e = $('end'); e.querySelector('h2').textContent = o.title; const f = face2d(FACES[o.who]), c = $('endface'); c.width = f.width; c.height = Math.min(f.height, 12); c.getContext('2d').drawImage(f, 0, 0); $('endsay').textContent = o.say; $('say').hidden = true; $('endnote').textContent = ''; e.hidden = false; $('tl').hidden = $('tr').hidden = true; ui.hint(''); ui.hand(null); setAuto(false); }
  };
  /* back to the ticket he has already won: the card if there is one, and otherwise the ticket itself */
  async function ticket() {
    home.hidden = true; play.hidden = false; for (const id of ['flash', 'say', 'hint', 'meter', 'end', 'tl', 'tr', 'ask']) $(id).hidden = true; let c = KEPT.card(), im = null;
    if (c) { im = await new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = c; setTimeout(() => r(i.width ? i : null), 2500); }); }
    await letters(); const t = im || ENDING.ticketTex().image; ui.card(canvas(t.width, t.height, (g) => g.drawImage(t, 0, 0)), null, !im);
  }
  function setAuto(v) { if (S) S.auto = v; if (!solo) $('show').setAttribute('aria-pressed', v); if (!v) ui.hand(null); }
  function size() { if (!R) return; const w = innerWidth, h = innerHeight; R.setPixelRatio(dpr); R.setSize(w, h, false); if (S) S.fit(w, h); }
  function engine() { if (R) return; R = new T.WebGLRenderer({ canvas: gl, antialias: true, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; dpr = sharp(); }
  /* everything the present will ever need is prepared while he reads the cover, so nothing stops for it later */
  const letters = () => Promise.race([Promise.all(['700 40px "Pixelify Sans"', '600 40px "Pixelify Sans"', '500 40px "Pixelify Sans"', '700 40px Nunito'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 1500))]).catch(() => { /* the fallback font will do */ });
  async function prepare() { try { engine(); R.setPixelRatio(dpr); R.setSize(innerWidth, innerHeight, false); await letters(); await WARM.start(R, CONCEPTS[one], innerWidth, innerHeight); if (GFX.lv && !GFX.set) { GFX.set = true; level(GFX.lv); } } catch (e) { /* it gets ready as it goes */ } }
  /* fresh: from the start. Otherwise a present he had already begun carries on exactly where it was */
  function open(i, fresh) {
    if (S && !S.dead && cur === i && !fresh && S.phase !== 'done') { home.hidden = true; play.hidden = false; asking(false); last = performance.now(); if (S.song) SND.music(...S.song); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); return; }
    asking(false); ui.turn(0); document.body.classList.toggle('gift', CONCEPTS[i].id === 'one'); cur = i; home.hidden = true; play.hidden = false; $('flash').hidden = false; $('xmas').hidden = $('end').hidden = $('say').hidden = $('hint').hidden = $('meter').hidden = true; $('tl').hidden = $('tr').hidden = false; ui.hand(null); if (!solo) $('show').setAttribute('aria-pressed', false); $('combo').textContent = ''; ui.layer = ''; SND.big = 1; SND.hush(false);
    if (S) { S.dispose(); S = null; }
    try { engine(); } catch (e) { if (solo) { KEPT.won(); ticket().then(() => { $('savetip').textContent = 'This screen can\'t draw the present, so here is what was in it. Unwrap it for real on another one!'; }); return; } $('flash').textContent = 'This browser can\'t draw 3D. Try another one.'; return; }
    setTimeout(async () => { await letters(); if (CONCEPTS[i].id === 'one') await Promise.race([prepare(), new Promise((r) => setTimeout(r, 12000))]); WARM.off = true; if (play.hidden || cur !== i) return; if (S) S.dispose(); S = new StageW(R, CONCEPTS[i]); trim(S); size(); $('flash').hidden = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }, 30);
  }
  const StageW = function (r, def) { Stage.sizeHint = [innerWidth, innerHeight]; return new Stage(r, ui, def); };
  function close() { if (S) { if (S.ptr) S.up(); S.song = SND.song && SND.song[0] ? SND.song.slice() : S.song; if (S.phase === 'done') { S.dispose(); S = null; } } asking(false); cancelAnimationFrame(raf); SND.music(null); if (SND.vs) try { SND.vs.stop(); } catch (e) { /* over */ } play.hidden = true; home.hidden = false; if (cover) greet(); }
  /* nothing he has done is thrown away by one tap */
  let ask = false; function asking(v) { ask = v; $('ask').hidden = !v; if (v) $('stay').focus({ preventScroll: true }); }
  function loop(t) {
    raf = requestAnimationFrame(loop); if (!S) return; const dt = (t - last) / 1000; last = t; if (!ask) S.step(dt); if (S && !S.dead) { fr++; const all = GFX.lv < 2; if (R.shadowMap.autoUpdate !== all) R.shadowMap.autoUpdate = all; if (!all && fr % 2) R.shadowMap.needsUpdate = true; S.draw(); }
    /* a device that cannot keep up gets a lighter picture, one step at a time: fewer pixels, smaller shadows, less detail in the dough, less confetti. If a step does not help, it is taken back.
       One hitch changes nothing, and a phone saving its battery runs at exactly 30, which is fine */
    if (dt < 0.4 && !pace.off && !ask) { pace.t += dt; pace.n++; if (pace.t >= 2) { const f = pace.n / pace.t; pace.t = pace.n = 0;
      if (pace.was) { const w = pace.was; pace.was = 0; if (f < w * 1.12) { if (GFX.lv > pace.from) level(pace.from); pace.off = true; } return; }
      if (f < 27 || (f > 31.5 && f < 42)) { if (++pace.bad > (f < 20 ? 0 : 2) && GFX.lv < 2) { pace.was = f; pace.from = GFX.lv; pace.bad = 0; level(GFX.lv + 1); } } else pace.bad = 0; } }
  }
  const route = () => { if (solo) return; const i = CONCEPTS.findIndex((c) => '#' + c.id === location.hash); if (i >= 0) open(i); else close(); };
  const pt = (e) => { const r = gl.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let pid = null;
  gl.addEventListener('pointerdown', (e) => { if (!S || pid !== null) return; if (S.auto) setAuto(false); pid = e.pointerId; try { gl.setPointerCapture(pid); } catch (x) { /* not needed */ } S.down(...pt(e)); });
  gl.addEventListener('pointermove', (e) => { if (e.pointerId !== pid || !S) return; const l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const q of l.length ? l.slice(-4) : [e]) S.move(...pt(q)); });
  for (const n of ['pointerup', 'pointercancel']) gl.addEventListener(n, (e) => { if (e.pointerId !== pid) return; pid = null; if (S) S.up(); });
  gl.addEventListener('contextmenu', (e) => e.preventDefault());
  /* fingers only ever move the present: no pinching, no double-tap zoom, no page sliding about */
  for (const n of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(n, (e) => { if (!play.hidden) e.preventDefault(); }, { passive: false });
  play.addEventListener('touchmove', (e) => { if (!(e.target.closest && e.target.closest('#end,#xmas'))) e.preventDefault(); }, { passive: false });
  play.addEventListener('touchstart', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  $('tl').onclick = () => S && S.turn(-1); $('tr').onclick = () => S && S.turn(1);
  addEventListener('keydown', (e) => { if (!S) return; if (e.key === 'ArrowLeft') S.turn(-1); if (e.key === 'ArrowRight') S.turn(1); if (e.key === 'Escape') { if (ask) asking(false); else if ($('back')) $('back').click(); } });
  if ($('back')) $('back').onclick = () => { close(); try { history.replaceState(null, '', '#'); } catch (e) { /* fine */ } };
  $('again').onclick = () => { if (!S || S.phase === 'done') return anew(); if (S.ptr) { S.up(); pid = null; } asking(true); }; $('stay').onclick = () => asking(false); $('over').onclick = () => anew(); const anew = () => { KEPT.clear(); open(cur, true); }; $('e1').onclick = $('xagain').onclick = anew;
  if (!solo) $('e2').onclick = () => go((cur + 1) % CONCEPTS.length);
  if (!solo) $('show').onclick = () => { SND.wake(); if (S && S.phase === 'done') open(cur, true); setAuto(!(S && S.auto)); };
  $('snd').onclick = () => { SND.wake(); SND.mute(SND.on); $('snd').setAttribute('aria-pressed', !SND.on); $('snd').setAttribute('aria-label', SND.on ? 'Sound is on' : 'Sound is off'); $('wav').style.display = SND.on ? '' : 'none'; };
  
  $('endplay').onclick = () => { SND.pop(); if (S) S.confetti(120); $('endnote').textContent = ''; };
  addEventListener('resize', size); addEventListener('hashchange', route); route();
  if (cover && !play.hidden) { /* already playing */ } else if (cover) { greet(); if (window.early) $('tip').textContent = 'Ready! Press the button.'; setTimeout(prepare, 60); }
  window.__present = { get stage() { return S; }, setAuto, ui };
}
