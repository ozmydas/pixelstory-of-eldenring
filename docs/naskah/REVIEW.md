# Review Naskah Chapter 0-8

Diperiksa 30 Desember 2026. Temuan untuk Chapter 1-8 kemudian diterapkan ke naskah; status ada di tiap butir. Kode tidak diubah.

**Cara membaca.** Tingkat: **Tinggi** = salah, bertentangan, atau spoiler bocor; **Sedang** = menyesatkan atau penanda kepastian keliru; **Rendah** = kejelasan bahasa. Keyakinan: tinggi / sedang / rendah.
Sumber utama adalah wiki.gg, dibaca lewat ringkasan alat, bukan teks mentah. Banyak temuan karena itu bersandar pada satu wiki. "Internal" = masalah di dalam naskah sendiri, tidak perlu sumber luar.

## Ringkasan

- Garis besar cerita benar. **Tidak ada jawaban kuis bertanda (benar) yang salah.**
- Yang paling perlu diperbaiki: asal Marika (Ch 2 vs 8), peran Rykard (Ch 3), alasan Malenia melawan Radahn (Ch 4), Miquella disebut "adik" (Ch 4), dan beberapa spoiler yang belum dibungkus.
- Tidak ditemukan salinan panjang dari sumber. Tiga kalimat terlalu dekat dengan teks game (lihat bagian "Kedekatan teks").

## Chapter 0 (`js/lang/id.js`)

Perubahan di sini perlu disamakan di `js/lang/en.js`.

1. **Sedang. Slide 4, profil Elden Lord**
   - **Status: Dilewati: berada di js/, sedang dikerjakan agen lain.**
   - Teks: "Yang pertama adalah Godfrey"
   - Masalah: bertentangan dengan Ch 1 slide 3; Placidusax memegang gelar itu sebelum zaman Erdtree.
   - Usulan: "Di zaman Erdtree, yang pertama adalah Godfrey, seorang pejuang penakluk."
   - Sumber: https://eldenring.wiki.gg/wiki/Placidusax , https://eldenring.wiki.gg/wiki/Hoarah_Loux . Keyakinan: tinggi.
2. **Sedang. Slide 4, profil Demigod**
   - **Status: Dilewati: berada di js/, sedang dikerjakan agen lain.**
   - Teks: "masing-masing memegang pecahannya dan saling berperang", dengan Ranni sebagai contoh dan fakta "Memegang = Great Rune"
   - Masalah: terlalu umum. Ranni membuang miliknya, dan Godwyn sudah mati sebelum Ring pecah.
   - Usulan: "Setelah Elden Ring pecah, sebagian besar dari mereka mendapat pecahannya, lalu saling berperang."
   - Sumber: https://eldenring.wiki.gg/wiki/Great_Runes , https://eldenring.wiki.gg/wiki/Ranni . Keyakinan: tinggi.
3. **Rendah. Profil Caelid dan Tarnished, "Dibahas di"**
   - **Status: Dilewati: berada di js/, sedang dikerjakan agen lain.**
   - Masalah: Caelid juga muncul di Ch 5; asal Tarnished ada di Ch 2 dan panggilannya di Ch 4.
   - Usulan: Caelid "Chapter 4 dan 5"; Tarnished "Chapter 2, lalu 4 sampai 7". Internal. Keyakinan: tinggi.

## Chapter 1: Sebelum Zaman Emas

1. **Sedang. Slide 5, Eternal Cities**
   - **Status: Diterapkan.**
   - Teks: "Satu kota tanpa nama ditafsirkan hancur oleh makhluk dari bintang. [?]"
   - Masalah: dua hal tercampur. Bahwa makhluk itu (Astel) menghancurkan sebuah Eternal City dinyatakan oleh item. Yang ditafsirkan hanya kota mana.
   - Usulan: "Makhluk dari bintang pernah menghancurkan salah satu kota mereka. Kemungkinan besar itu kota tanpa nama yang kini tinggal puing. [?]"
   - Sumber: https://eldenring.wiki.gg/wiki/Astel,_Naturalborn_of_the_Void , https://eldenring.wiki.gg/wiki/Eternal_Cities . Keyakinan: tinggi.
2. **Sedang. Slide 4, glosarium Elden Beast** (juga Ch 6 slide 6)
   - **Status: Diterapkan (Ch 1 dan Ch 6 slide 6).**
   - Teks: "wujud hidup dari Elden Ring"
   - Masalah: sumber menyebutnya perwujudan konsep keteraturan, yang kelak dikaitkan dengan terbentuknya Elden Ring.
   - Usulan: "||Elden Beast: makhluk kosmik pelayan Greater Will, perwujudan keteraturan yang kelak menjadi Elden Ring.||"
   - Sumber: https://eldenring.wiki.gg/wiki/Elden_Beast . Keyakinan: sedang.
3. **Rendah. Slide 5, Gloam-Eyed Queen**
   - **Status: Diterapkan.**
   - Teks: "Maliketh... mengalahkan kaumnya"
   - Masalah: sumber menyebut ia dan pengikutnya sama-sama dikalahkan. Hanya nasib sesudahnya yang tidak diketahui.
   - Usulan: "||Maliketh, pelayan Marika, mengalahkan ia dan pengikutnya.|| Nasibnya setelah itu tidak diketahui. [?]"
   - Sumber: https://eldenring.wiki.gg/wiki/Gloam-eyed_Queen . Keyakinan: tinggi.
4. **Rendah. Slide 2**
   - **Status: Diterapkan.**
   - Teks: "Hubungan persisnya masih ditafsirkan. [?]"
   - Masalah: terlalu ragu. Crucible sebagai asal Erdtree cukup jelas; prosesnya yang tidak.
   - Usulan: "Crucible adalah wujud awal Erdtree. Bagaimana ia berubah menjadi pohon tidak dijelaskan. [?]"
   - Sumber: https://eldenring.wiki.gg/wiki/Crucible . Keyakinan: tinggi.
5. **Rendah. Slide 5, istilah**
   - **Status: Diterapkan.**
   - Masalah: "Empyrean" didefinisikan tetapi tidak dipakai di teks, padahal penting mulai Ch 2.
   - Usulan: "Ia seorang {Empyrean|empyrean}, yaitu calon dewa, dan pemimpin kaum Godskin". Internal. Keyakinan: tinggi.

## Chapter 2: Ratu Marika

1. **Tinggi. Slide 1 dan glosarium Numen, bertentangan dengan Ch 8 slide 2**
   - **Status: Diterapkan (Ch 2 dan Ch 8).**
   - Teks: "kaum Numen, orang berumur panjang dari luar Lands Between" vs. "Marika berasal dari desa kecil kaum shaman" di Land of Shadow
   - Masalah: pembaca akan bingung. Hubungan Numen dan shaman hanya disimpulkan komunitas, tidak dijelaskan game.
   - Usulan Ch 2: "Marika disebut berasal dari kaum {Numen|numen}, yang konon datang dari luar Lands Between." Tambahkan di Ch 8: "Kaum shaman ditafsirkan sebagai bagian dari Numen yang disebut di Chapter 2. Game tidak menjelaskan hubungannya. [?]"
   - Sumber: https://eldenring.wiki.gg/wiki/Numen , https://eldenring.wiki.gg/wiki/Shaman_Village . Keyakinan: tinggi untuk pertentangannya, sedang untuk penjelasannya.
2. **Sedang. Slide 3, urutan**
   - **Status: Diterapkan.**
   - Masalah: penyegelan kematian muncul setelah perang raksasa tanpa tanda [?], padahal bagian akhir file mengakui urutannya tidak pasti. Wiki menaruhnya di sekitar berdirinya Golden Order, setelah Gloam-Eyed Queen kalah.
   - Usulan, tambah di Lebih dalam: "Urutannya dengan perang raksasa tidak pasti. Penyegelan ini menjadi dasar Golden Order, jadi mungkin terjadi lebih dulu. [?]"
   - Sumber: https://eldenring.wiki.gg/wiki/Marika , https://eldenring.wiki.gg/wiki/Gloam-eyed_Queen . Keyakinan: sedang.
3. **Sedang. Slide 6, cara rahasia terungkap**
   - **Status: Diterapkan.**
   - Teks: "dengan bantuan penelitian seorang tokoh bernama Goldmask"
   - Masalah: terbalik. Tarnished yang membuka rahasia patung dengan mantra Law of Regression; Goldmask buntu dan baru paham setelah diberi tahu.
   - Usulan: "||Rahasia ini tersimpan di patung Radagon di Leyndell dan terbuka lewat mantra khusus. Jawabannya dibutuhkan Goldmask, tokoh yang meneliti Golden Order.||" Tombol "Putar patung" lebih tepat "Ucapkan mantra".
   - Sumber: https://eldenring.wiki.gg/wiki/Goldmask , https://eldenring.wiki.gg/wiki/Radagon , https://www.pcgamer.com/elden-ring-brother-corhyn-quest-goldmask-location . Keyakinan: tinggi.
4. **Rendah. Slide 5, silsilah**
   - **Status: Diterapkan.**
   - Masalah: Messmer (Ch 8) dan kemungkinan Melina tidak ada, sehingga silsilah tampak lengkap padahal tidak.
   - Usulan, catatan kecil: "Silsilah ini belum lengkap. ||Ada anak lain yang baru muncul di Chapter 8.||"
   - Sumber: https://eldenring.wiki.gg/wiki/Marika . Keyakinan: tinggi.
5. **Rendah. Slide 4**
   - **Status: Diterapkan.**
   - Teks: "Perang itu berakhir tidak terduga"
   - Masalah: sumber menyebut dua perang tanpa pemenang.
   - Usulan: "Dua kali berperang, tidak ada yang menang. Akhirnya mereka justru menikah."
   - Sumber: https://eldenring.wiki.gg/wiki/Radagon . Keyakinan: tinggi.

## Chapter 3: Malam Pisau Hitam

1. **Tinggi. Slide 5, Rykard**
   - **Status: Diterapkan.**
   - Teks: "Dicurigai membantu"; "Ada petunjuk hubungan rahasia... [?]"; Status = Ditafsirkan
   - Masalah: terlalu lemah. Item Blasphemous Claw menyatakan Ranni memberinya benda untuk menghadapi Maliketh pada malam rencana itu. Seberapa jauh ia ikut merancang tetap tidak jelas.
   - Usulan: role "||Sekutu Ranni||"; detail "||Ranni memberinya benda bertenaga Destined Death sebagai senjata cadangan melawan Maliketh.|| Seberapa besar perannya tidak dijelaskan. [?]"; Status = "||Terlibat, peran persisnya tidak jelas||"
   - Sumber: https://eldenring.wiki.gg/wiki/Blasphemous_Claw , https://eldenring.wiki.gg/wiki/Rykard . Keyakinan: tinggi.
2. **Sedang. Slide 5, Para pembunuh**
   - **Status: Diterapkan.**
   - Teks: "konon berasal dari kaum Numen"
   - Masalah: sudah benar memakai "konon", tetapi ada sumber lain yang mengaitkan mereka dengan Eternal City.
   - Usulan, tambah: "Ada juga petunjuk yang mengaitkan mereka dengan Eternal Cities. [?]"
   - Sumber: https://eldenring.wiki.gg/wiki/Numen . Keyakinan: sedang.
3. **Rendah. Slide 3**
   - **Status: Diterapkan.**
   - Teks: "Tubuhnya dimakamkan di akar Erdtree, tetapi tidak pernah benar-benar mati."
   - Masalah: subjek kabur, bisa terbaca Godwyn masih hidup.
   - Usulan: "Jiwanya hilang, tetapi tubuhnya tetap hidup setelah dimakamkan di akar Erdtree."
   - Sumber: https://eldenring.wiki.gg/wiki/Godwyn . Keyakinan: tinggi.
4. **Rendah. Slide 3**
   - **Status: Diterapkan.**
   - Teks: "Pada malam dingin"
   - Masalah: sumber menggambarkan malam musim dingin yang berkabut. Usulan: "Pada suatu malam berkabut di musim dingin".
   - Sumber: https://eldenring.wiki.gg/wiki/Godwyn . Keyakinan: sedang.

## Chapter 4: The Shattering

1. **Tinggi. Slide 6, judul**
   - **Status: Diterapkan.**
   - Teks: "Adik yang hilang"
   - Masalah: Miquella adalah kembaran yang lebih tua dari Malenia.
   - Usulan: "Saudara yang hilang, dan panggilan pulang"
   - Sumber: https://eldenring.wiki.gg/wiki/Miquella , https://eldenring.wiki.gg/wiki/Malenia . Keyakinan: tinggi.
2. **Tinggi. Slide 5, alasan pertarungan**
   - **Status: Diterapkan (Ch 4 slide 5 dan Ch 8 slide 7).**
   - Teks: "Chapter 8 memberi petunjuk: ada janji yang melibatkan Miquella. [?]"
   - Masalah: petunjuknya lebih kuat, tetapi Ch 8 sama sekali tidak menyebut Malenia, jadi janji naskah ini tidak ditepati. Keterangan zirah muda Radahn di DLC mengaitkan mekarnya Malenia di Aeonia dengan pesan bahwa Miquella menunggunya sebagai pendamping.
   - Usulan, tambah di Ch 8 slide 7: "||Zirah lama Radahn mengungkap bisikan di Aeonia: Miquella menunggunya sebagai pendamping. Karena itu, serangan Malenia ditafsirkan sebagai bagian dari rencana Miquella. [?]||"
   - Sumber: https://eldenring.wiki.gg/wiki/Young_Lion's_Armor , https://malaysia.news.yahoo.com/elden-ring-dlc-radahn-alive-202541708.html (hanya kutipan hasil pencarian). Keyakinan: tinggi untuk petunjuknya, sedang untuk tafsirnya. Siapa yang berbisik dibaca berbeda oleh sumber.
3. **Sedang. Slide 2, hukuman**
   - **Status: Diterapkan.**
   - Masalah: Radagon ikut terkurung karena satu tubuh dengan Marika. Tanpa ini, kemunculannya di Ch 6 terasa tiba-tiba.
   - Usulan, tambah: "||Radagon ikut terkurung, karena keduanya satu tubuh.||"
   - Sumber: https://eldenring.wiki.gg/wiki/Radagon . Keyakinan: tinggi.
4. **Sedang. Slide 4, pengepungan**
   - **Status: Diterapkan, dengan "konon" dan [?] karena hanya satu sumber.**
   - Teks: "Siapa saja penyerang ibu kota tidak sepenuhnya jelas. [?]"
   - Masalah: ada dua pertahanan ibu kota. Penyerang pertama memang tidak jelas; pada yang kedua, wiki menyebut Morgott menghadapi Radahn.
   - Usulan: "Ibu kota diserang dua kali. Penyerang pertama tidak jelas [?], sedangkan yang kedua melibatkan pasukan Radahn."
   - Sumber: https://eldenring.wiki.gg/wiki/The_Shattering . Keyakinan: sedang; halaman Radahn tidak menyebutnya.
5. **Rendah. Slide 3, Great Rune dan sifat pemegangnya**
   - **Status: Diterapkan.**
   - Status: **terkonfirmasi**, boleh dihapus dari daftar "Belum bisa dipastikan".
   - Sumber: https://eldenring.wiki.gg/wiki/Great_Runes , https://eldenring.wiki.gg/wiki/The_Shattering . Keyakinan: tinggi.
6. **Rendah. Slide 3, Catatan**
   - **Status: Diterapkan.**
   - Masalah: letaknya di luar format, jadi mudah hilang saat dipindah ke aplikasi, dan nasib Ranni serta Rennala tidak disensor.
   - Usulan: jadikan "Lebih dalam" dan bungkus "||Ranni membuang miliknya||". Internal. Keyakinan: tinggi.

## Chapter 5: Kembalinya Tarnished

1. **Sedang. Slide 3**
   - **Status: Diterapkan.**
   - Teks: "hanya bisa dicapai lewat Grace"
   - Masalah: kurang tepat bagi pemula. Melina harus mengundang dulu, lalu pemain berpindah lewat peta.
   - Usulan: "Letaknya di luar Lands Between. Melina yang pertama kali mengajakmu ke sana; setelah itu kamu bisa berpindah lewat peta."
   - Sumber: https://eldenring.wiki.gg/wiki/Roundtable_Hold . Keyakinan: tinggi.
2. **Sedang. Slide 3**
   - **Status: Diterapkan.**
   - Teks: "Di sini bertarung dilarang"
   - Masalah: ada pengecualian; Mad Tongue Alberich menyerang di salah satu bagiannya. Aturannya sendiri tidak ada di halaman yang dibaca.
   - Usulan: "Di sini orang seharusnya tidak bertarung". Sumber: sama. Keyakinan: sedang.
3. **Rendah. Slide 2, pilihan "Tanya dulu"**
   - **Status: Diterapkan.**
   - Masalah: tampak seolah Melina langsung menjelaskan dirinya. Sebenarnya ia membuka ceritanya bertahap.
   - Usulan: "Belakangan ia mengaku lupa tujuan yang dulu diberikan ibunya."
   - Sumber: https://eldenring.wiki.gg/wiki/Melina . Keyakinan: sedang.
4. **Rendah. Slide 6**
   - **Status: Diterapkan, dengan [?] karena keyakinan rendah.**
   - Teks: "Duri menghalangi pintunya"
   - Masalah: asal duri tidak dijelaskan, padahal pemula pasti bertanya. Hasil pencarian menyebut duri tumbuh saat Ring pecah.
   - Usulan, tambah: "Konon duri itu tumbuh sejak Elden Ring pecah."
   - Sumber: https://eldenring.fandom.com/wiki/Impenetrable_Thorns (hanya ringkasan pencarian; halaman tidak bisa dibuka). Keyakinan: rendah.

## Chapter 6: Membakar Erdtree

1. **Sedang. Slide 2, Fire Giant**
   - **Status: Diterapkan.**
   - Teks: "Identitas dewa itu tidak dijelaskan. [?]"
   - Masalah: game memberinya sebutan, Fell God, dan Marika konon sudah menjatuhkannya.
   - Usulan: "||Kaum raksasa meminjam kekuatan Fell God, dewa yang konon sudah dikalahkan Marika. Asal-usulnya tidak jelas. [?]||"
   - Sumber: https://eldenring.wiki.gg/wiki/Fire_Giant . Keyakinan: tinggi.
2. **Sedang. Slide 3, api gila**
   - **Status: Diterapkan sebagian: syarat jarum ditambahkan; urutan api gila setelah Melina dilewati karena belum dipastikan.**
   - Masalah: naskah tidak menyebut bahwa pilihan ini tetap bisa diambil setelah Melina berkorban, dan bahwa jarumnya butuh kisah Millicent serta mengalahkan Malenia. "Pembatal = Jarum Miquella" terkesan mudah.
   - Usulan fakta: "||Pembatal = Jarum Miquella, hadiah dari rangkaian kisah sampingan yang panjang||"
   - Sumber: https://eldenring.wiki.gg/wiki/Miquella's_Needle , https://eldenring.wiki.gg/wiki/Endings . Keyakinan: tinggi untuk jarum, sedang untuk urutannya.
3. **Rendah. Slide 4, duri**
   - **Status: Tidak perlu: urutan naskah sudah sesuai.**
   - Status: urutan naskah (api dulu, lalu Destined Death) **sesuai** dengan wiki.gg. Peran persis api tetap kurang jelas; tambahkan [?] bila ingin aman.
   - Sumber: https://eldenring.wiki.gg/wiki/Maliketh . Keyakinan: sedang.
4. **Rendah. Slide 4, "di luar waktu"**
   - **Status: Diterapkan.**
   - Status: **terkonfirmasi** untuk tempat Placidusax, yaitu pusat badai di luar waktu. Untuk seluruh kota belum tentu.
   - Usulan judul: "Kota di tengah badai". Sumber: https://eldenring.wiki.gg/wiki/Placidusax . Keyakinan: sedang.
5. **Rendah. Slide 5, Gideon**
   - **Status: Diterapkan.**
   - Teks: "Motif = Putus asa, sebagian ditafsirkan [?]"
   - Masalah: keyakinannya tentang kehendak Marika ia ucapkan sendiri; yang ditafsirkan hanya kata "putus asa". Usulan: "Motif = Yakin takhta mustahil diraih".
   - Sumber: https://eldenring.wiki.gg/wiki/Gideon_Ofnir . Keyakinan: tinggi.

"Saudara tiri Marika" untuk Maliketh **terkonfirmasi**: https://eldenring.wiki.gg/wiki/Maliketh . Keyakinan: tinggi.

## Chapter 7: Enam Ending

1. **Sedang. Slide 4, spoiler**
   - **Status: Diterapkan.**
   - Teks: "Ending Ranni dipilih lewat tanda panggilannya setelah pertarungan terakhir." (tidak disensor)
   - Usulan: bungkus seluruh kalimat dengan ||...||. Internal. Keyakinan: tinggi.
2. **Sedang. Slide 1, spoiler**
   - **Status: Diterapkan.**
   - Teks: "Satu meninggalkannya. Satu membakar semuanya."
   - Masalah: isi ending bocor sebelum pembaca membuka pintunya di slide 2.
   - Usulan: "Empat ending memperbaiki Elden Ring. ||Satu meninggalkannya, satu membakar semuanya.||" Internal. Keyakinan: tinggi.
3. **Sedang. Slide 2, Age of the Duskborn**
   - **Status: Diterapkan.**
   - Teks: "Mereka yang hidup dalam kematian tidak lagi diburu."
   - Masalah: ini akibat yang masuk akal, tetapi tidak ada di halaman yang dibaca.
   - Usulan: "||Orang mati yang bangkit ditafsirkan mendapat tempat di dunia baru. [?]||"
   - Sumber: https://eldenring.wiki.gg/wiki/Endings . Keyakinan: sedang.
4. **Rendah. Slide 2, Age of the Stars**
   - **Status: Diterapkan.**
   - Masalah: terjemahan Inggris dialog ending ini diperdebatkan penggemar.
   - Usulan, tambah: "Terjemahan dialognya diperdebatkan, jadi maknanya bisa dibaca berbeda. [?]"
   - Sumber: https://eldenring.wiki.gg/wiki/Endings . Keyakinan: tinggi.
5. **Rendah. Slide 2, Age of Order**
   - **Status: Diterapkan.**
   - Teks: "dewa yang plin-plan". Terlalu santai dibanding nada lain. Usulan: "dewa yang mudah berubah pikiran". Isinya sesuai: https://eldenring.wiki.gg/wiki/Goldmask . Keyakinan: tinggi.

Jumlah ending, tiga Mending Rune, syarat, dan sumpah Melina sesuai sumber. Kuis 1 aman, tetapi lihat catatan di bagian akhir.

## Chapter 8: Shadow of the Erdtree

1. **Tinggi. Slide 4, permintaan St. Trina**
   - **Status: Diterapkan.**
   - Teks: "Trina memintamu menghentikan Miquella dan mengampuninya"
   - Masalah: terlalu halus. Ia meminta Miquella dibunuh, sebagai bentuk belas kasihan.
   - Usulan: "||Trina meminta hal yang berat: bunuh Miquella sebagai bentuk ampunan, karena menjadi dewa akan memenjarakannya.||"
   - Sumber: https://eldenring.wiki.gg/wiki/Miquella . Keyakinan: tinggi.
2. **Tinggi. Spoiler belum disensor**
   - **Status: Diterapkan.**
   - Slide 5: "Para pengikut Miquella rukun karena terkena pesonanya."
   - Slide 7, kuis 3: "Apakah persetujuan Radahn terbukti?" membocorkan kembalinya Radahn.
   - Slide 1, glosarium: "bisa membuat orang mencintainya".
   - Usulan: bungkus ketiganya dengan ||...||; untuk slide 5 mulai dengan "Para pengikut Miquella tampak rukun. ||Ternyata itu karena pesonanya...||" Internal. Keyakinan: tinggi.
3. **Tinggi. Slide 2, asal Marika**: lihat Ch 2 nomor 1. Tambahkan kalimat penghubung Numen dan shaman.
   - **Status: Diterapkan.**
4. **Sedang. Slide 3, pasukan Messmer**
   - **Status: Diterapkan.**
   - Teks: "Mereka menjalankan perintah ratu, lalu ditinggalkan dan dilupakan."
   - Masalah: kurang lengkap. Sebagian kesatrianya memberontak setelah mengetahui ular di dalam dirinya.
   - Usulan: "||Mereka menjalankan perintah ratu, lalu ditinggalkan. Sebagian memberontak setelah tahu rahasia Messmer.||"
   - Sumber: https://eldenring.wiki.gg/wiki/Messmer . Keyakinan: sedang.
5. **Sedang. Slide 6, kebisuan Greater Will**
   - **Status: Diterapkan.**
   - Teks: dua butir bertanda [?] tanpa menyebut dari mana gagasan itu berasal
   - Masalah: gagasan ini datang dari Ymir, tokoh yang punya kepentingan sendiri.
   - Usulan: "||Menurut Ymir, Two Fingers membimbing Marika tanpa pesan asli dari Greater Will. Ia punya kepentingan sendiri, jadi kesaksiannya perlu diragukan. [?]||"
   - Sumber: https://eldenring.wiki.gg/wiki/Metyr . Keyakinan: tinggi.
6. **Sedang. Slide 5, Great Rune**
   - **Status: Diterapkan.**
   - Teks: "Saat Great Rune-nya hancur"
   - Masalah: terdengar seperti kecelakaan, padahal Miquella sendiri yang membuangnya.
   - Usulan: "||Saat Miquella membuang Great Rune miliknya, pesona itu hilang dan persahabatan mereka retak.||"
   - Sumber: https://eldenring.wiki.gg/wiki/Miquella , https://eldenring.wiki.gg/wiki/Great_Runes . Keyakinan: tinggi.
7. **Rendah. Catatan pembuka**
   - **Status: Tidak perlu: hanya konfirmasi.**
   - Status: **didukung**. Miyazaki menyebut DLC berada di garis waktu yang sama dengan cerita utama dan berdiri sendiri. Sumber: https://eldenring.wiki.gg/wiki/Interviews . Keyakinan: sedang (terjemahan mesin).
8. **Rendah. Slide 7, linimasa**
   - **Status: Diterapkan.**
   - Masalah: "kematian dikunci" (Ch 2) tidak ada, padahal menjadi sebab langkah 5.
   - Usulan: ubah langkah 3 menjadi "Zaman Erdtree: kematian dikunci, perang raksasa, ||perang api Messmer|| (urutan tidak pasti [?])". Internal. Keyakinan: tinggi.

## Kedekatan teks

**Status: ketiganya diterapkan.** Ketiganya pendek, tetapi sebaiknya ditulis ulang karena mengikuti susunan teks game.

- **Ch 2, glosarium Numen** ("berumur panjang... jarang melahirkan"). Usulan: "Numen: kaum asal Marika. Umur mereka panjang dan jumlahnya sedikit."
- **Ch 6 slide 3** ("hidup, betapapun menyakitkan, tetap layak dijaga"). Usulan: "||Ia memintamu berhenti, karena menurutnya kelahiran dan kehidupan patut dipertahankan.||"
- **Ch 1 slide 2** ("pernah dianggap tanda suci"). Usulan: "Dulu, orang bertanduk atau berekor justru dihormati."

Penilaian ini berdasarkan ringkasan sumber, bukan pembandingan kata demi kata. Keyakinan: sedang.

## Belum bisa dipastikan

- **"Tidak ada ending resmi".** Tidak ditemukan pernyataan pengembang yang mendukung atau membantah. Lebih aman: "Game tidak menunjuk satu pun sebagai ending resmi." **Status: diterapkan di Ch 7 slide 1.**
- Kapan dan bagaimana duri Erdtree muncul: halaman Fandom tidak bisa dibuka.
- Aturan larangan bertarung di Roundtable Hold: tidak ada di halaman yang dibaca.
- Alasan Radahn mempelajari sihir gravitasi demi kudanya: halaman wiki.gg yang dibaca tidak menyebutnya, jadi biarkan "konon".
- Hubungan Numen dengan shaman, Melina dengan Messmer, dan keterlibatan Marika di Malam Pisau Hitam: tetap teori.
- Persetujuan Radahn atas janji Miquella: tidak dijelaskan.
- Great Rune milik Rennala: tidak muncul di ringkasan halaman Great Runes; hanya telur pemberian Radagon yang terkonfirmasi.
- Fextralife tidak dibuka ulang, sehingga klaim yang hanya bersumber dari sana belum dicek silang.
