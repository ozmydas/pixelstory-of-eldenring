// Chapter 6, bahasa 'id'. Tanpa ||...||: seluruh chapter sudah ditutup satu peringatan (gate).
Object.assign(LANGS.id.glossary, {
  'fire giant': '||Fire Giant: raksasa terakhir yang dikutuk menjaga api tungku selamanya.||',
  'frenzied flame': '||Frenzied Flame: api kegilaan yang ingin melebur semua kehidupan menjadi satu lagi.||',
  'three fingers': '||Three Fingers: pembawa Frenzied Flame, tandingan Two Fingers.||',
  maliketh: 'Maliketh: pelayan setia dan saudara tiri Marika, penyegel Destined Death.',
});
LANGS.id.content[6] = {
  items: {
    Melina: { name: 'Melina', role: 'Mengorbankan diri', detail: [
      'Kayu bakar yang ia maksud ternyata dirinya sendiri. Ia akhirnya menemukan tujuannya, tetapi menegaskan bahwa ini pilihannya, bukan sekadar perintah ibunya.',
      'Ia membakar dirinya di tungku raksasa, dan Erdtree ikut menyala. Torrent ia tinggalkan bersamamu.',
    ], facts: [['Akibat', 'Melina pergi'], ['Ending', 'Lima ending non-Frenzy tetap terbuka']] },
    'Frenzied Flame': { name: 'Frenzied Flame', role: 'Kamu yang membawa api', detail: [
      '{Three Fingers|three fingers}, tersembunyi jauh di bawah ibu kota, menawarkan {api kegilaan|frenzied flame}. Kalau kamu menerimanya sebelum sampai di tungku, kamulah kayu bakarnya, jadi Melina tidak perlu berkorban.',
      'Apa yang diinginkan Three Fingers? Menjadikanmu penguasa yang membakar habis dunia, sampai semua kehidupan kembali melebur.',
      'Melina memintamu berhenti, karena menurutnya kelahiran dan kehidupan patut dipertahankan. Kalau kamu tetap menerima api itu, ia memutus perjanjian dan pergi.',
    ], facts: [['Akibat', 'Ending terkunci'], ['Pembatal', 'Jarum Miquella di arena Placidusax, hadiah dari rangkaian kisah sampingan yang panjang']] },
    Gideon: { name: 'Gideon', role: 'Orang yang tahu terlalu banyak', detail: [
      'Pemimpin Roundtable Hold yang selama ini memberimu informasi, dan dulu juga ingin menjadi Elden Lord.',
      'Dari semua yang ia pelajari, ia menyimpulkan bahwa Marika ingin Tarnished berjuang tanpa akhir, dan bahwa manusia tidak mungkin membunuh dewa. Maka ia menghentikanmu.',
    ], facts: [['Motif', 'Yakin takhta mustahil diraih']] },
    Godfrey: { name: 'Godfrey', role: 'Tarnished pertama', detail: [
      'Suami pertama Marika, yang diusir di Chapter 2. Grace memanggilnya pulang, dan ia datang untuk menghadap Elden Ring sekali lagi. Itu ditafsirkan sebagai upaya merebut kembali takhtanya. [?]',
      'Kamu menemukannya memeluk jasad Morgott, putranya, yang kamu kalahkan di Chapter 5.',
      'Di tengah duel ia mencabut Serosh, singa yang menahan nafsu bertarungnya. Ia melepas gelar raja dan bertarung sebagai Hoarah Loux, nama pejuangnya. Setelah kalah, ia mengakui kamu pantas memakai mahkota.',
    ], facts: [['Dulu', 'Elden Lord pertama'], ['Kini', 'Sainganmu']] },
  },
  slides: [
    {
      title: 'Rencana terlarang',
      text: 'Pintu masuk ke {Erdtree|erdtree} tertutup duri, dan satu-satunya cara menembusnya adalah membakar pohon itu. Usul ini datang dari Melina, dan apinya ada di puncak negeri raksasa. Bagi pengikut Golden Order, membakar pohon ini adalah dosa terbesar. Tetapi tanpa itu, perjalananmu menuju Elden Ring berhenti di sini.',
      more: [
        'Melina berjanji mengurus kayu bakarnya sendiri, tetapi tidak menjelaskan apa maksudnya.',
        'Ini api yang dulu gagal dipadamkan Marika di Chapter 2. Ia takut pada api itu karena alasan yang tepat.',
      ],
    },
    {
      title: 'Penjaga terakhir',
      text: 'Di dekat tungku menunggu {Fire Giant|fire giant}, yang terakhir dari kaumnya. Raksasa lain sudah dihabisi pasukan Godfrey, tetapi Marika menyisakan satu dan mengutuknya untuk menjaga api tungku selamanya. Ia lebih mirip tahanan daripada penjahat. Namun kamu datang justru untuk memakai api itu, jadi ia harus dikalahkan.',
      more: [
        'Tujuan kutukan itu adalah supaya apinya selalu terjaga dan tidak pernah menyentuh Erdtree.',
        'Kaum raksasa meminjam kekuatan Fell God, dewa yang konon sudah dikalahkan Marika. Asal-usulnya tidak jelas. [?]',
      ],
    },
    {
      title: 'Siapa yang menjadi kayu bakar?',
      text: 'Di puncak pegunungan salju berdiri tungku raksasa, satu-satunya api yang sanggup membakar duri Erdtree. Tetapi api itu butuh pemicu: nyawa seseorang sebagai kayu bakar. Melina menawarkan dirinya, sementara jauh di bawah ibu kota ada jalan lain yang membuat kamulah kayu bakarnya. Pilihannya menentukan siapa yang berkorban, siapa yang tetap di sisimu, dan ending mana yang masih bisa kamu raih.',
      more: [
        'Kenapa harus memilih? Duri yang menutup Erdtree hanya bisa dibakar dengan api dari tungku raksasa, dan api itu butuh kayu bakar berupa nyawa seseorang. Ada dua jalan untuk menyalakannya: Melina menyerahkan dirinya, atau kamu menggantikannya dengan menerima Frenzied Flame.',
        'Jika Melina: ia pergi untuk selamanya, Torrent tetap bersamamu, dan kamu masih bebas memilih di antara lima ending selain Frenzy. Harganya adalah teman seperjalananmu.',
        'Jika Frenzied Flame: Melina selamat tetapi meninggalkanmu, dan akhir ceritamu terkunci pada Lord of Frenzied Flame, yaitu dunia yang dibakar habis. Kuncinya hanya bisa dibuka dengan Jarum Miquella.',
      ],
    },
    {
      title: 'Kota di tengah badai',
      text: 'Pohon terbakar, tetapi duri belum habis. Kamu terbangun di Farum Azula, kota di tengah badai dan rumah raja naga dari Chapter 1. Di sana {Maliketh|maliketh}, pelayan setia Marika, menjaga {Destined Death|destined death}, kematian yang dulu disegel. Kalau ia dikalahkan, kematian kembali ke dunia, dan barulah duri bisa terbakar habis.',
      more: [
        'Kamu mungkin sudah pernah bertemu dengannya: Gurranq, pendeta buas yang memakan Deathroot di Caelid, adalah Maliketh.',
        'Ia sudah pernah gagal menjaga segel sekali. Kini ia gagal untuk kedua kalinya, padahal ia hanya setia.',
      ],
      action: ['Lepaskan segel', 'Tahan'],
    },
    {
      title: 'Dua penghadang di kota abu',
      text: 'Erdtree sudah terbakar, dan ibu kota Leyndell kini tertimbun abu. Jalan ke dalam pohon hampir terbuka, tetapi dua orang menunggu di sana. Keduanya Tarnished, sama sepertimu: Gideon, yang selama ini memberimu informasi, dan Godfrey, Elden Lord pertama yang dulu diusir. Yang satu yakin takhta mustahil diraih, yang lain pernah mendudukinya.',
    },
    {
      title: 'Di dalam pohon',
      text: 'Di balik duri, tubuh Marika yang terkurung berubah menjadi {Radagon|radagon} di depanmu. Karena Radagon adalah Marika, kamu menghadapi dewi dan pembela tatanannya sekaligus. Setelah ia tumbang, {Elden Beast|elden beast}, pelayan Greater Will dan makhluk di balik Elden Ring, menyerap tubuhnya. Inilah lawan terakhirmu di cerita utama.',
      more: [
        'Kenapa Radagon menyerang? Ia tidak pernah mengatakannya. Tetapi ia dikenal sangat setia pada Golden Order, jadi ditafsirkan ia membelanya sampai akhir. [?]',
        'Setelah menang, yang tersisa adalah tubuh Marika yang retak dan pecahan Ring. Apa yang terjadi selanjutnya terserah kamu.',
      ],
    },
    {
      title: 'Cek pemahaman',
      text: 'Api sudah menyala, kematian sudah kembali ke dunia, dan lawan terakhir sudah tumbang. Yang tersisa adalah pecahan Elden Ring dan keputusanmu, yang menunggu di Chapter 7. Sebelum ke sana, coba jawab dulu lima pertanyaan ini.',
      quiz: [
        { q: 'Kenapa Erdtree harus dibakar?', options: ['Pintunya tertutup duri', 'Untuk menghangatkan kota', 'Atas perintah Two Fingers'],
          why: 'Kamu tidak bisa masuk dengan cara lain. Hanya api dari tungku raksasa yang sanggup menyingkirkan penghalang itu.' },
        { q: 'Apa yang terlepas saat Maliketh kalah?', options: ['Great Rune Radahn', 'Destined Death', 'Torrent'],
          why: 'Maliketh menjaga kematian yang dulu disegel. Setelah kematian kembali ke dunia, barulah duri Erdtree bisa terbakar habis.' },
        { q: 'Siapa Tarnished pertama yang pulang menantangmu?', options: ['Gideon', 'Godwyn', 'Godfrey'],
          why: 'Ia suami pertama Marika dan Elden Lord pertama, yang dulu diusir. Grace memanggilnya pulang.' },
        { q: 'Kenapa Marika membiarkan satu raksasa tetap hidup?', options: ['Ia berhasil bersembunyi', 'Untuk menjaga api tungku', 'Karena Godfrey memintanya'],
          why: 'Marika mengutuknya untuk tugas itu selamanya. Dengan begitu apinya selalu terawasi dan tidak menyentuh Erdtree.' },
        { q: 'Apa akibatnya kalau kamu menerima Frenzied Flame sebelum sampai di tungku?', options: ['Melina tidak perlu berkorban', 'Erdtree tidak jadi terbakar', 'Torrent menjadi kayu bakar'],
          why: 'Kamulah yang menjadi kayu bakarnya. Tetapi Melina meninggalkanmu, dan akhir ceritamu terkunci kecuali kamu memakai Jarum Miquella.' },
      ],
    },
  ],
};
