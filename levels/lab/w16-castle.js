/* ============================================================================
   WORLD 16, THE MOON, THE CASTLE: THE BIG CHEESE (a test level, never on the map: ?lab=w16-castle)
   The front desk. He says no, and he has a trapdoor. Under it lies the archive, and it is DEEP: a slam down there is answered after twelve beats (space/moon.js, THE BIG CHEESE).
    1  Form 12        nothing down there can be jumped onto. A slam, twelve beats, and it throws him up, and then it's piles of paper on open drawers
     2  out of date    the stacks sink under him, and one gap is too high: slam, dodge the stamps, wait for it. The gold hangs off to the left: get it and come back down for a second answer
     3  the pink one   four stacks, a slam on each, before the first one answers. They throw him up to four more, and those slide, and a stamp puts a light out
     A stamp that has come down is a step. The last stamp of all is Kinan's own.
   Nobody gets beaten here. He just runs out of noes.
   The office is row -28, the bottom of the archive row 12.
   ============================================================================ */
(function () {
  var W = 252, h = [], c; for (c = 0; c < W; c++) h.push(null);
  var C = [], row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); }, up = function (c, r0, n, s) { for (var k = 0; k < n; k++) C.push([c, r0 - k * (s || 2)]); };
  row(12, -30, 4, 2); row(46, 11, 4, 3); row(54, 8, 3, 3); row(62, 6, 4, 2); row(66, -4, 2); row(60, -9, 2); row(60, -19, 2); up(76, -1, 5); row(95, -30, 5, 2);
  KinanLevels.register({
    id: 'lab-w16-castle', world: 0, name: 'THE BIG CHEESE', theme: 500, up: 48, floaty: true, song: 'space',
    spawn: { col: 4, row: -29 },
    areas: [{
      id: 'moon', name: 'THE BIG CHEESE', cols: W, heights: h,
      solid: [[0, -28, 35, 14], [36, 12, 78, 14], [79, -28, W - 1, 14]], s2checkpoints: [[33, -28]],
      candles: C, tiles: { gift: [[58, -21, 'gold']] }, goldenCandle: { col: 58, row: -21 }, secrets: [{ col: 77, row: -9, kind: 'skill', prize: 'heart' }],
      moon: {
        scene: [['town', 6], ['scope', 100], ['town', 112]],
        desk: { cues: 126, top: -28, floor: 12, a: 36, b: 78, desk: 49, trap: [39, 44], bar: 84, form: [54.6, -14], form2: [70.6, -25], spot: 57,
side: [76, 3, -8],
           stacks: [
             [[70, 8, 3], [65, 4, -2, 'pile'], [59, 4, -7, 'pile'], [53, 4, -12, 'pile'], [59, 4, -17, 'pile'], [52, 5, -22, 'pile']],
            [[48, 5, 6, 'sink'], [55, 5, 0, 'sink'], [62, 5, -5, 'sink'], [66, 5, -12, 'slide'], [74, 5, -13, 'slide'], [69, 5, -23, 'pile']],
            [[44, 5, 9, 'stamp'], [51, 5, 5, 'stamp'], [58, 5, 8, 'stamp'], [65, 5, 4, 'stamp'], [44, 5, -9, 'stamp2'], [51, 5, -6, 'stamp2'], [58, 5, -9, 'stamp2'], [65, 5, -6, 'stamp2']]] },
        squeaks: [[14, -29, 'stand'], [66, 11, 'peek'], [18, -29, 'photo'], [22, -29, 'hat'], [30, -29, 'stand'], [88, -29, 'stand'], [96, -29, 'hat']],
        props: [['truck', -1, -29], ['lamp', 11, -29], ['dad', 26, -29], ['lamp', 92, -29]]
      },
      talk: [
        [10, 'SQUEAK', 'We\'ve been in line since TUESDAY. Squeak.', 1.8],
        [20, 'MOM', 'Somebody\'s got to know who\'s up there. I\'ll do the talking.', 2.2],
        [126, 'BIG CHEESE', 'Next. Reason for visit?', 1.4, 'now'],
        [130, 'MOM', 'We\'re looking for one of ours.', 1.4, 'now'],
        [134, 'BIG CHEESE', 'You\'ll need Form 12. ...That\'s a Form 11.', 2, 'now'],
        [138, 'KINAN', 'What\'s the difference?', 1.3, 'now'],
        [142, 'BIG CHEESE', 'One.', 1.2, 'now'],
        [150, 'BIG CHEESE', 'This one\'s out of date.', 1.5, 'now'],
        [154, 'KINAN', 'It was fine when I came IN!', 1.4, 'now'],
        [158, 'BIG CHEESE', 'That\'s how it goes.', 1.2, 'now'],
        [162, 'MOM', 'Do you have a MANAGER?', 1.6, 'now'],
        [166, 'BIG CHEESE', 'Madam, I AM the big cheese.', 1.6, 'now'],
        [170, 'BIG CHEESE', 'And of course you\'ll need the PINK one.', 1.8, 'now'],
        [174, 'KINAN', 'What pink one?', 1.1, 'now'],
        [178, 'BIG CHEESE', 'I\'ve only just thought of it.', 1.5, 'now'],
        [182, 'SQUEAK', 'SLAM on all FOUR, before the first one answers! Squeak!', 2.6, 'now'],
        [186, 'SQUEAK', 'It\'s DEEP, this one! Give it time! Squeak!', 2.2, 'now'],
        [190, 'BIG CHEESE', 'That\'s STILL a Form 11.', 1.4, 'now'],
        [194, 'SQUEAK', 'Form 12? Up the stacks! Squeak!', 1.8, 'now'],
        [198, 'SQUEAK', 'Nothing? Wait... it\'s a LONG way down! Squeak!', 2.2, 'now'],
        [202, 'SQUEAK', 'All FOUR, before it answers! Squeak!', 2, 'now'],
        [206, 'BIG CHEESE', 'No... no... that one\'s in order... so\'s that...', 2.6, 'now'],
        [210, 'BIG CHEESE', 'Oh, for goodness\' sake.', 1.6, 'now'],
        [214, 'BIG CHEESE', 'There\'s one line left. You\'ll have to do that yourself.', 2.4, 'now'],
        [218, 'BIG CHEESE', 'I only do the no.', 1.6, 'now'],
         [222, 'SQUEAK', 'SLAM, and then WAIT for it! Squeak!', 2, 'now'],
         [230, 'MOM', 'See? You only have to ask nicely.', 2, 'now'],
        [234, 'SQUEAK', 'Four more! Up HERE! Squeak!', 1.6, 'now'],
        [238, 'BIG CHEESE', '...That felt NICE.', 1.8, 'now'],
        [242, 'BIG CHEESE', 'Whoever\'s up there never filled in a FORM. Tell them!', 2.4, 'now'],
        [246, 'SQUEAK', 'The new Form 12 is at the very TOP! Squeak!', 2, 'now'],
        [250, 'SQUEAK', 'Faster! He stamps them OUT! Squeak!', 1.8, 'now']
      ],
      goal: { col: 106, row: -29 }
    }]
  });
})();
