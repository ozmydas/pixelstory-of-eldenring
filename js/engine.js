const $ = (id) => document.getElementById(id);

let chapter = 0;
let index = 0;
let enter = 0;                                   // frame saat slide dibuka
const state = { picked: null, actedAt: null };   // dibaca oleh scene
const opened = new Set();                        // profil dan chapter spoiler yang sudah dibuka
let ending = null;                               // id ending pilihan pembaca

// Chapter dengan gate (nyaris seluruhnya spoiler) tertutup satu peringatan sampai pembaca setuju.
const locked = () => Boolean(CHAPTERS[chapter].gate) && !opened.has('chapter' + chapter);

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
  (locked() ? CHAPTERS[chapter].gate : CHAPTERS[chapter].slides[index].scene)(state);
  $('hotspots').hidden = !!state.under; // peta sudah diganti gambar bawah tanah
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

// Teks dengan {istilah} yang bisa diklik. addText menentukan cara hurufnya ditempel.
function linked(parent, text, addText = (node, str) => node.append(str)) {
  text.split(/(\{[^}]+\})/).forEach((part) => {
    if (part[0] !== '{') return addText(parent, part);
    const [label, key = label] = part.slice(1, -1).split('|');
    const b = document.createElement('a');
    b.href = '#' + noteId(key);
    b.className = 'term';
    b.onclick = (e) => { e.preventDefault(); openNote(key); };
    parent.append(b);
    b.setAttribute('aria-label', label);
    addText(b, label);
  });
}

function showText(text) {
  const p = $('text');
  p.textContent = '';
  const chars = [];
  const addChars = (parent, str) => [...str].forEach((c) => {
    const s = document.createElement('span');
    s.textContent = c;
    if (!reduced) s.className = 'hide';
    parent.append(s);
    chars.push(s);
  });
  // Spoiler yang dibuka langsung tampil: kliknya sampai ke #dialog dan memanggil finishTyping.
  rich(p, text, (node, str) => linked(node, str, addChars));
  clearInterval(typing);
  let i = 0;
  typing = setInterval(() => {
    if (i >= chars.length) return clearInterval(typing);
    if (i % 18 === 0 && !reduced) AUDIO.sfx('blip');
    for (let n = 0; n < 3 && i < chars.length; n++) chars[i++].classList.remove('hide');
  }, 16);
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
  parent.replaceChildren(strong, ' ');
  rich(parent, text);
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

const secret = (key) => GLOSSARY[key].startsWith('||'); // namanya pun spoiler
const splitTerm = (key) => {
  const [name, ...rest] = GLOSSARY[key].split(': ');
  return [name, rest.join(': ')];
};

function card(key, id) {
  const p = document.createElement('p');
  if (id) { p.id = id; p.tabIndex = -1; }
  if (secret(key)) rich(p, GLOSSARY[key]);
  else note(p, ...splitTerm(key));
  return p;
}

// Glosarium = semua istilah yang sudah ditemui, bisa dicari dan diurutkan.
function showGlossary() {
  const q = $('search').value.trim().toLowerCase(), order = $('sort').value;
  // Bagian yang masih disensor tidak ikut dicari.
  const seen = (key) => GLOSSARY[key].split('||').filter((part, i) => i % 2 === 0 || revealed.has(part)).join('');
  const keys = [...met].filter((key) => seen(key).toLowerCase().includes(q));
  if (order !== 'met') keys.sort((a, b) => a.localeCompare(b, LANG) * (order === 'az' ? 1 : -1));
  $('list').replaceChildren(...keys.map((key) => card(key)));
  $('found').textContent = UI.found(keys.length);
}
$('search').oninput = $('sort').onchange = showGlossary;

// "Slide ini" = istilah yang muncul di teks, penjelasan, atau profil slide yang sedang dibuka.
function showNotes({ text, more = [], choices = [] }) {
  const all = [text, ...more, ...choices.flatMap((c) => c.detail)].join(' ');
  const now = new Set([...all.matchAll(/\{(?:[^}|]+\|)?([^}]+)\}/g)].map((m) => m[1].toLowerCase()));
  now.forEach((key) => {
    met.add(key);
    if (CHAPTERS[chapter].gate && secret(key)) revealed.add(GLOSSARY[key].replaceAll('||', '')); // sudah disetujui di gate
  });
  const nodes = [];
  if (more.length) nodes.push(el('h3', UI.deeper), ...more.map((m) => el('p', m)));
  $('dialog').scrollTop = 0;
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
  if (secret(key)) p.querySelector('.spoiler')?.click(); // istilahnya sudah terbaca di teks
  p.classList.add('open');
  p.focus();                                     // sekaligus menggulir panel dan dibaca screen reader
}

// Teks di antara || disensor sampai diklik. Yang belum dibuka tidak ada di halaman sama sekali.
const revealed = new Set();
function rich(node, text, put = linked) {
  text.split('||').forEach((part, i) => {
    if (i % 2 === 0) return put(node, part);
    const span = document.createElement('span');
    node.append(span);
    veil(span, part, () => { span.className = 'revealed'; put(span, part); });
  });
}
function veil(parent, part, show) {
  if (revealed.has(part)) return show();
  const b = button(UI.spoiler, () => { revealed.add(part); b.remove(); show(); }, parent);
  b.className = 'spoiler';
}
// Soal atau tombol yang teksnya ||spoiler||: seluruhnya baru dibuat setelah diklik.
function guard(parent, text, show) {
  const plain = text.replaceAll('||', '');
  if (text.startsWith('||')) veil(parent, plain, () => show(plain));
  else show(plain);
}

const el = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text) rich(node, text);
  if (className) node.className = className;
  return node;
};

function portrait({ sprite, crop, art }) {
  const c = el('canvas', '', 'portrait');
  c.setAttribute('aria-hidden', 'true');
  if (sprite) {
    const rows = SPRITES[sprite][0], g = c.getContext('2d');
    c.width = rows[0].length;
    c.height = rows.length;
    rows.forEach((row, y) => [...row].forEach((ch, x) => { if (PAL[ch]) { g.fillStyle = PAL[ch]; g.fillRect(x, y, 1, 1); } }));
  } else {
    [, , c.width, c.height] = crop;
    (art || CHAPTERS[chapter].slides[index].scene)({ picked: null, actedAt: null }); // pilihan sebelumnya bisa menutupi gambarnya
    c.getContext('2d').drawImage(canvas, ...crop, 0, 0, c.width, c.height);
  }
  return c;
}

function save() {
  try { localStorage.setItem('progress', JSON.stringify({ c: chapter, i: index, met: [...met], opened: [...opened], ending })); } catch { /* penyimpanan diblokir */ }
}
// Isi localStorage bisa usang atau rusak: hanya terima yang masih ada di data.
function load() {
  try {
    const p = JSON.parse(localStorage.getItem('progress'));
    if (!CHAPTERS[p.c]?.slides?.[p.i]) return null;
    p.met.filter((key) => Object.hasOwn(GLOSSARY, key)).forEach((key) => met.add(key));
    p.opened.forEach((name) => opened.add(name));
    ending = p.ending ?? null;                   // progres lama belum punya
    return p;
  } catch { return null; }
}
function showInfo(items, picked, pick) {
  const list = el('div', '', 'picks');
  items.forEach((item, i) => {
    const b = button(`${opened.has(item.id) || i === picked ? '✔ ' : ''}${item.name}`, () => pick(i), list);
    b.setAttribute('aria-pressed', i === picked);
  });
  if (picked !== null) opened.add(items[picked].id);
  $('picks').replaceChildren(el('h3', UI.opened(items.filter((i) => opened.has(i.id)).length, items.length)), list);
  const nodes = [];
  if (picked !== null) {
    const item = items[picked];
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
  $('info').replaceChildren(...nodes);
}

// Tombol pilihan di kotak teks, profilnya di panel Catatan. Item ber-x/y juga punya tombol di atas canvas.
function choices(items) {
  const spots = [];
  const pick = (i) => {
    spots.forEach((o, j) => o.setAttribute('aria-pressed', i === j));
    showInfo(items, i, pick);
    showTab('terms');
    $('panel-terms').scrollTop = 0;
    AUDIO.sfx('button');
    state.picked = i;
  };
  items.forEach((item, i) => {
    if (item.x === undefined) return;
    const b = button(item.name, () => pick(i), $('hotspots'));
    b.style.left = item.x / 3.2 + '%';
    b.style.top = (item.y + 8) / 1.8 + '%';
    spots[i] = b;
  });
  showInfo(items, null, pick);
}

// Peta dua lapis: permukaan (choices) dan bawah tanah (below).
function layers({ choices: above, below }) {
  const b = button(UI.below, () => {
    const down = state.actedAt === null;
    state.actedAt = down ? t : null;
    state.picked = null;
    $('hotspots').textContent = '';
    $('info').replaceChildren();
    choices(down ? below : above);
    b.textContent = down ? UI.surface : UI.below;
    AUDIO.sfx('page');
  }, $('extra'));
}

function toggle([first, undo]) {
  guard($('extra'), first, (label) => {
    const b = button(label, () => {
      state.actedAt = state.actedAt === null ? t : null;
      b.textContent = state.actedAt === null ? label : undo;
      AUDIO.sfx(state.actedAt === null ? 'restore' : 'shatter');
    }, $('extra'));
  });
}

// Satu pilihan tanpa benar-salah; jawabannya diingat bersama progres.
function poll({ ask, reply, poll: items }) {
  $('extra').append(el('p', ask));
  const all = items.map((item) => button(item.name, () => { ending = item.id; save(); AUDIO.sfx('button'); show(); }, $('extra')));
  const answer = el('p');
  answer.setAttribute('aria-live', 'polite');
  $('extra').append(answer);
  const show = () => {
    const n = items.findIndex((item) => item.id === ending);
    all.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    answer.textContent = n < 0 ? '' : reply;
    state.picked = n < 0 ? null : n;
  };
  show();
}

// Semua soal dijawab dulu, baru dikirim; penjelasannya tampil di panel Catatan.
function quiz(questions, answers) {
  $('extra').textContent = '';
  $('info').replaceChildren();
  const picked = questions.map(() => null);
  const rows = [];
  let sent = false;
  const boxes = questions.map(() => {
    const box = el('div', '', 'question');
    $('extra').append(box);
    return box;
  });
  const send = button(UI.submit, () => {
    sent = true;
    send.remove();
    const right = picked.filter((p, n) => p === answers[n]).length;
    rows.forEach((buttons, n) => buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === answers[n]) { b.classList.add('right'); b.textContent = '✔ ' + b.textContent; }
      else if (i === picked[n]) { b.classList.add('miss'); b.textContent = '✘ ' + b.textContent; }
    }));
    const score = el('p', UI.score(right, questions.length), 'score');
    score.setAttribute('role', 'status');
    $('extra').append(score);
    button(UI.retry, () => quiz(questions, answers), $('extra'));
    $('info').replaceChildren(el('h3', UI.explain), ...questions.map(({ options, why }, n) =>
      el('p', `${n + 1}. ${picked[n] === answers[n] ? '✔' : '✘'} ${options[answers[n]]}. ${why}`)));
    showTab('terms');
    $('panel-terms').scrollTop = 0;
    AUDIO.sfx(right === questions.length ? 'correct' : 'wrong');
  }, $('extra'));
  send.disabled = true;
  questions.forEach(({ q, options }, n) => {
    guard(boxes[n], q, (text) => {
      const p = document.createElement('p');
      p.textContent = `${n + 1}. ${text}`;
      boxes[n].append(p);
      rows[n] = options.map((o, i) => button(o, () => {
        if (sent) return;
        picked[n] = i;
        rows[n].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
        send.disabled = picked.includes(null);
        AUDIO.sfx('button');
      }, boxes[n]));
      rows[n].forEach((b) => b.setAttribute('aria-pressed', 'false'));
    });
  });
}

function mood(s) {
  if (s.quiz) return 'quiz';
  if (CHAPTERS[chapter].theme) return CHAPTERS[chapter].theme;
  if (s.action) return 'ring';
  if (s.choices) return s.choices[0].x === undefined ? 'cast' : 'map';
  return index === 0 ? 'title' : 'journey';
}

// Tujuan Lanjut (1) dan Kembali (-1): slide sebelah, atau chapter terdekat yang sudah tersedia.
function beside(step) {
  if (!locked() && CHAPTERS[chapter].slides[index + step]) return [index + step, chapter];
  let c = chapter + step;
  while (CHAPTERS[c] && !CHAPTERS[c].slides) c += step;
  return CHAPTERS[c] && [step > 0 ? 0 : CHAPTERS[c].slides.length - 1, c];
}
const move = (step) => { const to = beside(step); if (to) go(...to); };

function go(i, c = chapter) {
  const { slides } = CHAPTERS[c];
  chapter = c;
  const shut = locked();
  index = shut ? 0 : i;
  enter = t;
  state.picked = state.actedAt = null;
  state.under = false;
  const s = shut ? { title: UI.gateTitle, text: UI.gateText } : slides[i];
  $('title').textContent = s.title;
  canvas.setAttribute('aria-label', UI.illustration + s.title);
  $('extra').textContent = $('hotspots').textContent = '';
  $('dialog').scrollTop = 0;
  showNotes(s);
  $('picks').replaceChildren();
  $('info').replaceChildren();              // profil hanya ada di slide yang punya pilihan
  showTab('terms');
  TABS.forEach((id) => { $('panel-' + id).scrollTop = 0; });
  $('list').scrollTop = 0;
  showText(s.text);
  if (s.choices) choices(s.choices);
  if (s.below) layers(s);
  if (shut) {
    button(UI.gateOpen, () => { opened.add('chapter' + c); go(0); $('next').focus(); }, $('extra'));
  }
  if (s.action) toggle(s.action);
  if (s.poll) poll(s);
  if (s.quiz) quiz(s.quiz, s.answers);
  AUDIO.theme(mood(s));
  AUDIO.sfx('page');
  $('chapter').textContent = `${c}. ${chapterName(c)}`;
  toc.forEach(({ head, list, items }, j) => {
    fillHead(head, j);
    list.hidden = j !== c || shut;
    head.setAttribute('aria-expanded', !list.hidden);
    items.forEach((b, k) => b.setAttribute('aria-current', j === c && k === i ? 'step' : 'false'));
  });
  $('counter').textContent = shut ? '' : `${i + 1} / ${slides.length}`;
  $('progress').value = shut ? 0 : (i + 1) / slides.length;
  [['prev', -1, UI.prevChapter], ['next', 1, UI.nextChapter]].forEach(([id, step, label]) => {
    const to = beside(step);
    $(id).disabled = !to;
    $(id).textContent = to && to[1] !== c ? label(to[1]) : UI[id];
  });
  save();
}

let toc;
// Judul yang disamarkan (mis. Chapter 6) tampil asli setelah chapternya dibuka pembaca.
const chapterName = (c) => (opened.has('chapter' + c) && LANGS[LANG].unveiled[c]) || CHAPTERS[c].name;
// Nomor chapter jadi lencana tersendiri supaya judul panjang tetap rata.
const fillHead = (head, c) => head.replaceChildren(el('span', String(c), 'num'), el('span', chapterName(c) + (CHAPTERS[c].slides ? '' : UI.soon)));

function buildToc() {
  $('chapters').textContent = '';
  toc = CHAPTERS.map(({ slides }, c) => {
  const li = document.createElement('li'), list = document.createElement('ol');
  const head = button('', () => go(0, c), li);
  head.className = 'chap';
  fillHead(head, c);
  head.disabled = !slides;
  const items = (slides || []).map((s, i) => {
    const row = document.createElement('li');
    list.append(row);
    return button(s.title, () => go(i, c), row);
  });
  li.append(list);
  $('chapters').append(li);
  return { head, list, items };
  });
}

/* ---------- Suara: mati sampai dinyalakan, pilihan diingat ---------- */
let volume = 0;
try {
  volume = Number(localStorage.getItem('volume') ?? (localStorage.getItem('sound') === 'on' ? 100 : 0)) || 0;
} catch { /* penyimpanan diblokir */ }
let lastVolume = volume || 70;
const showSound = () => {
  $('volume').value = volume;
  $('volume-label').textContent = UI.sound(volume);
};
function setVolume(v) {
  volume = v;
  if (v) lastVolume = v;
  AUDIO.volume(v / 100);
  AUDIO.set(v > 0);
  showSound();
  try { localStorage.setItem('volume', v); } catch { /* penyimpanan diblokir */ }
}
AUDIO.volume(volume / 100);
$('volume').oninput = (e) => setVolume(Number(e.target.value));
// Pilihan "nyala" dari kunjungan lalu tetap butuh satu klik/tombol sebelum browser mengizinkan suara.
['click', 'keydown'].forEach((type) => addEventListener(type, () => { if (volume) AUDIO.set(true); }, true));
document.addEventListener('visibilitychange', () => AUDIO.hidden(document.hidden));

/* ---------- Tata letak desktop: pilihan pembaca diingat ---------- */
[['toc-toggle', 'no-toc', true], ['notes-wide', 'wide-notes', false]].forEach(([id, name, inverted]) => {
  const apply = (on) => { $('app').classList.toggle(name, on); $(id).setAttribute('aria-pressed', on !== inverted); };
  let on = false;
  try { on = localStorage.getItem(name) === 'on'; } catch { /* penyimpanan diblokir */ }
  apply(on);
  $(id).onclick = () => {
    on = !on;
    apply(on);
    try { localStorage.setItem(name, on ? 'on' : 'off'); } catch { /* penyimpanan diblokir */ }
  };
});

/* ---------- Buka semua spoiler di slide yang sedang tampil (bukan daftar glosarium) ---------- */
const veils = () => $('app').querySelector('#hotspots .spoiler, #dialog .spoiler, #info .spoiler, #slide-notes .spoiler');
$('reveal').onclick = () => {
  for (let b = veils(); b; b = veils()) b.click();
  finishTyping();
};
new MutationObserver(() => { $('reveal').disabled = !veils(); }).observe($('app'), { childList: true, subtree: true });

/* ---------- Ukuran teks bacaan (persen): pilihan diingat ---------- */
let textSize = 100;
try { textSize = Math.min(140, Math.max(85, Number(localStorage.getItem('textsize')) || 100)); } catch { /* penyimpanan diblokir */ }
const showTextSize = () => {
  document.documentElement.style.setProperty('--zoom', textSize / 100);
  $('textsize').value = textSize;
  $('textsize-label').textContent = UI.textSize(textSize);
};
$('textsize').oninput = (e) => {
  textSize = Number(e.target.value);
  showTextSize();
  try { localStorage.setItem('textsize', textSize); } catch { /* penyimpanan diblokir */ }
};

/* ---------- Warna panel: pilihan diingat ---------- */
const themeButtons = [...document.querySelectorAll('[data-theme-pick]')];
function useTheme(name) {
  if (!themeButtons.some((b) => b.dataset.themePick === name)) name = 'erdtree';
  document.documentElement.dataset.theme = name;
  themeButtons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.themePick === name));
}
themeButtons.forEach((b) => {
  b.onclick = () => {
    useTheme(b.dataset.themePick);
    try { localStorage.setItem('theme', b.dataset.themePick); } catch { /* penyimpanan diblokir */ }
  };
});
try { useTheme(localStorage.getItem('theme')); } catch { useTheme(); }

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
  showTextSize();
  buildToc();
}
let preferred = navigator.language.startsWith('id') ? 'id' : 'en';
try { preferred = localStorage.getItem('lang') || preferred; } catch { /* penyimpanan diblokir */ }
useLang(Object.hasOwn(LANGS, preferred) ? preferred : 'id');

$('prev').onclick = () => move(-1);
$('next').onclick = () => move(1);
$('dialog').addEventListener('click', finishTyping);
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input, select') || $('start').open || $('settings').open) return;
  if (e.key === 'ArrowRight') move(1);
  if (e.key === 'ArrowLeft') move(-1);
});
let touchX = null;
$('stage').addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
$('stage').addEventListener('touchend', (e) => {
  const d = e.changedTouches[0].clientX - touchX;
  if (Math.abs(d) > 50) move(d < 0 ? 1 : -1);
});

const saved = load();
go(saved?.i ?? 0, saved?.c ?? 0);
requestAnimationFrame(frame);
