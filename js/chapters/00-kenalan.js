// Kunci slide: scene(state), choices (dengan x/y jadi hotspot), action, quiz.
{
  // Koordinat dalam piksel canvas 320x180.
  const REGIONS = [
    { id: 'Limgrave', x: 146, y: 128 },
    { id: 'Liurnia', x: 100, y: 94 },
    { id: 'Caelid', x: 228, y: 122 },
    { id: 'Mt. Gelmir', x: 92, y: 54 },
    { id: 'Leyndell', x: 166, y: 66 },
    { id: 'Mountaintops', x: 236, y: 42 },
  ];

  const WHO = [
    { id: 'Greater Will' },
    { id: 'Ratu Marika', sprite: 'queen' },
    { id: 'Elden Lord', sprite: 'lord' },
    { id: 'Demigod', sprite: 'demigod' },
    { id: 'Tarnished', sprite: 'tarnished' },
  ];

  REGIONS.forEach((r) => { r.crop = [r.x - 32, r.y - 22, 64, 40]; });
  WHO[0].crop = [8, 48, 48, 56];

  const hero = { x: REGIONS[0].x, y: REGIONS[0].y };

  /* ---------- judul: tebing senja menghadap pohon emas ---------- */
  const CLOUD_DUSK = ['#4c2c66', '#743e72', '#a85670', '#dc806a', '#f8b47c', '#ffe0a8'];
  const titleSky = layer(() => sky(RAMP.dusk, 140, 212, 70, 0.5));
  const titleClouds = layer(() => {
    [[60, 78, 120, 3], [250, 60, 130, 21], [400, 84, 150, 55], [560, 62, 120, 71], [160, 104, 110, 83], [330, 110, 120, 37], [500, 108, 130, 91]]
      .forEach(([x, y, w, s]) => tiled(x, (q) => cloud(q, y, w, CLOUD_DUSK, s)));
  }, 640);
  const titleTree = layer(() => {
    const far = ['#3c2858', '#583668', '#7c4870', '#a86274', '#d08874'];
    [[20, 92, 0.9], [78, 84, 0.8], [130, 100, 1], [292, 88, 0.9], [330, 80, 0.8], [250, 104, 1]]
      .forEach(([x, y, q], i) => peak(x, y, 146, q, far, { light: x < 200 ? 1 : -1, snow: 9, haze: '#b0687a', seed: i * 9 + 2 }));
    goldenTree(212, 142, 0.98);
  });
  const titleNear = layer(() => {
    const mid = ['#1e1a3a', '#30264a', '#4a3456', '#705060', '#a87c64', '#e0b070'];
    // kota di kaki pohon
    castle([[150, 9, 16], [160, 7, 26, 1], [168, 12, 14], [181, 6, 20, 1], [232, 7, 22, 1], [240, 13, 14], [254, 8, 28, 1], [263, 10, 15], [274, 6, 19, 1]], 146, mid, 1, '#ffe48c');
    castle([[144, 142, 9]], 148, mid, 0.3);
    const hill = ['#141830', '#1e2840', '#2c3e48', '#46584c', '#788050', '#c0a860'];
    ground(320, (x) => 145 + Math.sin(x / 31) * 3 + Math.sin(x / 11), hill, 0.6);
    for (let i = 0; i < 70; i++) pine(noise(i + 7) * 320, 150 + i * 0.22, 9 + noise(i) * 7, ['#101628', '#18243a', '#263a42', '#42564a', '#94884e'], 1);
    // tebing depan dan reruntuhan
    const top = (x) => 151 + Math.pow(Math.max(0, x - 84) / 40, 2) * 6 + Math.sin(x / 9) * 1.2 + Math.max(0, 290 - x < 40 ? -(x - 250) * 0.5 : 0);
    column(14, 98, 154, 11, RAMP.stone, { light: 1 });
    column(36, 122, 154, 10, RAMP.stone, { light: 1, broken: true });
    bricks(8, 88, 34, 11, RAMP.stone, 0.5, 1);
    ground(320, top, RAMP.grass, 0.55);
    [[104, 157, 8, 5], [6, 160, 9, 6], [118, 163, 5, 3], [300, 150, 11, 8]].forEach(([x, y, a, b]) => blob(x, y, a, b, RAMP.stone, { sx: 0.7, tex: 0.6, rough: 0.3 }));
  });
  function titleScene() {
    titleSky(); stars(50, 60);
    scroll(titleClouds, t * 0.06);
    glow(212, 66, 100, 0.3 + Math.sin(t / 40) * 0.06, '#c87830');
    titleTree();
    glow(212, 56, 70, 0.16 + Math.sin(t / 40) * 0.08, '#ffb040');
    titleNear();
    sprite('tarnished', 62, 106);
    leaves();
  }

  /* ---------- peta dunia ---------- */
  // [x, y, rx, ry, ramp]; urutan pertama sesuai REGIONS.
  const LAND = [
    [148, 130, 40, 25, ['#28502c', '#3a6c34', '#50883c', '#70a448', '#9cc05c']],
    [98, 98, 42, 34, ['#2c5450', '#3c6c60', '#548470', '#74a080', '#a0bc94']],
    [230, 120, 46, 28, ['#58181e', '#802628', '#a83c30', '#c85c3c', '#e08c54']],
    [90, 52, 36, 24, ['#3c2828', '#543a34', '#705044', '#906c58', '#b08c70']],
    [170, 72, 46, 27, ['#806028', '#a07c30', '#c09c40', '#dcbc58', '#f0dc84']],
    [240, 42, 52, 25, ['#7888b0', '#9cacc8', '#c0d0e0', '#e0ecf4', '#ffffff']],
  ];
  const EXTRA = [[160, 158, 24, 13, 0], [204, 60, 24, 16, 4], [128, 62, 20, 14, 4], [186, 128, 22, 15, 0], [124, 116, 20, 16, 0], [262, 146, 13, 8, 2], [60, 128, 11, 7, 1]];
  const mapLand = layer(() => {
    const W = 320, h = [], who = [];
    for (let y = 0; y < 180; y++) for (let x = 0; x < W; x++) {
      const wx = x + (fbm(x, y, 32) - 0.5) * 34, wy = y + (fbm(x + 200, y, 32) - 0.5) * 32;
      let best = 9, own = 0;
      const test = (cx, cy, rx, ry, r) => { const d = Math.hypot((wx - cx) / rx, (wy - cy) / ry); if (d < best) { best = d; own = r; } };
      LAND.forEach(([cx, cy, rx, ry], r) => test(cx, cy, rx, ry, r));
      EXTRA.forEach((e) => test(...e));
      h.push(1 - best + (smooth(x, y, 8) - 0.5) * 0.34 + (smooth(x, y, 4) - 0.5) * 0.14); who.push(own);
    }
    const at = (x, y) => clamp(y, 0, 179) * W + clamp(x, 0, W - 1);
    const lake = (x, y) => Math.hypot((x - 97) / 27, (y - 101) / 20) + (fbm(x + 60, y, 16) - 0.5) * 0.9 < 0.95;
    const wet = (x, y) => h[at(x, y)] <= 0 || (who[at(x, y)] === 1 && lake(x, y));
    const SEA = ['#101c48', '#16285c', '#1e3874', '#2c5490', '#4c84b0', '#8cc4d0'];
    const CLIFF = ['#2c1c24', '#4c3430', '#745440', '#a07c58'];
    const tall = (r) => (r === 5 ? 2 : r === 3 || r === 4 ? 1 : 0); // dataran tinggi
    for (let y = 0; y < 180; y++) for (let x = 0; x < W; x++) {
      const v = h[at(x, y)], r = who[at(x, y)], n = fbm(x, y, 16) - 0.5;
      let drop = 0; // tebing di sisi selatan daratan
      for (let k = 1; k <= 5; k++) if (!wet(x, y - k) && (wet(x, y) ? k < 4 : tall(who[at(x, y - k)]) > tall(r))) { drop = k; break; }
      if (drop) dot(x, y, tall(who[at(x, y - drop)]) === 2 ? RAMP.snow.slice(0, 3) : CLIFF, 0.95 - drop * 0.17 + (x % 3 === 0 ? -0.25 : 0) + n * 0.5);
      else if (v <= 0) {
        const shore = wet(x - 1, y) && wet(x + 1, y) && wet(x, y + 1) && wet(x, y - 4);
        dot(x, y, SEA, shore ? Math.max(0.16, 0.62 + v * 1.3) + n * 0.35 + ((y + Math.floor(smooth(x, y, 16) * 8)) % 6 === 0 && smooth(x, y * 3, 8) > 0.5 ? 0.16 : 0) : 1);
      } else if (wet(x, y)) dot(x, y, ['#2c5c80', '#3c7c98', '#5ca0b0', '#8cc8c8'], 0.45 + n * 0.8 + (wet(x - 1, y) && wet(x + 1, y) && wet(x, y + 1) ? 0 : 0.5));
      else {
        const slope = h[at(x - 2, y - 2)] - h[at(x + 1, y + 1)];
        dot(x, y, LAND[r][4], 0.5 + n * 0.9 - slope * 1.6 + (noise(x + y * 321) > 0.93 ? 0.2 : 0));
      }
    }
    // rawa busuk dan lava
    const ok = (x, y, r) => !wet(x, y) && !wet(x, y + 3) && who[at(x, y)] === r;
    for (let y = 100; y < 146; y++) for (let x = 190; x < 276; x++) if (ok(x, y, 2) && Math.hypot((x - 246) / 17, (y - 129) / 8) + (smooth(x, y, 8) - 0.5) < 0.9) dot(x, y, ['#401020', '#701830', '#b83840', '#f08060'], 0.4 + (fbm(x, y * 3, 16) - 0.5) * 1.6);
    // jalan setapak
    const road = (x0, y0, x1, y1) => { for (let i = 0; i <= 60; i++) { const x = Math.round(x0 + (x1 - x0) * i / 60 + Math.sin(i / 8) * 3), y = Math.round(y0 + (y1 - y0) * i / 60 + Math.sin(i / 11) * 2); if (!wet(x, y)) rect(x, y, 2, 1, i % 7 ? '#d8bc84' : '#a88858'); } };
    road(148, 130, 126, 104); road(126, 104, 152, 74); road(150, 130, 222, 124); road(158, 70, 226, 46); road(152, 70, 98, 58);

    // Semua hiasan digambar dari utara ke selatan supaya tumpang tindihnya benar.
    const items = [];
    const add = (y, fn) => items.push([y, fn]);
    const mount = (x, y, s, ramp, snow = 0) => add(y, () => peak(x, y - s, y, 0.62, ramp, { light: -1, snow, seed: x }));
    const ROCK = ['#2c2430', '#4c3c40', '#745c50', '#a08464', '#d0b484'], ICE = ['#38446c', '#566490', '#8494b8', '#b8c8dc'];
    [[204, 40, 16], [214, 34, 18], [226, 30, 17], [240, 28, 20], [254, 31, 18], [267, 38, 17], [276, 47, 13], [262, 50, 12], [208, 48, 11]].forEach(([x, y, s]) => mount(x, y, s, ICE, s * 0.55));
    [[136, 82, 11], [128, 74, 12], [120, 66, 11], [134, 92, 9], [202, 88, 12], [212, 82, 12], [192, 94, 9], [186, 104, 9], [196, 106, 10]].forEach(([x, y, s]) => mount(x, y, s, ROCK));
    [[66, 52, 12], [74, 44, 13], [112, 44, 12], [118, 54, 10], [64, 62, 9]].forEach(([x, y, s]) => mount(x, y, s, ['#241c24', '#403034', '#645048', '#947864']));
    [[262, 112, 10], [270, 118, 9], [206, 108, 9]].forEach(([x, y, s]) => mount(x, y, s, ['#300c18', '#581c24', '#8c3430', '#c86444']));
    add(47, () => { // gunung berapi
      peak(92, 18, 47, 0.75, ['#1c1420', '#3c2428', '#684038', '#a0684c'], { light: -1, seed: 4 });
      rect(89, 18, 7, 2, '#ffd45c'); rect(91, 20, 2, 7, '#f07030'); rect(92, 27, 2, 6, '#d04828'); rect(90, 24, 1, 6, '#d04828'); rect(94, 33, 1, 5, '#a03028');
    });
    const tree = (x, y, ramp) => add(y, () => { rect(x - 1, y, 4, 1, ramp[0]); blob(x, y - 3, 3.2, 3.4, ramp, { rough: 0.3, tex: 0.5, size: 2, base: 0.45 }); });
    const wood = (cx, cy, rx, ry, n, r, ramp) => { for (let i = 0; i < n; i++) { const a = noise(i + cx) * 6.3, q = Math.sqrt(noise(i + cy)); const x = Math.round(cx + Math.cos(a) * rx * q), y = Math.round(cy + Math.sin(a) * ry * q); if (ok(x, y, r)) tree(x, y, ramp); } };
    const GREEN = ['#10281c', '#1c4424', '#30642c', '#50883c', '#80b050'], GOLD = ['#64401c', '#986020', '#c88c2c', '#ecb844', '#ffe080'], DEAD = ['#2c0c18', '#501420', '#7c2428', '#b04834', '#dc7c48'];
    wood(174, 128, 18, 14, 44, 0, GREEN); wood(126, 126, 11, 12, 24, 0, GREEN); wood(160, 156, 14, 7, 18, 0, GREEN);
    wood(70, 104, 9, 20, 34, 1, ['#14302c', '#20483c', '#346850', '#548c68', '#84b088']); wood(120, 100, 6, 12, 14, 1, GREEN);
    wood(148, 58, 16, 7, 18, 4, GOLD); wood(182, 80, 18, 7, 20, 4, GOLD);
    wood(222, 106, 20, 6, 16, 2, DEAD); wood(216, 136, 14, 6, 12, 2, DEAD);
    const PALE = ['#40405c', '#6c6c84', '#9c98a0', '#ccc4b8', '#f4ecd8'];
    add(92, () => castle([[92, 5, 7], [96, 4, 13, 1], [101, 5, 10, 1], [106, 4, 6]], 92, PALE, -1, '#5890d0')); // akademi
    add(156, () => castle([[166, 4, 8], [170, 6, 5], [176, 4, 9, 1]], 156, PALE, -1));
    add(66, () => { goldenTree(192, 64, 0.36); castle([[174, 5, 9, 1], [179, 8, 6], [187, 4, 8], [191, 4, 5], [195, 4, 8], [199, 7, 6], [206, 5, 9, 1]], 71, ['#4c3028', '#84604c', '#d4b48c', '#fff0cc'], -1); });
    add(110, () => castle([[244, 4, 9, 1], [248, 6, 6], [254, 4, 8]], 111, ['#30101c', '#582028', '#8c4038', '#c07858'], -1));
    items.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());
  });
  const mapClouds = layer(() => {
    const c = ['#a8b4d0', '#c8d4e4', '#e8f0f8', '#ffffff'];
    [[40, 26, 70, 4], [300, 160, 80, 31], [470, 90, 60, 52], [580, 30, 70, 77]].forEach(([x, y, w, s]) => tiled(x, (q) => cloud(q, y, w, c, s, -0.4)));
  }, 640);

  function mapScene({ picked, goal = REGIONS[picked ?? 0] }) { // goal: dipakai peta rute Chapter 5
    mapLand();
    for (let i = 0; i < 46; i++) { // kilau ombak, hanya di laut lepas
      const side = i % 3, x = side === 0 ? noise(i) * 44 : side === 1 ? 286 + noise(i) * 32 : noise(i) * 316, y = side === 2 ? 172 + noise(i + 5) * 7 : noise(i + 5) * 178;
      if (Math.sin(t / 22 + i * 1.9) > 0.3) rect(x + Math.sin(t / 50 + i) * 2, y, 3, 1, '#5c94c0');
    }
    glow(192, 46, 22, 0.35 + Math.sin(t / 30) * 0.12, '#e09030');
    glow(92, 19, 10, 0.5 + Math.sin(t / 11) * 0.25, '#ff5820');

    const dx = goal.x - hero.x, dy = goal.y - hero.y, d = Math.hypot(dx, dy), walking = d > 1 && !reduced;
    if (walking) { hero.x += dx / d * Math.min(1.2, d); hero.y += dy / d * Math.min(1.2, d); }
    else { hero.x = goal.x; hero.y = goal.y; }
    ctx.globalAlpha = 0.35; rect(hero.x - 5, hero.y, 11, 2, '#0b0a14'); ctx.globalAlpha = 1;
    sprite('mini', hero.x - 8, hero.y - 19, walking ? (t >> 3) & 1 : 0);
    ctx.globalAlpha = 0.55; scroll(mapClouds, 100 + t * 0.12); ctx.globalAlpha = 1;
  }

  /* ---------- rangkaian rune ---------- */
  const CX = 160, CY = 76;
  // Rancangan orisinal: satu lingkaran dan tujuh simpul yang saling terhubung. Tiap elemen = satu pecahan.
  const PIECES = [];
  {
    const arc = (x, y, r, a, b) => { const n = Math.ceil(r * (b - a)), p = []; for (let i = 0; i <= n; i++) p.push([x + Math.cos(a + (b - a) * i / n) * r, y + Math.sin(a + (b - a) * i / n) * r]); return p; };
    const nodes = Array.from({ length: 7 }, (_, k) => [CX + Math.cos(k / 7 * 6.283 - 1.571) * 46, CY + Math.sin(k / 7 * 6.283 - 1.571) * 46]);
    nodes.forEach(([x, y], k) => {
      const [nx, ny] = nodes[(k + 2) % 7], n = 72;
      PIECES.push(Array.from({ length: n }, (_, i) => [x + (nx - x) * i / n, y + (ny - y) * i / n]));
    });
    for (let k = 0; k < 8; k++) PIECES.push(arc(CX, CY, 64, k * 0.7854, (k + 1) * 0.7854 - 0.01));
    nodes.forEach(([x, y]) => PIECES.push(arc(x, y, 8, 0, 6.283).concat(arc(x, y, 2, 0, 6.283))));
    PIECES.push(arc(CX, CY, 14, 0, 6.283));
  }
  const forge = (p) => {
    p.forEach(([x, y]) => rect(x - 1, y - 1, 5, 5, '#4a2418'));
    p.forEach(([x, y]) => rect(x, y, 3, 3, '#b8742c'));
    p.forEach(([x, y]) => rect(x, y, 2, 2, '#f0b440'));
    p.forEach(([x, y], i) => rect(x, y, 1, 1, i % 9 < 6 ? '#ffe890' : '#fffce0'));
  };
  const ringWhole = layer(() => forge(PIECES.flat()));
  const ringParts = PIECES.map((p) => layer(() => forge(p)));
  const ringBack = layer(() => {
    const VOID = ['#060616', '#0c0c28', '#161240', '#281a58', '#442870', '#6c3c80', '#a45c84'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const band = 1 - Math.abs(y - 84 + (x - 160) * 0.25 + (fbm(x, y, 64) - 0.5) * 70) / 80;
      dot(x, y, VOID, 0.12 + clamp(band) * 0.45 + (fbm(x + 90, y, 64) - 0.5) * 0.9 * clamp(band + 0.35));
    }
    for (let i = 0; i < 170; i++) rect(noise(i + 300) * 320, noise(i + 700) * 170, 1, 1, i % 4 ? '#6c64a0' : '#d8d0f0');
  });
  const ringFront = layer(() => {
    const s = ['#0e0e24', '#1c1c38', '#30304e', '#4c4a66', '#7c7080', '#c0a080', '#f0d090'];
    column(20, 34, 150, 15, s, { light: 1 }); column(56, 74, 146, 12, s, { light: 1, broken: true });
    column(285, 34, 150, 15, s, { light: -1 }); column(252, 92, 146, 12, s, { light: -1, broken: true });
    bricks(8, 22, 40, 13, s, 0.45, 1); bricks(272, 22, 40, 13, s, 0.45, -1);
    for (let k = 0; k < 4; k++) { // undakan melingkar
      const y0 = 146 + k * 8, rx = 118 + k * 22;
      for (let y = y0; y < 180; y++) for (let x = 0; x < 320; x++) {
        const u = (x - CX) / rx, edge = y0 + 10 - Math.sqrt(Math.max(0, 1 - u * u)) * 6;
        if (Math.abs(u) > 1 || y < edge) continue;
        const riser = y - edge > 6;
        dot(x, y, s, (riser ? 0.2 : 0.72) - Math.abs(u) * 0.42 + (fbm(x, y * 2, 16) - 0.5) * 0.3 + (y - edge < 1 ? 0.15 : 0) - (riser && (x + k * 9) % 22 === 0 ? 0.15 : 0));
      }
    }
    [[84, 150, 8, 5], [238, 152, 10, 6], [12, 172, 16, 11], [306, 172, 18, 12]].forEach(([x, y, a, b]) => blob(x, y, a, b, s.slice(0, 5), { sx: x < 160 ? 0.6 : -0.6, rough: 0.3 }));
  });

  function ringScene({ actedAt }) {
    const age = actedAt === null ? 0 : reduced ? 60 : Math.min(60, t - actedAt);
    ringBack(); stars(40, 150);
    glow(CX, CY, 90, (age ? 0.12 : 0.3) + Math.sin(t / 30) * 0.05, '#a06030');
    ringFront();
    glow(CX, 150, 50, age ? 0.1 : 0.22, '#c08030');
    if (!age) {
      ringWhole(0, Math.sin(t / 35) * 2);
      glow(CX + 1, CY + 1, 22, 0.35 + Math.sin(t / 15) * 0.15, '#ffd070');
      return;
    }
    const e = 1 - Math.pow(1 - age / 60, 3);
    PIECES.forEach((p, k) => {
      const [mx, my] = p[p.length >> 1];
      ringParts[k](
        ((mx - CX) * 0.75 + (noise(k) - 0.5) * 90) * e,
        ((my - CY) * 0.35 + (noise(k + 40) - 0.5) * 40 + 8) * e + Math.sin(t / 30 + k * 2) * 2 * e);
    });
    for (let i = 0; i < 40; i++) { // serpihan cahaya
      const a = noise(i) * 6.28, r = (30 + noise(i + 9) * 130) * e;
      if (Math.sin(t / 9 + i * 3) > -0.2) rect(CX + Math.cos(a) * r, CY + Math.sin(a) * r * 0.7, 1 + i % 2, 1 + i % 2, i % 3 ? '#ffd45c' : '#fffce0');
    }
    if (age < 10 && !reduced) { ctx.globalAlpha = 1 - age / 10; rect(0, 0, 320, 180, '#fff'); ctx.globalAlpha = 1; }
  }

  /* ---------- para pemain: aula takhta dengan lima relung ---------- */
  const slotX = (i) => 16 + i * 62;
  const FLOOR = 140;
  const hall = layer(() => {
    const wall = ['#14122a', '#221e3c', '#343050', '#4e4868', '#746a84', '#a4949c'];
    const cloth = [null, ['#5c3410', '#8c5818', '#c08828', '#e8b848'], ['#380c1c', '#64142a', '#942434', '#c44840'], ['#101c48', '#1c306c', '#304c94', '#5074bc'], ['#14241c', '#243c2c', '#3c5840', '#5c7c58']];
    bricks(0, 0, 320, FLOOR, wall, 0.32, 0);
    for (let i = 0; i < 5; i++) { // relung melengkung
      const c = slotX(i) + 16;
      for (let y = 26; y < FLOOR; y++) for (let x = c - 22; x <= c + 22; x++) {
        const u = x - c, inside = (r) => Math.abs(u) <= r && (y > 48 || Math.hypot(u, y - 48) <= r);
        if (!inside(22)) continue;
        if (!inside(19)) dot(x, y, wall, 0.8 - (u + 22) / 44 * 0.4 - (y % 9 === 0 ? 0.3 : 0));
        else if (!i) { const d = Math.hypot(u, y - 72) / 46; dot(x, y, ['#060818', '#0e1438', '#1c2c60', '#30589c', '#60a8cc', '#c0f0f4'], 0.75 - d * 0.7 + (fbm(x * 2, y * 2, 32) - 0.5) * 0.6); }
        else dot(x, y, wall, 0.2 + (19 - Math.abs(u)) / 90 - (u < -12 ? 0.12 : 0) + (smooth(x, y, 8) - 0.5) * 0.1);
        if (i && Math.abs(u) < 12 && y > 38 && y < 116 - Math.abs(u) * 0.7) { // panji
          const trim = Math.abs(u) > 9 || y > 112 - Math.abs(u) * 0.7;
          const v = 0.45 + Math.sin(u * 0.9) * 0.2 - (y - 38) / 300;
          dot(x, y, trim ? RAMP.bark : cloth[i], trim ? v + 0.2 : v);
        }
      }
      if (i) blobMark(c, 62, i);
    }
    for (let i = 0; i < 6; i++) column(slotX(i) - 22, 12, FLOOR + 2, 14, wall.concat('#d8c4b0'), { light: -1 });
    bricks(0, 0, 320, 12, wall, 0.5, 0);
    for (let x = 0; x < 320; x++) { rect(x, 11, 1, 1, wall[0]); rect(x, 12, 1, 1, x % 6 < 3 ? '#c08828' : '#5c3410'); }
    for (let y = FLOOR; y < 180; y++) for (let x = 0; x < 320; x++) { // lantai papan catur dengan perspektif
      const z = 900 / (y - FLOOR + 14), u = (x - 156) * z / 40, dark = (Math.floor(u / 9 + 100) + Math.floor(z / 5.5)) % 2;
      const d = Math.abs(((x - 32) % 62 + 93) % 62 - 31);
      dot(x, y, ['#141028', '#241c3c', '#3c3054', '#5c4c6c', '#8c7888'], (dark ? 0.28 : 0.55) + (y - FLOOR) / 160 - (y < FLOOR + 3 ? 0.25 : 0) + (31 - d) / 200 + (smooth(x, y * 2, 8) - 0.5) * 0.14);
    }
    for (let i = 0; i < 5; i++) { // alas berdiri
      const c = slotX(i) + 16;
      for (let y = 0; y < 13; y++) { const w = 23 - Math.pow(Math.max(0, 5 - y) / 5, 2) * 6; for (let x = -Math.floor(w); x <= w; x++) dot(c + x, 145 + y, y < 7 ? wall : wall.slice(0, 4), y === 7 ? 0.15 : y < 7 ? 0.85 - x / 120 - Math.abs(x) / 90 : 0.5 - x / 60); }
      rect(c - 21, 151, 43, 1, '#e8b848');
    }
  });
  function blobMark(c, y, i) { // lambang abstrak pada panji
    const g = i % 2 ? '#ffe48c' : '#e8c070';
    for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; rect(c + Math.cos(a) * 5, y + Math.sin(a) * 5, 1, 1, g); }
    for (let k = 0; k < 2 + i; k++) { const a = k / (2 + i) * 6.283 - 1.571; for (let r = 0; r < 8; r++) rect(c + Math.cos(a) * r, y + Math.sin(a) * r, 1, 1, g); }
  }

  function whoScene({ picked }) {
    hall();
    for (let i = 0; i < 6; i++) { // obor di tiap pilar
      const x = slotX(i) - 15, f = Math.sin(t / 5 + i * 2);
      glow(x, 58, 20, 0.3 + f * 0.06, '#e07028');
      rect(x - 1, 63, 3, 6, '#5c3410'); rect(x - 2, 62, 5, 1, '#c08828');
      rect(x - 1, 58, 3, 4, '#f08030'); rect(x + (f > 0), 55 + (f > 0.5), 1, 5, '#ffd45c'); rect(x, 60, 1, 2, '#fffce0');
    }
    WHO.forEach((w, i) => {
      const x = slotX(i), on = picked === i;
      if (on) glow(x + 16, w.sprite ? 122 : 76, 38, 0.55, '#e0a040');
      if (w.sprite) {
        ctx.globalAlpha = 0.4; rect(x + 5, 149, 22, 2, '#0b0a14'); ctx.globalAlpha = 1;
        return sprite(w.sprite, x, 103 - (on ? ((t >> 3) & 1) * 2 : 0), on ? (t >> 4) & 1 : 0);
      }
      const y = 76 + Math.sin(t / 30) * 2, p = Math.sin(t / 20) * 0.1;
      glow(x + 16, y, 26, 0.5 + p, '#50a0d0'); glow(x + 16, y, 12, 0.9, '#c0f0ff');
      for (let j = -18; j < 62; j++) if ((j + (t >> 2)) % 5) rect(x + 16, y + j, 1, 1, Math.abs(j) < 16 ? '#ffffff' : '#90dcec');
      for (let j = -9; j <= 9; j++) rect(x + 16 + j, y, 1, 1, Math.abs(j) < 6 ? '#ffffff' : '#90dcec');
      for (let k = 0; k < 10; k++) { const a = k * 0.628 + t / 60; rect(x + 16 + Math.cos(a) * 15, y + Math.sin(a) * 6, 1, 1, '#c0f0ff'); }
    });
  }

  /* ---------- perjalanan pulang: pengelana di tempat, dunia yang bergulir ---------- */
  const CLOUD_DAWN = ['#6c749c', '#9094b4', '#c0b4c0', '#ecd0bc', '#ffe8c4', '#fff8e4'];
  const backSky = layer(() => sky(RAMP.dawn, 130, 262, 100, 0.35));
  const backClouds = layer(() => [[70, 52, 130, 5], [230, 34, 100, 17], [380, 60, 150, 29], [560, 40, 130, 63]]
    .forEach(([x, y, w, s]) => tiled(x, (q) => cloud(q, y, w, CLOUD_DAWN, s))), 640);
  const backFar = layer(() => [[40, 62], [110, 74], [180, 56], [260, 78], [330, 60], [400, 72], [470, 52], [545, 76], [610, 68], [75, 92], [220, 90], [300, 94], [440, 92], [580, 94]]
    .forEach(([x, y], i) => tiled(x, (q) => peak(q, y, 140, 0.85, ['#4c5884', '#64709a', '#8c90ac', '#bcb0b8', '#ecd0bc'], { snow: y < 80 ? 16 : 6, haze: '#b8b0bc', seed: i * 7 }))), 640);
  const backMid = layer(() => {
    const c = ['#34405c', '#48566c', '#667080', '#908c8c', '#c8b49c'];
    tiled(150, (q) => castle([[q, 10, 26], [q + 10, 8, 40, 1], [q + 18, 22, 20], [q + 40, 9, 34, 1], [q + 49, 12, 18]], 132, c, 1));
    tiled(470, (q) => { for (let k = 0; k < 5; k++) { column(q + k * 17, 98 + (k === 3) * 14, 132, 6, c, { light: 1, broken: k > 2 }); if (k < 2) bricks(q + k * 17, 93, 23, 6, c, 0.55, 0); } });
    ground(640, (x) => 128 + Math.sin(x / 640 * 6.283 * 4) * 4 + Math.sin(x / 640 * 6.283 * 9) * 2, ['#22384a', '#2c4a50', '#446458', '#708464', '#a8a878'], 0.62);
    for (let i = 0; i < 130; i++) tiled(noise(i + 31) * 640, (q) => pine(q, 133 + i * 0.1, 12 + noise(i) * 10, ['#1a2e3c', '#223e44', '#34584c', '#587454', '#98986c']));
  }, 640);
  const backNear = layer(() => {
    const top = (x) => 146 + Math.sin(x / 640 * 6.283 * 3) * 1.5;
    [[90, 104], [120, 128], [420, 112]].forEach(([x, y], k) => tiled(x, (q) => column(q, y, 150, 11, RAMP.stone, { light: 1, broken: k > 0 })));
    tiled(540, (q) => bricks(q, 126, 34, 22, RAMP.stone, 0.5, 1));
    ground(640, top, RAMP.grass, 0.68);
    for (let x = 0; x < 640; x++) for (let y = 0; y < 12; y++) { // jalan tanah
      const q = 155 + Math.sin(x / 640 * 6.283 * 2) * 2 + y;
      if ((y > 1 && y < 10) || noise(x + y * 7) > 0.5) dot(x, q, ['#443430', '#685040', '#8c7050', '#b49468', '#d8bc88'], 0.55 + (fbm(x, q * 3, 16) - 0.5) * 0.9 + (y < 2 ? -0.25 : 0));
    }
    [[30, 151, 8, 5], [250, 172, 14, 8], [350, 152, 9, 6], [500, 174, 10, 6], [600, 152, 7, 4]].forEach(([x, y, a, b]) => tiled(x, (q) => blob(q, y, a, b, RAMP.stone, { sx: 0.6, rough: 0.3 })));
    for (let i = 0; i < 90; i++) { const x = noise(i + 61) * 640, y = i % 2 ? 151 : 170 + noise(i) * 8; rect(x, y, 2, 2, i % 3 ? '#ffd45c' : '#f4ecd0'); rect(x, y + 2, 1, 2, '#3e683a'); }
  }, 640);

  function returnScene() {
    backSky();
    scroll(backClouds, t * 0.05);
    scroll(backFar, t * 0.08);
    scroll(backMid, t * 0.25);
    scroll(backNear, t * 0.6);
    // Cahaya Grace selalu melayang di depan dan menuntun.
    const gx = 262, gy = 132 + Math.sin(t / 30) * 3;
    for (let i = 0; i < 46; i++) {
      const u = (i / 46 + t / 400) % 1, x = gx - u * 118, y = gy + Math.sin(u * 7 + t / 40) * 7 * u + u * 6;
      rect(x, y, u < 0.5 ? 2 : 1, 1, u < 0.3 ? '#fffce0' : u < 0.7 ? '#ffe48c' : '#eca838');
    }
    glow(gx, gy, 44, 0.35 + Math.sin(t / 14) * 0.08, '#e0a040'); glow(gx, gy, 14, 0.8, '#fff0b0');
    for (let j = -20; j <= 16; j++) rect(gx, gy + j, 1, 1, Math.abs(j) < 9 ? '#ffffff' : '#ffe48c');
    ctx.globalAlpha = 0.35; rect(105, 161, 22, 2, '#0b0a14'); ctx.globalAlpha = 1;
    sprite('tarnished', 100, 114, (t >> 3) & 1);
    leaves();
  }

  /* ---------- kuis: beristirahat di titik cahaya, malam hari ---------- */
  const restBack = layer(() => {
    sky(RAMP.night, 150, 236, 90, 0.35);
    for (let y = -13; y <= 13; y++) for (let x = -13; x <= 13; x++) if (Math.hypot(x, y) < 13) dot(66 + x, 34 + y, ['#8c98c0', '#c0c8dc', '#e8ecf0', '#ffffff'], 0.8 - (x + y) / 50 + (smooth(x + 40, y + 40, 8) - 0.6) * 0.8);
    const c = ['#101a3c', '#1a2a50', '#2c4068', '#486084', '#7890a8'];
    [[20, 76], [100, 68], [150, 86], [300, 72], [60, 98], [200, 100], [270, 96]].forEach(([x, y], i) => peak(x, y, 146, 0.9, c, { light: x < 236 ? 1 : -1, snow: y < 80 ? 14 : 5, haze: '#24365c', seed: i * 5 + 3 }));
    goldenTree(236, 138, 0.68);
  });
  const restFront = layer(() => {
    const far = ['#0c1428', '#122038', '#1c3044', '#304850', '#64685c'];
    ground(320, (x) => 131 + Math.sin(x / 27) * 3, far, 0.5);
    for (let i = 0; i < 80; i++) { const x = noise(i + 3) * 320; if (Math.abs(x - 236) > 18) pine(x, 135 + i * 0.12, 11 + noise(i) * 10, far, 1); }
    const s = ['#12142a', '#20233c', '#363a52', '#565868', '#8c7c70', '#d0a878'];
    bricks(6, 62, 14, 92, s, 0.4, 1); bricks(66, 74, 12, 80, s, 0.4, -1); // gerbang runtuh
    for (let y = 44; y < 76; y++) for (let x = 6; x < 78; x++) { const d = Math.hypot((x - 42) / 36, (y - 76) / 32); if (d < 1 && d > 0.68 && !(x > 50 && x < 60 + (y % 5))) dot(x, y, s, 0.5 + (1 - d) * 0.6 - (Math.floor(Math.atan2(y - 76, x - 42) * 9) % 2 ? 0.14 : 0)); }
    column(284, 96, 152, 12, s, { light: -1, broken: true }); column(306, 72, 154, 12, s, { light: -1 });
    ground(320, (x) => 148 + Math.sin(x / 23) * 1.5, ['#0c1420', '#14242c', '#203a34', '#3c5238', '#7c7440', '#c8a050'], 0.42);
    [[104, 152, 9, 6], [214, 156, 11, 6], [60, 170, 14, 8], [260, 174, 12, 7]].forEach(([x, y, a, b]) => blob(x, y, a, b, s, { sx: (160 - x) / 90, rough: 0.3 }));
  });
  function quizScene() {
    restBack(); stars(70, 90);
    glow(236, 92, 60, 0.28 + Math.sin(t / 40) * 0.08, '#c07828');
    restFront();
    const f = Math.sin(t / 9) * 0.06;
    glow(168, 150, 70, 0.3 + f, '#b06820'); glow(168, 148, 20, 0.7 + f, '#ffc860');
    for (let j = -11; j <= 4; j++) { const w = j < -5 ? 0 : j < 0 ? 1 : 2; rect(168 - w, 152 + j, w * 2 + 1, 1, j < -7 ? '#ffd45c' : '#fffce0'); }
    for (let i = 0; i < 26; i++) { // bara cahaya yang naik
      const u = (noise(i) + t / (90 + noise(i + 4) * 90)) % 1;
      rect(168 + (noise(i + 8) - 0.5) * 22 * (1 - u * 0.6) + Math.sin(t / 14 + i) * 2, 154 - u * 46, 1, u < 0.4 ? 2 : 1, u < 0.35 ? '#fffce0' : u < 0.7 ? '#ffd45c' : '#c87a28');
    }
    ctx.globalAlpha = 0.4; rect(121, 159, 22, 2, '#0b0a14'); ctx.globalAlpha = 1;
    sprite('tarnished', 116, 112);
  }

  // Teks tiap slide ada di js/lang/*.js, urutannya harus sama.
  CHAPTERS[0].slides = [
    { scene: titleScene },
    { scene: mapScene, choices: REGIONS },
    { scene: ringScene },
    { scene: whoScene, choices: WHO },
    { scene: returnScene },
    { scene: quizScene, answers: [1, 0, 2, 1, 2] },
  ];
}
