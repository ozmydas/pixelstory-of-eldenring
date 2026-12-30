// Chapter 6. Semua adegan memakai simbol orisinal, tanpa sosok.
{
  const area = (x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) fn(x, y); };
  // Lidah api dari (x, y) ke atas. cols dari luar ke dalam.
  function flame(x, y, h, w, cols, seed = 0) {
    cols.forEach((c, k) => {
      const H = h * (1 - k * 0.24), W = w * (1 - k * 0.28);
      for (let j = 0; j < H; j++) {
        const u = j / H, sway = (Math.sin(j / 9 - t / 8 + seed) * 5 + Math.sin(j / 4 - t / 5 + seed * 2) * 1.6) * u;
        const q = W * (0.7 + Math.sin(Math.min(1, u * 2.6) * 3.1416) * 0.35) * Math.pow(1 - u, 0.75);
        rect(x + sway - q, y - j, Math.max(1, Math.round(q * 2)), 1, c);
      }
    });
  }
  const FIRE = ['#a83c1c', '#e87828', '#ffc850', '#fff4c0'];

  /* ---------- peta gulung (gate dan slide 1) ---------- */
  const WOOD = ['#140c12', '#22141a', '#382020', '#543022', '#74462c', '#986038'];
  const PAPER = ['#4c3424', '#7c5c3c', '#ac8c58', '#d0b47c', '#e8d4a0', '#f8ecc4'];
  const desk = () => area(0, 0, 320, 180, (x, y) => {
    const row = Math.floor(y / 30), u = x + row * 121, seam = y % 30 === 29 || u % 230 === 0;
    dot(x, y, WOOD, 0.42 + noise(row + 3) * 0.12 + (smooth(u * 0.25, y * 2 + Math.sin(u / 30 + row) * 5, 8) - 0.5) * 0.4 - Math.hypot(x - 160, y - 80) / 520 - (seam ? 0.3 : 0));
  });
  // Gulungan mendatar atau tegak, disinari dari kiri atas.
  function roll(x, y, w, h, upright) {
    area(x, y, x + w, y + h, (i, j) => {
      const u = upright ? (i - x) / w : (j - y) / h, end = upright ? Math.min(j - y, y + h - 1 - j) : Math.min(i - x, x + w - 1 - i);
      dot(i, j, PAPER, 0.85 - Math.abs(u - 0.35) * 1.1 + (smooth(i, j, 8) - 0.5) * 0.25 - (end < 2 ? 0.25 : 0));
    });
  }
  const sealed = layer(() => {
    desk();
    ctx.globalAlpha = 0.45; blob(166, 112, 108, 14, ['#080408', '#080408'], { rough: 0 }); ctx.globalAlpha = 1;
    roll(64, 72, 192, 34);
    [[62, 8], [250, 8]].forEach(([x, w]) => area(x, 68, x + w, 110, (i, j) => dot(i, j, RAMP.bark, 0.7 - Math.abs((j - 82) / 34) * 0.9)));
    area(150, 66, 170, 112, (x, y) => dot(x, y, ['#2c0c14', '#5c1820', '#94282c', '#c84838'], 0.8 - Math.abs((y - 82) / 32) * 0.8 - (x === 150 || x === 169 ? 0.3 : 0))); // pita
    blob(160, 90, 19, 18, ['#3c0c14', '#74141c', '#b02828', '#e05840', '#ffa078'], { rough: 0.3, tex: 0.2 });
    area(144, 76, 177, 106, (x, y) => { const d = Math.abs(x - 160) + Math.abs(y - 90); if (Math.abs(d - 10) < 1) rect(x, y, 1, 1, '#5c1018'); if (d < 4) rect(x, y, 1, 1, d < 2 ? '#ffa078' : '#5c1018'); });
  });
  function gateScene() {
    sealed();
    glow(160, 90, 74, 0.3 + Math.sin(t / 28) * 0.1, '#b04020');
    for (let i = 0; i < 26; i++) { // bara yang naik dari luar gambar
      const u = (noise(i) + t / (220 + noise(i + 5) * 180)) % 1;
      rect(noise(i + 9) * 320 + Math.sin(t / 26 + i) * 6, 180 - u * 180, 1, u < 0.5 ? 2 : 1, i % 3 ? '#e87828' : '#ffc850');
    }
  }

  const INK = '#5c3c2c';
  const chart = layer(() => {
    desk();
    ctx.globalAlpha = 0.45; area(24, 30, 306, 162, (x, y) => rect(x, y, 1, 1, '#080408')); ctx.globalAlpha = 1;
    area(26, 20, 294, 156, (x, y) => {
      if (y < 24 + smooth(x, 5, 8) * 5 || y > 152 - smooth(x, 60, 8) * 5) return;
      const coast = Math.abs(fbm(x + 20, y + 30, 64) - 0.42);
      dot(x, y, PAPER, 0.72 + (fbm(x, y, 32) - 0.5) * 0.45 - (coast < 0.012 ? 0.4 : coast < 0.03 ? 0.12 : 0) - (Math.abs(x - 116) < 1 || Math.abs(x - 204) < 1 ? 0.14 : 0));
    });
    roll(16, 14, 15, 148, true); roll(289, 14, 15, 148, true);
    // pohon emas bertinta
    area(74, 66, 80, 122, (x, y) => dot(x, y, RAMP.bark, 0.75 - (x - 74) / 10));
    [[62, 66, 17], [92, 66, 17], [77, 52, 22], [77, 68, 16]].forEach(([x, y, r]) => { blob(x, y, r + 1.5, r * 0.8 + 1.5, [INK, INK], { rough: 0.3 }); });
    [[62, 66, 17], [92, 66, 17], [77, 52, 22], [77, 68, 16]].forEach(([x, y, r]) => blob(x, y, r, r * 0.8, RAMP.leaf.slice(1), { rough: 0.3 }));
    [[-9, 124], [-3, 127], [5, 125]].forEach(([d, y]) => rect(77 + d, y - 4, 2, 4, '#965624'));
    // gunung putih
    [[222, 76, 1], [262, 72, 5], [243, 44, 9]].forEach(([x, y, s]) => { peak(x, y - 2, 120, 0.72, [INK, INK], { seed: s }); peak(x, y, 119, 0.66, ['#8c8894', '#b8b8c4', '#e0e4ec', '#ffffff'], { seed: s }); });
    // mata angin kecil
    for (let i = -8; i < 9; i++) { rect(160 + i, 136, 1, 1, INK); rect(160, 136 + i, 1, 1, INK); }
    rect(158, 134, 5, 5, INK); rect(159, 135, 3, 3, '#e8d4a0');
  });
  const ROUTE = Array.from({ length: 150 }, (_, i) => { const u = i / 149; return [96 + u * 134, 108 - Math.sin(u * 6.283) * 20 - u * 6]; });
  function planScene() {
    chart();
    const c = (t + 420) % 760, n = Math.min(150, Math.floor(c / 2.2)); // t = 0 (juga saat gerak dikurangi): sudah sampai
    ctx.globalAlpha = clamp((760 - c) / 60);
    const trail = ROUTE.slice(0, n);
    trail.forEach(([x, y], i) => { if (i % 3 === 0) { const r = 4 + noise(i) * 3; rect(x - r, y - r / 2, r * 2, r, '#a87840'); } });
    trail.forEach(([x, y], i) => { const r = 1.5 + noise(i + 40) * 2; rect(x - r, y - r, r * 2, r * 2, i % 4 ? '#2c1814' : '#120a0c'); });
    trail.forEach(([x, y], i) => { if (Math.sin(t / 9 + i * 1.7) > 0.75) rect(x + noise(i) * 4 - 2, y + noise(i + 7) * 4 - 2, 1, 1, '#ff9838'); });
    if (n) {
      const [x, y] = ROUTE[n - 1], end = n === 150;
      glow(x, y, 26, 0.7 + Math.sin(t / 7) * 0.12, '#e87020');
      flame(x, y + 2, end ? 20 : 11, end ? 5 : 3, FIRE);
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 12; i++) { const u = (noise(i) + t / 260) % 1; rect(90 + noise(i + 3) * 150 + Math.sin(t / 20 + i) * 4, 120 - u * 90, 1, 1, '#7c5c3c'); } // asap tipis
  }

  /* ---------- tungku di badai salju ---------- */
  const COLD = ['#141a30', '#222c48', '#364664', '#546888', '#8094b0', '#b4c4d8', '#e4eef8', '#ffffff'];
  const KX = 160, KY = 142; // pusat parit jejak
  const forge = layer(() => {
    sky(COLD.slice(0, 6), 150, 160, 100, 0.2);
    [[30, 58, 3], [96, 74, 21], [228, 66, 12], [296, 50, 33]].forEach(([x, y, s]) => peak(x, y, 128, 1.1, COLD.slice(1, 6), { light: x < 160 ? 1 : -1, snow: 26, haze: '#546888', seed: s }));
    area(0, 112, 320, 180, (x, y) => {
      const r = Math.hypot((x - KX) / 142, (y - KY) / 31), rim = 112 + smooth(x, 4, 32) * 8;
      if (y < rim) return;
      const ditch = Math.max(0, 1 - Math.abs(r - 0.82) / 0.13), lip = Math.max(0, 1 - Math.abs(r - 1.01) / 0.07);
      dot(x, y, COLD, 0.74 + (fbm(x, y * 2, 32) - 0.5) * 0.25 - ditch * (y < KY ? 0.5 : 0.42) + lip * 0.18 + (y < rim + 2 ? 0.15 : 0));
    });
  });
  const bowl = layer(() => {
    const iron = ['#0c0a14', '#1c1824', '#342c38', '#54464c', '#7c6860', '#ac9484'];
    [[118, 1], [202, -1], [160, 0]].forEach(([x, s]) => area(x - 8, 112, x + 8, 150, (i, j) => { if (Math.abs(i - x - s * (150 - j) * 0.2) < 6) dot(i, j, iron, 0.45 - (i - x) / 30 + (smooth(i, j, 4) - 0.5) * 0.3); })); // kaki
    area(84, 58, 237, 140, (x, y) => {
      const u = (x - KX) / 72, v = (y - 70) / 66, top = Math.hypot(u, (y - 70) / 13);
      if (top < 1) return dot(x, y, ['#5c1c14', '#b04420', '#f09038', '#ffe08c'], 1 - top * 0.8 + (smooth(x, y, 4) - 0.5) * 0.4);
      if (top < 1.14 && y < 86) return dot(x, y, iron, 0.75 - u * 0.25);
      if (y < 70 || Math.abs(u) > Math.sqrt(Math.max(0, 1 - v * v)) * 1.02) return;
      const band = Math.abs(y - 100 - u * u * -9) < 3;
      dot(x, y, iron, 0.46 - u * 0.3 - v * 0.2 + (smooth(x, y, 8) - 0.5) * 0.35 + (band ? 0.25 : 0) + (y < 88 ? 0.12 : 0));
    });
    for (let k = -3; k < 4; k++) blob(KX + k * 19, 101 + k * k * -0.9, 3, 3, iron.slice(2), { rough: 0 });
  });
  const STEPS = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * 6.283; return [KX + Math.cos(a) * 116, KY + Math.sin(a) * 25 + (i % 2 ? 3 : -3), Math.sin(a), Math.cos(a)]; });
  function footprint(i, alpha) {
    const [x, y, s] = STEPS[i], w = 7 + s * 2;
    ctx.globalAlpha = alpha;
    for (let j = -2; j < 3; j++) rect(x - w * (1 - Math.abs(j) * 0.18), y + j, w * 2 * (1 - Math.abs(j) * 0.18), 1, '#1c2440');
    for (let k = 0; k < 4; k++) rect(x + (s > 0 ? -1 : 1) * (w + 2), y - 3 + k * 2, 2, 1, '#1c2440');
    ctx.globalAlpha = 1;
  }
  function forgeScene() {
    forge();
    const now = Math.floor(t / 26) % 26;
    STEPS.forEach((_, i) => footprint(i, 0.2 + 0.7 * Math.pow(1 - ((now - i + 26) % 26) / 26, 2))); // jejak lama tertimbun salju
    glow(KX, 70, 96, 0.5 + Math.sin(t / 15) * 0.05, '#a04018');
    bowl();
    [[-44, 18, 8], [44, 20, 8], [-24, 32, 11], [24, 30, 11], [0, 46, 14]].forEach(([d, h, w], i) => flame(KX + d, 76 - Math.abs(d) * 0.05, h, w, FIRE, i * 2));
    for (let i = 0; i < 16; i++) { const u = (noise(i) + t / 90) % 1; rect(KX + (noise(i + 4) - 0.5) * 100 + u * 60, 62 - u * 60, 1, 2, '#ffc850'); }
    for (let i = 0; i < 190; i++) { // badai dari kiri
      const v = 1.6 + noise(i + 5) * 2.6, x = (noise(i) * 360 + t * v) % 360 - 20, y = (noise(i + 60) * 200 + t * v * 0.35) % 190 - 5;
      rect(x, y, v > 3 ? 4 : 2, 1, v > 3 ? '#ffffff' : '#a8b8d0');
    }
  }

  /* ---------- dua obor ---------- */
  const TORCH = [
    { id: 'Melina', crop: [64, 26, 64, 80] },
    { id: 'Frenzied Flame', crop: [192, 26, 64, 80] },
  ];
  const skies = [
    ['#0c0e1c', '#161a2c', '#242a40', '#383e54', '#545868', '#74747c'],
    ['#2c1438', '#582448', '#94404c', '#d07850', '#f4b870', '#fff0c0'],
    ['#1c1404', '#443008', '#806010', '#c09818', '#f0d030', '#fffca0'],
  ].map((ramp) => layer(() => {
    sky(ramp, 150, 160, 130, 0.45);
    for (let i = 0; i < 5; i++) cloud(30 + i * 68, 62 + noise(i) * 40, 100, ramp.slice(0, 4), i * 19 + 2);
  }));
  const rimStone = layer(() => {
    const c = ['#0c0a12', '#1c1822', '#302a34', '#4c4246', '#70605c', '#988474'];
    area(0, 118, 320, 180, (x, y) => {
      const top = 128 + Math.pow((x - 160) / 160, 2) * -8 + smooth(x, 3, 8) * 3;
      if (y >= top) dot(x, y, c, y < top + 5 ? 0.85 : 0.5 - (y - top) / 90 + (smooth(x, y, 8) - 0.5) * 0.3 - ((x + Math.floor((y - top) / 15) * 23) % 46 < 1 || (y - Math.floor(top)) % 15 === 5 ? 0.25 : 0));
    });
    [96, 224].forEach((x, k) => {
      area(x - 4, 74, x + 4, 146, (i, j) => dot(i, j, RAMP.bark.slice(0, 5), 0.6 - (i - x) / 12 + (smooth(i * 3, j, 8) - 0.5) * 0.3));
      area(x - 9, 66, x + 9, 80, (i, j) => { if (Math.abs(i - x) < 9 - (j - 66) * 0.35) dot(i, j, k ? ['#2c2410', '#5c4c18', '#94801c'] : ['#2c2028', '#5c4048', '#947070'], 0.6 - (i - x) / 20 + ((i + j) % 5 < 1 ? -0.3 : 0)); });
      bricks(x - 13, 140, 26, 12, c, 0.7);
    });
  });
  function torchScene({ picked }) {
    skies[picked === null ? 0 : picked + 1]();
    if (picked !== null) glow(TORCH[picked].crop[0] + 32, 60, 110, 0.5, picked ? '#a08008' : '#a04828');
    rimStone();
    for (let k = 0; k < 2; k++) for (let i = 0; i < 46; i++) { // sepasang ujung pita lembut di obor kiri
      const y = 84 + i * (0.75 + k * 0.2), x = 91 - i * (0.42 - k * 0.24) + Math.sin(i / 7 - t / 20 + k) * i * 0.09;
      rect(x, y, 4, 2, i % 12 < 6 ? '#e8a8a0' : '#c87880');
    }
    rect(89, 80, 15, 5, '#e8a8a0'); rect(89, 84, 15, 1, '#a05868');
    [96, 224].forEach((x, k) => {
      if (picked === k) {
        glow(x, 52, 40, 0.8, k ? '#f0c010' : '#f09050');
        if (k) [[-7, 34, 6], [8, 40, 6], [0, 56, 9]].forEach(([d, h, w], i) => flame(x + d + Math.sin(t / 3 + i * 9) * 2, 68, h + Math.sin(t / 4 + i * 5) * 9, w, ['#c08808', '#ffd820', '#fffcb0'], i * 3));
        else flame(x, 68, 46, 10, ['#d06040', '#f8a860', '#ffe8b0', '#ffffff']);
      } else {
        for (let i = 0; i < 9; i++) { const u = (i / 9 + t / 200) % 1; ctx.globalAlpha = (1 - u) * 0.5; rect(x + Math.sin(u * 7 + k * 2) * 6 * u - 1, 64 - u * 44, 2 + u * 4, 3, '#8c8894'); }
        ctx.globalAlpha = 1;
        if (k && Math.sin(t / 5) * Math.sin(t / 13.7) > 0.25) { glow(x, 60, 20, 0.7, '#c0a010'); flame(x, 66, 12, 5, ['#c08808', '#ffd820', '#fffcb0']); }
      }
    });
    for (let i = 0; i < 24 && picked !== null; i++) { const u = (noise(i) + t / (90 + noise(i + 3) * 90)) % 1; rect(TORCH[picked].crop[0] + 32 + (noise(i + 6) - 0.5) * 90 * u, 60 - u * 60, 1, 2, picked ? '#ffee60' : '#ffd8a0'); }
  }

  /* ---------- kotak berantai di atas reruntuhan ---------- */
  const RUIN = ['#14121e', '#282430', '#443c44', '#685c5c', '#94847a', '#c4b49c'];
  const calm = layer(() => { sky(['#10182c', '#1c2a40', '#304458', '#50686c', '#808c80', '#b4ac8c'], 170, 160, 90, 0.4); });
  const doomed = layer(() => { sky(['#080206', '#1c040c', '#400814', '#74101c', '#ac2824', '#dc5838'], 170, 160, 90, 0.55); });
  const shards = layer(() => {
    const isle = (cx, y0, w, h) => area(cx - w, y0, cx + w, y0 + h, (x, y) => { if (Math.abs(x - cx) < w * Math.pow(1 - (y - y0) / h, 0.7) * (0.75 + smooth(y * 2, cx, 8) * 0.3)) dot(x, y, RUIN, 0.66 - (y - y0) / h * 0.5 + (smooth(x, y * 0.5, 8) - 0.5) * 0.5 + (y < y0 + 3 ? 0.2 : 0)); });
    isle(44, 132, 50, 44); isle(276, 126, 50, 50); isle(84, 40, 18, 18); isle(238, 34, 22, 20); isle(160, 166, 60, 14);
    [[14, 74, 0], [34, 96, 1], [66, 62, 1]].forEach(([x, y, b]) => column(x, y, 133, 11, RUIN, { light: 1, broken: !!b }));
    [[242, 60, 1], [268, 84, 1], [292, 66, 0]].forEach(([x, y, b]) => column(x, y, 127, 11, RUIN, { light: -1, broken: !!b }));
  });
  const chest = layer(() => {
    const iron = ['#0c0c14', '#1e2028', '#363a44', '#565c64', '#8c9490', '#c8ccb8'];
    area(0, 0, 64, 46, (x, y) => {
      const band = Math.abs(x - 14) < 4 || Math.abs(x - 49) < 4 || y < 4 || y > 41 || Math.abs(y - 15) < 2;
      dot(x, y, iron, (band ? 0.72 : 0.38) - x / 210 - y / 160 + (smooth(x, y, 4) - 0.5) * 0.25 - (Math.abs(y - 18) < 1 ? 0.35 : 0));
    });
    [[14, 8], [49, 8], [14, 34], [49, 34]].forEach(([x, y]) => { rect(x - 1, y - 1, 3, 3, '#c8ccb8'); rect(x, y, 2, 2, '#363a44'); });
    area(25, 12, 39, 30, (x, y) => dot(x, y, RAMP.bark, 0.75 - (x - 25) / 22 - (y - 12) / 50)); rect(30, 17, 4, 4, '#0c0408'); rect(31, 20, 2, 6, '#0c0408');
  }, 64, 46);
  const ANCHORS = [[40, 70], [280, 74], [84, 46], [238, 42]];
  function chain([x1, y1], [x0, y0], cut) { // dari kotak (x0, y0) ke jangkar (x1, y1)
    const n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 5);
    for (let i = 0; i <= n; i++) {
      const u = i / n, far = u > 0.45, fall = cut * cut * (far ? 1 - u : u + 0.4) * 0.05;
      const x = x0 + (x1 - x0) * u + (far ? 1 : -1) * Math.sign(x1 - x0) * cut * (far ? 1 - u : 0.1) * 0.5, y = y0 + (y1 - y0) * u + Math.sin(u * 3.14) * (cut ? 3 : 7) + fall;
      if (y > 180) continue;
      if (i % 2) rect(x - 2, y - 1, 5, 3, '#14141c'), rect(x - 1, y, 3, 1, '#a8aca0'); else rect(x - 1, y - 2, 3, 5, '#14141c'), rect(x, y - 1, 1, 3, '#74787c');
    }
  }
  function sealScene({ actedAt }) {
    const age = actedAt === null ? 0 : reduced ? 120 : t - actedAt, e = clamp((age - 18) / 60), bob = Math.sin(t / 40) * 3;
    calm();
    if (e) { ctx.globalAlpha = e; doomed(); ctx.globalAlpha = 1; }
    shards(0, Math.sin(t / 60) * 1.5);
    const x0 = 128, y0 = 66 + bob, cx = 160, cy = 88 + bob;
    if (e) {
      glow(cx, cy, 120, e * 0.6 + Math.sin(t / 9) * 0.05, '#a01818');
      for (let k = 0; k < 26; k++) { // pita merah-hitam menyapu ke luar
        const a0 = k / 26 * 6.283, len = e * 210;
        for (const edge of k % 2 ? [1, 0] : [0]) for (let r = 24; r < len; r += 3) {
          const a = a0 + Math.sin(r / 30 - t / 18 + k) * 0.22 + r / 260, w = 2 + r / 22, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.8;
          rect(x - w / 2 - edge, y - w / 2 - edge, w + edge * 2, w + edge * 2, edge ? '#c02020' : '#0c0206');
        }
      }
    }
    ANCHORS.forEach((p) => chain(p, [cx + Math.sign(p[0] - cx) * 28, cy + (p[1] > 60 ? 6 : -14)], age));
    chest(x0 + (age && age < 18 ? Math.sin(t * 2) * 2 : 0), y0);
    const leak = 0.5 + Math.sin(t / 20) * 0.2;
    glow(cx, cy, 20 + (e ? 14 : 0), leak + e * 0.4, '#d02020');
    for (let i = 0; i < 16; i++) { const u = (noise(i) + t / 120) % 1; rect(cx + Math.sin(t / 15 + i * 2) * 9 * u + (noise(i + 4) - 0.5) * 4, cy - u * 46, 2, 2, i % 2 ? '#a01c20' : '#12040a'); }
    if (e) { rect(x0 + 2, y0 + 16, 60, 5, '#ff6848'); rect(x0 + 8, y0 + 17, 48, 2, '#ffe0b0'); } // tutup terbuka
    for (let i = 0; i < 20; i++) { const u = (noise(i + 30) + t / 260) % 1; rect(noise(i + 8) * 320, 180 - u * 190, 1 + i % 2, 1 + i % 2, e ? '#e04830' : '#94847a'); }
  }

  /* ---------- jalan kota abu ---------- */
  const RIVALS = [
    { id: 'Gideon', crop: [40, 74, 80, 80] },
    { id: 'Godfrey', crop: [204, 54, 80, 100] },
  ];
  const ASH = ['#18141c', '#2c262e', '#463e44', '#6a6062', '#948884', '#beb4a8', '#e4dccc'];
  const street = layer(() => {
    sky(['#2c2228', '#443234', '#644640', '#8c6450', '#b48868', '#d8b088'], 128, 160, 100, 0.45);
    const trunk = ['#140c10', '#2c1814', '#54281c', '#8c4020'];
    area(120, 0, 200, 112, (x, y) => { const w = 17 + Math.pow(y / 112, 4) * 20 + Math.pow(1 - y / 112, 4) * 12; if (Math.abs(x - 160) < w) dot(x, y, trunk, 0.42 + (smooth(x * 3, y * 0.4, 8) - 0.5) * 0.7 - (x - 160) / 90); });
    const far = ['#3c3034', '#54444a', '#74605c', '#988070'];
    castle([[84, 14, 34, 1], [100, 12, 24], [112, 10, 40, 1], [198, 10, 36, 1], [210, 14, 24], [224, 12, 38, 1]], 114, far, 1);
    [[0, 34, 96], [34, 28, 76], [62, 20, 58]].forEach(([x, w, h], k) => { bricks(x, 126 - h, w, h, ASH, 0.42 + k * 0.08, 1); bricks(320 - x - w, 126 - h + 6, w, h - 6, ASH, 0.42 + k * 0.08, -1);
      for (let j = 12; j < h - 14; j += 20) [x + w / 2, 320 - x - w / 2].forEach((c) => { rect(c - 3, 126 - h + j, 6, 11, '#18141c'); rect(c - 2, 125 - h + j, 4, 1, '#18141c'); });
      for (let i = -2; i < w + 2; i++) [x + i, 319 - x - i].forEach((c) => rect(c, 124 - h - smooth(c, 2, 8) * 5 + (c > 160 ? 6 : 0), 1, 5 + smooth(c, 2, 8) * 5, '#beb4a8')); });
    area(0, 108, 320, 180, (x, y) => { const top = 118 - Math.pow(Math.abs(x - 160) / 160, 2) * -8 - smooth(x, 9, 32) * 6; if (y > top) dot(x, y, ASH, 0.66 + (fbm(x, y * 2.4, 32) - 0.5) * 0.45 - Math.abs(x - 160) / 900 + (y < top + 2 ? 0.2 : 0) + (y - 118) / 400); });
  });
  const book = (x, y, w, c, tilt) => { // buku hangus: sampul, lembar, tepi terbakar
    for (let i = 0; i < w; i++) { const dy = i * tilt, burnt = i > w - 6 - noise(i + x) * 5;
      rect(x + i, y + dy, 1, 2, burnt ? '#18141c' : c[2]); rect(x + i, y + 2 + dy, 1, 4, burnt ? '#2c262e' : i % 5 ? '#c8b088' : '#94805c'); rect(x + i, y + 6 + dy, 1, 2, burnt ? '#100c12' : c[0]); if (i < 3) rect(x + i, y + 2 + dy, 1, 4, c[1]); }
  };
  const relics = layer(() => {
    ctx.globalAlpha = 0.4; blob(80, 150, 44, 7, ['#18141c', '#18141c'], { rough: 0 }); blob(244, 150, 34, 6, ['#18141c', '#18141c'], { rough: 0 }); ctx.globalAlpha = 1;
    const red = ['#3c1418', '#5c2020', '#84342c'], blue = ['#181c34', '#28304c', '#445070'], green = ['#182420', '#283c30', '#44604c'];
    [[50, 141, 54, red, 0], [56, 133, 46, blue, 0], [48, 125, 50, green, 0.02], [58, 117, 42, red, 0], [54, 109, 46, blue, -0.03], [62, 101, 34, green, 0], [58, 92, 38, red, 0.06]].forEach((b) => book(...b));
    book(98, 146, 20, green, -0.35);
    blob(74, 152, 38, 5, ASH.slice(3), { rough: 0.3 }); blob(76, 92, 15, 2, ASH.slice(3), { rough: 0.3 });
    // kapak: gagang miring, satu bilah lebar bertakik
    const steel = ['#20242c', '#3c444c', '#687078', '#a0a8a4', '#e0e4d4'];
    for (let j = 0; j < 92; j++) for (let q = -2; q < 3; q++) dot(252 - j * 0.16 + q, 60 + j, RAMP.bark.slice(0, 5), 0.6 - q * 0.14 - (j % 14 < 2 && j > 40 ? 0.35 : 0));
    area(210, 62, 252, 116, (x, y) => {
      const u = 250 - x, v = y - 88, half = 7 + Math.pow(u / 36, 1.8) * 19, edge = 37 - v * v * 0.012;
      if (u < 0 || u > edge || Math.abs(v) > half || (Math.abs(v + 6) < 3 - (edge - u) * 0.6 && u > edge - 5)) return;
      dot(x, y, steel, (u > edge - 6 ? 0.9 : 0.5) - v / 70 + (smooth(x, y, 8) - 0.5) * 0.3 - (Math.abs(Math.abs(v) - half + 4) < 0.8 ? 0.25 : 0));
    });
    area(246, 80, 258, 96, (x, y) => dot(x, y, RAMP.bark, 0.7 - (x - 246) / 18)); area(258, 84, 266, 93, (x, y) => { if (Math.abs(y - 88) < (266 - x) * 0.55) dot(x, y, steel, 0.6); });
    blob(240, 152, 24, 5, ASH.slice(3), { rough: 0.3 });
  });
  const dusk = [0, 1].map((side) => layer(() => area(0, 0, 160, 180, (x, y) => { if (x < 140 || (x - 140) * 0.8 < BAYER[(y & 3) * 4 + (x & 3)]) rect(side ? 319 - x : x, y, 1, 1, '#100a10'); })));
  function streetScene({ picked }) {
    street();
    glow(160, 56, 70, 0.4 + Math.sin(t / 24) * 0.06, '#a03c14');
    for (let i = 0; i < 40; i++) if (Math.sin(t / 14 + i * 2.1) > 0.2) rect(146 + noise(i) * 28, 6 + noise(i + 5) * 100, 1, 2, i % 3 ? '#e86028' : '#ffb850'); // retak membara di batang
    relics();
    for (let i = 0; i < 9; i++) if (Math.sin(t / 11 + i * 3) > 0) rect(88 + noise(i) * 12, 94 + i * 6, 2, 1, '#f07030');
    if (picked !== null) { ctx.globalAlpha = 0.62; dusk[1 - picked](); ctx.globalAlpha = 1; }
    for (let i = 0; i < 130; i++) { const v = 0.25 + noise(i + 3) * 0.5, big = v > 0.55; rect((noise(i) * 340 + Math.sin(t / 50 + i) * 12 + t * 0.12) % 340 - 10, (noise(i + 80) * 190 + t * v) % 190 - 5, big ? 2 : 1, big ? 2 : 1, big ? '#e4dccc' : '#a89c94'); }
  }

  /* ---------- lingkaran cahaya di atas cermin air ---------- */
  const HUES = ['#d89c4c', '#f4f0dc', '#9484c4', '#b85c48', '#5c94f0', '#ffd820']; // urutan sama dengan pintu di chapter 7
  const WATER = 118, RX = 160, RY = 62;
  const mirror = layer(() => {
    const c = ['#040308', '#0c0a14', '#1a1624', '#2e2434', '#4c3a44', '#785c50'];
    area(0, 0, 320, 180, (x, y) => dot(x, y, c, y < WATER
      ? 0.4 - Math.hypot(x - RX, y - RY) / 300 + (smooth(x * 1.5, y * 0.12, 16) - 0.5) * 0.4
      : 0.62 - (y - WATER) / 110 - Math.abs(x - RX) / 330 + (smooth(x * 0.4, y * 3, 8) - 0.5) * 0.3 + (y < WATER + 1 ? 0.3 : 0)));
  });
  function ringScene() {
    mirror();
    const c = (t + 260) % 620, e = clamp((c - 90) / 130) - clamp((c - 540) / 80), away = e * e * (3 - 2 * e) * 26, pulse = Math.sin(t / 30) * 0.06;
    glow(RX, RY, 90, 0.42 + pulse, '#806030'); glow(RX, WATER + 14, 70, 0.22 + pulse, '#806030');
    for (let k = 0; k < 6; k++) {
      const mid = -1.571 + k * 1.0472, ox = Math.cos(mid) * away * 1.7, oy = Math.sin(mid) * away * 0.75;
      if (e) { glow(RX + ox + Math.cos(mid) * 32, RY + oy + Math.sin(mid) * 32, 26, e * 0.6, HUES[k]); }
      for (let i = 0; i <= 40; i++) {
        const a = mid + (i / 40 - 0.5) * (1.06 - e * 0.1), taper = 1 + Math.sin(i / 40 * 3.14) * 3;
        const x = RX + ox + Math.cos(a) * 33, y = RY + oy + Math.sin(a) * 33, wob = Math.sin(t / 12 + y / 3) * 2;
        ctx.globalAlpha = 0.34; rect(x - 2 + wob, WATER + (WATER - y) * 0.52, 4, 1, e > 0.4 ? HUES[k] : '#ffe8b0');
        ctx.globalAlpha = 1; rect(x - taper / 2 - 1, y - taper / 2 - 1, taper + 2, taper + 2, e > 0.15 ? HUES[k] : '#d89c4c');
        rect(x - taper / 4, y - taper / 4, Math.max(1, taper / 2), Math.max(1, taper / 2), '#fffce8');
      }
    }
    ctx.globalAlpha = 1;
    for (let k = 0; k < 3; k++) { const u = (t / 200 + k / 3) % 1; ctx.globalAlpha = (1 - u) * 0.5; for (let i = 0; i < 80; i++) { const a = i / 80 * 6.283, y = 148 + Math.sin(a) * u * 26; if (y > WATER) rect(RX + Math.cos(a) * u * 140, y, 3, 1, '#c8a878'); } ctx.globalAlpha = 1; }
    for (let i = 0; i < 30; i++) { const u = (noise(i) + t / 300) % 1; rect(RX + (noise(i + 5) - 0.5) * 200, WATER - u * 110, 1, 1, HUES[i % 6]); }
  }

  // Teks tiap slide ada di js/lang/*-06.js, urutannya harus sama.
  CHAPTERS[6].theme = 'ring';
  CHAPTERS[6].gate = gateScene;
  CHAPTERS[6].slides = [
    { scene: planScene },
    { scene: forgeScene },
    { scene: torchScene, choices: TORCH },
    { scene: sealScene },
    { scene: streetScene, choices: RIVALS },
    { scene: ringScene },
    { scene: ringScene, answers: [0, 1, 2, 1, 0] },
  ];
}
