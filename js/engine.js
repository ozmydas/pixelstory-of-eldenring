const $ = (id) => document.getElementById(id);

let chapter = 0;
let index = 0;
let enter = 0;                                   // frame saat slide dibuka
const state = { picked: null, actedAt: null };   // dibaca oleh scene

let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (now - last < 15) return;                   // layar 120 Hz tidak 2x lebih cepat
  last = now;
  if (!reduced) t++;
  if ($('start').open) {                         // latar menu = adegan judul
    CHAPTERS[0].slides[0].scene(state);
    $('start-art').getContext('2d').drawImage(canvas, 0, 0);
    return;
  }
  CHAPTERS[chapter].slides[index].scene(state);
  // transisi mosaik: blok hitam menghilang bertahap
  const p = (t - enter) / 24;
  if (p < 1 && !reduced) {
    for (let i = 0; i < 20 * 12; i++) if (noise(i) > p) rect((i % 20) * 16, Math.floor(i / 20) * 16, 16, 16, '#040200');
  }
}

/* ---------- UI ---------- */
let typing;

function button(label, onclick, parent) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.onclick = onclick;
  parent.append(b);
  return b;
}

function showText(text) {
  const p = $('text');
  p.textContent = '';
  const chars = [];
  const addChars = (str, parent) => [...str].forEach((c) => {
    const s = document.createElement('span');
    s.textContent = c;
    if (!reduced) s.className = 'hide';
    parent.append(s);
    chars.push(s);
  });
  text.split(/(\{[^}]+\})/).forEach((part) => {
    if (part[0] !== '{') return addChars(part, p);
    const [label, key = label] = part.slice(1, -1).split('|');
    const b = document.createElement('a');
    b.href = '#' + noteId(key);
    b.className = 'term';
    b.onclick = (e) => { e.preventDefault(); openNote(key); };
    p.append(b);
    b.setAttribute('aria-label', label);
    addChars(label, b);
  });
  clearInterval(typing);
  let i = 0;
  typing = setInterval(() => {
    if (i >= chars.length) return clearInterval(typing);
    if (i % 6 === 0 && !reduced) AUDIO.sfx('blip');
    chars[i++].classList.remove('hide');
  }, 18);
}

function finishTyping() {
  clearInterval(typing);
  $('text').querySelectorAll('.hide').forEach((s) => s.classList.remove('hide'));
}

// Panel Catatan: istilah slide ini, lalu istilah dari slide yang sudah dibuka.
const met = new Set();
const noteId = (key) => 'note-' + key.toLowerCase().replace(/\W+/g, '-');

function note(parent, name, text) {
  const strong = document.createElement('strong');
  strong.textContent = name;
  parent.replaceChildren(strong, ' ' + text);
}

const TABS = ['terms', 'glossary'];
function showTab(name) {
  TABS.forEach((id) => {
    const on = id === name;
    $('tab-' + id).setAttribute('aria-selected', on);
    $('tab-' + id).tabIndex = on ? 0 : -1;
    $('panel-' + id).hidden = !on;
  });
}
TABS.forEach((id) => { $('tab-' + id).onclick = () => showTab(id); });
// Panah di deretan tab pindah tab, bukan pindah slide.
$('tabs').addEventListener('keydown', (e) => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (!step) return;
  e.preventDefault();
  e.stopPropagation();
  const open = TABS.filter((id) => !$('tab-' + id).hidden);
  const next = open[(open.indexOf(e.target.id.slice(4)) + step + open.length) % open.length];
  showTab(next);
  $('tab-' + next).focus();
});

const splitTerm = (key) => {
  const [name, ...rest] = GLOSSARY[key].split(': ');
  return [name, rest.join(': ')];
};

function card(key, id) {
  const p = document.createElement('p');
  if (id) { p.id = id; p.tabIndex = -1; }
  note(p, ...splitTerm(key));
  return p;
}

// Glosarium = semua istilah yang sudah ditemui, bisa dicari dan diurutkan.
function showGlossary() {
  const q = $('search').value.trim().toLowerCase(), order = $('sort').value;
  const keys = [...met].filter((key) => GLOSSARY[key].toLowerCase().includes(q));
  if (order !== 'met') keys.sort((a, b) => a.localeCompare(b, LANG) * (order === 'az' ? 1 : -1));
  $('list').replaceChildren(...keys.map((key) => card(key)));
  $('found').textContent = UI.found(keys.length);
}
$('search').oninput = $('sort').onchange = showGlossary;

// "Slide ini" = istilah yang muncul di teks slide yang sedang dibuka.
function showNotes({ text, more = [] }) {
  const now = new Set([...text.matchAll(/\{(?:[^}|]+\|)?([^}]+)\}/g)].map((m) => m[1].toLowerCase()));
  now.forEach((key) => met.add(key));
  const nodes = [];
  if (more.length) nodes.push(el('h3', UI.deeper), ...more.map((m) => el('p', m)));
  if (now.size) nodes.push(el('h3', UI.terms), ...[...now].map((key) => card(key, noteId(key))));
  $('slide-notes').replaceChildren(...nodes);
  showGlossary();
  $('tab-glossary').textContent = `${UI.glossary} (${met.size})`;
}

function openNote(key) {
  AUDIO.sfx('button');
  showTab('terms');
  $('slide-notes').querySelectorAll('.open').forEach((p) => p.classList.remove('open'));
  const p = $(noteId(key));
  p.classList.add('open');
  p.focus();                                     // sekaligus menggulir panel dan dibaca screen reader
}

// Teks di antara || disensor sampai diklik. Yang belum dibuka tidak ada di halaman sama sekali.
const revealed = new Set();
function rich(node, text) {
  node.append(...text.split('||').map((part, i) => {
    if (i % 2 === 0) return part;
    const span = document.createElement('span');
    const show = () => { span.className = 'revealed'; span.textContent = part; };
    if (revealed.has(part)) show();
    else button(UI.spoiler, () => { revealed.add(part); show(); }, span).className = 'spoiler';
    return span;
  }));
}

const el = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text) rich(node, text);
  if (className) node.className = className;
  return node;
};

function portrait({ sprite, crop }) {
  const c = el('canvas', '', 'portrait');
  c.setAttribute('aria-hidden', 'true');
  if (sprite) {
    const rows = SPRITES[sprite][0], g = c.getContext('2d');
    c.width = rows[0].length;
    c.height = rows.length;
    rows.forEach((row, y) => [...row].forEach((ch, x) => { if (PAL[ch]) { g.fillStyle = PAL[ch]; g.fillRect(x, y, 1, 1); } }));
  } else {
    [, , c.width, c.height] = crop;
    c.getContext('2d').drawImage(canvas, ...crop, 0, 0, c.width, c.height);
  }
  return c;
}

const opened = new Set();

function save() {
  try { localStorage.setItem('progress', JSON.stringify({ c: chapter, i: index, met: [...met], opened: [...opened] })); } catch { /* penyimpanan diblokir */ }
}
// Isi localStorage bisa usang atau rusak: hanya terima yang masih ada di data.
function load() {
  try {
    const p = JSON.parse(localStorage.getItem('progress'));
    if (!CHAPTERS[p.c]?.slides?.[p.i]) return null;
    p.met.filter((key) => Object.hasOwn(GLOSSARY, key)).forEach((key) => met.add(key));
    p.opened.forEach((name) => opened.add(name));
    return p;
  } catch { return null; }
}
function showInfo(items, picked, pick) {
  const nodes = [];
  if (picked !== null) {
    const item = items[picked];
    opened.add(item.id);
    save();
    const card = el('article', '', 'profile');
    const facts = el('dl');
    item.facts.forEach(([k, v]) => facts.append(el('dt', k), el('dd', v)));
    card.append(portrait(item), el('h3', item.name), el('p', item.role, 'role'),
      ...item.detail.map((d) => el('p', d)), facts);
    nodes.push(card);
  } else {
    nodes.push(el('p', UI.pickOne));
  }
  nodes.push(el('h3', UI.opened(items.filter((i) => opened.has(i.id)).length, items.length)));
  const list = el('div', '', 'picks');
  items.forEach((item, i) => {
    const b = button(`${opened.has(item.id) ? '✔ ' : ''}${item.name}`, () => pick(i), list);
    b.setAttribute('aria-pressed', i === picked);
  });
  $('info').replaceChildren(...nodes, list);
}

// Tombol pilihan; keterangannya tampil di panel Catatan. Item ber-x/y ditaruh di atas canvas.
function choices(items) {
  const pick = (i) => all[i].click();
  const all = items.map((item, i) => {
    const onMap = item.x !== undefined;
    const b = button(item.name, () => {
      all.forEach((o, j) => o.setAttribute('aria-pressed', i === j));
      showInfo(items, i, pick);
      showTab('terms');
      $('panel-terms').scrollTop = 0;
      AUDIO.sfx('button');
      state.picked = i;
    }, $(onMap ? 'hotspots' : 'extra'));
    if (onMap) { b.style.left = item.x / 3.2 + '%'; b.style.top = (item.y + 8) / 1.8 + '%'; }
    return b;
  });
  showInfo(items, null, pick);
}

function toggle([label, undo]) {
  const b = button(label, () => {
    state.actedAt = state.actedAt === null ? t : null;
    b.textContent = state.actedAt === null ? label : undo;
    AUDIO.sfx(state.actedAt === null ? 'restore' : 'shatter');
  }, $('extra'));
}

function quiz(questions, answers) {
  questions.forEach(({ q, options }, n) => {
    const answer = answers[n];
    const p = document.createElement('p');
    p.textContent = q + ' ';
    $('extra').append(p);
    const result = document.createElement('span');
    result.setAttribute('aria-live', 'polite');
    p.append(result);
    options.forEach((o, i) => button(o, () => {
      result.textContent = i === answer ? UI.correct : UI.wrong;
      AUDIO.sfx(i === answer ? 'correct' : 'wrong');
    }, $('extra')));
  });
}

function mood(s) {
  if (s.quiz) return 'quiz';
  if (s.action) return 'ring';
  if (s.choices) return s.choices[0].x === undefined ? 'cast' : 'map';
  return index === 0 ? 'title' : 'journey';
}

function go(i, c = chapter) {
  const { name, slides } = CHAPTERS[c];
  if (i < 0 || i >= slides.length) return;
  chapter = c;
  index = i;
  enter = t;
  state.picked = state.actedAt = null;
  const s = slides[i];
  $('title').textContent = s.title;
  canvas.setAttribute('aria-label', UI.illustration + s.title);
  $('extra').textContent = $('hotspots').textContent = '';
  $('dialog').scrollTop = 0;
  showNotes(s);
  $('info').replaceChildren();              // profil hanya ada di slide yang punya pilihan
  showTab('terms');
  TABS.forEach((id) => { $('panel-' + id).scrollTop = 0; });
  $('list').scrollTop = 0;
  showText(s.text);
  if (s.choices) choices(s.choices);
  if (s.action) toggle(s.action);
  if (s.quiz) quiz(s.quiz, s.answers);
  AUDIO.theme(mood(s));
  AUDIO.sfx('page');
  $('chapter').textContent = `${c}. ${name}`;
  toc.forEach(({ list, items }, j) => {
    list.hidden = j !== c;
    items.forEach((b, k) => b.setAttribute('aria-current', j === c && k === i ? 'step' : 'false'));
  });
  $('counter').textContent = `${i + 1} / ${slides.length}`;
  $('progress').value = (i + 1) / slides.length;
  $('prev').disabled = i === 0;
  $('next').disabled = i === slides.length - 1;
  save();
}

let toc;
function buildToc() {
  $('chapters').textContent = '';
  toc = CHAPTERS.map(({ name, slides }, c) => {
  const li = document.createElement('li'), list = document.createElement('ol');
  button(`${c}. ${name}${slides ? '' : UI.soon}`, () => go(0, c), li).disabled = !slides;
  const items = (slides || []).map((s, i) => {
    const row = document.createElement('li');
    list.append(row);
    return button(s.title, () => go(i, c), row);
  });
  li.append(list);
  $('chapters').append(li);
  return { list, items };
  });
}

/* ---------- Suara: mati sampai dinyalakan, pilihan diingat ---------- */
let sound = false;
try { sound = localStorage.getItem('sound') === 'on'; } catch { /* penyimpanan diblokir */ }
const showSound = () => { $('sound').textContent = UI.sound(sound); };
$('sound').onclick = () => {
  sound = !sound;
  AUDIO.set(sound);
  showSound();
  try { localStorage.setItem('sound', sound ? 'on' : 'off'); } catch { /* penyimpanan diblokir */ }
};
// Pilihan "nyala" dari kunjungan lalu tetap butuh satu klik/tombol sebelum browser mengizinkan suara.
['click', 'keydown'].forEach((type) => addEventListener(type, () => { if (sound) AUDIO.set(true); }, true));
document.addEventListener('visibilitychange', () => AUDIO.hidden(document.hidden));

/* ---------- Bahasa ---------- */
function useLang(code) {
  setLang(code);
  document.documentElement.lang = code;
  document.title = UI.docTitle;
  [['data-i18n', 'textContent'], ['data-i18n-label', 'ariaLabel'], ['data-i18n-placeholder', 'placeholder']].forEach(([attr, prop]) => {
    document.querySelectorAll(`[${attr}]`).forEach((node) => { node[prop] = UI[node.getAttribute(attr)]; });
  });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === code));
  showSound();
  buildToc();
}
let preferred = navigator.language.startsWith('id') ? 'id' : 'en';
try { preferred = localStorage.getItem('lang') || preferred; } catch { /* penyimpanan diblokir */ }
useLang(Object.hasOwn(LANGS, preferred) ? preferred : 'id');

$('prev').onclick = () => go(index - 1);
$('next').onclick = () => go(index + 1);
$('dialog').addEventListener('click', finishTyping);
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input, select') || $('start').open) return;
  if (e.key === 'ArrowRight') go(index + 1);
  if (e.key === 'ArrowLeft') go(index - 1);
});
let touchX = null;
$('stage').addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
$('stage').addEventListener('touchend', (e) => {
  const d = e.changedTouches[0].clientX - touchX;
  if (Math.abs(d) > 50) go(index + (d < 0 ? 1 : -1));
});

const saved = load();
go(saved?.i ?? 0, saved?.c ?? 0);
requestAnimationFrame(frame);
