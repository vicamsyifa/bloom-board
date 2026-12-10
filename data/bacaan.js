var BLOOM = window.BLOOM = window.BLOOM || {};
// Bacaan pilihan. Untuk type 'artikel' (situs web), year = tahun diakses/diunggah. Jurnal: metadata dicek via PubMed/Crossref (Des 2026). Judul terjemahan Indonesia hanya dicantumkan jika terverifikasi.
BLOOM.reads = [
  // ---------- KEBIASAAN ----------
  {
    type: 'jurnal', topic: 'kebiasaan',
    title: 'How are habits formed: Modelling habit formation in the real world',
    author: 'Lally, van Jaarsveld, Potts & Wardle', year: 2010,
    why: 'Membuktikan bahwa kebiasaan terbentuk bertahap, bukan dalam 21 hari ajaib, jadi wajar kalau kamu belum otomatis.',
    takeaway: 'Rata-rata butuh sekitar dua bulan (rentangnya lebar) sampai sebuah kebiasaan terasa otomatis. Satu hari bolong tidak merusak prosesnya, yang penting kembali besoknya di jam dan tempat yang sama.',
    url: 'https://doi.org/10.1002/ejsp.674'
  },
  {
    type: 'jurnal', topic: 'kebiasaan',
    title: 'Implementation intentions and goal achievement: A meta-analysis of effects and processes',
    author: 'Gollwitzer & Sheeran', year: 2006,
    why: 'Obat untuk pola "bertindak tergantung mood": rencana jika-maka terbukti membantu orang benar-benar mulai.',
    takeaway: 'Ubah niat jadi kalimat "Jika [situasi], maka aku [aksi kecil]". Contoh: "Jika selesai sarapan, aku buka laptop dan kirim 1 lamaran."',
    url: 'https://doi.org/10.1016/S0065-2601(06)38002-1'
  },
  {
    type: 'jurnal', topic: 'kebiasaan',
    title: "Making health habitual: the psychology of 'habit-formation' and general practice",
    author: 'Gardner, Lally & Wardle', year: 2012,
    why: 'Ringkasan pendek dan gratis (open access) tentang cara praktis membangun kebiasaan sehat.',
    takeaway: 'Pilih satu aksi kecil, tempelkan pada pemicu harian yang sudah ada (mis. setelah gosok gigi), lalu ulangi di konteks yang sama sampai terasa otomatis.',
    url: 'https://doi.org/10.3399/bjgp12X659466'
  },
  {
    type: 'jurnal', topic: 'kebiasaan',
    title: 'Does monitoring goal progress promote goal attainment? A meta-analysis of the experimental evidence',
    author: 'Harkin, Webb, Chang, Prestwich, Conner, Kellar, Benn & Sheeran', year: 2016,
    why: 'Dasar ilmiah kenapa mencatat progres di Bloom Board itu berguna, bukan sekadar hiasan.',
    takeaway: 'Memantau progres membantu tercapainya tujuan, apalagi kalau dicatat secara fisik atau dibagikan ke orang lain. Centang kebiasaanmu setiap hari dan ceritakan progres mingguan ke satu teman.',
    url: 'https://doi.org/10.1037/bul0000025'
  },
  {
    type: 'buku', topic: 'kebiasaan',
    title: 'Atomic Habits (ID: Atomic Habits: Perubahan Kecil yang Memberikan Hasil Luar Biasa)',
    author: 'James Clear', year: 2018,
    why: 'Panduan populer yang praktis untuk membangun sistem, bukan mengandalkan motivasi.',
    takeaway: 'Buat kebiasaan baru sangat kecil (versi 2 menit) dan mudah dimulai. Contoh: "pakai sepatu olahraga", bukan "lari 5 km".',
    url: 'https://jamesclear.com/atomic-habits'
  },
  {
    type: 'artikel', topic: 'kebiasaan',
    title: 'How to form a habit (Research Digest)',
    author: 'British Psychological Society', year: 2026,
    why: 'Ringkasan gratis dan singkat dari studi Lally, enak dibaca kalau sedang malas membuka jurnal.',
    takeaway: 'Konsistensi konteks (waktu dan tempat yang sama) lebih penting daripada kesempurnaan. Pilih satu jam tetap untuk kebiasaan utamamu.',
    url: 'https://bps.org.uk/research-digest/how-form-habit'
  },

  // ---------- MENTAL ----------
  {
    type: 'jurnal', topic: 'mental',
    title: 'Behavioural activation for depression; an update of meta-analysis of effectiveness and sub group analysis',
    author: 'Ekers, Webster, Van Straten, Cuijpers, Richards & Gilbody', year: 2014,
    why: 'Saat merasa down, menunggu mood membaik dulu justru sering membuat kita makin diam. Behavioural activation membalik urutannya.',
    takeaway: 'Jadwalkan 1-2 aktivitas kecil yang bermakna atau menyenangkan setiap hari, lakukan walau belum mood, lalu catat perubahan perasaanmu sesudahnya.',
    url: 'https://doi.org/10.1371/journal.pone.0100100'
  },
  {
    type: 'jurnal', topic: 'mental',
    title: 'Effect of exercise for depression: systematic review and network meta-analysis of randomised controlled trials',
    author: 'Noetel et al.', year: 2024,
    why: 'Bukti besar (218 studi) bahwa gerak badan membantu mengurangi depresi, sekaligus mendukung target turun berat badan.',
    takeaway: 'Jalan kaki/jogging, yoga, dan latihan beban sama-sama membantu. Mulai dari jalan cepat 20-30 menit, 3x seminggu.',
    url: 'https://doi.org/10.1136/bmj-2023-075847'
  },
  {
    type: 'jurnal', topic: 'mental',
    title: 'Bibliotherapy in unipolar depression: a meta-analysis',
    author: 'Cuijpers', year: 1997,
    why: 'Menunjukkan bahwa buku self-help berbasis CBT (seperti Feeling Good) bisa jadi bantuan nyata, bukan sekadar bacaan motivasi.',
    takeaway: 'Baca buku CBT seperti buku kerja: kerjakan latihannya sedikit demi sedikit (mis. 1 latihan per hari), bukan dibaca cepat sampai habis.',
    url: 'https://doi.org/10.1016/s0005-7916(97)00005-0'
  },
  {
    type: 'buku', topic: 'mental',
    title: 'Feeling Good: The New Mood Therapy',
    author: 'David D. Burns', year: 1980,
    why: 'Buku CBT klasik yang paling sering dipakai dalam studi bibliotherapy untuk depresi.',
    takeaway: 'Saat muncul pikiran "aku gagal total", tulis pikiran itu, beri nama distorsinya (mis. semua-atau-tidak-sama-sekali), lalu tulis versi yang lebih adil dan realistis.',
    url: 'https://feelinggood.com'
  },
  {
    type: 'jurnal', topic: 'mental',
    title: 'Self-Compassion: Theory, Method, Research, and Intervention',
    author: 'Kristin D. Neff', year: 2023,
    why: 'Membantah mitos bahwa baik pada diri sendiri membuat malas, padahal itu justru membantu bangkit setelah gagal.',
    takeaway: 'Saat gagal (bangun kesiangan, lamaran ditolak), bicaralah pada dirimu seperti kepada sahabat: akui itu berat, ingat banyak orang mengalaminya, lalu pilih satu langkah kecil berikutnya.',
    url: 'https://doi.org/10.1146/annurev-psych-032420-031047'
  },
  {
    type: 'jurnal', topic: 'mental',
    title: 'Exploring compassion: a meta-analysis of the association between self-compassion and psychopathology',
    author: 'MacBeth & Gumley', year: 2012,
    why: 'Data meta-analisis: self-compassion yang lebih tinggi berkaitan kuat dengan depresi, cemas, dan stres yang lebih rendah.',
    takeaway: 'Perhatikan nada suara batinmu hari ini. Setiap kali mengkritik diri dengan kasar, tulis ulang kalimatnya dengan nada yang lebih ramah.',
    url: 'https://doi.org/10.1016/j.cpr.2012.06.003'
  },
  {
    type: 'artikel', topic: 'mental',
    title: 'Self-Compassion: latihan & meditasi terpandu (gratis)',
    author: 'Kristin Neff', year: 2026,
    why: 'Kumpulan latihan gratis dari peneliti utama self-compassion, cocok untuk hari-hari berat saat mencari kerja.',
    takeaway: 'Coba latihan "self-compassion break" 5 menit saat sedang kecewa: sadari rasa sakitnya, ingat kamu tidak sendirian, lalu beri dirimu kalimat yang menenangkan.',
    url: 'https://self-compassion.org'
  },

  // ---------- KARIER ----------
  {
    type: 'jurnal', topic: 'karier',
    title: 'Effectiveness of job search interventions: a meta-analytic review',
    author: 'Liu, Huang & Wang', year: 2014,
    why: 'Menunjukkan apa yang benar-benar membantu orang dapat kerja: skill mencari kerja dan motivasi, keduanya harus ada.',
    takeaway: 'Gabungkan latihan skill (perbaiki CV, latihan wawancara) dengan penjaga motivasi (target mingguan, dukungan teman). Cari 1 teman "job buddy" untuk saling cek tiap minggu.',
    url: 'https://doi.org/10.1037/a0035923'
  },
  {
    type: 'jurnal', topic: 'karier',
    title: 'Unemployment impairs mental health: Meta-analyses',
    author: 'Paul & Moser', year: 2009,
    why: 'Menjelaskan bahwa merasa down saat belum bekerja adalah reaksi yang umum dan nyata, bukan tanda kamu lemah.',
    takeaway: 'Menganggur memang membebani mental, jadi rawat dirimu secara sengaja: jaga jadwal harian, tetap bergerak, dan tetap terhubung dengan orang lain selama mencari kerja.',
    url: 'https://doi.org/10.1016/j.jvb.2009.01.001'
  },
  {
    type: 'buku', topic: 'karier',
    title: "So Good They Can't Ignore You",
    author: 'Cal Newport', year: 2012,
    why: 'Untuk kamu yang bingung "passion-ku apa": buku ini berargumen bahwa rasa cinta pada pekerjaan sering tumbuh setelah kita jago.',
    takeaway: 'Daripada menunggu passion, pilih 1 skill langka yang kamu punya (mis. deploy model CV) dan latih dengan sengaja setiap hari, lalu tunjukkan hasilnya ke publik.',
    url: 'https://calnewport.com'
  },
  {
    type: 'buku', topic: 'karier',
    title: 'Range (ID: Range: Mengapa Menguasai Beragam Bidang Bisa Membuat Kita Unggul di Dunia yang Semakin Khusus)',
    author: 'David Epstein', year: 2019,
    why: 'Kombinasi robotika, AI, editing video, dan bahasa Inggris yang kamu punya bukan "tidak fokus", tapi bisa jadi kekuatan.',
    takeaway: 'Anggap fase sekarang sebagai masa mencoba (sampling). Uji beberapa jalur secara kecil dan terukur, lalu perhatikan mana yang paling cocok.',
    url: 'https://www.gramedia.com/products/range-mengapa-menguasai-beragam-bidang-bisa-membuat-kita-unggul-di-dunia-yang-semakin-khusus'
  },

  // ---------- TUJUAN ----------
  {
    type: 'buku', topic: 'tujuan',
    title: 'Designing Your Life',
    author: 'Bill Burnett & Dave Evans', year: 2016,
    why: 'Mengajak memakai design thinking (yang dekat dengan dunia engineering) untuk merancang hidup dan karier.',
    takeaway: 'Buat 3 versi rencana 5 tahun yang berbeda (Odyssey Plan), lalu uji tiap versi dengan obrolan singkat dengan orang yang sudah menjalaninya (prototype conversation).',
    url: 'https://www.penguinrandomhouse.com/books/249885/designing-your-life-by-bill-burnett-and-dave-evans/9781101923092'
  },

  // ---------- FOKUS ----------
  {
    type: 'buku', topic: 'fokus',
    title: 'Deep Work (ID: Deep Work: Cara Berhasil Fokus di Dunia yang Ramai dan Penuh)',
    author: 'Cal Newport', year: 2016,
    why: 'Membantu masalah ceroboh dan kurang fokus: kerja mendalam tanpa distraksi menghasilkan kualitas yang jauh lebih baik.',
    takeaway: 'Jadwalkan 1 blok 60-90 menit sehari tanpa HP (taruh di ruangan lain) untuk satu tugas penting saja.',
    url: 'https://www.gramedia.com/products/deep-work-cara-berhasil-fokus-di-dunia-yang-ramai-dan-penuh'
  },
  {
    type: 'jurnal', topic: 'fokus',
    title: 'A wandering mind is an unhappy mind',
    author: 'Killingsworth & Gilbert', year: 2010,
    why: 'Pikiran yang sering melayang ternyata umum, dan cenderung membuat kita kurang bahagia.',
    takeaway: 'Saat sadar pikiranmu melayang, jangan marahi diri. Tarik napas sekali, sebut dalam hati tugas yang sedang dikerjakan, lalu lanjut.',
    url: 'https://doi.org/10.1126/science.1192439'
  },

  // ---------- BADAN (tidur & berat badan) ----------
  {
    type: 'jurnal', topic: 'badan',
    title: 'Effects of light on human circadian rhythms, sleep and mood',
    author: 'Blume, Garbazza & Spitschan', year: 2019,
    why: 'Menjelaskan kenapa cahaya pagi dan gelap malam membantu jam biologis, berguna untuk masalah susah bangun.',
    takeaway: 'Begitu bangun, langsung buka gorden atau keluar rumah kena cahaya pagi 10-15 menit. Malamnya, redupkan lampu dan layar menjelang tidur.',
    url: 'https://doi.org/10.1007/s11818-019-00215-x'
  },
  {
    type: 'jurnal', topic: 'badan',
    title: 'The role of sleep hygiene in promoting public health: A review of empirical evidence',
    author: 'Irish, Kline, Gunn, Buysse & Hall', year: 2015,
    why: 'Meninjau bukti tiap kebiasaan tidur (kafein, tidur siang, jadwal) supaya kamu tahu mana yang layak dicoba.',
    takeaway: 'Mulai dari satu hal: jam bangun yang sama setiap hari, termasuk akhir pekan. Batasi kafein setelah sore dan tidur siang maksimal sebentar.',
    url: 'https://doi.org/10.1016/j.smrv.2014.10.001'
  },
  {
    type: 'jurnal', topic: 'badan',
    title: 'Self-monitoring in weight loss: a systematic review of the literature',
    author: 'Burke, Wang & Sevick', year: 2011,
    why: 'Mencatat makanan, aktivitas, dan berat badan konsisten berkaitan dengan keberhasilan turun berat badan.',
    takeaway: 'Catat makan dan gerak setiap hari dengan cara paling simpel (foto makanan atau centang di app). Konsisten mencatat lebih penting daripada sempurna.',
    url: 'https://doi.org/10.1016/j.jada.2010.10.008'
  },

  // ---------- UANG ----------
  {
    type: 'buku', topic: 'uang',
    title: 'The Psychology of Money',
    author: 'Morgan Housel', year: 2020,
    why: 'Mengubah cara pandang soal uang: perilaku dan kesabaran lebih penting daripada kepintaran.',
    takeaway: 'Sisihkan tabungan dulu di awal setiap kali dapat uang (berapa pun kecilnya), baru belanjakan sisanya.',
    url: 'https://www.collaborativefund.com/blog/the-psychology-of-money/'
  },
  {
    type: 'artikel', topic: 'uang',
    title: 'Sikapi Uangmu: portal edukasi keuangan OJK',
    author: 'Otoritas Jasa Keuangan (OJK)', year: 2026,
    why: 'Sumber resmi berbahasa Indonesia untuk belajar anggaran, menabung, dan cara mengenali investasi/pinjol ilegal.',
    takeaway: 'Sebelum menaruh uang di produk keuangan apa pun, cek legalitasnya di OJK. Prinsip dasarnya: legal dan logis.',
    url: 'https://sikapiuangmu.ojk.go.id'
  },
  {
    type: 'artikel', topic: 'uang',
    title: 'Booklet Waspada Penipuan: Mengintai Kita, Ayo Lawan dan Hindari!',
    author: 'Otoritas Jasa Keuangan (OJK)', year: 2026,
    why: 'Saat sedang mencari kerja dan butuh uang, kita lebih rentan tergiur tawaran kerja/investasi palsu.',
    takeaway: 'Kenali pola penipuan (dibayar kecil dulu, lalu diminta deposit) dan simpan alamat pelaporan IASC OJK di HP-mu.',
    url: 'https://www.ojk.go.id/id/berita-dan-kegiatan/info-terkini/Documents/Pages/Booklet-Waspada-Penipuan-Scam-OJK/Booklet%20Waspada%20Penipuan%20Mengintai%20Kita%2c%20Ayo%20Lawan%20dan%20Hindari%21.pdf'
  }
];
