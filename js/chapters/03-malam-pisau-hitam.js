// Chapter 3. Semua adegan memakai simbol dan desain orisinal. Peti segel (sealedBox) berasal dari Chapter 2.
{
  const GOLD = ['#3a1c14', '#74441c', '#b4782c', '#e8b848', '#ffe488', '#fffce0'];
  const DEAD = ['#1c2024', '#3c4444', '#687068', '#9ca494', '#d4d8c0'];
  const BLADE = ['#050308', '#120a16', '#2a1424', '#5c1c2c', '#c03830'];
  const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
  function strand(x0, y0, x1, y1, w, ramp, v = 0.6) {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)), a = Math.atan2(y1 - y0, x1 - x0);
    for (let i = 0; i <= n; i++) for (let q = -w / 2; q <= w / 2; q += 0.5) dot(x0 + (x1 - x0) * i / n - Math.sin(a) * q, y0 + (y1 - y0) * i / n + Math.cos(a) * q, ramp, v - q / w * 0.7);
  }

  /* ---------- boneka dan benang emas ---------- */
  const attic = layer(() => {
    const c = ['#080a18', '#10142a', '#1a2140', '#28325a', '#3e4c78', '#6478a0', '#a4bcd4'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const k = Math.floor(x / 23), seam = x % 23 === 22;
      dot(x, y, c, 0.36 + (noise(k + 4) - 0.5) * 0.1 + (smooth(x * 2, y * 0.3 + k * 40, 8) - 0.5) * 0.24 - Math.hypot(x - 236, y - 70) / 620 - (seam ? 0.2 : x % 23 === 0 ? -0.06 : 0));
    }
    for (let y = 4; y < 116; y++) for (let x = 188; x < 300; x++) { // jendela bundar dan bulan
      const r = Math.hypot(x - 244, y - 60);
      if (r > 52) continue;
      if (r > 44) { dot(x, y, c, 0.62 - (x - 244 + y - 60) / 190 - (r > 50 || r < 45 ? 0.3 : 0) + (smooth(x, y, 4) - 0.5) * 0.2); continue; }
      const m = Math.hypot(x - 256, y - 48);
      if (Math.abs(x - 244) < 2 || Math.abs(y - 60) < 2) rect(x, y, 1, 1, '#10142a');
      else if (m < 18) dot(x, y, ['#7c94bc', '#b4c8dc', '#e4f0f4', '#ffffff'], 0.95 - m / 50 - (smooth(x, y, 8) > 0.6 ? 0.3 : 0));
      else dot(x, y, ['#141c40', '#22305e', '#3a4e84', '#6480b0'], 0.85 - m / 62 + (fbm(x, y * 2, 32) - 0.5) * 0.4);
    }
    for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - 110) / 40, u = 160 + (x - 160) / z; dot(x, y, c, 0.46 - (y - 146) / 150 + (smooth(u * 0.4, y * 3, 8) - 0.5) * 0.3 - (Math.floor((y - 146) / 8.5) !== Math.floor((y - 147) / 8.5) ? 0.2 : 0) + Math.max(0, 1 - Math.hypot((x - 130) / 2, y - 162) / 38) * 0.35); }
    for (let y = 0; y < 146; y++) for (let x = 0; x < 34; x++) if (x < 24 + smooth(3, y, 16) * 8 + Math.sin(y / 30) * 3) dot(x, y, ['#0c0a1c', '#1c1838', '#302a58', '#4c447c'], 0.4 + Math.sin(x / 3 + smooth(x, y, 32) * 4) * 0.3); // tirai
  });
  const WOODEN = ['#3c2028', '#74443c', '#ac7450', '#dcac78', '#f8dcac', '#fff4d8'];
  // [titik tarik di atas, letak saat longgar, letak saat tegang]
  const PULLS = [[[140, 0], [141, 57], [138, 46]], [[84, 0], [110, 122], [92, 64]], [[190, 0], [168, 124], [184, 58]], [[108, 0], [126, 140], [112, 122]], [[166, 0], [150, 141], [160, 118]]];
  function dollScene() {
    const c = (t + 640) % 1000; // t = 0: semua benang sudah tegang
    attic();
    ctx.globalAlpha = 0.1; for (let k = 0; k < 3; k++) for (let y = 40; y < 160; y++) rect(222 - y * 0.95 + k * 22, y, 15, 1, '#a4bcd4'); ctx.globalAlpha = 1;
    const e = PULLS.map((_, k) => ease((c - 90 - k * 95) / 34) - ease((c - 930) / 50));
    const at = PULLS.map(([, a, b], k) => [a[0] + (b[0] - a[0]) * e[k] + Math.sin(t / 38 + k) * (1.6 - e[k]), a[1] + (b[1] - a[1]) * e[k] + (e[k] > 0.9 ? Math.sin(t * 0.9 + k) * 0.3 : 0)]);
    const [head, handL, handR, kneeL, kneeR] = at, sway = Math.sin(t / 44) * 1.2, neck = [138 + sway, 68 - e[0] * 3], hip = [138 + sway * 0.6, 108 - e[0] * 3];
    const thread = (k) => { // longgar = melengkung, tegang = lurus dan berkilau
      const [x0, y0] = PULLS[k][0], [x1, y1] = at[k], sag = (1 - e[k]) * 20 * (k % 2 ? -1 : 1), n = Math.ceil(y1);
      for (let i = 0; i < n; i++) { const u = i / n; rect(x0 + (x1 - x0) * u + Math.sin(u * 3.1416) * sag, y0 + i, 1, 1, e[k] > 0.9 ? ((i + t * 2) % 46 < 7 ? '#fffce0' : '#f0b840') : '#a87830'); }
    };
    const joint = (x, y, r) => blob(x, y, r, r, WOODEN, { rough: 0, tex: 0, sx: 0.7, sy: -0.6, base: 0.5 });
    const limb = (a, b, bend, w) => { const m = [(a[0] + b[0]) / 2 + bend, (a[1] + b[1]) / 2 + 3]; strand(...a, ...m, w, WOODEN, 0.55); strand(...m, ...b, w - 1, WOODEN, 0.62); joint(...m, w * 0.62); joint(...b, w * 0.6); };
    ctx.globalAlpha = 0.4; for (let j = -6; j <= 6; j++) { const w = Math.sqrt(36 - j * j) * 6; rect(136 - w, 164 + j, w * 2, 1, '#04040c'); } ctx.globalAlpha = 1;
    thread(0);
    const footL = [kneeL[0] - 3 + sway, kneeL[1] + 24], footR = [kneeR[0] + 2 + sway, kneeR[1] + 26];
    [[-6, kneeL, footL], [6, kneeR, footR]].forEach(([s, knee, foot]) => { const h = [hip[0] + s, hip[1] + 3]; strand(...h, ...knee, 7, WOODEN, 0.52); strand(...knee, ...foot, 6, WOODEN, 0.6); joint(...knee, 4.4); strand(foot[0] - 1, foot[1] + 1, foot[0] + s * 1.1, foot[1] + 3, 5, WOODEN, 0.5); });
    for (let y = Math.floor(neck[1]); y < hip[1] + 7; y++) { const u = (y - neck[1]) / (hip[1] + 7 - neck[1]), w = u < 0.45 ? 12 - u * 9 : u < 0.55 ? 6.6 : 7 + (u - 0.55) * 9; for (let x = -Math.floor(w); x <= w; x++) dot(138 + sway + x, y, WOODEN, 0.6 + x / w * 0.3 - (Math.abs(u - 0.5) < 0.05 ? 0.4 : 0) + (smooth(x + 40, y * 0.4, 4) - 0.5) * 0.25 - (u < 0.06 ? -0.2 : 0)); }
    limb([neck[0] - 13, neck[1] + 4], handL, -7 - e[1] * 3, 5.5); limb([neck[0] + 13, neck[1] + 4], handR, 7 + e[2] * 3, 5.5);
    strand(neck[0], neck[1] + 1, head[0], head[1] + 9, 5, WOODEN, 0.4);
    for (let y = -12; y <= 12; y++) { const w = Math.sqrt(1 - y * y / 150) * (y < 0 ? 10 : 10 - y * 0.24); for (let x = -Math.floor(w); x <= w; x++) dot(head[0] + x, head[1] + y, WOODEN, 0.66 + x / 34 - y / 50 + (Math.abs(x) > w - 1.2 ? -0.15 : 0) + (smooth(x * 2 + 60, y * 0.5 + 40, 8) - 0.5) * 0.3); } // kepala polos tanpa wajah
    for (let k = 1; k < 5; k++) { thread(k); rect(at[k][0] - 2, at[k][1] - 1, 5, 3, '#b4782c'); rect(at[k][0] - 2, at[k][1] - 1, 5, 1, '#ffe488'); }
    rect(head[0] - 1, head[1] - 14, 3, 3, '#ffe488');
    at.forEach(([x, y], k) => { const f = c - 124 - k * 95; if (f > 0 && f < 22) { glow(x, y, 14, 0.7 * (1 - f / 22), '#ffc850'); for (let i = 0; i < 8; i++) rect(x + Math.cos(i * 0.785) * f * 0.7, y + Math.sin(i * 0.785) * f * 0.7, 1, 1, '#fffce0'); } });
    for (let i = 0; i < 20; i++) rect(90 + noise(i) * 170 + Math.sin(t / 50 + i) * 8, (noise(i + 9) * 150 + t * 0.1) % 150 + 10, 1, 1, Math.sin(t / 30 + i) > 0 ? '#a4bcd4' : '#4c5c88');
  }

  /* ---------- serpihan yang dicuri ---------- */
  function shard(x, y, s, turn) {
    for (let j = -9 * s; j <= 9 * s; j++) { const u = (j / s + 9) / 18, w = (u < 0.35 ? u / 0.35 : (1 - u) / 0.65) * 4.6 * s, m = Math.sin(turn) * w * 0.6; rect(x - w - 1, y + j, w * 2 + 2, 1, '#e83828'); rect(x - w, y + j, w * 2, 1, '#12060c'); rect(x + m, y + j, Math.max(1, w * 0.4), 1, '#7c1820'); }
    rect(x - s, y - 4 * s, 1, 4 * s, '#ff9878');
  }
  const knife = layer(() => { // bilah orisinal: satu sisi bergerigi seperti pecahan
    for (let x = 0; x < 78; x++) { const w = 1 + Math.min(9, x * 0.24), notch = x % 13 < 4 && x > 12 ? 3 - x % 13 * 0.7 : 0; for (let y = -Math.floor(w * 0.45); y <= w - notch; y++) dot(x, 12 + y, BLADE, y > w - notch - 1.2 ? 1 : y < -w * 0.45 + 1.2 ? 0.72 : 0.24 + (smooth(x, y + 40, 4) - 0.5) * 0.4); }
    for (let j = 0; j < 22; j++) for (let i = 0; i < 4; i++) dot(78 + i, 2 + j, GOLD, 0.5 - i / 12 + (j === 0 || j === 21 ? 0.3 : 0));
    for (let i = 0; i < 26; i++) for (let j = -3; j <= 3; j++) dot(82 + i, 13 + j, ['#140c14', '#2c1a28', '#50303c', '#7c5054'], 0.55 - j / 9 - (i % 5 === 0 ? 0.35 : 0));
    blob(111, 13, 4, 5, GOLD, { rough: 0, tex: 0.1 });
  }, 118, 28);
  function theftScene({ actedAt }) {
    const age = actedAt === null ? 0 : reduced ? 400 : t - actedAt, e = ease(age / 80), made = clamp((age - 110) / 70);
    sealedBox.room();
    glow(160, 84, 100, 0.22, '#481020');
    ctx.globalAlpha = 0.09; for (let y = 0; y < 158; y++) { const x = 288 - y * 0.42; rect(x, y, 26 + y * 0.12, 1, '#a0c0e0'); } ctx.globalAlpha = 1; // cahaya dari jalan masuk si pencuri
    sealedBox({ chain: 1, crack: true, smoke: 0.5 });
    const x = 219 + (160 - 219) * e + Math.sin(e * 3.1416) * 44 + (e < 0.05 ? Math.sin(t / 5) * 0.4 : 0), y = 138 - 104 * e + Math.sin(t / 26) * 2.4 * e;
    for (let i = 1; i < 16 && e > 0.02 && e < 0.99; i++) { const q = Math.max(0, e - i * 0.03); ctx.globalAlpha = 1 - i / 16; rect(219 - 59 * q + Math.sin(q * 3.1416) * 44, 138 - 104 * q, 3, 3, i % 2 ? '#e83828' : '#30060c'); ctx.globalAlpha = 1; }
    glow(x, y, 22 + 14 * (e > 0.5), 0.55 + Math.sin(t / 14) * 0.1, '#c82818');
    if (made < 1) { ctx.globalAlpha = 1 - made; shard(x, y, 1 + e * 0.4, t / 24); ctx.globalAlpha = 1; }
    if (made > 0) { glow(160, y, 60, made * 0.4, '#a01c18'); ctx.globalAlpha = made; knife(101, y - 13); ctx.globalAlpha = 1; }
    for (let i = 0; i < 20; i++) { const u = (noise(i) + t / 80) % 1, a = noise(i + 7) * 6.283, r = (1 - u) * (14 + made * 30); if (e > 0.1) rect(x + Math.cos(a) * r * (1 + made), y + Math.sin(a) * r * 0.7, 1, 2, i % 3 ? '#ff6040' : '#ffb090'); }
  }

  /* ---------- dua lilin ---------- */
  const DEATHS = [
    { id: 'c3 Godwyn', crop: [44, 44, 80, 104] },
    { id: 'c3 Ranni', crop: [196, 44, 80, 104] },
  ];
  const winter = layer(() => {
    const c = ['#0a0c18', '#141828', '#20263a', '#323a50', '#4c566c', '#74808c', '#a8b0ac'];
    bricks(0, 0, 320, 148, c, 0.36, 0);
    for (let y = 8; y < 148; y++) for (let x = 116; x < 205; x++) { // jendela lengkung
      const u = x - 160, r = y < 52 ? Math.hypot(u, y - 52) : Math.abs(u);
      if (r > 43) continue;
      if (r > 35) { dot(x, y, c, 0.72 - (r > 41 || r < 36.4 ? 0.3 : 0) - u / 260 + (smooth(x, y, 4) - 0.5) * 0.2); continue; }
      dot(x, y, ['#0e1630', '#1c2a4c', '#34486c', '#5c7490', '#94a8b4', '#ccd8d8'], 0.08 + (y / 148) * 0.62 + (fbm(x, y * 2.5, 64) - 0.5) * 0.55);
    }
    castle([[128, 7, 20], [134, 5, 34, 1], [140, 9, 16], [150, 6, 46, 1], [158, 10, 24], [170, 6, 38, 1], [178, 8, 18], [186, 6, 24]], 140, ['#1c2a48', '#2c3e60', '#46607e', '#6c849c'], 1, '#e8b860');
    for (let y = 116; y < 148; y++) for (let x = 126; x < 195; x++) if ((y - 118) / 26 + (fbm(x, y * 2, 32) - 0.5) > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) rect(x, y, 1, 1, '#94a8b4');
    for (let y = 10; y < 148; y++) if (y > 17) rect(159, y, 2, 1, '#141828'); [52, 84, 116].forEach((y) => rect(125, y, 70, 2, '#141828'));
    for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, ['#1a1018', '#301c22', '#502e2c', '#784838', '#a47050'], (y < 150 ? 0.82 : 0.46 - (y - 150) / 90) + (smooth(x * 0.3, y * 2, 8) - 0.5) * 0.35 - (y === 150 ? 0.3 : 0));
    for (let x = 118; x < 203; x++) for (let j = 0; j < 2 + Math.sin((x - 118) / 85 * 3.1416) * 5 + smooth(x, 3, 8) * 3; j++) dot(x, 146 - j, RAMP.snow, 0.35 + j * 0.12); // salju di ambang
  });
  const holder = (x) => { blob(x, 153, 26, 7, GOLD, { rough: 0, tex: 0.12 }); blob(x, 151, 20, 4, GOLD.slice(0, 4), { rough: 0, tex: 0.1, sy: 0.6 }); };
  const candles = layer(() => {
    holder(84); holder(236);
    const wax = ['#7c5a3c', '#b8905c', '#e4c48c', '#fcecc0', '#ffffff'], cool = ['#485474', '#7488a8', '#a8bccc', '#dcecf0', '#ffffff'];
    for (let y = 78; y < 151; y++) for (let x = -12; x <= 12; x++) dot(84 + x, y, wax, 0.72 - Math.abs(x + 4) / 22 + (smooth(x + 84, y, 8) - 0.5) * 0.12 - ((y - 78) % 24 === 12 ? 0.18 : 0)); // utuh
    for (let x = -12; x <= 12; x++) for (let y = -3; y <= 3; y++) if (x * x / 150 + y * y / 10 < 1) dot(84 + x, 78 + y, wax, 0.86 + y * 0.03);
    rect(84, 69, 2, 9, '#1c1218'); rect(85, 67, 2, 3, '#1c1218');
    for (let x = -30; x <= 30; x++) { // meleleh habis
      const a = Math.abs(x), h = 3 + 19 * Math.pow(Math.max(0, 1 - a / 14), 0.6) * (0.75 + smooth(x + 90, 2, 4) * 0.4) + (a < 27 ? 2 : 0) + smooth(x + 40, 9, 8) * 4, y1 = 151 + Math.sqrt(Math.max(0, 1 - a * a / 940)) * 7 + (noise(Math.floor(x / 4) + 60) > 0.66 && a > 12 ? 9 * Math.sin((x & 3) + 0.5) : 0);
      for (let y = 151 - h; y < y1; y++) dot(236 + x, y, cool, 0.84 - (y - 130) / 56 - (x + 8) / 90 + (smooth(x + 90, y, 4) - 0.5) * 0.35);
    }
    rect(235, 126, 2, 4, '#1c1218');
  });
  const flameAt = (x, y, h, w, col, sp) => { for (let j = 0; j < h; j++) { const u = j / h, q = w * Math.pow(Math.sin(Math.pow(1 - u, 1.6) * 3.0 + 0.1), 0.8) || 0; rect(x - q + Math.sin(j / 7 - t / sp) * 2.4 * u, y - j, Math.max(1, q * 2), 1, col); } };
  const halves = [layer(() => rect(0, 0, 118, 180, '#04050c')), layer(() => rect(203, 0, 117, 180, '#04050c'))];
  function deathScene({ picked }) {
    winter();
    for (let i = 0; i < 46; i++) { // salju turun di luar
      const u = (noise(i) + t / (240 + noise(i + 5) * 260)) % 1, x = 126 + (noise(i + 9) * 68 + Math.sin(t / 40 + i) * 5 + 68) % 68, y = 18 + u * 124;
      if (y > 52 || Math.hypot(x - 160, y - 52) < 34) rect(x, y, 1 + i % 2, 1 + i % 2, i % 3 ? '#ccd8d8' : '#ffffff');
    }
    candles();
    ctx.globalAlpha = 1;
    for (let i = 0; i < 40; i++) { const u = i / 40, x = 86 + Math.sin(u * 7 - t / 22) * (1 + u * 9), y = 66 - u * 60; ctx.globalAlpha = (1 - u) * 0.6; rect(x, y, 1 + u * 4, 2, '#a4aab4'); ctx.globalAlpha = 1; } // api padam, tinggal asap
    if (Math.sin(t / 17) > 0) rect(85, 67, 2, 1, '#e85828');
    const y = 92 + Math.sin(t / 34) * 4;
    glow(236, y - 12, 70, 0.34 + Math.sin(t / 11) * 0.03, '#2c70b0'); glow(236, y - 10, 28, 0.55, '#50a8e0');
    flameAt(236, y + 6, 40, 9, '#3478c0', 9); flameAt(236, y + 4, 31, 6.6, '#78c4f0', 8); flameAt(236, y + 2, 20, 4, '#e8fcff', 7);
    for (let i = 0; i < 14; i++) { const u = (noise(i) + t / 120) % 1; rect(236 + Math.sin(t / 18 + i * 2) * (3 + 8 * u), 128 - u * 34, 1, 2, i % 2 ? '#78c4f0' : '#e8fcff'); } // sari lilin naik ke api
    if (picked !== null) { ctx.globalAlpha = 0.68; halves[1 - picked](); ctx.globalAlpha = 1; }
  }

  /* ---------- akar di bawah makam ---------- */
  const TOPSOIL = (x) => 62 + Math.sin(x / 41) * 3;
  const burial = layer(() => {
    sky(['#0c1024', '#161e38', '#28344e', '#445468', '#707c80', '#a4a890'], 66, 70, 26, 0.42);
    blob(70, 24, 11, 11, ['#a4a890', '#d0d0b0', '#f4f4d8'], { rough: 0, tex: 0.5 });
    [[24, 40], [120, 44], [205, 38], [290, 46]].forEach(([x, y], i) => peak(x, y, 66, 1.8, ['#1c2840', '#2a3850', '#3e4e60', '#586870'], { haze: '#445468', seed: i * 6 + 1, light: -1 }));
    [[12, 26], [150, 18], [226, 22], [308, 30]].forEach(([x, h]) => pine(x, 66, h, ['#0a1218', '#121e24', '#1c2e30', '#2c4440'], -1));
    for (let y = 56; y < 180; y++) for (let x = 0; x < 320; x++) { // tanah berlapis
      const d = y - TOPSOIL(x); if (d < 0) continue;
      const lay = Math.sin((y + smooth(x, y, 64) * 34) / 9) * 0.1;
      dot(x, y, ['#0c080e', '#1a1016', '#2c1a1c', '#442a26', '#604034', '#866048'], 0.62 - d / 260 + lay + (fbm(x, y * 1.6, 16) - 0.5) * 0.5);
      if (d < 4) dot(x, y, ['#1c2c28', '#304838', '#547048', '#90a060'], 0.8 - d * 0.18 + (noise(x) - 0.5) * 0.4);
    }
    for (let x = 0; x < 320; x++) if (noise(x + 5) > 0.5) rect(x, TOPSOIL(x) - 1 - noise(x) * 3, 1, 3, '#547048');
    for (let i = 0; i < 34; i++) { const x = noise(i + 3) * 320, y = 84 + noise(i + 40) * 92; blob(x, y, 3 + noise(i) * 6, 2 + noise(i + 8) * 4, ['#1c1620', '#362c34', '#584a4c', '#8c786c'], { rough: 0.3 }); }
  });
  // Akar emas: jalur bercabang dari kanan atas; sekaligus dicatat supaya serat abu-abu bisa merambatinya.
  const TRAILS = [];
  function grow(x, y, a, len, w, depth, seed, far = 0) {
    const pts = [];
    for (let i = 0; i < len; i++) { a += (noise(seed + i) - 0.5) * 0.34 + Math.sin(i / 13 + seed) * 0.03; x += Math.cos(a); y += Math.sin(a); if (y < TOPSOIL(x) + 8) a += 0.12; if (y > 172) a -= 0.12 * Math.sign(Math.cos(a) || 1); pts.push([x, y, w * (1 - 0.55 * i / len), a, far + i]); }
    TRAILS.push(pts);
    if (depth) [-1, 1].forEach((s, k) => grow(x, y, a + s * (0.35 + noise(seed + k) * 0.35), len * 0.74, w * 0.5, depth - 1, seed * 1.6 + k * 11 + 1, far + len));
    if (depth > 1) { const [mx, my, , ma] = pts[Math.floor(len * 0.45)]; grow(mx, my, ma + (seed % 2 ? 0.8 : -0.8), len * 0.7, w * 0.4, depth - 2, seed + 31, far + len * 0.45); }
  }
  grow(330, 78, 2.85, 78, 17, 3, 5); grow(330, 108, 3.05, 84, 12, 3, 12); grow(-8, 96, 0.35, 74, 9, 3, 23);
  const roots = layer(() => {
    [['#140a10', 2], [null, 0]].forEach(([shade, fat]) => TRAILS.forEach((pts) => pts.forEach(([x, y, w, a], i) => {
      const r = Math.max(0.7, w / 2) + fat / 2;
      for (let q = -r; q <= r; q += 0.5) { const px = x - Math.sin(a) * q, py = y + Math.cos(a) * q; if (shade) rect(px, py, 1, 1, shade); else dot(px, py, RAMP.bark, 0.62 + q / r * 0.36 * Math.sign(Math.cos(a) || 1) * -1 + (smooth(i * 1.5, q * 3 + 50, 4) - 0.5) * 0.45); }
    })));
    for (let y = -13; y <= 13; y++) for (let x = -30; x <= 30; x++) { // peti batu yang terkubur
      const w = 30 - (x < 0 ? 0 : 0) - Math.abs(y) * 0.12, a = Math.abs(x) / w; if (a > 1) continue;
      dot(160 + x, 142 + y, ['#1c1c28', '#3a3a48', '#62626c', '#98948c', '#c8c0a8'], y < -7 ? 0.85 - x / 130 : 0.45 - y / 50 - x / 130 - (y === -7 ? 0.3 : 0) + (smooth(x + 90, y + 50, 4) - 0.5) * 0.3);
    }
    for (let i = 0; i < 16; i++) rect(152 + i * 0.7 + Math.sin(i * 1.7) * 2, 130 + i * 1.5, 2, 2, '#08060c'); // retak
  });
  // Serat kematian: dari peti ke segala arah, lalu melilit akar emas. Dipecah per jarak supaya bisa merambat.
  const FIBERS = [];
  for (let k = 0; k < 15; k++) { let a = k / 15 * 6.283 + 0.2, x = 160 + Math.cos(a) * 14, y = 142 + Math.sin(a) * 9; for (let i = 0; i < 150; i++) { a += (noise(k * 50 + i) - 0.5) * 0.7; if (y < TOPSOIL(x) + 3) break; if (y > 176) a = -Math.abs(a); x += Math.cos(a); y += Math.sin(a) * 0.9; FIBERS.push([x, y, i, i < 50 ? 2 : 1]); } }
  TRAILS.forEach((pts, n) => pts.forEach(([x, y, w, a], i) => [0, 2.1].forEach((off) => { const q = Math.sin(i / 5 + n + off) * (w / 2 + 1); FIBERS.push([x - Math.sin(a) * q, y + Math.cos(a) * q, 30 + Math.hypot(x - 160, y - 142) * 0.95, 1.6]); })));
  const PARTS = 24, rot = Array.from({ length: PARTS }, (_, k) => layer(() => FIBERS.forEach(([x, y, d, w], i) => { if (Math.min(PARTS - 1, Math.floor(d / 8)) === k) { rect(x, y + 1, w, 1, '#1c2024'); dot(x, y, DEAD, 0.55 + noise(i) * 0.45); if (w > 1) dot(x + 1, y, DEAD, 0.4 + noise(i + 3) * 0.3); if (i % 17 === 0) { dot(x, y - 1, DEAD, 0.8); dot(x + 1, y - 2, DEAD, 1); } } })));
  const GRAVES = [[46, 17, 24, 0], [92, 14, 20, 1], [138, 19, 27, 0], [190, 15, 21, 2], [240, 18, 26, 1], [284, 14, 19, 0]];
  function rootScene({ actedAt }) {
    const age = actedAt === null ? 0 : reduced ? 300 : t - actedAt, e = 0.16 + 0.84 * ease(age / 210), alive = ease((age - 60) / 90);
    burial(); stars(20, 30);
    roots();
    TRAILS.slice(0, 40).forEach((pts, i) => { const [x, y] = pts[Math.floor(t * 0.4 + i * 9) % pts.length]; if (e < 0.6 || i % 3 === 0) { rect(x, y, 2, 1, '#fffce0'); glow(x, y, 7, 0.4, '#e0a030'); } }); // sari emas mengalir
    for (let k = 0; k < e * PARTS; k++) rot[k]();
    glow(160, 142, 60, 0.12 + e * 0.2 + Math.sin(t / 28) * 0.04, '#7c8c70');
    GRAVES.forEach(([gx, w, h, kind], n) => {
      const tilt = (n % 2 ? 0.05 : -0.04) + alive * ((n % 2 ? 0.1 : -0.1) + Math.sin(t / 7 + n * 1.9) * 0.07), base = TOPSOIL(gx) + 2;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { // nisan bergoyang dari alasnya
        const u = i - w / 2 + 0.5, top = h - j - 1, r = w / 2;
        if (kind === 0 && j < r && Math.hypot(u, j - r) > r) continue;
        if (kind === 1 && j < 5 && Math.abs(u) > j * 1.2 + 2) continue;
        if (kind === 2 && j < smooth(i * 2, 7, 8) * 9) continue;
        const mark = Math.abs(j - h * 0.42) < 1 && Math.abs(u) < w * 0.26 || Math.abs(u) < 1 && j > h * 0.26 && j < h * 0.68;
        dot(gx + u + top * tilt, base - top, ['#1c2028', '#38404a', '#5c6668', '#8c9488', '#c4c8ac'], 0.62 - u / w * 0.5 - (mark ? 0.3 : 0) + (smooth(i + n * 20, j, 4) - 0.5) * 0.35 - j / 120);
      }
      const s = Math.floor(alive * 12); // tunas kelabu keluar dari tanah
      for (let q = 0; q < 3; q++) for (let i = 0; i < s - q * 2; i++) { const x = gx + w / 2 + 3 + q * 4 + Math.sin(i / 3 + q * 2 + t / 24) * (1 + i * 0.12); dot(x, base - i, DEAD, 0.35 + i / 16); if (i === s - q * 2 - 1) { rect(x - 1, base - i - 1, 3, 2, '#d4d8c0'); rect(x, base - i - 1, 1, 1, '#3c4444'); } }
    });
    for (let i = 0; i < 26; i++) { const u = (noise(i) + t / 200) % 1; ctx.globalAlpha = Math.sin(u * 3.1416) * (0.25 + alive * 0.6); rect(noise(i + 9) * 320 + Math.sin(t / 30 + i) * 6, 64 - u * 44, 2, 1, '#c4c8ac'); ctx.globalAlpha = 1; }
  }

  /* ---------- papan penyelidikan ---------- */
  const SUSPECTS = [
    { id: 'c3 suspect Ranni', at: [58, 42] }, { id: 'c3 assassins', at: [262, 42] },
    { id: 'c3 Rykard', at: [58, 118] }, { id: 'c3 Marika', at: [262, 118] },
  ];
  SUSPECTS.forEach((s) => { const [x, y] = s.at; Object.assign(s, { x, y: y + 26, crop: [x - 26, y - 29, 52, 50] }); });
  const HUB = [160, 62];
  const CARD = ['#6c5440', '#a88c64', '#d4bc8c', '#f0dcb0', '#fff4d4'];
  function paperCard(cx, cy, w, h, lean) {
    for (let y = -h; y <= h; y++) for (let x = -w; x <= w; x++) { const px = Math.round(cx + x + y * lean), py = Math.round(cy + y - x * lean); ctx.globalAlpha = 0.35; if (x > w - 3 || y > h - 3) rect(px + 3, py + 3, 1, 1, '#140808'); ctx.globalAlpha = 1; dot(px, py, CARD, 0.76 - (x + y) / 240 + (fbm(px, py, 16) - 0.5) * 0.3 - (Math.abs(x) > w - 1 || Math.abs(y) > h - 1 ? 0.3 : 0)); }
  }
  const INK = { // lambang sederhana, bukan potret
    'c3 suspect Ranni': (x, y) => { for (let j = -13; j <= 13; j++) for (let i = -13; i <= 13; i++) if (Math.hypot(i, j) < 13 && Math.hypot(i - 6, j + 3) > 10.5) dot(x + i, y + j, ['#1c2c5c', '#345090', '#6890cc', '#a8ccec'], 0.6 - (i + j) / 40); [[7, -4], [3, 5]].forEach(([a, b]) => { rect(x + a - 2, y + b, 5, 1, '#345090'); rect(x + a, y + b - 2, 1, 5, '#345090'); }); },
    'c3 assassins': (x, y) => { strand(x - 11, y + 11, x + 6, y - 6, 5, ['#0c0810', '#1c1420', '#3c2c40', '#6c5064'], 0.4); strand(x + 6, y - 6, x + 13, y - 13, 2, ['#1c1420', '#6c5064'], 0.6); strand(x - 10, y + 2, x - 2, y + 10, 3, GOLD, 0.5); strand(x - 9, y + 9, x - 14, y + 14, 3, ['#2c1a28', '#50303c'], 0.6); [[-2, 1], [2, -3], [6, -8]].forEach(([a, b]) => rect(x + a, y + b, 2, 1, '#c03830')); },
    'c3 Rykard': (x, y) => { for (let j = 0; j < 17; j++) for (let i = -Math.floor(5 + j * 0.75); i <= 5 + j * 0.75; i++) dot(x + i, y - 3 + j, ['#2c1418', '#502424', '#7c3c30', '#ac6844'], 0.6 - i / 34 + (smooth(x + i, y + j, 4) - 0.5) * 0.5); for (let j = 0; j < 15; j++) rect(x + Math.sin(j / 2) * 2 - 1, y - 3 + j, 3, 1, j % 3 ? '#f07828' : '#ffc850'); [[-3, 7], [1, 11], [5, 6]].forEach(([dx, h]) => { for (let j = 0; j < h; j++) rect(x + dx - (1 - j / h) * 2, y - 4 - j, (1 - j / h) * 4, 1, j < h / 2 ? '#f09030' : '#c84020'); }); },
    'c3 Marika': (x, y) => { for (let b = -15; b <= 15; b++) for (let a = -8; a <= 8; a++) if (Math.abs(a) < Math.sin((b + 15) / 30 * 3.1416) * 8) dot(x + (a + b) * 0.7, y + (a - b) * 0.7, GOLD, 0.62 - a / 26 - (Math.abs(a) < 0.6 ? 0.35 : 0)); for (let b = -15; b <= 15; b += 0.5) dot(x + b * 0.7, y - b * 0.7, GOLD, 0.2); },
  };
  const corkboard = layer(() => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, ['#3c2018', '#64382a', '#8c5838', '#b07c4c', '#cca068'], 0.62 + (noise(x * 3 + y * 211) - 0.5) * 0.34 + (smooth(x, y, 4) - 0.5) * 0.35 - Math.hypot(x - 160, y - 60) / 420);
    [[118, 116, 24, 15, 0.08], [204, 122, 20, 17, -0.1], [160, 148, 30, 13, -0.03]].forEach(([x, y, w, h, l]) => { paperCard(x, y, w, h, l); for (let k = -h + 5; k < h - 3; k += 4) for (let i = -w + 5; i < w - 5 - noise(k + x) * 14; i++) if (noise(Math.floor(i / 5) + k * 7 + x) > 0.2) rect(x + i + k * l, y + k - i * l, 1, 1, '#7c6048'); }); // catatan
    paperCard(HUB[0], HUB[1] - 14, 25, 29, 0.02);
    for (let y = 0; y < 26; y++) for (let x = -6; x <= 6; x++) dot(HUB[0] + x, HUB[1] - 16 + y, ['#7c5a3c', '#b8905c', '#e4c48c', '#fff8dc'], 0.7 - x / 18); // korban: lilin utuh yang padam
    for (let x = -13; x <= 13; x++) dot(HUB[0] + x, HUB[1] + 10, GOLD, 0.5 - x / 40); rect(HUB[0], HUB[1] - 21, 1, 5, '#1c1218');
    for (let i = 0; i < 12; i++) rect(HUB[0] + Math.sin(i / 2) * 2, HUB[1] - 23 - i, 1 + (i > 6), 1, '#94887c');
    SUSPECTS.forEach(({ id, at: [x, y] }, k) => { paperCard(x, y - 4, 24, 25, [0.04, -0.05, -0.03, 0.05][k]); INK[id](x, y - 3); });
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.min(x, y, 319 - x, 179 - y); if (d < 8) dot(x, y, ['#1c0e10', '#3c1e1a', '#643824', '#945c34', '#c08c50'], (d === x || d === y ? 0.75 : 0.4) - (d === 7 ? 0.35 : d === 0 ? 0.2 : 0) + (smooth(x < 8 || x > 311 ? x * 3 : x * 0.4, x < 8 || x > 311 ? y * 0.4 : y * 3, 8) - 0.5) * 0.4); }
  });
  const dim = layer(() => rect(0, 0, 320, 180, '#0c0508'));
  const closeUps = SUSPECTS.map(({ id, at: [x, y] }, k) => layer(() => { paperCard(x, y - 4, 24, 25, [0.04, -0.05, -0.03, 0.05][k]); INK[id](x, y - 3); }));
  const pin = (x, y, c, hi) => { rect(x - 1, y + 3, 5, 2, '#2c1410'); rect(x - 2, y - 2, 5, 5, c); rect(x - 1, y - 3, 3, 7, c); rect(x - 1, y - 2, 2, 2, hi); };
  function yarn(k) {
    const [x1, y1] = [SUSPECTS[k].at[0], SUSPECTS[k].at[1] - 25], [x0, y0] = [HUB[0], HUB[1] - 40], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)), theory = k === 3;
    if (theory && Math.sin(t / 16) < -0.35) return;
    for (let i = 0; i <= n; i++) { if (theory && i % 11 > 5) continue; const u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(u * 3.1416) * (k < 2 ? 8 : 5); ctx.globalAlpha = 0.35; rect(x + 1, y + 3, 2, 1, '#140808'); ctx.globalAlpha = 1; rect(x, y, 2, 2, i % 4 < 2 ? '#d83030' : '#8c1820'); }
  }
  function boardScene({ picked }) {
    corkboard();
    SUSPECTS.forEach((_, k) => yarn(k));
    if (picked !== null) { ctx.globalAlpha = 0.6; dim(); ctx.globalAlpha = 1; closeUps[picked](); yarn(picked); glow(SUSPECTS[picked].at[0], SUSPECTS[picked].at[1] - 4, 44, 0.24, '#e0a050'); }
    SUSPECTS.forEach(({ at: [x, y] }, k) => pin(x, y - 25, k === 3 ? '#c89028' : '#b82828', '#ffd8b0'));
    pin(HUB[0], HUB[1] - 40, '#3c60a8', '#c8e0ff');
    glow(160 + Math.sin(t / 60) * 14, 20, 100, 0.16 + Math.sin(t / 9) * 0.008, '#c88040'); // lampu gantung berayun
  }

  /* ---------- palu di aula kosong ---------- */
  const chamber = layer(() => {
    const c = ['#0c0a18', '#1a162c', '#2c2442', '#443858', '#685470', '#9c8088', '#d4b8a0'];
    const VX = 160, VY = 62;
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { // aula dengan satu titik hilang
      const dx = Math.abs(x - VX), side = dx / 160 > Math.abs(y - VY) / (y > VY ? 104 : 66), back = dx < 40 && y > 34 && y < 88;
      if (back) dot(x, y, c, 0.42 - Math.abs(x - VX) / 200 + (smooth(x, y, 8) - 0.5) * 0.15);
      else if (side) { const z = 160 / dx, lane = Math.floor(z * 5); dot(x, y, c, 0.36 - z * 0.03 + (lane % 2 ? 0.1 : -0.12) + (smooth(z * 90, (y - VY) * z, 8) - 0.5) * 0.18); }
      else if (y < VY) { const z = 66 / (VY - y + 0.1); dot(x, y, c, 0.2 + (Math.floor(z * 4) % 2 ? 0.06 : 0) + z * 0.02); }
      else { const z = 104 / (y - VY), u = (x - VX) * z / 160; dot(x, y, c, 0.5 - z * 0.05 + ((Math.floor(u * 6 + 60) + Math.floor(z * 7)) & 1 ? 0.07 : -0.07) + (smooth(x, y * 2, 8) - 0.5) * 0.12); }
    }
    for (let y = 40; y < 84; y++) for (let x = 146; x < 175; x++) { const r = y < 54 ? Math.hypot(x - 160, y - 54) : Math.abs(x - 160); if (r < 14) dot(x, y, ['#7c4c50', '#c08860', '#f4c880', '#fff4cc'], r > 12.5 || x === 160 ? 0 : 0.9 - Math.hypot(x - 160, y - 58) / 50); } // jendela ujung
    [[1, 26, 4, 168], [62, 15, 24, 128], [94, 9, 36, 106]].forEach(([x, w, top, base]) => { column(x, top, base, w, c, { light: 1 }); column(320 - x - w, top, base, w, c, { light: -1 }); });
    for (let y = 92; y < 180; y++) { const w = 14 + (y - 92) * 0.72; for (let x = 160 - w; x < 160 + w; x++) if (Math.abs(x - 160) > 1.2 + (y - 92) * 0.02 && (y - 92) / 60 + 0.25 > (BAYER[(y & 3) * 4 + (Math.floor(x) & 3)] + 0.5) / 16) dot(x, y, ['#685470', '#9c7880', '#d0a888', '#f8dca8'], 0.62 - Math.abs(x - 160) / w * 0.4 + (smooth(x, y * 2, 8) - 0.5) * 0.25); } // cahaya di lantai
  });
  const mallet = layer(() => { // palu batu sederhana, rebah
    ctx.globalAlpha = 0.45; strand(122, 154, 204, 143, 8, ['#0c0610', '#0c0610']); for (let j = 0; j < 9; j++) rect(178 + j, 152 + j * 0.8, 42 - j * 2, 1, '#0c0610'); ctx.globalAlpha = 1;
    strand(116, 150, 194, 138, 5, ['#2c1418', '#5c3024', '#945834', '#cc9458'], 0.6);
    for (let k = 0; k < 7; k++) strand(122 + k * 4, 146.4 - k * 0.6, 123.5 + k * 4, 152 - k * 0.6, 1.4, GOLD, 0.5);
    blob(115, 150, 4, 4.4, GOLD, { rough: 0, tex: 0.1 });
    const s = ['#241e2c', '#443c48', '#6c6268', '#a0948c', '#d4c8b0', '#fff4d8'];
    for (let y = 0; y < 33; y++) for (let x = 0; x < 24; x++) { const lean = (33 - y) * 0.16; dot(184 + x + lean, 121 + y, s, 0.6 - x / 60 - (y < 5 || y > 27 ? -0.14 : 0) - (y === 5 || y === 27 ? 0.35 : 0) + (smooth(x + 30, y + 9, 4) - 0.5) * 0.4 - (x < 1 ? 0.2 : 0)); if (x < 8) dot(208 + x + lean, 121 + y - x * 0.5, s, 0.26 + (smooth(x, y, 4) - 0.5) * 0.3 - (y === 5 || y === 27 ? 0.15 : 0)); }
    for (let x = 0; x < 24; x++) for (let j = 0; j < 4; j++) dot(189 + x + j * 1.8, 121 - j, s, 0.92 - x / 60);
  });
  const handShade = layer(() => { // bayangan tangan memanjang di lantai, datang dari kanan: lengan, telapak, lima jari
    const bar = (x0, y0, x1, y1, w0, w1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let i = 0; i <= n; i++) { const u = i / n, w = w0 + (w1 - w0) * u; rect(169 - x0 - (x1 - x0) * u - w, y0 + (y1 - y0) * u - w * 0.55, w * 2, Math.max(1, w * 1.1), '#080410'); } };
    bar(-80, 82, 62, 42, 18, 10); bar(62, 41, 88, 34, 17, 19);
    [[98, 22, 134, 6], [104, 29, 148, 18], [105, 37, 146, 32], [100, 45, 134, 46]].forEach(([a, b, x, y]) => { bar(a - 8, b, (a + x) / 2, (b + y) / 2 - 2, 5.5, 4.6); bar((a + x) / 2, (b + y) / 2 - 2, x, y, 4.6, 3); });
    bar(74, 46, 92, 58, 7, 5.5); bar(92, 58, 112, 60, 5.5, 3);
  }, 260, 72);
  function malletScene() {
    const c = (t + 420) % 900, near = ease(c / 380), out = clamp((c - 820) / 70); // t = 0: tangan hampir sampai
    chamber();
    glow(160, 58, 60, 0.3 + Math.sin(t / 44) * 0.04, '#d08848');
    mallet(0, -16);
    ctx.globalAlpha = 0.66 * Math.min(1, c / 60) * (1 - out); handShade(226 - near * 118 + Math.sin(t / 30) * 1.5, 122 - near * 4 + Math.sin(t / 41)); ctx.globalAlpha = 1;
    if (Math.sin(t / 26) > 0.7) { rect(196, 106, 7, 1, '#ffffff'); rect(199, 103, 1, 7, '#ffffff'); }
    for (let i = 0; i < 26; i++) { const x = 130 + noise(i) * 62 + Math.sin(t / 50 + i) * 9, y = (noise(i + 6) * 120 + 180 - t * 0.12 % 120) % 120 + 48; rect(x, y, 1, 1, Math.sin(t / 24 + i) > 0 ? '#ffe4b0' : '#9c8088'); }
  }

  // Teks tiap slide ada di js/lang/*-03.js, urutannya harus sama.
  CHAPTERS[3].theme = 'ring';
  CHAPTERS[3].slides = [
    { scene: dollScene },
    { scene: theftScene },
    { scene: deathScene, choices: DEATHS },
    { scene: rootScene },
    { scene: boardScene, choices: SUSPECTS },
    { scene: malletScene, answers: [1, 0, 2, 1, 2] },
  ];
}
