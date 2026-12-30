# Pixel Story of Elden Ring

![Pixel art: kesatria di tepi tebing, menghadap dunia luas dan pohon emas raksasa / a knight on a cliff edge, facing a vast world and a giant golden tree](docs/banner.png)

[Bahasa Indonesia](#bahasa-indonesia) · [English](#english)

## Bahasa Indonesia

Slideshow interaktif bergaya RPG 16-bit yang merangkum cerita Elden Ring untuk pemain baru. HTML, CSS, dan JavaScript biasa, tanpa dependensi atau proses build.

Karya penggemar yang tidak resmi. Ilustrasi dan musiknya orisinal. Elden Ring milik FromSoftware / Bandai Namco. Proyek ini dibuat dengan bantuan AI (Claude).

### Menjalankan
```bash
python3 -m http.server 8765 --bind 127.0.0.1
```
Jalankan di folder proyek, lalu buka http://127.0.0.1:8765/. Membuka `index.html` langsung juga dirancang berjalan.

### Fitur
- Start screen, progres tersimpan di browser, dan bahasa Indonesia atau Inggris
- Peta dan tokoh yang bisa diklik, lengkap dengan profil
- Glosarium dengan pencarian dan pengurutan, serta kuis
- Spoiler penting disensor sampai diklik, juga di dalam glosarium. Chapter 6 dan 7 memakai satu peringatan untuk seluruh chapter
- Lanjut di slide terakhir membuka chapter berikutnya, dan Kembali di slide pertama membuka akhir chapter sebelumnya
- Di desktop, daftar cerita bisa disembunyikan dan panel Catatan bisa diperlebar
- Tombol untuk membuka semua spoiler di slide yang sedang dibaca
- Menu pengaturan: bahasa, volume, ukuran teks, tata letak, dan lima warna panel
- Pilih ending favorit di Chapter 7, tersimpan di browser
- Musik dan efek suara 16-bit (mati sampai dinyalakan)

Saat ini **Chapter 0 sampai 8** yang tersedia. Fakta lore sudah dicek sekali ke sumber online (kebanyakan satu wiki), jadi masih mungkin keliru; lihat docs/naskah/REVIEW.md.

## English

An interactive 16-bit RPG style slideshow that recaps the Elden Ring story for new players. Plain HTML, CSS and JavaScript, with no dependencies or build step.

Unofficial fan work. Art and music are original. Elden Ring belongs to FromSoftware / Bandai Namco. This project was made with the help of AI (Claude).

### Running it
```bash
python3 -m http.server 8765 --bind 127.0.0.1
```
Run it in the project folder, then open http://127.0.0.1:8765/. Opening `index.html` directly is also meant to work.

### Features
- Start screen, progress saved in the browser, Indonesian or English
- Clickable map and characters with profiles
- Searchable, sortable glossary and quizzes
- Major spoilers stay hidden until clicked, in the glossary too. Chapters 6 and 7 use one warning for the whole chapter
- Next on the last slide opens the next chapter, and Back on the first slide opens the end of the previous one
- On desktop, hide the story list or widen the Notes panel
- One button reveals every spoiler on the current slide
- Settings menu: language, volume, text size, layout and five panel colours
- Pick your favorite ending in Chapter 7, saved in the browser
- 16-bit music and sound effects (off until you turn them on)

**Chapters 0 to 8** are available so far. Lore facts were checked once against online sources (mostly one wiki), so errors may remain; see docs/naskah/REVIEW.md.

## Struktur / Layout

```
index.html
css/style.css
js/
  engine.js       slide, panel, progres / slides, panels, progress
  menu.js         start screen
  draw.js         helper gambar / drawing helpers
  sprites.js      sprite
  audio.js        musik dan efek / music and effects
  chapters.js     daftar chapter / chapter list
  chapters/       adegan per chapter / scenes per chapter
  i18n.js         pemasang bahasa / language switching
  lang/           semua teks / all text (id.js, en.js; chapter 1+: id-NN.js, en-NN.js)
test/             cek otomatis / checks
docs/PLAN.md      rencana chapter / chapter plan
```

## Menambah chapter / Adding a chapter

1. Buat / create `js/chapters/NN-name.js`, isi / fill `CHAPTERS[NN].slides` (scene, choices, answers) dan / and `CHAPTERS[NN].theme` (tema di / theme in `audio.js`).
2. Buat `js/lang/<bahasa>-NN.js` untuk **setiap** bahasa: `content[NN]` dan istilah baru / create `js/lang/<language>-NN.js` for **every** language: `content[NN]` and new terms.
3. Tambah tag `<script>` semua file itu di `index.html` / add a `<script>` tag for each file.

Format teks / text markup: `{label|glossary key}` istilah / term, `||text||` spoiler. Soal kuis dan tombol pertama `action` juga bisa diawali `||` / quiz questions and the first `action` label can also start with `||`.

Opsional / optional:
- `CHAPTERS[NN].gate = scene`: satu peringatan spoiler untuk seluruh chapter, jadi teksnya tidak perlu `||` / one spoiler warning for the whole chapter, so its text needs no `||`.
- `poll: items` di slide, dengan `ask` dan `reply` di file bahasa: satu pilihan yang diingat / on a slide, with `ask` and `reply` in the language files: one remembered choice.

## Menambah bahasa / Adding a language

Salin / copy `js/lang/en.js` dan / and `js/lang/en-NN.js`, terjemahkan / translate, tambah `<script>` dan tombol `data-lang` di / add a script tag and `data-lang` buttons in `index.html`.

## Cek / Checks
```bash
node test/check.js
node test/check-audio.js
```
