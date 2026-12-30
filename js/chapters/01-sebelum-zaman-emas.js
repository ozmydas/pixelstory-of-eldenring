// Chapter 1. Semua adegan memakai simbol orisinal, tanpa sosok.
{
  /* ---------- lempeng batu yang pecah (slide 1 dan 6) ---------- */
  const TX = 160, TY = 90, TR = 62;
  const SLATE = ['#1e1c2c', '#383448', '#565062', '#7a7278', '#a0968e', '#ccc0a8', '#f0e4c8'];
  // Titik pusat tiap pecahan; yang pertama di tengah dan selalu hilang.
  const SEEDS = [[0, 0], ...Array.from({ length: 8 }, (_, k) => {
    const a = k * 0.785 + (noise(k + 5) - 0.5) * 0.4, r = 38 + noise(k + 15) * 9;
    return [Math.cos(a) * r, Math.sin(a) * r];
  })];
  function owner(x, y) {
    const u = x - TX, v = y - TY;
    if (Math.hypot(u, v) > TR - smooth(x, y, 8) * 3) return -1;
    const wx = u + (fbm(x, y, 16) - 0.5) * 18, wy = v + (fbm(x + 90, y, 16) - 0.5) * 18;
    let best = 0;
    SEEDS.forEach(([sx, sy], k) => { if (Math.hypot(wx - sx, wy - sy) + (k ? 0 : 12) < Math.hypot(wx - SEEDS[best][0], wy - SEEDS[best][1]) + (best ? 0 : 12)) best = k; });
    return best;
  }
  const eachPixel = (fn) => { for (let y = TY - TR; y <= TY + TR + 4; y++) for (let x = TX - TR; x <= TX + TR; x++) fn(x, y); };
  const stones = SEEDS.map((_, k) => layer(() => eachPixel((x, y) => {
    if (owner(x, y) !== k) {
      for (let d = 1; d < 4; d++) if (owner(x, y - d) === k) { dot(x, y, SLATE, 0.2 - d * 0.04); break; } // tebal batu
      return;
    }
    const r = Math.hypot(x - TX, y - TY), lit = owner(x - 1, y - 1) !== k, dim = owner(x + 1, y + 1) !== k;
    dot(x, y, SLATE, 0.6 - (x - TX + y - TY) / 500 + (fbm(x, y, 16) - 0.5) * 0.5 + (lit ? 0.3 : dim ? -0.3 : 0)
      + (Math.abs(r - 53) < 1 ? -0.28 : Math.abs(r - 55) < 1 ? 0.14 : 0) - (noise(x * 3 + y * 211) > 0.985 ? 0.3 : 0));
  })));
  const shades = SEEDS.map((_, k) => layer(() => eachPixel((x, y) => { if (owner(x, y) === k) rect(x, y, 1, 1, '#0c0608'); })));
  function stone(k, dx, dy) {
    ctx.globalAlpha = 0.45; shades[k](dx + 4, dy + 6); ctx.globalAlpha = 1;
    stones[k](dx, dy);
  }

  const WOOD = ['#1a0e12', '#2c181a', '#442620', '#623a28', '#865432', '#ac7440'];
  const PAPER = ['#6c5038', '#94744c', '#bc9c68', '#dcc48c', '#f0e0b0'];
  // Meja kerja dilihat dari atas; terang di sekitar (lx, ly).
  function table(lx, ly, power) {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const row = Math.floor(y / 26), u = x + row * 137, seam = y % 26 === 25 || u % 210 === 0;
      const grain = smooth(u * 0.25, y * 2 + Math.sin(u / 34 + row) * 5, 8) - 0.5;
      dot(x, y, WOOD, 0.24 + noise(row + 3) * 0.1 + grain * 0.36 + power * Math.max(0, 1 - Math.hypot(x - lx, y - ly) / 260) - (seam ? 0.3 : y % 26 === 0 ? -0.12 : 0));
    }
    for (let y = 12; y < 170; y++) for (let x = 78; x < 246; x++) { // kertas sketsa
      const u = x + (y - 90) * 0.06, torn = smooth(x, y, 4) * 3;
      if (u < 82 + torn || u > 238 - torn || y < 14 + torn || y > 167 - torn) continue;
      const r = Math.hypot(x - TX, y - TY), grid = (x - TX) % 16 === 0 || (y - TY) % 16 === 0;
      const line = Math.abs(r - 66) < 0.8 && (x + y) % 5 < 3;
      dot(x, y, PAPER, 0.5 + power * 0.5 - Math.hypot(x - lx, y - ly) / 600 + (fbm(x, y, 32) - 0.5) * 0.5 - (line ? 0.5 : grid ? 0.13 : 0) - (u > 235 - torn || y > 164 - torn ? 0.2 : 0));
    }
  }
  function stroke(x0, y0, x1, y1, w, ramp, v = 0.6) {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)), a = Math.atan2(y1 - y0, x1 - x0);
    for (let i = 0; i <= n; i++) for (let q = -w / 2; q <= w / 2; q += 0.5) dot(x0 + (x1 - x0) * i / n - Math.sin(a) * q, y0 + (y1 - y0) * i / n + Math.cos(a) * q, ramp, v - q / w * 0.7);
  }
  function tools() {
    ctx.globalAlpha = 0.4; stroke(268, 66, 292, 132, 6, ['#0c0608', '#0c0608']); stroke(30, 158, 62, 118, 5, ['#0c0608', '#0c0608']); ctx.globalAlpha = 1;
    stroke(264, 62, 283, 112, 5, ['#3a1c20', '#7c3428', '#b85c38', '#e89c5c']); // kuas
    stroke(283, 112, 285, 118, 7, RAMP.bark);
    for (let i = -4; i < 5; i++) stroke(286 + i * 0.7, 119, 290 + i * 1.3, 133 - Math.abs(i), 1, ['#4c3828', '#a08460', '#e8d0a0'], 0.5 + noise(i + 9) * 0.5);
    stroke(26, 154, 44, 131, 6, ['#2c181a', '#643420', '#a86434']); stroke(45, 130, 59, 112, 3, ['#30344c', '#7884a4', '#d8e4f0']); // pahat
    for (let i = 0; i < 46; i++) { const a = noise(i + 70) * 6.28, r = 66 + noise(i + 20) * 40; dot(TX + Math.cos(a) * r, TY + Math.sin(a) * r * 0.85, SLATE, 0.4 + noise(i) * 0.5); } // remah batu
  }
  const deskNight = layer(() => {
    table(40, 50, 0.34); tools();
    ctx.globalAlpha = 0.4; blob(44, 62, 23, 14, ['#0c0608', '#0c0608'], { rough: 0 }); ctx.globalAlpha = 1;
    blob(40, 56, 21, 13, ['#4a2418', '#7c4c24', '#b8803c', '#ecc06c'], { rough: 0, tex: 0.15 });
    blob(40, 54, 15, 8, ['#2c1814', '#5c3820', '#94602c'], { rough: 0, tex: 0.1, sx: 0.5, sy: 0.7 });
    for (let y = 30; y < 57; y++) for (let x = 35; x < 46; x++) dot(x, y, ['#8c6848', '#ccac7c', '#f0dcac', '#fff8dc'], 0.85 - (x - 35) / 14 + (y < 33 ? 0.2 : 0));
    rect(36, 57, 3, 2, '#f0dcac'); rect(43, 57, 4, 1, '#ccac7c'); rect(40, 27, 1, 3, '#2c1814');
  });

  function shardScene() {
    deskNight();
    const c = (t + 520) % 1100; // t = 0 (juga saat gerak dikurangi): sudah tersusun
    for (let k = 1; k < 9; k++) {
      if (k === 7) continue; // pecahan kedua yang tidak pernah ditemukan
      const e = clamp((c - k * 44) / 70) - clamp((c - 960 - k * 6) / 70), away = 1 - e * e * (3 - 2 * e);
      const [sx, sy] = SEEDS[k];
      stone(k, sx * (0.09 + away * 1.15) + (noise(k + 30) - 0.5) * 34 * away, sy * (0.09 + away * 0.42) + (noise(k + 60) - 0.5) * 22 * away);
    }
    const f = Math.sin(t / 6) + Math.sin(t / 3.7) * 0.5;
    glow(40, 24, 90, 0.34 + f * 0.03, '#a05820'); glow(40, 22, 20, 0.75, '#ffb850');
    rect(38, 20, 5, 7, '#f08030'); rect(39, 16 + (f > 0), 3, 10, '#ffd45c'); rect(40 + (f > 0.6), 13 + (f < 0), 1, 5, '#ffd45c'); rect(40, 21, 1, 5, '#fffce0');
    for (let i = 0; i < 18; i++) { // debu di cahaya lilin
      const u = (noise(i) + t / 900) % 1;
      if (Math.sin(t / 30 + i * 2) > 0) rect(30 + noise(i + 7) * 190 + Math.sin(t / 60 + i) * 6, 170 - u * 160, 1, 1, '#e8b878');
    }
  }

  const deskDawn = layer(() => { table(230, 0, 0.62); tools(); });
  const dawnRays = layer(() => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const u = x + y * 0.8; if ((u > 170 && u < 214) || (u > 236 && u < 300) || (u > 322 && u < 350)) rect(x, y, 1, 1, '#ffdc98'); } });
  function sproutScene() {
    deskDawn();
    for (let k = 1; k < 9; k++) stone(k, SEEDS[k][0] * 0.02, SEEDS[k][1] * 0.02);
    const p = Math.sin(t / 40) * 0.06;
    glow(TX, TY + 2, 34, 0.65 + p, '#e09030'); glow(TX, TY - 16, 60, 0.3 + p, '#c88030');
    blob(TX, TY + 5, 10, 5, ['#241418', '#3c2420', '#5c3c28', '#84603c'], { rough: 0.4 });
    const bend = (h) => Math.sin(h / 13) * 3 + Math.sin(t / 45) * h * 0.05;
    for (let h = 0; h < 44; h++) { const x = TX + bend(h), y = TY + 5 - h; rect(x - 1, y, h < 26 ? 4 : 3, 1, '#7c4c1c'); rect(x, y, 2, 1, h % 9 < 6 ? '#f4c050' : '#cc8a30'); }
    [[14, -1, 13], [21, 1, 15], [30, -1, 12], [36, 1, 10], [43, -1, 8], [43, 1, 7]].forEach(([h, s, len], n) => { // daun berpasangan
      const x0 = TX + bend(h), sway = Math.sin(t / 32 + n) * 1.2;
      for (let i = 0; i < len; i++) {
        const u = i / len, w = Math.sin(Math.pow(u, 0.7) * 3.1) * len * 0.26, y = TY + 5 - h - u * len * 0.55 + u * u * (4 + sway);
        rect(x0 + s * i, y - w - 1, 1, w * 2 + 3, '#8c5420');
        rect(x0 + s * i, y - w, 1, w + 1, '#ffe48c'); rect(x0 + s * i, y + 1, 1, w, '#eca838');
        if (i < len - 2) rect(x0 + s * i, y, 1, 1, '#fffce0');
      }
    });
    ctx.globalAlpha = 0.1 + p * 0.3; dawnRays(); ctx.globalAlpha = 1;
    for (let i = 0; i < 26; i++) {
      const u = (noise(i) + t / (160 + noise(i + 4) * 120)) % 1;
      rect(TX + (noise(i + 8) - 0.5) * 70 * (0.4 + u) + Math.sin(t / 20 + i) * 3, TY + 4 - u * 84, 1, u < 0.4 ? 2 : 1, u < 0.5 ? '#fffce0' : '#ffd45c');
    }
  }

  /* ---------- kolam kehidupan ---------- */
  const PX = 160, PY = 118, PW = 104, PH = 38;
  const LIFE = ['#3c1024', '#6c1c2c', '#a83c2c', '#dc7030', '#f8ac48', '#ffe088', '#fffce0'];
  const cave = layer(() => {
    const c = ['#0a0c1a', '#121628', '#1e2236', '#322e42', '#4e3e48', '#7c5a4c', '#b88858'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const d = Math.hypot((x - PX) / 1.5, y - PY);
      dot(x, y, c, 0.52 - d / 260 + (fbm(x, y, 32) - 0.5) * 0.75 - (Math.abs(fbm(x + 40, y * 0.6, 32) - 0.5) < 0.012 ? 0.2 : 0));
    }
    for (let i = 0; i < 26; i++) { // akar tua menggantung dari langit-langit
      const x0 = i * 13 + noise(i) * 9, len = 16 + noise(i + 5) * 34 + Math.abs(x0 - PX) * 0.24, w = 2 + noise(i + 8) * 5;
      for (let y = 0; y < len; y++) { const q = w * (1 - y / len) + 1, x = x0 + Math.sin(y / 11 + i) * 4; for (let k = 0; k < q; k++) dot(x + k, y, c, 0.2 + y / len * 0.3 + (k / q) * (x0 < PX ? 0.35 : -0.1) + noise(k + i * 7) * 0.1); }
    }
    for (let i = 0; i < 42; i++) { // bibir kolam dari batu alam
      const a = i / 42 * 6.283 - 1.571, b = i % 2 ? a : -3.142 - a; // dari belakang ke depan
      const s = 0.65 + (Math.sin(b) + 1) * 0.3;
      blob(PX + Math.cos(b) * (PW + 7), PY + Math.sin(b) * (PH + 6), (12 + noise(i) * 7) * s, (9 + noise(i + 3) * 5) * s, c.slice(1), { rough: 0.15, tex: 0.3, sx: -Math.cos(b) * 0.9, sy: Math.sin(b) > 0 ? -1 : 0.7, base: 0.42 });
    }
  });
  // Pusaran: 12 gambar yang menyambung tanpa putus.
  const swirl = Array.from({ length: 12 }, (_, f) => layer(() => {
    for (let y = -PH; y <= PH; y++) for (let x = -PW; x <= PW; x++) {
      const u = x / PW, v = y / PH, r = Math.hypot(u, v);
      if (r > 1) continue;
      const a = Math.atan2(v, u), q = f / 12 * 6.283, tw = Math.log(r + 0.12) * 5;
      dot(PX + x, PY + y, LIFE, 0.92 - r * 0.78 + Math.sin(a * 3 + tw - q) * 0.17 + Math.sin(a * 6 + tw * 2.3 - q * 2) * 0.08 + (r > 0.95 ? 0.12 : 0));
    }
  }));
  // Bentuk hidup: daun, sirip, bulu, tanduk. '#' = badan, '+' = garis terang.
  const SHAPES = [
    ['..........##', '.......####+', '.....####+#.', '...#####+##.', '..#####+###.', '.#####+####.', '.####+####..', '.###+####...', '.##+###.....', '.#+##.......', '.+..........', '+...........'],
    ['.......##...', '.....###+...', '....###+#...', '...###+##...', '..###+##+...', '..##+##+#...', '.##+##+##...', '.#+##+##+#..', '##+#+##+###.', '#+#+##+#####', '++++++++++++', '.##########.'],
    ['.........##.', '.......###+.', '......###+#.', '....####+##.', '...####+#...', '..####+####.', '..###+####..', '.###+##.....', '.##+#####...', '..+####.....', '.+..........', '+...........'],
    ['..........+.', '.........+#.', '.........+#.', '........+##.', '.......+##..', '......+###..', '....++###...', '..++####....', '.+#####.....', '+#####......', '+####.......', '.##.........'],
  ];
  const HUES = [['#8ccc50', '#e8ffb0'], ['#48b8d0', '#d0fcff'], ['#e8dcc0', '#ffffff'], ['#d07840', '#ffd8a0'], ['#50b890', '#c8ffe0'], ['#7488e8', '#e0e4ff'], ['#d870a0', '#ffd8ec'], ['#c0a040', '#fff4b0']];
  const forms = HUES.map(([body, line], k) => layer(() => {
    const src = SHAPES[k % 4], at = (x, y) => src[y]?.[x] ?? '.', big = {};
    src.forEach((row, y) => [...row].forEach((c, x) => { // Scale2x: dua kali lebih besar, tepinya tetap halus
      const [a, b, l, d] = [at(x, y - 1), at(x + 1, y), at(x - 1, y), at(x, y + 1)];
      const put = (i, j, v) => { if (v !== '.') big[`${x * 2 + i + 1},${y * 2 + j + 1}`] = v; };
      put(0, 0, l === a && l !== d && a !== b ? a : c); put(1, 0, a === b && a !== l && b !== d ? b : c);
      put(0, 1, d === l && d !== b && l !== a ? l : c); put(1, 1, b === d && b !== a && d !== l ? d : c);
    }));
    const cells = Object.entries(big).map(([p, c]) => [...p.split(',').map(Number), c]);
    cells.forEach(([x, y]) => { rect(x - 1, y, 3, 1, '#1c1020'); rect(x, y - 1, 1, 3, '#1c1020'); });
    cells.forEach(([x, y, c]) => rect(x, y, 1, 1, c === '+' ? line : body));
  }, 26, 26));

  function poolScene({ actedAt }) {
    const age = actedAt === null ? 0 : reduced ? 90 : Math.min(90, t - actedAt), e = Math.pow(age / 90, 2) * (3 - 2 * age / 90);
    const spin = actedAt === null ? 0 : reduced ? 0 : t - actedAt;
    cave();
    ctx.globalAlpha = 0.55 + e * 0.45; swirl[Math.floor(t / (e > 0.5 ? 4 : 9)) % 12](); ctx.globalAlpha = 1;
    glow(PX, PY, 100, 0.16 + e * 0.38 + Math.sin(t / 30) * 0.04, '#b05020');
    HUES.map((h, k) => {
      const a = k * 0.785 + t / 260 + e * 5 + spin / 34, r = 1 - e * (0.62 + (k % 3) * 0.1);
      return { h, k, x: PX + Math.cos(a) * 88 * r, y: PY - 46 * (1 - e) + Math.sin(a) * 34 * r + Math.sin(t / 24 + k * 2) * 2, back: Math.sin(a) };
    }).sort((p, q) => p.back - q.back).forEach(({ h, k, x, y }) => {
      if (e < 0.98) { // titik warna dan pantulannya
        glow(x, y, 24, 0.7 * (1 - e), h[0]);
        ctx.globalAlpha = 0.45 * (1 - e); rect(x - 6, y + 46, 13, 1, h[1]); rect(x - 3, y + 48, 7, 1, h[1]); ctx.globalAlpha = 1;
      }
      ctx.globalAlpha = 1 - e * 0.35; forms[k](x - 13, y - 13); ctx.globalAlpha = 1;
      for (let j = 1; j < 9 && e > 0.05; j++) { ctx.globalAlpha = e * (1 - j / 9); rect(PX + (x - PX) * (1 + j * 0.02) - (y - PY) * j * 0.1, y + (x - PX) * j * 0.018, 2, 1, h[1]); } // ekor yang melebur
      ctx.globalAlpha = 1;
    });
    glow(PX, PY, 46, e * 0.7, '#ffb860');
    for (let i = 0; i < 34; i++) {
      const u = (noise(i) + t / (130 + noise(i + 4) * 130)) % 1;
      rect(PX + (noise(i + 8) - 0.5) * 170 * (1 - u * 0.4) + Math.sin(t / 18 + i) * 3, PY + 14 - u * (70 + e * 50), 1, u < 0.4 ? 2 : 1, e > 0.5 || i % 3 ? '#ffd888' : HUES[i % 8][0]);
    }
  }

  /* ---------- takhta kosong di pulau melayang ---------- */
  const STORM = ['#1c2438', '#2c3a50', '#446070', '#6c8488', '#a0a894', '#d4c498', '#f8e4b0'];
  const RUIN = ['#1c1a28', '#34303e', '#544c54', '#7c7068', '#ac9c80', '#dccca0', '#f8ecc4'];
  const stormSky = layer(() => sky(STORM, 170, 160, 74, 0.5));
  const stormClouds = layer(() => {
    [[50, 44, 150, 5], [240, 30, 130, 17], [400, 52, 160, 29], [560, 36, 140, 63]].forEach(([x, y, w, s]) => tiled(x, (q) => cloud(q, y, w, ['#3c5064', '#54707c', '#7c9490', '#acb09c', '#dcd0a8'], s, 0.3)));
  }, 640);
  const seaClouds = layer(() => {
    for (let i = 0; i < 12; i++) tiled(i * 54 + 20, (q) => cloud(q, 176 + (i % 3) * 5, 120, ['#54707c', '#7c9490', '#acb09c', '#dcd0a8', '#fcf0cc'], i * 13 + 3, 0));
  }, 640);
  // Batu melayang: datar di atas, meruncing ke bawah.
  function islet(cx, y0, w, h, ramp) {
    for (let y = 0; y < h; y++) {
      const k = y / h, q = w * Math.pow(1 - k, 0.75), L = q * (0.82 + smooth(y * 2, cx, 8) * 0.4), R = q * (0.82 + smooth(y * 2, cx + 50, 8) * 0.4);
      for (let x = Math.floor(-L); x <= R; x++) dot(cx + x, y0 + y, ramp, 0.6 - k * 0.4 - x / w * 0.22 + (smooth(cx + x + y * 0.3, y * 0.45, 8) - 0.5) * 0.7 + (y < 3 ? 0.25 : 0));
    }
  }
  const farIsles = layer(() => {
    const haze = ['#3c5064', '#54707c', '#7c9490', '#a4ac9c'];
    islet(44, 92, 28, 30, haze); column(34, 66, 93, 6, haze, { light: 1 }); column(48, 74, 93, 6, haze, { light: 1, broken: true });
    islet(284, 78, 24, 34, haze); castle([[270, 7, 16], [278, 6, 24, 1], [286, 9, 11]], 79, haze, -1);
    islet(92, 60, 9, 12, haze); islet(232, 48, 11, 14, haze);
  });
  const paintIsle = () => {
    islet(160, 122, 84, 50, RUIN);
    [[92, 78, 1], [112, 58, 0], [200, 62, 1], [222, 88, 1]].forEach(([x, y, broken]) => column(x, y, 123, 9, RUIN, { light: x < 160 ? 1 : -1, broken: !!broken }));
    for (let k = 0; k < 3; k++) bricks(124 + k * 6, 119 - k * 5, 72 - k * 12, 5, RUIN, 0.66, 0); // undakan
    // sandaran tinggi berujung retak
    for (let y = 44; y < 106; y++) for (let x = 140; x < 181; x++) {
      const u = x - 160, a = Math.abs(u), top = 48 + a * 0.45 - (a > 14 ? 7 : 0) + (u > 4 && u < 15 ? smooth(x, 9, 4) * 10 : 0);
      if (y < top || a > 19) continue;
      const frame = a > 14 || y < top + 4, r = Math.hypot(u, y - 72);
      dot(x, y, RUIN, (frame ? 0.72 : 0.36) - u / 60 + (smooth(x, y, 8) - 0.5) * 0.3 + (a === 14 ? -0.3 : 0) + (!frame && Math.abs(r - 8) < 0.8 ? 0.35 : !frame && r < 2 ? 0.3 : 0));
    }
    for (let y = 86; y < 109; y++) for (let x = 134; x < 187; x++) { // dudukan dan sandaran tangan
      const a = Math.abs(x - 160), arm = a > 16;
      if (!arm && y < 93) continue;
      dot(x, y, RUIN, (arm ? (y < 89 ? 0.95 : 0.6) : y < 97 ? 0.98 : 0.4) - (x - 160) / 80 - (a === 16 || a === 17 ? 0.3 : 0) + (smooth(x, y, 4) - 0.5) * 0.2);
    }
    [[132, 121, 6, 4], [190, 121, 8, 5], [240, 124, 5, 3], [84, 125, 5, 3]].forEach(([x, y, a, b]) => blob(x, y, a, b, RUIN, { rough: 0.3, tex: 0.6 }));
    for (let i = 0; i < 50; i++) { const x = 82 + noise(i + 11) * 156, h = 1 + noise(i) * 4; for (let j = 0; j < h; j++) rect(x + (j > 2), 122 - j, 1, 1, j > 1 ? '#b8a85c' : '#5c6440'); } // rumput kering
  };
  const throneIsle = layer(paintIsle);
  const isleShade = layer(() => { // bentuk pulau yang sama, satu warna gelap
    const real = ctx;
    real.fillStyle = '#0a0c1c';
    ctx = { fillRect: (...a) => real.fillRect(...a) };
    paintIsle();
    ctx = real;
  });
  // Bayangan sepasang sayap; tiga posisi kepak.
  const wings = [1, 0.8, 0.6].map((q) => layer(() => {
    const wrist = [52, 8], tips = [[158, 66], [112, 98], [66, 112], [20, 104]], P = (x, y) => [x, 72 + (y - 60) * q];
    const top = (x) => (x < 52 ? 58 - Math.sin(x / 52 * 1.571) * 50 : 8 + Math.pow((x - 52) / 106, 1.8) * 58);
    const low = (x) => { // tepi bawah melengkung di antara ujung jari
      const pts = [...tips, [0, 92]], i = pts.findIndex((p) => p[0] <= x), [bx, by] = pts[i], [ax, ay] = pts[Math.max(0, i - 1)];
      const u = ax === bx ? 0 : (x - bx) / (ax - bx);
      return by + (ay - by) * u - Math.sin(u * 3.1416) * 15;
    };
    for (const s of [-1, 1]) {
      for (let x = 0; x < 158; x++) { const y0 = P(x, top(x))[1], y1 = P(x, low(x))[1]; rect(160 + s * x, y0, 1, Math.max(2, y1 - y0), '#18203c'); }
      tips.forEach(([x, y]) => { for (let i = 0; i <= 120; i++) { const [px, py] = P(wrist[0] + (x - wrist[0]) * i / 120, wrist[1] + (y - wrist[1]) * i / 120 - Math.sin(i / 38.2) * 7); rect(160 + s * px, py, 2, 2, '#080a18'); } });
      for (let x = 0; x < 158; x++) rect(160 + s * x, P(x, top(x))[1], 1, 4 - x / 60, '#080a18');
    }
  }));

  function throneScene() {
    const bob = Math.sin(t / 60) * 2, pass = Math.cos(t / 190);
    stormSky();
    ctx.globalAlpha = 0.55; wings[[0, 1, 2, 1][(t >> 5) & 3]](Math.sin(t / 190) * 60, -8); ctx.globalAlpha = 1;
    scroll(stormClouds, t * 0.08);
    glow(160, 74, 90, 0.24 + Math.sin(t / 50) * 0.04, '#b89050');
    farIsles(0, Math.sin(t / 70) * 2);
    throneIsle(0, bob);
    ctx.globalAlpha = 0.1 + pass * pass * 0.35; isleShade(0, bob); ctx.globalAlpha = 1; // paling teduh saat sayap tepat di atas
    for (let i = 0; i < 22; i++) { // kerikil yang lepas
      const u = (noise(i) + t / (110 + noise(i + 6) * 120)) % 1, x = 104 + noise(i + 12) * 112, y0 = 168 - Math.abs(x - 160) * 0.62 + bob;
      rect(x, y0 - 14 + u * u * 70, 1 + i % 3, 1 + i % 2, i % 3 ? '#7c7068' : '#34303e');
    }
    scroll(seaClouds, t * 0.2);
    for (let i = 0; i < 20; i++) rect((noise(i + 40) * 340 + t * (0.5 + noise(i) * 0.6)) % 340 - 10, 20 + noise(i + 70) * 130 + Math.sin(t / 25 + i) * 4, 2, 1, '#f8e4b0'); // debu angin
  }

  /* ---------- bintang jatuh ---------- */
  const SX = 178, SY = 142;
  const plain = layer(() => {
    sky(['#060818', '#0a1028', '#121a40', '#20285c', '#383870', '#5c4c80', '#8c6888'], 150, 178, 150, 0.35);
    for (let i = 0; i < 260; i++) { // pita bintang jauh
      const x = noise(i + 300) * 320, y = 92 - x * 0.24 + (noise(i + 700) + noise(i + 900) - 1) * 44;
      if (y > 0) rect(x, y, 1, 1, i % 5 ? '#5c5c94' : '#c8c8e8');
    }
    const c = ['#0e1230', '#181e44', '#262c5a', '#404070', '#6c5c80'];
    [[24, 104], [70, 112], [118, 118], [214, 116], [262, 106], [306, 98]].forEach(([x, y], i) => peak(x, y, 132, 1.3, c, { light: x < SX ? 1 : -1, haze: '#262c5a', seed: i * 8 + 1 }));
    ground(320, (x) => 128 + Math.sin(x / 37) * 1.5, ['#0a0e20', '#121a30', '#1c2a40', '#2c4050', '#486064', '#7c8878'], 0.5);
    [[34, 150, 10, 7], [52, 155, 6, 4], [288, 158, 13, 8], [262, 150, 5, 3], [96, 170, 9, 5]].forEach(([x, y, a, b]) => blob(x, y, a, b, ['#0e1226', '#1c2238', '#343a50', '#565c70', '#8c8c94'], { sx: x < SX ? 0.6 : -0.6, rough: 0.3 }));
  });
  // Riak bersegi enam, rebah di tanah.
  function ripple(r, alpha, c, turn) {
    ctx.globalAlpha = clamp(alpha);
    for (let k = 0; k < 6; k++) {
      const p = (n) => [Math.cos(n * 1.0472 + turn) * r, Math.sin(n * 1.0472 + turn) * r * 0.26], [x0, y0] = p(k), [x1, y1] = p(k + 1), n = Math.ceil(r);
      for (let i = 0; i < n; i += 2) { const x = SX + x0 + (x1 - x0) * i / n, y = SY + y0 + (y1 - y0) * i / n; if (y > 130) rect(x, y, 2, 1, c); }
    }
    ctx.globalAlpha = 1;
  }
  function starShape(x, y, r) {
    glow(x, y, r * 4, 0.6, '#e09830'); glow(x, y, r * 2, 0.8, '#ffe090');
    for (let j = -r; j <= r; j++) { const w = Math.floor(Math.pow(1 - Math.abs(j) / r, 2) * r * 0.5); rect(x - w, y + j, w * 2 + 1, 1, '#ffe48c'); rect(x + j, y, 1, 1, '#ffe48c'); }
    rect(x - 1, y - 1, 3, 3, '#ffffff');
  }

  function starScene({ actedAt }) {
    plain(); stars(80, 110);
    const age = actedAt === null ? -1 : reduced ? 150 : t - actedAt, FALL = 46;
    if (age < 0) {
      const r = 6 + Math.round(Math.sin(t / 18) + 1);
      return starShape(58, 26, r);
    }
    if (age < FALL) {
      const u = Math.pow(age / FALL, 1.7);
      for (let i = 40; i >= 0; i--) { // ekor emas
        const q = Math.max(0, u - i * 0.012), x = 58 + (SX - 58) * q, y = 26 + (SY - 26) * q, w = i < 8 ? 3 : i < 22 ? 2 : 1;
        ctx.globalAlpha = 1 - i / 42; rect(x, y, w + 2, w, i < 10 ? '#fffce0' : i < 24 ? '#ffd45c' : '#c87a28');
      }
      ctx.globalAlpha = 1;
      return starShape(58 + (SX - 58) * u, 26 + (SY - 26) * u, 7);
    }
    const a = age - FALL, calm = Math.min(1, a / 40);
    glow(SX, SY, 110, 0.5 - calm * 0.18 + Math.sin(t / 26) * 0.04, '#b07028');
    for (let k = 0; k < 6; k++) {
      const u = (a / 170 + k / 6) % 1, r = 8 + u * 150;
      if (r < 8 + a * 2.2) { ripple(r, (1 - u) * 0.95, u < 0.4 ? '#fff0b0' : '#eca838', k * 0.52); ripple(r - 3, (1 - u) * 0.4, '#c87a28', k * 0.52); }
    }
    for (let j = 0; j < 142; j++) if ((j + (t >> 1)) % 7) { ctx.globalAlpha = 0.25 + j / 190; rect(SX, SY - 142 + j, 1, 1, '#ffe48c'); } // berkas tipis ke langit
    ctx.globalAlpha = 1;
    starShape(SX, SY - 2, 9);
    for (let i = 0; i < 40; i++) {
      const u = (noise(i) + a / (100 + noise(i + 5) * 110)) % 1;
      rect(SX + (noise(i + 9) - 0.5) * 190 * Math.min(1, a / 60), SY + (noise(i + 19) - 0.3) * 24 - u * 60, 1, u < 0.4 ? 2 : 1, i % 3 ? '#ffd45c' : '#fffce0');
    }
    if (a < 12 && !reduced) { ctx.globalAlpha = 1 - a / 12; rect(0, 0, 320, 180, '#fff8e0'); ctx.globalAlpha = 1; }
  }

  /* ---------- dua kisah: kota bawah tanah dan api hitam ---------- */
  const FOES = [
    { id: 'Eternal Cities', crop: [44, 62, 64, 64] },
    { id: 'Gloam-Eyed Queen', crop: [208, 56, 64, 80] },
  ];
  const split = (y) => 160 + (90 - y) * 0.16; // garis pembelah sedikit miring
  const LAKE = 134;
  const twoTales = layer(() => {
    const cavern = ['#050a18', '#0a1428', '#12243c', '#1c3a54', '#2c5a70', '#54909c', '#9cd4cc'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 180; x++) dot(x, y, cavern, 0.34 - Math.hypot(x - 78, (y - 104) * 1.2) / 330 + (fbm(x, y, 64) - 0.5) * 0.4);
    for (let x = 0; x < 180; x++) { // langit-langit gua dan stalaktit
      const h = 14 + smooth(x, 3, 32) * 16 + Math.pow(smooth(x, 40, 8), 3) * 30 + Math.abs(x - 80) * 0.12;
      for (let y = 0; y < h; y++) dot(x, y, cavern, 0.12 + (y / h) * 0.2 + (smooth(x * 1.5, y * 0.4, 8) - 0.5) * 0.35 + (h - y < 2 ? 0.12 : 0));
    }
    const back = ['#0c1c34', '#143048', '#20485c', '#306474'], town = ['#0c1830', '#183450', '#2c5870', '#548c98', '#a0d0c4'];
    castle([[14, 9, 26], [26, 7, 40, 1], [38, 10, 30], [52, 8, 52, 1], [66, 12, 40], [84, 8, 58, 1], [98, 10, 34], [112, 7, 44, 1], [124, 11, 26]], LAKE - 4, back, 1, '#5cb0b8');
    castle([[8, 12, 14], [22, 8, 24, 1], [32, 14, 18], [48, 9, 34, 1], [59, 16, 24], [71, 10, 48, 1], [83, 15, 22], [100, 8, 30, 1], [110, 15, 16], [127, 8, 22, 1], [137, 12, 12]], LAKE, town, -1, '#d8fff0');
    for (let k = 0; k < 4; k++) for (let x = 62 + k * 18, i = 0; i < 18; i++) { const y = 121 + Math.pow((i - 9) / 9, 2) * 6; dot(x + i, y, town, 0.8); dot(x + i, y + 1, town, 0.4); } // jembatan lengkung
    for (let y = LAKE; y < 180; y++) for (let x = 0; x < 180; x++) dot(x, y, cavern, 0.5 - (y - LAKE) / 90 - Math.abs(x - 78) / 300 + (smooth(x * 0.5, y * 3, 8) - 0.5) * 0.4 + (y < LAKE + 1 ? 0.3 : 0));
    [[8, 176, 24, 13], [132, 178, 20, 10], [54, 182, 16, 8]].forEach(([x, y, a, b]) => blob(x, y, a, b, cavern.slice(0, 5), { rough: 0.35, base: 0.3 }));

    const hall = ['#0a0612', '#180c20', '#2a1430', '#442040', '#6c3450', '#a05c64', '#d8a088'];
    const right = (x, y) => x > split(y);
    const clip = (fn) => { const real = ctx, put = real.fillRect.bind(real); ctx = { set fillStyle(c) { real.fillStyle = c; }, fillRect: (x, y, w, h) => { if (right(x, y)) put(x, y, w, h); } }; fn(); ctx = real; };
    clip(() => {
      bricks(140, 0, 180, 146, hall, 0.3, 0);
      for (let y = 18; y < 146; y++) for (let x = 200; x < 281; x++) { // ceruk
        const u = x - 240, r = y < 58 ? Math.hypot(u, y - 58) : Math.abs(u);
        if (r < 40) dot(x, y, hall, r > 36 ? 0.62 - u / 160 : 0.2 - r / 400 + (fbm(x, y, 32) - 0.5) * 0.3);
      }
      [174, 292].forEach((x) => column(x, 10, 148, 14, hall, { light: x < 240 ? 1 : -1 }));
      for (let y = 146; y < 180; y++) for (let x = 140; x < 320; x++) dot(x, y, hall, 0.4 - (y - 146) / 130 - Math.abs(x - 240) / 260 + (smooth(x, y * 2, 8) - 0.5) * 0.2 + ((x - 240) * 12 / (y - 120) % 14 < 1 ? -0.15 : 0));
      for (let k = 0; k < 3; k++) bricks(206 - k * 8, 146 + k * 7, 68 + k * 16, 7, hall, 0.62 - k * 0.08, 0);
      bricks(220, 130, 40, 16, hall, 0.55, 0); bricks(215, 126, 50, 5, hall, 0.75, 0); // altar
    });
    for (let y = 0; y < 180; y++) { const x = split(y) + (smooth(3, y, 8) - 0.5) * 3; rect(x - 3, y, 7, 1, '#04030a'); rect(x - 1, y, 2, 1, y % 7 ? '#b8803c' : '#ffe48c'); }
  });
  const crown = layer(() => { // mahkota orisinal: lingkar miring dengan lima duri tak sama tinggi
    const g = ['#3a1c20', '#74441c', '#b4782c', '#e8b848', '#fff0a8'];
    for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; if (Math.sin(a) < 0) dot(240 + Math.cos(a) * 16, 117 + Math.sin(a) * 4, g, 0.25); }
    [[-15, 11], [-8, 16], [0, 22], [8, 14], [15, 18]].forEach(([dx, h], k) => { for (let j = 0; j < h; j++) { const w = (1 - j / h) * 3; for (let q = -w; q <= w; q++) dot(240 + dx + q + (k - 2) * j * 0.14, 118 + (4 - Math.abs(dx) * 0.2) - j, g, 0.65 - q / 8); } });
    for (let x = -16; x <= 16; x++) { const y = 117 + Math.sqrt(1 - x * x / 290) * 4; for (let j = 0; j < 6; j++) dot(240 + x, y + j, g, 0.75 - x / 50 - (j > 3 ? 0.35 : j ? 0 : -0.2)); }
    [-9, 0, 9].forEach((x) => { rect(239 + x, 122 - Math.abs(x) * 0.1, 3, 2, '#7c50c8'); rect(239 + x, 122 - Math.abs(x) * 0.1, 1, 1, '#e0c8ff'); });
  });
  const veil = [layer(() => { for (let y = 0; y < 180; y++) rect(0, y, Math.floor(split(y)) - 3, 1, '#04030a'); }),
    layer(() => { for (let y = 0; y < 180; y++) rect(split(y) + 4, y, 170, 1, '#04030a'); })];

  // Lidah api: [geser x, tinggi, lebar]. grow menebalkan tepi.
  const TONGUES = [[-11, 40, 7], [11, 50, 7], [-4, 60, 8], [2, 78, 11]];
  function flame(grow, c) {
    TONGUES.forEach(([dx, h, w], n) => {
      for (let j = -grow; j < h + grow * 2; j++) {
        const u = clamp(j / h), sway = Math.sin(j / 11 - t / 9 + n * 2) * 6 * u * u + Math.sin(j / 5 - t / 5 + n) * 1.6 * u;
        const q = w * (0.75 + Math.sin(Math.min(1, u * 3) * 3.1416) * 0.3) * Math.pow(1 - u, 0.8) + grow * (1 - u * 0.75);
        rect(240 + dx * (1 - u * 0.3) + sway - q, 113 - j, Math.ceil(q * 2), 1, c);
      }
    });
  }
  function foesScene({ picked }) {
    twoTales();
    for (let i = 0; i < 64; i++) { // bintang tiruan di langit-langit gua, beserta pantulannya
      const x = 4 + noise(i + 21) * 158, y = 8 + Math.pow(noise(i + 51), 1.4) * 62, on = Math.sin(t / 26 + i * 1.7);
      if (on > -0.5) rect(x, y, 1, 1, on > 0.4 ? '#f0ffff' : '#70b8d0');
      if (i % 9 === 0 && on > 0.3) { rect(x - 1, y, 3, 1, '#a8e8f0'); rect(x, y - 1, 1, 3, '#a8e8f0'); }
      if (i % 2 && x < 150) rect(x + Math.sin(t / 20 + i) * 1.5, 178 - y * 0.6, 2, 1, '#4c90a4');
    }
    glow(78, 104, 70, 0.22 + Math.sin(t / 44) * 0.05, '#2c8098');
    for (let i = 0; i < 12; i++) if (Math.sin(t / 16 + i * 2) > 0) rect(16 + i * 11, LAKE + 3 + noise(i) * 14, 5, 1, '#9cd4cc');

    glow(240, 84, 62, 0.5 + Math.sin(t / 13) * 0.05, '#6c30a0');
    flame(4, '#3c1c68'); flame(2, '#8c4cd8'); flame(1, '#e0c0ff'); flame(0, '#08040e');
    for (let i = 0; i < 9; i++) { // urat ungu di dalam nyala
      const u = (noise(i + 33) + t / 90) % 1;
      rect(240 + (noise(i + 3) - 0.5) * 16 * (1 - u) + Math.sin(u * 9 + i) * 2, 108 - u * 52, 1, 4, '#3c1c68');
    }
    crown();
    for (let i = 0; i < 18; i++) {
      const u = (noise(i) + t / (80 + noise(i + 4) * 70)) % 1;
      rect(240 + (noise(i + 8) - 0.5) * 44 + Math.sin(t / 12 + i) * 3, 108 - u * 88, 1, u < 0.5 ? 2 : 1, i % 3 ? '#b478f0' : '#08040e');
    }
    if (picked !== null) { ctx.globalAlpha = 0.6; veil[1 - picked](); ctx.globalAlpha = 1; }
  }

  // Teks tiap slide ada di js/lang/*-01.js, urutannya harus sama.
  CHAPTERS[1].theme = 'ancient';
  CHAPTERS[1].slides = [
    { scene: shardScene },
    { scene: poolScene },
    { scene: throneScene },
    { scene: starScene },
    { scene: foesScene, choices: FOES },
    { scene: sproutScene, answers: [1, 0, 2, 1, 0] },
  ];
}
