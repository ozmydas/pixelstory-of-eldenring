// Helper gambar yang dipakai semua chapter.
const canvas = document.getElementById('screen');
let ctx = canvas.getContext('2d'); // layer() mengalihkannya sementara ke canvas lain
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let t = 0; // frame animasi; diam jika reduced motion

const rect = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.floor(x), Math.floor(y), w, h); };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/* ---------- acak tetap: hasilnya sama di setiap frame ---------- */
const noise = (i) => { const v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v); };
// Noise halus 2D. Berulang tiap 640 px supaya layer yang bergulir menyambung.
function smooth(x, y, size) {
  const n = Math.round(640 / size), gx = Math.floor(x / size), gy = Math.floor(y / size);
  const e = (v) => v * v * (3 - 2 * v), u = e(x / size - gx), v = e(y / size - gy);
  const at = (i, j) => noise((((gx + i) % n) + n) % n + (gy + j) * 131.7 + size * 7.3);
  return (at(0, 0) * (1 - u) + at(1, 0) * u) * (1 - v) + (at(0, 1) * (1 - u) + at(1, 1) * u) * v;
}
const fbm = (x, y, size) => smooth(x, y, size) * 0.55 + smooth(x, y, size / 2) * 0.3 + smooth(x, y, size / 4) * 0.15;

/* ---------- warna: ramp gelap ke terang + dither Bayer ---------- */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function tone(ramp, v, x, y) {
  const p = clamp(v) * (ramp.length - 1), i = Math.floor(p);
  const f = (p - i - 0.5) * 1.7 + 0.5; // pita warna tetap terbaca, dither hanya di perbatasan
  return ramp[Math.min(ramp.length - 1, i + (f > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16))];
}
const dot = (x, y, ramp, v) => { x = Math.floor(x); y = Math.floor(y); rect(x, y, 1, 1, tone(ramp, v, x, y)); };

const RAMP = {
  dusk: ['#14102e', '#231a4a', '#3b2662', '#5e3470', '#8c4672', '#bd6068', '#e48c60', '#f8c078', '#ffe4a4'],
  night: ['#080a20', '#0c1230', '#121c44', '#1b2b5a', '#294070', '#40598a'],
  dawn: ['#28305e', '#3c4a7c', '#5a6898', '#8288ac', '#b0a4b4', '#dcbcae', '#f8d8ac', '#fff0c8'],
  bark: ['#3a1c20', '#643420', '#965624', '#cc8a30', '#f4c050', '#fff0a8'],
  leaf: ['#6a3420', '#985022', '#c87a28', '#eca838', '#ffd45c', '#ffeea0', '#fffce0'],
  stone: ['#1c1a2c', '#302e42', '#4a485a', '#6a6872', '#908c8c', '#bcb4a4'],
  grass: ['#101c24', '#18302c', '#264a34', '#3e683a', '#648a44', '#98b058'],
  pine: ['#0c161e', '#122628', '#1c3c34', '#2e5840', '#4c7a4c'],
  snow: ['#5c6c9c', '#8c9cc4', '#bccce4', '#e4eef8', '#ffffff'],
};

/* ---------- layer: dilukis sekali, lalu tinggal ditempel tiap frame ---------- */
function layer(paint, w = 320, h = 180) {
  let img;
  return (x = 0, y = 0) => {
    if (!img) {
      img = document.createElement('canvas');
      img.width = w; img.height = h;
      const main = ctx;
      ctx = img.getContext('2d');
      paint();
      ctx = main;
    }
    ctx.drawImage(img, Math.round(x), Math.round(y));
  };
}
// Untuk layer selebar 640 yang bergulir tanpa putus.
function scroll(draw, dx) {
  const x = -(dx % 640);
  draw(x);
  if (x < -320) draw(x + 640);
}
const tiled = (x, fn) => [x - 640, x, x + 640].forEach(fn);

const spriteLayers = {};
function sprite(name, x, y, frame = 0) {
  const rows = SPRITES[name][frame];
  (spriteLayers[name + frame] ??= layer(() => rows.forEach((row, j) => [...row].forEach((ch, i) => {
    if (PAL[ch]) rect(i, j, 1, 1, PAL[ch]);
  })), rows[0].length, rows.length))(x, y);
}

const glowLayers = {};
function glow(x, y, r, alpha, c) {
  ctx.globalAlpha = clamp(alpha);
  ctx.globalCompositeOperation = 'lighter';
  (glowLayers[r + c] ??= layer(() => {
    for (let k = 10; k > 0; k--) { // makin ke tengah makin pekat, tepinya nyaris tak terlihat
      const q = r * k / 10;
      ctx.globalAlpha = 0.03 + (10 - k) * 0.02;
      for (let j = -Math.floor(q); j <= q; j++) {
        const w = Math.floor(Math.sqrt(q * q - j * j));
        rect(r - w, r + j, w * 2 + 1, 1, c);
      }
    }
  }, r * 2 + 1, r * 2 + 1))(x - r, y - r);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
}

/* ---------- langit ---------- */
// Gradasi dari atas ke horizon; lebih terang di sekitar (lx, ly).
function sky(ramp, horizon, lx, ly, power) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const d = Math.hypot(x - lx, (y - ly) * 1.2);
    dot(x, y, ramp, Math.pow(y / horizon, 1.3) * 0.75 + power * Math.max(0, 1 - d / 190) + (fbm(x, y * 4, 64) - 0.5) * 0.1);
  }
}
function stars(n, maxY) {
  for (let i = 0; i < n; i++) {
    const x = noise(i) * 320, y = noise(i + 99) * maxY, on = Math.sin(t / 25 + i * 2.4);
    if (on > -0.6) rect(x, y, 1, 1, on > 0.5 ? '#fff8e0' : '#a8a0cc');
    if (i % 13 === 0 && on > 0.7) { rect(x - 1, y, 3, 1, '#d8d0f0'); rect(x, y - 1, 1, 3, '#d8d0f0'); }
  }
}
// Gumpalan bulat bertekstur: awan, daun, semak, batu. (sx, sy) = arah datang cahaya.
function blob(cx, cy, rx, ry, ramp, { rough = 0.5, tex = 0.5, size = 4, sx = -0.5, sy = -0.7, base = 0.42 } = {}) {
  const m = Math.sqrt(1 + rough / 2); // tepi kasar bisa keluar sejauh ini
  for (let y = Math.floor(cy - ry * m); y <= cy + ry * m; y++) for (let x = Math.floor(cx - rx * m); x <= cx + rx * m; x++) {
    const nx = (x - cx) / rx, ny = (y - cy) / ry, n = smooth(x, y, size) - 0.5;
    if (nx * nx + ny * ny + n * rough > 1) continue;
    dot(x, y, ramp, base + (nx * sx + ny * sy) * 0.5 + n * tex);
  }
}
// Awan kumulus: gumpalan besar di belakang, kecil di depan, alas rata yang memudar.
function cloud(cx, cy, w, ramp, seed, sx = 0.4) {
  for (let i = 0; i < 16; i++) {
    const u = noise(seed + i) * 2 - 1, r = w * (0.09 + 0.15 * (1 - Math.abs(u)) * (0.6 + noise(seed + i + 40) * 0.6)) * (1 - i / 40);
    blob(cx + u * w * 0.42, cy - r * 0.55 + i * w * 0.002, r * 1.25, r * 0.85, ramp, { rough: 0.35, tex: 0.25, sx, sy: -0.75, base: 0.5 });
  }
  for (let i = 0; i < w; i++) if (noise(seed + i + 90) > 0.35) rect(cx - w / 2 + i, cy + noise(seed + i) * 3, 3 + noise(i) * 7, 1, ramp[1]);
}

/* ---------- alam ---------- */
// Satu puncak: sisi terang dan sisi gelap dipisah punggung yang berkelok. haze = warna kabut di kaki.
function peak(px, py, base, slope, ramp, { light = 1, snow = 0, haze, seed = 0 } = {}) {
  for (let y = Math.floor(py); y < base; y++) {
    const d = y - py, k = d / (base - py);
    const edge = (s) => d * slope * (0.8 + 0.5 * smooth(y * 1.5 + s, seed, 16)) + smooth(y * 3, seed + s, 4) * 2;
    const L = edge(1), R = edge(77), ridge = px + (smooth(y * 2, seed + 5, 32) - 0.5) * d * 0.7 + (smooth(y, seed + 9, 8) - 0.5) * 5;
    for (let x = Math.floor(px - L); x <= px + R; x++) {
      const side = (x - ridge) * light, crag = smooth(x * 1.3 + side * 0.3 + y * light * 0.9, y * 0.6, 8) - 0.5;
      const lit = side > 0 !== crag * Math.abs(side) > 3.2;
      const v = (lit ? 0.72 : 0.24) + crag * 0.4;
      if (haze && (k - 0.62) * 2.6 > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16) rect(x, y, 1, 1, haze);
      else if (d < snow + crag * snow * 1.6) dot(x, y, RAMP.snow, lit ? 0.85 + crag * 0.3 : 0.25 + crag * 0.4);
      else dot(x, y, ramp, v);
    }
  }
}
function pine(x, y, h, ramp, light = 1) {
  rect(x, y - 2, 2, 3, ramp[0]);
  for (let j = 0; j < h; j++) {
    const w = (j / h) * h * 0.3 + (j % 4) * 0.7;
    for (let i = -Math.floor(w); i <= w; i++) dot(x + i, y - h + j, ramp, 0.4 + (i / (w + 1)) * light * 0.4 - (j % 4) * 0.09 + (noise(x + i * 7 + j * 31) - 0.5) * 0.35);
  }
}
// Tanah: top(x) = tepi atas. Rumput di tepi, tekstur makin gelap ke bawah.
function ground(w, top, ramp, bright = 0.6) {
  for (let x = 0; x < w; x++) {
    const y0 = Math.floor(top(x));
    for (let y = y0; y < 180; y++) {
      const d = y - y0;
      dot(x, y, ramp, bright - d * 0.011 + (fbm(x, y * 2.5, 32) - 0.5) * 0.7 + (d < 2 ? 0.2 : 0));
    }
    if (noise(x + 3) > 0.35) { const h = 1 + noise(x) * 4; for (let j = 1; j <= h; j++) dot(x + (j > 2), y0 - j, ramp, bright + 0.1 + j * 0.06); }
  }
  for (let i = 0; i < w * 0.9; i++) { // rumpun
    const x = Math.floor(noise(i + 200) * w), y = top(x) + 4 + noise(i + 500) * (174 - top(x));
    for (let j = 0; j < 4; j++) { dot(x - (j > 2), y - j, ramp, bright + j * 0.1); dot(x + 2 + (j > 1), y - j * 0.8, ramp, bright - 0.1 + j * 0.1); }
    dot(x + 1, y + 1, ramp, 0.05);
  }
}

/* ---------- pohon emas ---------- */
function limb(x, y, a, len, w, depth, seed, tips) {
  for (let i = 0; i < len; i++) {
    a += (noise(seed + i) - 0.5) * 0.24 - Math.cos(a) * 0.006 * Math.sign(-Math.sin(a) + 0.3);
    x += Math.cos(a); y += Math.sin(a);
    const r = Math.max(0.6, w * (1 - 0.45 * i / len) / 2);
    for (let q = -r; q <= r; q++) dot(x - Math.sin(a) * q, y + Math.cos(a) * q, RAMP.bark, 0.5 + q / r * 0.35 * Math.sign(Math.sin(a)) * -1 + (noise(seed + i * 3 + q) - 0.5) * 0.25);
  }
  tips.push([x, y, depth]);
  if (!depth) return;
  const n = depth > 2 ? 3 : 2;
  for (let k = 0; k < n; k++) {
    limb(x, y, a + (k - (n - 1) / 2) * (0.75 + noise(seed + k) * 0.35), len * (0.68 + noise(seed + k + 9) * 0.2), w * 0.55, depth - 1, seed * 1.7 + k * 13 + 1, tips);
  }
}
function goldenTree(cx, base, s) {
  const forkY = base - 62 * s, tips = [];
  const boughs = () => [-2.75, -2.25, -1.8, -1.35, -0.9, -0.4].forEach((a, i) => limb(cx + (i - 2.5) * 2 * s, forkY + Math.abs(i - 2.5) * 5 * s, a, 30 * s, 9 * s, 2, 11 + i * 17, tips));
  boughs(); // pertama hanya untuk posisi ujung; digambar ulang di atas daun belakang
  const crown = tips.slice().sort((a, b) => a[1] - b[1]);
  const puff = (list, r, base) => list.forEach(([x, y], i) => {
    const q = r * s * (0.75 + noise(i + r) * 0.5);
    blob(x + (noise(i * 3 + r) - 0.5) * 22 * s, y + (noise(i * 5 + r) - 0.5) * 8 * s, q * 1.3, q * 0.85, RAMP.leaf, { rough: 1, tex: 0.75, size: 2.5, sx: (cx - x) / (90 * s), sy: -0.8, base });
  });
  puff(crown, 16, 0.16);
  boughs();
  for (let y = Math.floor(forkY); y < base; y++) { // batang, melebar jadi akar
    const k = (y - forkY) / (base - forkY), w = (8 + 5 * Math.pow(1 - k, 4) + 20 * Math.pow(k, 5)) * s, notch = (x) => Math.abs((x - cx) / s + 1) < 4 && k < 0.12 - Math.abs((x - cx) / s + 1) * 0.03;
    for (let x = Math.floor(cx - w); x <= cx + w; x++) {
      if (notch(x)) continue;
      const u = (x - cx) / w;
      dot(x, y, RAMP.bark, 0.72 - Math.abs(u + 0.15) * 0.6 + (smooth(x * 4 + Math.sin(y / 9) * 5, y * 0.35, 8) - 0.5) * 0.7);
    }
  }
  // Rumpun depan lebih kecil dan lebih terang; celah di antaranya memperlihatkan dahan.
  puff(crown.filter((_, i) => i % 5 < 3), 10, 0.4);
  puff(crown.filter((p, i) => i % 3 === 0 && p[1] < forkY), 7, 0.6);
}
function leaves() {
  for (let i = 0; i < 26; i++) {
    const y = (noise(i) * 180 + t * (0.2 + noise(i + 3) * 0.35)) % 180, flip = Math.sin(t / 12 + i);
    rect((noise(i + 50) * 320 + Math.sin((t + i * 40) / 40) * 10 + 320 - t * 0.1 % 320) % 320, y, flip > 0 ? 2 : 1, 1, flip > 0.4 ? '#fff0b0' : '#eca838');
  }
}

/* ---------- bangunan ---------- */
function bricks(x, y, w, h, ramp, bright = 0.5, light = -1) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const row = Math.floor(j / 6), u = (i + (row % 2) * 6) % 12, joint = j % 6 === 5 || u === 11;
    dot(x + i, y + j, ramp, bright + (noise(Math.floor((i + (row % 2) * 6) / 12) + row * 17 + x) - 0.5) * 0.22 - (joint ? 0.28 : 0)
      + (j % 6 === 0 || u === 0 ? 0.1 : 0) + ((i / w) - 0.5) * light * 0.35 + (smooth(x + i, y + j, 4) - 0.5) * 0.2);
  }
}
function column(x, top, base, w, ramp, { broken = false, light = -1 } = {}) {
  for (let i = 0; i < w; i++) {
    const u = (i + 0.5) / w * 2 - 1, y0 = top + (broken ? smooth(x + i, top, 4) * 9 : 0);
    for (let y = Math.floor(y0); y < base; y++) dot(x + i, y, ramp, 0.62 - Math.abs(u - light * 0.35) * 0.5 - (i % 3 === 2 ? 0.12 : 0) - ((y - base) % 16 === 0 ? 0.25 : 0) + (smooth(x + i, y, 8) - 0.5) * 0.3);
  }
  const slab = (y, g, h) => { for (let j = 0; j < h; j++) for (let i = -g; i < w + g; i++) dot(x + i, y + j, ramp, 0.75 - j / h * 0.45 + (i / w - 0.5) * light * 0.35); };
  slab(base - 4, 3, 4); slab(base - 7, 1, 3);
  if (!broken) { slab(top, 3, 4); slab(top + 4, 1, 3); }
}
// towers: [x, lebar, tinggi, runcing?]
function castle(towers, base, ramp, light, windows) {
  towers.forEach(([x, w, h, spire], k) => {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) dot(x + i, base - h + j, ramp, 0.5 + ((i + 0.5) / w - 0.5) * light * 0.8 + (smooth(x + i, j, 4) - 0.5) * 0.2 - j / h * 0.15);
    if (spire) for (let j = 0; j < w * 1.7; j++) { const q = j / 3.4; for (let i = -Math.floor(q); i <= q; i++) dot(x + w / 2 + i, base - h - w * 1.7 + j, ramp, 0.4 + i / (q + 1) * light * 0.45); }
    else for (let i = -1; i <= w; i += 3) rect(x + i, base - h - 2, 2, 2, ramp[light * (i - w / 2) > 0 ? 3 : 1]);
    if (windows) for (let j = 4; j < h - 3; j += 6) if (noise(k * 9 + j) > 0.35) rect(x + w / 2 + (j % 4 ? 0 : -1), base - h + j, 1, 2, windows);
  });
}
