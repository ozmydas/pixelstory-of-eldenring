// node test/check.js — cek data slide, sprite, dan jalankan tiap scene sekali.
const assert = require('assert');
const fs = require('fs');

const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const code = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1])
  .filter((f) => !/(engine|menu)\.js$/.test(f))
  .map((f) => fs.readFileSync(`${__dirname}/../${f}`, 'utf8')).join('\n');
const finite = (...a) => assert(a.every(Number.isFinite), `koordinat rusak: ${a}`);
const fakeCanvas = () => ({ getContext: () => ({ fillRect: finite, drawImage: (img, x, y) => finite(img.width, img.height, x, y) }), width: 320, height: 180 });
const fakeDoc = { getElementById: fakeCanvas, createElement: fakeCanvas };
const { SPRITES, PAL, CHAPTERS, LANGS, setLang } = new Function('document', 'matchMedia',
  code + '\nreturn { SPRITES, PAL, CHAPTERS, LANGS, setLang };')(fakeDoc, () => ({ matches: false }));

for (const [name, frames] of Object.entries(SPRITES)) {
  for (const rows of frames) {
    assert.strictEqual(rows.length, frames[0].length, `${name}: tinggi beda antar frame`);
    rows.forEach((r, i) => {
      assert.strictEqual(r.length, frames[0][0].length, `${name} baris ${i}: lebar ${r.length}`);
      for (const c of r) assert(c === '.' || PAL[c], `${name} baris ${i}: warna '${c}'`);
    });
  }
}
// Semua bahasa harus punya bentuk yang sama persis: kunci, jumlah paragraf, istilah, dan spoiler.
const shape = (v) => (typeof v === 'string'
  ? [...v.matchAll(/\{(?:[^}|]+\|)?([^}]+)\}/g)].map((m) => m[1].toLowerCase()).sort().join() + '#' + (v.split('||').length - 1)
  : typeof v === 'function' ? 'fn' : Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])])));
for (const code of Object.keys(LANGS)) {
  assert.deepStrictEqual(shape(LANGS[code]), shape(LANGS.id), `bahasa '${code}' tidak lengkap atau beda bentuk`);
  setLang(code);
  for (const key of Object.values(LANGS[code].ui).filter((v) => typeof v === 'string')) assert(key.trim(), `${code}: teks UI kosong`);
  for (const s of CHAPTERS.flatMap((c) => c.slides || [])) {
    assert(s.title && s.text, `${code}: slide tanpa teks`);
    for (const [, label, key] of s.text.matchAll(/\{([^}|]+)(?:\|([^}]+))?\}/g)) {
      assert(LANGS[code].glossary[(key || label).toLowerCase()], `${code}: istilah hilang: ${label}`);
    }
    (s.quiz || []).forEach((q, i) => assert(q.options[s.answers[i]], q.q));
    for (const c of s.choices || []) assert(c.name && c.role && c.facts && (!c.sprite || SPRITES[c.sprite]), `${code}: ${c.id}`);
    s.scene({ picked: null, actedAt: null });
    if (s.choices) s.scene({ picked: s.choices.length - 1, actedAt: null });
    if (s.action) s.scene({ picked: null, actedAt: 0 });
  }
}
for (const [, key] of html.matchAll(/data-i18n(?:-label|-placeholder)?="([^"]+)"/g)) assert(LANGS.id.ui[key], `teks UI hilang: ${key}`);
console.log('OK');
