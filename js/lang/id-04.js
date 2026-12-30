// Chapter 4, bahasa 'id'. Dimuat setelah id.js.
Object.assign(LANGS.id.glossary, {
  shattering: 'The Shattering: pecahnya Elden Ring dan perang yang menyusul.',
  haligtree: 'Haligtree: pohon yang ditumbuhkan Miquella sebagai tempat berlindung kaum tersisih.',
});
LANGS.id.content[4] = {
  items: {
    'ch4-Godrick': { name: 'Godrick', role: 'Si penyambung tubuh', detail: [
      'Keturunan jauh Marika dan Godfrey. Darah dewanya sudah encer, dan ia diremehkan karenanya.',
      'Saat perang ia kabur dari ibu kota dengan bersembunyi di antara para perempuan. Ia lalu menghina Malenia, kalah telak, dan memohon ampun.',
      'Karena merasa lemah, ia menyambungkan anggota tubuh orang lain ke dirinya. Banyak korbannya adalah Tarnished yang ditangkap pasukannya.',
    ], facts: [['Wilayah', 'Stormveil'], ['Muncul di', 'Chapter 5']] },
    'ch4-Radahn': { name: 'Radahn', role: 'Jenderal penahan bintang', detail: [
      'Putra Radagon dan Rennala yang sejak kecil mengidolakan Godfrey, Elden Lord pertama.',
      'Ia mempelajari sihir gravitasi supaya kudanya yang kurus, Leonard, tetap sanggup menggendong tubuh besarnya.',
      'Dengan sihir itu ia menghentikan laju bintang dan menyelamatkan kota Sellia. Ingat ini: ||selama bintang tertahan, nasib Ranni ikut tertahan (Chapter 5).||',
    ], facts: [['Wilayah', 'Caelid'], ['Pasukan', 'Redmane']] },
    'ch4-Malenia': { name: 'Malenia', role: 'Pendekar pembawa busuk', detail: [
      'Kembaran Miquella dan pedang pelindungnya. Seumur hidup ia melawan {Scarlet Rot|scarlet rot} di tubuhnya.',
      'Pembusukan itu merenggut beberapa anggota tubuhnya, jadi ia bertarung dengan lengan dan kaki palsu. Miquella membuatkan jarum emas untuk menahan penyakitnya.',
      'Ia mengaku tidak pernah kalah. Pertarungan terbesarnya ada dua slide lagi.',
    ], facts: [['Wilayah', 'Haligtree'], ['Pasukan', 'Cleanrot']] },
    'ch4-Rykard': { name: 'Rykard', role: 'Hakim yang memberontak', detail: [
      'Putra Radagon dan Rennala. Dulu ia hakim kerajaan yang kejam dan memimpin para penyiksa kaum sesat.',
      'Setelah Ring pecah, ia muak melihat para dewa membiarkan demigod berebut sisa kekuasaan. Ia pun menyatakan perang terhadap Erdtree.',
      '||Demi kekuatan melawan para dewa, ia menyerahkan diri untuk dimakan ular raksasa dan menyatu dengannya. Cita-citanya lalu berubah menjadi kerakusan, dan pasukannya meninggalkannya.||',
    ], facts: [['Wilayah', 'Mt. Gelmir'], ['Markas', 'Volcano Manor']] },
    'ch4-Morgott': { name: 'Morgott', role: '||Raja yang bersembunyi||', detail: [
      '||Anak Omen dari Marika dan Godfrey. Ia dikurung karena bertanduk, tetapi justru paling setia melindungi ibu kota dan Erdtree.||',
      '||Karena seorang Omen tidak mungkin diterima sebagai raja, ia memerintah sambil menyembunyikan jati dirinya. Dengan nama Margit, ia membunuh para juara yang mengincar takhta.||',
    ], facts: [['Wilayah', 'Leyndell'], ['Nama samaran', '||Margit||']] },
    'ch4-Mohg': { name: 'Mohg', role: '||Penguasa darah||', detail: [
      '||Kembaran Morgott, juga seorang Omen. Kalau Morgott menolak darah terkutuknya, Mohg justru memeluknya.||',
      '||Di bawah tanah ia bertemu Formless Mother, dewa dari luar dunia yang membuat darahnya bisa menyala menjadi api. Dari sana ia membangun dinasti rahasia.||',
      '||Ia butuh seorang dewa untuk dinastinya. Incarannya Miquella, seperti terlihat di slide 6.||',
    ], facts: [['Wilayah', '||Mohgwyn Palace||']] },
  },
  slides: [
    {
      title: 'Sang ratu memecahkan hukumnya sendiri',
      text: 'Setelah Godwyn mati, Marika menghancurkan {Elden Ring|elden ring}. Penjaga hukum dunia justru orang yang memecahkannya. Peristiwa ini dan perang sesudahnya disebut {The Shattering|shattering}. Kenapa ia melakukannya? Ada yang menafsirkannya sebagai duka, ada yang melihatnya sebagai pemberontakan terhadap {Greater Will|greater will}. Game tidak memberi jawaban tunggal. [?]',
      more: [
        '||Radagon mencoba memperbaikinya dengan palu yang sama, tetapi gagal.||',
      ],
      action: ['Ayunkan palu', 'Coba perbaiki'],
    },
    {
      title: 'Penjara di dalam pohon',
      text: 'Sebagai hukuman, Marika dikurung di dalam {Erdtree|erdtree}. Ditafsirkan yang menghukumnya adalah Greater Will, karena ia merusak hukum yang dititipkan kepadanya. [?] Pintu masuk pohon tertutup duri, jadi tidak ada yang bisa masuk menemuinya. Dunia pun berjalan tanpa ratu, tanpa raja, dan dengan hukum yang rusak.',
      more: [
        'Siapa pun yang ingin menjadi {Elden Lord|elden lord} akan terhenti di depan duri itu.',
        '||Radagon ikut terkurung, karena keduanya satu tubuh.||',
      ],
    },
    {
      title: 'Siapa memegang apa?',
      text: 'Saat Elden Ring pecah, sebagian besar pecahan terbesarnya, {Great Rune|great rune}, jatuh ke tangan para {demigod|demigod}, yaitu keluarga besar Marika. Kekuatan itu juga memperburuk sifat mereka. Tiap demigod punya wilayah dan alasan sendiri untuk bertarung. Kenali mereka dulu, karena sebentar lagi mereka saling berperang. Klik untuk berkenalan.',
      more: [
        '||Rennala juga memegang Great Rune, tetapi jenisnya berbeda. Rune itu tersimpan di dalam telur amber pemberian Radagon dan berkaitan dengan kelahiran kembali. Ranni membuang miliknya.||',
        'Miquella dibahas di Chapter 8.',
      ],
    },
    {
      title: 'Perang tanpa pemenang',
      text: 'Para demigod saling serang, dan persekutuan dibuat lalu pecah. Ibu kota diserang dua kali tetapi bertahan. Mt. Gelmir berubah menjadi ladang perang yang dianggap paling mengerikan di seluruh perang ini. Tidak ada yang menang. Karena tidak satu pun demigod berhasil menjadi {Elden Lord|elden lord}, Greater Will meninggalkan mereka.',
      more: [
        'Siapa penyerang pertama ibu kota tidak jelas, tetapi seorang penyambung tubuh lain bernama Godefroy tertangkap dalam pertahanan itu. Serangan kedua konon melibatkan pasukan Radahn. [?]',
        '||Yang mempertahankan ibu kota adalah Morgott, di balik nama Margit.||',
        'Di Mt. Gelmir, konon pasukan ibu kota menyerbu markas Rykard. [?]',
      ],
    },
    {
      title: 'Malenia melawan Radahn',
      text: 'Dua petarung terkuat bertemu di Caelid, wilayah Radahn. Hasilnya seri, tetapi Malenia melepas {Scarlet Rot|scarlet rot} dan seluruh wilayah membusuk. Radahn selamat tetapi kehilangan akal, lalu berkeliaran di gurun Caelid seperti binatang. Malenia jatuh tak sadar dan digendong pulang oleh kesatrianya, Finlay.',
      more: [
        'Finlay membawanya sampai ke Haligtree, pohon milik Miquella. Malenia menunggu saudaranya di sana sampai sekarang, sementara pohon itu ikut tertular busuk.',
        'Kenapa mereka bertarung? Di game dasar tidak dijelaskan. ||Chapter 8 memberi petunjuk kuat: Miquella menginginkan Radahn. [?]||',
      ],
      action: ['Mekarkan', 'Sebelum perang'],
    },
    {
      title: 'Saudara yang hilang, dan panggilan pulang',
      text: 'Miquella, kembaran Malenia, menumbuhkan {Haligtree|haligtree} dengan darahnya sendiri. Ia berharap pohon itu menjadi Erdtree baru, tempat berlindung bagi kaum yang ditindas. ||Ia tidur di dalamnya, lalu dibawa pergi oleh Mohg.|| Sementara itu, tidak ada demigod yang berhasil naik takhta. Maka cahaya {Grace|grace} kembali memanggil para buangan: {Tarnished|tarnished}.',
      more: [
        '||Mohg ingin membesarkan Miquella menjadi dewa dan memerintah bersamanya, tetapi Miquella tidak pernah menjawab. Chapter 8 akan membalik cerita ini.||',
        'Bahkan Tarnished yang sudah mati di pengasingan dibangkitkan untuk mencari pecahan Ring.',
      ],
    },
    {
      title: 'Cek pemahaman',
      text: 'Dunia macet: tidak ada pemenang, tidak ada raja, dan hukumnya masih rusak. Para demigod sudah gagal, jadi para buanganlah yang dipanggil pulang. Sekarang giliranmu.',
      quiz: [
        { q: 'Siapa yang memecahkan Elden Ring?', options: ['Malenia', 'Marika', 'Godrick'], why: 'Ia menghancurkannya setelah Godwyn mati, padahal ia sendiri penjaga hukum dunia.' },
        { q: 'Kenapa Caelid membusuk?', options: ['Malenia melepas Scarlet Rot', 'Gunung meletus', 'Dikutuk naga'], why: 'Itu terjadi saat ia bertarung melawan Radahn. Hasilnya seri, tetapi seluruh wilayah menjadi korban.' },
        { q: 'Siapa pemenang perangnya?', options: ['Radahn', 'Morgott', 'Tidak ada'], why: 'Para demigod saling serang, persekutuan dibuat lalu pecah, dan dunia tetap tanpa raja.' },
        { q: 'Kenapa Greater Will meninggalkan para demigod?', options: ['Tidak satu pun menjadi Elden Lord', 'Mereka membakar Erdtree', 'Mereka membuang semua Great Rune'], why: 'Mereka memegang pecahan terbesar Elden Ring, tetapi perangnya berakhir buntu. Setelah itu giliran Tarnished yang dipanggil pulang.' },
        { q: 'Untuk apa Miquella menumbuhkan Haligtree?', options: ['Sebagai penjara bagi Marika', 'Sebagai tempat berlindung kaum tertindas', 'Sebagai benteng untuk menyerang Radahn'], why: 'Ia menumbuhkannya dengan darahnya sendiri dan berharap pohon itu menjadi Erdtree baru.' },
      ],
    },
  ],
};
