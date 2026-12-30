// Start screen. Muncul tiap kunjungan baru; reload di tab yang sama langsung kembali ke slide.
const startScreen = $('start');

function fillMenu() {
  const begun = chapter > 0 || index > 0 || met.size > 2;
  $('continue').hidden = !begun;
  $('continue').textContent = UI.resume($('title').textContent);
  $('restart').textContent = begun ? UI.restart : UI.start;
  $('start-sound').textContent = $('volume-label').textContent;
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
  ending = null;
  chapter = index = 0;
  startScreen.close();
};
$('start-sound').onclick = () => {
  setVolume(volume ? 0 : lastVolume);
  $('start-sound').textContent = $('volume-label').textContent;
};
$('menu').onclick = () => $('settings').showModal();
$('home').onclick = () => { $('settings').close(); openMenu(); };
// Klik di luar kotak (pada latar dialog) menutupnya.
$('settings').onclick = (e) => { if (e.target === $('settings') && (e.offsetX < 0 || e.offsetY < 0 || e.offsetX > e.target.offsetWidth || e.offsetY > e.target.offsetHeight)) e.target.close(); };

let started = false;
try { started = sessionStorage.getItem('started') === '1'; } catch { /* penyimpanan diblokir */ }
if (!started) openMenu();
