// Semua teks bahasa 'id'. {kata|kunci} = istilah glosarium, ||teks|| = spoiler.
LANGS.id = {
  ui: {
    docTitle: 'Pixel Story of Elden Ring', soon: ' (segera)', menu: '☰ Menu', prev: '◀ Kembali', next: 'Lanjut ▶',
    progress: 'Progres chapter', slideNav: 'Pindah slide', illustration: 'Ilustrasi: ',
    notes: 'Catatan', tabsLabel: 'Isi catatan', thisSlide: 'Slide ini', glossary: 'Glosarium',
    search: 'Cari istilah…', searchLabel: 'Cari istilah', sortLabel: 'Urutkan istilah', sortMet: 'Urutan ditemui',
    listLabel: 'Daftar istilah', found: (n) => (n ? `${n} istilah` : 'Tidak ada istilah yang cocok.'),
    deeper: 'Lebih dalam', terms: 'Istilah', pickOne: 'Pilih salah satu untuk melihat profil lengkapnya.',
    opened: (n, total) => `Sudah dibuka ${n} dari ${total}`, correct: '✔ Benar!', wrong: '✘ Coba lagi.',
    spoiler: '⚠ Spoiler: klik untuk lihat', sound: (on) => `♪ Suara: ${on ? 'nyala' : 'mati'}`,
    toc: 'Daftar cerita', disclaimer: 'Fan-made. Semua ilustrasi dan musik orisinal, bukan aset dari game. Elden Ring milik FromSoftware / Bandai Namco. Dibuat dengan bantuan AI (Claude).',
    eyebrow: 'Rangkuman cerita Elden Ring', gameTitle: 'Pixel Story of Elden Ring',
    resume: (title) => `Lanjutkan: ${title}`, start: 'Mulai cerita', restart: 'Mulai dari awal (hapus progres)',
    howTo: 'Cara bermain', how1: 'Pindah slide dengan tombol, panah ← →, atau geser di layar sentuh.',
    how2: 'Klik kata bergaris untuk melihat artinya.', how3: 'Bagian bertanda ⚠ adalah spoiler penting, klik hanya kalau mau tahu.',
    how4: 'Progres tersimpan otomatis di browser ini.', startNote: 'Fan-made, tidak resmi. Ilustrasi dan musik orisinal. Spoiler penting disensor. Dibuat dengan bantuan AI (Claude).',
  },
  glossary: {
    'lands between': 'Lands Between: daratan tempat seluruh cerita terjadi.',
    erdtree: 'Erdtree: pohon emas raksasa di tengah Lands Between, lambang berkah dan kekuasaan.',
    'elden ring': 'Elden Ring: bukan cincin di jari, melainkan kumpulan rune yang menjadi "hukum alam" dunia.',
    'greater will': 'Greater Will: kekuatan kosmik dari luar dunia, diyakini berada di balik Golden Order.',
    grace: 'Grace: cahaya emas yang memberkati dan menuntun. Kehilangannya berarti terbuang.',
    tarnished: 'Tarnished: orang yang kehilangan Grace dan diusir dari Lands Between, atau keturunannya.',
    demigod: 'Demigod: anak, anak tiri, dan keturunan Ratu Marika.',
    'great rune': 'Great Rune: pecahan besar Elden Ring yang dipegang para demigod.',
  },
  chapters: [
    'Kenalan Dulu', 'Sebelum Zaman Emas', 'Ratu Marika', 'Malam Pisau Hitam', 'The Shattering',
    'Kembalinya Tarnished', '??? (spoiler)', 'Enam Ending', 'Shadow of the Erdtree (DLC)',
  ],
  content: [{
    items: {
    'Limgrave': { name: 'Limgrave', role: 'Wilayah awal di selatan', detail: [
      'Tarnished pertama kali menginjakkan kaki di sini. Padangnya luas, penuh reruntuhan dan pasukan yang masih berjaga.',
      'Di ujung utaranya berdiri Stormveil Castle, gerbang menuju wilayah lain.',
    ], facts: [['Penguasa', 'Godrick'], ['Tempat penting', 'Stormveil Castle'], ['Dibahas di', 'Chapter 5']] },
    'Liurnia': { name: 'Liurnia', role: 'Negeri danau dan sihir', detail: [
      'Sebagian besar tergenang air dan berselimut kabut. Para penyihir belajar di akademi Raya Lucaria.',
      'Di sini juga ada keluarga kerajaan Caria, yang dekat dengan ilmu bulan dan bintang.',
    ], facts: [['Tokoh', '||Rennala||'], ['Tempat penting', 'Akademi Raya Lucaria'], ['Dibahas di', 'Chapter 2 dan 5']] },
    'Caelid': { name: 'Caelid', role: 'Tanah yang membusuk', detail: [
      'Tanah dan langitnya merah. Scarlet Rot, semacam pembusukan yang menyebar, merusak hampir semua yang hidup di sini.',
      'Dulunya tidak seperti ini. Penyebabnya adalah salah satu pertempuran terbesar dalam cerita.',
    ], facts: [['Tokoh', '||Jenderal Radahn||'], ['Tempat penting', 'Redmane Castle'], ['Dibahas di', 'Chapter 4']] },
    'Leyndell': { name: 'Leyndell', role: 'Ibu kota kerajaan', detail: [
      'Pusat pemerintahan Golden Order, dibangun tepat di kaki Erdtree.',
      'Untuk masuk, Tarnished harus membuktikan diri dulu dengan mengumpulkan Great Rune.',
    ], facts: [['Penguasa', '||Morgott||'], ['Tempat penting', 'Takhta Elden Lord'], ['Dibahas di', 'Chapter 5 dan 6']] },
    'Mt. Gelmir': { name: 'Mt. Gelmir', role: 'Gunung berapi di barat', detail: [
      'Lereng panas penuh lahar. Di dalamnya tersembunyi Volcano Manor, rumah bagi orang-orang yang memberontak terhadap Golden Order.',
      '||Volcano Manor bahkan mengajak Tarnished memburu sesama Tarnished.||',
    ], facts: [['Penguasa', '||Rykard||'], ['Tempat penting', 'Volcano Manor'], ['Dibahas di', 'Chapter 5']] },
    'Mountaintops': { name: 'Mountaintops', role: 'Puncak bersalju', detail: [
      'Dulu negeri para raksasa api, musuh besar Golden Order yang dikalahkan dalam perang.',
      '||Tungku raksasa di puncaknya menyimpan api yang dipercaya mampu membakar Erdtree.||',
    ], facts: [['Penjaga', '||Fire Giant||'], ['Tempat penting', 'Forge of the Giants'], ['Dibahas di', 'Chapter 6']] },
    'Greater Will': { name: 'Greater Will', role: 'Kekuatan di luar dunia', detail: [
      'Sosok misterius yang tidak pernah muncul langsung. ||Diyakini dialah yang mengirim bintang emas pembawa Elden Ring ke dunia.||',
      'Kehendaknya disampaikan lewat perantara bernama Two Fingers, utusan berbentuk dua jari raksasa.',
    ], facts: [['Perantara', 'Two Fingers'], ['Terkait', 'Golden Order, Elden Ring'], ['Dibahas di', 'Chapter 1']] },
    'Ratu Marika': { name: 'Ratu Marika', role: 'Dewi dan ratu', detail: [
      'Ia menjadi wadah Elden Ring dan mendirikan Golden Order, tatanan yang berpusat pada Erdtree.',
      'Anak-anaknya menjadi demigod. Keputusan-keputusannya, termasuk yang paling mengejutkan, menggerakkan hampir seluruh cerita.',
    ], facts: [['Pasangan', '||Godfrey, lalu Radagon||'], ['Simbol', 'Erdtree'], ['Dibahas di', 'Chapter 2 dan 4']] },
    'Elden Lord': { name: 'Elden Lord', role: 'Pasangan sang dewi', detail: [
      'Elden Lord memerintah di sisi Ratu Marika. Yang pertama adalah Godfrey, seorang pejuang penakluk. ||Setelahnya Radagon.||',
      'Gelar ini juga yang dikejar Tarnished: ||di akhir cerita, takhtanya kosong.||',
    ], facts: [['Yang pernah', '||Godfrey, Radagon||'], ['Calon berikutnya', 'Tarnished'], ['Dibahas di', 'Chapter 2 dan 7']] },
    'Demigod': { name: 'Demigod', role: 'Keturunan sang ratu', detail: [
      'Mereka punya kekuatan jauh di atas manusia biasa. Setelah Elden Ring pecah, masing-masing memegang pecahannya dan saling berperang.',
      'Karena tidak ada yang menang, negeri ini jatuh ke dalam kekacauan berkepanjangan.',
    ], facts: [['Contoh', 'Godrick, Radahn, Ranni, Malenia, Miquella'], ['Memegang', 'Great Rune'], ['Dibahas di', 'Chapter 3 dan 4']] },
    'Tarnished': { name: 'Tarnished', role: 'Tokoh yang kamu mainkan', detail: [
      'Leluhurnya, para Tarnished pertama, kehilangan Grace dan diusir dari Lands Between.',
      'Kini Grace memanggil mereka pulang. Tujuannya: mengumpulkan Great Rune, memperbaiki Elden Ring, dan menjadi Elden Lord.',
    ], facts: [['Penuntun', 'Cahaya Grace'], ['Markas', 'Roundtable Hold'], ['Dibahas di', 'Chapter 5 sampai 7']] },
    },
    slides: [
      {
        title: 'Kisah dari Lands Between',
        text: 'Di sebuah negeri bernama {Lands Between|lands between}, berdiri pohon emas raksasa: {Erdtree|erdtree}. Sebelum masuk ke ceritanya, kita kenalan dulu dengan dunianya. Klik kata bergaris titik-titik untuk lihat artinya.',
        more: [
        'Ceritanya tidak disampaikan berurutan di dalam game. Pemain menemukannya sedikit demi sedikit dari dialog, deskripsi barang, dan pemandangan.',
        'Di sini urutannya kami susun dari awal sampai akhir supaya lebih mudah diikuti.',
      ],
      },
      {
        title: 'Peta dunia',
        text: 'Ini sketsa sederhana {Lands Between|lands between}, bukan peta asli game. Klik nama wilayah dan lihat si pengelana berjalan ke sana.',
      },
      {
        title: 'Elden Ring itu apa?',
        text: '{Elden Ring|elden ring} mengatur cara kerja dunia: kehidupan, kematian, dan keteraturan. Suatu hari ia PECAH, dan pecahan besarnya disebut {Great Rune|great rune}. Coba pecahkan sendiri.',
        more: [
        'Anggap Elden Ring sebagai buku aturan dunia. Mengubah isinya berarti mengubah cara dunia bekerja.',
        'Karena itu pecahnya Ring bukan sekadar kehilangan benda pusaka: tatanan hidup dan mati ikut kacau.',
      ],
        action: ['⚒ Pecahkan!', '↺ Satukan lagi'],
      },
      {
        title: 'Siapa saja pemainnya?',
        text: 'Ada {Greater Will|greater will}, seorang ratu, para penguasa, para {demigod|demigod}, dan kamu. Klik salah satu.',
      },
      {
        title: 'Panggilan pulang',
        text: 'Dulu, sebagian orang kehilangan {Grace|grace} dan diusir jauh. Mereka disebut {Tarnished|tarnished}. Setelah Elden Ring pecah, cahaya Grace memanggil mereka pulang untuk memungut pecahannya dan menjadi Elden Lord.',
        more: [
        'Grace tampak sebagai serpihan cahaya emas yang menunjuk arah, seperti kompas.',
        'Tarnished bukan satu-satunya yang dipanggil. Banyak yang lain juga mengejar takhta, sebagian jadi teman, sebagian jadi saingan.',
      ],
      },
      {
        title: 'Cek pemahaman',
        text: 'Dua pertanyaan saja. Boleh dilewati. Setelah ini: bagaimana semuanya bermula (Chapter 1, segera).',
        more: [
        'Ringkasnya: ada negeri bernama Lands Between dengan pohon emas di tengahnya. Hukum dunianya, Elden Ring, sudah pecah.',
        'Para demigod berebut pecahannya, dan Tarnished dipanggil pulang untuk menyelesaikan kekacauan itu.',
      ],
        quiz: [
        { q: 'Elden Ring itu apa?', options: ['Cincin perhiasan', 'Hukum yang mengatur dunia', 'Nama kerajaan'] },
        { q: 'Siapa Tarnished?', options: ['Orang buangan yang dipanggil pulang', 'Anak-anak Marika', 'Penjaga Erdtree'] },
      ],
      },
    ],
  }],
};
