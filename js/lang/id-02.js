// Chapter 2, bahasa 'id'. Dimuat setelah id.js.
Object.assign(LANGS.id.glossary, {
  numen: 'Numen: kaum asal Marika, konon dari luar Lands Between. Umur mereka panjang dan jumlahnya sedikit.',
  'golden order': 'Golden Order: tatanan dan kepercayaan yang berpusat pada Erdtree dan Marika.',
  'two fingers': 'Two Fingers: utusan berbentuk dua jari raksasa. Mereka menyampaikan kehendak Greater Will dan memilih para calon dewa.',
  godfrey: 'Godfrey: Elden Lord pertama Marika, panglima perang melawan raksasa.',
  radagon: 'Radagon: panglima berambut merah, suami Rennala, lalu suami kedua Marika.',
  rennala: 'Rennala: ratu Caria dan pemimpin akademi sihir di Liurnia.',
  'scarlet rot': 'Scarlet Rot: pembusukan merah yang menyebar dan merusak makhluk hidup.',
});
LANGS.id.content[2] = {
  items: {
    Maliketh: { name: 'Maliketh', role: 'Black Blade, penjaga kematian', detail: [
      'Pelayan setia sekaligus saudara tiri Marika. Ia berwujud makhluk buas mirip serigala. {Two Fingers|two fingers} ditafsirkan memberikannya kepada Marika sebagai pengawal saat Marika masih calon dewa. [?]',
      'Ia pernah mengalahkan Gloam-Eyed Queen, ratu dengan api pembunuh dewa dari Chapter 1. Setelah itu ia menyegel {Destined Death|destined death} di dalam pedangnya. Karena itu ia dijuluki Black Blade.',
      '||Ia kecolongan: Ranni mencuri secuil kematian itu untuk Malam Pisau Hitam. Maliketh lalu menyatukan sisa segelnya dengan tubuhnya sendiri.||',
      '||Ia lalu memakai nama Gurranq, seorang pendeta buas, dan tinggal di Bestial Sanctum di Caelid. Di sana ia memintamu membawakan Deathroot, akar kematian yang menyebar setelah malam itu (Chapter 3), untuk ia makan.||',
      '||Kenapa? Ditafsirkan ia merasa bersalah atas kematian yang lolos dari penjagaannya. Tetapi sebanyak apa pun yang ia makan, laparnya tidak pernah hilang. [?]||',
      '||Kamu melawannya di Farum Azula. Saat ia kalah, Destined Death lepas, dan duri yang menutup Erdtree akhirnya bisa terbakar habis (Chapter 6).||',
    ], facts: [['Julukan', 'Black Blade'], ['Menjaga', 'Destined Death'], ['Muncul di', 'Chapter 1, 3, 6']] },
    'Marika + Godfrey': { name: 'Marika + Godfrey', role: 'Garis emas', detail: [
      'Godwyn, putra emas yang dikagumi banyak orang, menjadi korban di Chapter 3.',
      'Si kembar Morgott dan Mohg lahir sebagai {Omen|omen}. Tanduk bayi Omen biasanya dipotong, dan kebanyakan mati karenanya. Karena berdarah raja, tanduk si kembar dibiarkan, tetapi keduanya dirantai dan disembunyikan di bawah ibu kota.',
      'Godrick, penguasa Stormveil, adalah keturunan jauh garis ini.',
    ], facts: [['Anak', 'Godwyn, Morgott, Mohg'], ['Muncul di', 'Chapter 3, 4, 5']] },
    'Radagon + Rennala': { name: 'Radagon + Rennala', role: 'Garis bulan', detail: [
      'Radahn tumbuh menjadi jenderal, Rykard menjadi hakim kerajaan, dan Ranni terpilih sebagai calon dewa. Ranni inilah yang memulai kekacauan di Chapter 3.',
      'Setelah Radagon menikahi Marika, ketiganya menjadi anak tiri sang ratu dan ikut disebut {demigod|demigod}.',
    ], facts: [['Anak', 'Radahn, Rykard, Ranni'], ['Muncul di', 'Chapter 3, 4, 5']] },
    'Marika + Radagon': { name: 'Marika + Radagon', role: 'Si kembar terkutuk', detail: [
      'Marika dan Radagon punya anak kembar: Miquella dan Malenia. Keduanya {Empyrean|empyrean}, artinya calon dewa pengganti Marika.',
      'Tetapi keduanya lahir dengan kutukan. Miquella selamanya bertubuh anak-anak. Malenia mengidap {Scarlet Rot|scarlet rot}, penyakit yang membusukkan tubuhnya dari dalam.',
      'Mereka saling menjaga. Malenia menjadi pendekar yang melindungi Miquella, sedangkan Miquella mencari cara menahan kebusukan Malenia. Ditafsirkan ia juga ingin lepas dari kutukannya sendiri. [?]',
      '||Kenapa terkutuk? Radagon dan Marika ternyata satu sosok yang sama, jadi si kembar lahir dari satu orang saja. Banyak yang menafsirkan itulah sumber cacat mereka. [?]||',
    ], facts: [['Anak', 'Miquella, Malenia'], ['Muncul di', 'Chapter 4, 8']] },
  },
  slides: [
    {
      title: 'Dari Numen menjadi dewi',
      text: 'Marika disebut berasal dari kaum {Numen|numen}, kaum berumur panjang yang konon datang dari luar Lands Between. {Two Fingers|two fingers}, utusan Greater Will, ditafsirkan memilihnya sebagai {Empyrean|empyrean}, yaitu calon dewa. [?] Ia lalu menjadi dewi sekaligus wadah {Elden Ring|elden ring}, dan mendirikan {Golden Order|golden order}. Keputusan-keputusannya akan menggerakkan hampir seluruh cerita.',
      more: [
        'Menurut tafsiran umum, Two Fingers juga memberinya pelayan setia berwujud mirip serigala, Maliketh. [?]',
        'Masa lalu Marika baru terungkap di Chapter 8.',
      ],
    },
    {
      title: 'Pedang sang ratu',
      text: 'Suami pertama Marika, {Godfrey|godfrey}, adalah pejuang yang memimpin pasukan emas dan menjadi {Elden Lord|elden lord} pertama di zaman Erdtree. Musuh terbesarnya: kaum raksasa, yang apinya mampu membakar {Erdtree|erdtree}. Raksasa akhirnya kalah, tetapi api tungku mereka tidak bisa dipadamkan. Karena itu Marika mengutuk satu raksasa yang tersisa untuk menjaganya selamanya.',
      more: [
        'Kenapa raksasa diperangi? Mereka musuh lama Erdtree, dan rasa takut pada api mereka ditafsirkan sebagai alasan utama Marika. [?]',
        'Godfrey membawa Serosh, singa penasihat yang menahan nafsu bertarungnya.',
        'Ingat api tungku itu. ||Ia menjadi kunci di Chapter 6.||',
      ],
      action: ['Coba padamkan', 'Biarkan menyala'],
    },
    {
      title: 'Kematian dikunci',
      text: 'Marika mencabut {Destined Death|destined death}, yaitu kematian sejati, dari Elden Ring. Maliketh, pelayan setianya, menyegelnya di dalam pedangnya. Sejak itu orang tetap bisa gugur, tetapi jiwanya kembali ke Erdtree: kematian yang benar-benar tuntas lenyap dari tatanan dunia. Keluarga ratu pun tampak abadi, tetapi kini ada satu benda yang sangat berbahaya bila dicuri.',
      more: [
        'Kenapa dikunci? Golden Order lahir dari penguncian ini. Alasan pribadi Marika tidak pernah dinyatakan. Ditafsirkan ia ingin dunia tanpa kematian sejati, atau ingin memadamkan api pembunuh dewa milik kaum Godskin. [?]',
        'Urutannya dengan perang raksasa tidak pasti. Penyegelan ini menjadi dasar Golden Order, jadi mungkin terjadi lebih dulu. [?]',
      ],
      action: ['Kunci', 'Intip segelnya'],
    },
    {
      title: 'Perang yang berakhir dengan pernikahan',
      text: 'Di Liurnia, panglima berambut merah bernama {Radagon|radagon} memimpin pasukan emas melawan {Rennala|rennala}, ratu penyihir bulan. Mereka berperang dua kali. Perang kedua berakhir tanpa pemenang, dan mereka justru menikah lalu punya tiga anak: Radahn, Rykard, dan Ranni. Setelah Godfrey diusir, Radagon pergi dan menjadi suami kedua Marika sekaligus Elden Lord kedua. Rennala patah hati dan tidak pernah pulih.',
      more: [
        'Hasil perang pertama tidak jelas: ada yang menafsirkan Radagon sempat unggul, ada yang menyebutnya imbang. [?]',
        'Bagaimana Godfrey sampai diusir? Ia sudah menang di semua perang. Konon, begitu tidak ada lagi lawan yang sepadan, cahaya di matanya memudar. Marika mencabut {Grace|grace} darinya dan para prajuritnya.',
        'Alasannya, menurut pesan Marika sendiri: mereka diusir untuk berperang, hidup, dan mati di negeri jauh. Sesudah mereka mati, Grace akan dikembalikan supaya mereka pulang, berperang lagi, dan makin kuat. Merekalah {Tarnished|tarnished} pertama.',
        'Ditafsirkan Marika sedang menyiapkan pasukan cadangan untuk rencana jangka panjangnya. Game tidak menjelaskan rencana itu secara terang. [?]',
        'Kenapa Radagon yang dipilih sebagai pengganti Godfrey adalah pertanyaan besar pada masa itu.',
        'Nasib Rennala diceritakan di Chapter 5.',
      ],
    },
    {
      title: 'Pohon keluarga',
      text: 'Keluarga ini rumit. Marika menikah dua kali: pertama dengan Godfrey, lalu dengan Radagon, yang sudah punya tiga anak dari Rennala. Anak kandung, anak tiri, dan keturunan sang ratu semuanya disebut demigod, dan hampir semua konflik berikutnya adalah pertengkaran di antara mereka. Silsilah ini belum lengkap: ||ada anak lain yang baru muncul di Chapter 8.|| Klik cabangnya satu per satu.',
    },
    {
      title: 'Rahasia terbesar istana',
      text: 'Ingat Radagon, suami kedua Marika? Ia datang dari pernikahan lain, lalu naik menjadi Elden Lord kedua, dan orang bertanya-tanya kenapa ia yang dipilih. ||Ternyata Radagon dan Marika adalah satu sosok yang sama, bukan dua orang. Satu makhluk dengan dua wujud: kadang tampil sebagai Ratu Marika, kadang sebagai Radagon si panglima berambut merah. Jadi suami kedua Marika adalah dirinya sendiri.||',
      more: [
        '||Cara mengetahuinya di game: di Leyndell, turun dengan lift dari Erdtree Sanctuary sampai bertemu patung besar Radagon. Pakai mantra Law of Regression (butuh Intelligence cukup tinggi) di depannya. Patung itu berubah dan muncul tulisan: Radagon adalah Marika.||',
        '||Siapa yang butuh jawabannya? Goldmask, peneliti Golden Order yang sedang buntu. Setelah kamu beri tahu, ia melanjutkan penelitiannya, dan hasilnya membuka salah satu ending di Chapter 7.||',
        '||Kenapa ini penting (1): Miquella dan Malenia, anak dari "pasangan" ini, sebenarnya lahir dari satu sosok saja. Itu yang sering dikaitkan dengan kutukan mereka. [?]||',
        '||Kenapa ini penting (2): dua wujud itu tampak berkemauan berlawanan. Marika menghancurkan Elden Ring, sedangkan Radagon berusaha memperbaikinya. Kamu akan melihatnya di Chapter 4.||',
        '||Yang masih misteri: sejak kapan keduanya menyatu, apakah Radagon memang bagian dari Marika sejak awal, dan bagaimana ia bisa hidup terpisah saat menikah dengan Rennala. Game tidak menjawabnya; semua penjelasan yang beredar adalah teori. [?]||',
      ],
      action: ['||Ucapkan mantra||', 'Kembalikan'],
    },
    {
      title: 'Cek pemahaman',
      text: 'Dari luar, kerajaan tampak sempurna: kaum raksasa sudah kalah dan keluarga ratu tampak abadi. Tetapi semuanya dibangun di atas pengusiran, rahasia, dan kematian yang dikunci. Coba jawab lima pertanyaan ini sebelum lanjut. Berikutnya: kunci itu dicuri.',
      quiz: [
        { q: 'Siapa Elden Lord pertama Marika?', options: ['Godfrey', 'Radahn', 'Godrick'],
          why: 'Suami pertama Marika ini memimpin pasukan emas melawan kaum raksasa. Radagon baru menggantikannya setelah ia diusir.' },
        { q: 'Apa yang disegel Maliketh?', options: ['Api raksasa', 'Destined Death', 'Pohon Erdtree'],
          why: 'Marika mencabut kematian sejati ini dari Elden Ring, lalu Maliketh menyimpannya di dalam pedangnya. Itulah asal julukan Black Blade.' },
        { q: 'Dari mana Tarnished pertama berasal?', options: ['Murid Rennala', 'Kaum naga', 'Pasukan Godfrey yang kehilangan Grace'],
          why: 'Setelah semua perang dimenangkan, Marika mencabut berkah itu dari Godfrey dan para prajuritnya, lalu mengusir mereka ke negeri jauh.' },
        { q: 'Kenapa api kaum raksasa berbahaya bagi kerajaan Marika?', options: ['Bisa membangunkan para naga', 'Bisa melelehkan pedang Maliketh', 'Bisa membakar Erdtree'],
          why: 'Api tungku itu tetap menyala walau kaum raksasa sudah kalah. Karena tidak bisa dipadamkan, Marika mengutuk satu raksasa yang tersisa untuk menjaganya.' },
        { q: 'Bagaimana perang kedua Radagon dan Rennala berakhir?', options: ['Rennala diusir dari Liurnia', 'Tanpa pemenang, lalu mereka menikah', 'Radagon menang dan merebut akademi'],
          why: 'Dari pernikahan itu lahir Radahn, Rykard, dan Ranni. Radagon kemudian meninggalkan Rennala untuk menjadi suami kedua Marika.' },
      ],
    },
  ],
};
