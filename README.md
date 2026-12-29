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
- Spoiler penting disensor sampai diklik
- Musik dan efek suara 16-bit (mati sampai dinyalakan)

Saat ini baru **Chapter 0** yang tersedia. Fakta lore belum diverifikasi ke sumber rujukan.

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
- Major spoilers stay hidden until clicked
- 16-bit music and sound effects (off until you turn them on)

Only **Chapter 0** is available so far. Lore facts have not been verified against a reference source.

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
  lang/           semua teks / all text (id.js, en.js)
test/             cek otomatis / checks
docs/PLAN.md      rencana chapter / chapter plan
```

## Menambah chapter / Adding a chapter

1. Buat / create `js/chapters/NN-name.js`, isi / fill `CHAPTERS[NN].slides` (scene, choices, answers).
2. Tambah teksnya di `content[NN]` pada **setiap** file `js/lang/` / add its text to `content[NN]` in **every** file in `js/lang/`.
3. Tambah tag `<script>` di `index.html` / add a `<script>` tag.

Format teks / text markup: `{label|glossary key}` istilah / term, `||text||` spoiler.

## Menambah bahasa / Adding a language

Salin / copy `js/lang/en.js`, terjemahkan / translate, tambah `<script>` dan tombol `data-lang` di / add a script tag and `data-lang` buttons in `index.html`.

## Cek / Checks
```bash
node test/check.js
node test/check-audio.js
```
