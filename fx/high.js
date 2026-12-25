/* HIGH EFFECTS (2026-12-24): the show for the newest phones and computers. A file of its own, asked for only when a device is on High.
   Effects only: nothing here changes a jump, an enemy, a warning or a level; it only reads the game (G, highBridge in index.html).
   Two more canvases, as sharp as the screen allows, lie exactly on the game's picture: UNDER it the sky (stars, clouds, the moon's
   glow, seen where the game's own picture leaves it open), OVER it the light, the weather, the snow on the ledges, the sparks.
   On the game's own picture itself: light and shadow (light), mirrors in water, ice and wet streets (mirror). */
window.KV_FX = function (G) {
  'use strict';
  /* W, H: the part of the level that is seen; VT: extra sky above it when a phone is held upright (the picture fills any screen) */
  let W = 432, H = 240, VT = 0, BW = 144, BH = 80;
  const T = 16, cv = G.cv, stage = cv.parentNode, TAU = 6.2832;
  const under = document.createElement('canvas'), over = document.createElement('canvas');
  under.className = 'fxcv fxunder'; over.className = 'fxcv fxover';
  for (const c of [under, over]) { c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'position:absolute;pointer-events:none;image-rendering:auto;inset:auto'; }
  under.style.zIndex = '-1'; over.style.mixBlendMode = 'screen';   /* light is added to the picture: black adds nothing */
  cv.insertAdjacentElement('afterend', over); cv.insertAdjacentElement('afterend', under);
  const U = under.getContext('2d'), O = over.getContext('2d');
  const small = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const LM = small(144, 80), LX = LM.getContext('2d'), SN = small(W, H), SX = SN.getContext('2d'), B1 = small(144, 80), X1 = B1.getContext('2d'), B2 = small(48, 27), X2 = B2.getContext('2d');
  let S = 1, on = false, lights = [], lastLights = [], scene = null, sceneL = null, sized = 0, push = null, was = {};
  const rnd = (() => { let r = 987654321; return () => (r = (r * 16807) % 2147483647) / 2147483647; })();

  /* ---- size and place: exactly on the game's picture ---- */
  function place() {
    let w = cv.offsetWidth, h = cv.offsetHeight, x = cv.offsetLeft, y = cv.offsetTop; if (!w || !h) return;
    const pw0 = cv.width, ph0 = cv.height, r = pw0 / ph0, cover = cv.style.objectFit === 'cover', wide = w / h > r;
    if (wide !== cover) { const q = h * r; x += (w - q) / 2; w = q; } else { const q = w / r; y += (h - q) / 2; h = q; }
    if (SN.width !== pw0 || SN.height !== ph0) { for (const q of FLAKES) { q.x *= pw0 / SN.width; q.y *= ph0 / SN.height; } SN.width = pw0; SN.height = ph0; const up = ph0 > pw0; BW = up ? 72 : 144; BH = Math.round(BW * ph0 / pw0); for (const c of [LM, B1]) { c.width = BW; c.height = BH; } B2.width = Math.round(BW / 3); B2.height = Math.round(BH / 3); }
    VT = G.VT; W = pw0; H = ph0 - VT;
    x -= 0.5; y -= 0.5; w += 1; h += 1;   /* (no hair line at the edge when the picture ends on half a pixel) */
    const css = x + 'px|' + y + 'px|' + w + 'px|' + h + 'px', pw = Math.round(w * Math.min(Math.sqrt(1.45e6 / (w * h)), Math.min(3, window.devicePixelRatio || 1) * (document.documentElement.classList.contains('fsdesk') ? 1.5 : 1)));   /* (never more than about 1.45 million dots) */
    for (const c of [under, over]) {
      if (c._css !== css) { c._css = css; c.style.left = x + 'px'; c.style.top = y + 'px'; c.style.width = w + 'px'; c.style.height = h + 'px'; }
      const ph = Math.round(pw / r); if (c.width !== pw || c.height !== ph) { c.width = pw; c.height = ph; if (scene) scene.drawn = 0; }
    }
    S = pw / W;
  }
  /* ---- soft pictures, painted once ---- */
  const spr = new Map();
  function glow(rgb) {   /* a round light of one colour, 64 px */
    let c = spr.get(rgb);
    if (!c) {
      if (spr.size > 160) spr.clear();
      c = small(64, 64); const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(' + rgb + ',1)'); g.addColorStop(0.25, 'rgba(' + rgb + ',.62)'); g.addColorStop(0.55, 'rgba(' + rgb + ',.2)'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); spr.set(rgb, c);
    }
    return c;
  }
  const puffs = {};
  function puff(rgb) {
    if (puffs[rgb]) return puffs[rgb];
    const c = puffs[rgb] = small(128, 64), x = c.getContext('2d');
    for (let k = 0; k < 16; k++) { const a = 14 + rnd() * 100, b = 24 + rnd() * 22, r = 10 + rnd() * 14, g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, 'rgba(' + rgb + ',.34)'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = g; x.fillRect(a - r, b - r, 2 * r, 2 * r); }
    return c;
  }
  const rgbKept = {};
  function rgbOf(col) {   /* any colour of the game -> [ 'r,g,b', alpha ] */
    if (rgbKept[col]) return rgbKept[col];
    let r = [255, 230, 180, 1], m;
    if ((m = /^#([0-9a-f]{3,8})$/i.exec(col))) { let q = m[1]; if (q.length < 6) q = q.split('').map((z) => z + z).join(''); r = [0, 2, 4].map((k) => parseInt(q.substr(k, 2), 16)).concat(1); }
    else if ((m = /rgba?\(([^)]+)\)/.exec(col))) { const q = m[1].split(',').map(Number); r = [q[0], q[1], q[2], q.length > 3 ? q[3] : 1]; }
    return (rgbKept[col] = [r[0] + ',' + r[1] + ',' + r[2], r[3]]);
  }

  /* ---- what kind of place this is ---- */
  const lum = (c) => { const q = rgbOf(c)[0].split(',').map(Number); return (q[0] * 0.3 + q[1] * 0.6 + q[2] * 0.1) / 255; };
  const OPEN = 'outdoor prairie camp oilfield truckyard dig storm night edmroad busroute waterpark valley bridge parade rodeo chuckwagon midway peacebridge dinozoo skijump grandstand mtnhwy seawall stanley capilano grouse granville harbour storm5 wrongway starbase dinovalley toskyline tosquare tolake kensington oldmtl oldport mountroyal olympic jobsite niaclifton niaboat niabehind niatower niapicnic niafireworks galaxy'.split(' ');
  const SKYL = ['sun', 'moon', 'stars', 'clouds', 'rain', 'snowfall', 'mountains', 'aurora', 'fuji', 'volcano', 'firs'];
  function look(L, th) {
    const ly = (th.layers || []).map((q) => q[0]), has = (n) => ly.indexOf(n) >= 0, l = (lum(th.sky[0]) + lum(th.sky[1])) / 2, open = OPEN.indexOf(th.bg) >= 0 || ly.some((q) => SKYL.indexOf(q) >= 0), dark = l < 0.42 || th.bg === 'night';
    const snow = has('snowfall') || !!L.ice && open, rain = !snow && (th.bg === 'storm' || has('rain') || !!th.rain && !L.sunny);
    const amb = dark ? (open ? ['8,12,64', 0.17] : ['14,6,44', 0.2]) : l < 0.6 && !open ? ['30,14,40', 0.1] : null;
    const lo = (n) => { const q = (th.layers || []).filter((z) => z[0] === n)[0]; return q ? q[1] || {} : null; }, mo = lo('moon'), su = lo('sun');
    return { th: th, orb: mo ? [mo.x || 360, 38, 24, '214,226,255', 0.75] : su ? [su.x || 340, su.y || 46, 34, '255,226,150', 0.8] : null, open: open, dark: dark, dim: dark || l < 0.45, fire: has('xfire') || has('fireworks') || th.bg === 'niafireworks', snow: snow, rain: rain, petals: has('petals') || has('blossom'), amb: L.s2 && L.s2.dark && L.s2.dark.length ? null : amb, stars: has('stars') || dark && open, moon: has('moon'), aurora: has('aurora'), cloud: open && !has('aurora'), w: th.weather };
  }
  /* the weather's own bits, kept from frame to frame in screen lengths */
  const FLAKES = Array.from({ length: 150 }, (_, i) => ({ x: rnd() * W, y: rnd() * H, z: i < 12 ? 1.5 + rnd() : i < 60 ? 0.6 + rnd() * 0.4 : 0.22 + rnd() * 0.3, p: rnd() * TAU }));
  const STARS = Array.from({ length: 130 }, () => ({ x: rnd() * W, y: rnd() * 150, s: 0.3 + rnd() * 0.7, p: rnd() * TAU, v: 0.02 + rnd() * 0.06 }));
  const CLOUDS = Array.from({ length: 7 }, (_, i) => ({ x: i * 90 + rnd() * 60, y: 12 + rnd() * 70, s: 0.8 + rnd() * 1.4, v: 0.03 + rnd() * 0.07 }));
  const wrap = (v, n) => ((v % n) + n) % n;

  const FIRE = ['255,90,120', '255,205,90', '110,230,255', '150,255,140', '220,140,255'];
  const shells = (f) => [0, 1, 2, 3].map((i) => { const n = f + i * 41, k = Math.floor(n / 164) * 4 + i, h = (z) => { const v = Math.sin(k * 127.1 + z * 311.7) * 43758.5; return v - Math.floor(v); }; return { t: n % 164, x: W * (0.09 + h(1) * 0.81), y: 34 + h(2) * 62, rgb: FIRE[Math.floor(h(3) * 5)] }; });
  /* ---- UNDER: the sky ---- */
  function sky(th, key, paint) {   /* paint: the new look of Worlds 1 to 15. Its sky, dusk, weather, snow and sunbeams are painted already: only shadows, real light, mirrors, glow, sparks and the camera */
    if (sized++ % 30 === 0 || cv.width !== SN.width || cv.height !== SN.height || VT !== G.VT) place();
    const L = G.L; if (sceneL !== L || !scene || scene.key !== key || scene.paint !== !!paint) { const q = look(L, th); q.key = key; q.paint = !!paint; if (paint) q.amb = q.orb = null, q.fire = false; if (sceneL !== L) { piles.clear(); was = {}; lastLights = []; } scene = q; sceneL = L; }
    lastLights = lights; lights = [];
    const f = G.frame, x = U, k = scene; if (k.paint) return;
    if (k.open ? f % 2 && k.drawn : k.drawn) return;   /* the sky moves slowly: every second frame is plenty, and a room's not at all */
    k.drawn = under.width;
    x.setTransform(S, 0, 0, S, 0, VT * S); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, th.sky[0]); g.addColorStop(1, th.sky[1]); x.fillStyle = g; x.fillRect(0, -VT, W, H + VT);
    if (!k.open) { k.drawn = 1; return; }
    const cam = G.camX;
    if (k.stars) for (const s of STARS) {
      const a = 0.35 + 0.65 * Math.abs(Math.sin(f * s.v + s.p)), X = wrap(s.x * W / 432 - cam * 0.02, W), Y = s.y * (150 + VT) / 150 - VT, r = s.s * (0.7 + 0.5 * a);
      x.globalAlpha = a; x.fillStyle = '#fff'; x.beginPath(); x.arc(X, Y, r * 0.75, 0, TAU); x.fill();
      if (s.s > 0.86) { x.globalAlpha = a * 0.6; x.fillRect(X - 4 * a, Y - 0.2, 8 * a, 0.4); x.fillRect(X - 0.2, Y - 4 * a, 0.4, 8 * a); }
    }
    if (k.aurora) {
      x.globalCompositeOperation = 'lighter';
      for (let b = 0; b < 3; b++) for (let q = 0; q < W; q += 6) {
        const y = 30 + b * 16 + Math.sin(q / 60 + f / (90 + b * 30) + b) * 16 + Math.sin(q / 23 + f / 70) * 4, h = 44 + Math.sin(q / 31 + f / 50 + b * 2) * 18, gg = glow(['90,255,190', '90,190,255', '190,120,255'][b]);
        x.globalAlpha = 0.13; x.drawImage(gg, q - 9, y - h / 2, 24, h);
      }
      x.globalCompositeOperation = 'source-over';
    }
    if (k.fire) {   /* fireworks, every spark with its tail */
      x.globalCompositeOperation = 'lighter';
      for (const q of shells(f)) {
        if (q.t < 22) { x.globalAlpha = 0.8; x.strokeStyle = '#ffe6b0'; x.lineWidth = 0.9; const y = 190 + (q.y - 190) * Math.sin(q.t / 22 * 1.57); x.beginPath(); x.moveTo(q.x, y); x.lineTo(q.x, y + 10); x.stroke(); continue; }
        const t = q.t - 22, a = Math.max(0, 1 - t / 95), far = (u) => 52 * (1 - Math.exp(-u / 17)), g1 = glow(q.rgb), g2 = glow('255,250,230');
        x.lineWidth = 0.7; x.strokeStyle = 'rgb(' + q.rgb + ')';
        for (let n = 0; n < 44; n++) { const an = n * 2.399, m = 0.45 + 0.55 * Math.sqrt((n * 7 % 44) / 44), R = far(t) * m, R0 = far(Math.max(0, t - 9)) * m, dy = t * t * 0.0022, X = q.x + Math.cos(an) * R, Y = q.y + Math.sin(an) * R + dy; x.globalAlpha = a * 0.6; x.beginPath(); x.moveTo(q.x + Math.cos(an) * R0, q.y + Math.sin(an) * R0 + dy * 0.7); x.lineTo(X, Y); x.stroke(); const s = 2.4 * (0.6 + a) * (0.7 + 0.3 * Math.sin(f + n * 3)); x.globalAlpha = a; x.drawImage(g1, X - s, Y - s, 2 * s, 2 * s); if (t < 40) { x.globalAlpha = a * 0.8; x.drawImage(g2, X - s / 2, Y - s / 2, s, s); } }
        if (t < 26) { x.globalAlpha = 0.6 * (1 - t / 26); x.drawImage(g1, q.x - 90, q.y - 90, 180, 180); }
      }
      x.globalCompositeOperation = 'source-over';
    }
    if (k.cloud) for (const c of CLOUDS) { x.globalAlpha = k.dark ? 0.2 : 0.5; const X = wrap(c.x + f * c.v - cam * 0.04, W + 260) - 200; x.drawImage(puff(k.dark ? '150,160,220' : '255,255,255'), X, c.y, 130 * c.s, 46 * c.s); }
    x.globalAlpha = 1;
  }
  /* trees move in the wind: the layer leans a little, its foot stays where it is */
  const SWAY = { firs: 1, trees: 1, palms: 1.6, bamboo: 1.4, blossom: 1.2, jungle: 1, mangroves: 0.8, lanterns: 0.8, papel: 1.2, bulbs: 0.5, kites: 1.4 };
  function sway(name) {
    const s = SWAY[name]; if (!s) return false;
    const f = G.frame, k = (Math.sin(f / 46) * 0.012 + Math.sin(f / 17 + 1) * 0.005 + 0.004) * s, hang = name === 'lanterns' || name === 'papel' || name === 'bulbs', y = hang ? 14 : 176;
    G.ctx.save(); G.ctx.transform(1, 0, hang ? -k * 2 : -k * 1.6, 1, (hang ? k * 2 : k * 1.6) * y, 0);
    return true;
  }

  /* ---- light: every glow the game draws is a real light ---- */
  function rec(x, y, r, col, alpha) {
    if (lights.length > 90) return;
    const m = G.ctx.getTransform(), q = rgbOf(col), a = q[1] * (alpha == null ? 1 : alpha); x += m.e; y += m.f - VT;
    if (a < 0.05 || r < 3 || x < -90 || x > W + 90 || y < -90 - VT || y > H + 90) return;
    lights.push([x, y, r, q[0], Math.min(1, a)]);
  }
  function beings() { const L = G.L, P = G.P, a = []; if (P && !P.dead) a.push(P); for (const f of G.foes) if (f.alive !== false && f.x + 40 > G.camX && f.x - 20 < G.camX + W) a.push(f); return a; }
  const solidTop = (tx, ty) => { const t = G.tileAt(tx, ty); return t > 0 && t < 10 && !G.solid(tx, ty - 1); };
  /* shadows on the ground, falling away from the nearest light; before anybody is drawn */
  function ground() {
    const c = G.ctx, ox = Math.round(G.camX), oy = Math.round(G.camY);
    for (const e of beings()) {
      const mx = e.x + (e.w || 14) / 2, tx = Math.floor(mx / T); let ty = Math.floor((e.y + (e.h || 14) + 1) / T), n = 0; while (n < 8 && !solidTop(tx, ty)) { ty++; n++; } if (n >= 8 && !e.onGround) continue;
      const gy = e.onGround ? Math.round(e.y + (e.h || 14)) : ty * T, up = gy - (e.y + (e.h || 14)), a = 0.42 * Math.max(0.15, 1 - up / 110); let dir = scene && !scene.dark ? 0.35 : 0, best = 130;
      for (const l of lastLights) { const d = Math.abs(l[0] + ox - mx); if (l[2] > 9 && l[1] + oy < gy + 4 && d < best) { best = d; dir = Math.max(-1, Math.min(1, (mx - l[0] - ox) / 60)); } }
      const w = (e.w || 14) * (0.55 + up / 200), len = Math.abs(dir) * 22;
      c.fillStyle = 'rgba(12,8,30,' + (a * 0.5).toFixed(3) + ')'; c.beginPath(); c.ellipse(mx - ox + dir * 13, gy + 1.5, w + len, 3.4, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(12,8,30,' + a.toFixed(3) + ')'; c.beginPath(); c.ellipse(mx - ox + dir * 6, gy + 1.2, w + len * 0.4, 2, 0, 0, TAU); c.fill();
    }
  }
  /* like an eye: in a bright place every light shines less, so nothing turns white. Looked at now and then, on a picture of 8 by 5 dots */
  const EY = small(8, 5), EX = EY.getContext('2d', { willReadFrequently: true }); let eye = 0.6, eyeTo = 0.6;
  function look8() {
    EX.globalCompositeOperation = 'copy'; EX.drawImage(B1, 0, 0, 8, 5);   /* (from the small copy: reading the big picture back is slow on a phone) */ let d; try { d = EX.getImageData(0, 0, 8, 5).data; } catch (e) { return; }
    let n = 0; for (let q = 0; q < d.length; q += 4) n += (d[q] * 0.3 + d[q + 1] * 0.59 + d[q + 2] * 0.11) / 255; n /= 40; eyeTo = Math.max(0.16, Math.min(1, 1.45 - n * 2.5));
  }
  function light() {
    const k = scene, c = G.ctx, L = G.L; if (!k) return;
    eye += (eyeTo - eye) * 0.05;
    const ox = Math.round(G.camX), oy = Math.round(G.camY), fight = L.arena && L.arena.state === 'fight', f = G.frame;
    if (L.s2) for (const z of L.s2.hazards) if (z.look === 'lava') for (let x = Math.max(z.x0, ox - 40); x < Math.min(z.x1, ox + W + 40); x += 26) lights.push([x + 13 - ox, z.y0 - oy + 3, 26, '255,120,40', 0.65 + 0.12 * Math.sin(f / 9 + x)]);
    let sparks = 0; for (const p of G.parts) if (p.glow) sparks++;
    const spark = 0.5 * Math.min(1, 3 / Math.max(1, sparks));   /* (a big burst shares its light: it never hides who stands in it) */
    for (const p of G.parts) if (p.glow && lights.length < 110) lights.push([p.x - ox, p.y - oy, 9 + p.size * 3, rgbOf(p.color)[0], spark * p.life / p.max]);
    if (k.fire) for (const q of shells(f)) if (q.t > 21 && q.t < 62) lights.push([q.x, q.y + 60, 46, q.rgb, 0.75 * (1 - (q.t - 21) / 41)]);   /* the whole street lights up */
    if (k.orb) lights.push([k.orb[0], k.orb[1] - Math.round(oy * 0.4), k.orb[2], k.orb[3], k.orb[4]]);
    c.save(); c.setTransform(1, 0, 0, 1, 0, VT); c.imageSmoothingEnabled = true;
    if (k.amb) {
      /* a veil of dusk with holes where the lights are; only on what the game drew (the sky behind is left as it is) */
      const x = LX;
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'copy'; x.globalAlpha = 1; x.fillStyle = 'rgba(' + k.amb[0] + ',' + (k.amb[1] * (fight ? 0.4 : 1)).toFixed(3) + ')'; x.fillRect(0, 0, BW, BH);
      x.setTransform(BW / W, 0, 0, BH / (H + VT), 0, BH * VT / (H + VT)); x.globalCompositeOperation = 'destination-out';
      for (const l of lights) { const R = Math.max(26, Math.min(130, l[2] * 4)); x.globalAlpha = Math.min(1, l[4] * 1.3); x.drawImage(glow(l[3]), l[0] - R, l[1] - R, 2 * R, 2 * R); }
      for (const e2 of beings()) { x.globalAlpha = e2 === G.P ? 0.5 : 0.42; x.drawImage(glow('235,225,255'), e2.x - ox - 30, e2.y - oy - 30, 76, 76); }   /* nobody is ever harder to see */
      c.globalCompositeOperation = 'source-atop'; c.drawImage(LM, 0, -VT, W, H + VT);
    }
    c.globalCompositeOperation = 'lighter';
    for (const l of lights) { if (l[2] < 8) continue; const R = Math.min(150, l[2] * 4.6), w = 0.93 + 0.07 * Math.sin(f / 4 + l[0]); c.globalAlpha = Math.min(0.7, l[4] * (k.paint ? (k.dim ? 0.5 : 0.3) : k.dim ? 0.85 : 0.5)) * w * eye; c.drawImage(glow(l[3]), l[0] - R, l[1] - R, 2 * R, 2 * R); }
    c.restore();
  }

  /* ---- mirrors: water, ice and wet streets show what stands above them ---- */
  function mirror() {
    const L = G.L, k = scene, c = G.ctx, ox = Math.round(G.camX), oy = Math.round(G.camY), f = G.frame, jobs = [];
    if (L.s2) for (const r of L.s2.water) { const a = Math.max(0, r.x0 - ox), b = Math.min(W, r.x1 - ox), y = r.y0 - oy; if (b > a && y > 4 && y < H) jobs.push([a, b, y, Math.min(56, r.y1 - r.y0, H - y), 0.5, 1.7]); }
    const wet = k.rain ? 0.26 : 0, ice = L.ice || L.iceCells || L.tw && L.tw.ice;
    if (wet || ice) {
      const t0 = Math.floor(ox / T), t1 = Math.floor((ox + W) / T), r0 = Math.max(-(L.up | 0), Math.floor(oy / T)), r1 = Math.min(14, Math.floor((oy + H) / T));
      for (let ty = r0; ty <= r1; ty++) { let run = -1, ra = 0; for (let tx = t0; tx <= t1 + 1; tx++) { const top = tx <= t1 && solidTop(tx, ty) && G.tileAt(tx, ty) === 1, a = top ? (L.ice || L.iceCells && L.iceCells.has((ty + (L.up | 0)) * L.w + tx) || L.tw && L.tw.ice && L.tw.ice[tx] ? 0.55 : wet) : 0; if (a !== ra) { if (ra) jobs.push([Math.max(0, run * T - ox), Math.min(W, tx * T - ox), ty * T - oy, ra > 0.5 ? 16 : 11, ra, 0.5]); run = tx; ra = a; } } }
    }
    if (!jobs.length) return;
    SX.globalCompositeOperation = 'copy'; SX.drawImage(cv, 0, 0);
    c.save(); c.setTransform(1, 0, 0, 1, 0, VT);
    for (const [a, b, y, h, al, amp] of jobs) for (let q = 0; q < h; q += 2) {
      const sy = Math.round(y - 2 - q * 1.15); if (sy + VT < 0) break;
      c.globalAlpha = al * (1 - q / h * 0.8); c.drawImage(SN, a, sy + VT, b - a, 2, a + Math.sin(q / 3 + f / 11 + y) * amp * (0.4 + q / 20), y + q, b - a, 2);
    }
    for (const [a, b, y, , al, amp] of jobs) if (amp > 1 || al > 0.5) { c.globalAlpha = 0.5; c.fillStyle = '#fff'; for (let q = 0; q < (b - a) / 40; q++) { const X = a + wrap(q * 67 + ox * -1 + 9000, Math.max(1, b - a)), w = 5 + 4 * Math.sin(f / 21 + q * 2); if (w > 4) c.fillRect(Math.round(X), y + 3 + (q * 5) % 9, Math.round(w), 1); } }   /* glints */
    c.restore();
  }

  /* ---- snow on the ledges: it piles up slowly, and feet leave prints ---- */
  const piles = new Map();
  function snowLies() {
    const L = G.L, ox = G.camX, oy = Math.round(G.camY), x = O, t0 = Math.floor(ox / T) - 1, t1 = Math.ceil((ox + W) / T) + 1, r0 = Math.max(-(L.up | 0), Math.floor(oy / T)), r1 = Math.min(14, Math.floor((oy + H) / T));
    for (const e of beings()) if (e.onGround !== false) { const ty = Math.floor((e.y + (e.h || 14) + 2) / T); for (const fx of [e.x + 2, e.x + (e.w || 14) - 3]) { const tx = Math.floor(fx / T), d = piles.get(tx + ',' + ty); if (d) { const q = Math.floor((fx - tx * T) / 4); d[q] = Math.min(d[q], 0.5); } } }
    x.fillStyle = '#f6faff';
    const P2 = new Path2D();
    for (let ty = r0; ty <= r1; ty++) for (let tx = t0; tx <= t1; tx++) {
      if (!solidTop(tx, ty)) continue;
      const id = tx + ',' + ty; let d = piles.get(id); if (!d) { d = [0, 1, 2, 3].map(() => 1.6 + rnd() * 1.4); d.top = d.map(() => 2.6 + rnd() * 1.5); piles.set(id, d); }
      const X = tx * T - ox, Y = ty * T - oy, l = solidTop(tx - 1, ty), r = solidTop(tx + 1, ty), dl = l ? piles.get((tx - 1) + ',' + ty) : null, dr = r ? piles.get((tx + 1) + ',' + ty) : null;
      for (let q = 0; q < 4; q++) if (d[q] < d.top[q]) d[q] += 0.0022;
      const y0 = dl ? (dl[3] + d[0]) / 2 : 0.2, y1 = dr ? (dr[0] + d[3]) / 2 : 0.2;
      P2.moveTo(X, Y + 1.4); P2.lineTo(X, Y - y0); P2.quadraticCurveTo(X + 2, Y - d[0], X + 4, Y - (d[0] + d[1]) / 2); P2.quadraticCurveTo(X + 6, Y - d[1], X + 8, Y - (d[1] + d[2]) / 2); P2.quadraticCurveTo(X + 10, Y - d[2], X + 12, Y - (d[2] + d[3]) / 2); P2.quadraticCurveTo(X + 14, Y - d[3], X + 16, Y - y1); P2.lineTo(X + 16, Y + 1.4);
    }
    if (piles.size > 2600) piles.clear();
    x.globalAlpha = 0.96; x.fill(P2);
  }

  /* ---- OVER: snow, rain, petals, dust in the light, sparks, smoke ---- */
  let vx = 0, lastCam = 0;
  function weather(k) {
    const x = O, f = G.frame, cam = G.camX, dc = cam - lastCam, wind = Math.sin(f / 210) * 0.5 + 0.35; lastCam = cam; vx = Math.abs(dc) > 60 ? 0 : dc;
    if (k.snow) {
      for (let i = 0; i < FLAKES.length; i++) {
        const q = FLAKES[i]; q.y += 0.35 + q.z * 0.75; q.x += Math.sin(f / 50 + q.p) * 0.25 * q.z - wind * q.z * 0.5 - vx * q.z * 0.8;
        if (q.y > H + 8) { q.y = -8 - VT; q.x = rnd() * W; } q.x = wrap(q.x + 10, W + 20) - 10;
        if (q.z > 1.4) { x.globalAlpha = 0.42; const r = q.z * 3.4; x.drawImage(glow('255,255,255'), q.x - r, q.y - r, 2 * r, 2 * r); }   /* near: big and out of focus */
        else { x.globalAlpha = 0.45 + q.z * 0.5; x.fillStyle = '#fff'; x.beginPath(); x.arc(q.x, q.y, q.z * 1.25, 0, TAU); x.fill(); }
      }
    } else if (k.rain) {
      x.strokeStyle = 'rgba(205,228,255,.5)'; x.lineWidth = 0.45; x.globalAlpha = 1; x.beginPath();
      for (let i = 0; i < 110; i++) { const q = FLAKES[i]; q.y += 6 + q.z * 4; q.x -= 1.6 + vx * 0.7; if (q.y > H) { q.y = -12 - VT; q.x = rnd() * W * 1.2; } q.x = wrap(q.x, W); x.moveTo(q.x, q.y); x.lineTo(q.x - 1.8, q.y + 6 + q.z * 5); }
      x.stroke();
      x.strokeStyle = 'rgba(220,238,255,.6)'; x.lineWidth = 0.4; const ox = cam, oy = Math.round(G.camY);
      for (let i = 0; i < 22; i++) { const age = (f + i * 7) % 18, wx = Math.floor((f + i * 7) / 18) * 97 + i * 53, tx = Math.floor((ox + (wx % W)) / T); for (let ty = Math.max(0, Math.floor(oy / T)); ty < 15; ty++) if (solidTop(tx, ty)) { x.globalAlpha = 1 - age / 18; x.beginPath(); x.ellipse(tx * T - ox + (wx % 13), ty * T - oy, 0.6 + age * 0.3, 0.3 + age * 0.09, 0, Math.PI, TAU); x.stroke(); break; } }
    } else if (k.petals) {
      for (let i = 0; i < 34; i++) { const q = FLAKES[i + 12]; q.y += 0.35 + q.z * 0.3; q.x -= 0.4 + Math.sin(f / 40 + q.p) * 0.6 + vx * q.z; if (q.y > H) { q.y = -6 - VT; q.x = rnd() * W; } q.x = wrap(q.x, W); x.save(); x.translate(q.x, q.y); x.rotate(f / 30 + q.p); x.globalAlpha = 0.85; x.fillStyle = i % 3 ? '#ffc4dc' : '#ffe6f0'; x.beginPath(); x.ellipse(0, 0, 2.4 * q.z + 0.6, 1.1, 0, 0, TAU); x.fill(); x.restore(); }
    } else {   /* dust in the light by day and in rooms, fireflies outdoors at night */
      const fly = k.open && k.dark, n = fly ? 14 : 26; x.globalCompositeOperation = 'lighter';
      for (let i = 0; i < n; i++) { const q = FLAKES[i + 12], X = wrap(q.x + Math.sin(f / 90 + q.p) * 26 + f * 0.05 - cam * q.z * 0.5, W), Y = wrap(q.y + Math.cos(f / 110 + q.p * 2) * 18, 190), a = 0.5 + 0.5 * Math.sin(f / (fly ? 22 : 70) + q.p); x.globalAlpha = a * (fly ? 0.9 : 0.34); const r = fly ? 3.2 : 1 + q.z * 1.6; x.drawImage(glow(fly ? '210,255,120' : '255,240,205'), X - r, Y - r, 2 * r, 2 * r); }
      x.globalCompositeOperation = 'source-over';
    }
  }
  function after() {
    const x = O, k = scene, L = G.L; if (!k) return;
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, over.width, over.height); x.setTransform(S, 0, 0, S, 0, VT * S);
    const ox = Math.round(G.camX), oy = Math.round(G.camY), f = G.frame;
    /* bloom: whatever is bright on the game's picture (windows, lamps, the moon, lava) shines past its edge */
    X1.globalCompositeOperation = 'copy'; X1.drawImage(cv, 0, 0, BW, BH); X1.globalCompositeOperation = 'destination-over'; X1.fillStyle = '#000'; X1.fillRect(0, 0, BW, BH);
    if (k.eye == null) { look8(); eye = eyeTo; k.eye = 1; } else if (f % 45 === 0) look8();
    X1.globalCompositeOperation = 'multiply'; X1.drawImage(B1, 0, 0); X1.drawImage(B1, 0, 0);
    X2.globalCompositeOperation = 'copy'; X2.drawImage(B1, 0, 0, B2.width, B2.height);
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.globalCompositeOperation = 'lighter'; const soft = k.paint ? 0.34 : 1; x.globalAlpha = (k.snow ? 0.3 : 0.6) * eye * soft; x.drawImage(B1, 0, -VT, W, H + VT); x.globalAlpha = (k.snow ? 0.5 : 0.9) * eye * soft; x.drawImage(B2, 0, -VT, W, H + VT); if (!k.open && !k.paint) { x.globalAlpha = eye; x.drawImage(B2, -W * 0.04, -VT - H * 0.04, W * 1.08, (H + VT) * 1.08); x.drawImage(B1, 0, -VT, W, H + VT); } x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    if (k.snow && !k.paint) snowLies();
    if (!k.paint && (!k.open || !k.dark && !k.rain && !k.snow)) {
      const tint = !k.open && k.dark ? '176,190,255' : '255,236,180';   /* the sun's shafts */
      x.globalCompositeOperation = 'lighter';
      for (let q = 0; q < W / 145; q++) { const X = 60 + q * 150 + Math.sin(f / 240 + q) * 18 - wrap(ox * 0.1, 40), a = (k.open ? 0.11 : k.dark ? 0.03 : 0.07) + (k.dark ? 0.015 : 0.05) * Math.sin(f / 130 + q * 2), g = x.createLinearGradient(0, -VT, 0, 190); g.addColorStop(0, 'rgba(' + tint + ',' + (a * 2).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + tint + ',0)'); x.fillStyle = g; x.globalAlpha = 1; x.beginPath(); x.moveTo(X + VT * 0.42, -4 - VT); x.lineTo(X + 46 + VT * 0.42, -4 - VT); x.lineTo(X - 34, 190); x.lineTo(X - 118, 190); x.fill(); }
    }
    x.globalCompositeOperation = 'lighter';
    for (const l of lights) { if (l[2] < 5) continue; const R = Math.min(46, l[2] * 1.15), a = l[4] * (k.dark ? 0.6 : 0.3) * (0.9 + 0.1 * Math.sin(f / 5 + l[0])); x.globalAlpha = Math.min(0.8, a) * (0.3 + 0.7 * eye) * (k.paint ? 0.45 : 1); x.drawImage(glow(l[3]), l[0] - R, l[1] - R, 2 * R, 2 * R); }
    for (const p of G.parts) {
      const a = p.life / p.max, X = p.x - ox, Y = p.y - oy; if (X < -20 || X > W + 20) continue;
      if (p.glow) {
        const c = rgbOf(p.color)[0], r = 2.6 + p.size * 1.9; x.globalAlpha = Math.min(1, a * 1.1); x.drawImage(glow(c), X - r + p.size / 2, Y - r + p.size / 2, 2 * r, 2 * r);
        x.globalAlpha = a * 0.7; x.strokeStyle = 'rgb(' + c + ')'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(X + 1, Y + 1); x.lineTo(X + 1 - p.vx * 3.6, Y + 1 - p.vy * 3.6); x.stroke();
      }
    }
    x.globalCompositeOperation = 'source-over';
    for (const p of G.parts) if (!p.glow && p.type === 'dust' && p.size > 1) { const a = p.life / p.max, r = 3 + (1 - a) * 10; x.globalAlpha = a * 0.3; x.drawImage(glow(rgbOf(p.color)[0]), p.x - ox - r, p.y - oy - r - (1 - a) * 5, 2 * r, 2 * r * 0.8); }   /* smoke that drifts and spreads */
    if (!k.paint) weather(k); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    camera(L);
  }
  /* a short, soft push in on the big moments (a level or a boss beaten); never with "less movement" on */
  function camera(L) {
    if (G.reduced) return;
    const done = !!L.cleared || G.boss === 'done' || !!(L.arena && L.arena.state === 'open');
    if (done && was.done === false) { const P = G.P; push = { t: 0, x: P ? (P.x - G.camX) / W * 100 : 50, y: P ? (P.y - G.camY + VT) / (H + VT) * 100 : 60 }; }
    was.done = done;
    if (!push) return;
    stage.style.overflow = 'hidden'; push.t++; const q = push.t / 54, z = q >= 1 ? 1 : 1 + 0.07 * Math.sin(Math.min(1, q * 1.15) * Math.PI) * (1 - q * 0.3);
    for (const c of [cv, under, over]) { c.style.transformOrigin = push.x + '% ' + push.y + '%'; c.style.transform = z === 1 ? '' : 'scale(' + z.toFixed(4) + ')'; }
    if (q >= 1) { push = null; stage.style.overflow = ''; }
  }
  function show(v) {
    if (on === v) return; on = v; under.hidden = over.hidden = !v; stage.classList.toggle('fxhigh', v);
    if (v) { sized = 0; place(); scene = null; } else { for (const c of [cv, under, over]) c.style.transform = ''; push = null; stage.style.overflow = ''; O.setTransform(1, 0, 0, 1, 0, 0); O.clearRect(0, 0, over.width, over.height); }
  }
  under.hidden = over.hidden = true;
  window.addEventListener('resize', () => { sized = 0; if (scene) scene.drawn = 0; });
  const css = document.createElement('style'); css.textContent = '.stage.fxhigh{isolation:isolate}.stage.fxhigh .fxcv[hidden]{display:none}'; document.head.appendChild(css);
  return { sky: sky, sway: sway, rec: rec, ground: ground, mirror: mirror, light: light, after: after, show: show, openSky: () => !!(scene && scene.open), info: () => ({ on: on, w: over.width, lights: lights.length, scene: scene && { open: scene.open, dark: scene.dark, snow: scene.snow, rain: scene.rain }, piles: piles.size }) };
};
