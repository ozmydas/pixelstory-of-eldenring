// Chapter 2. Semua adegan memakai simbol dan desain orisinal.

// Peti segel, dipakai lagi di Chapter 3. open: tutup terangkat (0-1), chain: rantai terpasang (0-1), crack: sudutnya retak.
const sealedBox = (() => {
  const IRON = ['#0a0a12', '#1a1c28', '#2e303e', '#4a4c5a', '#70727c', '#a4a4a4', '#dcd4c0'];
  const WOOD = ['#0c080c', '#1a1014', '#2c1a1c', '#44282a', '#643c34', '#8c5c44'];
  const L = 92, R = 228, TOP = 96, BASE = 152;
  const band = (x, y0, y1) => { // pita besi berpaku keling
    for (let y = y0; y < y1; y++) for (let i = 0; i < 12; i++) dot(x + i, y, IRON, 0.62 - i * 0.03 - (i === 0 || i === 11 ? 0.25 : 0) + (smooth(x + i, y, 4) - 0.5) * 0.35);
    for (let y = y0 + 5; y < y1 - 3; y += 10) { rect(x + 5, y, 3, 3, IRON[1]); rect(x + 4, y - 1, 3, 3, IRON[4]); rect(x + 4, y - 1, 2, 1, IRON[6]); }
  };
  const plank = (y0, y1, ends, shade) => {
    for (let y = y0; y < y1; y++) for (let x = L; x < R; x++) {
      if (!ends(x, y)) continue;
      const seam = (y - y0) % 14 === 13;
      dot(x, y, WOOD, shade(x, y) + (smooth(x * 0.3, y * 2, 8) - 0.5) * 0.4 - (seam ? 0.3 : 0));
    }
  };
  const body = layer(() => {
    plank(TOP, BASE, () => true, (x, y) => 0.62 - (y - TOP) / 130 - (x - L) / 420);
    [L - 2, 124, 184, R - 10].forEach((x) => band(x, TOP, BASE + 1));
    for (let y = 0; y < 5; y++) for (let x = L - 3; x < R + 3; x++) { dot(x, TOP + y, IRON, 0.72 - y * 0.12 - (x - L) / 500); dot(x, BASE - 3 + y, IRON, 0.55 - y * 0.12 - (x - L) / 500); }
    [L - 5, R - 7].forEach((x) => blob(x + 6, BASE + 4, 9, 5, IRON, { rough: 0, tex: 0.3 }));
  });
  const lid = layer(() => {
    const top = (x) => 62 + Math.pow(Math.abs(x - 160) / 68, 6) * 14;
    plank(60, TOP, (x, y) => y >= top(x), (x, y) => 0.95 - Math.pow((y - 62) / 34, 0.7) * 0.6 - (x - L) / 420);
    [L - 2, 124, 184, R - 10].forEach((x) => band(x, x < 100 || x > 200 ? 72 : 61, TOP));
    for (let y = 0; y < 5; y++) for (let x = L - 3; x < R + 3; x++) dot(x, TOP - 5 + y, IRON, 0.75 - y * 0.12 - (x - L) / 500);
  });
  const plate = layer(() => {
    for (let y = 0; y < 34; y++) for (let x = 0; x < 28; x++) {
      const a = Math.abs(x - 13.5), w = y > 22 ? 14 - (y - 22) * 0.9 : 14;
      if (a > w) continue;
      dot(146 + x, 92 + y, IRON, 0.8 - x / 60 - y / 90 - (a > w - 2 || y < 2 || y > 31 ? 0.35 : 0) + (smooth(x + 5, y, 4) - 0.5) * 0.3);
    }
    [[149, 95], [167, 95]].forEach(([x, y]) => { rect(x, y, 3, 3, IRON[1]); rect(x, y, 2, 2, IRON[6]); });
    blob(160, 106, 4, 4, ['#000000', '#000000'], { rough: 0 }); rect(158, 108, 4, 10, '#000000'); rect(157, 115, 6, 3, '#000000');
  });
  const crackLayer = layer(() => { // sudut kanan bawah yang pecah
    for (let y = 116; y < 153; y++) for (let x = 190; x < 231; x++) {
      const d = (x - 230) + (y - 152) + 38 + (smooth(x, y, 8) - 0.5) * 16 + (smooth(x, y, 4) - 0.5) * 6;
      if (d > 0) rect(x, y, 1, 1, d < 2 ? '#dcd4c0' : d < 5 ? '#643c34' : d < 7 ? '#c03028' : '#16040a');
    }
    [[[206, 132], [199, 124], [203, 114], [196, 104]], [[200, 146], [190, 141], [178, 145]]].forEach((p) => p.slice(1).forEach(([x1, y1], k) => {
      const [x0, y0] = p[k]; for (let i = 0; i <= 14; i++) { const x = x0 + (x1 - x0) * i / 14, y = y0 + (y1 - y0) * i / 14; rect(x, y, 2 - (k > 1), 2, '#0a0206'); rect(x, y, 1, 1, '#c03830'); }
    }));
  });
  const links = [layer(() => { // mata rantai: tampak depan dan tampak samping
    for (let y = 0; y < 9; y++) for (let x = 0; x < 11; x++) { const r = Math.hypot((x - 5) / 5.4, (y - 4) / 4.4); if (r < 1 && r > 0.48) dot(x, y, IRON, 0.95 - (x + y) / 26); }
  }, 11, 9), layer(() => { rect(0, 1, 9, 4, IRON[0]); for (let x = 0; x < 8; x++) { dot(x, 1, IRON, 1 - x / 20); dot(x, 2, IRON, 0.7 - x / 20); dot(x, 3, IRON, 0.4); } }, 9, 5)];
  function chainLine(x0, y0, x1, y1, sag) {
    const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 6);
    [1, 0].forEach((kind) => { for (let i = kind; i <= n; i += 2) { const u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(u * 3.1416) * sag; links[kind](x - 5 + kind, y - 4 + kind * 2); } });
  }
  const puff = (x, y, r, c) => { for (let j = Math.floor(-r); j <= r; j++) { const w = Math.round(Math.sqrt(Math.max(0, r * r - j * j))); rect(x - w, y + j, w * 2 + 1, 1, c); } };
  return ({ open = 0, chain = 1, crack = false, smoke = 1 }) => {
    const beat = Math.sin(t / 22) * 0.06, lift = Math.round(open * 9);
    ctx.globalAlpha = 0.5; for (let j = 0; j < 9; j++) rect(80 + j * 2, 152 + j, 160 - j * 4, 1, '#000000'); ctx.globalAlpha = 1;
    body();
    if (lift) {
      rect(L + 2, TOP - lift, R - L - 4, lift + 1, '#30060c'); rect(L + 6, TOP - lift + 2, R - L - 12, Math.max(0, lift - 2), '#a01c20'); rect(L + 14, TOP - 3, R - L - 28, 2, '#ff7048');
    }
    lid(0, -lift);
    if (crack) crackLayer();
    plate(0, 0);
    glow(160, 110, 14, 0.5 + beat, '#c02020'); rect(159, 104, 3, 5, '#e04030'); rect(159, 109, 2, 7, '#a01c20');
    if (lift) { glow(160, TOP - 4, 70, 0.3 + beat, '#a01818'); glow(160, TOP - 4, 34, 0.3 + beat, '#d03018'); }
    if (crack) glow(220, 142, 26, 0.4 + beat, '#c02018');
    if (chain > 0) {
      const d = (1 - chain) * -120;
      chainLine(238, 72 + d, 82, 146 + d, 5 - chain * 4);
      if (crack) { chainLine(82, 72, 184, 121, 1); chainLine(184, 121, 187, 148, 0); chainLine(226, 163, 264, 165, 4); } // rantai yang putus
      else chainLine(82, 72 + d, 238, 146 + d, 5 - chain * 4);
    } else { chainLine(62, 164, 128, 168, 5); chainLine(196, 168, 262, 163, 6); } // rantai tergeletak
    const from = crack ? [214, 130] : lift ? null : [160, 108];
    for (let i = 0; i < 46 * smoke; i++) { // asap merah-hitam
      const u = (noise(i) + t / (190 + noise(i + 4) * 160)) % 1, [x0, y0] = from || [106 + noise(i + 9) * 108, TOP - 5];
      const x = x0 + Math.sin(u * 7 + i * 1.3 + t / 60) * (3 + u * 15) + (noise(i + 17) - 0.5) * u * 34, y = y0 - u * (60 + noise(i + 6) * 50), r = 1 + u * 5;
      ctx.globalAlpha = Math.sin(u * 3.1416) * 0.75; puff(x, y, r, i % 3 ? '#0a0208' : '#701420'); if (i % 3) { rect(x - r * 0.6, y - r, r * 1.2, 1, '#b02828'); rect(x - r, y - r * 0.6, 1, r * 0.6, '#b02828'); } ctx.globalAlpha = 1;
      if (i % 5 === 0) rect(x, y, 1, 1, '#ff6040');
    }
  };
})();

{
  const GOLD = ['#3a1c14', '#74441c', '#b4782c', '#e8b848', '#ffe488', '#fffce0'];
  function strand(x0, y0, x1, y1, w, ramp, v = 0.6) {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)), a = Math.atan2(y1 - y0, x1 - x0);
    for (let i = 0; i <= n; i++) for (let q = -w / 2; q <= w / 2; q += 0.5) dot(x0 + (x1 - x0) * i / n - Math.sin(a) * q, y0 + (y1 - y0) * i / n + Math.cos(a) * q, ramp, v - q / w * 0.7);
  }
  // Benda bubut dilihat dari samping: half(j) = setengah lebar di tinggi j dari alas.
  function lathe(cx, base, h, half, ramp, light = 1, tex = 0.15) {
    for (let j = 0; j < h; j++) {
      const w = half(j);
      for (let x = -Math.floor(w); x <= w; x++) dot(cx + x, base - j, ramp, 0.55 - (x / (w + 1)) * light * 0.45 + (half(j + 1) < w - 0.8 ? 0.3 : half(j - 1) < w - 0.8 ? -0.25 : 0) + (smooth(cx + x, base - j, 4) - 0.5) * tex);
    }
  }
  const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };

  /* ---------- jejak kaki menuju tunas ---------- */
  const EX = 212, EY = 140;
  const meadow = layer(() => {
    sky(['#141a34', '#222c50', '#3c4468', '#645a7c', '#98788a', '#d0a08c', '#f4d0a0'], 134, EX, 118, 0.42);
    const far = ['#2a3054', '#3c4468', '#5c587c', '#8c7488', '#b8948c'];
    [[20, 78], [66, 92], [112, 84], [158, 100], [268, 92], [312, 76]].forEach(([x, y], i) => peak(x, y, 134, 1.3, far, { light: x < EX ? 1 : -1, haze: '#5c587c', seed: i * 7 + 2 }));
    ground(320, (x) => 134 + Math.sin(x / 45) * 2, ['#0c1424', '#16242c', '#24383a', '#3c5444', '#647850', '#a8a868'], 0.5);
  });
  const growth = [0.16, 0.3, 0.46, 0.64, 0.82, 1].map((s) => layer(() => goldenTree(EX, EY, s * 0.98)));
  const mist = [0, 1].map((k) => layer(() => {
    for (let y = 70; y < 180; y++) for (let x = 0; x < 320; x++) {
      const v = (1 - x / 230) * 1.15 * Math.min(1, (y - 70) / 40) + (fbm(x + k * 170, y * 2.2, 64) - 0.5) * 1.5 - 0.22;
      if (v > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) dot(x, y, ['#4c5478', '#6c7090', '#9490a8', '#bcb0b8'], v * 0.8);
    }
  }));
  const STEPS = 17;
  function journeyScene() {
    const c = (t + 780) % 1300, grow = clamp((c - 500) / 220), fade = 1 - clamp((c - 1230) / 60); // t = 0: pohonnya sudah jadi
    meadow(); stars(46, 70);
    if (c > 470) {
      const g = grow * 5, k = Math.min(5, Math.floor(g));
      glow(EX, EY - 20 - grow * 52, 110, (0.1 + grow * 0.26 + Math.sin(t / 40) * 0.03) * fade, '#b07830');
      ctx.globalAlpha = fade; growth[k](); if (k < 5) { ctx.globalAlpha = fade * (g - k); growth[k + 1](); } ctx.globalAlpha = 1;
    }
    if (c < 500 || c > 1230) { // tunas yang menunggu
      glow(EX, EY - 5, 24, 0.7 + Math.sin(t / 16) * 0.1, '#e09838');
      rect(EX, EY - 10, 2, 11, '#c88830'); rect(EX, EY - 10, 1, 11, '#ffe48c');
      [[-1, 0], [1, 3]].forEach(([s, up]) => { for (let i = 0; i < 7; i++) rect(EX + s * (i + 1), EY - 7 - up - i * 0.7, 1, 3 - Math.abs(i - 3) * 0.6, i < 3 ? '#fff0a8' : '#eca838'); });
    }
    ctx.globalAlpha = 0.62; mist[0](Math.sin(t / 130) * 12 - 12); ctx.globalAlpha = 1;
    for (let i = 0; i < STEPS; i++) { // makin jauh makin kecil
      const a = clamp((c - i * 27) / 24) * fade;
      if (!a) continue;
      const u = i / (STEPS - 1), y = 174 - u * 32, x = 22 + Math.pow(u, 0.9) * 176 + Math.sin(u * 5) * 14, s = 1.5 - u, side = i % 2 ? 4 * s : -4 * s;
      glow(x, y + side * 0.5, 14, a * (0.42 + Math.sin(t / 24 - i) * 0.1), '#e09838');
      ctx.globalAlpha = a; const fy = y + side * 0.6; rect(x - 5 * s, fy, 3.4 * s, Math.max(1, 2 * s), '#ffd870'); rect(x - s, fy - s * 0.5, 5.4 * s, Math.max(1, 3 * s), '#ffd870'); rect(x, fy, 4 * s, Math.max(1, 1.4 * s), '#fffce0'); ctx.globalAlpha = 1;
    }
    ctx.globalAlpha = 0.4; mist[1](Math.sin(t / 170 + 2) * 16 - 16); ctx.globalAlpha = 1;
    if (grow > 0.8) leaves();
  }

  /* ---------- peta perang di meja ---------- */
  const FX = 236, FY = 62; // mulut tungku
  const warTable = layer(() => {
    const tent = ['#100a12', '#20121a', '#341c22', '#502c2a', '#744234'];
    for (let y = 0; y < 82; y++) for (let x = 0; x < 320; x++) dot(x, y, tent, 0.34 + Math.sin(x / 9 + Math.sin(y / 30) * 1.4 + smooth(x, 5, 32) * 5) * 0.2 - Math.hypot(x - 230, y - 60) / 520 + (y - 40) / 260);
    const wood = ['#160c10', '#28161a', '#402420', '#5e3828', '#825034', '#a87448'];
    for (let y = 78; y < 180; y++) for (let x = 0; x < 320; x++) {
      const z = (y - 40) / 100, u = 160 + (x - 160) / z, seam = Math.abs(u / 34 % 1) < 0.03;
      dot(x, y, wood, 0.5 + (smooth(u * 2, y * 0.4, 8) - 0.5) * 0.4 - Math.hypot(x - 210, y - 100) / 420 - (seam ? 0.25 : 0) + (y < 81 ? 0.2 : 0));
    }
    const paper = ['#5c4430', '#84643e', '#ac8850', '#d0b070', '#ecd498'];
    for (let y = 88; y < 172; y++) for (let x = 14; x < 308; x++) { // peta terbentang
      const v = (y - 88) / 84, half = 116 + v * 24, torn = (smooth(x, y, 4) - 0.5) * 5, u = (x - 160) / half;
      if (Math.abs(x - 160) > half + torn || y < 90 + torn || y > 169 + torn) continue;
      const coast = Math.abs(fbm(u * 150 + 200, v * 130, 64) - 0.52), sea = fbm(u * 150 + 200, v * 130, 64) < 0.52;
      dot(x, y, paper, 0.78 - Math.hypot(x - 226, y - 104) / 340 + (fbm(x, y, 16) - 0.5) * 0.3 - (coast < 0.012 ? 0.4 : sea ? 0.14 : 0) - (Math.abs(Math.abs(x - 160) - half) < 2 || y > 167 ? 0.2 : 0));
    }
    for (let i = 0; i < 16; i++) { const u = i / 16; rect(66 + u * 118, 152 - u * 26 + Math.sin(u * 6) * 5, 4, 1, '#8c3428'); } // jalur mars
    // maket gunung dari gips putih
    ctx.globalAlpha = 0.35; for (let j = 0; j < 12; j++) rect(176 - j * 2, 124 + j, 132 - j * 5, 1, '#1a0c10'); ctx.globalAlpha = 1;
    const plaster = ['#3c4260', '#646c8c', '#949cb4', '#c8ccd4', '#f4f0e8'];
    peak(200, 88, 127, 0.75, plaster, { light: 1, seed: 4 }); peak(278, 82, 129, 0.72, plaster, { light: -1, seed: 12 });
    peak(FX, 58, 132, 0.62, plaster, { light: -1, seed: 21 });
    lathe(FX, FY + 12, 13, (j) => (j < 3 ? 6 - j : 4 + Math.sqrt(j - 2) * 2.6), ['#0c0a12', '#201c28', '#383240', '#5c5058', '#94807c'], 1, 0.4); // tungku batu
    rect(FX - 11, FY, 23, 1, '#c09078'); rect(FX - 9, FY + 1, 19, 1, '#1a0808');
  });
  const pawn = (h, ramp) => layer(() => lathe(8, 27, h, (j) => { const u = j / h; return u < 0.12 ? 6.6 : u < 0.2 ? 5.4 : u < 0.62 ? 4.4 - (u - 0.2) * 5 : u < 0.68 ? 4.4 : Math.sqrt(Math.max(0.01, 1 - Math.pow((u - 0.84) / 0.17, 2))) * 4; }, ramp), 17, 30);
  const soldier = pawn(19, GOLD), leader = layer(() => { // bidak pemimpin: tiang panji
    lathe(8, 27, 8, (j) => (j < 3 ? 7 : j < 5 ? 5.4 : 3), GOLD); strand(8, 20, 8, 0, 1.6, GOLD);
    for (let y = 0; y < 10; y++) for (let x = 0; x < 9 - Math.abs(y - 5) * 0.4; x++) dot(10 + x, 1 + y, ['#6c1c1c', '#a83424', '#e06c38'], 0.8 - x / 12 + Math.sin(x) * 0.12);
  }, 22, 30);
  const giant = layer(() => { // bidak lawan: batu menhir berjanggut api
    for (let y = 2; y < 30; y++) for (let x = 1; x < 17; x++) { const w = 7.6 - Math.pow((29 - y) / 27, 3) * 4 + (smooth(x, y, 4) - 0.5) * 2; if (Math.abs(x - 8.5) < w) dot(x, y, ['#241c28', '#483c48', '#786870', '#b0a0a0'], 0.65 - (x - 8) / 18 + (smooth(x + 40, y, 4) - 0.5) * 0.7); }
    [[6, 12], [11, 12]].forEach(([x, y]) => rect(x, y, 2, 2, '#ff8038')); for (let y = 17; y < 25; y++) rect(6 + (y - 17) * 0.3, y, Math.max(1, 7 - (y - 17) * 0.7), 1, y % 2 ? '#b04020' : '#7c2818');
  }, 18, 31);
  const ARMY = [[150, 126, 1], [120, 122], [138, 136], [104, 132], [122, 146], [88, 142], [102, 157]];
  function warScene({ actedAt }) {
    const c = (t + 760) % 1200, march = ease(c / 380), gone = clamp((c - 1140) / 50); // t = 0: perang sudah selesai
    const age = actedAt === null ? -1 : reduced ? 62 : t - actedAt;
    const heat = age < 0 ? 1 : 1 - 0.86 * ease(age / 34) + (age > 80 ? 0.86 * ease((age - 80) / 60) + Math.max(0, Math.sin(clamp((age - 100) / 70) * 3.1416)) * 0.5 : 0);
    warTable();
    glow(FX, FY - 14, 110, heat * (0.3 + Math.sin(t / 9) * 0.02), '#a84818');
    [[184, 134, 440], [208, 142, 500], [168, 146, 560]].forEach(([x, y, at]) => { // para raksasa roboh satu per satu
      const f = clamp((c - at) / 50);
      if (f < 1) { ctx.globalAlpha = (1 - f) * (1 - gone); giant(x - 8, y - 29 + f * 12); ctx.globalAlpha = 1; }
      else if (c < 1140) for (let i = 0; i < 9; i++) rect(x - 11 + noise(i + at) * 24, y - 1 + noise(i + at + 5) * 4, 2 + i % 3, 2, i % 2 ? '#786870' : '#483c48');
    });
    const back = ease((c - 660) / 60); // setelah menang, pasukan pergi
    ARMY.forEach(([x, y, flag], i) => {
      const step = c < 380 ? Math.abs(Math.sin(c / 7 + i * 1.3)) * 2 : 0, px = x - 70 + march * 70 - back * 34;
      ctx.globalAlpha = (1 - back * 0.72) * (1 - gone); (flag ? leader : soldier)(px - 8, y - 27 - step); ctx.globalAlpha = 1;
    });
    const flame = (w, h, col, sp) => { h *= heat; for (let j = 0; j < h; j++) { const u = j / h, q = w * Math.sqrt(heat) * (0.7 + Math.sin(Math.min(1, u * 2.6) * 3.1416) * 0.4) * Math.pow(1 - u, 0.75), s = Math.sin(j / 6 - t / sp) * 3.4 * u; rect(FX + s - q, FY - j, Math.max(1, q * 2), 1, col); } };
    glow(FX, FY - 12, 44, heat * 0.55, '#e06020');
    flame(9.5, 44, '#b83018', 7); flame(7.4, 35, '#f07828', 6); flame(5, 24, '#ffc850', 5); flame(2.4, 12, '#fffce0', 4);
    for (let i = 0; i < 16; i++) { const u = (noise(i) + t / (70 + noise(i + 3) * 60)) % 1; if (u < 0.3 + heat * 0.7) rect(FX + (noise(i + 9) - 0.5) * 20 + Math.sin(t / 11 + i) * 5 * u, FY - 8 - u * 60 * heat, 1, u < 0.4 ? 2 : 1, i % 3 ? '#ffb040' : '#ff6828'); }
    if (heat < 0.7) for (let i = 0; i < 12; i++) { const u = (i / 12 + t / 90) % 1, r = 1 + u * 5; ctx.globalAlpha = (1 - u) * 0.6 * (1 - heat); rect(FX + Math.sin(u * 5 + i) * 6 * u - r, FY - 8 - u * 48, r * 2, r * 1.4, '#a49ca4'); ctx.globalAlpha = 1; } // asap, bukan padam
  }

  /* ---------- kematian dikunci ---------- */
  const vault = layer(() => {
    const c = ['#07070f', '#0e0f1c', '#191a2c', '#28283e', '#3e3c52', '#5e5868'];
    bricks(0, 0, 320, 132, c, 0.42, 0);
    for (let y = 0; y < 132; y++) for (let x = 0; x < 320; x++) { // gelap di tepi
      const d = Math.hypot((x - 160) / 1.4, y - 86) / 108 + (fbm(x, y, 32) - 0.5) * 0.25;
      if (d - 0.35 > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) rect(x, y, 1, 1, '#07070f');
    }
    for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) {
      const z = (y - 112) / 40, u = (x - 160) / z, w = Math.log(y - 118) * 7;
      dot(x, y, c, 0.62 - Math.abs(x - 160) / 250 - (y - 132) / 160 - (Math.abs(((u % 38) + 38) % 38) < 1 || w % 4 < 0.35 ? 0.2 : 0) + (smooth(x, y, 8) - 0.5) * 0.25);
    }
    for (let k = 0; k < 2; k++) bricks(66 - k * 12, 158 + k * 9, 188 + k * 24, 9, c, 0.7 - k * 0.12, 0); // alas
    [26, 278].forEach((x) => column(x, 6, 140, 16, c, { light: x < 160 ? 1 : -1 }));
  });
  sealedBox.room = vault;
  function lockScene({ actedAt }) {
    const e = actedAt === null ? 0 : reduced ? 1 : ease((t - actedAt) / 26);
    vault();
    glow(160, 84, 100, 0.2 + (1 - e) * 0.12, '#481020');
    sealedBox({ open: 1 - e, chain: actedAt === null ? 0 : e, smoke: 1 - e * 0.55 });
    const hit = actedAt === null || reduced ? 99 : t - actedAt - 24;
    if (hit >= 0 && hit < 16) for (let i = 0; i < 26; i++) { const a = i * 0.242, r = hit * (2 + noise(i) * 4); rect(160 + Math.cos(a) * r, 109 + Math.sin(a) * r * 0.7, 2, 1, i % 2 ? '#ffe090' : '#ff9048'); } // gembok terkunci
  }

  /* ---------- dua panji ---------- */
  const lakeside = layer(() => {
    sky(['#161c3c', '#26305c', '#40507c', '#68749a', '#9ca0b0', '#d4c0b4', '#f8e0bc'], 116, 160, 104, 0.4);
    const c = ['#283458', '#3c4c74', '#586c90', '#8490a8', '#b4b0b8'];
    [[14, 62], [60, 80], [108, 92], [212, 90], [262, 78], [308, 60]].forEach(([x, y], i) => peak(x, y, 118, 1.2, c, { light: x < 160 ? 1 : -1, haze: '#8490a8', seed: i * 9 + 3 }));
    castle([[139, 6, 14], [145, 5, 26, 1], [150, 8, 18], [157, 6, 38, 1], [163, 9, 22], [172, 5, 28, 1], [177, 6, 12]], 116, ['#34446c', '#50648c', '#7c8cac', '#b4b8c4'], -1, '#ffe4a0');
    for (let y = 116; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, ['#1c2848', '#2c3c64', '#445c84', '#7484a0', '#b4b0b8', '#ecd8bc'], 0.62 - (y - 116) / 130 + Math.max(0, 1 - Math.abs(x - 160) / 90) * 0.24 + (smooth(x * 0.5, y * 3.4, 8) - 0.5) * 0.6 + (y < 118 ? 0.2 : 0));
    [[0, 178, 86, 20], [320, 178, 86, 20], [70, 186, 50, 14], [250, 186, 50, 14]].forEach(([x, y, a, b]) => blob(x, y, a, b, RAMP.grass, { rough: 0.15, tex: 0.6, sx: x < 160 ? 0.4 : -0.4 }));
    [38, 282].forEach((x) => { strand(x, 172, x, 12, 5, ['#1c1418', '#40282a', '#744a38', '#b0805c'], 0.55); blob(x, 9, 5, 6, GOLD, { rough: 0, tex: 0.1 }); });
  });
  const CW = 88, CH = 96;
  function flag(side, ramp, trim, mark) { // 12 gambar yang menyambung
    return Array.from({ length: 12 }, (_, f) => layer(() => {
      for (let u = 0; u < CW; u++) {
        const p = u / 11 - f / 12 * 6.283, amp = 1 + u / CW * 4.5, dy = Math.sin(p) * amp + u * 0.05, shade = Math.cos(p) * (0.12 + u / CW * 0.16);
        const notch = 14 * Math.max(0, 1 - Math.abs(u - CW / 2) / (CW / 2));
        for (let v = 0; v < CH - notch; v++) {
          const m = mark(u - CW / 2, v - 40), edge = v < 4 || v > CH - notch - 5 || u > CW - 5 || u < 3;
          const x = side < 0 ? u : CW - 1 - u, tex = (noise(u * 3 + v * 91) - 0.5) * 0.08;
          if (edge) dot(x, v + dy + 8, trim, 0.6 + shade + tex); else if (m) dot(x, v + dy + 8, trim, 0.78 + shade * 1.4 + tex - (m === 2 ? 0.3 : 0));
          else dot(x, v + dy + 8, ramp, 0.55 + shade * 1.6 - v / 400 + tex);
        }
      }
    }, CW, CH + 20));
  }
  const sunMark = (x, y) => { const r = Math.hypot(x, y), a = Math.atan2(y, x), k = Math.abs(((a / 0.5236 + 12.5) % 1) - 0.5) * 2; return r < 12 ? (r > 9 && r < 10.4 ? 0 : 1) : r > 15 && r < 27 && k > 0.35 + (r - 15) / 19 ? 2 : 0; };
  const moonMark = (x, y) => (Math.hypot(x, y) < 20 && Math.hypot(x + 9, y + 3) > 17 ? 1 : [[-9, -3, 4], [-17, 10, 3], [12, -25, 3], [-20, -18, 3]].some(([a, b, r]) => Math.abs(x - a) + Math.abs(y - b) < r || (x === a && Math.abs(y - b) < r + 2) || (y === b && Math.abs(x - a) < r + 2)) ? 2 : 0);
  const redFlag = flag(-1, ['#340c14', '#641420', '#9c2424', '#d04830', '#f08050'], ['#5c2c14', '#a86824', '#e8b040', '#fff0a0'], sunMark);
  const blueFlag = flag(1, ['#0c1434', '#182860', '#28448c', '#4470b8', '#80a8dc'], ['#404c74', '#7c8cb4', '#c0cce4', '#ffffff'], moonMark);
  function bannerScene() {
    const c = (t + 700) % 1000, cut = c > 560 && c < 950 ? c - 560 : -1; // t = 0: pitanya sudah putus
    lakeside();
    for (let i = 0; i < 14; i++) if (Math.sin(t / 18 + i * 2) > 0) rect(96 + noise(i) * 130, 122 + noise(i + 5) * 40, 6, 1, '#f8e0bc');
    const f = Math.floor(t / 6) % 12;
    redFlag[f](40, 6); blueFlag[f](192, 6);
    const sway = Math.sin(t / 19) * 2, ry = 62 + sway, silk = ['#7c5c34', '#d8b060', '#fff4c0'];
    const cloth = (x, y, i) => { rect(x, y - 1, 2, 5, silk[0]); rect(x, y - 1, 1, 4, silk[i % 7 < 4 ? 2 : 1]); };
    if (cut < 0) {
      const a = c >= 950 ? (c - 950) / 50 : 1; ctx.globalAlpha = a;
      for (let i = 0; i <= 72; i++) { const u = i / 72; cloth(124 + i, ry + Math.sin(u * 3.1416) * 9 + Math.sin(i / 8 - t / 10), i); }
      const ky = ry + 9; // simpul
      [-1, 1].forEach((s) => { for (let i = 0; i < 12; i++) { const w = Math.sin(i / 11 * 3.1416) * 5; rect(160 + s * i, ky - w - i * 0.3 + 1, 1, w * 2 + 1, i % 5 ? silk[1] : silk[0]); rect(160 + s * i, ky - w - i * 0.3 + 1, 1, 2, silk[2]); } for (let i = 0; i < 20; i++) rect(159 + s * (2 + i * 0.4 + Math.sin(i / 5 - t / 9) * 2), ky + 3 + i, 3, 1, i % 6 < 4 ? silk[1] : silk[0]); });
      rect(157, ky - 2, 7, 7, silk[0]); rect(158, ky - 2, 5, 5, silk[2]); ctx.globalAlpha = 1;
    } else {
      const drop = reduced ? 1 : ease(cut / 46);
      [-1, 1].forEach((s) => { // dua ujung terurai yang jatuh ke sisi masing-masing
        const a = 0.2 + drop * 0.62 + Math.sin(t / 26 + s) * 0.08; let x = s < 0 ? 125 : 195, y = ry;
        for (let i = 0; i < 38; i++) { const b = a + Math.sin(i / 7 - t / 11) * 0.35; x -= s * Math.cos(b); y += Math.sin(b); cloth(x, y, i); }
        for (let k = 0; k < 4; k++) rect(x - s * k, y + 1 + k * 1.5 + noise(k) * 3, 1, 3, silk[2]);
      });
      if (cut < 26) for (let i = 0; i < 22; i++) { const g = i * 0.286; rect(160 + Math.cos(g) * cut * (0.6 + noise(i)), 71 + Math.sin(g) * cut * 0.7 + cut * cut * 0.02, 2, 1, silk[1 + i % 2]); }
    }
    for (let i = 0; i < 18; i++) rect((noise(i + 40) * 340 + t * (0.4 + noise(i) * 0.5)) % 340 - 10, 20 + noise(i + 70) * 140 + Math.sin(t / 25 + i) * 4, 2, 1, i % 2 ? '#f8e0bc' : '#e0a0a0');
  }

  /* ---------- silsilah bersulam ---------- */
  const LINES = [
    { id: 'Marika + Godfrey', x: 62, y: 10, crop: [30, 24, 64, 64] },
    { id: 'Radagon + Rennala', x: 248, y: 10, crop: [226, 24, 64, 64] },
    { id: 'Marika + Radagon', x: 160, y: 2, crop: [128, 14, 64, 64] },
  ];
  // Satu tusuk = 2x2 px, terang di kiri atas.
  const stitch = (x, y, ramp, v = 0.6) => { x = Math.round(x) * 2; y = Math.round(y) * 2; const c = (d) => ramp[Math.round(clamp(v + d + (noise(x + y * 33) - 0.5) * 0.16) * (ramp.length - 1))]; rect(x, y, 2, 2, c(-0.12)); rect(x, y, 1, 1, c(0.22)); rect(x + 1, y + 1, 1, 1, c(-0.4)); };
  const THREAD = {
    bark: ['#4c2814', '#8c5424', '#c08838', '#ecc468'], gold: ['#7c4c14', '#c08420', '#f0b838', '#ffec98'],
    moon: ['#1c2c5c', '#345090', '#6890cc', '#d0e4f8'], bud: ['#6c1c38', '#b03c58', '#e47c88', '#ffd4cc'], wine: ['#3c0c18', '#701c28', '#a83838', '#d87058'], green: ['#243c24', '#446c38', '#7ca04c', '#c0d078'],
  };
  const sewn = (pts, w, ramp) => pts.slice(1).forEach(([x1, y1], k) => { const [x0, y0] = pts[k], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) * 1.5; for (let i = 0; i <= n; i++) for (let q = 0; q < w; q++) stitch(x0 + (x1 - x0) * i / n + (q - (w - 1) / 2), y0 + (y1 - y0) * i / n, ramp, 0.68 - q / w * 0.4); });
  const curve = (x0, y0, cx, cy, x1, y1) => Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [(1 - u) ** 2 * x0 + 2 * u * (1 - u) * cx + u * u * x1, (1 - u) ** 2 * y0 + 2 * u * (1 - u) * cy + u * u * y1]; });
  const fill = (cx, cy, r, test, ramp, v = 0.6) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (test(x, y)) stitch(cx + x, cy + y, ramp, v - (x + y) / r * 0.2 + ((x + y) % 2 ? 0.08 : 0)); };
  const leafAt = (cx, cy, r, ramp = THREAD.gold) => { fill(cx, cy, r, (x, y) => { const a = (x + y) / 1.41, b = (x - y) / 1.41; return Math.abs(b) > r + 0.2 ? false : Math.abs(a) <= Math.sin((b + r) / (2 * r) * 3.1416) * r * 0.52 + 0.2; }, ramp); for (let i = -r; i < r * 0.6; i++) stitch(cx + i * 0.7, cy - i * 0.7, THREAD.bark, 0.3); };
  const moonAt = (cx, cy, r) => fill(cx, cy, r, (x, y) => Math.hypot(x, y) <= r && Math.hypot(x - r * 0.5, y + r * 0.15) > r * 0.8, THREAD.moon, 0.72);
  const budAt = (cx, cy, r) => { fill(cx, cy, r, (x, y) => Math.abs(x) <= Math.sin(clamp((y + r) / (2 * r)) * 2.7) * r * 0.62, THREAD.bud, 0.62); for (let i = 0; i < r * 0.8; i++) { stitch(cx - r * 0.55 + i * 0.3, cy + r - i, THREAD.green, 0.6); stitch(cx + r * 0.55 - i * 0.3, cy + r - i, THREAD.green, 0.5); } };
  const ring = (cx, cy, ramp) => { for (let i = 0; i < 100; i++) { const a = i / 100 * 6.283; stitch(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14, ramp, 0.7 - (Math.cos(a) + Math.sin(a)) * 0.15); if (i % 5 === 0) stitch(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16, ramp, 0.5); } };
  const BRANCH = [
    () => { sewn(curve(78, 67, 58, 64, 42, 39), 4, THREAD.bark); ring(31, 28, THREAD.gold); leafAt(31, 28, 9); [[14, 59], [29, 63], [44, 58]].forEach(([x, y]) => { sewn(curve(31, 43, 31, 50, x, y - 6), 1, THREAD.bark); leafAt(x, y, 5); }); },
    () => { sewn(curve(82, 67, 102, 64, 118, 39), 4, THREAD.bark); ring(129, 28, THREAD.moon); moonAt(129, 28, 9); [[116, 58], [131, 63], [146, 59]].forEach(([x, y]) => { sewn(curve(129, 43, 129, 50, x, y - 6), 1, THREAD.bark); moonAt(x, y, 5); }); },
    () => { sewn(curve(80, 66, 78, 54, 80, 38), 4, THREAD.bark); ring(80, 23, THREAD.bud); sewn(curve(80, 35, 79, 29, 75, 25), 1, THREAD.green); sewn(curve(80, 35, 81, 29, 86, 25), 1, THREAD.green); budAt(75, 21, 6); budAt(86, 21, 6); [[69, 53], [91, 53]].forEach(([x, y]) => { sewn(curve(80, 46, x, 46, x, y - 5), 1, THREAD.bark); budAt(x, y, 4); }); },
  ].map((fn) => layer(fn));
  const linen = layer(() => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, ['#7c6448', '#a48c64', '#ccb488', '#e4d0a4', '#f4e8c4'], 0.66 + ((x >> 1) + (y >> 1)) % 2 * 0.09 - (x % 2 && y % 2 ? 0.12 : 0) + (fbm(x, y, 64) - 0.5) * 0.5 - Math.hypot(x - 160, y - 84) / 620);
    for (let k = 0; k < 160; k++) { [2, 87].forEach((y) => stitch(k, y, THREAD.wine, 0.6)); if (k < 90) [2, 157].forEach((x) => stitch(x, k, THREAD.wine, 0.6)); }
    for (let k = 6; k < 156; k += 8) for (let q = -2; q <= 2; q++) for (let r = -2 + Math.abs(q); r <= 2 - Math.abs(q); r++) stitch(k + q, 82 + r, (k >> 3) % 2 ? THREAD.wine : THREAD.green, 0.6);
    [curve(78, 67, 58, 64, 42, 39), curve(82, 67, 102, 64, 118, 39)].forEach((pts, n) => [3, 5, 7, 9].forEach((k, i) => leafAt(pts[k][0] + (i % 2 ? 3 : -2) * (n ? -1 : 1), pts[k][1] + (i % 2 ? 4 : -4), 3, THREAD.green)));
    for (let j = 0; j < 14; j++) { const w = 3 + Math.pow(j / 13, 3) * 9; for (let i = -Math.floor(w); i <= w; i++) stitch(80 + i, 64 + j, THREAD.bark, 0.68 - (i / w) * 0.35); } // batang
  });
  const linenVeil = layer(() => rect(0, 0, 320, 180, '#c4ac80'));
  function familyScene({ picked }) {
    linen(); BRANCH.forEach((draw) => draw());
    if (picked !== null) { ctx.globalAlpha = 0.62; linenVeil(); ctx.globalAlpha = 1; BRANCH[picked](); }
    const [nx, ny] = picked === null ? [160 + Math.cos(t / 90) * 120, 128 + Math.sin(t / 45) * 12] : [[62, 56], [258, 56], [160, 46]][picked].map((v, i) => v + (i ? Math.sin(t / 40) : Math.cos(t / 40)) * 33);
    ctx.globalAlpha = 0.3; strand(nx + 3, ny + 5, nx + 22, ny - 8, 2, ['#3c2414', '#3c2414']); ctx.globalAlpha = 1; // jarum
    for (let i = 0; i < 26; i++) rect(nx + 20 + i, ny - 14 + Math.sin(i / 5 + t / 30) * 3 - i * 0.3, 1, 1, '#c08420');
    strand(nx, ny, nx + 20, ny - 14, 2, ['#5c6478', '#a8b0c0', '#ffffff']); rect(nx + 17, ny - 12, 2, 1, '#3c4458');
    if (Math.sin(t / 20) > 0.6) { rect(nx - 2, ny, 5, 1, '#ffffff'); rect(nx, ny - 2, 1, 5, '#ffffff'); }
  }

  /* ---------- patung tanpa wajah ---------- */
  const PLASTER = ['#1c1a2c', '#3a3448', '#625868', '#94867e', '#ccbc9c', '#f4e8c8'];
  // Setengah lebar per tinggi (0 = alas). A = sosok berjubah berbahu lebar, B = bayangan lain: gaun panjang dan rambut terurai.
  const lerp = (pts, j) => { const k = Math.max(1, pts.findIndex(([y]) => y >= j)), [y0, w0] = pts[k - 1], [y1, w1] = pts[k]; return w0 + (w1 - w0) * ease((j - y0) / (y1 - y0)); };
  const BODY = [[0, 23], [10, 20], [44, 15], [58, 17], [74, 21], [82, 19], [87, 8], [91, 6], [95, 9], [104, 9.5], [111, 6], [114, 0]];
  const OTHER = [[0, 44], [8, 33], [30, 19], [50, 8], [62, 13], [73, 17], [81, 9], [85, 8], [96, 11], [105, 10], [111, 7], [114, 5]];
  const hall = layer(() => {
    const c = ['#120e1c', '#241c30', '#3c2e44', '#5c4858', '#88706c', '#bc9c84', '#e8cca0'];
    for (let y = 0; y < 146; y++) for (let x = 0; x < 320; x++) { // dinding batu besar yang diterangi lampu di kiri bawah
      const row = Math.floor(y / 24), u = (x + row % 2 * 26) % 52, joint = y % 24 === 23 || u === 51;
      dot(x, y, c, 0.78 - Math.hypot(x - 206, (y - 74) * 1.1) / 230 + (noise(Math.floor((x + row % 2 * 26) / 52) + row * 9) - 0.5) * 0.08 + (fbm(x, y, 32) - 0.5) * 0.22 - (joint ? 0.16 : u === 0 || y % 24 === 0 ? -0.05 : 0));
    }
    for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (x - 120) / ((y - 120) / 30); dot(x, y, c, 0.55 - Math.hypot(x - 90, y - 160) / 330 + (((Math.floor(u / 26) + Math.floor(Math.log(y - 130) * 3.4)) & 1) ? 0.1 : -0.06) + (smooth(x, y, 8) - 0.5) * 0.15 + (y < 148 ? 0.12 : 0)); }
    [2, 300].forEach((x) => column(x, 2, 152, 18, c, { light: x < 160 ? 1 : -1 }));
  });
  const statue = layer(() => {
    const cx = 92;
    for (let j = 0; j < 115; j++) {
      const w = lerp(BODY, j), y = 146 - j;
      for (let x = -Math.floor(w); x <= w; x++) {
        const u = x / (w + 0.5), fold = j < 84 ? Math.sin(x * 0.95 + Math.sin(j / 16) * 1.4 + (x > 0 ? 1 : 0)) * 0.17 * (1 - j / 130) : 0;
        dot(cx + x, y, PLASTER, 0.64 - (u + 0.25) * 0.42 + fold + (j > 86 && j < 93 ? -0.2 : 0) + (smooth(cx + x, y, 8) - 0.5) * 0.14);
      }
    }
    for (let j = 0; j < 20; j++) { const w = 11 - Math.abs(j - 10) * 0.35; for (let x = -Math.floor(w); x <= w; x++) if (j < 5 || Math.abs(x) > w - 5) dot(cx + x, 88 - 0 + j - 18, PLASTER, 0.5 - x / 30 - (j < 5 ? 0 : 0.12) + (j === 0 ? 0.2 : 0)); } // lengan jubah bersedekap
    for (let x = -6; x <= 6; x++) for (let j = 0; j < 6; j++) if (Math.abs(x) + Math.abs(j - 3) < 8) dot(cx + x, 71 + j, PLASTER, 0.85 - x / 18 - j / 14 - (x % 3 === 0 ? 0.18 : 0));
    for (let i = 0; i < 9; i++) rect(cx + 2 + Math.sin(i) * 1.4 + i * 0.4, 34 + i, 1, 1, PLASTER[2]); // retak halus, bukan wajah
    bricks(60, 147, 64, 9, PLASTER, 0.62, -1); bricks(54, 156, 76, 12, PLASTER, 0.48, -1); rect(60, 147, 64, 1, PLASTER[5]); rect(54, 156, 76, 1, PLASTER[4]);
  });
  function statueScene({ actedAt }) {
    const age = actedAt === null ? 0 : reduced ? 200 : t - actedAt, e = ease(age / 110), quake = age && e < 1 ? Math.sin(t * 1.3) * 3 * Math.sin(e * 3.1416) : 0;
    const f = Math.sin(t / 7) * 0.5 + Math.sin(t / 4.3) * 0.3;
    hall();
    ctx.globalAlpha = 0.68 + f * 0.03;
    for (let y = 18; y < 146; y++) { // bayangan di dinding, sedikit lebih besar dari patungnya
      const j = (145 - y) / 1.12, w = (lerp(BODY, j) * (1 - e) + lerp(OTHER, j) * e) * 1.12 + Math.sin(j / 5 + t / 8) * (0.5 + Math.abs(quake) * 0.7);
      rect(214 + f - w + quake * Math.sin(j / 9), y, w * 2, 1, '#140c1c');
    }
    [[-6, 6], [-3, 9], [0, 13], [3, 9], [6, 6]].forEach(([dx, h]) => { // mahkota kecil hanya ada di bayangan
      for (let i = 0; i < Math.floor(h * e); i++) { const q = (1 - i / h) * 2; rect(214 + f + dx * (1 + i * 0.03) - q, 18 - i + Math.floor(dx * dx * 0.08), q * 2, 1, '#140c1c'); }
    });
    ctx.globalAlpha = 1;
    statue();
    if (e > 0) for (let i = 0; i < 28; i++) { const u = (noise(i) + t / 130) % 1; ctx.globalAlpha = e * (1 - u); rect(214 + (noise(i + 5) - 0.5) * 120, 140 - u * 124, 1, 2, '#ffd870'); ctx.globalAlpha = 1; }
    glow(30, 150, 90, 0.36 + f * 0.04, '#a86028'); glow(30, 148, 26, 0.6, '#ffb850'); // lampu minyak di lantai
    blob(30, 162, 13, 6, GOLD.slice(0, 4), { rough: 0, tex: 0.2 }); rect(20, 157, 21, 2, GOLD[3]);
    for (let j = 0; j < 17; j++) { const q = (1 - j / 17) * 4.4 * Math.sin(Math.min(1, (j + 3) / 7) * 1.57); rect(30 - q + Math.sin(j / 4 - t / 6) * j * 0.1, 157 - j, q * 2 + 1, 1, j < 9 ? '#fff4b8' : '#ff9c38'); }
  }

  /* ---------- istana senja, satu jendela gelap ---------- */
  const DX = 214, DY = 66; // jendela yang gelap
  const WIN = [];
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) WIN.push([124 + k * 45, 14 + r * 52]);
  const inWindow = (x, y) => (y < 11 ? Math.hypot(x - 11.5, y - 11) < 11.6 : x >= 0 && x < 24 && y < 36);
  const palace = layer(() => {
    sky(['#1c1840', '#38245c', '#643868', '#a05068', '#d87c5c', '#f8b068', '#ffe0a0'], 132, 46, 120, 0.4);
    [[40, 34, 90, 7], [96, 58, 80, 21]].forEach(([x, y, w, s]) => cloud(x, y, w, ['#4c2c60', '#844468', '#c06868', '#f09c70', '#ffd498'], s, -0.2));
    goldenTree(44, 132, 0.62);
    castle([[0, 12, 16], [13, 8, 26, 1], [58, 12, 18], [72, 8, 30, 1], [82, 14, 20]], 146, ['#3c2444', '#643c54', '#985c5c', '#d08c68'], -1, '#ffe090');
    const w = ['#1e1630', '#342440', '#543850', '#7c545c', '#a87868', '#d8a880'];
    bricks(104, 0, 216, 146, w, 0.44, -1.2);
    [[104, 4], [54, 3], [0, 3]].forEach(([y, h]) => { for (let j = 0; j < h; j++) for (let x = 101; x < 320; x++) dot(x, y + j + 2, w, 0.85 - j * 0.2 - (x - 101) / 480); });
    for (let y = 0; y < 146; y++) for (let x = 100; x < 108; x++) dot(x, y, w, 0.95 - (x - 100) / 14 - (y % 12 > 10 ? 0.2 : 0));
    WIN.forEach(([x0, y0]) => {
      const dark = x0 === DX && y0 === DY;
      for (let y = -4; y < 40; y++) for (let x = -4; x < 28; x++) {
        const inside = inWindow(x, y);
        if (!inside) { if (y < 11 ? Math.hypot(x - 11.5, y - 11) < 15.5 : y < 36 || y > 35) dot(x0 + x, y0 + y, w, y > 35 ? 0.9 - (y - 36) * 0.15 : 0.7 - x / 70); continue; }
        const bar = x === 11 || x === 12 || y === 12 || y === 24;
        if (dark) rect(x0 + x, y0 + y, 1, 1, '#0a0714');
        else dot(x0 + x, y0 + y, ['#6c2c24', '#b8582c', '#f09838', '#ffd068', '#fff4b8'], bar ? 0.1 : 0.88 - Math.hypot(x - 12, y - 22) / 44 + (smooth(x0 + x, y0 + y, 8) - 0.5) * 0.25);
      }
    });
  });
  const terrace = layer(() => {
    for (let y = 142; y < 164; y++) for (let x = 0; x < 320; x++) dot(x, y, ['#140e22', '#241834', '#3c2444', '#643c54'], 0.7 - (y - 142) / 40 + (smooth(x, y, 8) - 0.5) * 0.7 - x / 900); // semak taman
    const s = ['#140e22', '#281c34', '#443048', '#6c4c58', '#a0746c', '#dcac88'];
    for (let y = 164; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, s, 0.42 - (y - 164) / 60 + (smooth(x, y * 2, 8) - 0.5) * 0.3 + (y < 166 ? 0.35 : 0));
    for (let x = 6; x < 320; x += 17) lathe(x, 164, 24, (j) => 2.2 + Math.sin(j / 24 * 3.1416 * 1.02) * 2.6 + (j < 3 || j > 20 ? 2 : 0) - (j > 12 && j < 19 ? 1.4 : 0), s, 1, 0.2);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 320; x++) dot(x, 134 + y, s, 0.95 - y * 0.11 - x / 900 + (smooth(x, y + 134, 8) - 0.5) * 0.2);
  });
  function duskScene() {
    const c = (t + 330) % 900, x = -22 + ease((c - 60) / 160) * 24 + ease((c - 520) / 160) * 26; // masuk, menunggu, menyelinap lagi
    palace();
    glow(44, 62, 78, 0.24 + Math.sin(t / 40) * 0.04, '#c07830');
    WIN.forEach(([x0, y0], i) => { if (x0 !== DX || y0 !== DY) glow(x0 + 12, y0 + 20, 30, 0.26 + Math.sin(t / 11 + i * 2.2) * 0.04, '#c86c28'); });
    if (x > -20 && x < 26) for (let y = 0; y < 34; y++) {
      const w = y < 10 ? Math.sqrt(1 - Math.pow((y - 5) / 6, 2)) * 4.6 : y < 12 ? 3 : Math.min(7.6, 4 + (y - 12) * 1.3), py = y + 7;
      for (let q = -Math.floor(w); q <= w; q++) { const u = Math.round(x + 11 + q); if (py < 36 && inWindow(u, py)) rect(DX + u, DY + py, 1, 1, q < -w + 1.2 ? '#a87898' : '#33244c'); }
    }
    const k = Math.round(x + 18); // kilau bilah
    if (k > 1 && k < 22) { for (let i = 0; i < 9; i++) rect(DX + k + i * 0.3, DY + 27 - i, 1, 1, '#c8b8d8'); if (Math.sin(t / 14) > 0.5) { rect(DX + k + 1, DY + 18, 5, 1, '#ffffff'); rect(DX + k + 3, DY + 16, 1, 5, '#ffffff'); } }
    rect(DX, DY + 12, 24, 1, '#54385c'); rect(DX, DY + 24, 24, 1, '#54385c'); rect(DX + 11, DY, 2, 36, '#54385c');
    terrace();
    for (let i = 0; i < 16; i++) rect((noise(i + 50) * 330 + t * (0.3 + noise(i) * 0.4)) % 330 - 5, 30 + noise(i + 20) * 130 + Math.sin(t / 22 + i) * 6, 2, 1, i % 3 ? '#ffd45c' : '#fff0b0');
  }

  // Teks tiap slide ada di js/lang/*-02.js, urutannya harus sama.
  CHAPTERS[2].theme = 'title';
  CHAPTERS[2].slides = [
    { scene: journeyScene },
    { scene: warScene },
    { scene: lockScene, choices: [{ id: 'Maliketh', crop: [128, 56, 64, 64] }] },
    { scene: bannerScene },
    { scene: familyScene, choices: LINES },
    { scene: statueScene },
    { scene: duskScene, answers: [0, 1, 2, 2, 1] },
  ];
}
