// Lapisan bawah tanah untuk slide "Peta dunia". Posisi perkiraan, gambar orisinal. Dimuat setelah Chapter 0.
{
  const ease = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
  const DEEP = [
    { id: 'Siofra River', x: 222, y: 132 },
    { id: 'Ainsel River', x: 66, y: 78 },
    { id: 'Nokron', x: 118, y: 134 },
    { id: 'Deeproot Depths', x: 168, y: 56 },
    { id: 'Mohgwyn Palace', x: 262, y: 74 },
  ];
  const ROCK = ['#05040a', '#0d0a14', '#171220', '#241c2c', '#36293a', '#4c3a48'];
  const STONE = ['#1c2438', '#30405c', '#4c6480', '#7c98a8', '#c0d4cc'];
  const POCKETS = [ // ramp ruang gua per wilayah, urutannya sesuai DEEP
    ['#061420', '#0c2838', '#14465c', '#206c84', '#3c9cac'],
    ['#10081e', '#201038', '#36205c', '#543684', '#7c58ac'],
    ['#0a1024', '#141e40', '#22345c', '#38507c', '#5874a0'],
    ['#141004', '#2c2008', '#50380c', '#7c5814', '#b08428'],
    ['#1c0408', '#380810', '#60101c', '#8c1c28', '#bc3438'],
  ];
  const water = (cx, cy, w, ramp) => { for (let y = 0; y < 9; y++) for (let x = -w + y * 2; x < w - y * 2; x++) dot(cx + x, cy + y, ramp, 0.55 + (fbm(cx + x, (cy + y) * 5, 8) - 0.5) * 1.6 - y / 24); };

  const map = layer(() => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) dot(x, y, ROCK, 0.34 + (fbm(x, y, 32) - 0.5) * 0.9 + (Math.abs(fbm(x, y * 3, 16) - 0.5) < 0.02 ? 0.25 : 0));
    const link = (a, b) => { const p = DEEP[a], q = DEEP[b]; for (let i = 0; i <= 80; i++) { const u = i / 80; blob(p.x + (q.x - p.x) * u + Math.sin(u * 9) * 4, p.y - 8 + (q.y - p.y) * u, 3.5, 3, ROCK, { rough: 0.6, base: 0.08 }); } };
    link(1, 2); link(2, 0); link(2, 3); link(0, 4);
    DEEP.forEach(({ x, y }, k) => {
      blob(x, y - 10, 46, 30, POCKETS[k], { rough: 0.5, base: 0.3, size: 8 });
      for (let i = 0; i < 26; i++) rect(x - 34 + noise(i + k * 40) * 68, y - 33 + noise(i + k * 40 + 7) * 22, 1, 1, i % 4 ? '#8cb0d0' : '#ffffff'); // langit palsu berbintang
    });
    const [siofra, ainsel, nokron, root, mohg] = DEEP;
    water(siofra.x, siofra.y + 4, 40, POCKETS[0]);
    [[-30, 24], [-16, 16], [18, 20], [31, 12]].forEach(([dx, h], i) => column(siofra.x + dx, siofra.y + 3 - h, siofra.y + 6, 5, STONE, { broken: i % 2 === 0 }));
    water(ainsel.x, ainsel.y + 4, 36, POCKETS[1]);
    castle([[ainsel.x - 28, 6, 14, 1], [ainsel.x - 21, 9, 8], [ainsel.x + 16, 5, 20, 1], [ainsel.x + 22, 9, 10]], ainsel.y + 4, ['#241438', '#3c2860', '#60488c', '#9c84c0'], 1);
    castle([[nokron.x - 34, 8, 14], [nokron.x - 25, 6, 24, 1], [nokron.x - 18, 12, 10], [nokron.x + 14, 10, 16], [nokron.x + 25, 6, 28, 1]], nokron.y + 6, ['#1c2842', '#30425e', '#546c80', '#94acac'], 1);
    rect(nokron.x - 34, nokron.y + 6, 68, 2, STONE[3]);
    const gold = ['#3c2808', '#6c4c10', '#a87c1c', '#dcb03c', '#ffe488'];
    [[-34, 7], [-20, 4], [-6, 8], [12, 3], [26, 6], [38, 4]].forEach(([dx, w], i) => { // akar Erdtree dari atas
      for (let j = 0; j < 46; j++) { const u = j / 46, x = root.x + dx * (0.4 + u) + Math.sin(u * 7 + i) * 4, half = w * (1 - u) / 2 + 0.5; for (let q = -half; q <= half; q++) dot(x + q, root.y - 40 + j, gold, 0.6 - q / (half * 2) + (noise(j + i * 50) - 0.5) * 0.3); }
    });
    water(mohg.x, mohg.y + 2, 40, ['#380408', '#70101c', '#a82028', '#e04c48']);
    castle([[mohg.x - 26, 8, 12], [mohg.x - 17, 6, 22, 1], [mohg.x + 12, 8, 18, 1], [mohg.x + 21, 10, 8]], mohg.y + 2, ['#2c0c10', '#501820', '#84303c', '#c06468'], -1);
  });

  const hero = { x: DEEP[0].x, y: DEEP[0].y };
  const deepMap = (picked = null) => {
    map();
    DEEP.forEach(({ x, y }, k) => glow(x, y - 14, 16, 0.22 + Math.sin(t / 24 + k * 1.7) * 0.1, POCKETS[k][4]));
    for (let i = 0; i < 40; i++) rect(noise(i + 3) * 320, (noise(i + 9) * 180 - t * (0.08 + noise(i) * 0.1) % 180 + 180) % 180, 1, 1, '#e8d8a0');
    const goal = DEEP[picked] ?? hero, dx = goal.x - hero.x, dy = goal.y - hero.y, d = Math.hypot(dx, dy), walking = d > 1 && !reduced;
    if (walking) { hero.x += dx / d * Math.min(1.6, d); hero.y += dy / d * Math.min(1.6, d); }
    else { hero.x = goal.x; hero.y = goal.y; }
    if (picked !== null) sprite('mini', hero.x - 8, hero.y - 19, walking ? (t >> 3) & 1 : 0);
  };
  DEEP.forEach((r) => { r.crop = [r.x - 40, r.y - 38, 80, 50]; r.art = () => deepMap(); });

  const slide = CHAPTERS[0].slides[1], surface = slide.scene;
  slide.below = DEEP;
  // actedAt terisi = pembaca memilih lapisan bawah tanah: pandangan turun menembus tanah.
  slide.scene = (view) => {
    if (view.actedAt == null) return surface(view);
    const k = ease((t - view.actedAt) / (reduced ? 1 : 60));
    if (k === 1) return deepMap(view.picked);
    ctx.save();
    ctx.translate(0, -Math.round(k * 180));
    surface({ picked: null });
    ctx.translate(0, 180);
    deepMap(view.picked);
    ctx.restore();
  };
}
