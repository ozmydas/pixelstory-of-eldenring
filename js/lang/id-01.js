// Chapter 1, bahasa 'id'. Dimuat setelah id.js.
Object.assign(LANGS.id.glossary, {
  crucible: 'Crucible: sumber purba tempat semua bentuk kehidupan konon pernah menyatu.',
  omen: 'Omen: orang yang lahir bertanduk. Di zaman Erdtree mereka dianggap terkutuk.',
  placidusax: 'Placidusax: raja naga yang konon menjadi Elden Lord sebelum zaman Erdtree.',
  'elden lord': 'Elden Lord: penguasa yang memerintah sebagai pasangan sang dewa.',
  'elden beast': '||Elden Beast: makhluk kosmik pelayan Greater Will, perwujudan keteraturan yang kelak menjadi Elden Ring.||',
  empyrean: 'Empyrean: orang yang dipilih sebagai calon dewa berikutnya.',
  'destined death': 'Destined Death: kematian sejati, yang bahkan bisa membunuh keturunan dewa. Disebut juga Rune of Death.',
  nox: 'Nox: kaum penghuni Eternal Cities yang diusir ke bawah tanah.',
});
LANGS.id.content[1] = {
  items: {
    'Eternal Cities': { name: 'Eternal Cities', role: 'Kota yang dibuang ke bawah tanah', detail: [
      'Kaum {Nox|nox} menyinggung Greater Will dan diusir ke bawah tanah. Kota mereka diterangi langit malam tiruan.',
      'Kesalahan persisnya tidak dijelaskan. Makhluk dari bintang pernah menghancurkan salah satu kota mereka, kemungkinan besar kota tanpa nama yang kini tinggal puing. [?]',
      'Nokron dan Nokstella sebagian sudah jadi puing, tetapi masih berdiri dan masih dihuni. ||Di Nokron tersimpan pisau yang kelak dicari Ranni untuk melawan Two Fingers (Chapter 5).||',
    ], facts: [['Penghuni', 'Nox'], ['Kota', 'Nokron, Nokstella'], ['Status', 'Sebagian misteri']] },
    'Gloam-Eyed Queen': { name: 'Gloam-Eyed Queen', role: 'Ratu dengan api pembunuh dewa', detail: [
      'Ia memimpin kaum Godskin, dan konon seorang {Empyrean|empyrean}, yaitu calon dewa. Mereka pemburu dewa berjubah jahitan kulit, dan memakai api hitam bertenaga {Destined Death|destined death}.',
      '||Maliketh, pelayan Marika, mengalahkannya beserta para pengikutnya.|| Nasibnya setelah itu tidak diketahui. Apakah ia pesaing langsung Marika masih ditafsirkan. [?]',
      '||Setelah ia kalah, Destined Death disegel dan api hitam para Godskin kehilangan kekuatan aslinya. Penyegelan itu diceritakan di Chapter 2.||',
    ], facts: [['Pengikut', 'Godskin'], ['Senjata', 'Api hitam'], ['Nasib', 'Tidak pasti']] },
  },
  slides: [
    {
      title: 'Dunia sebelum pohon emas',
      text: 'Sebelum {Erdtree|erdtree} berkuasa, dunia sudah punya sejarah panjang: sumber purba semua kehidupan, raja naga, dan kota-kota yang dibuang ke bawah tanah. Catatannya tinggal serpihan, jadi anggap chapter ini seperti menyusun puzzle yang beberapa kepingnya hilang. Tidak ada tanggal pasti, dan urutan di sini hanyalah susunan yang masuk akal, bukan kronologi resmi. [?]',
      more: [
        'Kalau ada kata "konon", "ditafsirkan", atau tanda [?], artinya game sengaja tidak memberi jawaban pasti.',
      ],
    },
    {
      title: 'Saat semua kehidupan menyatu',
      text: 'Konon semua kehidupan dulu bercampur dalam satu sumber bernama {Crucible|crucible}, wujud awal Erdtree. Dulu, orang yang bersisik, berbulu, atau bertanduk justru dianggap diberkati dewa. Di zaman berikutnya pandangan itu berbalik: ciri yang sama dianggap kotor. Perubahan ini penting untuk memahami nasib kaum {Omen|omen}, orang-orang yang lahir bertanduk dan dianggap terkutuk di zaman Erdtree.',
      more: [
        'Bagaimana Crucible berubah menjadi pohon tidak dijelaskan. [?]',
      ],
      action: ['Aduk kehidupan', 'Pisahkan lagi'],
    },
    {
      title: 'Raja naga yang menunggu',
      text: 'Jauh sebelum Marika, penguasa dunia konon seekor naga: {Placidusax|placidusax}. Ia disebut {Elden Lord|elden lord} dari zaman sebelum Erdtree, jadi gelar itu lebih tua daripada kerajaan Marika. Elden Lord memerintah sebagai pasangan sang dewa, tetapi dewa Placidusax pergi, dan ia terus menunggu. Sementara itu tempat tinggalnya, Farum Azula, terus runtuh perlahan.',
      more: [
        'Siapa dewanya dan kenapa pergi tidak dijelaskan. [?]',
        '||Tarnished akan sampai ke Farum Azula di Chapter 6. Di sana kamu bisa menemukan Placidusax di tengah badai yang berada di luar waktu, lalu melawannya. Sampai akhir, dewanya tidak pernah kembali.||',
      ],
    },
    {
      title: 'Bintang dari langit',
      text: 'Konon {Greater Will|greater will}, kekuatan kosmik dari luar dunia, mengirim bintang emas ke dunia. ||Di dalamnya ada makhluk yang kelak menjadi {Elden Ring|elden ring}, yaitu {Elden Beast|elden beast}.|| Kisah ini disampaikan sebagai legenda di dalam dunia game, bukan kesaksian langsung. Kapan tepatnya bintang itu jatuh, dibanding zaman naga, juga tidak jelas. [?]',
      more: [
        'Elden Ring bukan buatan manusia. Ia datang dari luar, bersama kehendak pihak lain.',
      ],
      action: ['Jatuhkan bintang', 'Ulangi'],
    },
    {
      title: 'Kota di bawah tanah dan ratu yang hilang',
      text: 'Tidak semua pihak tunduk. Ada kaum yang menyinggung Greater Will sampai dibuang ke bawah tanah, jauh dari langit yang asli. Ada juga seorang ratu yang memimpin para pemburu dewa, dan nasib akhirnya tidak diketahui. Banyak bagian dari kedua kisah ini masih misteri, tetapi jejaknya akan muncul lagi di chapter-chapter berikutnya. Pilih satu kisah untuk melihat siapa yang pernah melawan.',
    },
    {
      title: 'Cek pemahaman',
      text: 'Dunia ini sudah tua sebelum Marika naik takhta. Ada zaman ketika kehidupan konon masih menyatu, ada raja naga yang ditinggal dewanya, dan ada legenda bintang emas dari langit. Coba cek dulu apa yang kamu ingat lewat lima pertanyaan ini. Berikutnya: perempuan yang mengubah semuanya (Chapter 2).',
      quiz: [
        { q: 'Apa itu Crucible?', options: ['Kota naga', 'Sumber purba kehidupan', 'Pedang kerajaan'],
          why: 'Konon semua bentuk kehidupan dulu bercampur di sana. Crucible juga disebut sebagai wujud awal Erdtree.' },
        { q: 'Siapa yang konon memerintah sebelum zaman Erdtree?', options: ['Placidusax', 'Godrick', 'Melina'],
          why: 'Raja naga ini disebut Elden Lord dari zaman sebelum Erdtree. Jadi gelar itu lebih tua daripada kerajaan Marika.' },
        { q: 'Kenapa banyak bagian zaman ini memakai kata "konon"?', options: ['Karena semuanya bohong', 'Karena belum terjadi', 'Karena catatannya tidak lengkap'],
          why: 'Yang tersisa hanya serpihan, dan game sengaja membiarkan sebagian pertanyaan tanpa jawaban pasti.' },
        { q: 'Di zaman Crucible, bagaimana orang bertanduk dipandang?', options: ['Dianggap terkutuk', 'Dianggap diberkati dewa', 'Dianggap keturunan raksasa'],
          why: 'Sisik, bulu, dan tanduk dulu dipandang sebagai tanda baik. Pandangan itu baru berbalik di zaman Erdtree, dan kaum Omen yang menanggung akibatnya.' },
        { q: 'Apa yang terjadi pada kaum Nox setelah menyinggung Greater Will?', options: ['Diusir ke bawah tanah', 'Diubah menjadi naga', 'Dikirim ke Farum Azula'],
          why: 'Di sana mereka tinggal di Eternal Cities, jauh dari langit yang asli. Kota mereka diterangi langit malam tiruan.' },
      ],
    },
  ],
};
