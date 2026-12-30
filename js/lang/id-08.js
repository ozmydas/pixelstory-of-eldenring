// Chapter 8, bahasa 'id'. Dimuat setelah id.js.
Object.assign(LANGS.id.glossary, {
  miquella: 'Miquella: putra Marika dan Radagon, kembaran Malenia||, bisa membuat orang mencintainya||.',
  'land of shadow': 'Land of Shadow: negeri yang disembunyikan Marika, tempat cerita DLC.',
  hornsent: 'Hornsent: kaum bertanduk yang dulu berkuasa di Land of Shadow dan memuliakan tanduk.',
  messmer: '||Messmer: putra Marika yang disembunyikan, pemimpin perang api di Land of Shadow.||',
  'st trina': 'St. Trina: ||sisi lain Miquella yang ia tinggalkan||, dikaitkan dengan tidur dan bunga ungu.',
  metyr: '||Metyr: ibu para Two Fingers, putri Greater Will yang ditinggalkan.||',
});
LANGS.id.content[8] = {
  items: {
    'Mata Hornsent': { name: 'Mata Hornsent', role: 'Korban', detail: [
      '||Bagi mereka, Messmer adalah pembantai yang membakar rumah.||',
      '||Mereka juga merasa dikhianati Marika. Tetapi mereka bukan tanpa dosa: merekalah yang dulu menyiksa kaum shaman.||',
    ], facts: [['Warna api', 'Merah']] },
    'Mata pasukan Messmer': { name: 'Mata pasukan Messmer', role: 'Prajurit', detail: [
      '||Mereka menjalankan perintah ratu, lalu ikut terkurung di negeri yang disembunyikan ini.||',
      '||Sebagian memberontak setelah tahu ada ular di dalam diri Messmer. Pemimpinnya Andreas dan putranya, Huw, yang dulu dianggap Messmer sebagai saudara seperjuangan. Mereka dikurung di makam bawah tanah.||',
    ], facts: [['Warna api', 'Abu-abu']] },
    'Mata Marika': { name: 'Mata Marika', role: 'Ibu dan korban', detail: [
      '||Yang jelas: kaum Hornsent menyiksa kaumnya, dan ia memerintahkan Messmer membasmi mereka.||',
      '||Kenapa ia lalu menyembunyikan putranya? Teks game versi Inggris menyebut rasa takut, meski ular di dalam diri Messmer sudah disegel. Versi Jepangnya tidak menyebut alasan, dan Marika sendiri tidak pernah menjelaskan. [?]||',
    ], facts: [['Warna api', 'Emas redup']] },
    'Leda': { name: 'Leda', role: 'Kesatria paling setia', detail: [
      'Pemimpin rombongan dan kesatria terakhir dari Needle Knights, pasukan khusus Miquella. ||Kesatria lainnya sudah tiada: pedang Leda sendiri yang menghabisi mereka.||',
      '||Tanpa pesona pun ia tetap percaya, lalu mulai mencurigai dan memburu teman-temannya, terutama Hornsent dan Ansbach.||',
      '||Di akhir ia menganggapmu ancaman bagi Miquella dan melawanmu. Ia mati masih berharap Miquella membuat dunia lebih lembut.||',
    ], facts: [['Warna lentera', 'Biru pucat']] },
    'Ansbach': { name: 'Ansbach', role: 'Pengikut lama Mohg', detail: [
      'Dulu komandan yang ditakuti di pasukan Mohg. ||Ia pernah menantang Miquella untuk membebaskan tuannya, tetapi kalah dan ikut terkena pesona.||',
      '||Setelah pesona hilang, ia sadar jasad Mohg akan dipakai untuk rencana Miquella. Ia ingin mengembalikan martabat tuannya.||',
      '||Kalau selamat dari Leda, ia bertarung di sisimu sampai pertarungan terakhir, lalu gugur di sana.||',
    ], facts: [['Warna lentera', 'Merah']] },
    'Hornsent': { name: 'Hornsent', role: 'Pencari balas dendam', detail: [
      'Dipanggil dengan nama kaumnya saja. ||Istri dan anaknya sudah tiada, dan kaumnya dibakar dalam perang api Messmer.||',
      '||Tujuannya adalah Messmer, bukan dewa baru. Ia ikut Miquella karena dijanjikan penebusan bagi kaumnya.||',
      '||Setelah Messmer mati pun ia belum puas. Dendamnya beralih ke Marika dan semua keturunannya.||',
    ], facts: [['Warna lentera', 'Jingga']] },
    'Thiollier': { name: 'Thiollier', role: 'Pemuja St. Trina', detail: [
      'Ahli racun yang penyendiri dan merasa dirinya tidak berguna. ||Hanya sekali St. Trina pernah memberinya tidur yang lembut, dan sejak itu ia terus merindukannya.||',
      '||Ia memilih Trina yang dibuang, bukan Miquella. Awalnya ia tidak percaya saat kamu menyampaikan bahwa Trina ingin Miquella dibunuh.||',
      '||Akhirnya ia menerima pesan itu dan bisa membantumu melawan Miquella.||',
    ], facts: [['Warna lentera', 'Ungu']] },
  },
  slides: [
    {
      title: 'Lengan dari kepompong',
      text: '||Di istana Mohg, {Miquella|miquella} tidak benar-benar pergi.|| Yang mengajakmu masuk adalah Leda, kesatria pengikut Miquella, yang ingin menyusul tuannya bersama teman-temannya. Menyentuh kepompong itu membawamu ke {Land of Shadow|land of shadow}, negeri yang disembunyikan dari dunia. Ini kisah sampingan, bukan kelanjutan dari salah satu ending.',
      more: [
        'Kisah ini terjadi setelah ||Radahn dan Mohg|| dikalahkan.',
        '||Ternyata Mohg bukan dalangnya. Menurut Ansbach, bekas anak buah Mohg, Miquella memikat Mohg dan memakainya untuk masuk ke negeri ini.||',
        'Negeri ini dinaungi Scadutree, bayangan dari Erdtree.',
      ],
      action: ['Sentuh kepompong', 'Mundur'],
    },
    {
      title: 'Asal-usul sang ratu',
      text: '||Marika berasal dari desa kecil kaum shaman. Kaumnya disiksa oleh {Hornsent|hornsent}, penguasa negeri ini, dalam ritual tempayan: manusia dipotong-potong dan dijejalkan ke dalam tempayan. Marika lolos, entah bagaimana caranya, dan kemudian menjadi dewi. Ini memberi sudut pandang baru: pendiri Golden Order pernah menjadi korban.||',
      more: [
        '||Kaum shaman dipilih karena daging mereka dipercaya mudah menyatu dengan daging orang lain.||',
        '||Ia menjadi dewi di Gate of Divinity, gerbang suci di puncak menara kaum Hornsent. Kaum Hornsent menganggapnya pengkhianatan. Bagaimana persisnya ia meraih kekuatan dewa tidak dijelaskan. [?]||',
        '||Ia pernah kembali untuk menyelimuti desanya dengan cahaya emas yang menyembuhkan, padahal sudah tidak ada yang tersisa untuk disembuhkan.||',
        '||Kaum shaman ditafsirkan sebagai bagian dari Numen yang disebut di Chapter 2. Game tidak menjelaskan hubungannya. [?]||',
      ],
    },
    {
      title: 'Anak yang disembunyikan',
      text: '||{Messmer|messmer}, putra Marika, memimpin perang api terhadap kaum Hornsent atas perintah ibunya sendiri. Marika juga menyembunyikannya bersama seluruh negeri itu. Meski ditinggalkan, ia tetap setia dan terus menjalankan perintah lama itu, sampai kamu melawannya di bentengnya, Shadow Keep. Tiap pihak melihat perang ini dengan mata yang berbeda.||',
      more: [
        '||Di dalam dirinya ada ular jahat. Marika menyegelnya dengan mengganti salah satu matanya. Messmer sendiri membenci apinya.||',
        '||Perang itu tidak pernah dikisahkan di luar, dan nama Messmer ditafsirkan sengaja dihapus dari sejarah. [?]||',
        '||Saat sekarat ia mengutuk ibunya. Ditafsirkan baru saat itu ia menerima bahwa dirinya dibuang. [?]||',
        '||Adik perempuannya yang punya penglihatan tentang api ditafsirkan sebagai Melina. [?]||',
      ],
    },
    {
      title: 'Jejak yang ditinggalkan',
      text: 'Miquella ingin menjadi dewa yang penuh kasih. Untuk itu, ia harus melepaskan semua yang mengikatnya pada diri lamanya. Di sepanjang jalan ia meninggalkan salib, dan di setiap salib ia membuang sebagian dirinya. ||Yang ia buang adalah tubuhnya, keraguannya, rasa takutnya, bahkan cintanya. Makin dekat ia dengan takhta dewa, makin sedikit yang tersisa dari dirinya.||',
      more: [
        '||Cinta yang ia buang adalah {St. Trina|st trina}, sisi lain dirinya. Trina tetap mencintainya meski dibuang. Karena itu ia meminta hal yang berat: bunuh Miquella sebagai bentuk ampunan, karena menjadi dewa akan memenjarakannya.||',
        'Pertanyaannya: ||masih bisakah ia menciptakan dunia penuh kasih setelah membuang cinta?||',
      ],
      action: ['Tinggalkan satu bagian', 'Pungut lagi'],
    },
    {
      title: 'Pesona yang patah',
      text: 'Para pengikut Miquella datang dari latar yang sangat berbeda: kesatria, bekas komandan pasukan Mohg, seorang Hornsent, dan ahli racun. Meski begitu, mereka tampak rukun. ||Ternyata itu karena pesonanya. Saat Miquella membuang {Great Rune|great rune} miliknya, pesona itu hilang dan persahabatan mereka retak. Kini tiap orang kembali mengejar keinginannya sendiri.||',
    },
    {
      title: 'Ibu para jari',
      text: '||{Metyr|metyr} adalah ibu semua Two Fingers dan putri {Greater Will|greater will}. Ia rusak, ditinggalkan, dan masih menunggu pesan yang tidak datang. Yang menuntunmu kepadanya adalah Count Ymir, penyihir sekaligus pendeta yang meneliti jari-jari itu. Pertemuan ini penting, karena anak-anak Metyr adalah jari-jari yang dulu membimbing Marika.||',
      more: [
        '||Menurut Ymir, Marika dan jari-jari yang membimbingnya sudah cacat sejak awal, karena ibu para jari sendiri rusak.||',
        '||Ymir punya kepentingan sendiri, jadi kesaksiannya perlu diragukan: ia ingin menggantikan Metyr sebagai ibu para jari. Setelah Metyr kalah, ia mencoba mengambil tempatnya dan gagal.||',
        '||Metyr sendiri sudah lama tidak menerima pesan. Jadi muncul tafsiran bahwa Two Fingers membimbing Marika tanpa pesan asli, dan sebagian "kehendak ilahi" di cerita utama hanyalah gema kosong. [?]||',
      ],
    },
    {
      title: 'Dewa dan pendampingnya',
      text: '||Di puncak Enir-Ilim, menara suci kaum Hornsent, Miquella kembali sebagai dewa bersama Radahn, yang jiwanya ditempatkan di tubuh Mohg. Radahn dan Mohg sudah kamu kalahkan di cerita utama, jadi tanpa sadar kamu ikut membuka jalannya. Kini kamu menghentikan Miquella dan Radahn, dan zaman penuh kasih yang ia janjikan tidak pernah terwujud.||',
      more: [
        '||Miquella berkata ada janji di antara mereka. Apakah Radahn pernah setuju tidak pernah dipastikan. [?]||',
        '||Zirah masa muda Radahn mengungkap bisikan di Aeonia, medan perangnya melawan Malenia: Miquella menunggunya sebagai pendamping. Versi Jepangnya jelas menyebut Malenia yang berbisik. Karena itu, serangan Malenia ditafsirkan sebagai bagian dari rencana Miquella. [?]||',
        '||Kenapa dihentikan? Miquella bisa memaksa siapa pun mencintainya. Ditafsirkan itu berarti kedamaian tanpa pilihan. [?]||',
        '||Apakah kamu menyelamatkan dunia atau memadamkan harapannya, silakan nilai sendiri.||',
      ],
    },
    {
      title: 'Seluruh cerita dalam satu garis',
      text: 'Sembilan simbol ini merangkum seluruh cerita, dari zaman purba sampai akhir perjalananmu. Dengan melihatnya berurutan, kamu bisa mengikuti bagaimana dunia ini dibangun, retak, lalu memanggil Tarnished kembali. Urutan beberapa peristiwa tertua tidak pasti. Keterangan tiap simbol ada di Catatan. Putar linimasa untuk melihat perjalanan dari Chapter 1 sampai sekarang.',
      more: [
        '1. Zaman purba: Crucible, raja naga, bintang emas (urutan tidak pasti [?])',
        '2. ||Marika meninggalkan desanya dan menjadi dewi||',
        '3. Zaman Erdtree: kematian dikunci, perang raksasa, ||perang api Messmer|| (urutan tidak pasti [?])',
        '4. Godfrey diusir, Radagon naik',
        '5. Malam Pisau Hitam',
        '6. The Shattering',
        '7. Tarnished kembali',
        '8. ||Land of Shadow (sampingan)||',
        '9. ||Erdtree terbakar, enam kemungkinan akhir||',
      ],
      action: ['Putar linimasa', 'Ulangi'],
    },
    {
      title: 'Cek pemahaman terakhir',
      text: 'Kamu sudah sampai di ujung cerita, dari zaman purba sampai Land of Shadow. Terima kasih sudah mengikutinya sampai sini. Masih ada lima pertanyaan terakhir untuk menguji apa yang kamu ingat dari chapter ini. Kalau ada yang terlupa, kembali saja ke slide sebelumnya. Semua pertanyaan memuat spoiler DLC, jadi boleh dilewati.',
      quiz: [
        { q: '||Siapa yang sebenarnya merencanakan "penculikan" Miquella?||', options: ['Malenia', 'Miquella sendiri', 'Rykard'],
          why: '||Menurut Ansbach, bekas anak buah Mohg, Miquella memikat Mohg dan memakainya untuk masuk ke Land of Shadow. Jadi Mohg bukan dalangnya.||' },
        { q: '||Siapa St. Trina?||', options: ['Sisi lain Miquella', 'Ibu Radahn', 'Ratu Hornsent'],
          why: '||Trina adalah cinta yang dibuang Miquella demi menjadi dewa. Meski dibuang, ia tetap mencintai Miquella.||' },
        { q: '||Apakah Radahn setuju menjadi pendamping Miquella?||', options: ['Ya, ia setuju', 'Tidak, ia menolak', 'Belum pasti'],
          why: '||Miquella berkata ada janji di antara mereka. Tetapi persetujuan dari pihak Radahn tidak pernah dipastikan.||' },
        { q: '||Siapa yang memimpin perang api terhadap kaum Hornsent?||', options: ['Leda', 'Messmer', 'Count Ymir'],
          why: '||Putra Marika ini menjalankan perintah ibunya sendiri. Marika lalu menyembunyikannya bersama seluruh negeri itu.||' },
        { q: '||Kenapa para pengikut Miquella tidak lagi rukun?||', options: ['Pesona Miquella hilang', 'Leda membubarkan mereka', 'Messmer mengadu domba mereka'],
          why: '||Pengaruh itu lenyap saat Miquella membuang Great Rune miliknya. Setelah itu tiap orang kembali mengejar keinginannya sendiri.||' },
      ],
    },
  ],
};
