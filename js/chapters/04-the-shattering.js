// Chapter 4. Simbol dan desain orisinal. briar, stick, dan mist juga dipakai Chapter 5.

// Sulur berduri sepanjang path(u) = [x, y], u dari `from` sampai `to`; makin ke ujung makin tipis.
const briar = (path, n, w, ramp, { from = 0, to = 1, v = 0.55 } = {}) => {
  for (let i = Math.floor(n * from); i <= n * to; i++) {
    const u = i / n, [x, y] = path(u), [x2, y2] = path(u + 0.01), a = Math.atan2(y2 - y, x2 - x), r = w * (1 - u * 0.65) / 2;
    if (i % 12 === 4) { // duri melengkung, bergantian sisi
      const s = i % 24 === 4 ? 1 : -1, len = r * 1.6 + 4;
      for (let j = 0; j < len; j++) for (let q = 0; q < (1 - j / len) * (r + 1); q++) dot(x + Math.cos(a) * (q + j * 0.5) - Math.sin(a) * s * (r + j - 1), y + Math.sin(a) * (q + j * 0.5) + Math.cos(a) * s * (r + j - 1), ramp, v + 0.1 + j / len * 0.45);
    }
    for (let q = -r; q <= r; q += 0.5) dot(x - Math.sin(a) * q, y + Math.cos(a) * q, ramp, v - (q / (r + 0.5)) * 0.42 * Math.sign(Math.cos(a) || 1) + (noise(i >> 2) - 0.5) * 0.2);
  }
};
// Batang bulat bercahaya dari kiri atas: gagang, lengan, tongkat.
const stick = (x0, y0, x1, y1, w, ramp) => {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)), a = Math.atan2(y1 - y0, x1 - x0);
  for (let i = 0; i <= n; i += 0.5) for (let q = -w / 2; q <= w / 2; q += 0.5) dot(x0 + (x1 - x0) * i / n - Math.sin(a) * q, y0 + (y1 - y0) * i / n + Math.cos(a) * q, ramp, 0.55 + q / w * 0.8 * (Math.cos(a) > 0 ? -1 : 1) + (i > n - 2 || i < 2 ? 0.2 : 0));
};
// Pita kabut selebar 640 untuk scroll(); dither membuatnya tembus pandang.
const mist = (y0, h, c, dense = 0.5) => layer(() => {
  for (let y = y0; y < y0 + h; y++) for (let x = 0; x < 640; x++) {
    const fall = Math.sin((y - y0) / h * 3.1416);
    if (fall * (dense + (fbm(x, y * 3, 64) - 0.5) * 1.6) > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) rect(x, y, 1, 1, c);
  }
}, 640);

{
  const ease = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
  const GILT = ['#4c2414', '#94561e', '#d09430', '#f4cc58', '#fff4b4', '#ffffff'];

  /* ---------- cincin kaca di atas landasan ---------- */
  const RX = 160, RY = 70, RO = 50, RI = 29, CUTS = 11;
  const cut = Array.from({ length: CUTS }, (_, k) => (k + (noise(k + 41) - 0.5) * 0.6) / CUTS * 6.283);
  // Nomor pecahan di titik ini; sebagian ruas terbelah lagi di tengah lebarnya.
  function glassOwner(x, y) {
    const u = x - RX, v = y - RY, r = Math.hypot(u, v);
    if (r > RO || r < RI) return -1;
    const a = (Math.atan2(v, u) + 6.283 + (r - 40) * 0.012 + (smooth(x, y, 8) - 0.5) * 0.22) % 6.283;
    let k = cut.findIndex((c) => a < c);
    if (k < 0) k = 0;
    return k % 3 === 1 && r + (smooth(x, y, 8) - 0.5) * 9 > 40 ? k + CUTS : k;
  }
  const ringPixels = (fn) => { for (let y = RY - RO; y <= RY + RO; y++) for (let x = RX - RO; x <= RX + RO; x++) { const k = glassOwner(x, y); if (k >= 0) fn(x, y, k); } };
  const PARTS = [...Array(CUTS).keys(), ...[...Array(CUTS).keys()].filter((k) => k % 3 === 1).map((k) => k + CUTS)];
  const GLASS = ['#3c1c3c', '#74344c', '#b4643c', '#e8a840', '#ffe088', '#fffce0'];
  const glass = PARTS.map((k) => layer(() => ringPixels((x, y, own) => {
    if (own !== k) return;
    const u = x - RX, v = y - RY, r = Math.hypot(u, v), side = r > 39.5 ? 1 : -1, rim = r > RO - 1.5 || r < RI + 1.5;
    const band = ((x + y * 0.7) % 46 + 46) % 46;
    dot(x, y, GLASS, 0.46 - (u * 0.55 + v * 0.8) / r * side * 0.34 + (Math.abs(r - 39.5) < 0.8 ? 0.3 : 0) + (rim ? 0.22 : 0) + (band < 5 ? 0.28 : band > 8 && band < 10 ? 0.18 : 0));
  })));
  const chips = PARTS.map((k) => layer(() => ringPixels((x, y, own) => { // tepi pecah
    if (own !== k) return;
    const near = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([i, j]) => glassOwner(x + i, y + j));
    if (near.slice(0, 2).some((n) => n >= 0 && n !== k)) rect(x, y, 1, 1, '#2c1028');
    else if (near.slice(2).some((n) => n >= 0 && n !== k)) rect(x, y, 1, 1, '#ffffff');
  })));

  const STEEL = ['#10101e', '#1e2032', '#34384e', '#565c74', '#8c94a8', '#d0d8e4'];
  const forgeRoom = layer(() => {
    const wall = ['#0e0c1a', '#1a162a', '#2a2238', '#443446', '#6c4c50', '#a0705c'];
    bricks(0, 0, 320, 146, wall, 0.3, 0);
    for (let y = 14; y < 100; y++) for (let x = 14; x < 92; x++) { // jendela lengkung
      const u = x - 53, r = y < 50 ? Math.hypot(u, y - 50) : Math.abs(u);
      if (r > 36) continue;
      if (r > 31 || y > 95) dot(x, y, wall, 0.75 - u / 90 - (y % 8 === 0 ? 0.25 : 0));
      else dot(x, y, RAMP.night, 0.2 + y / 160 + Math.max(0, 1 - Math.hypot(u, y - 72) / 44) * 0.35);
    }
    for (let i = 0; i < 26; i++) { const x = 26 + noise(i) * 54, y = 24 + noise(i + 40) * 40; if (Math.hypot(x - 53, y - 50) < 29) rect(x, y, 1, 1, '#c8c8e8'); }
    goldenTree(53, 95, 0.34);
    rect(52, 19, 2, 76, wall[1]); rect(22, 58, 62, 2, wall[1]);
    for (let y = 40; y < 146; y++) for (let x = 246; x < 320; x++) { // tungku
      const u = x - 288, r = y < 104 ? Math.hypot(u, (y - 104) * 1.15) : Math.abs(u);
      if (y > 78 && r < 26) dot(x, y, ['#1c0808', '#5c1410', '#b03818', '#f07828', '#ffd45c'], 0.1 + (y - 88) / 62 + (fbm(x * 2, y * 2, 16) - 0.5) * 0.7 - r / 80);
      else if (y > 78 && r < 31) dot(x, y, wall, 0.95 - (Math.floor(Math.atan2(y - 104, u) * 6) % 2 ? 0.2 : 0));
      else if (x > 252 + Math.max(0, 74 - y) * 0.5) dot(x, y, wall, 0.5 - (y % 7 === 0 || (x + Math.floor(y / 7) * 5) % 13 === 0 ? 0.25 : 0) + (smooth(x, y, 8) - 0.5) * 0.3);
    }
    for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) {
      const seam = (y - 146) % 11 === 0 || (x * 1 + Math.floor((y - 146) / 11) * 31) % 52 === 0;
      dot(x, y, wall, 0.3 + Math.max(0, 1 - Math.hypot(x - 280, (y - 150) * 2) / 190) * 0.35 + (fbm(x, y * 2, 16) - 0.5) * 0.3 - (seam ? 0.2 : 0));
    }
    // tunggul kayu dan landasan
    ctx.globalAlpha = 0.5; blob(166, 172, 58, 6, ['#06040c', '#06040c'], { rough: 0 }); ctx.globalAlpha = 1;
    for (let y = 150; y < 173; y++) for (let x = 126; x < 200; x++) dot(x, y, ['#1a0e12', '#2c181a', '#4c2a20', '#74482c', '#a87040'], 0.5 + (x - 163) / 110 + (smooth(x * 3, y * 0.4, 8) - 0.5) * 0.7 - (y < 153 ? -0.3 : 0) - (y > 162 && y < 166 ? 0.3 : 0));
    for (let y = 119; y < 151; y++) {
      const d = y - 119;
      const [L, R] = d < 11 ? [112 - Math.max(0, 30 - d * d * 0.42), 220 - (d > 6 ? (d - 6) * 3 : 0)] : d < 22 ? [142 - Math.abs(d - 15), 184 + Math.abs(d - 15)] : [134 - (d - 22) * 1.2, 192 + (d - 22) * 1.2];
      for (let x = Math.floor(L); x < R; x++) dot(x, y, STEEL, (d < 2 ? 0.95 : d < 11 ? 0.5 - d / 40 : d < 22 ? 0.26 : 0.6 - (d - 22) / 24) + (x - 160) / 260 + (smooth(x, y * 2, 8) - 0.5) * 0.2);
    }
  });
  function hammer(a) {
    const px = 256, py = 128, hx = px + Math.cos(a) * 62, hy = py + Math.sin(a) * 62;
    stick(px, py, hx, hy, 5, ['#1c0e12', '#4c2a20', '#8c5430', '#cc8c50']);
    for (let k = 0; k < 4; k++) rect(px + Math.cos(a) * (6 + k * 5) - 2, py + Math.sin(a) * (6 + k * 5) - 1, 5, 2, '#d09430');
    const sx = Math.sin(a), sy = -Math.cos(a);
    stick(hx - sx * 14, hy - sy * 14, hx + sx * 15, hy + sy * 15, 17, STEEL);
    stick(hx - sx * 3, hy - sy * 3, hx + sx * 3, hy + sy * 3, 19, GILT.slice(0, 5));
  }

  // Retakan bertahan setelah "diperbaiki", jadi scene ini mengingat keadaan terakhir.
  let struck = null, mendAt = -1e4, cracked = false;
  const HIT = 14, HUSH = 48;
  function forgeScene({ actedAt }) {
    if (actedAt === null && struck !== null) mendAt = t;
    struck = actedAt;
    const age = actedAt === null ? -1 : reduced ? 400 : t - actedAt;
    if (age >= HIT) cracked = true;
    const mend = reduced ? 1 : ease((t - mendAt) / 90);
    const e = age >= 0 ? 1 - Math.exp(-Math.max(0, age - HUSH) / 70) : cracked ? 1 - mend : 0;
    const quiet = age >= HIT && age < HUSH, live = quiet ? 0 : t;
    forgeRoom();
    const f = Math.sin(live / 6) + Math.sin(live / 3.7) * 0.6;
    glow(288, 122, 70, 0.34 + f * 0.03, '#a84818');
    glow(RX, RY, 80, (0.3 + Math.sin(live / 34) * 0.05) * (1 - e * 0.7), '#a06828');
    PARTS.forEach((k, i) => {
      const a = (cut[k % CUTS] ?? 0) - 0.28, far = k >= CUTS ? 1.4 : 0.85 + noise(k + 3) * 0.4, sway = Math.sin(t / 44 + k * 2) * 2.5 * e;
      const dx = Math.cos(a) * 54 * far * e + (noise(k + 9) - 0.5) * 24 * e, dy = Math.sin(a) * (Math.sin(a) < 0 ? 9 : 34) * far * e + (noise(k + 19) - 0.5) * 18 * e + sway;
      ctx.globalAlpha = 0.93; glass[i](dx, dy); ctx.globalAlpha = 1;
      if (cracked) chips[i](dx, dy);
    });
    if (cracked && !e) glow(RX, RY, 54, 0.12 + Math.sin(t / 20) * 0.06, '#b03060');
    for (let i = 0; i < 60 && e > 0.02; i++) { // serbuk kaca, melayang pelan
      const a = noise(i) * 6.283, r = (34 + noise(i + 9) * 120) * e;
      if (Math.sin(t / 14 + i * 3) > -0.3) rect(RX + Math.cos(a) * r, RY + Math.sin(a) * r * 0.62 + Math.sin(t / 40 + i) * 3, 1 + (i % 4 === 0), 1, i % 3 ? '#ffe088' : '#ffffff');
    }
    const REST = -0.72, BLOW = -2.42;
    hammer(age < 0 ? BLOW * (cracked ? 1 - mend : 0) + REST * (cracked ? mend : 1) + Math.sin(t / 40) * 0.03
      : BLOW * Math.pow(Math.min(1, age / HIT), 3) + REST * (1 - Math.pow(Math.min(1, age / HIT), 3)));
    for (let i = 0; i < 16; i++) { // bara tungku
      const u = (noise(i) + live / (90 + noise(i + 4) * 80)) % 1;
      rect(288 + (noise(i + 8) - 0.5) * 40 + Math.sin(live / 14 + i) * 3, 136 - u * 80, 1, 1, u < 0.5 ? '#ffd45c' : '#f07828');
    }
    if (quiet) { // hening: gelap, hanya titik benturan yang menyala
      ctx.globalAlpha = age < HIT + 3 ? 0.1 : 0.62; rect(0, 0, 320, 180, '#060410'); ctx.globalAlpha = 1;
      const q = Math.min(1, (age - HIT) / 22);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 40 * q; i++) { const a = 2.2 + j * 0.42 + Math.sin(i / 5 + j) * 0.16; if (glassOwner(Math.floor(204 + Math.cos(a) * i), Math.floor(82 + Math.sin(a) * i)) >= 0) rect(204 + Math.cos(a) * i, 82 + Math.sin(a) * i, 1, 1, '#ffffff'); }
      glow(204, 82, 34, 0.9 - q * 0.3, '#fff0c0');
    }
  }

  /* ---------- penampang batang: cahaya kecil di balik duri ---------- */
  const heart = layer(() => {
    const wood = ['#1a0c14', '#341820', '#5c2c20', '#8c4c24', '#c07c30', '#ecb44c', '#ffe494'];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const u = x - 160, v = (y - 90) * 1.72, a = Math.atan2(v, u), r = Math.hypot(u, v) + (fbm(x, y, 64) - 0.5) * 34;
      const edge = 148 + (smooth(a * 40 + 200, 3, 8) - 0.5) * 9;
      if (r > edge) { dot(x, y, ['#06060e', '#0c0c1a', '#161628'], 0.4 + (fbm(x, y, 32) - 0.5)); continue; }
      if (r > edge - 13) { dot(x, y, wood, 0.22 + (smooth(a * 90 + 300, r, 4) - 0.5) * 0.5 + (r > edge - 2 ? 0.2 : 0) - (r < edge - 11 ? 0.2 : 0) - v / 700); continue; }
      const ring = Math.sin(r / (2.2 + r / 90)) * 0.13, ray = smooth(a * 60 + 300, r / 12, 4) > 0.84 && r > 60 ? 0.14 : 0;
      dot(x, y, wood, 0.66 - r / 330 + ring - ray + (fbm(x, y, 32) - 0.5) * 0.24 - (r < 48 ? (48 - r) / 34 : 0));
    }
    [0.5, 2.3, 3.9, 5.4].forEach((a0, k) => { for (let i = 0; i < 74; i++) { const r = 62 + i, a = a0 + Math.sin(i / 11 + k) * 0.06; for (let q = 0; q < 1 + i / 26; q++) dot(160 + Math.cos(a) * r + q, 90 + Math.sin(a) * r / 1.72, wood, 0.05); } }); // belahan kayu
  });
  const THORN = ['#12080e', '#2c121a', '#58281c', '#985c28', '#e0ac50', '#fff0b0'];
  const STEPS = 14;
  // Tiap lapisan menambah satu ruas, jadi duri bisa tumbuh dan menutup.
  const closing = Array.from({ length: STEPS }, (_, g) => layer(() => {
    for (let k = 0; k < 15; k++) {
      const late = (k % 3) * 0.16, from = clamp((g / STEPS - late) / 0.68), to = clamp(((g + 1) / STEPS - late) / 0.68);
      if (to <= from) continue;
      const a = k * 0.4189 + noise(k + 2) * 0.3, dir = k % 2 ? 1 : -1, r0 = 86 - (k % 3) * 10, r1 = 13 + (k % 3) * 9;
      briar((u) => { const b = a + dir * u * (1.5 + noise(k) * 0.9), r = r0 - (r0 - r1) * Math.pow(u, 0.75) + Math.sin(u * 9 + k) * 3; return [160 + Math.cos(b) * r, 90 + Math.sin(b) * r * 0.64]; }, 150, 7, THORN, { from, to, v: 0.42 + (k % 3) * 0.08 });
    }
  }));
  function prisonScene() {
    const c = (t + 700) % 1500, grow = Math.min(clamp(c / 520), clamp((1500 - c) / 160)); // t = 0: sudah tertutup
    const p = Math.sin(t / 30) * 0.07;
    heart();
    glow(160, 90, 80, 0.62 - grow * 0.34 + p, '#b87028');
    for (let k = 0; k < 12; k++) { const a = k * 0.5236 + t / 700, len = 58 - grow * 34; for (let i = 6; i < len; i++) if ((i + k) % 3) { ctx.globalAlpha = 0.7 * (1 - i / len); rect(160 + Math.cos(a) * i, 90 + Math.sin(a) * i * 0.7, 1, 1, '#ffe8a0'); } }
    ctx.globalAlpha = 1;
    for (let g = 0; g < grow * STEPS; g++) closing[g]();
    glow(160, 90, 24, 0.75 - grow * 0.15 + p, '#ffc860'); glow(160, 90, 8, 0.95, '#fff4c8');
    for (let j = -6; j <= 6; j++) rect(160, 90 + j, 1, 1, Math.abs(j) < 4 ? '#ffffff' : '#ffe48c');
    rect(159, 88, 3, 4, '#ffffff');
    for (let i = 0; i < 14; i++) { const u = (noise(i) + t / (200 + noise(i + 4) * 150)) % 1, a = i * 1.9; rect(160 + Math.cos(a) * u * 44, 90 + Math.sin(a) * u * 28, 1, 1, u < 0.6 ? '#ffe48c' : '#a86030'); }
  }

  /* ---------- enam serpihan di atas peta ---------- */
  const HOUSE = [
    ['#18281c', '#38582c', '#6c9040', '#b0cc68', '#f0fcc0'],
    ['#380a18', '#80202c', '#c84434', '#f48c54', '#ffe0a8'],
    ['#302848', '#685888', '#ac98bc', '#e4d4e4', '#ffffff'],
    ['#381808', '#84440c', '#cc7c18', '#f4b83c', '#fff4a8'],
    ['#0e1a3c', '#243c78', '#4470b8', '#80b4e8', '#e0f6ff'],
    ['#1c0a30', '#481c68', '#803ca0', '#bc70d0', '#f4c8fc'],
  ];
  const SPOT = [[42, 50], [100, 40], [66, 124], [222, 40], [280, 54], [254, 124]];
  // id memakai awalan supaya tanda "sudah dibuka" tidak tercampur dengan chapter lain.
  const RUNES = ['Godrick', 'Radahn', 'Malenia', 'Rykard', 'Morgott', 'Mohg'].map((name, k) => ({ id: 'ch4-' + name, crop: [SPOT[k][0] - 24, SPOT[k][1] - 32, 48, 64] }));
  // Lambang wilayah: angin, bintang jatuh, pohon, gunung api, menara, kota di bawah tanah.
  const EMBLEM = [
    ['....####.....', '...#....#....', '........#....', '.......#.....', '#######......', '.............', '###########..', '...........#.', '............#', '......#....#.', '#######..##..', '.......#.....', '.....##......'],
    ['............#', '..........##.', '........###..', '......####...', '..#..###.....', '..#.###......', '.####........', '#######......', '.####........', '..#.#........', '..#...#####..', '...###.....#.', '....########.'],
    ['.....###.....', '...##.#.##...', '..#.#.#.#.#..', '.#..##.##..#.', '.#.#..#..#.#.', '..#.#.#.#.#..', '...##.#.##...', '.....###.....', '......#......', '......#......', '.....###.....', '....#.#.#....', '..##..#..##..'],
    ['.....#.#.....', '...#..#..#...', '......#......', '.....###.....', '....#.#.#....', '....#.#.#....', '...#..#..#...', '...#.#...#...', '..#..#....#..', '..#...#...#..', '.#...#.....#.', '.#....#....#.', '#############'],
    ['......#......', '......#......', '.....###.....', '.#...#.#...#.', '.#...#.#...#.', '###..#.#..###', '#.#.##.##.#.#', '#.###...###.#', '#.#...#...#.#', '#....#.#....#', '#....#.#....#', '#....#.#....#', '#############'],
    ['#############', '.###.###.###.', '.##...#...##.', '..#.......#..', '..#..###..#..', '....#...#....', '...#..#..#...', '..#########..', '...#..#..#...', '...#..#..#...', '...#..#..#...', '..#########..', '.###########.'],
  ];
  // Kristal bersegi: tiap sisi jadi satu bidang dengan terangnya sendiri.
  function crystal(cx, cy, w, h, ramp, seed) {
    const n = 7, pts = Array.from({ length: n }, (_, i) => { const a = (i + (noise(seed + i) - 0.5) * 0.5) / n * 6.283 - 1.57, q = 0.86 + noise(seed + i + 20) * 0.24; return [Math.cos(a) * w * q, Math.sin(a) * h * (i ? q : 1.12)]; });
    const cross = (a, b, x, y) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]), tip = [-w * 0.12, -h * 0.1];
    for (let y = -Math.ceil(h * 1.2); y <= h * 1.2; y++) for (let x = -Math.ceil(w * 1.2); x <= w * 1.2; x++) {
      const d = Math.min(...pts.map((p, i) => { const q = pts[(i + 1) % n]; return cross(p, q, x, y) / Math.hypot(q[0] - p[0], q[1] - p[1]); }));
      if (d < 0) continue;
      const i = pts.findIndex((p, k) => cross(tip, p, x, y) >= 0 && cross(tip, pts[(k + 1) % n], x, y) < 0), p = pts[Math.max(0, i)], q = pts[(i + 1) % n];
      const face = Math.atan2(p[1] + q[1], p[0] + q[0]), line = Math.min(Math.abs(cross(tip, p, x, y)) / Math.hypot(p[0] - tip[0], p[1] - tip[1]), 9);
      dot(cx + x, cy + y, ramp, d < 1.3 ? (face < -0.2 || face > 2.6 ? 1 : 0.1) : 0.48 - Math.cos(face + 0.9 + 3.1416) * -0.3 + (line < 0.7 ? 0.22 : 0) + (Math.abs(x + y * 0.6 + w * 0.5) < 2 ? 0.16 : 0));
    }
  }
  const smallRune = HOUSE.map((ramp, k) => layer(() => crystal(22, 30, 16, 24, ramp, k * 31 + 5), 44, 60));
  const bigRune = HOUSE.map((ramp, k) => layer(() => {
    crystal(50, 66, 38, 54, ramp.map((c, i) => ramp[Math.min(i, 3)]), k * 31 + 5);
    EMBLEM[k].forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') rect(29 + x * 3, 45 + y * 3, 4, 4, ramp[0]); }));
    EMBLEM[k].forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') rect(29 + x * 3, 44 + y * 3, 3, 3, y < 6 ? '#ffffff' : ramp[4]); }));
  }, 100, 132));
  const chart = layer(() => {
    const wood = ['#140a10', '#24141a', '#3c2220', '#5c3828'], paper = ['#5c4030', '#80603e', '#a88450', '#ccac70', '#e4cc94'];
    const land = (x, y) => 1 - Math.hypot((x - 160) / 112, (y - 92) / 62) + (fbm(x, y, 64) - 0.5) * 1.1;
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const torn = smooth(x, y, 4) * 3;
      if (x < 9 + torn || x > 310 - torn || y < 7 + torn || y > 172 - torn) { dot(x, y, wood, 0.4 + (smooth(x * 0.25, y * 2, 8) - 0.5) * 0.7); continue; }
      const h = land(x, y), coast = h > 0 !== land(x + 1, y) > 0 || h > 0 !== land(x, y + 1) > 0;
      const wave = h < 0 && h > -0.3 && Math.abs((h * 22) % 1) < 0.16, fold = Math.abs(x - 108) < 1 || Math.abs(x - 212) < 1 || Math.abs(y - 90) < 1;
      dot(x, y, paper, 0.5 + (h > 0 ? 0.16 : -0.06) - Math.hypot(x - 160, y - 90) / 620 + (fbm(x, y, 32) - 0.5) * 0.4 - (coast ? 0.75 : wave ? 0.2 : 0) - (fold ? 0.12 : 0));
    }
    const ink = '#4c3028';
    const inland = (i) => { const x = Math.floor(50 + noise(i + 5) * 220), y = Math.floor(30 + noise(i + 55) * 120); return land(x, y) > 0.14 && land(x, y - 8) > 0.1 && Math.hypot(x - 160, y - 76) > 26 ? [x, y] : null; };
    for (let i = 0; i < 90; i++) { // gunung dan pohon gaya tinta
      const p = inland(i); if (!p) continue;
      const [x, y] = p;
      if (i % 3) for (let j = 0; j < 7; j++) { rect(x - j, y - 7 + j, 1, 1, ink); rect(x + j, y - 7 + j, 1, 1, ink); if (j > 2 && j % 2) rect(x + j - 2, y - 7 + j, 2, 1, '#80603e'); }
      else { rect(x, y - 3, 1, 4, ink); rect(x - 1, y - 6, 3, 3, ink); }
    }
    for (let i = 0; i < 26; i++) for (const s of [-1, 1]) for (let j = 0; j < 14 - Math.abs(i - 8) * 0.5; j += 3) rect(160 + s * j, 88 - i, 2, 1, i < 8 ? '#80603e' : '#b87828'); // pohon di tengah peta
    rect(159, 78, 3, 16, ink);
    for (let k = 0; k < 8; k++) for (let i = 3; i < (k % 2 ? 7 : 12); i++) rect(34 + Math.cos(k * 0.785) * i, 152 + Math.sin(k * 0.785) * i, 1, 1, ink); // mata angin
  });
  function runeScene({ picked }) {
    chart();
    glow(160, 74, 60, 0.2 + Math.sin(t / 40) * 0.05, '#a86820');
    if (picked !== null) { ctx.globalAlpha = 0.5; rect(0, 0, 320, 180, '#0c0814'); ctx.globalAlpha = 1; }
    SPOT.forEach(([x, y], k) => {
      const bob = Math.sin(t / 34 + k * 1.7) * 3, gone = picked === k;
      ctx.globalAlpha = 0.35; blob4(x, y + 36, 13 - bob); ctx.globalAlpha = 1;
      if (gone) return;
      glow(x, y + bob, 30, picked === null ? 0.42 : 0.12, HOUSE[k][2]);
      ctx.globalAlpha = picked === null ? 1 : 0.45; smallRune[k](x - 22, y - 30 + bob); ctx.globalAlpha = 1;
      if (picked === null && Math.sin(t / 22 + k * 2.3) > 0.75) { rect(x - 9, y - 12 + bob, 5, 1, '#ffffff'); rect(x - 7, y - 14 + bob, 1, 5, '#ffffff'); }
    });
    if (picked === null) return;
    const y = 88 + Math.sin(t / 40) * 2;
    glow(160, y, 90, 0.6, HOUSE[picked][2]);
    bigRune[picked](110, y - 66);
    for (let i = 0; i < 26; i++) { const a = i * 0.7 + t / 90, r = 46 + noise(i) * 34; if (Math.sin(t / 12 + i * 2) > -0.2) rect(160 + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 1 + (i % 3 === 0), 1, HOUSE[picked][4]); }
  }
  const blob4 = (x, y, w) => { for (let j = -2; j <= 2; j++) { const q = w * Math.sqrt(1 - j * j / 7); rect(x - q, y + j, q * 2, 1, '#140a10'); } };

  /* ---------- papan perang ---------- */
  const onBoard = (u, v) => [160 + u * (122 + v * 24), 100 + v * 58];
  const board = layer(() => {
    const table = ['#0c0810', '#1c1016', '#34201e', '#543424'], land = [['#2c4430', '#48683c', '#7c9450'], ['#54202c', '#8c3830', '#bc6444'], ['#586080', '#8c94a8', '#c8ccd0'], ['#4c3024', '#805030', '#b47c44'], ['#7c5c20', '#b08c34', '#e0c464'], ['#2c4c5c', '#447484', '#7ca8a4']];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const v = (y - 100) / 58, u = (x - 160) / (122 + v * 24), a = Math.max(Math.abs(u), Math.abs(v));
      if (a > 1.09) {
        const front = Math.abs(u) < 1.1 && y > 163 && y < 172; // tebal papan
        dot(x, y, front ? RAMP.bark : table, front ? 0.5 - (y - 163) / 18 - Math.abs(u) * 0.15 : 0.55 - Math.hypot(x - 160, y - 90) / 330 + (smooth(x * 0.25 + 40, y * 2, 8) - 0.5) * 0.5);
        continue;
      }
      if (a > 1) { dot(x, y, RAMP.bark, 0.55 - u * 0.12 - v * 0.1 + (a > 1.07 || a < 1.02 ? 0.2 : 0) + (smooth(x, y, 8) - 0.5) * 0.3); continue; }
      const i = Math.floor((u + 1) * 5), j = Math.floor((v + 1) * 3.5), fu = (u + 1) * 5 - i, fv = (v + 1) * 3.5 - j;
      const mid = i > 3 && i < 6 && j === 3, sector = Math.floor((Math.atan2(v, u) + 3.1416) / 6.2832 * 6 + (noise(i * 7 + j * 3) - 0.5) * 0.7 + 6) % 6;
      const line = fu < 0.05 || fv < 0.07;
      dot(x, y, mid ? ['#5c4030', '#a87838', '#f0c860'] : land[sector], line ? 0 : 0.42 + ((i + j) % 2) * 0.24 + (fbm(x, y * 2, 16) - 0.5) * 0.5 - (fu > 0.93 || fv > 0.9 ? 0.15 : 0));
    }
    for (let k = 0; k < 40; k++) { // gunung dan hutan mini
      const u = noise(k + 3) * 1.8 - 0.9, v = noise(k + 53) * 1.7 - 0.85, [x, y] = onBoard(u, v);
      if (Math.hypot(u, v) < 0.42) continue;
      if (k % 3 === 0) peak(x, y - 9, y, 0.7, ['#1c1a24', '#443c40', '#80706c', '#c8b49c'], { seed: k });
      else pine(x, y, 8, RAMP.pine, -1);
    }
    for (let j = 0; j < 9; j++) for (let q = -5 + j / 3; q <= 5 - j / 3; q++) dot(160 + q, 101 - j, GILT, 0.6 - q / 12 - (j % 3 === 0 ? 0.2 : 0)); // takhta kecil di tengah
    rect(157, 86, 7, 7, '#94561e'); rect(158, 85, 5, 7, '#f4cc58'); rect(159, 87, 3, 5, '#4c2414');
  });
  // Satu bidak dalam 7 sudut jatuh; kepalanya berbeda-beda.
  const LEAN = 7;
  const pawn = HOUSE.map((ramp, k) => Array.from({ length: LEAN * 2 - 1 }, (_, n) => layer(() => {
    const a = (n - LEAN + 1) / (LEAN - 1) * 1.5, c = Math.cos(a), s = Math.sin(a);
    const inside = (px, py) => {
      const w = py < 0 ? -1 : py < 3 ? 7 : py < 5 ? 5.5 : py < 15 ? 4.4 - (py - 5) * 0.17 : py < 17 ? 5 : -1;
      if (Math.abs(px) <= w) return true;
      const h = py - 17, q = Math.abs(px);
      return h >= 0 && [q * q + (h - 4) ** 2 < 20, q < 4.5 - h * 0.4, q < 5 && h < 5 + (Math.round(px + 6) % 4 < 2 ? 3 : 0), q + Math.abs(h - 5) < 5.5, q < 4 && h < 8 && !(q < 1.2 && h > 4), Math.hypot(px, h - 4) < 5 && Math.hypot(px, h - 7) > 3.4][k];
    };
    for (let y = 0; y < 56; y++) for (let x = 0; x < 60; x++) {
      const at = (i, j) => { const u = x + i - 30, v = 44 - y - j; return [u * c - v * s, u * s + v * c]; };
      const [px, py] = at(0, 0);
      if (inside(px, py)) dot(x, y, ramp, 0.62 - (px * c + py * s * 0.3) / 13 + (Math.abs(py - 16) < 1 || (py > 2 && py < 3.2) ? 0.25 : 0));
      else if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => inside(...at(i, j)))) rect(x, y, 1, 1, '#0c0810');
    }
  }, 60, 56)));
  function warScene() {
    const c = (t + 900) % 1300; // t = 0: semua sudah roboh
    board();
    glow(160, 92, 40, 0.3 + Math.sin(t / 30) * 0.08, '#c08830');
    const fade = Math.min(clamp(c / 40), clamp((1300 - c) / 60));
    [0, 1, 2, 3, 4, 5].map((k) => {
      const pair = k >> 1, side = k % 2 ? 1 : -1, start = k * 1.047 + 0.5, crash = 430 + pair * 80;
      const p = ease(c / crash), goal = pair * 2.094 + 1.02 + side * 0.2, a = start + (goal - start) * p, r = 0.86 - 0.4 * p;
      const [x, y] = onBoard(Math.cos(a) * r, Math.sin(a) * r), fall = Math.min(1, Math.max(0, c - crash) / 26);
      const other = onBoard(Math.cos(goal - side * 0.4) * r, Math.sin(goal - side * 0.4) * r);
      return { k, x, y, away: x < other[0] ? -1 : 1, fall: fall * fall, hop: c < crash ? Math.abs(Math.sin(c / 11 + k)) * 4 : 0, hit: k % 2 ? 0 : clamp(1 - Math.abs(c - crash) / 16), mx: (x + other[0]) / 2, my: (y + other[1]) / 2 - 12 };
    }).sort((p, q) => p.y - q.y).forEach(({ k, x, y, away, fall, hop, hit, mx, my }) => {
      ctx.globalAlpha = 0.4 * fade; blob4(x + away * fall * 11, y + 1, 8 + fall * 6); ctx.globalAlpha = fade;
      pawn[k][LEAN - 1 + away * Math.round(fall * (LEAN - 1))](x - 30, y - 44 - hop); ctx.globalAlpha = 1;
      if (hit) { glow(mx, my, 26, hit, '#ffd080'); for (let i = 0; i < 12; i++) { const b = i * 0.52; rect(mx + Math.cos(b) * (1 - hit) * 26, my + Math.sin(b) * (1 - hit) * 18, 2, 1, i % 2 ? '#ffffff' : '#ffb048'); } }
    });
    if (c > 640) for (let i = 0; i < 26; i++) { const u = (noise(i) + t / (150 + noise(i + 4) * 90)) % 1; ctx.globalAlpha = (1 - u) * 0.6; rect(70 + noise(i + 8) * 180 + Math.sin(t / 30 + i) * 4, 130 - noise(i + 3) * 50 - u * 40, 2, 1, '#a09088'); } // debu
    ctx.globalAlpha = 1;
  }

  /* ---------- satu kuncup, lalu semuanya merah ---------- */
  const BX = 160, BY = 132;
  function paintField(red) {
    if (red) sky(['#1c0818', '#380c20', '#601828', '#942c30', '#c85038', '#f08c50', '#ffc880'], 120, 160, 100, 0.35);
    else sky(['#3c6cac', '#5088bc', '#70a4c8', '#98c0d0', '#c4dcd4', '#ecf0d8'], 120, 230, 90, 0.3);
    const c = red ? ['#5c2430', '#843838', '#b05440', '#d88054', '#f4b078'] : ['#80a8b8', '#98bcc0', '#b8d0cc', '#d8e4d8', '#f4f4e8'];
    [[70, 34, 100, 5], [250, 50, 120, 23], [170, 22, 70, 41]].forEach(([x, y, w, s]) => cloud(x, y, w, c, s));
    const far = red ? ['#38101c', '#581c24', '#7c302c', '#a84c38'] : ['#4c7c84', '#64948c', '#84ac94', '#acc8a4'];
    [[30, 84], [92, 92], [226, 88], [296, 78]].forEach(([x, y], i) => peak(x, y, 116, 1.6, far, { haze: far[1], seed: i * 7 }));
    const near = red ? ['#240812', '#48101c', '#782024', '#a83c2c', '#d87040', '#f8b068'] : ['#1c4430', '#2c6438', '#488840', '#70a848', '#a4c858', '#dce88c'];
    ground(320, (x) => 108 + Math.sin(x / 40) * 4 + Math.sin(x / 17) * 1.5, near, 0.62);
    [[22, 128, 15], [52, 118, 10], [282, 122, 13], [304, 140, 18], [250, 114, 8]].forEach(([x, y, s], i) => { // pohon rindang menjadi rangka
      for (let j = 0; j < s * 1.5; j++) rect(x - 1 + Math.sin(j / 6 + i) * 1.5, y - j, 3, 1, red ? '#200810' : '#4c3428');
      if (red) for (const d of [-1, 1]) for (let j = 0; j < s; j++) rect(x + d * j * 0.7, y - s - j * 0.8, 2, 1, '#200810');
      else blob(x, y - s * 1.7, s, s * 0.9, near, { rough: 0.7, tex: 0.6 });
    });
    for (let i = 0; i < 80; i++) { const x = noise(i + 61) * 320, y = 116 + noise(i + 9) * 60; rect(x, y, 2, 2, red ? (i % 3 ? '#f08050' : '#ffd8a0') : i % 3 ? '#fff4c8' : '#f4d458'); }
  }
  // Menangkap hasil lukisan jadi kisi warna, supaya warna merah bisa dibuka cincin demi cincin.
  function capture(paint) {
    const real = ctx, grid = [];
    let c;
    ctx = { set fillStyle(v) { c = v; }, fillRect(x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (x + i >= 0 && x + i < 320 && y + j >= 0 && y + j < 180) grid[(y + j) * 320 + x + i] = c; } };
    paint();
    ctx = real;
    return grid;
  }
  let redGrid;
  const field = layer(() => paintField(false)), WAVES = 26;
  const spread = Array.from({ length: WAVES }, (_, k) => layer(() => {
    redGrid ??= capture(() => paintField(true));
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const d = Math.hypot(x - BX, (y - BY) * 1.35) + (fbm(x, y, 32) - 0.5) * 90, n = clamp(Math.floor(d / 8.2 + noise(x + y * 331) * 1.4), 0, WAVES - 1);
      if (n === k) rect(x, y, 1, 1, redGrid[y * 320 + x]);
    }
  }));
  const PETAL = ['#2c0614', '#6c0c20', '#ac1c2c', '#e04434', '#ff8c58', '#ffdca8'], BLOOM = 14;
  const flower = Array.from({ length: BLOOM }, (_, n) => layer(() => {
    const e = n / (BLOOM - 1), top = BY - 14 - e * 8;
    for (let j = 0; j < BY + 10 - top; j++) rect(BX - 1 + Math.sin(j / 8) * 1.5, top + j, 3, 1, j % 5 ? '#2c5c30' : '#1c3c28');
    if (e < 0.4) { blob(BX - 7, BY + 1, 7, 2.5, ['#1c3c28', '#3c7838', '#78b050'], { rough: 0.2 }); blob(BX + 8, BY - 3, 7, 2.5, ['#1c3c28', '#3c7838', '#78b050'], { rough: 0.2 }); }
    const petal = (a, len, w, v) => {
      for (let i = 0; i < len; i += 0.5) {
        const u = i / len, q = w * Math.pow(Math.sin(Math.min(1, u * 1.02) * 3.1416), 0.7), b = a + Math.sign(Math.cos(a)) * u * u * e * 0.75;
        for (let k = -q; k <= q; k += 0.5) dot(BX + Math.cos(b) * i - Math.sin(b) * k, top + Math.sin(b) * i * 0.8 + Math.cos(b) * k * 0.8, PETAL, v + u * 0.3 - Math.abs(k / (q + 0.5)) * 0.28 + (Math.abs(k) < 0.6 ? 0.16 : 0) - (q - Math.abs(k) < 0.8 ? 0.3 : 0));
      }
    };
    const L = 15 + e * 42, W = 4 + e * 8;
    [-1, 1, -0.55, 0.55, 0].forEach((s) => petal(-1.571 + s * e * 1.25, L, W, 0.3));
    [-0.85, 0.85, -0.3, 0.3].forEach((s) => petal(-1.571 + s * e * 1.65, L * 0.86, W, 0.45));
    if (e > 0.5) [-1, 1, -0.5, 0.5].forEach((s) => petal(1.571 + s * 1.15, L * 0.5 * e, W * 0.8, 0.55));
    if (e > 0.3) blob(BX, top - 1, 7 * e, 5 * e, ['#ac1c2c', '#ff8c58', '#ffe8b0', '#ffffff'], { rough: 0.3 });
  }));
  function bloomScene({ actedAt }) {
    const age = actedAt === null ? -1 : reduced ? 999 : t - actedAt;
    const open = clamp(age / 50), wave = clamp((age - 26) / 190) * WAVES;
    if (wave < WAVES) field();
    for (let k = 0; k < wave; k++) spread[k]();
    if (age < 0) for (let i = 0; i < 12; i++) { const x = (noise(i) * 340 + t * 0.35) % 340 - 10; rect(x, 60 + noise(i + 7) * 90 + Math.sin(t / 20 + i) * 6, 2, 1, '#fffce0'); } // benih angin
    glow(BX, BY - 18, 70, open * 0.4 + 0.05, '#c03020');
    flower[Math.round(ease(open) * (BLOOM - 1))](0, 0);
    if (age < 0) glow(BX, BY - 20, 14, 0.35 + Math.sin(t / 20) * 0.15, '#c04040');
    for (let i = 0; i < 70 && age > 20; i++) { // serbuk busuk
      const u = (noise(i) + t / (170 + noise(i + 4) * 170)) % 1, w = Math.min(1, (age - 20) / 150);
      rect(BX + (noise(i + 8) - 0.5) * 330 * w * (0.4 + u) + Math.sin(t / 26 + i) * 5, BY - 10 - u * 120 + noise(i + 2) * 40, 1 + (i % 5 === 0), 1, i % 3 ? '#ff9c68' : '#ffe0a8');
    }
  }

  /* ---------- rongga kosong, lalu laut berkabut ---------- */
  const PALE = ['#1c2034', '#343c50', '#5c6470', '#8c9490', '#c0c0ac', '#ece8cc'];
  const hollow = (x, y) => Math.hypot((x - 160) / 34, (y - 104) / 50) + (smooth(x, y, 16) - 0.5) * 0.24;
  const hollowTree = layer(() => {
    sky(['#0e1428', '#16223c', '#243850', '#3c5868', '#648488'], 170, 160, 100, 0.4);
    for (let i = 0; i < 9; i++) for (let y = 0, x0 = i * 40 + noise(i) * 14; y < 180; y++) for (let q = 0; q < 6 + noise(i + 3) * 6; q++) dot(x0 + q + Math.sin(y / 30 + i) * 3, y, ['#16223c', '#243850', '#34505c'], 0.5 - q / 20 + (smooth(x0 + q * 3, y * 0.4, 8) - 0.5) * 0.4); // batang jauh
    for (let y = 0; y < 180; y++) {
      const k = Math.abs(y - 100) / 90, w = 72 + k * k * 36 + (y > 140 ? (y - 140) ** 2 / 26 : 0);
      for (let x = Math.floor(160 - w); x <= 160 + w; x++) {
        const u = (x - 160) / w, d = hollow(x, y);
        if (d < 1) dot(x, y, ['#06060e', '#0e0e1c', '#1c1c30', '#34344c'], 0.2 + d * 0.5 + (fbm(x * 2, y, 16) - 0.5) * 0.4 - (x - 160) / 200);
        else dot(x, y, PALE, 0.6 - Math.abs(u + 0.25) * 0.55 + (smooth(x * 2 + Math.sin(y / 14) * 9 + Math.max(0, 1.5 - d) * (x - 160), y * 0.3, 8) - 0.5) * 0.65 + (d < 1.12 ? 0.32 : 0));
      }
    }
    for (let i = 0; i < 12; i++) briar((u) => [160 + (i % 2 ? 1 : -1) * (30 + noise(i) * 30 - u * 20), 24 + i * 12 + Math.sin(u * 5 + i) * 7 + u * 26], 60, 4, PALE, { v: 0.45 }); // ranting merambat
    for (let y = 0; y < 26; y++) for (let x = 0; x < 320; x++) if (y / 26 < (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) rect(x, y, 1, 1, '#8c9cac'); // menyatu dengan kabut laut di atasnya
  });
  const cocoon = layer(() => {
    blob(160, 104, 21, 36, ['#5c5870', '#8c8894', '#c4bcb8', '#ece4d4', '#ffffff'], { rough: 0.12, tex: 0.2 });
    for (let k = 0; k < 13; k++) for (let i = -20; i <= 20; i++) { const y = 72 + k * 5.4 + i * 0.32 + Math.cos(i / 13) * 5, e = Math.hypot(i / 20, (y - 104) / 35); if (e < 0.97) rect(160 + i, y, 1, 1, i < 4 ? '#ffffff' : '#a49ca4'); }
    [[134, 62], [148, 54], [176, 56], [188, 68], [132, 142], [186, 146], [128, 100], [192, 108]].forEach(([x, y]) => { for (let i = 0; i <= 30; i++) { const u = i / 30, ex = 160 + (x - 160) * 0.6, ey = 104 + (y - 104) * 0.66; rect(x + (ex - x) * u, y + (ey - y) * u + Math.sin(u * 3.1416) * 3, 1, 1, '#d8d0cc'); } });
  });
  const SEA = ['#1c2c40', '#2c4458', '#446474', '#6c8c94', '#a0b4b0', '#d8dcc8'];
  const sea = layer(() => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      if (y < 84) dot(x, y, SEA, 0.25 + y / 150 + (fbm(x, y * 3, 64) - 0.5) * 0.35 + Math.max(0, 1 - Math.hypot(x - 230, (y - 84) * 1.6) / 130) * 0.3);
      else dot(x, y, SEA, 0.62 - (y - 84) / 170 + (smooth(x * 0.6, y * (3.4 - (y - 84) / 60), 8) - 0.5) * 0.42 + Math.max(0, 1 - Math.abs(x - 230) / 70) * 0.15);
    }
    for (let y = 154; y < 180; y++) for (let x = 0; x < 320; x++) if ((y - 154) / 26 > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) rect(x, y, 1, 1, '#8c9cac');
  });
  const seaFog = mist(62, 50, '#b8c4c0', 0.62), lowFog = mist(110, 60, '#8c9cac', 0.45);
  function lostScene() {
    const c = (t + 640) % 1200, pan = Math.min(ease((c - 330) / 170), 1 - ease((c - 1080) / 110)), y = Math.round(pan * 180); // t = 0: laut
    if (y < 180) {
      hollowTree(0, y);
      const left = 1 - clamp((c - 120) / 130);
      glow(160, 104 + y, 60, 0.1 + left * 0.4, '#8898a8');
      if (left > 0) { ctx.globalAlpha = left; cocoon(0, y); ctx.globalAlpha = 1; }
      for (let i = 0; i < 24; i++) { const u = clamp((c - 110 - i * 5) / 150); if (u > 0 && u < 1) rect(160 + (noise(i) - 0.5) * 40 + Math.sin(u * 6 + i) * 8, 104 + (noise(i + 5) - 0.5) * 60 - u * 60 + y, 1, 2, '#ffffff'); } // benang yang lepas
    }
    if (!y) return;
    const s = y - 180;
    sea(0, s);
    for (let i = 0; i < 22; i++) { // satu garis cahaya untuk tiap Tarnished
      const on = clamp((c - 440 - i * 9) / 30);
      if (!on) continue;
      const d = noise(i + 12), x = 14 + ((i * 97) % 300), q = 90 + d * d * 58, h = (5 + d * 17) * on, f = 0.8 + Math.sin(t / 18 + i * 2) * 0.2;
      glow(x, q - h / 2 + s, 8 + Math.round(d * 3) * 4, 0.6 * f * on, '#e0a040');
      rect(x, q - h + s, d > 0.6 ? 2 : 1, h, '#fff4c0');
      for (let j = 0; j < h; j += 2) rect(x + Math.sin(t / 12 + j) * 1.5, q + 2 + j + s, 2, 1, '#e0b868');
    }
    ctx.globalAlpha = 0.6; const fog = (draw, dx) => { const x = -(dx % 640); draw(x, s); if (x < -320) draw(x + 640, s); };
    fog(seaFog, t * 0.12); fog(lowFog, 200 + t * 0.2); ctx.globalAlpha = 1;
  }

  /* ---------- kuis: perahu kosong merapat ---------- */
  const shore = layer(() => {
    sky(['#24344c', '#3c5064', '#5c7484', '#8c9ca0', '#c0c4b4', '#f0e4c0'], 112, 246, 84, 0.45);
    const far = ['#5c7484', '#6c848c', '#849894', '#a4ac9c'];
    goldenTree(246, 112, 0.66);
    for (let y = 0; y < 112; y++) for (let x = 130; x < 320; x++) if ((1 - Math.hypot((x - 246) / 110, (y - 76) / 74)) * 1.3 * (0.55 + (fbm(x, y * 2, 32) - 0.5) * 0.8) > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) rect(x, y, 1, 1, '#a8b0a4'); // pohon jauh di balik kabut
    [[182, 90], [214, 96], [284, 86], [314, 74]].forEach(([x, y], i) => peak(x, y, 112, 1.1, far, { light: -1, haze: '#849894', seed: i * 11 + 2 }));
    for (let y = 104; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, SEA, 0.66 - (y - 104) / 150 + (smooth(x * 0.6, y * 3, 8) - 0.5) * 0.45);
    const edge = (y) => 196 - (y - 108) * 1.25 + Math.sin(y / 7) * 5;
    for (let y = 106; y < 180; y++) for (let x = Math.floor(edge(y)); x < 320; x++) { // pantai
      const d = x - edge(y);
      dot(x, y, ['#3c3c48', '#5c5454', '#847464', '#b09c7c', '#dcc8a0'], d < 3 ? 1 : d < 16 ? 0.3 + d / 60 : 0.62 + (fbm(x, y * 3, 32) - 0.5) * 0.6 - (y - 106) / 260);
    }
    ground(320, (x) => 112 + Math.max(0, 246 - x) * 1.1 - Math.max(0, x - 246) * 0.1 + Math.sin(x / 9) * 2, ['#1c2c30', '#2c443c', '#4c6448', '#7c8c58', '#b4b478'], 0.55);
    for (let y = 124; y < 180; y++) for (let x = Math.floor(edge(y)) + 16; x < 320; x++) if (x < 330 - (y - 124) * 0.4 + smooth(x, y, 8) * 14 && y > 122 + smooth(x, 5, 16) * 12) dot(x, y, ['#3c3c48', '#5c5454', '#847464', '#b09c7c', '#dcc8a0'], 0.62 + (fbm(x, y * 3, 32) - 0.5) * 0.6 - (y - 106) / 260);
    column(286, 62, 118, 9, ['#34404c', '#54606c', '#7c8480', '#aca894'], { light: -1, broken: true }); column(304, 44, 118, 9, ['#34404c', '#54606c', '#7c8480', '#aca894'], { light: -1 });
    [[212, 150, 9, 5], [184, 172, 12, 7], [300, 160, 13, 8]].forEach(([x, y, a, b]) => blob(x, y, a, b, RAMP.stone, { sx: 0.5, rough: 0.3 }));
  });
  const boat = layer(() => {
    const w = ['#1c1218', '#3c2420', '#643c28', '#94603c', '#cc9860'];
    for (let x = 0; x < 78; x++) {
      const u = (x - 39) / 39, lift = Math.pow(Math.abs(u), 2.6) * 13, back = 15 - lift, rim = 20 - lift, keel = 35 - Math.pow(Math.abs(u), 3) * 17;
      for (let y = back; y < rim; y++) dot(x, y, w, 0.18 + (y - back) / 40);            // dinding dalam
      for (let y = rim; y < keel; y++) dot(x, y, w, 0.72 - (y - rim) / 30 - u * 0.12 - (Math.floor(y - rim) % 5 === 4 ? 0.25 : 0) + (y - rim < 2 ? 0.25 : 0) + (smooth(x, y * 3, 8) - 0.5) * 0.2);
      if (back < rim) dot(x, back, w, 0.8);
    }
    for (const x of [24, 48]) for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) dot(x + i, 16 + j, w, 0.9 - j * 0.2); // bangku kosong
    for (let i = 0; i < 46; i++) dot(18 + i, 20 - i * 0.18, w, 0.95); rect(60, 9, 9, 4, '#94603c'); // dayung
  }, 78, 40);
  const shoreFog = mist(84, 44, '#c8d0c4', 0.6), frontFog = mist(128, 52, '#a4b4b4', 0.3);
  function landingScene() {
    shore();
    glow(246, 60, 70, 0.2 + Math.sin(t / 44) * 0.05, '#c09040');
    ctx.globalAlpha = 0.75; scroll(shoreFog, t * 0.1); ctx.globalAlpha = 1;
    const x = 66 + Math.min(1, Math.sin(t / 130) * 0.5 + 0.5) * 8, y = 118 + Math.sin(t / 38) * 1.6;
    ctx.globalAlpha = 0.45; for (let i = 0; i < 12; i++) rect(x + 6 + noise(i) * 12 + Math.sin(t / 15 + i) * 2, y + 33 + i, 60 - i * 3.6, 1, i % 2 ? '#1c2434' : '#2c3c4c'); ctx.globalAlpha = 1;
    boat(x, y);
    for (let i = 0; i < 4; i++) { const u = (t / 160 + i / 4) % 1; ctx.globalAlpha = (1 - u) * 0.7; rect(x - 6 - u * 26, y + 30 + i * 3, 18 + u * 14, 1, '#d8dcc8'); } // riak
    ctx.globalAlpha = 1;
    const p = 0.85 + Math.sin(t / 16) * 0.15; // cahaya menunjuk dari perahu ke daratan
    for (let i = 0; i < 90; i++) { const u = (i / 90 + t / 500) % 1, q = 1 - u; rect(x + 74 + u * (262 - x - 74), y + 14 - Math.sin(u * 3.1416) * 13 + u * (120 - y - 14) + Math.sin(t / 30 + u * 9) * 1.5, q < 0.5 ? 2 : 1, 1, i % 3 ? '#ffe48c' : '#fffce0'); }
    glow(262, 116, 36, 0.5 * p, '#e0a040'); glow(262, 116, 12, 0.9 * p, '#fff0b0');
    rect(262, 98, 1, 30, '#ffffff'); rect(261, 108, 3, 12, '#fffce0');
    ctx.globalAlpha = 0.45; scroll(frontFog, 100 + t * 0.22); ctx.globalAlpha = 1;
  }

  // Teks tiap slide ada di js/lang/*-04.js, urutannya harus sama.
  CHAPTERS[4].theme = 'ring';
  CHAPTERS[4].slides = [
    { scene: forgeScene },
    { scene: prisonScene },
    { scene: runeScene, choices: RUNES },
    { scene: warScene },
    { scene: bloomScene },
    { scene: lostScene },
    { scene: landingScene, answers: [1, 0, 2, 0, 1] },
  ];
}
