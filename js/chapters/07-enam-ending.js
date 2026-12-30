// Chapter 7. Semua adegan memakai simbol orisinal, tanpa sosok.
{
  const area = (x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) fn(x, y); };
  const STONE = ['#0a0810', '#16121e', '#282232', '#403848', '#62565e', '#8c7c78', '#bcaa98'];
  // Enam pintu: tiga di kiri, tiga di kanan, lorong di tengah.
  const DOORS = [
    { id: 'Age of Fracture', at: 28, hue: '#d89c4c', wood: ['#2c1a14', '#54341c', '#8c5c2c', '#c08c48'] },
    { id: 'Age of Order', at: 70, hue: '#f4f0dc', wood: ['#38342c', '#6c6654', '#a8a084', '#e0d8b8'] },
    { id: 'Age of the Duskborn', at: 112, hue: '#9484c4', wood: ['#1c182c', '#343050', '#544c7c', '#8478ac'] },
    { id: 'Blessing of Despair', at: 208, hue: '#b85c48', wood: ['#24100e', '#48201c', '#74342c', '#a45444'] },
    { id: 'Age of the Stars', at: 250, hue: '#5c94f0', wood: ['#101c38', '#1c3464', '#305494', '#5484c8'] },
    { id: 'Lord of Frenzied Flame', at: 292, hue: '#ffd820', wood: ['#2c2408', '#5c4c0c', '#a08414', '#dcc030'] },
  ];
  const HALF = 15, TOP = 62, FLOOR = 138; // setengah lebar, puncak lengkung, ambang
  const inArch = (u, y, half = HALF, top = TOP) => (y < top + half ? Math.hypot(u, y - top - half) < half : Math.abs(u) < half);
  function door(x, wood) {
    area(x - HALF, TOP, x + HALF, FLOOR, (i, y) => {
      const u = i - x + 0.5;
      if (!inArch(u, y)) return;
      const plank = Math.abs(i - x + 1) % 8 === 0, strap = Math.abs(y - 82) < 2 || Math.abs(y - 122) < 2;
      dot(i, y, wood, 0.55 - u / 60 + (smooth(i * 3, y * 0.5, 8) - 0.5) * 0.4 - (plank ? 0.3 : 0) + (strap ? 0.28 : 0) - (inArch(u, y, HALF - 2, TOP + 2) ? 0 : 0.25));
    });
    rect(x + 8, 102, 3, 3, '#f4e4b0'); rect(x + 8, 104, 3, 1, '#6c5838');
  }
  const wall = layer(() => {
    bricks(0, 0, 320, FLOOR, STONE, 0.36, 0);
    for (let k = 0; k < 9; k++) area(0, k * 3, 320, k * 3 + 3, (x, y) => { if (BAYER[(y & 3) * 4 + (x & 3)] > k * 1.8) rect(x, y, 1, 1, '#0a0810'); }); // langit-langit gelap
    area(0, 48, 320, 53, (x, y) => dot(x, y, STONE, 0.8 - (y - 48) / 8));
    area(0, FLOOR, 320, 180, (x, y) => { // lantai batu mengarah ke lorong
      const d = y - 118, ray = Math.abs(((x - 160) / d * 20) % 12) < 0.5, row = [146, 157, 171].includes(y);
      dot(x, y, STONE, 0.5 - (y - FLOOR) / 160 + (smooth(x, y * 2, 8) - 0.5) * 0.2 - (ray || row ? 0.18 : 0));
    });
    area(136, 40, 184, FLOOR, (x, y) => { // lorong di tengah
      const u = x - 159.5;
      if (inArch(u, y, 24, 40)) dot(x, y, STONE, inArch(u, y, 20, 44) ? 0.05 + Math.abs(u) / 90 : 0.78 - u / 90);
    });
    DOORS.forEach(({ at: x }) => area(x - 19, TOP - 4, x + 19, FLOOR, (i, y) => { const u = i - x + 0.5; if (inArch(u, y, 19, TOP - 4)) dot(i, y, STONE, 0.75 - u / 70 - ((y + 3) % 11 === 0 && y > TOP + 14 ? 0.25 : 0) + (smooth(i, y, 4) - 0.5) * 0.2); }));
    DOORS.forEach(({ at: x, wood }) => door(x, wood));
  });
  // Cahaya di celah bawah pintu; power 0 sampai 1.
  function spill({ at: x, hue }, power) {
    if (power <= 0) return;
    ctx.globalAlpha = clamp(power); rect(x - 13, FLOOR - 2, 26, 2, hue);
    for (let j = 0; j < 16; j++) { ctx.globalAlpha = clamp(power * 0.5 * (1 - j / 16)); rect(x - 13 - j * 0.6, FLOOR + j, 26 + j * 1.2, 1, hue); }
    ctx.globalAlpha = 1;
    glow(x, FLOOR, 22, power * 0.6, hue);
  }
  const beat = (k) => 0.55 + Math.sin(t / (14 + k * 5) + k * 2) * 0.4; // tiap pintu punya irama sendiri
  function flame(x, y, h, w, seed) {
    ['#c08808', '#ffd820', '#fffcb0'].forEach((c, k) => {
      const H = h * (1 - k * 0.27), W = w * (1 - k * 0.3);
      for (let j = 0; j < H; j++) { const u = j / H, q = W * (0.75 + Math.sin(Math.min(1, u * 2.6) * 3.14) * 0.3) * Math.pow(1 - u, 0.75); rect(x + Math.sin(j / 6 - t / 7 + seed) * 4 * u - q, y - j, Math.max(1, Math.round(q * 2)), 1, c); }
    });
  }
  const dust = (c) => { for (let i = 0; i < 22; i++) { const u = (noise(i) + t / 420) % 1; if (Math.sin(t / 30 + i) > 0) rect(noise(i + 7) * 320 + Math.sin(t / 50 + i) * 5, 170 - u * 150, 1, 1, c); } };

  function hallScene() {
    wall();
    DOORS.forEach((d, k) => spill(d, beat(k)));
    dust('#8c7c78');
  }

  /* ---------- pintu terbuka ke lanskap mini ---------- */
  const L = 104, R = 216, T0 = 14, BOT = 150; // bukaan pintu besar
  const NIGHTFALL = ['#060818', '#0c1430', '#16244c', '#284070', '#4c6c9c', '#8cacc8'];
  const VIEWS = [
    () => { // retak: padang yang disambung urat emas
      sky(RAMP.dawn, 120, 160, 100, 0.4); peak(130, 78, 116, 1.1, RAMP.stone, { seed: 3 }); peak(196, 70, 116, 1.1, RAMP.stone, { light: -1, seed: 8 });
      ground(320, () => 112, RAMP.grass, 0.6);
      [[160, 1, 5], [150, -1, 9], [168, 1, 14]].forEach(([x, s, n]) => { for (let y = 112; y < BOT; y++) { x += (noise(y * n) - 0.5) * 5 + s * 0.5; rect(x - 2, y, 6, 1, '#14100c'); rect(x, y, 2, 1, '#f4c050'); } });
    },
    () => { // garis simetris: taman yang terlalu rapi
      const c = ['#7c7058', '#a89c7c', '#d0c8a4', '#f0ecd0', '#ffffff'];
      area(L, T0, R, BOT, (x, y) => { const u = Math.abs(x - 159.5), d = y - 96; dot(x, y, c, y < 100 ? 0.75 - Math.abs(Math.hypot(u, y - 62) % 13 - 6) / 26 - (u < 1 ? -0.3 : 0) : 0.55 - ((u / d * 12) % 6 < 1 ? 0.35 : 0) - ((y - 100) % 10 === 0 ? 0.2 : 0)); });
      [12, 26, 42].forEach((d, k) => [-1, 1].forEach((s) => pine(159 + s * d, 106 + k * 12, 24 + k * 12, ['#34402c', '#546444', '#84906c', '#b8bc94'], 0)));
      area(152, 50, 168, 75, (x, y) => { if (Math.abs(x - 159.5) + Math.abs(y - 62) < 8) dot(x, y, RAMP.leaf, 0.9); });
    },
    () => { // kabut senja di antara nisan
      sky(['#14122c', '#24203c', '#3c3458', '#5c5078', '#8478a0', '#b4a8bc'], 120, 160, 96, 0.4);
      ground(320, () => 114, ['#141420', '#242434', '#38384c', '#545468'], 0.5);
      [[122, 128, 9], [146, 120, 6], [172, 124, 7], [198, 134, 11]].forEach(([x, y, w]) => area(x - w, y - w * 2.4 | 0, x + w, y, (i, j) => { if (inArch(i - x + 0.5, j, w, y - w * 2.4)) dot(i, j, ['#201c30', '#3c3850', '#605c74', '#908ca0'], 0.6 - (i - x) / w * 0.3 + (smooth(i, j, 4) - 0.5) * 0.4); }));
    },
    () => { // tanah bernoda, akar bengkok
      sky(['#180a0c', '#301414', '#542420', '#7c3c2c', '#a4603c', '#c48c5c'], 124, 160, 110, 0.3);
      ground(320, () => 110, ['#1c100c', '#34201a', '#543428', '#74503c'], 0.5);
      [[126, 126, 15, 4], [176, 122, 12, 3], [152, 140, 24, 5], [200, 142, 14, 4]].forEach(([x, y, a, b]) => { blob(x, y, a, b, ['#0c0408', '#2c0c10', '#541818'], { rough: 0.8 }); });
      [[132, 112, -1.2, 1], [184, 114, -1.9, 4]].forEach(([x, y, a, s]) => { const real = RAMP.bark; RAMP.bark = ['#100808', '#24120e', '#3c2018', '#583024']; limb(x, y, a, 26, 6, 2, s * 9, []); RAMP.bark = real; });
    },
    () => { // malam berbintang dan bulan
      sky(NIGHTFALL, 150, 178, 54, 0.45);
      blob(178, 50, 17, 17, ['#6c94c0', '#a0c4e0', '#d8ecf8', '#ffffff'], { rough: 0, tex: 0.35, base: 0.6 });
      area(L, 118, R, BOT, (x, y) => dot(x, y, NIGHTFALL, 0.35 - (y - 118) / 120 + (smooth(x * 0.5, y * 3, 8) - 0.5) * 0.3 + (Math.abs(x - 178) < noise(y) * 13 ? 0.4 : 0)));
      peak(118, 92, 119, 1.2, NIGHTFALL.slice(0, 4), { seed: 6 }); peak(150, 102, 119, 1.2, NIGHTFALL.slice(0, 4), { seed: 2 });
    },
    () => { // cakrawala hangus
      sky(['#2c1c04', '#6c4808', '#b8860c', '#f0c420', '#fff068', '#ffffd0'], 124, 160, 100, 0.6);
      ground(320, () => 116, ['#0c0804', '#1c1408', '#34240c', '#5c4010'], 0.4);
      castle([[112, 8, 20, 1], [124, 12, 14], [186, 12, 18], [200, 8, 26, 1]], 118, ['#1c1408', '#34240c', '#5c4010', '#8c6414'], 1);
    },
  ].map((paint) => layer(paint)); // bagian di luar bukaan tertutup frameArt
  const frameArt = DOORS.map(({ wood }) => layer(() => {
    area(0, 0, 320, 180, (x, y) => {
      const u = x - 159.5, open = inArch(u, y, 56, T0) && y < BOT;
      if (open) return;
      if (y >= BOT) return dot(x, y, STONE, 0.45 - (y - BOT) / 120 - Math.abs(u) / 500 + (smooth(x, y * 2, 8) - 0.5) * 0.2 - (Math.abs((u / (y - 110) * 20) % 12) < 0.5 ? 0.15 : 0));
      if (inArch(u, y, 64, T0 - 8)) return dot(x, y, STONE, 0.82 - u / 260 - ((y + 5) % 17 === 0 && y > 60 ? 0.3 : 0) + (smooth(x, y, 4) - 0.5) * 0.2);
      const row = Math.floor(y / 9), seam = y % 9 === 8 || (x + row % 2 * 9) % 18 === 17;
      dot(x, y, STONE, 0.34 - Math.abs(u) / 700 + (noise(Math.floor((x + row % 2 * 9) / 18) + row * 31) - 0.5) * 0.14 - (seam ? 0.16 : 0));
    });
    [-1, 1].forEach((s) => area(0, 0, 30, 170, (i, y) => { // daun pintu yang terbuka ke arah kita
      const x = s < 0 ? L - 2 - i : R + 1 + i, top = 58 - i * 1.1, low = BOT + i * 0.6;
      if (y < top || y > low) return;
      const strap = Math.abs(y - 78 + i * 0.6) < 3 || Math.abs(y - 128 - i * 0.2) < 3;
      dot(x, y, wood, 0.6 - i / 90 + (smooth(i * 3, y * 0.5, 8) - 0.5) * 0.35 - (i % 10 === 9 ? 0.25 : 0) + (strap ? 0.28 : 0) - (y < top + 2 ? 0.2 : 0));
    }));
  }));
  const inside = (x, y, w, h, c) => { if (x >= L && x + w <= R && y < BOT && inArch(x - 159.5, y, 55, T0)) rect(x, y, w, h, c); };
  function doorScene({ picked }) {
    if (picked === null) return hallScene();
    VIEWS[picked]();
    for (let i = 0; i < 50; i++) {
      const u = (noise(i) + t / (160 + noise(i + 5) * 160)) % 1, x = L + noise(i + 9) * (R - L), sway = Math.sin(t / 20 + i) * 3;
      if (picked === 0) inside(x + sway, 148 - u * 60, 1, 1, '#ffe48c');
      if (picked === 1 && i < 12) inside(159 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 8, 60 + Math.sin(t / 30) * 3, 1, 2, '#ffffff');
      if (picked === 2) { ctx.globalAlpha = 0.18; inside(L + ((noise(i + 9) * 112 + t * 0.15 * (0.5 + noise(i))) % 90), 100 + noise(i + 3) * 44, 22, 2, '#b4a8c8'); ctx.globalAlpha = 1; }
      if (picked === 3) inside(x + sway, 60 + u * 84, 1, 2, '#2c0c10');
      if (picked === 4 && Math.sin(t / 20 + i * 2) > -0.3) inside(x, T0 + noise(i + 20) * 84, 1, 1, i % 4 ? '#c8dcf8' : '#ffffff');
      if (picked === 5) { const h = 14 + Math.sin(t / 6 + i * 2) * 8 + noise(i) * 26; for (let j = 0; j < h; j += 2) inside(x + Math.sin(j / 5 - t / 6 + i) * 2, 146 - noise(i + 2) * 28 - j, Math.max(1, Math.round((1 - j / h) * 5)), 2, j < h * 0.4 ? '#fff8a0' : j < h * 0.7 ? '#ffd820' : '#d08c10'); }
    }
    frameArt[picked]();
    const { hue } = DOORS[picked];
    for (let j = 0; j < 30; j++) { ctx.globalAlpha = 0.32 * (1 - j / 30); rect(L - j, BOT + j, R - L + j * 2, 1, hue); }
    ctx.globalAlpha = 1;
    glow(160, BOT, 60, 0.3 + Math.sin(t / 26) * 0.05, hue);
  }

  /* ---------- timbangan ---------- */
  const study = layer(() => {
    const c = ['#0c0a18', '#16142a', '#242040', '#383058', '#544870'];
    area(0, 0, 320, 180, (x, y) => dot(x, y, c, 0.5 - Math.hypot(x - 160, y - 70) / 330 + (fbm(x, y, 64) - 0.5) * 0.35));
    area(0, 146, 320, 180, (x, y) => dot(x, y, RAMP.bark.slice(0, 4), 0.55 - (y - 146) / 60 - Math.abs(x - 160) / 500 + (smooth(x * 0.3, y * 2, 8) - 0.5) * 0.35 + (y < 148 ? 0.35 : 0)));
    const brass = RAMP.bark.slice(1);
    area(156, 34, 164, 142, (x, y) => dot(x, y, brass, 0.7 - Math.abs(x - 158) / 6 - (y % 26 === 0 ? 0.3 : 0)));
    [[36, 4], [28, 5], [18, 6]].forEach(([w, h], k) => area(160 - w, 146 - k * 5 - h + 4, 160 + w, 150 - k * 5, (x, y) => dot(x, y, brass, 0.7 - (x - 160) / 90 - (y - 146 + k * 5) / 10)));
    blob(160, 30, 6, 6, brass, { rough: 0 });
  });
  function gem(x, y, hue, big) {
    for (let j = -5; j < 5; j++) { const w = 6 - Math.max(0, Math.abs(j) - 2); rect(x - w - 1, y + j, w * 2 + 2, 1, '#0c0a18'); rect(x - w, y + j, w * 2, 1, hue); }
    ctx.globalAlpha = 0.45; rect(x + 1, y - 1, 5, 4, '#0c0a18'); ctx.globalAlpha = 1;
    rect(x - 4, y - 3, 3, 2, '#ffffff');
    if (big) glow(x, y, 18, 0.7, hue);
  }
  function scaleScene({ picked }) {
    study();
    glow(160, 60, 90, 0.18, '#7058a0');
    // Miring karena batu yang dipilih, tetapi selalu berayun: tidak pernah seimbang.
    const lean = picked === null ? 0 : picked < 3 ? -0.09 : 0.09;
    const a = lean + (reduced ? 0.05 : Math.sin(t / 34) * 0.085 + Math.sin(t / 13.7) * 0.03), pans = [-1, 1].map((s) => [160 + s * Math.cos(a) * 88, 42 + s * Math.sin(a) * 88]);
    for (let i = -88; i <= 88; i++) { const y = 42 + Math.sin(a) * i, h = 5 - Math.abs(i) / 30; rect(160 + Math.cos(a) * i, y - h / 2 - 1, 2, h + 2, '#2c1414'); rect(160 + Math.cos(a) * i, y - h / 2, 2, h, i % 22 ? '#cc8a30' : '#fff0a8'); }
    rect(157, 38, 7, 8, '#f4c050'); rect(159, 40, 3, 4, '#643420');
    for (let j = 0; j < 20; j++) rect(160 - Math.sin(a) * j * 2.4, 40 - j, 1, 1, '#ffe48c'); // jarum
    pans.forEach(([x, y], s) => {
      for (let j = 0; j < 46; j += 2) [-1, 1].forEach((q) => rect(x + q * j * 0.68, y + j, 1, 1, j % 4 ? '#965624' : '#f4c050'));
      [0, 1, 2].forEach((k) => { const n = s * 3 + k; if (n !== picked) gem(x - 17 + k * 17, y + 41, DOORS[n].hue); });
      if (picked !== null && s === (picked < 3 ? 0 : 1)) gem(x - 17 + (picked % 3) * 17, y + 36 + Math.sin(t / 20) * 2, DOORS[picked].hue, true);
      for (let j = 0; j < 9; j++) { const w = 34 * Math.sqrt(1 - Math.pow(j / 9, 2)); rect(x - w, y + 46 + j, w * 2, 1, ['#fff0a8', '#f4c050', '#cc8a30', '#cc8a30', '#965624', '#965624', '#643420', '#643420', '#3a1c20'][j]); }
    });
    dust('#a898c8');
  }

  /* ---------- api mengunci, jarum membuka ---------- */
  const slab = layer(() => { // batu dan rantai yang menutup lima pintu
    DOORS.slice(0, 5).forEach(({ at: x }) => { area(x - HALF, TOP, x + HALF, FLOOR, (i, y) => { const u = i - x + 0.5; if (inArch(u, y)) dot(i, y, STONE, 0.42 - u / 60 + (smooth(i, y, 8) - 0.5) * 0.35 - (y % 15 === 0 ? 0.3 : 0)); });
      for (let j = -13; j < 14; j++) [j, -j].forEach((q) => { rect(x + j - 1, 104 + q * 1.3, 4, 3, '#0a0810'); rect(x + j, 104 + q * 1.3, 2, 1, '#8c7c78'); }); });
  });
  let burnt = -99, eased = -99; // kapan api terakhir terlihat, dan kapan jarum mulai melintas
  function lockScene({ actedAt }) {
    wall();
    if (actedAt !== null) burnt = t;
    else if (t - burnt === 1) eased = t;
    const pass = reduced ? 1 : clamp((t - eased) / 80), shut = actedAt !== null ? (reduced ? 1 : clamp((t - actedAt) / 40)) : 1 - pass;
    ctx.globalAlpha = shut; slab(); ctx.globalAlpha = 1;
    DOORS.slice(0, 5).forEach((d, k) => spill(d, beat(k) * (1 - shut)));
    if (shut > 0) {
      const { at: x } = DOORS[5];
      glow(x, 110, 90, shut * 0.6 + Math.sin(t / 7) * 0.05, '#b08808'); glow(160, 170, 120, shut * 0.3, '#806008');
      for (let k = 0; k < 30; k++) { // api merambat di lantai dari pintu kuning
        const h = (10 + noise(k) * 16 + Math.sin(t / 5 + k * 2) * 5) * clamp(shut * 3 - k / 14) * (1 - k / 44);
        flame(312 - k * 10.5, 176 - noise(k + 5) * 14, h, 5, k);
      }
      [[-7, 40, 6], [7, 46, 6], [0, 66, 10]].forEach(([d, h, w]) => flame(x + d, 137, h * shut, w, d));
    } else spill(DOORS[5], beat(5));
    if (actedAt === null && pass < 1) { // jarum emas polos melintas
      const nx = -40 + pass * 400, ny = 104 - Math.sin(pass * 3.14) * 16;
      glow(nx, ny, 34, 0.7, '#e0b050');
      for (let i = 0; i < 60; i++) { ctx.globalAlpha = 1 - i / 60; rect(nx - 30 - i, ny + 5 + Math.sin(i / 8) * 1.5, 1, 1, '#ffe48c'); }
      ctx.globalAlpha = 1;
      for (let i = -26; i < 27; i++) { const w = i > 18 ? 1 : 3; rect(nx + i, ny - i * 0.18 - w / 2, 1, w, i % 9 ? '#ffd45c' : '#fffce0'); }
    }
    dust(shut > 0.5 ? '#ffd820' : '#8c7c78');
  }

  /* ---------- kepompong di ujung lorong ---------- */
  const cocoon = layer(() => {
    area(140, 44, 180, FLOOR, (x, y) => { if (inArch(x - 159.5, y, 20, 44)) dot(x, y, ['#06040c', '#100c1c', '#201a34', '#3c3454'], 0.5 - Math.hypot(x - 160, y - 88) / 90); });
    blob(160, 88, 12, 24, ['#5c5068', '#9084a0', '#c4b8c8', '#ece4e8', '#ffffff'], { rough: 0.15, tex: 0.25, base: 0.55 });
    for (let k = 0; k < 7; k++) for (let i = -11; i < 12; i++) if (Math.hypot(i / 12, (k * 7 - 21) / 24) < 0.94) rect(160 + i, 67 + k * 7 + i * 0.4, 1, 1, '#7c7090'); // lilitan benang
    [[-19, 52], [-8, 46], [9, 46], [19, 54], [-19, 118], [18, 122]].forEach(([dx, y]) => { const y0 = y < 80 ? 68 : 108; for (let i = 0; i < 24; i++) rect(160 + dx * i / 24, y0 + (y - y0) * i / 24, 1, 1, '#8c80a0'); });
  });
  const dim = layer(() => area(0, 0, 320, 180, (x, y) => { if (!inArch(x - 159.5, y, 20, 44) || y >= FLOOR) rect(x, y, 1, 1, '#06040c'); }));
  function cocoonScene() {
    wall();
    DOORS.forEach((d, k) => spill(d, beat(k) * 0.35));
    ctx.globalAlpha = 0.6; dim(); ctx.globalAlpha = 1;
    cocoon();
    glow(160, 88, 44, 0.2 + Math.sin(t / 36) * 0.06, '#a890c0');
    for (let j = 0; j < 34; j++) { ctx.globalAlpha = 0.3 * (1 - j / 34); rect(142 - j * 0.7, FLOOR + j, 36 + j * 1.4, 1, '#c4b4d8'); }
    ctx.globalAlpha = 1;
    // satu lengan bayangan terkulai keluar, jarinya bergerak pelan
    const sway = Math.sin(t / 44) * 2;
    for (let i = 0; i < 44; i++) { const u = i / 44, x = 164 + Math.sin(u * 2.2) * 15 + sway * u * u, w = 6 - u * 3 + (Math.abs(u - 0.45) < 0.06 ? 1 : 0); rect(x - w / 2 - 1, 92 + i, w + 2, 1, '#8c78b0'); rect(x - w / 2, 92 + i, w, 1, '#08040e'); }
    for (let f = -1; f < 3; f++) for (let i = 0; i < 11 - Math.abs(f - 0.5) * 2; i++) rect(176 + sway + f * (1.6 + i * 0.12) + Math.sin(t / 30 + f) * i * 0.08, 135 + i, 1.6, 1, '#08040e');
    dust('#c4b4d8');
  }

  // Teks tiap slide ada di js/lang/*-07.js, urutannya harus sama.
  DOORS.forEach((d) => { d.crop = [d.at - 20, 56, 40, 86]; });
  CHAPTERS[7].theme = 'cast';
  CHAPTERS[7].gate = hallScene;
  CHAPTERS[7].slides = [
    { scene: hallScene },
    { scene: doorScene, choices: DOORS },
    { scene: scaleScene, poll: DOORS },
    { scene: lockScene },
    { scene: cocoonScene, answers: [2, 0, 1, 2, 0] },
  ];
}
