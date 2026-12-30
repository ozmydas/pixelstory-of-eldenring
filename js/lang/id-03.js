// Chapter 3, bahasa 'id'. Dimuat setelah id.js.
Object.assign(LANGS.id.glossary, {
  ranni: 'Ranni: putri Radagon dan Rennala, Empyrean yang menolak Two Fingers.',
  godwyn: 'Godwyn: putra Marika dan Godfrey, demigod pertama yang mati.',
  'black knives': 'Night of the Black Knives: malam pembunuhan Godwyn dengan pisau bertenaga Destined Death.',
  'black knife assassins': 'Black Knife Assassins: kelompok pembunuh perempuan bersenjata pisau hitam, pelaku pembunuhan Godwyn.',
  deathroot: 'Deathroot: akar kematian yang tumbuh akibat kematian Godwyn yang tidak tuntas.',
  'living death': 'Those Who Live in Death: orang mati yang bangkit karena pengaruh Deathroot.',
});
LANGS.id.content[3] = {
  items: {
    'c3 Godwyn': { name: 'Godwyn', role: 'Jiwanya mati, tubuhnya tinggal', detail: [
      'Putra Marika dan Godfrey, sangat dihormati. Ia pernah mengalahkan Fortissax, seekor naga purba, lalu bersahabat dengannya.',
      '||Fortissax tetap setia. Setelah Godwyn mati, ia melawan kematian yang tumbuh di dalam tubuh sahabatnya, sampai ia sendiri ikut rusak.||',
      'Pisau hitam membunuh jiwanya saja. Tubuhnya tidak ikut mati, sehingga tidak bisa kembali ke Erdtree sebagaimana mestinya.',
      'Tubuh itu dimakamkan di akar Erdtree, lalu terus tumbuh dan berubah wujud. Ini sumber kekacauan di slide berikutnya.',
    ], facts: [['Orang tua', 'Marika dan Godfrey'], ['Yang hilang', 'Jiwa'], ['Yang tersisa', 'Tubuh']] },
    'c3 Ranni': { name: 'Ranni', role: '||Tubuhnya mati, jiwanya bebas||', detail: [
      '||Di malam yang sama ia membunuh tubuhnya sendiri dengan kekuatan yang ia curi. Jiwanya pindah ke sebuah boneka.||',
      '||Tubuh lamanya, lengkap dengan separuh tanda kematian, bisa ditemukan di puncak Divine Tower of Liurnia, sebuah menara di wilayah Liurnia.||',
      '||Dengan tubuh pilihan itu hilang, Two Fingers tidak bisa lagi mengaturnya. Ia bebas mencari jalannya sendiri, yang berujung pada salah satu ending di Chapter 7.||',
    ], facts: [['Yang hilang', '||Tubuh||'], ['Yang tersisa', '||Jiwa||'], ['Tujuan', '||Bebas dari Two Fingers||']] },
    'c3 suspect Ranni': { name: 'Ranni', role: '||Dalang, menurut pengakuannya||', detail: [
      '||Ia mengaku mengatur pencurian dan pembuatan pisau.||',
      '||Alasannya juga ia katakan sendiri: ia tidak mau dikendalikan Two Fingers.||',
      '||Sejak itu keduanya saling mengutuk. Two Fingers terus mengirim pembunuh bayangan untuk memburunya. Kelanjutannya ada di Chapter 5.||',
    ], facts: [['Status', '||Terkonfirmasi||']] },
    'c3 assassins': { name: 'Para pembunuh', role: 'Pelaksana', detail: [
      'Kelompok pembunuh yang semuanya perempuan. Konon mereka berasal dari kaum {Numen|numen}, kaum yang sama dengan Marika, dan punya hubungan dekat dengannya. [?]',
      'Zirah perak dan jubah mereka mengelabui mata, sehingga mereka nyaris tak terlihat saat menyerang.',
      '||Pisau mereka diberi kekuatan secuil Destined Death yang dicuri Ranni. Itu sebabnya mereka bisa membunuh demigod.||',
      '||Pemimpinnya Alecto. Setelah malam itu ia dikurung di sebuah evergaol, yaitu penjara sihir, di dataran tinggi barat daya Liurnia. Tidak diketahui siapa yang mengurungnya. Kamu bisa melawannya di sana. [?]||',
      '||Tiche, putri Alecto, tewas melindungi ibunya saat keduanya melarikan diri dari ibu kota. Setelah mengalahkan Alecto, kamu bisa memanggil arwah Tiche untuk membantumu bertarung.||',
      'Kenapa mereka mau ikut dalam rencana ini tidak pernah dijelaskan. Ada juga petunjuk yang mengaitkan mereka dengan Eternal Cities. [?]',
    ], facts: [['Status', 'Pelaku pasti, motif misteri']] },
    'c3 Rykard': { name: 'Rykard', role: '||Sekutu Ranni||', detail: [
      'Saudara kandung Ranni, hakim kerajaan yang kelak memberontak terhadap Golden Order.',
      '||Pada malam itu Ranni memberinya imbalan: Blasphemous Claw, batu berukir kekuatan Destined Death, sebagai senjata cadangan kalau Maliketh harus dihadapi.|| Apa jasanya sampai diberi imbalan tidak dijelaskan. [?]',
    ], facts: [['Status', '||Terlibat, peran persisnya tidak jelas||']] },
    'c3 Marika': { name: 'Marika', role: 'Tersangka paling mengejutkan', detail: [
      'Ditafsirkan ia tahu atau bahkan ikut campur, karena kedekatan para pembunuh dengan kaumnya. Tidak ada bukti yang memastikan. [?]',
      'Yang membingungkan: Godwyn adalah putranya sendiri, dan kematian Godwyn konon mendorongnya menghancurkan Elden Ring (Chapter 4). Itu bisa dibaca sebagai duka, bisa juga sebagai rencana. [?]',
    ], facts: [['Status', 'Teori']] },
  },
  slides: [
    {
      title: 'Putri yang tidak mau dipilih',
      text: '{Ranni|ranni} adalah putri Radagon dan Rennala. {Two Fingers|two fingers} memilihnya sebagai {Empyrean|empyrean}, yaitu calon dewa yang bisa menggantikan Marika. Itu kehormatan besar, tetapi ia menolak hidupnya diatur. Masalahnya, selama masih memakai tubuh pilihan itu, ia tetap terikat. Untuk lepas, ia butuh jalan keluar yang ekstrem.',
      more: [
        'Seperti Marika yang dulu diberi Maliketh, Ranni diberi pelayan setia bernama Blaidd, pejuang setengah serigala. Blaidd dibesarkan bersamanya seperti saudara.',
        '||Two Fingers menanam pengaman di dalam diri Blaidd tanpa ia tahu: kalau Ranni membangkang, ia perlahan menjadi gila dan berbahaya baginya. Meski begitu, Blaidd tetap memihak Ranni.||',
      ],
    },
    {
      title: 'Pencurian yang mustahil',
      text: 'Ingat Chapter 2: kematian sejati, {Destined Death|destined death}, sudah dikunci dan dijaga Maliketh. Namun penjagaan itu ternyata bisa ditembus. ||Ranni mencuri secuil kekuatan itu dari Maliketh.|| Dari secuil itu dibuat pisau yang sanggup membunuh {demigod|demigod}. Pisau ini membawa kematian sejati kembali ke dunia, dan di slide berikutnya ia menemukan korbannya.',
      more: [
        '||Alasannya: Ranni ingin bebas. Sebagai Empyrean, tubuhnya sudah "dipesan" untuk menjadi dewi di bawah Greater Will dan Two Fingers. Ia tidak mau jadi boneka mereka.||',
        '||Jalan keluarnya adalah membuang tubuh itu. Ditafsirkan kematian biasa tidak cukup, karena sejak Destined Death disegel tidak ada kematian yang benar-benar tuntas. Maka ia butuh secuil kematian sejati itu. [?]||',
        '||Ranni sendiri yang melakukan ritual untuk memasukkan kematian itu ke dalam pisau. Bagaimana ia bisa mencurinya dari Maliketh tidak diceritakan. [?]||',
        '||Setelah kecolongan, Maliketh menyatukan sisa segel itu dengan tubuhnya sendiri supaya tidak dicuri lagi.||',
      ],
      action: ['Ambil serpihan', 'Kembalikan'],
    },
    {
      title: 'Satu malam, dua korban',
      text: 'Pada suatu malam berkabut di musim dingin, {para pembunuh berpisau hitam|black knife assassins} menyerang. {Godwyn|godwyn} tewas, demigod pertama yang mati di zaman ini. Kenapa ia yang dipilih sebagai korban tidak pernah dijelaskan dengan pasti. [?] Malam itu kelak disebut {Night of the Black Knives|black knives}. Klik tombol Godwyn dan Ranni untuk melihat apa yang aneh.',
      more: [
        '||Malam itu satu kematian terbelah dua. Ranni hanya mati tubuhnya, sedangkan jiwanya selamat. Godwyn hanya mati jiwanya. Ditafsirkan memang itu rencananya: separuh kematian yang lain harus ditanggung orang lain. [?]||',
        '||Buktinya ada di kedua tubuh: masing-masing menerima separuh tanda kematian (Cursemark of Death). Tanda itu seharusnya satu lingkaran penuh, tetapi terbelah karena dua demigod mati pada saat yang sama.||',
        '||Hasilnya: Ranni hidup sebagai jiwa di dalam boneka dan lepas dari Two Fingers. Godwyn jadi tubuh hidup tanpa jiwa, yang kelak memicu Deathroot.||',
      ],
    },
    {
      title: 'Tubuh yang terus tumbuh',
      text: 'Tubuh Godwyn, yang tidak ikut mati, menyatu dengan akar Erdtree dan terus berubah. Dari sana menyebar {Deathroot|deathroot}, akar kematian yang membuat orang mati bangkit. Mereka disebut {Those Who Live in Death|living death} dan diburu oleh Golden Order. Bagi sebagian orang mereka monster. Bagi yang lain, mereka korban yang tidak minta dilahirkan begitu.',
      more: [
        '||Perbedaan pandangan tentang mereka menjadi salah satu ending di Chapter 7.||',
        '||Pembela mereka adalah Fia, perempuan yang ingin memberi Godwyn kehidupan kedua dan menjadi ibu bagi orang-orang mati yang bangkit.||',
      ],
      action: ['Sebarkan akar', 'Tarik kembali'],
    },
    {
      title: 'Papan penyelidikan',
      text: 'Siapa saja yang terlibat dalam pembunuhan Godwyn? Pelaksananya sudah pasti, tetapi siapa yang ada di belakang mereka lebih rumit. Ada yang mengaku, ada yang hanya dicurigai. Perhatikan status di tiap kartu supaya fakta tidak tercampur dengan teori. Klik tiap nama di papan.',
    },
    {
      title: 'Cek pemahaman',
      text: 'Kematian Godwyn bukan akhir, melainkan pemicu. Satu malam itu membuat orang mati bangkit dan meninggalkan pertanyaan yang belum terjawab sampai sekarang. Berikutnya: Marika mengambil palu.',
      quiz: [
        { q: 'Kenapa Ranni menolak dipilih Two Fingers?', options: ['Ia takut pada Maliketh', 'Ia tidak mau hidupnya diatur', 'Ia ingin menjadi Elden Lord'], why: 'Menjadi Empyrean memang kehormatan besar. Namun selama memakai tubuh pilihan itu, ia tetap terikat.' },
        { q: 'Apa yang aneh dari kematian Godwyn?', options: ['Jiwanya mati, tubuhnya tidak', 'Ia hidup lagi sebagai raja', 'Ia menghilang'], why: 'Karena kematiannya tidak tuntas, ia tidak bisa kembali ke Erdtree sebagaimana mestinya.' },
        { q: 'Kenapa pisau itu bisa membunuh demigod?', options: ['Karena terbuat dari emas', 'Karena dikutuk raksasa', 'Karena mengandung Destined Death'], why: 'Itulah kematian sejati yang dulu dikunci dan dijaga Maliketh. Secuil saja cukup untuk membunuh demigod.' },
        { q: 'Apa akibat menyebarnya Deathroot?', options: ['Erdtree berbuah lagi', 'Orang mati bangkit', 'Naga purba kembali berkuasa'], why: 'Akar kematian ini menyebar dari tubuh Godwyn yang menyatu dengan akar Erdtree. Mereka yang terkena disebut Those Who Live in Death dan diburu Golden Order.' },
        { q: 'Apakah keterlibatan Marika terbukti?', options: ['Ya, ia mengakuinya', 'Ya, para pembunuh bersaksi', 'Tidak, itu teori'], why: 'Ia dicurigai karena para pembunuh konon dekat dengan kaumnya, tetapi tidak ada bukti yang memastikan.' },
      ],
    },
  ],
};
