// setLang menempelkan teks satu bahasa ke data chapter. Kunci dan id tidak ikut diterjemahkan.
const LANGS = {};
let LANG, UI, GLOSSARY;

function setLang(code) {
  LANG = code;
  const L = LANGS[code];
  UI = L.ui;
  GLOSSARY = L.glossary;
  CHAPTERS.forEach((chapter, i) => {
    chapter.name = L.chapters[i];
    (chapter.slides || []).forEach((slide, j) => {
      Object.assign(slide, L.content[i].slides[j]);
      [...(slide.choices || []), ...(slide.below || [])].forEach((item) => Object.assign(item, L.content[i].items[item.id]));
    });
  });
}
