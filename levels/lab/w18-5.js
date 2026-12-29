/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 5: THE WHALE BUS (a test level, never on the map: ?lab=w18-5)
   The whales go along the grooves like buses, and this one has no idea where it's going (space/moon.js, THE WHALE BUS).
     1  closed grooves: a slam on its head and it dives, a slam on its tail and its nose comes up
     -  stop one. It isn't here
     2  the whale wash: brushes that he has to jump, while he's steering
     3  buses the other way, and then everything's closed: from the top groove it can jump
     -  stop two. It isn't here either
     4  change here: a night bus that's half asleep, and a very small one that does everything twice
     5  a traffic jam, and he goes over the top of it to his own bus
     6  rush hour, and the end of the road
   ============================================================================ */
(function () {
  var W = 1110, h = [], c, ev = [], can = [], x, i;
  for (c = 0; c < W; c++) h.push(null);
  function w(x, l) { ev.push([x, 'w', l]); }
  function arc(x, l, n, up) { for (var k = 0; k < n; k++) can.push([x + k * 22, l, up ? 14 + Math.sin(k / (n - 1) * 3.14) * up : 12]); }
  function all(x) { w(x, [0, 1, 2]); }
  function leap(x, l) { ev.push([x, 'w', l, 'leap']); }
  /* 1: one is closed, then two, then the other two */
  w(1080, [1]); arc(1040, 0, 5); arc(1040, 2, 5);
  w(1420, [0, 1]); arc(1230, 0, 4); arc(1380, 2, 5);
  /* two are open: an empty one, and one with candles and a bus in it */
  w(1800, [1]); arc(1590, 2, 4); arc(1680, 0, 7); can.push([1846, 0, 12, 1]); ev.push([1380, 't', [0], -1]);
  arc(2070, 1, 5);   /* (nothing closed here: three in a row is enough) */
  ev.push([2360, 's', 1]); ev.push([2370, 'f']);
  /* 2: the wash */
  ev.push([2660, 'c', 8]);
  [2760, 2900, 3150, 3184, 3640, 3760].forEach(function (b) { ev.push([b, 'b', b === 3640 ? 1 : 0]); });
  w(3040, [1]); w(3500, [0, 2]); w(4110, [0, 1]); arc(2742, 1, 3, 40); arc(3460, 1, 5); arc(4080, 2, 5);
  ev.push([4180, 'f']);
  /* 3: the other way */
  ev.push([4220, 't', 'me']); ev.push([4410, 't', 'me']); ev.push([4690, 't', 'two', 2]);
  arc(5322, 0, 5); ev.push([5122, 'c', 9]);
  all(5562); arc(5422, 0, 11, 96); can.push([5532, 0, 150, 1]);
  ev.push([5902, 's', 2]); ev.push([5912, 'f']);
  /* the song goes by */
  arc(6237, 0, 2, 78); arc(6303, 0, 2, 78); can.push([5982, 0, 62, 1]);   /* nobody says so, but it can leap here, too */
 
  arc(6182, 1, 7, 34); ev.push([6122, 'c', 11]); ev.push([6142, 'c', 12]); w(6482, [1]); arc(6442, 0, 5); arc(6442, 2, 5);
  /* 4: change here */
  ev.push([6682, 'c', 13]); ev.push([6692, 'c', 14]); ev.push([6722, 'n', 1]);
  /* it reacts late, a whole second: stomp for the next one while this one's still going by */
  w(7300, [0, 2]); arc(7260, 1, 5); w(7640, [1, 2]); arc(7600, 0, 5); w(7920, [0, 2]); arc(7890, 1, 4);
  ev.push([8360, 'n', 2]);
  var Q = 8970;
  w(Q, [1, 2]); arc(Q - 20, 0, 4); w(Q + 260, [0, 1]); arc(Q + 240, 2, 4);
  /* only the middle's open, and the small one can't do the middle: it jumps, twice */
  leap(Q + 700, [0, 2]); leap(Q + 925, [0, 2]); arc(Q + 560, 0, 9, 84); arc(Q + 800, 0, 9, 84); can.push([Q + 712, 0, 142, 1]);
  ev.push([Q + 1002, 'f']); ev.push([Q + 1010, 'j', 1050]);
  /* the jam: over their backs, and the one with his mother on it is right at the front */
  var J = Q + 1160;
  [[62, 6], [186, 6], [334, 18], [490, 26], [640, 52], [798, 48], [946, 46]].forEach(function (q) { can.push([J + q[0] - 16, 0, q[1] - 6], [J + q[0] + 4, 0, q[1]], [J + q[0] + 24, 0, q[1] - 6]); });
  can.push([J + 410, 0, 112, 1]);   /* a big one, and only a blowhole gets him up there */
  /* 5: rush hour, and everything at once: closed, a brush that got loose, the other buses in the groove he wants, and then there's no road */
  var R = Q + 1880;

  w(R + 600, [1]); arc(R + 560, 2, 5); can.push([R + 690, 2, 12, 1]); ev.push([R + 330, 't', [2], -1]);
  all(R + 990); arc(R + 850, 0, 11, 96); can.push([R + 960, 0, 150, 1]);
  ev.push([R + 1050, 'c', 21]); ev.push([R + 1000, 't', [2], -1]); w(R + 1600, [0, 1]); arc(R + 1580, 2, 4); ev.push([R + 1700, 'b']);
  w(R + 2110, [1, 2]); arc(R + 2090, 0, 5);
  var E = R + 2470; ev.push([E, 'e']);
  /* the road's shorter where nothing happened */
  function sh(x) { return x - (x > 4960 ? 260 : 0) - (x > 8000 ? 330 : 0); }
  ev.forEach(function (e) { e[0] = sh(e[0]); }); can.forEach(function (k) { k[0] = sh(k[0]); });
  KinanLevels.register({
    id: 'lab-w18-5', world: 0, name: 'THE WHALE BUS', theme: 500, up: 20, song: 'space',
    spawn: { col: 7, row: 7 },
    areas: [{
      id: 'moon', name: 'THE WHALE BUS', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, goldenCandle: { col: 372, row: 1 },
      moon: {
        party: true, ring: false, same: { cues: 1010, at: [-30, 7], len: 60 },
        bus: { start: [120, 138], lanes: [92, 138, 184], arrive: [420], gold: [sh(6281), -16], wash: [2700, 3860], tun: [[sh(8790), sh(9960)]],
          jam: { x: sh(J), w: [[118, 138, 'ok', 'HOME', 'HELLO!'], [254, 138, 'dn', 'MORE CAKE', 'I GO UNDER! SORRY!'], [410, 124, 'z', 'NIGHT BUS', 'zz... hm?'], [570, 128, 'up', 'KITCHEN', 'GOING UP!'], [722, 98, 'dn', 'HOME', 'GLUB! HELLO!'], [872, 104, 'dn', 'MORE CAKE', 'NICE SHOES!']] },
          decks: [[-20, 420, 138], [2392, 2550, 96, 's1'], [sh(5930), sh(6090), 96, 's2'], [sh(5944), sh(6020), 46, 'hi'], [sh(E) + 290, sh(E) + 940, 138]], ev: ev.sort(function (a, b) { return a[0] - b[0]; }), can: can },
        props: []
      },
      talk: [
        [1010, 'WHALE', 'WELCOME ABOARD! NEXT STOP: NO IDEA!', 2, 'now'],
        [1014, 'MOM', 'Is there a seat?', 1.2, 'now'],
        [1018, 'WHALE', 'THERE\'S A WHALE!', 1.3, 'now'],
        [1022, 'DAD', 'Stomp the end you want to go DOWN! Just like loading a trailer!', 2.4, 'now'],
        [1026, 'WHALE', 'THIS ISN\'T IT! ISN\'T IT LOVELY, THOUGH?', 2.2, 'now'],
        [1030, 'KINAN', 'Where are you GOING?', 1.4, 'now'],
        [1034, 'WHALE', 'WHEREVER YOU STOMP ME! I THOUGHT YOU KNEW!', 2.4, 'now'],
        [1038, 'DAD', 'That\'s what I tell everybody about the truck.', 2, 'now'],
        [1042, 'MOM', 'Behind the EARS, too!', 1.6, 'now'],
        [1046, 'WHALE', 'ALL CLOSED! UNLESS YOU STOMP MY TAIL AT THE TOP!', 2.4, 'now'],
        [1050, 'WHALE', 'THIS ISN\'T IT EITHER! WE\'RE DOING SO WELL!', 2.2, 'now'],
        [1054, 'KINAN', 'Doesn\'t anybody get TIRED of that song?', 1.9, 'now'],
        [1058, 'SMALL RINGER', 'Who\'s he singing it TO?', 2.4, 'now'],
        [1062, 'WHALE', 'MY BREAK! CHANGE HERE, PLEASE!', 1.6, 'now'],
        [1066, 'MOM', 'We\'ll keep your seat, sweetheart!', 1.8, 'now'],
        [1070, 'NIGHT BUS', '...mm. Where to. ...zzz.', 1.6, 'now'],
        [1074, 'SMALL BUS', 'I DO EVERYTHING TWICE! TWICE!', 1.6, 'now'],
        [1078, 'WHALE', 'THAT WAS A GOOD BREAK! HOP ON!', 1.5, 'now'],
        [1082, 'WHALE', 'NO ROAD! NO PROBLEM! BACKING UP!', 1.8, 'now'],
        [1086, 'WHALE', 'BEST DAY I EVER HAD!', 1.6, 'now'],
        [1090, 'DAD', 'I bet it says that every time.', 1.8, 'now'],
        [1094, 'KINAN', 'There\'s the tower! Hang ON, everybody! I\'m DRIVING!', 2.2, 'now']
      ],
      goal: { col: Math.round((sh(E) + 584) / 16), row: 8 }
    }]
  });
})();
