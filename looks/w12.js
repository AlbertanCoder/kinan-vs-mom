/* THE NEW LOOK OF WORLD 12, THE BAHAMAS. One painting a file: looks/w12/1.js ... 8.js, fort.js, secret.js, castle.js. This file only joins them, and gives every
   level that has no painting yet a plain good one, made from its scene (KV_SEA.scene): the same places, with the light of the new look. */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOKS.w12 = function (K) {
  const SEA = window.KV_SEA, own = window.KV_LOOK12 || {}, out = {}, N = { 1: 300, 2: 301, 3: 302, 4: 303, fort: 304, 5: 305, 6: 306, 7: 307, 8: 308, castle: 309, secret: 310 };
  const SKY = {
    300: ['#2f9fe6', '#7fd2f6', '#ffe9c4'], 301: ['#2a98e4', '#86dcf8', '#e8fff8'], 302: ['#2592e8', '#7ad2fa', '#f0ffff'], 303: ['#e8788f', '#ffb8b0', '#fff0cf'], 304: ['#1f1d5c', '#8a4a8a', '#ffae72'], 305: ['#2a86dc', '#84c8f4', '#eefaff'],
    306: ['#3a86b4', '#8fc8dc', '#e4f6f0'], 307: ['#3a86c4', '#94c8e4', '#f6f8e6'], 308: ['#2f94e0', '#8cd0f2', '#ffe6b2'], 309: ['#2a8ee0', '#84ccf4', '#f8ffff'], 310: ['#070d30', '#1c2a6a', '#4a5aa8']
  };
  function base(n) {
    const sc = SEA.scenes[n], q = SKY[n], g = window.KV_SEA.ground || {}; void g;
    return {
      ground: '#dcb67c', top: '#fff0c8', brick: '#d9c29a', sky: [[0, q[0]], [0.62, q[0]], [0.82, q[1]], [0.93, q[2]], [1, q[2]]], layers: sc.layers, sea: sc.sea, foot: (sc.sea && sc.sea.pal || ['#1f95c2'])[2], air: n === 310 ? 'fly' : null,
      tile(P, t, tx, ty, i) { i.wet = SEA.wetTile(tx, ty); i.damp = SEA.damp(tx, ty); if (ty >= 14) i.d = false; return sc.tile ? sc.tile(P, t, tx, ty, i) : false; },
      caps(tx, ty) { return SEA.wetTile(tx, ty) ? ['#fffbe6', '#ffffff', '#cdbb94', 4] : ['#fff0c8', '#ffffff', '#dcb67c', 5]; },
      under: { w: 256, paint(P, w, h) { P.fadeV(0, 0, w, h, ['#e4d4aa', '#a8b8a8', '#3f7a90']); const r = P.rnd(31); for (let i = 0; i < 70; i++) { const y = r(h); P.R(P.fade(r() < 0.5 ? '#ffffff' : '#2a3a4a', 0.12), r(w), y, 6 + r(26), 2); } } }
    };
  }
  for (const k in N) {
    const id = '12-' + k, b = base(N[k]); let q = own[id];
    try { if (typeof q === 'function') q = q(K, SEA.art, b); } catch (e) { console.warn('look', id, e); q = null; }
    q = q || b; const paint = q.tile; q.tile = (P, t, tx, ty, i) => (SEA.hidden(tx, ty) ? true : paint ? paint(P, t, tx, ty, i) : false);   /* (`hide` in the level: what a thing or a toy paints itself) */
    out[id] = q;
  }
  return out;
};
