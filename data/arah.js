// Bahan untuk halaman Arah hidup, Badan, dan panduan harian.
window.BLOOM = window.BLOOM || {};

// Kegiatan yang dicatat di "Tutup hari": mana yang memberi energi, mana yang menguras.
// Setelah 3–4 minggu, polanya jadi petunjuk passion yang jauh lebih jujur daripada menebak.
BLOOM.energyTags = [
  ['ngoding', 'Ngoding / AI'], ['hardware', 'Robot, IoT, alat'], ['edit', 'Edit video'], ['konten', 'Bikin konten / desain'],
  ['ngajar', 'Menjelaskan / mengajar'], ['inggris', 'Belajar bahasa Inggris'], ['riset', 'Riset / membaca / menulis'], ['orang', 'Ngobrol / ketemu orang'],
  ['jualan', 'Bisnis / jualan / negosiasi'], ['rapi', 'Merapikan / mengatur sistem'], ['olahraga', 'Olahraga / gerak'], ['lamar', 'Melamar kerja'], ['rumah', 'Urusan rumah / keluarga'], ['medsos', 'Scroll medsos']
];

// Enam kemungkinan jalur yang masuk akal dari latar belakangmu. Tidak ada yang harus dipilih sekarang:
// tugasmu hanya mencoba eksperimen kecil 2 minggu, lalu memberi nilai jujur.
BLOOM.paths = [
  { id: 'cv', name: 'AI / Computer Vision Engineer', color: 'sky',
    look: 'Melatih model deteksi, membangun sistem inspeksi visual, memasang AI di pabrik atau produk digital.',
    why: 'Skripsimu RT-DETR, proyek YOLO, dan pengalaman inspeksi cacat di Yamaha adalah bukti langsung. Ini jalur yang paling "nyambung" dengan ijazahmu.',
    exp: 'Dalam 2 minggu: rapikan 1 proyek (skripsi) jadi repo GitHub + video demo 1 menit, lalu tulis 1 posting LinkedIn tentang hasilnya.',
    first: 'Buka repo skripsi, tulis README: masalah, data, hasil (mAP), cara menjalankan.' },
  { id: 'auto', name: 'Automation / Process Engineer di manufaktur', color: 'mint',
    look: 'Memperbaiki proses produksi, memasang sensor dan otomasi, mengurangi cacat dan waktu tunggu di pabrik.',
    why: 'Kamu pernah di lantai produksi Yamaha dan paham kontrol, IoT, serta inspeksi. Kawasan industri Surabaya–Gresik–Sidoarjo–Pasuruan dekat denganmu.',
    exp: 'Dalam 2 minggu: tonton 3 video "a day in the life process engineer", ajak 1 alumni yang kerja di pabrik ngobrol 20 menit, dan lamar 5 posisi automation/process engineer.',
    first: 'Cari 1 alumni FTMM di LinkedIn yang jadi process/automation engineer, kirim pesan singkat yang sopan.' },
  { id: 'bumn', name: 'BUMN, Management Trainee, atau CPNS', color: 'butter',
    look: 'Jalur karier terstruktur dengan pelatihan, rotasi divisi, dan stabilitas. Seleksi panjang: administrasi, TKD/AKHLAK, psikotes, wawancara.',
    why: 'Cocok kalau kamu butuh stabilitas dan suka struktur. Gelar teknik + IPK 3,56 memenuhi syarat umum banyak program.',
    exp: 'Dalam 2 minggu: kerjakan 2 set latihan TKD/psikotes, pelajari nilai AKHLAK BUMN, dan siapkan dokumen (KTP, ijazah, transkrip, TOEFL, SKCK) dalam 1 folder.',
    first: 'Buat folder "Dokumen Lamaran" berisi scan dokumen dengan nama file rapi.' },
  { id: 's2', name: 'S2 luar negeri lewat LPDP atau beasiswa lain', color: 'lilac',
    look: 'Kuliah 1–2 tahun di bidang AI/robotika, riset, jejaring internasional, lalu kembali dengan posisi yang lebih kuat.',
    why: 'Kamu sedang membangun skor TOEFL. Topik skripsimu bisa jadi dasar rencana studi. Jalur ini juga memberi waktu untuk menemukan arah.',
    exp: 'Dalam 2 minggu: baca persyaratan LPDP, pilih 3 kampus dan 1 program, lalu tulis draf 1 halaman "kenapa aku ingin S2".',
    first: 'Baca halaman persyaratan LPDP, catat skor bahasa minimal dan dokumen yang diminta.' },
  { id: 'edu', name: 'Edukator & kreator konten edukasi', color: 'pink',
    look: 'Membuat materi belajar (bahasa Inggris, teknologi, AI) dalam bentuk video, kelas, atau produk digital; bisa kerja di edtech atau mandiri.',
    why: 'Kamu sudah mengedit untuk Azkie English dan membuat konten edukasi. Gabungan teknik + konten itu langka.',
    exp: 'Dalam 2 minggu: buat 3 konten pendek "AI/robotika dijelaskan sederhana", unggah, catat mana yang paling seru dibuat (bukan yang paling banyak view).',
    first: 'Tulis 10 ide judul konten dari hal yang kamu pelajari di kuliah.' },
  { id: 'free', name: 'Freelancer / solopreneur otomasi AI untuk UMKM', color: 'sky',
    look: 'Membuat chatbot, otomasi admin, atau sistem kecil berbasis AI untuk usaha kecil; dibayar per proyek.',
    why: 'Kamu bisa FastAPI, React, dan AI. Banyak UMKM butuh otomasi sederhana tapi tidak punya tim IT.',
    exp: 'Dalam 2 minggu: buat 1 demo otomasi (misalnya bot WhatsApp jawab pertanyaan katalog), tawarkan gratis ke 1 usaha kenalan untuk dapat testimoni.',
    first: 'Tanya 3 kenalan pemilik usaha: pekerjaan admin apa yang paling membuang waktu?' }
];

BLOOM.values = ['Stabilitas', 'Kebebasan', 'Belajar terus', 'Membantu orang', 'Penghasilan tinggi', 'Kreativitas', 'Keluarga dekat', 'Pengakuan', 'Petualangan / luar negeri', 'Dampak sosial', 'Keahlian teknis mendalam', 'Waktu luang', 'Iman & ibadah', 'Kesehatan'];

BLOOM.ikigai = [
  ['love', 'Yang aku suka', 'Kegiatan yang bikin lupa waktu. Lihat juga daftar "memberi energi" dari jurnalmu.'],
  ['good', 'Yang aku kuasai', 'Skill yang pernah dipuji orang atau terbukti di proyek: CV, edit video, menjelaskan…'],
  ['need', 'Yang dibutuhkan dunia', 'Masalah yang ingin kamu bantu selesaikan: pendidikan, industri, UMKM, kesehatan…'],
  ['paid', 'Yang bisa dibayar', 'Pekerjaan atau jasa yang memang ada lowongan/pembelinya.']
];

// Program gerak bertahap. Level naik otomatis tiap 2 minggu sejak mulai, bisa diubah di Pengaturan.
BLOOM.workout = [
  { lvl: 1, walk: 15, home: 12, note: 'Minggu 1–2: tujuannya cuma muncul. Pelan tidak apa-apa.' },
  { lvl: 2, walk: 20, home: 18, note: 'Minggu 3–4: tambah sedikit. Masih harus terasa "bisa".' },
  { lvl: 3, walk: 25, home: 22, note: 'Minggu 5–6: badan mulai terbiasa.' },
  { lvl: 4, walk: 30, home: 25, note: 'Minggu 7+: pertahankan. Konsisten lebih penting daripada berat.' }
];
BLOOM.homeRoutine = [
  ['Pemanasan: jalan di tempat + putar bahu', '2 menit'],
  ['Squat ke kursi (duduk-berdiri)', '10–12 kali'],
  ['Push-up dinding atau lutut', '8–10 kali'],
  ['Glute bridge (angkat pinggul berbaring)', '12 kali'],
  ['Lunge mundur bergantian', '8 kali per kaki'],
  ['Plank (boleh bertumpu lutut)', '20–30 detik'],
  ['Istirahat 1 menit, ulangi 2–3 putaran', ''],
  ['Pendinginan: tarik napas panjang + peregangan', '2 menit']
];
BLOOM.eatHabits = [
  ['air', 'Minum 8 gelas air'],
  ['protein', 'Ada protein + sayur di 2 kali makan'],
  ['manis', 'Tidak minum minuman manis'],
  ['malam', 'Tidak ngemil setelah jam 20.00']
];

// Ritual bangun: bikin 10 menit pertama begitu mudah sampai tidak ada alasan kembali ke kasur.
BLOOM.wakeRitual = [
  'Berdiri dulu, baru matikan alarm (alarm ditaruh jauh dari kasur)',
  'Ucapkan syukur: sebut satu hal yang kamu syukuri pagi ini',
  'Tarik napas panjang 3 kali sebelum melakukan apa pun',
  'Minum segelas air yang sudah disiapkan semalam',
  'Buka gorden atau keluar 5 menit: cahaya pagi memberi sinyal ke otak bahwa hari sudah mulai',
  'Cuci muka, rapikan kasur supaya tidak mengundang tidur lagi',
  'Pindah ruangan. Jangan buka medsos sebelum ritual selesai'
];
BLOOM.prepList = [
  'Baju untuk besok pagi (olahraga/rumah) sudah disiapkan',
  'Botol air penuh di dekat alarm',
  'HP dicas jauh dari kasur, alarm sudah dipasang',
  'Laptop dan bahan kerja besok siap di meja',
  'Sudah lihat jadwal besok di aplikasi ini'
];
// Cek sebelum kirim lamaran: mengatasi ceroboh dengan cara yang membosankan tapi ampuh.
BLOOM.applyCheck = [
  'Nama perusahaan dan posisi di surat lamaran sudah benar (bukan sisa lamaran sebelumnya)',
  'CV versi terbaru, format PDF, nama file rapi (Nama_CV_Posisi.pdf)',
  'Semua dokumen yang diminta sudah dilampirkan',
  'Subjek email / form sesuai format yang diminta',
  'Sudah dibaca ulang sekali dengan suara pelan'
];
