// Sprite orisinal gaya JRPG 16-bit. Satu huruf = satu piksel, '.' = transparan.
// Tiap bahan punya ramp gelap -> terang; huruf pertama jadi garis tepinya. Cahaya dari kiri atas.
const PAL = {
  s: '#5c2830', t: '#b4664e', u: '#e6a078', v: '#fcd4a8', // kulit
  a: '#4c2414', b: '#94561e', c: '#d09430', d: '#f4cc58', e: '#fff4b4', // emas
  f: '#463e66', g: '#8880b0', h: '#bcb8d8', i: '#e4e2f0', j: '#ffffff', // kain putih
  k: '#1c1c34', l: '#424c70', m: '#7884a4', n: '#b4c0d0', o: '#f0f8ff', // baja
  p: '#22121a', q: '#3c2020', r: '#563026', w: '#744430', z: '#a87048', // jubah cokelat usang
  A: '#380c20', B: '#741830', C: '#b02c38', D: '#e25840', E: '#fc9c68', // merah
  F: '#26141e', G: '#50302c', H: '#865640', I: '#c08c5c', // kulit samak dan rambut cokelat
  J: '#14143c', K: '#28347c', L: '#4460bc', M: '#80a8ec', // biru raja
  N: '#1c1226', O: '#3a2a4c', P: '#5e4a74', Q: '#9080a4', // zirah gelap
  R: '#1a1a28', S: '#34364a', T: '#53576c', U: '#82889e', V: '#d0d8e6', // baja kusam ksatria
  W: '#3c141c', X: '#7c2820', Y: '#ac442a', Z: '#d47c48', // jambul merah karat
  0: '#140c1c',
};

// Dibungkus fungsi supaya nama bantu tidak bentrok dengan file script lain.
const SPRITES = (() => {
  const SKIN = 'stuv', GOLD = 'abcde', WHITE = 'fghij', STEEL = 'klmno', CLOAK = 'pqrwz';
  const RED = 'ABCDE', HIDE = 'FGHI', BLUE = 'JKLM', DARK = 'NOPQ', IRON = 'RSTUV';

  function paint(w, h, draw) {
    const g = Array.from({ length: h }, () => Array(w).fill('.'));
    const put = (x, y, c) => { if (g[y] && x >= 0 && x < w && c !== '.') g[y][x] = c; };
    draw({
      // Poligon bervolume: tepi gelap, sisi kiri terang, sisi kanan teduh.
      fill(ramp, pts, lit = 0.45, shade = 0.75) {
        const inside = (x, y) => pts.reduce((hit, [x1, y1], i) => {
          const [x2, y2] = pts[(i + 1) % pts.length];
          return (y1 > y) !== (y2 > y) && x < (x2 - x1) * (y - y1) / (y2 - y1) + x1 ? !hit : hit;
        }, false);
        for (let y = 0; y < h; y++) {
          const xs = [...Array(w).keys()].filter((x) => inside(x + 0.5, y + 0.5));
          for (const x of xs) {
            const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => !inside(x + i + 0.5, y + j + 0.5));
            const u = (x - xs[0]) / xs.length;
            put(x, y, ramp[edge ? 0 : u < lit ? 3 : u < shade ? 2 : 1]);
          }
        }
      },
      line(c, ...pts) {
        pts.slice(1).forEach(([x2, y2], i) => {
          const [x1, y1] = pts[i];
          const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
          for (let k = 0; k <= n; k++) put(Math.round(x1 + (x2 - x1) * k / n), Math.round(y1 + (y2 - y1) * k / n), c);
        });
      },
      stamp(x, y, rows) { rows.forEach((r, j) => [...r].forEach((c, i) => put(x + i, y + j, c))); },
    });
    return g.map((r) => r.join(''));
  }

  const HEADS = {
    tarnished: [
      '.....WWWWW',
      '...WWYZZYYWRRRRRR',
      '..WYZYYXXXRVUUTTTRR',
      '.WYZYXXWWRUVUUTTTTSRR',
      '.WYYXWW.RUVUUTTTTTTSR',
      'WYYXW..RUVUUTTTTTSTTSR',
      'WYXW...RUVUUTTTTTTTTSR',
      'WXW...aeeddddddddccbaa',
      '.W....baaaaaaaaaaaaaab',
      '......RVUTFGHHHHGHHHGF',
      '......RVUTGHIIHGHIIHGF',
      '......RVUTGHHGvGHHGvGs',
      '......RVUTGGvGGvvGGvus',
      '......RVUTGvvv0vvv0vus',
      '......RVUTuvvvLvvvLvus',
      '......RVUTuvvvvvvvvvus',
      '......RSUTuvvvvvvvvs',
      '.......RSTsuvvvttvs',
      '........RR..ssuuuss',
    ],
    queen: [
      '......aaaaaaa',
      '....aaddddccaaa',
      '...addeeddddccba',
      '..addeeddddddccba',
      '..adeedddMMdddccba',
      '.adondddnMLnddcnlba',
      '.adnoonnoLKonnnmlba',
      '.addcnnddnnddnmccba',
      '.adcddcvvvddcvuccba',
      '.adcvaaavvvaaatcbba',
      '.adcvjK0vvvjK0tcbba',
      '.adcvjLKvvvjLKtcbba',
      '.adcvvvvvuvvvvtcbba',
      '.adccuvvvvvvvutcbba',
      '.addccvvvCCvutccbba',
      '.adddccuvvuutbcccba',
      '.addddcbssssbbcccba',
    ],
    lord: [
      '....a....a....a',
      '...ada..ada..aba',
      '...adaaaddcaaaca',
      '...addcddMcccbca',
      '...aeddcdLKcbcba',
      '...aeddddccccbba',
      '...aaaaaaaaaaaaa',
      '..FHIHHHHHHHHHGGF',
      '..FHHvvvvvvvuuGGF',
      '..FHGFFFvvvFFFGGF',
      '.FHHvj0vvvvj0uGGGF',
      '.FHHvuuvuuvuuutGGF',
      '.FHHHvvvuuvvutGGGF',
      '.FHHIHHIIHHHHGGGGF',
      '..FHIIHFFFFHHGGGF',
      '..FHHIIHuuHHGGGGF',
      '...FHIIHHHHGGGGF',
      '....FHHIHHGGGF',
      '.....FFHHGFFF',
    ],
    demigod: [
      '.GG................GG',
      'GjvG..............GvIG',
      'GjvG..............GvIG',
      'GjvIG....AAAA....GvIHG',
      '.GvvIG.AADDCCAA.GvIHG',
      '.GGvvIGDEEDCDCCGvIHGG',
      '...GGIEEDDDCDCCCIGG',
      '....AEEDDDCDDCCBBA',
      '...ADEDDCDDCDCCCBBA',
      '..ADEDDCBDDCBDCCCBCBA',
      '..ADEDCvBDCvvBCuCBCBA',
      '.ADEDCvAABvvvAAuCBCBA',
      '.ADEDCvvAAvvAAuuCBCBA',
      '.ADDCCvd0vvvd0uuCBCBA',
      '.ADDCCvvvvuvvvutCBCBA',
      'ADEDCCvLvuuvvvutCBCBA',
      'ADEDCDCLvvvvutBCCBCBA',
      'ADDDCDCuvssuutBCCBCBA',
      'AADDCCDBtuuuttBCCBBAA',
    ],
  };

  const all = {};
  const add = (name, w, h, draw) => { all[name] = [0, 1].map((f) => paint(w, h, (c) => draw(c, f))); };

  // f = 1: tungkai melangkah, badan naik turun satu piksel, jubah berayun.
  add('tarnished', 32, 48, ({ fill, line, stamp }, f) => {
    const b = f;
    const boot = (x, y) => stamp(x, y, ['.RRRRR', 'RVUUTSR', '.RRRRR', '.RUTSR', '.RUTTSRR', '.RVUTTTSR', '.RRRRRRRR']);
    // Jubah belakang, ujungnya sobek
    fill(CLOAK, f ? [[7, 20], [20, 20], [19, 36], [15, 39], [12, 36], [9, 41], [6, 37], [2, 41], [2, 36], [0, 36], [3, 28]]
      : [[7, 19], [21, 19], [21, 40], [18, 44], [15, 39], [12, 45], [9, 40], [5, 45], [5, 39], [0, 42], [3, 28]], 0.3, 0.5);
    // Kaki berzirah
    if (f) {
      fill(IRON, [[10, 33], [17, 33], [13, 43], [7, 43]]);
      boot(4, 39);
      fill(IRON, [[15, 33], [22, 33], [26, 43], [20, 43]]);
      boot(19, 41);
    } else {
      fill(IRON, [[9, 33], [16, 33], [15, 43], [9, 43]]);
      boot(8, 41);
      fill(IRON, [[16, 33], [22, 33], [22, 43], [16, 43]]);
      boot(16, 41);
    }
    // Pelat dada, sabuk, rok zirah
    fill(IRON, [[10, 18 + b], [23, 18 + b], [22, 29 + b], [25, 37 + b], [19, 36 + b], [17, 38 + b], [14, 36 + b], [9, 37 + b], [11, 29 + b]]);
    line('V', [15, 22 + b], [15, 26 + b]); line('S', [17, 22 + b], [17, 27 + b]); line('S', [18, 22 + b], [18, 27 + b]);
    line('R', [11, 33 + b], [23, 33 + b]); line('R', [17, 31 + b], [17, 36 + b]);
    line('F', [11, 28 + b], [22, 28 + b]); line('H', [12, 29 + b], [21, 29 + b]); line('F', [11, 30 + b], [22, 30 + b]);
    stamp(15, 28 + b, ['aaa', 'ada', 'aaa']);
    // Pedang panjang rendah di depan
    const y = 28 + b;
    fill('RTUV', [[22, y + 2], [26, y], [31.5, y + 14], [31.5, y + 18], [28, y + 16]], 0.5, 0.5);
    // Lengan dan sarung tangan besi
    fill(IRON, [[19, 21 + b], [25, 21 + b], [26, 28 + b], [21, 29 + b]]);
    stamp(20, y, ['.....aa', '...aada', '.aadcba', 'adcbaa', 'aaaa']);
    stamp(20, 25 + b, ['.RRRR', 'RVUTSR', 'RUTTSR', 'RSTSSR', '.RRRR']);
    // Pelindung bahu kanan berlapis
    stamp(19, 18 + b, ['.RRRRR', 'RVVUTTR', 'RUUTTTSR', 'RRRRRRRR', 'RUTTTSSR', 'adddccba', '.aaaaaa']);
    // Selubung jubah di punggung dan bahu kiri
    fill(CLOAK, [[5, 21 + b], [14, 21 + b], [14, 29 + b], [13, 37 - 3 * f], [12 - f, 35 - f], [9 - f, 41 - 2 * f], [7 - f, 36], [2 - f, 40 - f], [3 - f, 30]], 0.4, 0.7);
    line('q', [10, 27 + b], [8 - f, 37]); line('z', [6, 28 + b], [4 - f, 35]); line('q', [12, 27 + b], [11, 32 + b]);
    // Pelindung bahu kiri berlapis
    stamp(5, 18 + b, ['..RRRRRR', '.RVVUUTSR', 'RVVUUTTSR', 'RRRRRRRRR', 'RVUUTTSSR', 'adeedddca', '.aaaaaaaa']);
    // Goresan dan karat
    line('S', [8, 20 + b], [9, 19 + b]); line('H', [10, 22 + b], [11, 22 + b]); line('S', [22, 20 + b], [23, 19 + b]);
    // Pelindung leher
    stamp(11, 18 + b, ['RRUUTTTTSRR', 'RUVUUTTTTSR', 'aeddddddcba', '.aaaaaaaaa']);
    stamp(2, b, HEADS.tarnished);
  });

  add('queen', 32, 48, ({ fill, line, stamp }, b) => {
    fill(GOLD, [[8, 14 + b], [24, 14 + b], [24, 24 + b], [8, 24 + b]]);
    // Rok
    fill(WHITE, [[12, 27], [20, 27], [24, 34], [29, 43], [30, 46], [24, 48], [8, 48], [2, 46], [3, 43], [8, 34]], 0.5, 0.8);
    line('h', [11, 32], [8, 44]); line('g', [12, 34], [11, 44]); line('g', [20, 34], [22, 44]); line('f', [22, 34], [25, 44]);
    line('j', [9, 36], [6, 44]);
    fill(GOLD, [[14, 28], [18, 28], [20, 46], [12, 46]]);
    line('e', [15, 31], [14, 44]);
    // Keliman emas melengkung
    line('a', [4, 43], [9, 45], [23, 45], [28, 43]);
    line('d', [4, 44], [9, 46], [13, 46]); line('c', [14, 46], [23, 46], [25, 45]); line('b', [24, 46], [28, 44]);
    line('e', [6, 45], [8, 46]);
    // Badan
    fill(WHITE, [[11, 18 + b], [21, 18 + b], [20, 28 + b], [12, 28 + b]]);
    stamp(13, 17 + b, ['suvvts', 'svvvus', '.svus', '..ss']);
    // Lengan berlengan lebar
    fill(WHITE, [[7, 19 + b], [13, 19 + b], [12, 25 + b], [13, 30 + b], [4, 36 + b], [4, 28 + b]]);
    fill(WHITE, [[19, 19 + b], [25, 19 + b], [28, 28 + b], [28, 36 + b], [19, 30 + b], [20, 25 + b]], 0.2, 0.5);
    line('d', [5, 33 + b], [11, 29 + b]); line('c', [5, 34 + b], [12, 29 + b]);
    line('c', [20, 29 + b], [26, 33 + b]); line('b', [20, 29 + b], [26, 34 + b]);
    line('j', [7, 25 + b], [6, 30 + b]);
    stamp(12, 26 + b, ['.ssssss', 'svvuvvus', 'suvvvuts', '.ssssss']);
    // Helai rambut depan
    fill(GOLD, [[8, 14 + b], [12, 14 + b], [13, 21 + b], [12, 25 + b], [10, 28 + b], [8, 22 + b]], 0.6, 0.8);
    fill(GOLD, [[20, 14 + b], [25, 14 + b], [25, 22 + b], [23, 28 + b], [21, 25 + b], [20, 21 + b]], 0.1, 0.5);
    stamp(7, b, HEADS.queen);
  });

  add('lord', 32, 48, ({ fill, line, stamp }, b) => {
    fill(BLUE, [[6, 20 + b], [26, 20 + b], [31, 45], [27, 47], [5, 47], [1, 45]], 0, 0.6);
    line('M', [4, 34], [3, 43]); line('K', [6, 32], [5, 45]); line('J', [7, 33], [7, 45]);
    line('J', [26, 32], [27, 45]); line('L', [27, 35], [29, 44]);
    // Kaki berzirah
    fill(STEEL, [[9, 34], [16, 34], [15, 45], [10, 45]]); fill(STEEL, [[16, 34], [23, 34], [22, 45], [17, 45]]);
    stamp(8, 43, ['.kkkkkk', 'knonmlk', 'knnmmlk', 'kkkkkkk', 'kkkkkkk']);
    stamp(17, 43, ['kkkkkk', 'knonmlk', 'knnmmlk', 'kkkkkkk', 'kkkkkkk']);
    stamp(10, 37, ['.aaaa', 'adecba', '.aaaa']); stamp(16, 37, ['.aaaa', 'adecba', '.aaaa']);
    // Dada dan rok zirah
    fill(STEEL, [[9, 19 + b], [23, 19 + b], [22, 30 + b], [24, 38], [17, 36], [15, 36], [8, 38], [10, 30 + b]]);
    line('o', [12, 23 + b], [12, 27 + b]);
    line('a', [10, 30 + b], [21, 30 + b]); line('d', [10, 31 + b], [21, 31 + b]); line('a', [10, 32 + b], [21, 32 + b]);
    // Lengan
    fill(STEEL, [[6, 24 + b], [11, 24 + b], [12, 29 + b], [15, 31 + b], [13, 34 + b], [6, 31 + b]]);
    fill(STEEL, [[21, 24 + b], [26, 24 + b], [26, 31 + b], [19, 34 + b], [17, 31 + b], [20, 29 + b]], 0.2, 0.6);
    // Pelindung bahu
    stamp(4, 19 + b, ['..aaaaaa', '.adeddca', 'aononnma', 'aonnmmla', 'addcccba', '.aaaaaa']);
    stamp(20, 19 + b, ['aaaaaa', 'addccba', 'anonnmla', 'annmmlla', 'adccbbba', '.aaaaaa']);
    // Kerah bulu putih
    fill(WHITE, [[9, 17 + b], [23, 17 + b], [22, 22 + b], [16, 25 + b], [10, 22 + b]]);
    // Pedang besar ditancapkan
    fill(STEEL, [[13, 33 + b], [20, 33 + b], [20, 44], [16.5, 48], [13, 44]], 0.5, 0.6);
    line('o', [15, 35 + b], [15, 44]); line('l', [17, 35 + b], [17, 45]);
    stamp(11, 32 + b, ['aaaaaaaaaaa', 'adeddddccba', 'aaaaaaaaaaa']);
    stamp(13, 27 + b, ['.aaaaa', '.adeca', 'kkkkkkk', 'konnmlk', 'knnmmlk']);
    stamp(7, b, HEADS.lord);
  });

  add('demigod', 32, 48, ({ fill, line, stamp }, b) => {
    // Rambut panjang di belakang
    fill(RED, [[7, 14 + b], [25, 14 + b], [28, 28 + b], [26, 34 + b], [24, 31 + b], [21, 38 + b], [11, 36 + b], [8, 39 + b], [7, 32 + b], [4, 34 + b], [4, 24 + b]], 0.35, 0.55);
    // Kaki
    fill(DARK, [[8, 33], [16, 33], [14, 45], [8, 45]]); fill(DARK, [[16, 33], [24, 33], [24, 45], [18, 45]]);
    stamp(6, 42, ['.aaaaaaa', '.adedcba', '.aaaaaaa', 'NQQPPON', 'NQPPOON', 'NNNNNNN']);
    stamp(17, 42, ['aaaaaaa', 'adedcba', 'aaaaaaa', '.NQQPPON', '.NQPPOON', '.NNNNNNN']);
    // Badan
    fill(DARK, [[9, 19 + b], [23, 19 + b], [21, 30 + b], [11, 30 + b]]);
    fill(SKIN, [[13, 18 + b], [19, 18 + b], [18, 24 + b], [16, 26 + b], [14, 24 + b]]);
    line('a', [11, 21 + b], [20, 29 + b]); line('d', [11, 22 + b], [19, 29 + b]); line('a', [11, 23 + b], [18, 29 + b]);
    // Kain pinggang
    fill(RED, [[10, 29 + b], [22, 29 + b], [24, 37], [20, 39], [18, 37], [16, 42], [14, 37], [11, 39], [8, 37]]);
    line('B', [13, 32 + b], [12, 36]); line('B', [18, 32 + b], [19, 36]); line('E', [15, 32 + b], [15, 37]);
    stamp(10, 28 + b, ['aaaaaaaaaaaa', 'GIIHadedHHGF', 'GHHGacbbGGFF', 'aaaaaaaaaaaa']);
    // Lengan
    fill(SKIN, [[5, 23 + b], [10, 23 + b], [9, 31 + b], [4, 31 + b]]);
    fill(SKIN, [[22, 23 + b], [27, 23 + b], [28, 31 + b], [23, 31 + b]], 0.3, 0.6);
    // Golok lengkung
    fill(STEEL, [[25, 33 + b], [31, 33 + b], [32, 38 + b], [31, 43 + b], [26, 48], [27, 42 + b]], 0.4, 0.6);
    stamp(24, 34 + b, ['aaaaaaa', 'adddcba', 'aaaaaaa']);
    stamp(3, 28 + b, ['NNNNNN', 'NQQPON', 'adedba', 'NNNNNN', 'NQPPON', 'NPPOON', '.NNNN']);
    stamp(23, 28 + b, ['NNNNNN', 'NQPPON', 'adcbba', 'NNNNNN', 'NQPPON', 'NPPOON', '.NNNN']);
    // Pelindung bahu
    stamp(3, 19 + b, ['..NNNNNN', '.NQQQPPN', 'NQQPPPON', 'NQPPPOON', 'adedccba', '.aaaaaa']);
    stamp(21, 19 + b, ['NNNNNN', 'NQQPPON', 'NQPPPOON', 'NPPPOOON', 'addccbba', '.aaaaaa']);
    // Helai rambut depan
    fill(RED, [[7, 17 + b], [12, 17 + b], [12, 23 + b], [10, 28 + b], [9, 23 + b]]);
    fill(RED, [[20, 17 + b], [25, 17 + b], [23, 23 + b], [22, 28 + b], [20, 23 + b]], 0, 0.6);
    stamp(5, b, HEADS.demigod);
  });

  const MINI = [
    '..WWWRRRRRR',
    '.WYZYRVUTTTR',
    'WYYXRUVUTTTSR',
    'WYXWRUVUTTTSR',
    'WXWaddddddccca',
    '.W.RUTRHHGHHSR',
    '...RUTRu0vv0uR',
    '...RUTRvKvvKvR',
    '...RSUTRvvvuR',
    '....RRRRtuuR',
    '..RRRRRaddcaRR',
    '..RVUUTRRRRVUTR',
    '..RUTTSRUVTTTSR',
    '..adddcaUTSaddca',
    '.pzwrrqpHHHHRVTR',
    '.pzwrrqpUTTSdadd',
    'pzwwrrqpUTTSRkok',
  ];
  all.mini = [
    ['pwwrqpRUTRTSRkok', '.pqp..RUTRTSR.kk', '......RRRRRRR'],
    ['pwwrqpRUTRUTSkok', '.pqpRUTR.RUTSRkk', '....RRRR.RRRRR'],
  ].map((legs) => paint(16, 20, ({ stamp }) => stamp(0, 0, MINI.concat(legs))));
  return all;
})();
