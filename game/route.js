// 每个图案登记中心和覆盖半径。第一次旅行按原顺序出题，再玩时替换部分细节。
const route = [
  {
    name: 'Sunbell Bay', difficulty: 'Easy', seconds: 120, count: 6, draw: drawHarbor,
    details: {
      window: [116, 206, 19],
      lemon: [503, 78, 32],
      sail: [158, 327, 28],
      hub: [259, 493, 24],
      gull: [334, 81, 26],
      ribbon: [549, 366, 44],
      flag: [133, 64, 21],
      mirror: [260, 291, 20],
      badge: [381, 175, 15],
    },
  },
  {
    name: 'Glasshouse Post', difficulty: 'Medium', seconds: 115, count: 7, draw: drawGlasshouse,
    details: {
      hour: [285, 96, 17],
      wing: [546, 264, 35],
      butterfly: [369, 209, 35],
      bloom: [84, 105, 23],
      wax: [215, 402, 16],
      mug: [81, 510, 22],
      scale: [481, 452, 22],
      badge: [195, 186, 16],
      crest: [519, 88, 46],
      nib: [225, 562, 15],
    },
  },
  {
    name: 'Maple Express', difficulty: 'Hard', seconds: 110, count: 8, draw: drawExpress,
    details: {
      bird: [182, 91, 20],
      bell: [394, 236, 15],
      bolt: [347, 497, 17],
      maple: [103, 284, 23],
      crest: [244, 356, 36],
      peak: [118, 205, 38],
      ticket: [515, 362, 14],
      badge: [496, 195, 14],
      chimney: [242, 223, 29],
      light: [153, 401, 16],
      seal: [211, 467, 14],
    },
  },
  {
    name: 'Midnight Air', difficulty: 'Expert', seconds: 105, count: 9, draw: drawRooftops,
    details: {
      moon: [146, 81, 18],
      crossbar: [483, 419, 15],
      plane: [340, 343, 13],
      lamp: [80, 492, 21],
      seal: [320, 550, 13],
      firefly: [552, 449, 17],
      scope: [564, 219, 23],
      violet: [566, 531, 22],
      airmail: [446, 94, 14],
      badge: [181, 228, 15],
      comet: [230, 125, 17],
      port: [452, 159, 13],
    },
  },
];

function selectChanges(scene, trip) {
  const all = Object.entries(scene.details);
  const start = (trip * (all.length - scene.count)) % all.length;
  return all.slice(start).concat(all.slice(0, start)).slice(0, scene.count)
    .map(([id, [x, y, radius]]) => ({ id, x, y, radius }));
}
