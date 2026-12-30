// Semua teks bahasa 'id'. {kata|kunci} = istilah glosarium, ||teks|| = spoiler.
LANGS.id = {
  ui: {
    docTitle: 'Pixel Story of Elden Ring', soon: ' (segera)', menu: '☰ Menu', prev: '◀ Kembali', next: 'Lanjut ▶',
    prevChapter: (c) => `◀ Chapter ${c}`, nextChapter: (c) => `Chapter ${c} ▶`,
    gateTitle: 'Peringatan spoiler', gateText: 'Hampir seluruh chapter ini membocorkan bagian akhir cerita. Setelah kamu setuju, isinya tampil tanpa sensor. Kalau belum siap, lewati saja dengan tombol di bawah.',
    gateOpen: '⚠ Saya siap, buka chapter ini',
    progress: 'Progres chapter', slideNav: 'Pindah slide', illustration: 'Ilustrasi: ',
    notes: 'Catatan', tabsLabel: 'Isi catatan', thisSlide: 'Slide ini', glossary: 'Glosarium',
    search: 'Cari istilah…', searchLabel: 'Cari istilah', sortLabel: 'Urutkan istilah', sortMet: 'Urutan ditemui',
    listLabel: 'Daftar istilah', found: (n) => (n ? `${n} istilah` : 'Tidak ada istilah yang cocok.'),
    deeper: 'Lebih dalam', terms: 'Istilah', pickOne: 'Pilih salah satu untuk melihat profil lengkapnya.',
    opened: (n, total) => `Sudah dibuka ${n} dari ${total}`, submit: 'Kirim jawaban', retry: '↻ Coba lagi', explain: 'Penjelasan jawaban',
    score: (n, total) => `Skor: ${n} dari ${total}`,
    tocToggle: '◧ Daftar cerita', notesWide: '⇔ Catatan lebar',
    reveal: '⚠ Buka spoiler di sini',
    textSize: (v) => `Ukuran teks: ${v}%`,
    settings: 'Pengaturan', language: 'Bahasa', theme: 'Warna panel', other: 'Lainnya', home: '⌂ Layar awal', close: 'Tutup',
    theme_erdtree: 'Erdtree', theme_moon: 'Bulan Ranni', theme_rot: 'Scarlet Rot', theme_frenzy: 'Api Frenzy', theme_knife: 'Pisau Hitam',
    below: '▼ Lihat bawah tanah', surface: '▲ Kembali ke permukaan',
    spoiler: '⚠ Spoiler: klik untuk lihat', sound: (v) => `♪ Suara: ${v ? `${v}%` : 'mati'}`,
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
    'great rune': 'Great Rune: pecahan besar Elden Ring. Sebagian besar jatuh ke tangan para demigod.',
  },
  unveiled: { 6: 'Membakar Erdtree' },
  chapters: [
    'Kenalan Dulu', 'Sebelum Zaman Emas', 'Ratu Marika', 'Malam Pisau Hitam', 'The Shattering',
    'Kembalinya Tarnished', '??? (spoiler)', 'Enam Ending', 'Shadow of the Erdtree (DLC)',
  ],
  content: [{
    items: {
    'Limgrave': { name: 'Limgrave', role: 'Wilayah awal di selatan', detail: [
      'Tarnished pertama kali menginjakkan kaki di sini. Padangnya luas, penuh reruntuhan dan pasukan yang masih berjaga.',
      'Di tebing barat lautnya berdiri Stormveil Castle, gerbang menuju wilayah lain.',
    ], facts: [['Penguasa', 'Godrick'], ['Tempat penting', 'Stormveil Castle'], ['Dibahas di', 'Chapter 5']] },
    'Liurnia': { name: 'Liurnia', role: 'Negeri danau dan sihir', detail: [
      'Sebagian besar tergenang air dan berselimut kabut. Para penyihir belajar di akademi Raya Lucaria.',
      'Di sini juga ada keluarga kerajaan Caria, yang dekat dengan ilmu bulan dan bintang.',
    ], facts: [['Tokoh', '||Rennala||'], ['Tempat penting', 'Akademi Raya Lucaria'], ['Dibahas di', 'Chapter 2 dan 5']] },
    'Caelid': { name: 'Caelid', role: 'Tanah yang membusuk', detail: [
      'Tanah dan langitnya merah. Scarlet Rot, semacam pembusukan yang menyebar, merusak hampir semua yang hidup di sini.',
      'Dulunya tidak seperti ini. Penyebabnya adalah salah satu pertempuran terbesar dalam cerita.',
    ], facts: [['Tokoh', '||Jenderal Radahn||'], ['Tempat penting', 'Redmane Castle'], ['Dibahas di', 'Chapter 4 dan 5']] },
    'Leyndell': { name: 'Leyndell', role: 'Ibu kota kerajaan', detail: [
      'Pusat pemerintahan {Golden Order|golden order}, yaitu tatanan dan kepercayaan resmi kerajaan ini. Kotanya dibangun tepat di kaki Erdtree.',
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
      'Siofra River': { name: 'Siofra River', role: 'Sungai berlangit bintang', detail: [
        'Sungai bawah tanah dengan reruntuhan tua dan langit malam palsu di atasnya.',
        'Di sini peradaban lama meninggalkan jejaknya, jauh sebelum dunia di atas dikuasai Erdtree.',
      ], facts: [['Jalan masuk', 'Sumur Siofra di hutan Mistwood, Limgrave'], ['Terkait', 'Chapter 1']] },
      'Ainsel River': { name: 'Ainsel River', role: 'Jalan ke Nokstella', detail: [
        'Sungai dan gua di bawah Liurnia. Di sini berdiri Nokstella, salah satu Eternal City.',
        '||Di ujung jalur Ranni, lewat Lake of Rot, menunggu Astel, makhluk dari bintang.||',
      ], facts: [['Jalan masuk', 'Sumur Ainsel di Liurnia'], ['Terkait', 'Chapter 1 dan 5']] },
      'Nokron': { name: 'Nokron', role: 'Eternal City', detail: [
        'Kota kaum Nox, yang dibuang ke bawah tanah dan hidup tanpa matahari.',
        '||Setelah Radahn kalah, jalan ke sana terbuka. Di sinilah pisau yang dicari Ranni tersimpan.||',
      ], facts: [['Jalan masuk', 'Kawah bintang jatuh di Limgrave'], ['Terkait', 'Chapter 1 dan 5']] },
      'Deeproot Depths': { name: 'Deeproot Depths', role: 'Akar Erdtree', detail: [
        'Jauh di bawah ibu kota, akar Erdtree menjalar di antara reruntuhan.',
        '||Jasad Godwyn berada di sini. Dari tubuhnya Deathroot menyebar lewat akar-akar itu.||',
      ], facts: [['Letak', 'Di bawah Leyndell'], ['Terkait', 'Chapter 3']] },
      'Mohgwyn Palace': { name: 'Mohgwyn Palace', role: 'Istana darah', detail: [
        'Istana bawah tanah di tepi danau darah.',
        '||Ini markas Mohg. Di sinilah kepompong Miquella disimpan, dan dari sini kisah DLC dimulai.||',
      ], facts: [['Jalan masuk', 'Lewat kisah Varré atau jebakan teleport di salju'], ['Terkait', 'Chapter 4 dan 8']] },
    'Greater Will': { name: 'Greater Will', role: 'Kekuatan di luar dunia', detail: [
      'Sosok misterius yang tidak pernah muncul langsung. ||Diyakini dialah yang mengirim bintang emas pembawa Elden Ring ke dunia.||',
      'Kehendaknya disampaikan lewat perantara bernama Two Fingers, utusan berbentuk dua jari raksasa.',
    ], facts: [['Perantara', 'Two Fingers'], ['Terkait', 'Golden Order, Elden Ring'], ['Dibahas di', 'Chapter 1']] },
    'Ratu Marika': { name: 'Ratu Marika', role: 'Dewi dan ratu', detail: [
      'Ia menjadi wadah Elden Ring dan mendirikan Golden Order, tatanan yang berpusat pada Erdtree.',
      'Anak-anaknya menjadi demigod. Keputusan-keputusannya, termasuk yang paling mengejutkan, menggerakkan hampir seluruh cerita.',
    ], facts: [['Pasangan', '||Godfrey, lalu Radagon||'], ['Simbol', 'Erdtree'], ['Dibahas di', 'Chapter 2 dan 4']] },
    'Elden Lord': { name: 'Elden Lord', role: 'Pasangan sang dewi', detail: [
      'Elden Lord memerintah di sisi Ratu Marika. Di zaman Erdtree, yang pertama adalah Godfrey, seorang pejuang penakluk. ||Setelahnya Radagon.||',
      'Gelar ini juga yang dikejar Tarnished: ||di akhir cerita, takhtanya kosong.||',
    ], facts: [['Yang pernah', '||Godfrey, Radagon||'], ['Calon berikutnya', 'Tarnished'], ['Dibahas di', 'Chapter 2 dan 7']] },
    'Demigod': { name: 'Demigod', role: 'Keturunan sang ratu', detail: [
      'Mereka punya kekuatan jauh di atas manusia biasa. Setelah Elden Ring pecah, sebagian besar dari mereka mendapat pecahannya, lalu saling berperang.',
      'Karena tidak ada yang menang, negeri ini jatuh ke dalam kekacauan berkepanjangan.',
    ], facts: [['Contoh', 'Godrick, Radahn, Ranni, Malenia, Miquella'], ['Sebagian memegang', 'Great Rune'], ['Dibahas di', 'Chapter 3 dan 4']] },
    'Tarnished': { name: 'Tarnished', role: 'Tokoh yang kamu mainkan', detail: [
      'Leluhurnya, para Tarnished pertama, kehilangan Grace dan diusir dari Lands Between.',
      'Kini Grace memanggil mereka pulang. Tujuannya: mengumpulkan Great Rune, memperbaiki Elden Ring, dan menjadi Elden Lord.',
    ], facts: [['Penuntun', 'Cahaya Grace'], ['Markas', 'Roundtable Hold'], ['Dibahas di', 'Chapter 2, lalu 4 sampai 7']] },
    },
    slides: [
      {
        title: 'Kisah dari Lands Between',
        text: 'Seluruh cerita ini terjadi di {Lands Between|lands between}, sebuah negeri dengan pohon emas raksasa di tengahnya. Pohon itu bernama {Erdtree|erdtree}, lambang berkah dan kekuasaan. Di dalam game, ceritanya tidak disampaikan berurutan: pemain menemukannya sedikit demi sedikit dari dialog, deskripsi barang, dan pemandangan. Jadi kita kenalan dulu dengan dunianya. Klik kata bergaris titik-titik untuk lihat artinya.',
        more: [
          'Di sini urutannya kami susun dari awal sampai akhir supaya lebih mudah diikuti.',
        ],
      },
      {
        title: 'Peta dunia',
        text: 'Ini sketsa sederhana {Lands Between|lands between}, bukan peta asli game. Perjalanan dimulai di Limgrave, padang luas di selatan. Wilayah lainnya sangat berbeda-beda: Liurnia yang tergenang air, Caelid yang membusuk, gunung berapi Mt. Gelmir, ibu kota Leyndell di kaki Erdtree, dan Mountaintops yang bersalju. Masing-masing punya kisahnya sendiri. Klik nama wilayah dan lihat si pengelana berjalan ke sana. Tombol "Lihat bawah tanah" membuka dunia di bawahnya.',
      },
      {
        title: 'Elden Ring itu apa?',
        text: '{Elden Ring|elden ring} bukan cincin di jari, melainkan kumpulan rune yang mengatur cara kerja dunia: kehidupan, kematian, dan keteraturan. Anggap saja buku aturan dunia: kalau isinya diubah, cara dunia bekerja ikut berubah. Suatu hari ia PECAH, dan pecahan besarnya disebut {Great Rune|great rune}. Sebagian besar jatuh ke tangan keturunan Ratu Marika, yang lalu saling berperang. Coba pecahkan sendiri.',
        more: [
          'Pecahnya Elden Ring bukan sekadar kehilangan benda pusaka: tatanan hidup dan mati ikut kacau.',
        ],
        action: ['⚒ Pecahkan!', '↺ Satukan lagi'],
      },
      {
        title: 'Siapa saja pemainnya?',
        text: 'Ada {Greater Will|greater will}, kekuatan dari luar dunia yang tidak pernah muncul langsung. Ada Ratu Marika, dewi yang menjadi wadah Elden Ring, dan Elden Lord yang memerintah di sisinya. Keturunan sang ratu disebut {demigod|demigod}, dan merekalah yang berebut pecahan Elden Ring. Terakhir ada kamu, seorang Tarnished yang dipanggil untuk mengakhiri kekacauan itu. Klik salah satu.',
      },
      {
        title: 'Panggilan pulang',
        text: 'Dulu, sebagian orang kehilangan {Grace|grace}, cahaya emas yang memberkati dan menuntun, lalu diusir jauh dari Lands Between. Mereka dan keturunannya disebut {Tarnished|tarnished}. Setelah Elden Ring pecah, cahaya Grace memanggil mereka pulang untuk memungut pecahannya dan menjadi Elden Lord. Kamu salah satunya, tetapi bukan satu-satunya: banyak yang lain juga mengejar takhta, sebagian jadi teman, sebagian jadi saingan.',
        more: [
          'Grace tampak sebagai serpihan cahaya emas yang menunjuk arah, seperti kompas.',
        ],
      },
      {
        title: 'Cek pemahaman',
        text: 'Ringkasnya: ada negeri bernama Lands Between dengan pohon emas di tengahnya, dan hukum dunianya, Elden Ring, sudah pecah. Sekarang coba jawab lima pertanyaan ini, boleh juga dilewati. Setelah ini kita mundur jauh ke belakang untuk melihat bagaimana semuanya bermula, di Chapter 1.',
        more: [
          'Para demigod berebut pecahannya, dan Tarnished dipanggil pulang untuk menyelesaikan kekacauan itu.',
        ],
        quiz: [
          { q: 'Elden Ring itu apa?', options: ['Cincin perhiasan', 'Hukum yang mengatur dunia', 'Nama kerajaan'],
            why: 'Ia kumpulan rune yang mengatur kehidupan, kematian, dan keteraturan. Karena itu, saat ia pecah, tatanan dunia ikut kacau.' },
          { q: 'Siapa Tarnished?', options: ['Orang buangan yang dipanggil pulang', 'Anak-anak Marika', 'Penjaga Erdtree'],
            why: 'Leluhur mereka kehilangan Grace dan diusir dari Lands Between. Setelah Elden Ring pecah, mereka diminta kembali untuk memungut pecahannya.' },
          { q: 'Di wilayah mana perjalananmu dimulai?', options: ['Caelid', 'Leyndell', 'Limgrave'],
            why: 'Padang luas di selatan ini adalah tempat Tarnished pertama kali menginjakkan kaki. Di tebing barat lautnya berdiri Stormveil Castle, gerbang ke wilayah lain.' },
          { q: 'Siapa yang disebut demigod?', options: ['Para penyihir Liurnia', 'Keluarga keturunan Ratu Marika', 'Semua orang yang punya Grace'],
            why: 'Sebutan ini mencakup anak, anak tiri, dan keturunan sang ratu. Setelah Elden Ring pecah, merekalah yang berebut pecahannya.' },
          { q: 'Apa yang menuntun Tarnished pulang?', options: ['Peta dari Ratu Marika', 'Suara naga', 'Cahaya Grace'],
            why: 'Cahaya emas ini tampak sebagai serpihan yang menunjuk arah, seperti kompas. Dulu para Tarnished pertama justru kehilangan cahaya ini.' },
        ],
      },
    ],
  }],
};
