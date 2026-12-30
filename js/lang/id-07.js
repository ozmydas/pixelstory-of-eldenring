// Chapter 7, bahasa 'id'. Dimuat setelah id.js.
Object.assign(LANGS.id.glossary, {
  'mending rune': 'Mending Rune: rune tambahan yang mengubah aturan saat Elden Ring diperbaiki.',
});
LANGS.id.content[7] = {
  items: {
    'Age of Fracture': { name: 'Age of Fracture', role: 'Memperbaiki seadanya', detail: [
      'Kamu menjadi Elden Lord dan menyatukan Ring tanpa tambahan apa pun. Dunia berjalan lagi, dengan bekas retaknya.',
      'Golden Order ditafsirkan kembali kurang lebih seperti dulu. Masalah lamanya, seperti nasib kaum buangan, tampaknya tidak ikut diselesaikan. [?]',
    ], facts: [['Syarat', 'Tidak ada kisah khusus'], ['Nada', 'Bertahan']] },
    'Age of Order': { name: 'Age of Order', role: 'Aturan yang sempurna', detail: [
      'Goldmask adalah Tarnished sekaligus cendekiawan yang nyaris tidak pernah bicara. Muridnya, Brother Corhyn, mencatat pemikirannya. Dialah yang kamu bantu di Chapter 2 soal rahasia Radagon.',
      'Goldmask menilai masalahnya adalah dewa yang mudah berubah pikiran. Rune darinya membuat tatanan yang tidak bisa diganggu kehendak dewa.',
      'Goldmask meninggal setelah menyelesaikan runenya. Kamu mengambilnya dari jasadnya.',
    ], facts: [['Syarat', 'Kisah Goldmask dan Corhyn'], ['Nada', 'Tertib, dingin']] },
    'Age of the Duskborn': { name: 'Age of the Duskborn', role: 'Kematian kembali', detail: [
      'Fia adalah pembela orang mati yang bangkit dari Chapter 3. Ia menyatukan dua belahan tanda kematian, milik Godwyn dan milik Ranni, lalu berbaring di samping jasad Godwyn sampai rune ini lahir.',
      'Rune itu memasukkan kematian lagi ke dalam tatanan. Orang mati yang bangkit ditafsirkan mendapat tempat di dunia baru. [?]',
    ], facts: [['Syarat', 'Kisah Fia'], ['Nada', 'Muram, menerima']] },
    'Blessing of Despair': { name: 'Blessing of Despair', role: 'Semua sama-sama terkutuk', detail: [
      'Dung Eater adalah pembunuh berantai yang dipenjara di bawah ibu kota. Ia menodai mayat korbannya supaya jiwa mereka tidak bisa kembali ke Erdtree dan terkutuk selamanya.',
      'Ia ingin kutukan itu menimpa semua keturunan. Kalau semua terkutuk, tidak ada lagi yang dianggap hina. Runenya lahir dari tubuhnya sendiri, dengan nyawanya sebagai harga.',
    ], facts: [['Syarat', 'Kisah Dung Eater'], ['Nada', 'Kelam']] },
    'Age of the Stars': { name: 'Age of the Stars', role: 'Pergi bersama bulan', detail: [
      'Ranni menggantikan Marika sebagai dewi, mengakhiri Golden Order, dan membawa tatanannya jauh dari dunia. Kamu menjadi pasangannya dan menemaninya dalam perjalanan seribu tahun.',
      'Ranni ingin tatanan itu begitu jauh sampai tidak bisa dilihat, dirasakan, atau diimani. Ini ditafsirkan sebagai kebebasan: orang-orang di Lands Between menentukan jalan sendiri, tanpa diatur Greater Will. [?]',
      'Terjemahan dialognya diperdebatkan, jadi maknanya bisa dibaca berbeda. [?]',
    ], facts: [['Syarat', 'Kisah Ranni'], ['Nada', 'Sunyi, bebas']] },
    'Lord of Frenzied Flame': { name: 'Lord of Frenzied Flame', role: 'Bakar semuanya', detail: [
      'Kamu menjadi penguasa api kegilaan. Semua perbedaan, penderitaan, dan kehidupan dilebur api.',
      'Three Fingers tidak bicara langsung. Menurut Hyetta, perempuan yang menafsirkan pesan mereka, semua kehidupan dulu satu, dan terpisahnya adalah kesalahan Greater Will. Karena itu semuanya harus dilebur lagi.',
      'Jika Melina masih hidup, ia bersumpah memburumu.',
    ], facts: [['Syarat', 'Menerima Three Fingers'], ['Nada', 'Kehancuran']] },
  },
  slides: [
    {
      title: 'Tidak ada jawaban resmi',
      text: 'Lawan terakhir sudah tumbang, dan nasib {Elden Ring|elden ring} kini di tanganmu. Cerita ini punya enam akhir: empat memperbaiki Ring dengan cara berbeda, satu meninggalkannya, dan satu membakar semuanya. Game tidak menunjuk satu pun sebagai ending resmi. Yang berbeda adalah jawabanmu: dunia seperti apa yang layak dibangun?',
      more: [
        'Tiga dari empat ending yang memperbaiki Ring memakai {Mending Rune|mending rune} dari kisah sampingan.',
      ],
    },
    {
      title: 'Pemilih ending',
      text: 'Di balik enam pintu ini ada enam masa depan untuk Lands Between. Satu ending tidak butuh kisah khusus. Lima lainnya baru terbuka kalau kamu mengikuti jalan tokoh tertentu: Goldmask, Fia, Dung Eater, Ranni, atau Three Fingers. Di tiap pintu kamu bisa melihat apa yang terjadi, apa syaratnya, dan bagaimana suasananya. Semua isinya spoiler. Buka pintunya satu per satu.',
    },
    {
      title: 'Apa bedanya, sebenarnya?',
      text: 'Tiap ending menjawab pertanyaan yang sama: apa yang salah dengan dunia lama? Ada yang menyalahkan para dewa, ada yang menyalahkan aturannya, dan ada yang ingin menghapus semuanya. Karena jawabannya berbeda, dunia yang lahir sesudahnya juga berbeda. Ini cara baca kami, bukan penjelasan resmi, jadi kamu boleh tidak setuju. [?]',
      more: [
        'Fracture: hanya butuh pemimpin. Order: dewa terlalu berubah-ubah. Duskborn: kematian seharusnya tidak dibuang. [?]',
        'Despair: masalahnya pembedaan suci dan kotor. Stars: dewa terlalu dekat dengan manusia. Frenzied Flame: hidup itu sendiri dianggap kesalahan. [?]',
      ],
      ask: 'Mana yang kamu pilih?',
      reply: 'Pilihanmu masuk akal. Yang lain juga punya alasannya.',
    },
    {
      title: 'Pilihan yang bisa mengunci',
      text: 'Begitu kamu menerima {Frenzied Flame|frenzied flame}, semua ending lain tertutup. Tetapi ada satu cara membatalkannya: jarum buatan Miquella, yang dipakai di arena Placidusax. Setelah api itu hilang, ending lain terbuka kembali, dan kamu tidak bisa menerimanya lagi. Pikirkan baik-baik sebelum menerimanya, karena jarum itu hanya didapat lewat kisah sampingan yang panjang.',
      more: [
        'Cara mendapatkan jarumnya: bantu Millicent, gadis yang berjuang melawan Scarlet Rot dan punya hubungan darah dengan Malenia, sampai kisahnya selesai dan ambil jarum emas yang ia tinggalkan. Lalu kalahkan Malenia di Haligtree dan pakai jarum itu pada bunga di arenanya.',
        'Ending Ranni dipilih lewat tanda panggilannya setelah pertarungan terakhir.',
      ],
      action: ['Terima api', 'Pakai jarum'],
    },
    {
      title: 'Cek pemahaman',
      text: 'Cerita utama selesai di sini. Kamu sudah tahu kenapa Erdtree dibakar, siapa yang menunggu di dalamnya, dan enam cara dunia ini bisa berlanjut. Tetapi satu nama belum terjawab: Miquella, pembuat jarum yang bisa menghilangkan api kegilaan. Kisahnya menunggu di chapter berikutnya. Sebelum ke sana, jawab dulu lima pertanyaan ini.',
      quiz: [
        { q: 'Mana ending yang resmi?', options: ['Age of Fracture', 'Age of the Stars', 'Tidak ada'],
          why: 'Game tidak menunjuk satu pun dari enam ending sebagai yang resmi. Pilihannya diserahkan kepadamu.' },
        { q: 'Siapa yang mengembalikan kematian ke dalam tatanan lewat runenya?', options: ['Fia', 'Goldmask', 'Gideon'],
          why: 'Ia menyatukan dua belahan tanda kematian, lalu berbaring di samping jasad Godwyn sampai rune itu lahir. Hasilnya adalah Age of the Duskborn.' },
        { q: 'Ending mana yang mengunci ending lain?', options: ['Age of Order', 'Lord of Frenzied Flame', 'Age of Fracture'],
          why: 'Begitu kamu menerima api kegilaan, semua ending lain tertutup. Hanya jarum buatan Miquella yang bisa membatalkannya.' },
        { q: 'Berapa ending yang memakai Mending Rune?', options: ['Satu', 'Keenamnya', 'Tiga'],
          why: 'Age of Order, Age of the Duskborn, dan Blessing of Despair masing-masing memakai rune dari kisah sampingan. Age of Fracture memperbaiki Ring tanpa tambahan apa pun.' },
        { q: 'Ending mana yang tidak butuh kisah khusus?', options: ['Age of Fracture', 'Age of the Stars', 'Blessing of Despair'],
          why: 'Kamu cukup menjadi Elden Lord dan menyatukan Ring seadanya. Lima ending lain baru terbuka kalau kamu mengikuti jalan tokoh tertentu.' },
      ],
    },
  ],
};
