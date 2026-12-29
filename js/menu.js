// Start screen. Muncul tiap kunjungan baru; reload di tab yang sama langsung kembali ke slide.
const startScreen = $('start');

function fillMenu() {
  const s = CHAPTERS[chapter].slides[index];
  const begun = chapter > 0 || index > 0 || met.size > 2;
  $('continue').hidden = !begun;
  $('continue').textContent = UI.resume(s.title);
  $('restart').textContent = begun ? UI.restart : UI.start;
  $('start-sound').textContent = $('sound').textContent;
  return begun;
}

function openMenu() {
  const begun = fillMenu();
  startScreen.showModal();
  AUDIO.theme('title');
  (begun ? $('continue') : $('restart')).focus();
}

document.querySelectorAll('[data-lang]').forEach((b) => {
  b.onclick = () => {
    try { localStorage.setItem('lang', b.dataset.lang); } catch { /* penyimpanan diblokir */ }
    useLang(b.dataset.lang);
    go(index);                                    // gambar ulang teks slide
    if (startScreen.open) { fillMenu(); AUDIO.theme('title'); }
  };
});

// Ditutup lewat tombol maupun Esc: ulang slide supaya teks dan musiknya mulai dari awal.
startScreen.addEventListener('close', () => {
  try { sessionStorage.setItem('started', '1'); } catch { /* penyimpanan diblokir */ }
  go(index);
});
$('continue').onclick = () => startScreen.close();
$('restart').onclick = () => {
  met.clear();
  revealed.clear();
  opened.clear();
  chapter = index = 0;
  startScreen.close();
};
$('start-sound').onclick = () => {
  $('sound').click();
  $('start-sound').textContent = $('sound').textContent;
};
$('menu').onclick = openMenu;

let started = false;
try { started = sessionStorage.getItem('started') === '1'; } catch { /* penyimpanan diblokir */ }
if (!started) openMenu();
