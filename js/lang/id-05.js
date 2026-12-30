// Chapter 5, bahasa 'id'. Dimuat setelah id.js.
Object.assign(LANGS.id.glossary, {
  'finger maiden': 'Finger Maiden: pendamping yang membantu Tarnished mengubah rune menjadi kekuatan.',
  melina: 'Melina: gadis tanpa tubuh yang menemani Tarnished menuju Erdtree.',
  torrent: 'Torrent: kuda roh tunggangan Tarnished.',
  'roundtable hold': 'Roundtable Hold: markas netral para Tarnished di luar Lands Between.',
  morgott: '||Morgott: putra Omen Marika yang diam-diam memerintah dan membela Leyndell.||',
});
LANGS.id.content[5] = {
  items: {
    'ch5-accept': { name: 'Terima', role: 'Perjanjian dimulai', detail: [
      'Rune adalah serpihan kekuatan yang didapat dari musuh. Melina mengubahnya menjadi kekuatanmu, tugas yang biasanya dilakukan gadis penuntun.',
      'Kamu juga menerima peluit untuk memanggil Torrent.',
    ], facts: [['Kamu dapat', 'Kekuatan dan Torrent'], ['Melina dapat', 'Diantar ke Erdtree']] },
    'ch5-ask': { name: 'Tanya dulu', role: 'Siapa kamu?', detail: [
      'Saat ini ia belum banyak bercerita. Belakangan ia mengaku lupa tujuan yang dulu diberikan ibunya.',
      'Yang ia ingat: ia lahir di kaki Erdtree, dan ibunya ada di dalam pohon itu.',
    ], facts: [['Wujud', 'Roh tanpa tubuh'], ['Mencari', 'Tujuan dari ibunya']] },
    'ch5-stormveil': { name: 'Stormveil', role: 'Kastel badai', detail: [
      'Di jalan menuju kastel, seorang bertanduk bernama Margit menghadangmu. Ia ingin mematahkan ambisi siapa pun yang mengejar takhta. ||Ia bukan anak buah Godrick. Jati dirinya terbuka di Leyndell.||',
      'Di dalamnya ada Godrick, si penyambung tubuh dari Chapter 4. Mengalahkannya memberimu Great Rune, biasanya yang pertama.',
    ], facts: [['Target', 'Godrick']] },
    'ch5-raya-lucaria': { name: 'Raya Lucaria', role: 'Akademi sihir', detail: [
      '||Rennala hidup dalam duka sejak ditinggal Radagon, memeluk telur pemberiannya.||',
      '||Murid-muridnya menganggap ratu yang patah hati itu tidak pantas memimpin, lalu menguncinya di perpustakaan akademi.||',
      '||Di dalam telur itu ada Great Rune yang ia pakai untuk melahirkan kembali murid-murid kecilnya, meski hasilnya tidak pernah sempurna. Kamu mengambil rune itu, tetapi Rennala tidak mati.||',
    ], facts: [['Target', '||Rennala||']] },
    'ch5-caelid': { name: 'Caelid', role: 'Festival perang', detail: [
      '||Radahn sudah kehilangan akal sejak melawan Malenia. Para prajuritnya menggelar festival pertempuran supaya sang jenderal bisa mati terhormat, dan kamu ikut bertarung.||',
      '||Setelah ia mati, bintang yang ia tahan bergerak lagi. Satu bintang jatuh di Limgrave dan membuka jalan ke Nokron, kota bawah tanah dari Chapter 1. Nasib Ranni pun ikut bergerak.||',
    ], facts: [['Target', '||Radahn||']] },
    'ch5-volcano': { name: 'Volcano Manor', role: 'Rumah pemberontak', detail: [
      '||Tanith, nyonya rumah ini, mengajakmu memburu sesama Tarnished sebagai bentuk perlawanan terhadap Erdtree. Pemburu terbaik dijanjikan bertemu tuannya, Rykard.||',
      '||Rahasianya: Rykard sudah menyatu dengan ular raksasa, dan para juara itu dijadikan makanannya. Senjata untuk melawannya adalah tombak yang konon dulu dipakai memburu ular raksasa yang tidak bisa mati. [?]||',
    ], facts: [['Target', '||Rykard||']] },
    'ch5-moon': { name: 'Menara Ranni', role: 'Awal kisah sampingan Ranni', detail: [
      '||Ranni memintamu mencari pisau tersembunyi di Nokron, senjata langka yang bisa melukai Two Fingers. Nokron ada di bawah tanah Limgrave: setelah Radahn kalah, bintang jatuh membuat kawah yang menjadi jalan turun ke sana. Itulah kota yang muncul di gambar saat rute ini dipilih.||',
      '||Ranni memakainya untuk membunuh Two Fingers miliknya. Alasannya: sebagai {Empyrean|empyrean}, ia dipilih untuk menjadi alat Two Fingers dan Greater Will. Membuang tubuhnya belum cukup untuk lepas, dan selama Two Fingers itu hidup ia tidak bisa menentukan zamannya sendiri. Harganya mahal: Blaidd adalah bayangan pemberian Two Fingers, yang dibuat untuk berbalik melawannya jika ia membangkang. Blaidd menolak, tetapi akhirnya menjadi gila dan tewas.||',
      '||Setelah itu kamu bisa berjanji setia kepadanya, dan itu membuka salah satu ending.||',
    ], facts: [['Terkait', 'Chapter 7']] },
  },
  slides: [
    {
      title: 'Bangun di negeri asing',
      text: 'Kamu, {Tarnished|tarnished} tanpa nama besar, tiba di Limgrave. Kamu tidak punya pasukan, hanya cahaya {Grace|grace} yang menuntun. Biasanya Tarnished didampingi seorang gadis penuntun yang disebut {Finger Maiden|finger maiden}, tetapi kamu tidak punya. Tujuannya jelas di atas kertas: kumpulkan {Great Rune|great rune}, masuk ke Erdtree, jadi {Elden Lord|elden lord}.',
      more: [
        'Di awal perjalanan kamu menemukan seorang gadis penuntun yang sudah tewas. Ditafsirkan dialah yang seharusnya mendampingimu. [?]',
      ],
    },
    {
      title: 'Teman seperjalanan',
      text: 'Tubuh {Melina|melina} pernah terbakar, jadi kini ia hanya roh. Ia menawarkan perjanjian: ia membantumu, dan kamu mengantarnya ke Erdtree. Ia lupa tujuan yang dulu diberikan ibunya, dan berharap menemukannya di sana. Ia juga memberimu {Torrent|torrent}, kuda roh yang setia. Menurut Melina, Torrent sendiri yang memilihmu.',
      more: [
        '||Ibunya ditafsirkan adalah Marika. [?]||',
      ],
    },
    {
      title: 'Markas para pemburu takhta',
      text: '{Roundtable Hold|roundtable hold} adalah tempat Tarnished berkumpul, dan letaknya di luar Lands Between. Melina yang pertama kali mengajakmu ke sana. {Two Fingers|two fingers} memberi arahan di sini lewat seorang penerjemah tua bernama Enia, karena mereka tidak bisa bicara langsung kepadamu. Bertarung dilarang menurut perjanjian bersama, tetapi semua orang punya rencana sendiri.',
      more: [
        'Setelah kunjungan pertama, kamu bisa berpindah ke sana lewat peta.',
        'Pemimpinnya Gideon, Tarnished yang mengumpulkan informasi lewat mata-mata dan juga ingin menjadi Elden Lord. ||Ingat namanya untuk Chapter 6.||',
        'Beberapa penghuni lain punya kisah sendiri yang membuka ending: ||Fia, Brother Corhyn, dan Dung Eater (Chapter 7).||',
      ],
    },
    {
      title: 'Pilih rutemu',
      text: 'Tujuan besarmu adalah Leyndell, ibu kota di kaki Erdtree. Untuk masuk ke sana kamu hanya butuh dua {Great Rune|great rune}, tidak perlu semuanya. Tidak ada urutan wajib, jadi kamu bebas memilih wilayah mana yang didatangi lebih dulu. Tiap tempat punya penguasa dan ceritanya sendiri. Klik tujuanmu.',
    },
    {
      title: 'Raja di balik topeng',
      text: 'Dua Great Rune membuka jalan ke Leyndell, ibu kota yang bertahan selama perang. Takhta di sana dijaga oleh ||{Morgott|morgott}, orang yang sama dengan Margit||. Ia membela pohon yang tidak pernah menerimanya. ||Lahir bertanduk, ia dikurung sejak kecil. Meski begitu, ia tetap mencintai Erdtree dan menyebut para demigod lain sebagai pengkhianat.||',
      more: [
        '||Ia memakai nama Margit karena rakyat tidak akan menerima raja seorang Omen. Hampir tidak ada yang tahu siapa penguasa mereka sebenarnya.||',
        '||Setelah kalah, ia memperingatkanmu: Erdtree akan menolakmu, sama seperti pohon itu dulu menolaknya.||',
      ],
      action: ['⚠ Buka topeng', 'Pasang lagi'],
    },
    {
      title: 'Pintu yang menolak',
      text: 'Kamu menang, tetapi {Erdtree|erdtree} tetap tertutup. Duri menghalangi pintunya dan menolak semua orang, termasuk kamu. Konon duri itu tumbuh sejak Elden Ring pecah. [?] Dua Great Rune, satu raja tumbang, dan jawabannya tetap tidak. Aturan lama ternyata buntu, tetapi Melina tahu satu jalan lain.',
      more: [
        '||Jalan lain yang diketahui Melina dianggap dosa terbesar.||',
      ],
      action: ['Dorong duri', 'Mundur'],
    },
    {
      title: 'Cek pemahaman',
      text: 'Kamu sudah mengikuti semua aturan, tetapi pintu Erdtree tetap menolakmu. Jalan yang benar sudah habis. Tinggal jalan yang terlarang, dan itu menunggumu di Chapter 6.',
      quiz: [
        { q: 'Apa tugas seorang Finger Maiden?', options: ['Menjaga pintu Erdtree', 'Memimpin Roundtable Hold', 'Membantu Tarnished mengubah rune menjadi kekuatan'], why: 'Kamu tidak punya pendamping seperti itu, jadi Melina yang mengambil alih tugasnya.' },
        { q: 'Apa yang diinginkan Melina?', options: ['Diantar ke Erdtree', 'Menjadi ratu', 'Pulang ke Caelid'], why: 'Ia lupa tujuan yang dulu diberikan ibunya, dan berharap menemukannya di sana.' },
        { q: 'Kenapa Two Fingers memakai Enia sebagai penerjemah?', options: ['Enia pemimpin para Tarnished', 'Mereka tidak bisa bicara langsung kepadamu', 'Mereka tinggal di dalam Erdtree'], why: 'Semua arahan mereka di Roundtable Hold disampaikan lewat perempuan tua itu.' },
        { q: 'Berapa Great Rune untuk masuk Leyndell?', options: ['Satu', 'Dua', 'Semua'], why: 'Kamu tidak perlu mengalahkan semua pemegangnya, dan bebas memilih wilayah mana yang didatangi lebih dulu.' },
        { q: 'Apa yang menutup pintu Erdtree?', options: ['Es', 'Pasukan raksasa', 'Duri'], why: 'Semua orang ditolak di sana, termasuk kamu yang sudah menang di Leyndell. Karena itu dibutuhkan jalan lain.' },
      ],
    },
  ],
};
