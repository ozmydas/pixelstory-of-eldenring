// Chapter 8 (DLC). Semua adegan memakai simbol dan desain orisinal.
{
  const done = 9999; // umur aksi saat gerak dikurangi: langsung ke keadaan akhir
  const since = (from) => (reduced ? done : t - from);
  function thread(x0, y0, x1, y1, sag, c, w = 1) {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) + sag);
    for (let i = 0; i <= n; i++) { const u = i / n; rect(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + Math.sin(u * 3.1416) * sag, w, 1, c); }
  }
  const motes = (n, x, y, w, h, c, speed = 1) => { // serpihan cahaya yang naik
    for (let i = 0; i < n; i++) {
      const u = (noise(i) + t * speed / (140 + noise(i + 4) * 160)) % 1;
      rect(x + (noise(i + 8) - 0.5) * w + Math.sin(t / 20 + i) * 3, y - u * h, 1, u < 0.4 ? 2 : 1, c);
    }
  };

  /* ---------- 1. kepompong; versi terbalik memakai pohon bayangan ---------- */
  const CX = 230, CY = 88;
  const ROOMS = [
    { wall: ['#08081a', '#101228', '#1c1c38', '#2e2a48', '#484058', '#6c5c68'], air: ['#241a3c', '#4c2c50', '#8c4c50', '#cc8450', '#f4c470'],
      husk: ['#3c3450', '#6c6078', '#a498a4', '#d4c8c4', '#f4ecdc', '#ffffff'], tree: {} },
    { wall: ['#5c5870', '#7c788c', '#9c98a8', '#bcb8c0', '#d8d4d4', '#f0ece4'], air: ['#e8ecec', '#ccd0dc', '#a8a8c4', '#8c84a8', '#746890'],
      husk: ['#0c0814', '#1c1428', '#30243c', '#4c3c58', '#745c7c', '#a88cac'],
      tree: { bark: ['#08060e', '#120e1a', '#201828', '#342838', '#4c3c50', '#6c586c'], leaf: ['#08060e', '#120c18', '#1e1626', '#302436', '#48384e', '#685270', '#8c7494'] } },
  ];
  const rooms = ROOMS.map(({ wall, air, husk, tree }) => layer(() => {
    const keep = { ...RAMP };
    sky(air, 150, 100, 110, 0.35);
    Object.assign(RAMP, tree); goldenTree(100, 146, 0.62); Object.assign(RAMP, keep);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const gap = Math.hypot((x - 100) / 78, (y - 88) / 74) + (fbm(x, y, 16) - 0.5) * 0.3; // lubang di dinding
      if (gap < 1 && y < 146) continue;
      const floor = y >= 146 + smooth(x, 5, 16) * 5;
      dot(x, y, wall, floor ? 0.5 - (y - 146) / 90 + (smooth(x * 0.5, y * 3, 8) - 0.5) * 0.4 : 0.3 + (fbm(x, y, 32) - 0.5) * 0.7 + (gap < 1.07 ? 0.35 : 0) - Math.max(0, x - 250) / 300);
    }
    for (let i = 0; i < 16; i++) thread(CX + (i - 8) * 9 + noise(i) * 8, 0, CX + (i - 7.5) * 2.4, CY - 34 + Math.abs(i - 7.5) * 1.4, -3, husk[i % 3 + 1], 1 + i % 2);
    for (let i = 0; i < 14; i++) thread(CX + (i - 6.5) * 2.6, CY + 34 - Math.abs(i - 6.5), CX + (i - 6.5) * 11, 150 + noise(i) * 12, 4, husk[i % 3 + 1], 1 + i % 2);
    for (let y = -48; y <= 48; y++) for (let x = -32; x <= 32; x++) {
      const v = y / 47, w = 29 * Math.sqrt(Math.max(0, 1 - v * v)) * (1 + v * 0.14), u = x / w;
      if (!(Math.abs(u) <= 1)) continue; // w = 0 di pucuk
      const wrap = Math.sin(y * 0.55 + x * 0.32 * Math.sin(y / 13) + smooth(x, y, 16) * 7); // lilitan benang
      dot(CX + x, CY + y, husk, 0.66 - u * 0.36 - v * 0.16 + wrap * 0.13 + (smooth(x + 40, y + 60, 4) - 0.5) * 0.2);
    }
    for (let j = -22; j < 24; j++) { const x = CX - 4 + Math.sin(j / 5) * 3 + (noise(j + 60) > 0.6), w = 3 * (1 - Math.abs(j) / 25); rect(x - w, CY + j, w * 2 + 1, 1, husk[0]); } // celah
  }));
  function cocoonScene({ actedAt }) {
    const age = actedAt === null ? -1 : since(actedAt), over = age > 10;
    rooms[+over]();
    const p = Math.sin(t / 34) * 0.08;
    if (!over) {
      glow(100, 80, 70, 0.22 + p, '#c08030'); glow(CX, CY, 74, 0.26 + p, '#8078b0');
      for (let j = -14; j < 16; j++) rect(CX - 4 + Math.sin(j / 5) * 3, CY + j, 1, 1, '#ffe8a8');
      glow(CX - 4, CY, 22, 0.6 + p, '#e0b060');
      motes(20, CX, 150, 90, 120, '#d4c8c4', 0.6);
    } else {
      for (let i = 0; i < 40; i++) { // abu gelap jatuh dari pohon bayangan
        const u = (noise(i) + t / (240 + noise(i + 4) * 200)) % 1;
        rect(20 + noise(i + 8) * 290 + Math.sin(t / 30 + i) * 6, u * 170, 1 + i % 2, 1, i % 3 ? '#201828' : '#6c586c');
      }
    }
    if (age >= 0 && age < 26 && !reduced) { ctx.globalAlpha = age < 10 ? age / 10 : 1 - (age - 10) / 16; rect(0, 0, 320, 180, '#ffffff'); ctx.globalAlpha = 1; }
  }

  /* ---------- 2. desa kosong penuh bunga ---------- */
  function hut(x, base, w, h) {
    const wall = ['#3c3040', '#645060', '#94787c', '#c0a494', '#e4ccac'], roof = ['#2c2434', '#4c3a48', '#70545c', '#98766c', '#c0a080'];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) dot(x + i, base - h + j, wall, 0.6 + (i / w - 0.5) * 0.5 + (smooth(x + i, j, 8) - 0.5) * 0.6 - (j < 4 ? 0.3 : 0));
    const H = h * 0.95;
    for (let j = 0; j < H; j++) { const q = (w / 2 + 6) * (0.12 + 0.88 * j / H); for (let i = -Math.floor(q); i <= q; i++) dot(x + w / 2 + i, base - h - H + j + 4 + Math.abs(i / q) * 2, roof, 0.5 + i / q * 0.32 + (noise(i * 3 + Math.floor(j / 4) * 7 + x) - 0.5) * 0.45 - (j % 5 === 4 ? 0.22 : 0)); }
    const d = w * 0.26; // pintu terbuka, di dalamnya gelap
    for (let j = 0; j < h * 0.62; j++) rect(x + w * 0.38, base - j, d, 1, j > h * 0.56 ? '#645060' : '#1c1626');
  }
  const village = layer(() => {
    sky(RAMP.dawn, 118, 232, 100, 0.4);
    cloud(72, 40, 110, ['#8288ac', '#b0a4b4', '#dcbcae', '#f8d8ac', '#fff0c8'], 9, 0.4);
    cloud(276, 26, 80, ['#8288ac', '#b0a4b4', '#dcbcae', '#f8d8ac', '#fff0c8'], 31, -0.4);
    [[30, 70], [96, 80], [170, 74], [262, 78], [312, 66]].forEach(([x, y], i) => peak(x, y, 118, 1.5, ['#5a6898', '#7078a0', '#8c88a8', '#b0a0ac', '#d4b8ac'], { light: x < 232 ? 1 : -1, haze: '#b0a4b4', seed: i * 7 + 2 }));
    const green = ['#24383c', '#345044', '#4c6c48', '#74904c', '#a8b464', '#dcd890'];
    ground(320, (x) => 108 + Math.sin(x / 40) * 4, green, 0.62);
    hut(132, 117, 24, 14); hut(172, 121, 30, 17); hut(84, 126, 38, 22); hut(276, 130, 42, 24);
    for (let y = 116; y < 180; y++) { // jalan tanah
      const k = (y - 116) / 64, mid = 164 + Math.sin(k * 4) * 20 - k * 26, w = 4 + k * k * 34;
      for (let x = Math.floor(mid - w); x < mid + w; x++) if (Math.abs(x - mid) < w - smooth(x, y, 4) * 5) dot(x, y, ['#5c4848', '#806450', '#a8845c', '#d0ac78', '#ecd09c'], 0.6 + (fbm(x, y * 3, 16) - 0.5) * 0.7);
    }
    goldenTree(236, 134, 0.42);
    const petals = [['#ffffff', '#e4d8e8'], ['#fff0b0', '#eca838'], ['#f4b8cc', '#c87898'], ['#c0b0ec', '#8878c0']];
    for (let i = 0; i < 620; i++) {
      const y = 116 + Math.pow(i / 620, 0.8) * 62, x = noise(i + 40) * 320, k = (y - 116) / 64, mid = 164 + Math.sin(k * 4) * 20 - k * 26;
      if (Math.abs(x - mid) < 5 + k * k * 33 || (y < 136 && Math.abs(x - 236) < 9)) continue;
      const [lit, dim] = petals[Math.floor(smooth(x, y, 32) * 3 + noise(i) * 1.6) % 4], r = k > 0.4 ? 1 : 0;
      rect(x, y + 1, 1, 2 + r, '#345044'); rect(x - r, y, 1 + r * 2, 1, dim); rect(x, y - r, 1, 1 + r, lit);
      if (r) rect(x, y, 1, 1, '#ffd45c');
    }
    const clay = ['#2c1c28', '#54343a', '#845048', '#b47c5c', '#dcac7c', '#f8dcac']; // tempayan retak
    ctx.globalAlpha = 0.35; blob(66, 164, 34, 6, ['#1c1626', '#1c1626'], { rough: 0.2 }); ctx.globalAlpha = 1;
    for (let y = 0; y < 52; y++) {
      const u = y / 52, w = y < 4 ? 15 : y < 9 ? 11 : 11 + Math.sin(Math.pow((y - 9) / 43, 0.7) * 2.75) * 14;
      for (let x = Math.floor(-w); x <= w; x++) {
        if (y < 14 - Math.abs(x - 9) * 1.4 + smooth(x, y, 4) * 3 && x > 2) continue; // bibirnya pecah
        dot(60 + x, 112 + y, clay, 0.72 - Math.abs(x / w - 0.35) * 0.5 - u * 0.15 + (smooth(x + 30, y, 8) - 0.5) * 0.35 - (y === 4 || y === 9 ? 0.3 : 0) - (y > 20 && y < 24 ? 0.15 : 0));
      }
    }
    [[69, 122, 1], [64, 130, -1], [71, 138, 1]].forEach(([x, y, s], n) => { for (let i = 0; i < 16 - n * 2; i++) rect(x + s * (i % 5) - i * 0.3, y + i, 2 - (i > 8), 1, '#1c1220'); });
    [[92, 162, 6, 4], [102, 168, 4, 3], [84, 169, 5, 3]].forEach(([x, y, a, b]) => blob(x, y, a, b, clay, { rough: 0.8, tex: 0.3 }));
  });
  function villageScene() {
    village();
    const p = Math.sin(t / 40) * 0.07;
    glow(236, 108, 70, 0.3 + p, '#d09030'); glow(236, 104, 34, 0.35 + p, '#f0c060');
    motes(24, 236, 136, 80, 70, '#fffce0');
    for (let i = 0; i < 22; i++) { // kelopak terbawa angin
      const x = (noise(i + 50) * 340 + t * (0.25 + noise(i) * 0.3)) % 340 - 10;
      rect(x, 90 + noise(i + 9) * 84 + Math.sin(t / 26 + i) * 5, Math.sin(t / 11 + i) > 0 ? 2 : 1, 1, i % 3 ? '#f8dce4' : '#ffffff');
    }
  }

  /* ---------- 3. lukisan dinding yang terbakar ---------- */
  const EYES = [
    { id: 'Mata Hornsent', crop: [54, 56, 64, 64] },
    { id: 'Mata pasukan Messmer', crop: [202, 56, 64, 64] },
    { id: 'Mata Marika', crop: [128, 36, 64, 80] },
  ];
  const mural = layer(() => {
    bricks(0, 0, 320, 180, ['#0c0810', '#1a1218', '#2c2024', '#443230', '#64483c'], 0.36, 0);
    const plaster = ['#5c3828', '#8c5c3c', '#b88858', '#d8b07c', '#ecd0a0'], INK = '#54201c', GOLD = '#d89838';
    for (let y = 16; y < 154; y++) for (let x = 28; x < 292; x++) {
      const edge = Math.min(x - 28, 291 - x, y - 16, 153 - y) - fbm(x, y, 32) * 26 + 6;
      if (edge < 0) continue; // sudah habis terbakar
      dot(x, y, edge < 4 ? ['#0c0608', '#1c0e0c', '#3c1c14'] : plaster, edge < 4 ? edge / 4 : Math.min(0.72, edge / 22) + (fbm(x, y, 32) - 0.5) * 0.5 - (Math.abs(fbm(x + 90, y, 32) - 0.5) < 0.008 ? 0.4 : 0));
    }
    const ink = (x, y, w, h, c = INK) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (noise(x + i + (y + j) * 57) > 0.08) rect(x + i, y + j, 1, 1, c); };
    // Kiri: rumah beratap tanduk melengkung
    [[58, 108, 16, 18], [80, 108, 20, 26], [104, 108, 14, 16]].forEach(([x, y, w, h]) => {
      ink(x, y - h, w, h); ink(x + w / 2 - 2, y - 8, 4, 8, '#d8b07c');
      for (let i = 0; i < 14; i++) [-1, 1].forEach((s) => ink(Math.round(x + w / 2 - 1 + s * (w / 2 - 3 + Math.sin(i / 14 * 3.1) * 5)), y - h - i, i < 9 ? 3 : 2, 1));
    });
    // Kanan: barisan tombak berpanji
    for (let i = 0; i < 7; i++) { const x = 204 + i * 9, y = 62 + (i % 2) * 5; ink(x, y, 1, 48); for (let j = 0; j < 6; j++) ink(x - (j > 2 ? 5 - j : j) + 0, y - 6 + j, (j > 2 ? 5 - j : j) * 2 + 1, 1); if (i % 2) for (let j = 0; j < 10; j++) ink(x + 1, y + 4 + j, 6 - Math.abs(j - 5) / 2, 1, '#8c2c20'); }
    // Tengah: pohon di dalam lingkaran, dengan satu tempat kosong di bawahnya
    for (let i = 0; i < 150; i++) { const a = i / 150 * 6.283; ink(Math.round(160 + Math.cos(a) * 27), Math.round(68 + Math.sin(a) * 27), 2, 2, GOLD); }
    ink(159, 62, 3, 34); for (let k = 0; k < 7; k++) { const a = -2.8 + k * 0.42; for (let i = 0; i < 20; i++) ink(Math.round(160 + Math.cos(a) * i), Math.round(66 + Math.sin(a) * i - i * 0.1), 2, 1); ink(Math.round(158 + Math.cos(a) * 20), Math.round(61 + Math.sin(a) * 20), 5, 4, GOLD); }
    for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; ink(Math.round(160 + Math.cos(a) * 6), Math.round(107 + Math.sin(a) * 7), 1, 1); }
    for (let x = 54; x < 268; x += 8) { ink(x, 120, 5, 2); ink(x + 2, 123, 5, 2, GOLD); }
  });
  const FIRE = [['#3c0c10', '#8c1818', '#d8382c', '#f87048', '#fcb890'], ['#24242c', '#4c4c58', '#7c7c88', '#b0b0b8', '#e8e8ec'], ['#2c1c0c', '#5c3c14', '#94681c', '#c89c38', '#ecd078'], ['#40100c', '#a02c10', '#e86c1c', '#fcb03c', '#fff0a0']];
  const FF = 10;
  const flames = FIRE.map((ramp) => Array.from({ length: FF }, (_, f) => layer(() => {
    const q = f / FF * 6.283;
    for (let x = 12; x < 308; x++) {
      const side = Math.pow(clamp(1 - Math.min(x - 12, 307 - x) / 58), 1.6), lick = 0.5 + Math.sin(x * 0.31 + noise(Math.floor(x / 19)) * 6 + q) * 0.22 + Math.sin(x * 0.83 - q * 2) * 0.13 + Math.sin(x * 0.12 - q) * 0.2;
      const h = Math.max(3, (24 + side * 96) * lick) * clamp((Math.min(x - 12, 307 - x) + 2) / 12);
      for (let j = 0; j < h; j++) { const v = 1 - j / h; dot(x + Math.sin(j / 9 + q) * 2, 168 - j, ramp, v * 0.8 + 0.12 + Math.sin(x * 0.5 + j * 0.25 + q) * 0.12); }
    }
    for (let y = 168; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, ramp, 0.34 - (y - 168) / 30 + (smooth(x, y * 3, 8) - 0.5) * 0.3);
  })));
  function muralScene({ picked }) {
    const k = picked ?? 3, f = Math.sin(t / 11) * 0.04;
    mural();
    glow(160, 150, 150, 0.36 + f, FIRE[k][1]);
    flames[k][Math.floor(t / 5) % FF]();
    glow(24, 130, 70, 0.4 + f, FIRE[k][1]); glow(296, 130, 70, 0.4 - f, FIRE[k][1]);
    motes(46, 160, 164, 290, 150, FIRE[k][3], 1.6);
  }

  /* ---------- 4. jalan setapak dan penanda kayu ---------- */
  const STOPS = [[44, 160, 1.25], [112, 148, 1.05], [172, 138, 0.88], [224, 130, 0.74], [268, 123, 0.6]];
  const PARTS = ['#f4cc58', '#f08858', '#e070a4', '#9c7cf0', '#50c0b4'];
  const along = (p) => { // posisi di jalan, p = 0..4,2
    const i = clamp(Math.floor(p), 0, 3), u = p - i, a = STOPS[i], b = STOPS[i + 1];
    return a.map((v, k) => v + (b[k] - v) * u);
  };
  const trail = layer(() => {
    sky(['#141634', '#20244c', '#343864', '#54507c', '#80708c', '#b89c98', '#ecd0a4'], 124, 292, 108, 0.45);
    [[20, 70], [84, 82], [150, 76], [216, 90], [306, 84]].forEach(([x, y], i) => peak(x, y, 124, 1.4, ['#20244c', '#2c3058', '#404268', '#5c587c', '#84748c'], { light: 1, haze: '#54507c', seed: i * 9 + 4 }));
    ground(320, (x) => 122 - x * 0.03 + Math.sin(x / 30) * 2, ['#10182c', '#1c2c3c', '#2c4448', '#44604c', '#708054', '#b0a870'], 0.45);
    for (let p = -0.7; p < 4.9; p += 0.004) { const [x, y, s] = along(p), w = 13 * s; for (let q = -w; q <= w; q += 1) if (Math.abs(q) < w - smooth(x + q, y, 4) * 5) dot(x + q * 0.7 + 12 * s, y + 4 * s - q * 0.42, ['#3c3440', '#5c4c50', '#84705c', '#b09870', '#dcc490'], 0.5 + p * 0.07 + (fbm(x + q, y * 3, 16) - 0.5) * 0.7); }
    for (let i = 0; i < 170; i++) { // bunga ungu di tepi
      const y = 132 + noise(i + 90) * 46, x = noise(i + 30) * 320, w = 132 - (x - 44) * 0.165 + 34 - y;
      if (Math.abs(w) < 13) continue;
      rect(x, y + 1, 1, 3, '#2c4448'); rect(x - 1, y, 3, 1, '#7c58b8'); rect(x, y - 1, 1, 2, '#c8a8f0');
    }
    STOPS.forEach(([x, y, s]) => { // tiang dan palang polos, tidak lurus sempurna
      const wood = ['#1c1620', '#3c2c2c', '#64483c', '#94704c', '#c8a068'], H = 52 * s, W = 15 * s, b = 2.4 * s;
      ctx.globalAlpha = 0.4; blob(x - 6 * s, y + 1, 12 * s, 2.5 * s, ['#0c0c1c', '#0c0c1c'], { rough: 0 }); ctx.globalAlpha = 1;
      for (let j = 0; j < H; j++) for (let q = -b; q <= b; q++) dot(x + q + j * 0.03, y - j, wood, 0.5 + q / b * 0.35 + (smooth(q * 4 + x, j * 0.5, 4) - 0.5) * 0.5);
      for (let i = -W; i <= W; i++) for (let q = -b; q <= b; q++) dot(x + i + 1, y - H * 0.74 + q - i * 0.05, wood, 0.55 - q / b * 0.35 + (smooth(i * 0.5 + x, q * 4, 4) - 0.5) * 0.5);
    });
  });
  function lightFigure(x, y, s, lost) {
    const H = 44 * s, W = 9.5 * s, bright = lost / 5;
    glow(x, y - H / 2, Math.round(26 + lost * 6), 0.3 + bright * 0.6, '#b8b0d8');
    for (let j = 0; j < H; j++) {
      const u = j / H, w = W * Math.sin(Math.pow(u, 1.25) * 2.9) + 0.6, k = Math.floor(u * 5), sway = Math.sin(t / 22 + u * 3) * 1.6 * (1 - u), X = x + sway, Y = y - H + j;
      if (k >= lost) { rect(X - w, Y, w * 2, 1, PARTS[k]); rect(X - w * 0.4, Y, w * 0.9, 1, '#fff4dc'); rect(X + w - 1, Y, 1, 1, '#54507c'); } else { // bagian yang dibuang: terang di tepi, kosong di dalam
        rect(X - w, Y, 1.5 * s + 0.6, 1, '#ffffff'); rect(X + w - 1.5 * s, Y, 1.5 * s + 0.6, 1, '#ffffff');
        ctx.globalAlpha = 0.16; rect(X - w, Y, w * 2, 1, '#ffffff'); ctx.globalAlpha = 1;
      }
    }
  }
  function trailScene({ actedAt }) {
    trail(); stars(34, 70);
    const p = actedAt === null ? 0 : Math.min(4.2, since(actedAt) / 60), lost = actedAt === null ? 0 : Math.min(5, Math.floor(p + 0.85));
    STOPS.forEach(([x, y, s], k) => { // warna yang tertinggal di penanda
      if (k >= lost) return;
      const oy = y - 58 * s + Math.sin(t / 26 + k) * 1.5;
      glow(x + 1, oy, Math.round(20 * s), 0.8, PARTS[k]); rect(x - 1, oy - 2, 4, 5, PARTS[k]); rect(x - 2, oy - 1, 6, 3, PARTS[k]); rect(x, oy - 1, 1, 1, '#ffffff');
    });
    const [x, y, s] = along(p);
    lightFigure(x + 20 * s, y + 3 * s, s, lost);
    motes(14, x + 20 * s, y, 30, 60, '#ffffff', 0.8);
  }

  /* ---------- 5. lentera yang terikat benang ---------- */
  const FRIENDS = [
    { id: 'Leda', crop: [44, 78, 40, 52] },
    { id: 'Ansbach', crop: [100, 102, 40, 52] },
    { id: 'Hornsent', crop: [180, 102, 40, 52] },
    { id: 'Thiollier', crop: [236, 78, 40, 52] },
  ];
  // Berurutan melingkar; empat pertama = FRIENDS, dua terakhir pengikut lain.
  const LAMPS = [[64, 104, '#88b8ff'], [120, 128, '#f04848'], [200, 128, '#f09030'], [256, 104, '#a870f0'], [190, 80, '#70b090'], [130, 80, '#a0a0b0']];
  const CHARM = '#ffd890';
  const grove = layer(() => {
    sky(['#080a1c', '#0e1430', '#182044', '#283058', '#443c68'], 140, 160, 110, 0.4);
    const far = ['#0c1428', '#141e38', '#1e2c48', '#2c3c54'];
    for (let i = 0; i < 90; i++) pine(noise(i + 3) * 330 - 5, 112 + noise(i) * 5, 34 + noise(i + 20) * 34, far, 1);
    ground(320, (x) => 114 + Math.sin(x / 30) * 2, ['#0a1020', '#121c2c', '#1c2e38', '#2c4440', '#48604c', '#7c8458'], 0.42);
    for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283 - 1.57, s = 0.7 + (Math.sin(a) + 1) * 0.25; blob(160 + Math.cos(a) * 132, 146 + Math.sin(a) * 26, 8 * s, 5 * s, RAMP.stone, { rough: 0.3, sx: -Math.cos(a) * 0.8, sy: Math.sin(a) > 0 ? -0.9 : 0.2 }); }
    for (let x = -8; x < 330; x++) { const y = 12 + Math.sin(x / 50) * 6; for (let q = 0; q < 6; q++) dot(x, y + q, ['#0c0c1c', '#1c1a2c', '#342c3c', '#54444c'], 0.7 - q / 7 + (smooth(x * 0.4, q * 5, 4) - 0.5) * 0.6); } // dahan tempat bergantung
  });
  function lamp(x, y, c, power) {
    glow(x, y, 34, 0.45 * power, c); glow(x, y, 14, 0.7 * power, c);
    rect(x - 2, y - 13, 5, 2, '#54444c'); rect(x - 5, y - 11, 11, 2, '#7c6458'); rect(x - 6, y - 9, 13, 1, '#1c1420');
    rect(x - 6, y - 8, 13, 16, '#1c1420'); rect(x - 5, y - 8, 11, 15, c); rect(x - 3, y - 5, 7, 11, '#fff4dc');
    rect(x - 1, y - 2 - (Math.sin(t / 7 + x) > 0), 3, 7, c); rect(x - 2, y - 8, 1, 15, '#3c2c34'); rect(x + 2, y - 8, 1, 15, '#3c2c34');
    rect(x - 6, y + 8, 13, 2, '#7c6458'); rect(x - 2, y + 10, 5, 2, '#3c2c34');
  }
  let snapped = null; // frame saat pilihan pertama memutus benang
  function lanternScene({ picked }) {
    if (picked === null) snapped = null; else snapped ??= t;
    const cut = snapped === null ? 0 : Math.min(1, since(snapped) / 34);
    grove(); stars(20, 60);
    const at = LAMPS.map(([x, y], k) => [x + Math.sin(t / 48 + k * 1.3) * 2, y]);
    at.forEach(([x, y], k) => thread(LAMPS[k][0], 14, x, y - 13, 0, '#54444c'));
    at.forEach(([x, y], k) => {
      const [u, v] = at[(k + 1) % 6], y0 = y - 4, y1 = v - 4;
      if (!cut) {
        thread(x, y0, u, y1, 10, '#ffc4a8'); thread(x, y0 + 1, u, y1 + 1, 10, '#a85c70');
        for (let i = 0; i < 3; i++) { const q = (t / 130 + i / 3 + k / 7) % 1; rect(x + (u - x) * q, y0 + (y1 - y0) * q + Math.sin(q * 3.1416) * 10 - 1, 2, 2, '#ffffff'); }
      } else { // dua ujung benang terkulai
        const L = 26, a = 1 - cut * cut;
        [[x, y0, Math.sign(u - x) || 1], [u, y1, Math.sign(x - u) || 1]].forEach(([X, Y, s]) => { for (let i = 0; i < L; i++) rect(X + s * (6 + i * a + Math.sin(i / 6 + t / 30) * cut * 1.5), Y + i * cut, 1, 1, i < L * (1 - cut * 0.4) ? '#8c5868' : '#54444c'); });
      }
    });
    at.map((p, k) => [...p, k]).sort((a, b) => a[1] - b[1]).forEach(([x, y, k]) => lamp(x, y, cut > 0.3 ? LAMPS[k][2] : CHARM, picked === null ? 1 : picked === k ? 1.5 : 0.45));
    if (picked !== null) { const [x, y] = at[picked], b = Math.sin(t / 14) > 0; rect(x - 3, y - 23 - b, 7, 1, '#fff4dc'); rect(x - 2, y - 22 - b, 5, 1, '#fff4dc'); rect(x - 1, y - 21 - b, 3, 1, '#fff4dc'); rect(x, y - 20 - b, 1, 1, '#fff4dc'); }
  }

  /* ---------- 6. menara penerima yang tidak pernah dijawab ---------- */
  const DX = 112, DY = 66, STAR = [272, 26];
  const tower = layer(() => {
    sky(['#04061a', '#0a0e2c', '#141a44', '#242858', '#403868', '#685074'], 160, 120, 176, 0.3);
    for (let i = 0; i < 240; i++) { const x = noise(i + 300) * 320, y = 20 + x * 0.22 + (noise(i + 700) + noise(i + 900) - 1) * 50; if (y > 0 && y < 130) rect(x, y, 1, 1, i % 5 ? '#40407c' : '#a8a8d8'); }
    [[14, 112], [60, 122], [190, 116], [246, 104], [306, 116]].forEach(([x, y], i) => peak(x, y, 144, 1.4, ['#0c1030', '#161a40', '#242850', '#3c3860', '#5c4c70'], { light: 1, haze: '#242858', seed: i * 6 + 8 }));
    ground(320, (x) => 142 - Math.exp(-(((x - 112) / 60) ** 2)) * 10, ['#080c1c', '#10182c', '#1a283c', '#2a3c48', '#445454', '#747468'], 0.42);
    const s = ['#12122a', '#222240', '#383858', '#585670', '#848090', '#b8b0b0'];
    for (let y = 84; y < 142; y++) { const w = 13 + Math.pow((y - 84) / 58, 2) * 13; for (let x = Math.floor(-w); x <= w; x++) { const row = Math.floor(y / 7); dot(DX + x, y, s, 0.55 + x / w * 0.36 + (noise(Math.floor((x + row % 2 * 5 + 60) / 10) + row * 13) - 0.5) * 0.24 - (y % 7 === 6 || (x + row % 2 * 5 + 60) % 10 === 0 ? 0.26 : 0)); } }
    for (let y = 114; y < 135; y++) for (let x = -5; x <= 5; x++) if (y > 119 || Math.hypot(x, y - 119) < 5.5) rect(DX + x, y, 1, 1, '#080818');
    // Mangkuk batu miring ke arah bintang, bercincin di dalam dan retak
    const a = -0.62, c = Math.cos(a), n = Math.sin(a);
    for (let y = -62; y < 62; y++) for (let x = -62; x < 62; x++) {
      const u = x * c - y * n * -1, v = -x * n * -1 + y * c, U = x * Math.cos(0.7) + y * Math.sin(0.7), V = -x * Math.sin(0.7) + y * Math.cos(0.7); // sumbu panjang turun ke kanan
      const rim = Math.hypot(U / 50, V / 22), belly = V > 0 && Math.hypot(U / 50, V / 40) < 1;
      if (rim < 1) {
        const crack = Math.abs(U - 12 - Math.sin(V / 3) * 2) < 0.8 && V > -14;
        dot(DX + x, DY + y, s, rim > 0.9 ? 0.92 : 0.26 + rim * 0.16 + V / 70 + (Math.floor(rim * 12) % 3 === 0 ? 0.2 : 0) + (smooth(x + 80, y + 80, 8) - 0.5) * 0.25 - (crack ? 0.4 : 0));
      } else if (belly) dot(DX + x, DY + y, s, 0.42 + U / 160 - V / 70 + (smooth(x + 80, y + 80, 8) - 0.5) * 0.4);
    }
    for (let i = 0; i < 34; i++) { const u = i / 34; for (let q = -1; q < 2; q++) dot(DX + u * 26 + q, DY - u * 31 + q, s, 0.7 + u * 0.3 - q * 0.2); } // jarum pemancar
    [[30, 150, 14, 9], [48, 158, 7, 5], [196, 152, 10, 6], [246, 164, 15, 9], [282, 152, 6, 4]].forEach(([x, y, p, q]) => blob(x, y, p, q, s, { rough: 0.4, sx: 0.5 }));
    column(218, 122, 150, 9, s, { broken: true, light: 1 }); column(292, 112, 152, 9, s, { broken: true, light: 1 });
  });
  function towerScene() {
    tower(); stars(40, 90);
    const tx = DX + 26, ty = DY - 31, [sx, sy] = STAR, on = Math.sin(t / 60) * 0.1;
    glow(sx, sy, 26, 0.4 + on, '#5870c0'); rect(sx - 5, sy, 11, 1, '#a8c0f0'); rect(sx, sy - 6, 1, 13, '#a8c0f0'); rect(sx - 1, sy - 1, 3, 3, '#ffffff');
    const beat = t % 150;
    glow(tx, ty, 24, beat < 24 && !reduced ? 1 - beat / 30 : 0.25, '#e0a850'); rect(tx - 1, ty - 1, 3, 3, '#fff0b0');
    for (let k = 0; k < 4; k++) { // denyut melebar, melemah, dan hilang sebelum sampai
      const u = ((t + 60) / 300 + k / 4) % 1, r = u * 112, ang = Math.atan2(sy - ty, sx - tx);
      ctx.globalAlpha = Math.pow(1 - u, 1.4);
      for (let i = -26; i <= 26; i++) { const q = ang + i / 26 * 0.42; rect(tx + Math.cos(q) * r, ty + Math.sin(q) * r, u < 0.4 ? 2 : 1, u < 0.4 ? 2 : 1, u < 0.3 ? '#ffe8a0' : '#d89848'); }
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- 7. dua cahaya di puncak ---------- */
  const summit = layer(() => {
    sky(['#2c1c40', '#4c2c54', '#7c4864', '#b47470', '#e4ac80', '#fcdca4', '#fff4d0'], 130, 160, 62, 0.75);
    [[44, 70, 120, 7], [280, 62, 110, 21], [20, 116, 130, 33], [308, 112, 130, 45], [100, 128, 90, 57], [226, 128, 90, 71]].forEach(([x, y, w, s]) => cloud(x, y, w, ['#6c4060', '#985c6c', '#c88878', '#f0bc90', '#ffe8bc'], s, x < 160 ? 0.6 : -0.6));
    const s = ['#281c34', '#443048', '#6c505c', '#9c7c74', '#ccb090', '#f8e4b8'];
    for (let k = 0; k < 10; k++) { const w = 60 + k * k * 1.9, y = 104 + k * 3 + k * k * 0.55, h = 4 + k * 1.15; for (let j = 0; j < h; j++) for (let x = -w; x <= w; x++) dot(160 + x, y + j, s, (j < 1 + k / 4 ? 0.88 : 0.44) - Math.abs(x) / w * 0.34 + (smooth(x + 160, y + j, 4) - 0.5) * 0.16); }
    for (const d of [-1, 1]) for (let y = 14; y < 106; y++) { // dua pilar pilin yang hampir bertemu
      const k = (106 - y) / 92, mid = 160 + d * (50 - Math.pow(k, 3) * 24), w = 8 - k * 5;
      for (let q = -w; q <= w; q++) dot(mid + q, y, s, 0.5 - d * q / w * 0.4 + Math.sin(y * 0.45 + q * 0.5 * d) * 0.24);
    }
    bricks(100, 102, 20, 6, s, 0.6, 0); bricks(200, 102, 20, 6, s, 0.6, 0);
  });
  function summitScene() {
    summit();
    const a = t / 70, gx = 160 + Math.cos(a) * 9, gy = 64 + Math.sin(a) * 5, rx = 160 - Math.cos(a) * 12, ry = 68 - Math.sin(a) * 6;
    glow(160, 66, 74, 0.12 + Math.sin(t / 30) * 0.04, '#e0b068');
    const spark = (x, y, r, c, core) => { // bintang bersudut empat
      glow(x, y, r * 2, 0.7, c);
      for (let j = -r; j <= r; j++) { const w = Math.floor(Math.pow(1 - Math.abs(j) / (r + 1), 2) * r * 0.75); rect(x - w, y + j, w * 2 + 1, 1, c); if (Math.abs(j) < r * 0.55) rect(x - w * 0.4, y + j, w * 0.8 + 1, 1, core); }
    };
    const red = () => spark(rx, ry, 17, '#a01830', '#f87058'), gold = () => spark(gx, gy, 15, '#f0b040', '#ffffff');
    if (Math.sin(a) > 0) { red(); gold(); } else { gold(); red(); }
    for (let i = 0; i < 40; i++) { const u = i / 40; rect(gx + (rx - gx) * u, gy + (ry - gy) * u + Math.sin(u * 9.4 + t / 12) * 3, 1, 1, '#fffce0'); }
    for (let i = 0; i < 44; i++) { // helai cahaya berputar naik
      const u = (noise(i) + t / (200 + noise(i + 4) * 160)) % 1, q = i + u * 7 + t / 90, r = 16 + u * 46;
      rect(160 + Math.cos(q) * r, 100 - u * 92 + Math.sin(q) * 5, 1 + i % 2, 1, i % 4 ? '#fff4d0' : '#e05048');
    }
    ctx.globalAlpha = 0.35; rect(68, 170, 22, 2, '#1c1028'); ctx.globalAlpha = 1;
    sprite('tarnished', 63, 124);
  }

  /* ---------- 8. linimasa ---------- */
  // '#' = badan, '+' = garis terang. Sembilan simbol, urutannya sama dengan daftar di Catatan.
  const SIGNS = [
    ['#e87c40', '...#####...', '.##.....##.', '.#..###..#.', '#..#...#..#', '#.#..+..#.#', '#.#.+.+.#.#', '#.#..++.#.#', '#..#...##..', '.#..###....', '.##.....##.', '...#####...'],
    ['#f0b0c8', '....+......', '...+++...+.', '....+...+++', '.....#...+.', '....###....', '...#####...', '..#######..', '.#########.', '..#######..', '..##...##..', '..##...##..'],
    ['#f4c050', '....###....', '..##+++##..', '.#++###++#.', '.##.###.##.', '..#..#..#..', '.##.###.##.', '#++#.#.#++#', '.##..#..##.', '....###....', '...##.##...', '..#..#..#..'],
    ['#8ca8e8', '#....#....#', '##..###..##', '#.###.###.#', '#..#...#..#', '###########', '...........', '..+.....+..', '.++++.++++.', '..+.....+..', '...........', '...........'],
    ['#b0b8d0', '.........++', '........+#+', '.......+#+.', '......+#+..', '.....+#+...', '.#..+#+....', '..#+#+.....', '...##......', '..#.##.....', '.#....#....', '#..........'],
    ['#ffd45c', '...##.###..', '.##......#.', '.#..+..+..#', '#..+....+..', '...........', '#.+...+...#', '#...+.....#', '..........#', '.#..+..+...', '.##......#.', '...##.##...'],
    ['#fff0a8', '.....+.....', '.....+.....', '....+++....', '.....+.....', '..#..+..#..', '...#.+.#...', '.....#.....', '....###....', '.....#.....', '..#.....#..', '#....#....#'],
    ['#9070b0', '###########', '#.........#', '#...+.+...#', '#.+..+..+.#', '#..+.+.+..#', '#...+++...#', '#....+....#', '#....+....#', '#...+++...#', '#..+...+..#', '###########'],
    ['#f06030', '.....#.....', '....##.....', '....###..#.', '.#..####.#.', '.##.####.##', '###.#++####', '###.++++###', '###+++++###', '.##+++++##.', '..##+++##..', '....###....'],
  ];
  const LINE = 128, signX = (k) => 24 + k * 34;
  const signs = SIGNS.map(([c, ...rows]) => [c, '#4c4a70'].map((body, dim) => layer(() => rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch !== '.') { rect(x * 2, y * 2, 2, 2, body); if (ch === '+' && !dim) rect(x * 2, y * 2, 2, 2, '#fff8dc'); }
  })), 22, 22)));
  const cosmos = layer(() => {
    sky(['#060818', '#0c1028', '#141a3c', '#20244c', '#342c58'], 170, 160, 130, 0.4);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const v = fbm(x, y * 1.6, 64) - Math.max(Math.abs(y - 60) / 260, (y - 84) / 60); if (v > 0.44) dot(x, y, ['#141a3c', '#242858', '#403468', '#64447c'], (v - 0.44) * 4); }
  });
  function lineScene({ actedAt }) {
    cosmos(); stars(90, 180);
    const step = 44, age = actedAt === null ? 0 : since(actedAt), lit = actedAt === null ? 0 : Math.min(9, Math.floor(age / step) + 1), x = signX(Math.min(8, age / step));
    rect(0, LINE, 320, 1, '#34386c'); rect(0, LINE + 1, 320, 1, '#1c2048');
    if (lit) {
      const end = lit === 9 && age / step > 8 ? 320 : x;
      rect(0, LINE - 1, end, 3, '#a86c28'); rect(0, LINE, end, 1, '#fff0b0');
    }
    for (let k = 0; k < 9; k++) {
      const on = k < lit, X = signX(k), y = 66 + (k % 2) * 10 + (on ? Math.sin(t / 30 + k) * 1.5 : 0);
      if (on) glow(X, y, 24, 0.4 + Math.max(0, 1 - (age - k * step) / 30) * 0.6, SIGNS[k][0]);
      signs[k][on ? 0 : 1](X - 11, y - 11);
      for (let j = y + 15; j < LINE - 24; j += 3) rect(X, j, 1, 1, on ? SIGNS[k][0] : '#34386c');
      rect(X - 1, LINE - 1, 3, 3, on ? '#ffffff' : '#4c4a70');
    }
    const walking = lit && age / step < 8;
    glow(x, LINE - 8, 22, 0.4, '#a87830');
    sprite('mini', x - 8, LINE - 20, walking ? (t >> 3) & 1 : 0);
  }

  /* ---------- 9. penutup: pohon kecil yang baru tumbuh ---------- */
  const morning = layer(() => {
    sky(RAMP.dawn, 134, 190, 124, 0.6);
    [[60, 38, 120, 3], [262, 30, 100, 49]].forEach(([x, y, w, s]) => cloud(x, y, w, RAMP.dawn.slice(3), s, x < 190 ? 0.5 : -0.5));
    [[26, 86], [92, 78], [146, 100], [236, 96], [300, 80]].forEach(([x, y], i) => peak(x, y, 138, 1.2, ['#3c4a7c', '#546090', '#7880a4', '#a09cb0', '#d0b8b0'], { light: x < 190 ? 1 : -1, haze: '#8288ac', snow: y < 90 ? 10 : 0, seed: i * 11 + 6 }));
    const far = ['#28405c', '#345068', '#48686c', '#708870'];
    for (let i = 0; i < 70; i++) pine(noise(i + 3) * 320, 138 + noise(i) * 4, 9 + noise(i + 9) * 10, far, 1);
    ground(320, (x) => 142 - Math.exp(-(((x - 180) / 90) ** 2)) * 7, ['#1c3434', '#2c4c38', '#446c3c', '#6c9044', '#a4b454', '#e4dc80'], 0.6);
    goldenTree(204, 141, 0.28);
    [[40, 160, 12, 7], [258, 158, 9, 5], [290, 170, 14, 8]].forEach(([x, y, a, b]) => blob(x, y, a, b, RAMP.stone, { rough: 0.3, sx: x < 190 ? 0.5 : -0.5 }));
    for (let i = 0; i < 90; i++) { const x = noise(i + 11) * 320, y = 148 + noise(i + 71) * 30; rect(x, y, 2, 1, i % 3 ? '#ffffff' : '#ffd45c'); rect(x, y + 1, 1, 2, '#2c4c38'); }
  });
  function restScene() {
    morning();
    glow(190, 120, 90, 0.26 + Math.sin(t / 44) * 0.05, '#c88838');
    motes(20, 204, 144, 60, 54, '#fffce0', 0.7);
    ctx.globalAlpha = 0.35; rect(137, 156, 22, 2, '#142420'); ctx.globalAlpha = 1;
    sprite('tarnished', 132, 109);
    leaves();
  }

  // Teks tiap slide ada di js/lang/*-08.js, urutannya harus sama.
  CHAPTERS[8].theme = 'ring';
  CHAPTERS[8].slides = [
    { scene: cocoonScene },
    { scene: villageScene },
    { scene: muralScene, choices: EYES },
    { scene: trailScene },
    { scene: lanternScene, choices: FRIENDS },
    { scene: towerScene },
    { scene: summitScene },
    { scene: lineScene },
    { scene: restScene, answers: [1, 0, 2, 1, 0] },
  ];
}
