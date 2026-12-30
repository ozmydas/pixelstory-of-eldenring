// Chapter 5. Simbol dan desain orisinal. Dimuat setelah Chapter 0 (peta) dan 4 (briar, stick, mist).
{
  const ease = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
  const shadow = (x, y, w) => { ctx.globalAlpha = 0.4; rect(x, y, w, 2, '#0b0a14'); ctx.globalAlpha = 1; };

  /* ---------- keluar dari gua ---------- */
  const vista = layer(() => {
    sky(RAMP.dawn, 122, 226, 92, 0.4);
    [[112, 44, 90, 5], [250, 26, 100, 29]].forEach(([x, y, w, s]) => cloud(x, y, w, ['#6c749c', '#9094b4', '#c0b4c0', '#ecd0bc', '#ffe8c4', '#fff8e4'], s));
    const far = ['#4c5884', '#64709a', '#8c90ac', '#bcb0b8', '#ecd0bc'];
    [[96, 78], [140, 66], [186, 84], [272, 72], [308, 82]].forEach(([x, y], i) => peak(x, y, 126, 1, far, { snow: y < 76 ? 12 : 4, haze: '#a8a4b8', seed: i * 9 + 4, light: x < 226 ? 1 : -1 }));
    goldenTree(226, 126, 0.72);
    const mid = ['#22384a', '#2c4a50', '#446458', '#708464', '#a8a878'];
    castle([[120, 9, 16], [129, 7, 25, 1], [137, 14, 12], [152, 7, 21, 1]], 128, ['#3c4860', '#566074', '#807c80', '#c0ac9c'], 1);
    ground(320, (x) => 124 + Math.sin(x / 29) * 3, mid, 0.62);
    for (let i = 0; i < 80; i++) pine(noise(i + 71) * 320, 130 + i * 0.16, 9 + noise(i) * 8, ['#1a2e3c', '#223e44', '#34584c', '#587454', '#98986c']);
    ground(320, (x) => 145 + Math.sin(x / 41 + 1) * 3, RAMP.grass, 0.66);
    [[196, 146, 10], [214, 156, 9], [292, 150, 11]].forEach(([x, y, w], i) => column(x, y - 34 - i * 8, y + 2, w, RAMP.stone, { light: 1, broken: i < 2 }));
    for (let i = 0; i < 60; i++) rect(100 + noise(i + 61) * 220, 150 + noise(i + 4) * 28, 2, 2, i % 3 ? '#ffd45c' : '#f4ecd0');
  });
  const caveMouth = layer(() => {
    const c = ['#07070f', '#10101e', '#1e1c30', '#363044', '#5c4c58', '#987860', '#e0b888'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const d = Math.hypot((x - 196) / 140, (y - 92) / 92) + (fbm(x, y, 32) - 0.5) * 0.34, floor = y - 151 - Math.sin(x / 14) * 1.4 - Math.max(0, x - 128) * 0.55;
      if (floor >= 0 && x < 200) dot(x, y, c, (floor < 2 ? 0.86 : 0.5 - floor / 60) + (fbm(x, y * 2, 16) - 0.5) * 0.5 - Math.max(0, 70 - x) / 130);
      else if (d > 1) dot(x, y, c, 0.62 - (d - 1) * 2.4 + (fbm(x, y, 16) - 0.5) * 0.55 - (Math.abs(fbm(x + 40, y * 0.6, 32) - 0.5) < 0.012 ? 0.2 : 0));
    }
    for (let i = 0; i < 20; i++) { const x0 = 66 + i * 12 + noise(i) * 8, y0 = 2 + Math.pow((x0 - 196) / 140, 2) * 60, len = 10 + noise(i + 5) * 20; for (let j = 0; j < len; j++) dot(x0 + Math.sin(j / 6 + i) * 2, y0 + j, RAMP.pine, 0.3 + j / len * 0.5 + (j % 4 === 0 ? 0.3 : 0)); } // tanaman gantung
  });
  const veils = [mist(66, 60, '#d8ccd0', 0.75), mist(96, 60, '#ecdcd0', 0.7), mist(40, 70, '#b8b4c8', 0.6)];
  function caveScene() {
    vista();
    glow(226, 84, 80, 0.24 + Math.sin(t / 40) * 0.05, '#c88030');
    const thick = 0.5 - Math.cos(t / 230) * 0.5; // t = 0: kabut sudah menipis
    veils.forEach((v, k) => { ctx.globalAlpha = 0.16 + thick * 0.7; scroll(v, k * 210 + t * (0.1 + k * 0.09)); });
    ctx.globalAlpha = 1;
    leaves();
    caveMouth();
    glow(150, 150, 60, 0.18, '#c09060');
    for (let i = 0; i < 26; i++) { const u = (i / 26 + t / 420) % 1; rect(126 + u * 74, 146 - Math.sin(u * 3.1) * 12 + Math.sin(t / 26 + u * 8) * 2, u > 0.5 ? 2 : 1, 1, u > 0.6 ? '#fffce0' : '#ffd45c'); } // petunjuk Grace
    shadow(91, 151, 24); sprite('tarnished', 86, 105);
  }

  /* ---------- api unggun ---------- */
  const FX = 172, FY = 146;
  const camp = layer(() => {
    sky(RAMP.night, 140, 172, 150, 0.3);
    const c = ['#0a1022', '#101a30', '#182840', '#243a50', '#3c5464'];
    goldenTree(282, 122, 0.42);
    ground(320, (x) => 118 + Math.sin(x / 30) * 3, c, 0.4);
    for (let i = 0; i < 60; i++) pine(noise(i + 13) * 320, 124 + i * 0.18, 20 + noise(i) * 26, c, noise(i + 13) * 320 < FX ? 1 : -1);
    const g = ['#0a1018', '#14202a', '#243430', '#445038', '#84743c', '#d09c4c'];
    ground(320, (x) => 136 + Math.sin(x / 26) * 1.5, g, 0.3);
    for (let y = 134; y < 180; y++) for (let x = 60; x < 290; x++) { const d = Math.hypot((x - FX) / 105, (y - FY) / 27) + (fbm(x, y * 2, 16) - 0.5) * 0.5; if (d < 1) dot(x, y, ['#2c2420', '#4c3828', '#785434', '#ac7c44', '#e0b068'], 0.86 - d * 0.75 + (smooth(x, y * 2, 4) - 0.5) * 0.3); }
    for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 - 1.571, b = i % 2 ? a : -3.1416 - a; blob(FX + Math.cos(b) * 19, FY + 3 + Math.sin(b) * 7, 5, 4, RAMP.stone, { sx: -Math.cos(b), sy: Math.sin(b) > 0 ? -0.9 : 0.6, rough: 0.2 }); }
    [[-13, 3, 11, -3], [12, 4, -11, -2], [-8, -2, 9, 5]].forEach(([a, b, d, e]) => stick(FX + a, FY + b, FX + d, FY + e, 4, ['#1c0e10', '#4c2818', '#8c4c24', '#e08838']));
    [[36, 150, 14, 9], [292, 156, 16, 10], [62, 172, 10, 6]].forEach(([x, y, a, b]) => blob(x, y, a, b, RAMP.stone, { sx: x < FX ? 0.8 : -0.8, sy: -0.3, rough: 0.3 }));
  });
  // Hanya jubah bertudung tanpa wajah; ditembus lubang dither supaya tampak samar.
  const cloak = layer(() => {
    const c = ['#101828', '#24344c', '#446078', '#7898a8', '#c0d8d8'];
    for (let y = 0; y < 62; y++) for (let x = 0; x < 48; x++) {
      const w = y < 15 ? Math.sqrt(Math.max(0.01, 1 - ((y - 11) / 11) ** 2)) * 9.5 : 8.5 + Math.pow((y - 15) / 46, 0.62) * 12, u = (x - 24 + (y < 15 ? 1 : 0)) / w;
      if (Math.abs(u) > 1 || (y > 44 && (y - 44) / 22 > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16)) continue;
      const face = Math.hypot((x - 20) / 5.5, (y - 12) / 6.5) < 1;
      dot(x, y, c, face ? 0.02 : 0.62 - u * 0.42 + Math.sin(u * 7 + y / 16) * 0.16 - (y > 15 && y < 19 ? 0.25 : 0) + (Math.hypot((x - 20) / 5.5, (y - 12) / 6.5) < 1.25 && y < 18 ? 0.3 : 0));
    }
  }, 48, 62);
  const PACT = [{ id: 'ch5-accept', crop: [FX - 32, FY - 34, 64, 52] }, { id: 'ch5-ask', crop: [212, 78, 48, 68] }];
  function campScene({ picked }) {
    camp(); stars(60, 80);
    const f = Math.sin(t / 6) + Math.sin(t / 3.7) * 0.6;
    glow(282, 92, 36, 0.24, '#c07828');
    glow(FX, FY - 8, 110, 0.42 + f * 0.03, '#a05020');
    ctx.globalAlpha = (picked === 1 ? 0.92 : picked === 0 ? 0.62 : 0.5) + Math.sin(t / 32) * 0.08; cloak(212, 82 + Math.sin(t / 38) * 1.5); ctx.globalAlpha = 1;
    if (picked === 1) glow(236, 106, 40, 0.3, '#406890');
    const STEPS = 20, lead = t / 13; // jejak menyala bergiliran mengitari api
    const prints = Array.from({ length: STEPS }, (_, k) => { const a = k / STEPS * 6.283, age = (((lead - k) % STEPS) + STEPS) % STEPS; return { x: FX + Math.cos(a) * (76 + (k % 2) * 7), y: FY + 5 + Math.sin(a) * (21 + (k % 2) * 3), on: Math.max(picked === 0 ? 0.55 : 0.12, 1 - age / 13) }; });
    prints.forEach(({ x, y, on }) => {
      glow(x, y, 9, on * 0.6, '#40a0c0');
      ctx.globalAlpha = on; for (const [i, j, w] of [[-2, -2, 4], [-3, -1, 2], [2, -1, 2], [-3, 0, 2], [2, 0, 2], [-2, 1, 1], [2, 1, 1]]) rect(x + i, y + j, w, 1, '#c8fcff'); ctx.globalAlpha = 1;
    });
    [['#c83c18', 11, 30], ['#f08030', 8, 24], ['#ffd45c', 5, 17], ['#fffce0', 2.5, 9]].forEach(([c, w, h], n) => {
      for (let j = 0; j < h; j++) { const u = j / h, q = w * Math.pow(1 - u, 0.8) * (0.8 + Math.sin(j / 3 - t / 5 + n) * 0.22); rect(FX - q + Math.sin(j / 6 - t / 8) * 4 * u, FY + 1 - j, Math.ceil(q * 2), 1, c); }
    });
    for (let i = 0; i < 24; i++) { const u = (noise(i) + t / (80 + noise(i + 4) * 80)) % 1; rect(FX + (noise(i + 8) - 0.5) * 26 + Math.sin(t / 13 + i) * 4 * u, FY - 14 - u * 84, 1, 1, picked === 0 ? '#c8fcff' : u < 0.5 ? '#ffd45c' : '#c85c28'); }
    if (picked === 0) for (let i = 0; i < 22; i++) { const u = (i / 22 + t / 240) % 1; rect(232 - u * 122, 112 - Math.sin(u * 3.1416) * 34 + u * 12, 2, 1, i % 3 ? '#ffd45c' : '#fffce0'); } // kekuatan yang diberikan
    shadow(79, 157, 24); sprite('tarnished', 74, 111);
  }

  /* ---------- meja bundar dari atas ---------- */
  const MX = 160, MY = 90;
  const holdFloor = layer(() => {
    const s = ['#12101e', '#1e1a2c', '#302a3c', '#48404c', '#6c5e60'], rug = ['#240a18', '#481424', '#742430', '#a03c38', '#d07850'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const r = Math.hypot(x - MX, y - MY), row = Math.floor(y / 22), u = x + (row % 2) * 19, seam = y % 22 === 0 || u % 38 === 0, a = Math.atan2(y - MY, x - MX);
      if (r < 89 && r > 40) { const k = Math.abs(r - 83) < 1 || Math.abs(r - 78) < 1, zig = Math.abs(((a * 16 / 3.1416) % 1 + 1) % 1 - 0.5) * 8 + 64; dot(x, y, r > 86 ? RAMP.bark : k ? ['#94561e', '#e0a848'] : rug, r > 86 ? 0.6 : 0.62 - r / 260 + (Math.abs(r - zig - 3) < 1.2 ? 0.3 : 0) + (smooth(x, y, 4) - 0.5) * 0.35); }
      else dot(x, y, s, 0.62 - r / 330 + (noise(Math.floor(u / 38) * 7 + row * 13) - 0.5) * 0.2 + (fbm(x, y, 16) - 0.5) * 0.35 - (seam ? 0.3 : 0));
    }
  });
  const roundTable = layer(() => {
    ctx.globalAlpha = 0.45; blob(MX + 4, MY + 6, 58, 58, ['#0a0610', '#0a0610'], { rough: 0 }); ctx.globalAlpha = 1;
    const w = ['#24120e', '#442416', '#6c3c20', '#985c30', '#c88c4c', '#ecc07c'];
    for (let y = -57; y <= 57; y++) for (let x = -57; x <= 57; x++) {
      const r = Math.hypot(x, y); if (r > 57) continue;
      const plank = Math.floor((x + 57) / 13), grain = smooth(x * 2 + plank * 30, y * 0.22 + plank * 9, 4) - 0.5;
      if (r > 50) dot(MX + x, MY + y, r > 55 || r < 51.5 ? RAMP.bark : w, r > 55 ? 0.35 - (x + y) / 190 : r < 51.5 ? 0.7 : 0.42 - (x + y) / 200);
      else dot(MX + x, MY + y, w, 0.72 - r / 130 + grain * 0.4 + (noise(plank + 4) - 0.5) * 0.12 - ((x + 57) % 13 === 0 ? 0.28 : 0));
    }
    for (const [x, y, a] of [[-24, 12, 0.3], [18, -26, -0.5], [22, 22, 0.9]]) for (let j = -7; j <= 7; j++) for (let i = -10; i <= 10; i++) { // surat dan peta
      const p = MX + x + i * Math.cos(a) - j * Math.sin(a), q = MY + y + i * Math.sin(a) + j * Math.cos(a);
      for (const o of [0, 0.5]) dot(p + o, q + o, ['#94744c', '#bc9c68', '#e4cc94', '#f8ecc4'], (j % 3 === 0 && Math.abs(i) < 8 - (j & 1) * 3 ? 0.3 : 0.75) - (Math.abs(i) === 10 || Math.abs(j) === 7 ? 0.25 : 0));
    }
    blob(MX, MY, 13, 13, GOLD, { rough: 0, tex: 0.15 }); blob(MX, MY, 9, 9, GOLD, { rough: 0, tex: 0.1, sx: 0.5, sy: 0.7 }); // baki lilin
  });
  const GOLD = ['#4c2414', '#94561e', '#d09430', '#f4cc58', '#fff4b4'];
  // Kursi: [setengah lebar, dalam, tebal sandaran, warna, bentuk]. Semuanya sengaja berbeda.
  const SEATS = [
    [12, 11, 5, ['#1c0e14', '#44202c', '#7c3440', '#b85c50', '#e8a078'], 'square'], [8, 8, 0, ['#1c1410', '#4c3420', '#80603c', '#b89060', '#e0c090'], 'round'],
    [10, 9, 3, ['#101828', '#24385c', '#406090', '#7098c0', '#b0d4e8'], 'square'], [16, 6, 0, ['#1c1210', '#442a1c', '#70482c', '#a07448', '#cca070'], 'square'],
    [13, 13, 7, ['#38200c', '#74481c', '#b07c30', '#e0b050', '#fce8a0'], 'square'], [9, 9, 3, ['#14201c', '#28443c', '#4c7058', '#80a07c', '#bcd0a4'], 'round'],
    [7, 10, 4, ['#1c1a2c', '#3c3850', '#686478', '#9c98a0', '#d4ccc4'], 'square'], [11, 10, 2, ['#1c0c28', '#402050', '#6c4080', '#a070a8', '#d4acd0'], 'round'],
  ];
  const seat = SEATS.map(([w, d, back, ramp, kind], k) => layer(() => {
    const a = k / 8 * 6.283 + 0.2, c = Math.cos(a), s = Math.sin(a);
    for (let y = -24; y < 24; y++) for (let x = -24; x < 24; x++) {
      const out = x * c + y * s, side = -x * s + y * c; // out = menjauhi meja
      const inSeat = kind === 'round' ? Math.hypot(side / w, out / d) < 1 : Math.abs(side) < w && Math.abs(out) < d;
      const inBack = back && Math.abs(side) < w + 1 && out > d - 2 && out < d + back, arm = kind === 'square' && back > 3 && Math.abs(side) > w - 3 && inSeat;
      if (!inSeat && !inBack) continue;
      const cushion = inSeat && !arm && (kind === 'round' ? Math.hypot(side / w, out / d) < 0.72 : Math.abs(side) < w - 3.5 && Math.abs(out) < d - 2.5);
      dot(24 + x, 24 + y, ramp, (inBack ? 0.82 : arm ? 0.7 : cushion ? 0.55 : 0.26) - (x + y) / 80 + (smooth(x + 40, y + 40, 4) - 0.5) * 0.25);
    }
  }, 48, 48));
  const cup = layer(() => {
    ctx.globalAlpha = 0.45; blob(8, 9, 5.5, 5, ['#0a0610', '#0a0610'], { rough: 0 }); ctx.globalAlpha = 1;
    blob(6, 6, 5, 5, ['#34384e', '#6c7488', '#a8b0c0', '#f0f8ff'], { rough: 0, tex: 0 }); blob(6, 6, 3.2, 3.2, ['#2c0a18', '#741830', '#b03848'], { rough: 0, tex: 0.2, sx: 0.5, sy: 0.6 });
  }, 16, 16);
  function holdScene() {
    holdFloor();
    glow(MX, MY, 100, 0.3 + Math.sin(t / 9) * 0.02, '#905020');
    const step = (k) => { const c = t / 210 + k * 0.37, n = Math.floor(c); return [n, ease((c - n) * 2.6)]; };
    seat.forEach((draw, k) => { // kursi ikut bergeser saat orang datang dan pergi
      const [n, f] = step(k), at = (i) => (noise(i * 3 + k * 11) > 0.55 ? 6 : 0), a = k / 8 * 6.283 + 0.2, r = 66 + at(n) + (at(n + 1) - at(n)) * f;
      ctx.globalAlpha = 0.35; rect(MX + Math.cos(a) * r - 9, MY + Math.sin(a) * r - 5, 22, 18, '#0a0610'); ctx.globalAlpha = 1;
      draw(MX + Math.cos(a) * r - 24, MY + Math.sin(a) * r - 24);
    });
    roundTable();
    for (let k = 0; k < 6; k++) {
      const [n, f] = step(k * 1.7), at = (i) => k * 1.047 + (noise(i * 5 + k * 17) - 0.5) * 0.7, a = at(n) + (at(n + 1) - at(n)) * f, r = 41;
      const x = MX + Math.cos(a) * r, y = MY + Math.sin(a) * r;
      if (f > 0 && f < 1) for (let i = 1; i < 7; i++) { const b = a - Math.sign(at(n + 1) - at(n)) * i * 0.045; ctx.globalAlpha = 0.3 * (1 - i / 7); rect(MX + Math.cos(b) * r - 2, MY + Math.sin(b) * r - 2, 4, 4, '#ecc07c'); }
      ctx.globalAlpha = 1; cup(x - 6, y - 6);
    }
    [[-4, -2, 0], [4, -3, 2], [0, 4, 4]].forEach(([x, y, p]) => { const f = Math.sin(t / 6 + p); blobDot(MX + x, MY + y, 2, '#f0dcac'); glow(MX + x, MY + y, 16, 0.5 + f * 0.08, '#ffb850'); rect(MX + x, MY + y - (f > 0), 1, 2, '#ffffff'); });
  }
  const blobDot = (x, y, r, c) => { for (let j = -r; j <= r; j++) { const q = Math.round(Math.sqrt(r * r - j * j)); rect(x - q, y + j, q * 2 + 1, 1, c); } };

  /* ---------- peta rute: memakai peta Chapter 0 ---------- */
  const ROUTES = [
    { id: 'ch5-stormveil', x: 138, y: 118 },
    { id: 'ch5-raya-lucaria', x: 104, y: 98 },
    { id: 'ch5-caelid', x: 228, y: 122 },
    { id: 'ch5-volcano', x: 92, y: 50 },
    { id: 'ch5-moon', x: 76, y: 84 },
  ];
  ROUTES.forEach((r) => { r.crop = [r.x - 32, r.y - 22, 64, 40]; });

  // Rute Ranni turun ke sini: gambaran orisinal kota bawah tanah berlangit bintang.
  const nokron = layer(() => {
    const cave = ['#05060f', '#0b1024', '#141e3c', '#22345a', '#38547c', '#6c8cac', '#b4d0dc'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, cave, 0.46 - Math.hypot(x - 160, (y - 70) * 1.3) / 420 + (fbm(x, y, 64) - 0.5) * 0.45);
    stars(150, 92);
    glow(214, 40, 34, 0.7, '#8cc0e8'); blob(214, 40, 9, 9, ['#6c8cac', '#b4d0dc', '#e8f4f8', '#ffffff'], { rough: 0 });
    for (let x = 0; x < 320; x++) rect(x, 0, 1, 6 + smooth(x, 3, 32) * 14 + Math.pow(smooth(x, 40, 8), 3) * 26, '#05060f'); // stalaktit
    const far = ['#1a2644', '#26385c', '#3c5478', '#587498'];
    for (let i = 0; i < 12; i++) column(8 + i * 27 + noise(i) * 10, 96 - noise(i + 3) * 40, 134, 7 + noise(i + 7) * 6, far, { broken: i % 3 === 0 });
    const stone = ['#141c30', '#24324c', '#3c5068', '#64808c', '#a4bcb8', '#e0ecd8'];
    castle([[34, 14, 36], [52, 10, 54, 1], [66, 22, 28], [232, 18, 30], [254, 11, 62, 1], [268, 24, 38]], 140, ['#1c2842', '#30425e', '#546c80', '#94acac'], 1);
    for (let x = 92; x < 228; x += 34) { column(x, 112, 146, 9, stone, {}); }
    bricks(86, 106, 146, 7, stone, 0.62);
    [[14, 44, 160], [298, 58, 156], [120, 74, 108]].forEach(([x, top, base]) => column(x, top, base, 12, stone, { broken: true }));
    for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, cave, 0.3 - (y - 140) / 190 + (Math.abs(fbm(x, y * 6, 16) - 0.5) < 0.04 ? 0.34 : 0));
    for (let i = 0; i < 46; i++) { const x = 40 + noise(i + 11) * 240, y = 92 + noise(i + 23) * 50; rect(x, y, 1, 2, i % 3 ? '#ffd45c' : '#a8e8e0'); }
  });
  const MOON = ROUTES.findIndex((r) => r.id === 'ch5-moon');
  let route = null, leftAt = 0, trip = 0;
  function routeScene(view) {
    const { picked } = view;
    if (picked !== route) {
      const from = ROUTES[route] ?? { x: 146, y: 128 }, to = ROUTES[picked] ?? from;
      trip = reduced ? 0 : Math.hypot(to.x - from.x, to.y - from.y) / 1.2;
      route = picked; leftAt = t;
    }
    // Rute Ranni: setelah ksatria tiba, pandangan turun menembus tanah.
    const down = picked === MOON ? ease((t - leftAt - trip - 45) / (reduced ? 1 : 70)) : 0;
    view.under = down > 0;
    if (down === 1) {
      nokron();
      for (let i = 0; i < 14; i++) glow(40 + noise(i + 11) * 240, 92 + noise(i + 23) * 50, 5, 0.3 + Math.sin(t / 14 + i) * 0.25, '#e0c060');
      return;
    }
    ctx.save();
    ctx.translate(0, -Math.round(down * 180));
    CHAPTERS[0].slides[1].scene({ picked: null, goal: ROUTES[picked] });
    ROUTES.forEach(({ x, y }, k) => {
      if (k === picked) return;
      const p = Math.sin(t / 20 + k) * 0.15;
      glow(x, y, 9, 0.6 + p, '#e0a040'); rect(x - 2, y, 5, 1, '#fffce0'); rect(x, y - 2, 1, 5, '#fffce0');
    });
    if (picked !== null && t - leftAt >= trip) {
    const { x, y } = ROUTES[picked], drop = reduced ? 0 : Math.max(0, 8 - (t - leftAt - trip)) * 3, fx = x + 11, fy = y - 21 - drop;
    rect(fx - 1, fy, 3, 23, '#1c0e12'); rect(fx, fy, 1, 22, '#e8c890'); rect(fx - 1, fy - 2, 3, 3, '#ffd45c');
    for (let i = 0; i < 15; i++) { const w = Math.sin(i / 3 - t / 9) * 1.4 * (i / 15), h = 10 - (i > 10 ? (i - 10) * 1.6 : 0); rect(fx + 1 + i, fy + 1 + w, 1, h + 1, '#380c20'); rect(fx + 1 + i, fy + 1 + w, 1, h, i % 6 < 3 ? '#d43c44' : '#b02c38'); if (i > 3 && i < 9) rect(fx + 1 + i, fy + 5 + w, 1, 2, '#ffe48c'); }
    }
    ctx.restore();
    if (down > 0) nokron(0, 180 - Math.round(down * 180));
  }

  /* ---------- topeng di anak tangga ---------- */
  const PX = 150, PY = 116;
  const leafAt = (x, y, k, v = 0.6) => { const a = noise(k) * 6.283, len = 3 + noise(k + 1) * 3; for (let i = -len; i <= len; i++) { const w = (1 - Math.abs(i) / len) * 2.2; for (let q = -w; q <= w; q++) dot(x + Math.cos(a) * i - Math.sin(a) * q, y + (Math.sin(a) * i + Math.cos(a) * q) * 0.65, RAMP.leaf, v - q * 0.12 + (noise(k + 2) - 0.5) * 0.4 + (Math.abs(q) < 0.6 ? 0.12 : 0)); } };
  const stairs = layer(() => {
    const s = ['#241a20', '#40302c', '#6c5038', '#a07c4c', '#d4b070', '#f8e4a8'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, s, 0.2 + Math.max(0, 1 - Math.hypot((x - 170) / 1.2, y - 6) / 130) * 0.7 + (fbm(x, y, 32) - 0.5) * 0.25);
    [[18, 22], [52, 16], [252, 16], [284, 22]].forEach(([x, w], i) => column(x, i % 3 ? 4 : -12, i % 3 ? 48 : 62, w, s, { light: x < 170 ? 1 : -1 }));
    let y = 38;
    for (let k = 0; k < 6; k++) { // tiap undakan: permukaan lalu sisi tegak
      const top = 8 + k * 3.4, rise = 8 + k * 1.8, half = 92 + k * 26;
      for (let j = 0; j < top + rise; j++) for (let x = Math.max(0, 170 - half); x < Math.min(320, 170 + half); x++) dot(x, y + j, s, (j < top ? 0.7 - j / top * 0.12 : 0.3 - (j - top) / 60) - Math.abs(x - 170) / 460 + (fbm(x, (y + j) * 2, 16) - 0.5) * 0.35 + (Math.abs(j - top) < 1 ? 0.25 : 0) - ((x + k * 37) % 74 === 0 ? 0.2 : 0));
      for (let i = 0; i < 26 + k * 12; i++) { const u = noise(i + k * 50); leafAt(170 + (u - 0.5) * 2 * half, y + 2 + noise(i + k * 31) * (top + (i % 5 === 0 ? rise : 0)), i * 3 + k * 70, 0.45); }
      y += Math.round(top + rise);
    }
    ctx.globalAlpha = 0.4; stick(74, 143, 236, 101, 7, ['#140a10', '#140a10']); ctx.globalAlpha = 1;
    for (let i = 0; i < 82; i++) { const u = i / 82, x = 72 + u * 162, y0 = 138 - u * 42 + Math.sin(u * 13) * 2.5, w = 3.4 - u * 0.8 + (i % 19 < 3 ? 1.4 : 0); for (let q = -w; q <= w; q += 0.5) for (const o of [0, 1]) dot(x + o, y0 + q, ['#1c1014', '#44281c', '#74482c', '#ac7844', '#dcac70'], 0.6 - q / w * 0.4 + (noise(i) - 0.5) * 0.25); } // tongkat bengkok
    blob(236, 94, 9, 7, ['#1c1014', '#44281c', '#74482c', '#ac7844', '#dcac70'], { rough: 0.4 });
  });
  const TURN = 9;
  const mask = Array.from({ length: TURN }, (_, n) => layer(() => { // topeng polos, dua celah mata
    const a = -0.12 - n / (TURN - 1) * 0.7, c = Math.cos(a), s = Math.sin(a), bone = ['#3c3034', '#6c5c58', '#a4948c', '#d8ccb8', '#f8f0dc', '#ffffff'];
    for (let y = -34; y < 34; y++) for (let x = -34; x < 34; x++) {
      const u = (x * c + y * s) / 21, v = (-x * s + y * c) / 27, w = v > 0 ? 1 - v * 0.3 : 1, d = Math.hypot(u / w, v);
      if (d > 1) continue;
      const eye = Math.abs(Math.abs(u) - 0.42) < 0.23 && Math.abs(v + 0.12 + Math.abs(u) * 0.12) < 0.055, nose = Math.abs(u) < 0.09 && v > -0.12 && v < 0.3;
      dot(34 + x, 34 + y, bone, eye ? 0 : d > 0.94 ? 0.12 : 0.8 - (x * 0.7 + y * 0.9) / 62 + (nose ? (u < 0 ? 0.15 : -0.2) : 0) - (Math.abs(v - 0.55) < 0.02 && Math.abs(u) < 0.2 ? 0.3 : 0) - (v < -0.3 && Math.abs(u - 0.3 - Math.sin(v * 14) * 0.05) < 0.03 ? 0.35 : 0) + (smooth(x + 60, y + 60, 8) - 0.5) * 0.12);
    }
  }, 68, 68));
  const beneath = layer(() => { // lingkar mahkota tipis dan tanduk yang dipotong
    ctx.globalAlpha = 0.4; blob(PX + 3, PY + 5, 27, 13, ['#140a10', '#140a10'], { rough: 0 }); ctx.globalAlpha = 1;
    for (let k = 0; k < 90; k++) { const a = k / 90 * 6.283, x = PX + Math.cos(a) * 21, y = PY + 2 + Math.sin(a) * 9; for (let j = 0; j < 4; j++) dot(x, y - j, GOLD, 0.6 - Math.cos(a + 0.6) * 0.3 - (j === 0 ? 0.3 : 0)); }
    for (const sgn of [-1, 1]) for (let i = 0; i < 46; i++) { const u = i / 46, b = 0.2 + u * 2, x = PX + sgn * (6 + Math.sin(b) * 15), y = PY + 4 - u * 25 + Math.cos(b) * 5, w = 6 * (1 - u * 0.72); for (let q = -w; q <= w; q += 0.5) dot(x + q, y, ['#241820', '#4c3838', '#84685c', '#bc9c80', '#ecd8b4'], 0.55 - q / w * 0.35 - (i % 6 === 0 ? 0.25 : 0) + (i < 3 ? 0.4 : 0)); }
  });
  const drift = Array.from({ length: 8 }, (_, g) => layer(() => { for (let i = 0; i < 9; i++) leafAt(PX + (noise(g * 20 + i) - 0.5) * 76, PY + 4 + (noise(g * 20 + i + 200) - 0.5) * 50, g * 90 + i * 3 + 7, 0.62); }));
  function maskScene({ actedAt }) {
    const e = actedAt === null ? 0 : reduced ? 1 : ease((t - actedAt) / 60);
    stairs();
    glow(170, 10, 110, 0.3 + Math.sin(t / 44) * 0.04, '#b88030');
    if (e) { beneath(); glow(PX, PY - 4, 40, e * 0.35, '#d09030'); }
    ctx.globalAlpha = 0.4; blob4(PX - e * 62 + 4, PY + 20 + e * 12); ctx.globalAlpha = 1;
    mask[Math.round(e * (TURN - 1))](PX - 34 - e * 62, PY - 34 + e * 10 - Math.sin(e * 3.1416) * 12);
    const c = (t + 700) % 1500, cover = c / 150, fade = clamp((1500 - c) / 60); // daun menumpuk, lalu tersapu
    ctx.globalAlpha = fade * (1 - e * 0.85); drift.forEach((d, g) => { if (g < cover) d(); }); ctx.globalAlpha = 1;
    for (let i = 0; i < 24; i++) { const y = (noise(i) * 190 + t * (0.25 + noise(i + 3) * 0.3)) % 190 - 5, f = Math.sin(t / 14 + i * 2), x = noise(i + 50) * 320 + Math.sin(t / 36 + i) * 12; rect(x - 2, y, f > 0 ? 5 : 3, f > 0.5 ? 1 : 2, f > 0 ? '#ffeea0' : '#eca838'); rect(x - 1, y + 1, 2, 1, '#c87a28'); }
  }
  const blob4 = (x, y) => { for (let j = -5; j <= 5; j++) { const q = 22 * Math.sqrt(1 - j * j / 30); rect(x - q, y + j, q * 2, 1, '#140a10'); } };

  /* ---------- dinding duri ---------- */
  const SPINE = ['#1c0c10', '#4c2414', '#8c5420', '#cc9034', '#f8d468', '#fffce0'];
  const gate = layer(() => {
    const w = ['#140a12', '#2c161a', '#502c20', '#845028', '#c08838', '#f0c860', '#fff4b8'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 204) / 1.05, (y - 84) * 0.8), slit = Math.abs(x - 204 + Math.sin(y / 15) * 3) < 17 - Math.pow((y - 84) / 32, 2) * 2; dot(x, y, w, slit ? 1 - Math.abs(x - 204) / 90 : 0.62 - d / 210 + (smooth(x * 2.4 + Math.sin(y / 13) * 8, y * 0.3, 8) - 0.5) * 0.6); }
  });
  const vine = (k, ramp, w, v, span) => { const y0 = -10 + noise(k + 3) * 200, dir = k % 2 ? 1 : -1; briar((u) => [dir > 0 ? 60 + u * span : 330 - u * span, y0 + Math.sin(u * 5 + k) * 26 + (90 - y0) * Math.sin(u * 3.1416) * 0.55], 260, w, ramp, { v }); };
  const wall = [layer(() => { for (let k = 0; k < 9; k++) vine(k, SPINE.slice(0, 4), 9, 0.42, 280); }), layer(() => { for (let k = 20; k < 30; k++) vine(k, SPINE.slice(0, 5), 8, 0.5, 270); })];
  const tighten = Array.from({ length: 10 }, (_, g) => layer(() => {
    for (let k = 0; k < 12; k++) { const a = k * 0.5236 + 0.2, dir = k % 2 ? 1 : -1; briar((u) => { const b = a + dir * u * 1.7, r = 118 - 108 * Math.pow(u, 0.8); return [204 + Math.cos(b) * r, 84 + Math.sin(b) * r * 0.82]; }, 170, 8, SPINE, { from: g / 10, to: (g + 1) / 10, v: 0.5 }); }
  }));
  const gauntlet = layer(() => {
    const m = ['#12121e', '#2c2e40', '#4c5064', '#7c8298', '#b4bccc', '#f0f8ff'], hide = ['#1c1014', '#402420', '#6c4430', '#a07048'];
    stick(-10, 176, 64, 116, 34, ['#22121a', '#3c2020', '#563026', '#744430']);
    stick(4, 164, 74, 107, 26, m);
    for (let k = 0; k < 4; k++) { const x = 18 + k * 15, y = 152.6 - k * 12.2; stick(x - 8, y - 10, x + 9, y + 11, 2, ['#12121e', '#2c2e40']); }
    stick(62, 96, 86, 124, 7, GOLD); // manset
    stick(76, 108, 92, 96, 20, hide);
    // jari kulit meruncing dengan pelat kecil di pangkalnya
    const finger = (x, y, a, len, bend, w) => { for (const [grow, ramp] of [[1.2, ['#12080c', '#12080c']], [0, hide]]) for (let i = 0; i <= len * 2; i++) { const u = i / len / 2, b = a + bend * u, q = w * (1 - u * 0.3) * Math.sqrt(Math.min(1, (1.04 - u) * 5)) / 2 + grow, px = x + Math.cos(b) * u * len, py = y + Math.sin(b) * u * len; for (let k = -q; k <= q; k += 0.5) dot(px - Math.sin(b) * k, py + Math.cos(b) * k, ramp, 0.72 - k / q * 0.42 - (Math.abs(u - 0.62) < 0.03 ? 0.35 : 0)); } stick(x + Math.cos(a) * len * 0.16, y + Math.sin(a) * len * 0.16, x + Math.cos(a) * len * 0.42, y + Math.sin(a) * len * 0.42, w - 3, m); };
    finger(98, 100, 0.2, 34, -0.3, 11); finger(102, 94, -0.1, 41, -0.2, 11); finger(101, 87, -0.34, 42, -0.14, 11); finger(97, 80, -0.6, 37, -0.06, 11);
    blob(96, 91, 17, 16, hide, { rough: 0.08, tex: 0.25 });
    finger(88, 86, -1.5, 27, 0.5, 11);
    blob(95, 92, 12, 11, m, { rough: 0.06, tex: 0.15 }); stick(88, 86, 104, 98, 1.5, ['#2c2e40', '#4c5064']); stick(84, 92, 99, 103, 1.5, ['#2c2e40', '#4c5064']);
  }, 170, 180);
  function gateScene({ actedAt }) {
    const age = actedAt === null ? -1 : reduced ? 300 : t - actedAt, close = age < 0 ? 0 : ease((age - 16) / 110);
    const shake = age < 0 || reduced ? 0 : Math.max(0, 1 - age / 90) * 3, sx = Math.sin(t * 1.3) * shake, sy = Math.cos(t * 1.7) * shake * 0.6;
    gate();
    glow(204, 84, 90, (0.55 + Math.sin(t / 34) * 0.05) * (1 - close * 0.8), '#e09830');
    wall[0](sx * 0.5, sy * 0.5); glow(204, 84, 60, 0.4 * (1 - close * 0.9), '#ffc860'); wall[1](sx, sy);
    tighten.forEach((d, g) => { if (g < 4 + close * 6) d(sx * (g % 2 ? 1 : -1), sy); }); // sebagian sudah menutup sejak awal
    if (close) { ctx.globalAlpha = close * 0.4; rect(0, 0, 320, 180, '#140810'); ctx.globalAlpha = 1; }
    glow(204, 84, 20, 0.7 - close * 0.45, '#fff0b0');
    const push = age < 0 ? Math.sin(t / 40) * 1.5 : 8 * ease(age / 12) - 5 * close + sx * 0.6;
    gauntlet(push - 4, 6 - push * 0.7);
    for (let i = 0; i < 26; i++) { const u = (noise(i) + t / (130 + noise(i + 4) * 120)) % 1; if (u < 1 - close * 0.6) rect(204 + (noise(i + 8) - 0.5) * 130, 60 + noise(i + 2) * 80 + u * 50, 1, 1, i % 3 ? '#ffd45c' : '#fffce0'); }
  }

  /* ---------- kuis: memunggungi pohon emas ---------- */
  const EX = 246, EY = 40;
  const crossroads = layer(() => {
    sky(['#141c40', '#24305c', '#3c4c7c', '#60709c', '#949cb8', '#ccc0c4', '#f4dcc0'], 138, 40, 110, 0.4);
    [[150, 38, 100, 9], [300, 74, 80, 27]].forEach(([x, y, w, s]) => cloud(x, y, w, ['#3c4c7c', '#54648c', '#7c88a8', '#a8acc0', '#d4ccd0'], s, -0.5));
    const c = ['#28345c', '#3c4c78', '#5c7098', '#8c9cb8', '#c4ccd8'];
    [[176, 84], [306, 66], [210, 70], [EX, EY + 2], [282, 84]].forEach(([x, y], i) => peak(x, y, 146, 0.8, c, { light: -1, snow: 40, haze: '#5c6c94', seed: i * 8 + 3 }));
    goldenTree(52, 146, 0.86);
    ground(320, (x) => 141 + Math.sin(x / 33) * 3, ['#1c2c3c', '#2c4448', '#4c6454', '#80905c', '#c0b468'], 0.55);
    for (let i = 0; i < 60; i++) { const x = 110 + noise(i + 21) * 210; pine(x, 144 + i * 0.14, 12 + noise(i) * 12, x > 220 ? ['#203048', '#34486c', '#6c84a4', '#b8c8dc', '#ffffff'] : ['#14242c', '#20383c', '#345448', '#58744c', '#94945c'], -1); }
    ground(320, (x) => 154 + Math.sin(x / 27) * 1.5, RAMP.grass, 0.55);
    for (let y = 150; y < 180; y++) for (let x = 150; x < 320; x++) if (((x - 236) / 90 + (fbm(x, y * 2.5, 32) - 0.5) * 2.2) * 5 > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16 && y > 154 + Math.sin(x / 27) * 1.5) dot(x, y, RAMP.snow, 0.6 + (fbm(x, y * 3, 16) - 0.5) * 0.8); // padang berubah jadi salju
    [[120, 172, 9, 5], [226, 164, 10, 6], [300, 172, 15, 9]].forEach(([x, y, a, b]) => blob(x, y, a, b, RAMP.stone, { sx: -0.4, rough: 0.3 }));
  });
  function turnScene() {
    crossroads();
    glow(52, 78, 80, 0.26 + Math.sin(t / 44) * 0.05, '#c08030');
    const f = Math.max(0.15, 0.6 + Math.sin(t / 17) * 0.3 + Math.sin(t / 6) * 0.12); // titik api di puncak
    glow(EX, EY, 34, 0.55 * f, '#e04818'); glow(EX, EY, 11, f, '#ffb050');
    rect(EX - 1, EY - 2, 3, 4, '#f07828'); rect(EX, EY - 4 + (f > 0.7 ? -1 : 0), 1, 5, '#fff0b0');
    for (let i = 0; i < 10; i++) { const u = (noise(i) + t / (150 + noise(i + 4) * 90)) % 1; rect(EX + Math.sin(t / 20 + i) * 3 + u * 16, EY - 4 - u * 30, 1, 1, u < 0.5 ? '#ffb050' : '#b04828'); }
    shadow(139, 161, 24); sprite('tarnished', 134, 115);
    for (let i = 0; i < 46; i++) { const x = (noise(i + 4) * 200 + 340 - t * (0.4 + noise(i) * 0.4) % 200) % 200 + 140, y = (noise(i + 44) * 180 + t * (0.3 + noise(i + 9) * 0.4)) % 180; if (x > 170 + noise(i) * 40) rect(x, y, 1 + (i % 5 === 0), 1, '#f0f4fc'); } // salju
    for (let i = 0; i < 12; i++) { const y = (noise(i) * 180 + t * 0.3) % 180; rect(noise(i + 50) * 130 + Math.sin(t / 34 + i) * 8, y, Math.sin(t / 12 + i) > 0 ? 2 : 1, 1, '#ffd45c'); }
  }

  // Teks tiap slide ada di js/lang/*-05.js, urutannya harus sama.
  CHAPTERS[5].theme = 'journey';
  CHAPTERS[5].slides = [
    { scene: caveScene },
    { scene: campScene, choices: PACT },
    { scene: holdScene },
    { scene: routeScene, choices: ROUTES },
    { scene: maskScene },
    { scene: gateScene },
    { scene: turnScene, answers: [2, 0, 1, 1, 2] },
  ];
}
