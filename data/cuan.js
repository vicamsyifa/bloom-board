var BLOOM = window.BLOOM = window.BLOOM || {};
// Peluang penghasilan sampingan. Angka penghasilan = kisaran jujur dari lowongan publik (Des 2026) atau "bervariasi".
// Selalu cek ulang lowongan terbaru: tarif & ketersediaan proyek sering berubah.
BLOOM.cuan = [
  {
    name: 'Evaluasi & pelatihan AI (AI trainer)',
    cat: 'kerja-remote',
    fit: 'Kamu paham cara model AI bekerja, bisa Python, dan bilingual Indonesia-Inggris. Ini modal utama untuk menilai jawaban AI, menulis prompt, atau mengecek kode.',
    earn: 'Halaman Outlier untuk bahasa Indonesia menulis "hingga US$7,50/jam". Lowongan Mercor untuk ahli bahasa Indonesia tercantum sekitar US$17-30/jam. Proyek bisa berhenti mendadak, jadi anggap ini penghasilan tidak tetap.',
    time: '5-15 jam/minggu (fleksibel, tergantung proyek tersedia)',
    start: [
      'Siapkan CV dalam bahasa Inggris (ada lowongan yang menolak CV non-Inggris). Tonjolkan Python, computer vision, dan kemampuan bilingual.',
      'Daftar di 1-2 platform resmi lewat situsnya langsung, lalu kerjakan tes/assessment dengan teliti. Jangan buru-buru, karena ketelitian yang dinilai.',
      'Catat jam kerja dan bayaran tiap minggu di tabel sederhana supaya tahu tarif per jam yang sebenarnya.'
    ],
    platforms: [
      { name: 'Outlier (bahasa Indonesia)', url: 'https://outlier.ai/languages/id-id' },
      { name: 'Mercor', url: 'https://work.mercor.com' }
    ],
    risk: 'Proyek bisa kosong berminggu-minggu atau berhenti tanpa pemberitahuan. Banyak akun palsu yang mengaku "rekruter Outlier" di Telegram/WA: daftar hanya lewat situs resmi. Platform resmi tidak pernah meminta biaya. Hati-hati juga dengan lowongan yang meminta akses ke akun pribadimu.',
    test: 'Minggu 1: daftar dan selesaikan assessment. Minggu 2: kalau lolos, kerjakan minimal 5 jam, lalu hitung bayaran per jam dan seberapa menguras energi. Kalau tidak lolos, catat alasannya dan coba platform lain.'
  },
  {
    name: 'Jasa anotasi & dataset computer vision',
    cat: 'skill-jasa',
    fit: 'Kamu sudah pernah melatih YOLO/RT-DETR, jadi paham format label (bounding box, segmentasi) dan tahu kualitas data seperti apa yang membuat model bagus. Kamu bukan sekadar "tukang klik".',
    earn: 'Bervariasi. Tarif per gambar atau per proyek, tergantung kerumitan label. Lebih mahal kalau kamu menjual paket "label + cek kualitas + latih model awal".',
    time: '4-10 jam/minggu',
    start: [
      'Buat 1 contoh dataset kecil (mis. 200 gambar produk UMKM) yang dilabeli rapi di Roboflow/CVAT, lalu unggah hasilnya sebagai portofolio.',
      'Tulis deskripsi jasa: format yang didukung (YOLO, COCO), waktu pengerjaan, dan cara cek kualitas.',
      'Pasang gig di 1 platform dan tawarkan langsung ke 3 kenalan dari kampus/lab yang sedang mengerjakan riset CV.'
    ],
    platforms: [
      { name: 'Upwork', url: 'https://www.upwork.com' },
      { name: 'Fiverr', url: 'https://www.fiverr.com' }
    ],
    risk: 'Bayaran per gambar bisa sangat rendah kalau tidak dihitung waktunya. Jangan terima dataset berisi wajah/data pribadi tanpa kejelasan izin. Jangan mau dibayar di luar platform sebelum ada kontrak jelas.',
    test: 'Labeli 100 gambar sambil mengukur waktu, lalu hitung tarif minimum per gambar supaya dapat minimal Rp25 ribu/jam. Pasang gig dan lihat apakah ada pesan masuk dalam 2 minggu.'
  },
  {
    name: 'Proyek freelance computer vision / AI',
    cat: 'skill-jasa',
    fit: 'Ini skill paling langka yang kamu punya: melatih model deteksi objek, men-deploy dengan FastAPI, dan membuat dashboard React. Cocok untuk penghitung barang, deteksi APD, atau sistem absensi.',
    earn: 'Bervariasi, per proyek. Proyek kecil (latih model + API sederhana) biasanya dihargai lebih tinggi daripada jasa umum, tapi persaingan di platform global ketat.',
    time: '8-15 jam/minggu saat ada proyek',
    start: [
      'Rapikan 2 proyek terbaikmu di GitHub: README jelas, GIF demo, dan cara menjalankannya.',
      'Buat profil di 1 platform lokal dan 1 global. Judul profilnya spesifik, mis. "YOLO object detection + FastAPI deployment".',
      'Kirim 5 proposal per minggu ke proyek yang benar-benar cocok, tiap proposal dipersonalisasi (sebut masalah klien, bukan cuma skill-mu).'
    ],
    platforms: [
      { name: 'Upwork', url: 'https://www.upwork.com' },
      { name: 'Fastwork', url: 'https://fastwork.id' },
      { name: 'Projects.co.id', url: 'https://projects.co.id' },
      { name: 'Sribu (dulu Sribulancer)', url: 'https://www.sribu.com' }
    ],
    risk: 'Klien meminta "tes gratis" berupa pekerjaan penuh, atau scope membengkak tanpa tambahan bayaran. Selalu tulis lingkup kerja dan revisi di awal, dan pakai escrow platform. Jangan mengerjakan tugas kuliah/skripsi orang lain.',
    test: 'Kirim 10 proposal dalam 2 minggu dan catat berapa yang dibalas. Kalau 0, perbaiki profil/portofolio dulu sebelum menambah proposal.'
  },
  {
    name: 'Otomasi & chatbot untuk UMKM',
    cat: 'skill-jasa',
    fit: 'Gabungan Python, API, dan pemahaman AI. Banyak UMKM di Surabaya kewalahan membalas chat pelanggan, mencatat pesanan, atau rekap stok, dan kamu bisa mengotomasinya dengan n8n/Make.',
    earn: 'Bervariasi. Biasanya biaya pemasangan per proyek + biaya perawatan bulanan kecil. Mulai murah untuk 1-2 klien pertama demi testimoni.',
    time: '5-10 jam/minggu',
    start: [
      'Pelajari n8n atau Make (ada paket gratis/self-host) dan buat 1 demo: pesanan dari WhatsApp/Google Form otomatis masuk ke Google Sheets + notifikasi.',
      'Rekam video demo 60 detik, lalu tawarkan ke 5 UMKM yang kamu kenal (warung, olshop teman, laundry).',
      'Untuk WhatsApp, pakai jalur resmi (WhatsApp Business/API resmi). Hindari tools tidak resmi yang bisa membuat nomor klien diblokir.'
    ],
    platforms: [
      { name: 'n8n', url: 'https://n8n.io' },
      { name: 'Make', url: 'https://www.make.com' }
    ],
    risk: 'Nomor WhatsApp klien bisa diblokir kalau memakai bot tidak resmi atau spam. Data pelanggan klien wajib dijaga. Klien UMKM sering ragu bayar di depan, jadi pakai DP + termin.',
    test: 'Buat 1 demo dalam minggu pertama, lalu tawarkan ke 5 UMKM di minggu kedua. Ukurannya: minimal 1 yang mau mencoba (meski gratis/berbayar murah).'
  },
  {
    name: 'Editing video short-form (Reels/TikTok/Shorts)',
    cat: 'skill-jasa',
    fit: 'Kamu sudah mengedit video untuk brand belajar bahasa Inggris, artinya sudah ada portofolio nyata dan pengalaman kerja dengan klien.',
    earn: 'Bervariasi, per video atau paket bulanan. Paket bulanan (mis. 12 video/bulan) lebih stabil daripada per video.',
    time: '5-12 jam/minggu',
    start: [
      'Kumpulkan 6-8 video terbaik jadi satu reel portofolio (minta izin brand kalau perlu).',
      'Tentukan 1 niche (mis. edukasi/kursus, kreator bahasa Inggris) supaya pesan penawaranmu jelas.',
      'Pasang jasa di Fastwork/Fiverr dan DM 10 kreator edukasi yang konsisten upload tapi editannya masih sederhana.'
    ],
    platforms: [
      { name: 'Fastwork', url: 'https://fastwork.id' },
      { name: 'Fiverr', url: 'https://www.fiverr.com' }
    ],
    risk: 'Revisi tanpa batas dan klien menghilang setelah file dikirim. Kirim preview ber-watermark dulu, file final setelah lunas. Batasi revisi di kesepakatan.',
    test: 'Tawarkan ke 10 calon klien dalam 2 minggu. Kalau ada 1 yang order, catat waktu edit per video untuk menghitung tarif yang layak.'
  },
  {
    name: 'Kreator konten belajar bahasa Inggris untuk anak teknik',
    cat: 'konten',
    fit: 'Kamu sedang belajar TOEFL sendiri dan paham dunia konten edukasi. Sudut unik: "English untuk anak teknik/IT", misalnya kosakata wawancara kerja tech atau cara baca dokumentasi.',
    earn: 'Bervariasi dan lambat. Biasanya baru menghasilkan setelah berbulan-bulan konsisten (endorse, kelas kecil, produk digital). Anggap ini investasi jangka panjang, bukan uang cepat.',
    time: '3-6 jam/minggu',
    start: [
      'Pilih 1 platform saja (TikTok atau Instagram) dan 1 format berulang, mis. "1 istilah tech + cara pakainya dalam kalimat".',
      'Buat 6 konten sekaligus di akhir pekan (batching) supaya tidak bergantung mood harian.',
      'Upload 3x seminggu selama 4 minggu sebelum menilai hasil.'
    ],
    platforms: [
      { name: 'TikTok', url: 'https://www.tiktok.com' },
      { name: 'Instagram', url: 'https://www.instagram.com' }
    ],
    risk: 'Mudah kecewa kalau melihat angka views tiap hari. Jangan membeli followers. Hati-hati dengan tawaran "endorse" yang meminta kamu membayar dulu.',
    test: 'Upload 6 konten dalam 2 minggu. Ukur bukan views, tapi apakah kamu masih menikmati prosesnya dan ada minimal 1 komentar/pertanyaan nyata.'
  },
  {
    name: 'Tutor coding & robotik untuk anak',
    cat: 'mengajar',
    fit: 'Kamu lulusan Teknik Robotika & AI dan menguasai Arduino/IoT serta Python. Itu persis materi yang diajarkan banyak lembaga kursus coding anak.',
    earn: 'Contoh lowongan di Glints (Des 2026): instruktur Coding & AI paruh waktu remote Rp3-5 juta/bulan. Lowongan lain dibayar per jam sesi. Cek tiap lowongan.',
    time: '6-12 jam/minggu (biasanya sore/akhir pekan)',
    start: [
      'Siapkan 1 video demo mengajar 5 menit (mis. menjelaskan LED berkedip di Arduino untuk anak 10 tahun).',
      'Cari lowongan "coding teacher", "robotics coach", atau "tutor coding anak" di Glints/Jobstreet/Kalibrr, termasuk yang tatap muka di Surabaya.',
      'Lamar 5 lembaga dan cek ulasan perusahaannya dulu.'
    ],
    platforms: [
      { name: 'Glints', url: 'https://glints.com/id' },
      { name: 'Jobstreet', url: 'https://id.jobstreet.com' },
      { name: 'Kalibrr', url: 'https://www.kalibrr.com' }
    ],
    risk: 'Lembaga palsu yang meminta biaya pelatihan atau seragam/kit di depan. Lembaga resmi tidak memungut biaya dari pengajar. Perhatikan juga syarat bahasa (ada lowongan khusus untuk penutur bahasa Melayu).',
    test: 'Lamar 5 posisi dalam 2 minggu sambil mengajari 1 anak saudara/tetangga gratis 2 kali. Rasakan: apakah mengajar anak membuatmu berenergi atau terkuras?'
  },
  {
    name: 'Mentoring belajar IoT & Arduino (etis, bukan joki)',
    cat: 'mengajar',
    fit: 'Banyak mahasiswa teknik bingung saat merakit Arduino/IoT atau melatih YOLO. Kamu bisa mengajari mereka sampai paham, tanpa mengerjakan tugas mereka.',
    earn: 'Bervariasi, per sesi 60-90 menit atau paket beberapa sesi.',
    time: '3-6 jam/minggu',
    start: [
      'Tulis aturan jasa yang jelas: "Saya mengajari dan me-review, bukan mengerjakan tugas/skripsi."',
      'Buat 1 materi gratis (carousel/thread) tentang error Arduino yang paling umum sebagai pancingan.',
      'Tawarkan lewat jaringan alumni dan grup himpunan dengan cara sopan, pakai sistem sesi online terjadwal.'
    ],
    platforms: [],
    risk: 'Godaan menjadi joki skripsi/tugas: itu melanggar integritas akademik dan bisa merugikan reputasimu. Tolak dengan tegas. Minta bayar per sesi di depan supaya tidak di-ghosting.',
    test: 'Buka 3 slot sesi dalam 2 minggu (boleh harga perkenalan). Catat apakah kamu menikmati menjelaskan, dan apakah peserta merasa terbantu.'
  },
  {
    name: 'Produk digital kecil (template & panduan)',
    cat: 'produk-digital',
    fit: 'Kamu punya pengetahuan yang bisa dikemas: template proyek FastAPI+YOLO, panduan "setup Arduino dari nol", atau template Notion jadwal belajar TOEFL.',
    earn: 'Bervariasi dan sering kecil di awal. Penjualan sangat bergantung pada audiens. Biasanya baru jalan kalau digabung dengan konten.',
    time: '4-8 jam/minggu saat membuat, lalu 1-2 jam/minggu',
    start: [
      'Pilih 1 masalah sempit yang sering ditanyakan orang kepadamu.',
      'Buat versi sederhana (PDF/Notion/repo) dalam 1 minggu. Jangan perfeksionis.',
      'Pasang di platform toko digital lokal dan bagikan ke 2-3 komunitas yang relevan.'
    ],
    platforms: [
      { name: 'Lynk.id', url: 'https://lynk.id' },
      { name: 'KaryaKarsa', url: 'https://karyakarsa.com' },
      { name: 'Gumroad', url: 'https://gumroad.com' }
    ],
    risk: 'Menghabiskan waktu berminggu-minggu membuat produk yang tidak dicari orang. Validasi dulu dengan bertanya ke calon pembeli. Jangan menjual ulang materi berhak cipta milik orang lain.',
    test: 'Tanya 10 orang apakah mereka mau membayar untuk produk itu. Kalau minimal 3 bilang ya, buat versi pertama dan buka pre-order dalam 2 minggu.'
  },
  {
    name: 'Penulisan teknis (tutorial & dokumentasi)',
    cat: 'skill-jasa',
    fit: 'Kamu bisa menjelaskan hal teknis (CV, FastAPI, IoT) dan sedang melatih bahasa Inggris. Menulis tutorial sekaligus menjadi latihan writing TOEFL dan portofolio kerja.',
    earn: 'Bervariasi, per artikel/dokumen. Di awal lebih berguna sebagai portofolio yang membantu melamar kerja.',
    time: '3-6 jam/minggu',
    start: [
      'Tulis 2 tutorial publik (mis. "Deploy YOLO dengan FastAPI") dalam bahasa Inggris dan Indonesia di blog/GitHub.',
      'Minta 1 teman membaca untuk mengecek apakah langkahnya bisa diikuti.',
      'Tawarkan jasa dokumentasi README/API ke startup kecil atau klien freelance.'
    ],
    platforms: [
      { name: 'Upwork', url: 'https://www.upwork.com' },
      { name: 'LinkedIn', url: 'https://www.linkedin.com' }
    ],
    risk: 'Klien meminta "artikel contoh gratis" lalu memakainya tanpa membayar. Tunjukkan portofolio publik saja, jangan menulis artikel baru gratis.',
    test: 'Terbitkan 2 tutorial dalam 2 minggu. Catat waktu menulis dan respons pembaca (komentar, bintang GitHub, pesan).'
  },
  {
    name: 'Penerjemahan & subtitle EN-ID',
    cat: 'skill-jasa',
    fit: 'Kamu penutur asli bahasa Indonesia, sedang menguatkan bahasa Inggris, dan biasa mengedit video. Subtitle untuk video edukasi menggabungkan semua itu.',
    earn: 'Bervariasi. Ada juga lowongan AI berbasis bahasa Indonesia (mis. Mercor "Indonesian Linguistic Expert" tercantum US$30/jam saat dicek), tapi seleksinya ketat.',
    time: '3-8 jam/minggu',
    start: [
      'Buat 1 contoh subtitle bilingual untuk video edukasimu sendiri (pakai file .srt).',
      'Fokus ke niche yang kamu paham: teknologi, edukasi, AI.',
      'Pasang jasa di platform freelance dan cek lowongan linguistik bahasa Indonesia di platform AI.'
    ],
    platforms: [
      { name: 'Upwork', url: 'https://www.upwork.com' },
      { name: 'Mercor', url: 'https://work.mercor.com' }
    ],
    risk: 'Tarif sangat ditekan oleh terjemahan mesin. Jual kecepatan + akurasi istilah teknis. Waspadai "agensi" yang meminta biaya tes/sertifikasi.',
    test: 'Terjemahkan 1 video 5 menit sambil mengukur waktu. Kalau hasilnya rapi dan kamu menikmati, pasang 1 gig dan kirim 5 penawaran.'
  },
  {
    name: 'Affiliate produk (gadget/elektronik/buku)',
    cat: 'konten',
    fit: 'Kamu paham komponen elektronik, Arduino kit, dan tools belajar, jadi rekomendasimu bisa jujur dan berguna untuk pemula.',
    earn: 'Jujur saja: umumnya kecil, komisi beberapa persen per penjualan, dan butuh audiens dulu. Anggap ini bonus dari konten, bukan sumber utama.',
    time: '1-3 jam/minggu (menempel ke konten yang sudah kamu buat)',
    start: [
      'Daftar program affiliate marketplace resmi.',
      'Hanya rekomendasikan barang yang benar-benar kamu pakai (mis. starter kit Arduino, buku yang kamu baca).',
      'Selalu beri tahu penonton bahwa itu link affiliate.'
    ],
    platforms: [
      { name: 'Shopee Affiliate', url: 'https://affiliate.shopee.co.id' }
    ],
    risk: 'Skema "affiliate" palsu yang meminta deposit atau membeli paket dulu, itu bukan affiliate melainkan penipuan. Jangan mempromosikan pinjol/investasi ilegal.',
    test: 'Tambahkan link affiliate di 4 konten selama 2 minggu dan lihat jumlah klik. Kalau hampir nol, fokuskan energi ke opsi lain dulu.'
  }
];

BLOOM.cuanWarn = [
  'Diminta bayar/deposit di depan (biaya pendaftaran, pelatihan, seragam, "aktivasi akun") = hampir pasti penipuan. Perusahaan resmi membayarmu, bukan sebaliknya.',
  'Kerja "gampang" seperti like video, subscribe, atau review produk lewat grup Telegram/WhatsApp: awalnya dibayar kecil, lalu diminta deposit untuk "tugas premium". Satgas PASTI OJK berulang kali memperingatkan modus ini.',
  'Gaji tidak masuk akal untuk kerja sangat ringan, rekruter memakai akun pribadi, mendesakmu cepat memutuskan, atau tidak ada wawancara resmi.',
  'Diminta kirim foto KTP + selfie, kode OTP, PIN, atau "pinjam/sewa" rekening bank. Rekeningmu bisa dipakai untuk kejahatan. Jangan pernah berikan OTP ke siapa pun.',
  'Kalau sudah terlanjur transfer ke penipu, segera lapor ke Indonesia Anti-Scam Centre (iasc.ojk.go.id) dan bankmu. Makin cepat lapor, makin besar peluang rekening pelaku diblokir.'
];
