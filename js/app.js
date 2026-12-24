{
const B = window.BLOOM || {};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const today = () => ymd(new Date());
const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };
const diffDays = (a, b) => Math.round((parseYmd(b) - parseYmd(a)) / 864e5);
const dow = s => parseYmd(s).getDay();
const fmtDate = s => parseYmd(s).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
const fmtShort = s => parseYmd(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
const nowHM = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const hm2m = s => { const [h, m] = String(s || '0:0').split(':').map(Number); return h * 60 + (m || 0); };
const m2hm = m => `${pad(Math.floor(((m % 1440) + 1440) % 1440 / 60))}:${pad(((m % 60) + 60) % 60)}`;
const rp = n => (n < 0 ? '−' : '') + 'Rp ' + Math.abs(Math.round(n || 0)).toLocaleString('id-ID');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const DOW = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const DOW3 = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const WEEK = [1, 2, 3, 4, 5, 6, 0];
const live = o => Object.entries(o || {}).filter(([, v]) => v && !v.del);
const stamp = o => { o.u = Date.now(); return o; };
const TOEFL_URL = 'https://vicamsyifa.github.io/toefl-30-hari/';
const SKD_URL = 'https://garytheznailzz.github.io/skd-cpns/';
// Roadmap SKD 24 Des 2026 – 31 Jan 2027 (data/skd.js). Hari 's' = simulasi, selain itu hari belajar biasa.
const SKD_DAY = Object.fromEntries(((window.SKD || {}).roadmap || []).map(r => [r[0], { title: r[1], sim: r[3] === 's', src: r[4] }]));
const SKD_SIM = { app: 'di aplikasi SKD', bkn: 'di laman CAT resmi BKN', buku: 'dengan satu paket dari buku' };

/* ---------- kebiasaan bawaan ---------- */
// days: 0 = Minggu … 6 = Sabtu. every: berulang tiap N hari (bodycare). kind: kebiasaan yang punya layar khusus.
const ALL = [0, 1, 2, 3, 4, 5, 6], WD = [1, 2, 3, 4, 5];
const H0 = [
  { id: 'bangun', kind: 'wake', name: 'Bangun & langsung berdiri', time: '05:30', min: 10, days: ALL, target: 'Kaki di lantai sebelum alarm kedua, lalu ritual 10 menit. Tidak kembali ke kasur.', mini: 'Berdiri, minum air, buka gorden' },
  { id: 'gerak', kind: 'gerak', name: 'Olahraga', time: '05:45', min: 0, days: ALL, target: 'Konsisten dulu, bukan berat. Level naik tiap 2 minggu.', mini: 'Jalan 5 menit di luar rumah' },
  { id: 'inggris', name: 'Bahasa Inggris · TOEFL 30 Hari', time: '07:30', min: 45, days: [1, 2, 3, 4, 5, 6], target: 'Selesaikan tugas hari ini di aplikasi TOEFL 30 Hari. Target: skor naik.', mini: '10 kartu kosakata saja', link: TOEFL_URL },
  { id: 'lamar', kind: 'lamar', name: 'Kirim 3 lamaran', time: '08:30', min: 60, days: WD, target: 'Minimal 3 lamaran terkirim dan tercatat hari ini', mini: 'Kirim 1 lamaran' },
  { id: 'ceklamar', name: 'Cek email & status lamaran', time: '09:30', min: 10, days: WD, target: 'Balas email, perbarui status, follow-up lamaran 7+ hari', mini: 'Buka email sekali' },
  { id: 'course', kind: 'course', name: 'Lanjutkan course', time: '10:00', min: 45, days: [1, 3, 5], target: 'Sertifikat selesai lalu diunggah ke LinkedIn', mini: 'Tonton 1 video course' },
  // Satu blok utuh 3 jam. Urutan dan menitnya sama dengan "Jam SKD" di aplikasi SKD.
  { id: 'skdblok', kind: 'skd', name: 'Jam SKD', time: '10:45', min: 180, days: ALL, target: 'Tes ingatan, buku, pelatih, lalu asah kelemahan. Istirahat sudah termasuk.', mini: 'Satu blok versi mini, 10 menit', link: SKD_URL },
  { id: 'skdsim', kind: 'skd', sim: true, name: 'Jam SKD: simulasi', time: '08:15', min: 180, days: ALL, target: '110 soal dalam 100 menit tanpa jeda, lalu bedah 10 soal yang salah', mini: 'Simulasi mini 25 soal', link: SKD_URL },
  { id: 'peluang', kind: 'peluang', name: 'Radar peluang: beasiswa, BUMN, CPNS', time: '15:45', min: 30, days: [2, 5], target: 'Cek 3 sumber resmi, simpan peluang yang cocok beserta tenggatnya', mini: 'Buka 1 sumber resmi' },
  { id: 'azkie', name: 'Editan Azkie English', time: '14:00', min: 90, days: [2, 4, 6], target: 'Editan selesai sesuai tenggat', mini: 'Kerjakan 15 menit dulu' },
  { id: 'kulik', kind: 'kulik', name: 'Kulik bisnis / konten', time: '16:00', min: 45, days: [3, 6], target: 'Rabu: peluang cuan & bisnis. Sabtu: konten. Catat 1 temuan.', mini: 'Tulis 3 ide di catatan' },
  { id: 'uang', kind: 'uang', name: 'Catat uang hari ini', time: '20:30', min: 3, days: ALL, target: 'Semua pengeluaran dan pemasukan hari ini tercatat', mini: 'Catat pengeluaran terbesar' },
  { id: 'skincare', name: 'Skincare malam', time: '21:00', min: 10, days: ALL, target: 'Cuci muka, toner/serum, pelembap', mini: 'Cuci muka + pelembap' },
  { id: 'besok', kind: 'prep', name: 'Siapkan besok', time: '21:15', min: 10, days: ALL, target: 'Besok pagi tinggal jalan, tanpa mikir', mini: 'Pasang alarm jauh dari kasur' },
  { id: 'tutup', kind: 'close', name: 'Tutup hari: 3 kemenangan', time: '21:30', min: 5, days: ALL, target: 'Tulis 3 hal kecil yang berhasil + kegiatan yang memberi energi', mini: 'Tulis 1 kemenangan' },
  { id: 'bodycare', name: 'Bodycare', time: '15:00', min: 45, days: [0], every: 14, anchor: '2026-12-13', target: 'Scrub/lulur, masker rambut, potong kuku', mini: 'Scrub saja' },
  { id: 'review', kind: 'review', name: 'Review mingguan', time: '19:30', min: 20, days: [0], target: 'Lihat minggu ini, pilih 1 fokus minggu depan', mini: 'Jawab 1 pertanyaan review' }
];
const HOW = {
  bangun: B.wakeRitual || [],
  inggris: ['Buka aplikasi TOEFL 30 Hari (tombol di bawah)', 'Kerjakan langkah hari ini berurutan dari atas', 'Kalau waktunya habis, tandai yang selesai saja. Besok lanjut'],
  lamar: ['Buka Peluang → Cari cepat atau Radar, pilih 3 lowongan yang syaratnya kamu penuhi minimal 60%', 'Sesuaikan CV dan surat lamaran untuk setiap lowongan', 'Buka "Cek sebelum kirim" di form Tambah lamaran', 'Kirim, lalu langsung catat di Lamaran supaya hitungan harian terisi'],
  ceklamar: ['Buka email (termasuk folder spam/promosi)', 'Perbarui status lamaran yang ada kabarnya', 'Follow-up lamaran yang sudah 7+ hari tanpa kabar (template ada di Lamaran)'],
  course: ['Lanjutkan dari video/modul terakhir', 'Tulis 1 hal yang kamu pelajari di catatan', 'Perbarui persen progres course di Pengaturan', 'Kalau sertifikat sudah keluar: LinkedIn → Add section → Licenses & certifications'],
  skdblok: ['Buka aplikasi SKD 2027 di laptop. HP di ruangan lain', 'Menit 0: tes ingatan, 10 menit', 'Menit 10: Buku Paten, 60 menit, lalu catat halaman', 'Menit 70: istirahat dan makan, 30 menit', 'Menit 100: pelatih dan soal, 45 menit', 'Menit 145: berdiri dan minum, 5 menit', 'Menit 150: asah kelemahan, 30 menit', 'Tutup aplikasi. Tidak ada tugas SKD lagi hari ini'],
  skdsim: ['Buka aplikasi SKD 2027. Siapkan kertas dan pensil', 'Menit 0: tes ingatan, 10 menit', 'Menit 15: simulasi 110 soal, 100 menit tanpa jeda', 'Menit 115: istirahat 20 menit', 'Menit 135: bedah 10 soal yang salah, 45 menit'],
  peluang: ['Buka Peluang → Sumber resmi, cek 3 sumber yang disarankan hari ini', 'Simpan yang cocok ke "Daftarku" beserta tenggatnya', 'Tandai sumber yang sudah dicek'],
  azkie: ['Lihat daftar editan dan tenggatnya', 'Kerjakan yang tenggatnya paling dekat', 'Ekspor, kirim, dan catat pemasukannya di Uang kalau sudah dibayar'],
  kulik: ['Rabu: buka Peluang → Cuan, pilih 1 ide, kerjakan langkah pertamanya', 'Sabtu: rencanakan atau buat 1 konten', 'Catat 1 temuan di Arah hidup → Eksperimen'],
  uang: ['Buka riwayat e-wallet/m-banking dan struk hari ini', 'Catat semua pengeluaran dan pemasukan', 'Lihat "sisa aman per hari" di halaman Uang'],
  skincare: ['Cuci muka', 'Toner atau serum', 'Pelembap', 'Malam ini tidur jam berapa? Siapkan diri'],
  besok: ['Lihat jadwal besok', 'Tulis tugas pertama besok + satu hal kecil yang kamu tunggu', 'Siapkan barang, pasang alarm jauh dari kasur'],
  tutup: ['Tulis 3 kemenangan kecil (sekecil apa pun)', 'Pilih kegiatan yang memberi energi dan yang menguras', 'Centang kebiasaan makan hari ini'],
  bodycare: ['Scrub atau lulur badan', 'Masker rambut', 'Potong kuku tangan dan kaki', 'Ganti sprei kalau sempat'],
  review: ['Buka halaman Review', 'Lihat angka minggu ini tanpa menghakimi diri', 'Jawab 4 pertanyaan, pilih 1 fokus minggu depan']
};

/* ---------- penyimpanan ---------- */
const KEY = 'bloom.v2';
const blank = () => ({
  settings: { u: 0, name: 'Vica', wake: '05:30', sleep: '22:00', start: today(), apTarget: 3, height: 0, goalKg: 0, course: '', coursePct: 0, courseEnd: '', toefl: TOEFL_URL, apTotal: 100, apDeadline: '2026-12-31', radarSeen: '', },
  habits: {}, log: {}, apps: {}, wish: {}, opps: {}, checked: {}, tx: {}, budget: { u: 0, cats: {}, save: 0 }, goals: {}, body: {}, compass: {}, paths: {}, exps: {}, reviews: {}, reads: {}, acc: {}, debts: {}, bills: {}
});
let S = null;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
if (!S || !S.settings) S = blank();
{ const b = blank(); for (const k in b) if (S[k] == null) S[k] = b[k]; S.settings = Object.assign(b.settings, S.settings); }
const localSave = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Gagal menyimpan di browser ini'); } };
const save = () => { localSave(); if (window.__bloomSync) window.__bloomSync(); };
const setS = (k, v) => { S.settings[k] = v; stamp(S.settings); };

// Gabungan data dua perangkat: setiap catatan punya cap waktu "u", yang terbaru menang.
function mergeState(a, b) {
  if (a == null) return b; if (b == null) return a;
  if (typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) return b;
  if ('u' in a || 'u' in b) return (a.u || 0) >= (b.u || 0) ? a : b;
  const o = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = k in a && k in b ? mergeState(a[k], b[k]) : (k in a ? a[k] : b[k]);
  return o;
}

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => t.hidden = true, 2800); }
function modal(html) { $('#modalBody').innerHTML = html; $('#modal').hidden = false; const f = $('#modalBody [autofocus]'); if (f) f.focus(); }
function closeModal() { $('#modal').hidden = true; if (focusT.id && !focusT.end) focusT.id = null; }
$('#modalX').onclick = closeModal;
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });

/* ---------- jadwal ---------- */
const habit = id => { const d = H0.find(h => h.id === id); const o = S.habits[id]; return o && o.del ? null : Object.assign({}, d || {}, o || {}, { id }); };
const habits = () => { const ids = [...H0.map(h => h.id), ...Object.keys(S.habits).filter(k => !H0.some(h => h.id === k))]; return ids.map(habit).filter(h => h && h.name); };
const weekNo = d => Math.max(0, Math.floor(diffDays(S.settings.start, d) / 7));
const wLevel = d => (B.workout || [])[Math.min((B.workout || []).length - 1, Math.floor(weekNo(d) / 2))] || { lvl: 1, walk: 15, home: 12, note: '' };
const homeDay = d => [1, 3, 5].includes(dow(d));
function view_(h, d) {
  // versi kebiasaan untuk tanggal tertentu (nama dan menit olahraga berubah sesuai hari dan level)
  const x = Object.assign({}, h);
  if (h.kind === 'gerak' && !(S.habits.gerak && S.habits.gerak.min)) {
    const L = wLevel(d), home = homeDay(d);
    x.name = home ? 'Olahraga: latihan di rumah' : dow(d) === 0 ? 'Olahraga: jalan santai / sepeda' : 'Olahraga: jalan cepat';
    x.min = home ? L.home : L.walk; x.lvl = L.lvl;
    x.target = `Level ${L.lvl}. ${L.note}`;
  }
  if (h.kind === 'lamar') x.name = `Kirim ${dailyTarget()} lamaran`;
  if (h.kind === 'course' && S.settings.course) x.name = 'Course: ' + S.settings.course;
  if (h.kind === 'skd' && SKD_DAY[d] && ['skdblok', 'skdsim'].includes(h.id)) x.target = h.id === 'skdblok' ? `Hari ini: ${SKD_DAY[d].title}. ${h.target}` : `${SKD_DAY[d].title}, ${SKD_SIM[SKD_DAY[d].src] || ''}. ${h.target}`;
  if (h.kind === 'kulik') x.name = dow(d) === 6 ? 'Kulik konten' : 'Kulik bisnis & peluang cuan';
  return x;
}
function activeOn(h, d) {
  if (h.off || !(h.days || []).includes(dow(d))) return false;
  if (h.kind === 'skd') return !!SKD_DAY[d] && SKD_DAY[d].sim === !!h.sim;
  if (h.every) return ((diffDays(h.anchor || S.settings.start, d) % h.every) + h.every) % h.every === 0;
  return true;
}
const dayLog = d => S.log[d] || (S.log[d] = { u: 0, done: {} });
const touchLog = d => stamp(dayLog(d));
function plan(d) {
  const L = S.log[d] || {};
  const list = habits().filter(h => activeOn(h, d)).map(h => view_(h, d));
  (L.extra || []).forEach(x => list.push({ id: 'x:' + x.id, name: x.t, time: x.time || '', min: x.min || 0, extra: true, target: 'Tugas tambahan hari ini' }));
  return list.sort((a, b) => (a.time ? hm2m(a.time) : 2000) - (b.time ? hm2m(b.time) : 2000));
}
function sentOn(d) { return live(S.apps).filter(([, a]) => a.d === d).length; }
// 1 = selesai, 0.5 = versi mini, 0 = belum
function doneVal(h, d) {
  const L = S.log[d] || {}, m = (L.done || {})[h.id];
  if (h.extra) { const x = (L.extra || []).find(e => 'x:' + e.id === h.id); return x && x.done ? 1 : 0; }
  if (h.kind === 'lamar') { const n = sentOn(d); if (n >= dailyTarget()) return 1; if (n >= 1) return Math.max(0.5, m || 0); }
  if (h.kind === 'wake' && L.wake) return m === 0.5 ? 0.5 : 1;
  if (h.kind === 'uang' && (L.noSpend || live(S.tx).some(([, t]) => t.d === d))) return 1;
  if (h.kind === 'close' && (L.wins || []).filter(Boolean).length) return (L.wins || []).filter(Boolean).length >= 3 ? 1 : 0.5;
  if (h.kind === 'prep' && (S.log[addDays(d, 1)] || {}).plan) return 1;
  if (h.kind === 'review' && S.reviews[weekKey(d)] && !S.reviews[weekKey(d)].del) return 1;
  return m || 0;
}
function dayScore(d) {
  const p = plan(d); if (!p.length) return { n: 0, done: 0, r: 0 };
  const done = p.reduce((s, h) => s + (doneVal(h, d) ? 1 : 0), 0);
  return { n: p.length, done, r: done / p.length };
}
const notZero = d => dayScore(d).done >= 2;
function streak() { let n = 0, d = today(); if (!notZero(d)) d = addDays(d, -1); while (notZero(d) && n < 999) { n++; d = addDays(d, -1); } return n; }
const weekKey = d => { const x = parseYmd(d); const k = (x.getDay() + 6) % 7; x.setDate(x.getDate() - k); return ymd(x); };

/* ---------- bunga ---------- */
const PET = ['#f7a8c4', '#f3c64f', '#c8b2f2', '#f59f8b', '#9fd3b7'];
function flower(level, seed = 0, sway = false) {
  const c = PET[seed % PET.length];
  const stem = '<path d="M30 64 C30 52 30 44 30 34" stroke="#4f9a63" stroke-width="3" fill="none" stroke-linecap="round"/>';
  const leaf = '<path d="M30 52 C22 50 19 44 20 40 C26 41 30 45 30 52Z" fill="#7cc08e"/><path d="M30 46 C38 44 41 38 40 34 C34 35 30 39 30 46Z" fill="#7cc08e"/>';
  let top = '';
  if (level <= 0) return `<svg viewBox="0 0 60 68" aria-hidden="true"><ellipse cx="30" cy="62" rx="14" ry="4" fill="#e7c9b5"/></svg>`;
  if (level === 1) top = '<path d="M30 40 C24 36 23 30 25 27 C29 29 31 34 30 40Z M30 40 C36 36 37 30 35 27 C31 29 29 34 30 40Z" fill="#7cc08e"/>';
  if (level === 2) top = `<ellipse cx="30" cy="28" rx="6" ry="9" fill="${c}"/><path d="M24 31 C27 36 33 36 36 31" fill="#7cc08e"/>`;
  if (level >= 3) {
    const r = level === 4 ? 10 : 8, n = level === 4 ? 8 : 6;
    for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; top += `<ellipse cx="${30 + Math.cos(a) * r}" cy="${26 + Math.sin(a) * r}" rx="${r * .62}" ry="${r * .42}" transform="rotate(${a * 180 / Math.PI} ${30 + Math.cos(a) * r} ${26 + Math.sin(a) * r})" fill="${c}"/>`; }
    top += `<circle cx="30" cy="26" r="${level === 4 ? 5.5 : 4.5}" fill="#f6d25a"/>`;
  }
  return `<svg viewBox="0 0 60 68" aria-hidden="true"><g class="${sway ? 'sway' : ''}">${level >= 2 ? stem + leaf : stem.replace('34', '42')}${top}</g><ellipse cx="30" cy="64" rx="14" ry="3.5" fill="#e7c9b5"/></svg>`;
}
const levelOf = d => { const s = dayScore(d); if (!s.n || s.done === 0) return 0; if (s.done < 2) return 1; if (s.r < .5) return 2; if (s.r < .85) return 3; return 4; };
function plantMini() { $('#plantMini').innerHTML = flower(Math.max(1, Math.min(4, levelOf(today()) || 1)), 0, true); }

/* ---------- routing ---------- */
const R = {};
let tab = {};
function render() {
  const h = (location.hash || '#hari-ini').slice(1).split('/')[0];
  const fn = R[h] || R['hari-ini'];
  $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (R[h] ? h : 'hari-ini')));
  view.innerHTML = fn();
  const pn = $('#nav a[href="#peluang"]'), rn = h === 'peluang' ? 0 : radarNew(); if (pn) pn.innerHTML = 'Peluang' + (rn ? ` <span class="badge">${rn}</span>` : '');
  if (fn.after) fn.after();
  plantMini();
}
window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#peluang')) radarSeenBefore = null; render(); scrollTo(0, 0); });

/* ---------- HARI INI ---------- */
const MOODS = [[1, 'Berat'], [2, 'Lelah'], [3, 'Biasa'], [4, 'Baik'], [5, 'Semangat']];
// langkah berikutnya: yang belum selesai dan jamnya belum lewat jauh; kalau semua sudah lewat, yang belum selesai paling awal
function nextBlock(p, d) { const open = p.filter(h => !doneVal(h, d)), n = hm2m(nowHM()) - 90; return (d === today() && open.find(h => !h.time || hm2m(h.time) + (+h.min || 0) >= n)) || open[0]; }
function blockRow(h, d, isNow) {
  const v = doneVal(h, d), L = S.log[d] || {};
  const label = L.mini && h.mini && !v ? h.mini : h.name;
  return `<li class="blk ${v === 1 ? 'done' : v ? 'mini done' : ''} ${isNow ? 'now' : ''}">
    <span class="tm">${h.time || '—'}</span>
    <button class="ck" data-a="tick" data-id="${esc(h.id)}" data-d="${d}" aria-label="Tandai ${esc(h.name)}">${v ? '✓' : ''}</button>
    <div class="tx1"><div class="tl">${esc(label)}</div><div class="ts">${h.min ? h.min + ' menit · ' : ''}${esc(L.mini && h.mini && !v ? 'Versi mini hari berat' : h.extra ? 'Tugas tambahan' : progressHint(h, d) || h.target || '')}</div>${h.kind === 'wake' ? wakeInput(d) : ''}</div>
    <div class="act">${v === 1 ? '' : `<button class="btn sm ${isNow ? 'pri' : 'ghost'}" data-a="focus" data-id="${esc(h.id)}">Mulai</button>`}</div></li>`;
}
function wakeInput(d) {
  const w = (S.log[d] || {}).wake || '', late = w ? hm2m(w) - hm2m(S.settings.wake) : 0;
  return `<label class="wakein"><span>Aku bangun pukul</span><input type="time" data-a="wakeAt" data-d="${d}" value="${esc(w)}" aria-label="Jam bangun">${w ? `<span class="chip ${late <= 15 ? 'ok' : 'warn'}">${late <= 15 ? 'tepat waktu' : 'telat ' + (late >= 60 ? Math.floor(late / 60) + ' jam ' : '') + (late % 60 ? late % 60 + ' menit' : '')}</span>` : ''}</label>`;
}
function progressHint(h, d) {
  if (h.kind === 'lamar') { const w = wishes().length; return `${sentOn(d)}/${dailyTarget()} terkirim hari ini${w ? ` · ${w} lowongan menunggu dicoba` : ''}`; }
  if (h.kind === 'course' && S.settings.course) return `Progres ${S.settings.coursePct || 0}%${S.settings.courseEnd ? ' · target selesai ' + fmtShort(S.settings.courseEnd) : ''}`;
  return '';
}
R['hari-ini'] = () => {
  const d = today(), L = S.log[d] || {}, p = plan(d), sc = dayScore(d), hr = new Date().getHours();
  const nx = nextBlock(p, d), st = streak();
  const yest = S.log[d] && S.log[d].plan;
  const slots = [['Pagi', 0, 660], ['Siang', 660, 900], ['Sore', 900, 1110], ['Malam', 1110, 1440], ['Kapan saja', 2000, 9999]];
  let morning = '';
  if (!L.wake && hr < 12) morning = `<div class="card butter mt"><span class="eyebrow">Selamat pagi${S.settings.name ? ', ' + esc(S.settings.name) : ''}</span>
    <h2 style="margin:4px 0">Kakimu sudah di lantai?</h2><p>Tekan tombol ini saat kamu sudah berdiri. Itu kemenangan pertama hari ini. Tidak perlu memikirkan lamaran dulu: 30 menit pertama cuma untuk badanmu.</p>
    ${yest && yest.joy ? `<p class="hand">Yang kamu tunggu pagi ini: ${esc(yest.joy)}</p>` : ''}
    <div class="row mt"><button class="btn pri" data-a="wake">Aku sudah bangun</button></div></div>`;
  else if (L.wake && hr < 12 && (B.wakeRitual || []).some((_, i) => !(L.ritual || {})[i])) morning = `<div class="card butter mt"><span class="eyebrow">Bangun pukul ${L.wake}${hm2m(L.wake) <= hm2m(S.settings.wake) + 15 ? ' · tepat waktu' : ''}</span>
    <h3 style="margin:4px 0">Ritual 10 menit pertama</h3><ul class="checks">${(B.wakeRitual || []).map((t, i) => `<li><label><input type="checkbox" data-a="ritual" data-i="${i}" ${(L.ritual || {})[i] ? 'checked' : ''}> ${esc(t)}</label></li>`).join('')}</ul></div>`;
  const moodCard = L.mood ? '' : `<div class="card mt"><h3>Energi hari ini?</h3><p class="small mute">Jujur saja. Kalau berat, jadwal berubah jadi versi mini dan tetap dihitung.</p>
    <div class="mood">${MOODS.map(([v, t]) => `<button data-a="mood" data-v="${v}"><b>${v}</b>${t}</button>`).join('')}</div></div>`;
  const nextCard = nx ? `<div class="next"><span class="eyebrow">${!nx.time || hm2m(nx.time) <= hm2m(nowHM()) ? 'Lakukan sekarang' : 'Berikutnya pukul ' + nx.time}</span>
      <h2>${esc(L.mini && nx.mini ? nx.mini : nx.name)}</h2><p style="opacity:.85">${nx.min ? nx.min + ' menit. ' : ''}${esc(L.mini && nx.mini ? 'Versi mini: kecil tapi tetap jalan.' : nx.target || '')}</p>
      <div class="row mt"><button class="btn pri" data-a="focus" data-id="${esc(nx.id)}">Mulai sekarang</button><button class="btn ghost" data-a="tick" data-id="${esc(nx.id)}" data-d="${d}">Sudah selesai</button></div></div>`
    : `<div class="next"><span class="eyebrow">Semua selesai</span><h2>Hari ini sudah mekar penuh.</h2><p style="opacity:.85">Istirahat tanpa rasa bersalah. Tidur pukul ${esc(S.settings.sleep)}.</p></div>`;
  const firstTask = yest && yest.first ? `<p class="small"><b>Tugas pertama yang kamu tulis semalam:</b> ${esc(yest.first)}</p>` : '';
  const list = slots.map(([nm, a, b]) => { const xs = p.filter(h => { const t = h.time ? hm2m(h.time) : 2000; return t >= a && t < b; }); return xs.length ? `<div class="slot">${nm}</div><ul class="blocks">${xs.map(h => blockRow(h, d, nx && h.id === nx.id)).join('')}</ul>` : ''; }).join('');
  const mins = p.reduce((s, h) => s + (+h.min || 0), 0);
  return `<section class="band hero">
    <div>
      <span class="eyebrow">${fmtDate(d)}</span>
      <h1>${sc.done === 0 ? 'Satu langkah kecil dulu.' : sc.r >= 1 ? 'Kamu menepati harimu.' : sc.r >= .5 ? 'Setengah jalan, lanjut pelan.' : 'Sudah mulai. Itu yang tersulit.'}</h1>
      <p class="mute">${sc.done}/${sc.n} langkah · total ±${Math.round(mins / 6) / 10} jam terjadwal${L.mini ? ' · <b>mode hari berat</b>' : ''}</p>
      ${firstTask}${nextCard}${morning}${moodCard}${comebackCard(d, p)}
      <div class="card mt"><div class="row between"><h2>Jadwal hari ini</h2><div class="row"><button class="btn sm ghost" data-a="mini">${L.mini ? 'Kembali ke jadwal penuh' : 'Hari berat? Pakai versi mini'}</button><button class="btn sm ghost" data-a="addExtra" data-d="${d}">+ Tugas</button></div></div>
      ${list}<div class="slot">Tidur</div><p class="small mute" style="margin:0">Pukul ${esc(S.settings.sleep)}: lampu mati, HP dicas jauh dari kasur. Tidur cukup membuat bangun pagi jauh lebih mudah.</p></div>
    </div>
    <div class="stack">
      <div class="card mint"><div class="row between"><div><span class="eyebrow">Kebun 4 minggu</span><h2>${st} hari tidak nol</h2></div><div style="width:64px">${flower(Math.max(1, levelOf(d)), 0, true)}</div></div>
        <p class="small">Satu bunga untuk setiap hari dengan minimal 2 langkah selesai. Hari berat dengan versi mini tetap menumbuhkan bunga.</p>${gardenHtml()}</div>
      ${awareCard(d)}
      ${todayCounters(d)}
      ${deadlineCard()}
    </div></section>`;
};
function gardenHtml() {
  const t = today(), start = addDays(weekKey(t), -21);
  let h = WEEK.map(i => `<div class="wd">${DOW3[i]}</div>`).join('');
  for (let i = 0; i < 28; i++) { const d = addDays(start, i); const fut = d > t; h += `<div class="${d === t ? 't' : ''}" title="${fmtShort(d)}"><small>${parseYmd(d).getDate()}</small>${fut ? '' : flower(levelOf(d), i)}</div>`; }
  return `<div class="garden mt">${h}</div>`;
}
function todayCounters(d) {
  const wk = weekKey(d); let sent = 0; for (let i = 0; i < 7; i++) sent += sentOn(addDays(wk, i));
  const m = d.slice(0, 7), out = live(S.tx).filter(([, t]) => t.t === 'out' && t.d.startsWith(m)).reduce((s, [, t]) => s + t.a, 0);
  const fu = live(S.apps).filter(([, a]) => needFU(a)).length;
  return `<div class="card"><span class="eyebrow">Angka penting</span><div class="stats mt">
    <div class="stat"><b>${sentOn(d)}/${dailyTarget()}</b><span>lamaran hari ini</span></div>
    <div class="stat"><b>${sent}</b><span>lamaran minggu ini</span></div>
    <div class="stat"><b>${rp(out).replace('Rp ', 'Rp ')}</b><span>keluar bulan ini</span></div></div>
    ${fu ? `<p class="tip mt"><a href="#lamaran" data-a="apf" data-v="follow">${fu} lamaran sudah 7+ hari tanpa kabar. Saatnya follow-up →</a></p>` : ''}${wishes().length ? `<p class="tip warn mt"><a href="#lamaran">${wishes().length} lowongan menunggu dicoba →</a></p>` : ''}${radarNew() ? `<p class="tip ok mt"><a href="#peluang">${radarNew()} peluang baru di Radar →</a></p>` : ''}${billAlerts(d).map(({ b, n }) => `<p class="tip warn mt"><a href="#uang">Tagihan ${esc(b.name)} ${rp(b.a)} ${n < 0 ? 'sudah lewat' : n === 0 ? 'jatuh tempo hari ini' : n + ' hari lagi'} →</a></p>`).join('')}</div>`;
}
function deadlineCard() {
  const t = today();
  const xs = live(S.opps).filter(([, o]) => o.deadline && o.deadline >= t && !['lewat', 'arsip', 'hasil'].includes(o.st)).sort((a, b) => a[1].deadline.localeCompare(b[1].deadline)).slice(0, 4);
  if (!xs.length) return `<div class="card sky"><span class="eyebrow">Tenggat peluang</span><p class="small">Belum ada peluang tersimpan. Simpan beasiswa/BUMN/lowongan dari <a href="#peluang">Peluang</a> supaya tenggatnya muncul di sini.</p></div>`;
  return `<div class="card sky"><span class="eyebrow">Tenggat terdekat</span><div class="mt">${xs.map(([, o]) => { const n = diffDays(t, o.deadline); return `<div class="row between small" style="padding:4px 0"><span>${esc(o.title)}</span><span class="chip ${n <= 7 ? 'red' : 'sky'}">${n === 0 ? 'hari ini' : n + ' hari lagi'}</span></div>`; }).join('')}</div></div>`;
}
const QUOTES = ['Kecil tapi setiap hari mengalahkan besar tapi sesekali.', 'Hari berat cukup versi mini. Yang penting tidak nol.', 'Kamu tidak harus tahu seluruh jalan. Cukup langkah berikutnya.', 'Satu lamaran lagi adalah satu kemungkinan lagi.', 'Mood ikut tindakan, bukan sebaliknya. Mulai 2 menit saja.', 'Gagal sehari itu wajar. Jangan gagal dua hari berturut-turut.', 'Bandingkan dirimu dengan kemarin, bukan dengan orang lain.', 'Passion sering muncul setelah mencoba, bukan sebelum.', 'Istirahat juga bagian dari jadwal.', 'Pelan-pelan tetap sampai.'];
const quote = () => QUOTES[diffDays('2026-01-01', today()) % QUOTES.length];

/* ---------- sadar: syukur, napas, apresiasi, kembali ---------- */
// Dua pegangan: takut yang sehat supaya tidak diam di tempat, syukur supaya hati tenang.
const AWARE = {
  pagi: ['Kamu masih diberi pagi ini. Sebut satu hal yang kamu syukuri sebelum memulai.', 'Tarik napas pelan. Hari ini tidak harus sempurna, cukup dijalani langkah demi langkah.', 'Waktu terus berjalan, dan hari ini adalah bagian dari hidupmu yang tidak akan terulang. Gunakan satu jam pertamanya dengan sadar.'],
  siang: ['Berhenti sebentar. Bahu turun, rahang lepas, tarik napas panjang tiga kali.', 'Sudah sejauh apa hari ini? Apa pun hasilnya, kamu sedang bergerak, dan itu layak dihargai.', 'Kalau pagi tadi berantakan, siang ini tetap bisa jadi awal yang baru.'],
  malam: ['Sebelum tidur: apa yang kamu syukuri hari ini? Sekecil apa pun.', 'Apresiasi dirimu. Kamu sudah bertahan dan berusaha hari ini.', 'Hari yang tidak sesuai rencana bukan hari yang gagal. Yang penting besok kamu ingat dan kembali.']
};
const BALANCE = [['Takut yang sehat', 'Hidupku sedang berjalan sekarang, bukan nanti. Aku tidak mau diam di tempat, jadi aku ambil satu langkah hari ini.', 'red'], ['Syukur', 'Aku masih diberi kesempatan, kesehatan, dan orang-orang yang peduli. Dengan itu aku bisa tenang sambil berusaha.', 'ok']];
function awareCard(d) {
  const hr = new Date().getHours(), slot = hr < 11 ? 'pagi' : hr < 18 ? 'siang' : 'malam';
  const xs = AWARE[slot], msg = xs[(diffDays('2026-01-01', d) + hr) % xs.length], L = S.log[d] || {};
  return `<div class="card lilac"><span class="eyebrow">Jeda sadar · ${slot}</span><p class="hand" style="font-size:24px">${esc(msg)}</p>
    <div class="bal mt">${BALANCE.map(([n, t, c]) => `<div><span class="chip ${c}">${n}</span><p class="small">${esc(t)}</p></div>`).join('')}</div>
    <div class="row mt"><button class="btn sm pri" data-a="breathe">Napas 1 menit</button><button class="btn sm" data-a="grateful">Aku bersyukur atas…</button>${(L.breath || 0) ? `<span class="small mute">napas sadar hari ini: ${L.breath}×</span>` : ''}</div>
    ${(L.thanks || []).length ? `<p class="small mt">Syukur hari ini: ${L.thanks.map(esc).join(' · ')}</p>` : ''}</div>`;
}
// Pesan "kembali": muncul saat ada langkah yang terlewat atau kemarin kosong. Tidak menghakimi.
function comebackCard(d, p) {
  const n = hm2m(nowHM()), missed = p.filter(h => h.time && hm2m(h.time) + (+h.min || 0) + 30 < n && !doneVal(h, d)).length;
  const y = addDays(d, -1), yZero = S.log[y] && !notZero(y) || (!S.log[y] && Object.keys(S.log).some(k => k < y));
  if (!missed && !yZero) return '';
  const t = yZero && !missed ? 'Kemarin kosong? Hari ini hari kembali.' : `${missed} langkah tadi terlewat. Itu bukan gagal.`;
  return `<div class="card mint mt"><span class="eyebrow">Kembali lagi</span><h3 style="margin:4px 0">${t}</h3>
    <p class="small">Konsisten bukan berarti tidak pernah bolong. Konsisten berarti kamu ingat, lalu kembali. Lewati yang sudah lewat tanpa rasa bersalah, mulai dari langkah berikutnya. Kalau terasa berat, pakai versi mini.</p>
    <div class="row mt"><button class="btn sm" data-a="breathe">Tarik napas dulu</button>${(S.log[d] || {}).mini ? '' : '<button class="btn sm ghost" data-a="mini">Pakai versi mini</button>'}</div></div>`;
}
function breatheModal() {
  // 4 detik tarik, 4 tahan, 6 buang × 4 putaran ≈ 1 menit
  modal(`<div class="focus"><span class="eyebrow">Napas 1 menit</span><h2 style="margin-top:6px">Ikuti lingkarannya</h2>
    <div class="breath"><div class="orb" id="orb"></div><div class="bt" id="bt">Siap?</div></div>
    <p class="small mute" id="bc">Tarik 4 detik · tahan 4 · hembuskan 6. Empat putaran.</p>
    <div class="row mt" style="justify-content:center"><button class="btn pri" id="bgo">Mulai</button></div>
    <p class="small mt" id="bend" hidden>Kamu sudah memberi dirimu satu menit. Terima kasih sudah merawat diri.</p></div>`);
  $('#bgo').onclick = () => {
    $('#bgo').hidden = true; let r = 0; const tok = breatheModal.tok = {};
    const ph = [['Tarik napas…', 4, 'in'], ['Tahan…', 4, 'hold'], ['Hembuskan pelan…', 6, 'out']];
    const step = (i) => {
      if (!$('#orb') || breatheModal.tok !== tok) return;
      if (i === 3) { r++; if (r >= 4) { $('#bt').textContent = 'Selesai'; $('#orb').className = 'orb'; $('#bend').hidden = false; const L = dayLog(today()); L.breath = (L.breath || 0) + 1; stamp(L); save(); return; } i = 0; }
      const [t, sec, c] = ph[i]; $('#bt').textContent = t; $('#orb').className = 'orb ' + c; $('#orb').style.transitionDuration = sec + 's'; $('#bc').textContent = `Putaran ${r + 1} dari 4`;
      setTimeout(() => step(i + 1), sec * 1000);
    };
    step(0);
  };
}
function gratefulModal() {
  modal(`<h2>Aku bersyukur atas…</h2><p class="small mute">Sekecil apa pun: bisa bangun, makan enak, kabar dari teman, satu lamaran terkirim.</p><form id="fG2" class="stack mt"><input type="text" name="t" required autofocus><button class="btn pri">Simpan</button></form>`);
  $('#fG2').onsubmit = e => { e.preventDefault(); const L = dayLog(today()); (L.thanks = L.thanks || []).push(e.target.t.value.trim()); stamp(L); save(); closeModal(); toast('Alhamdulillah. Tersimpan.'); render(); };
}

/* ---------- mode fokus ---------- */
let focusT = { id: null, end: 0, left: 0, h: null };
function blockById(id, d = today()) { return plan(d).find(h => h.id === id) || (habit(id) && view_(habit(id), d)); }
function focusModal(id) {
  const h = blockById(id); if (!h) return;
  const L = S.log[today()] || {};
  if (h.kind === 'close') return closeDayModal();
  if (h.kind === 'prep') return prepModal();
  if (h.kind === 'review') { location.hash = '#review'; return; }
  if (h.kind === 'uang') { location.hash = '#uang'; return; }
  if (h.kind === 'wake' && !L.wake && new Date().getHours() < 12) return doWake();
  const min = +h.min || 25;
  if (focusT.id !== id) focusT = { id, end: 0, left: min * 60, h: null };
  let steps = HOW[h.id] || [];
  if (h.kind === 'gerak') steps = homeDay(today()) && !(S.habits.gerak && S.habits.gerak.min) ? B.homeRoutine.map(([a, b]) => a + (b ? ` · ${b}` : '')) : ['Pakai sepatu, isi botol air', `Jalan cepat ${h.min} menit: napas sedikit terengah tapi masih bisa bicara`, 'Kena sinar matahari pagi sekalian', 'Selesai: minum air, catat di sini'];
  if (h.kind === 'peluang') steps = steps.concat(['Saran hari ini: ' + todaysSources().map(s => s.name).join(', ')]);
  const link = h.link ? `<a class="btn" href="${esc(h.kind === 'skd' ? h.link : S.settings.toefl || h.link)}" target="_blank" rel="noopener">Buka aplikasi ${h.kind === 'skd' ? 'SKD' : 'TOEFL'}</a>` : h.kind === 'lamar' ? `<a class="btn" href="#peluang" data-close>Cari lowongan</a><button class="btn" data-a="addApp">Catat lamaran</button>` : h.kind === 'peluang' ? `<a class="btn" href="#peluang" data-close>Buka sumber resmi</a>` : h.kind === 'kulik' ? `<a class="btn" href="#peluang" data-a="cuanTab" data-close>Lihat ide cuan</a>` : '';
  modal(`<div class="focus"><span class="eyebrow">Mode fokus</span><h2 style="margin-top:6px">${esc(L.mini && h.mini ? h.mini : h.name)}</h2>
    <p class="mute">${esc(L.mini && h.mini ? 'Versi mini. Selesai versi ini sudah dihitung.' : h.target || '')}</p>
    <div class="clock" id="clock">${fmtClock(focusT.end ? Math.max(0, (focusT.end - Date.now()) / 1000) : focusT.left)}</div>
    <div class="row" style="justify-content:center">${[10, 25, 45].map(m => `<button class="btn sm ghost" data-a="fset" data-m="${m}">${m} mnt</button>`).join('')}</div>
    <div class="row mt" style="justify-content:center"><button class="btn pri" id="fgo" data-a="fgo">${focusT.end ? 'Jeda' : 'Mulai timer'}</button><button class="btn ok" data-a="fdone" data-id="${esc(id)}" data-v="1">Selesai</button>${h.mini ? `<button class="btn" data-a="fdone" data-id="${esc(id)}" data-v="0.5">Versi mini selesai</button>` : ''}</div>
    <p class="small mute mt">HP taruh di ruangan lain atau mode senyap. Kalau pikiran melayang ke hal lain, tulis di kertas, lalu kembali.</p>
    ${steps.length ? `<ol class="steps">${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
    ${link ? `<div class="row mt" style="justify-content:center">${link}</div>` : ''}
    ${h.kind === 'lamar' && wishes().length ? `<div style="text-align:left" class="mt2"><h3>Mulai dari daftar "mau dicoba"</h3><div class="list mt">${wishes().slice(0, 6).map(w => wishRow(w, true)).join('')}</div></div>` : ''}</div>`);
  tickClock();
}
const fmtClock = s => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
function tickClock() {
  clearInterval(focusT.h);
  focusT.h = setInterval(() => {
    const c = $('#clock'); if (!focusT.end) return;
    const left = (focusT.end - Date.now()) / 1000;
    if (c) c.textContent = fmtClock(Math.max(0, left));
    document.title = (left > 0 ? fmtClock(left) + ' · ' : '') + 'Bloom Board';
    if (left <= 0) { focusT.end = 0; focusT.left = 0; clearInterval(focusT.h); document.title = 'Bloom Board'; ding(); toast('Waktu habis. Tandai selesai kalau sudah, atau tambah 10 menit.'); const g = $('#fgo'); if (g) g.textContent = 'Mulai timer'; }
  }, 500);
}
function ding() {
  try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, .25, .5].forEach(t => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.2, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t + .22); o.connect(g).connect(a.destination); o.start(a.currentTime + t); o.stop(a.currentTime + t + .23); }); } catch (e) { }
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}
function setDone(id, d, v) {
  const L = dayLog(d);
  if (id.startsWith('x:')) { const x = (L.extra || []).find(e => 'x:' + e.id === id); if (x) x.done = v ? 1 : 0; }
  else { L.done = L.done || {}; L.done[id] = v; }
  stamp(L); save();
}
function doWake() {
  const d = today(), L = dayLog(d); L.wake = nowHM(); stamp(L); save();
  const ok = hm2m(L.wake) <= hm2m(S.settings.wake) + 15;
  toast(ok ? 'Bangun tepat waktu. Bunga pertama hari ini tumbuh!' : 'Kamu bangun. Itu tetap kemenangan. Lanjut ritualnya.');
  render();
}

/* ---------- tutup hari & siapkan besok ---------- */
function closeDayModal(d = today()) {
  const L = S.log[d] || {}, w = L.wins || [], up = L.up || [], dn = L.down || [], eat = L.eat || {};
  const tags = (sel, key) => `<div class="row">${(B.energyTags || []).map(([k, t]) => `<label class="chip ${sel.includes(k) ? (key === 'up' ? 'ok' : 'red') : ''}" style="cursor:pointer"><input type="checkbox" name="${key}" value="${k}" ${sel.includes(k) ? 'checked' : ''} hidden onchange="this.parentNode.classList.toggle('${key === 'up' ? 'ok' : 'red'}',this.checked)">${esc(t)}</label>`).join('')}</div>`;
  modal(`<h2>Tutup hari</h2><p class="mute">${fmtDate(d)}. Lima menit untuk melihat bahwa hari ini tidak sia-sia.</p>
  <form id="fClose" class="stack mt">
    <div><label class="f">3 kemenangan kecil<span class="h">Contoh: bangun tanpa snooze, kirim 1 lamaran, makan sayur, menahan diri tidak scroll.</span></label>
    <div class="wins mt">${[0, 1, 2].map(i => `<input type="text" name="w${i}" value="${esc(w[i] || '')}" placeholder="Kemenangan ${i + 1}" ${i === 0 ? 'autofocus' : ''}>`).join('')}</div></div>
    <div><label class="f">Kegiatan yang memberi energi hari ini<span class="h">Ini petunjuk passionmu. Pola terlihat setelah 3–4 minggu di halaman Arah hidup.</span></label>${tags(up, 'up')}</div>
    <div><label class="f">Kegiatan yang menguras energi</label>${tags(dn, 'down')}</div>
    <div><label class="f">Kebiasaan makan</label><ul class="checks">${(B.eatHabits || []).map(([k, t]) => `<li><label><input type="checkbox" name="eat" value="${k}" ${eat[k] ? 'checked' : ''}> ${esc(t)}</label></li>`).join('')}</ul></div>
    <label class="f">Satu hal yang aku syukuri hari ini<input type="text" name="grat" value="${esc(L.grat || '')}"></label>
    <label class="f">Apresiasi untuk diriku<span class="h">Tulis seperti ke sahabat: "Terima kasih sudah tetap mencoba walau lelah."</span><input type="text" name="appr" value="${esc(L.appr || '')}"></label>
    <p class="tip ok small">Kalau hari ini banyak yang terlewat, tidak apa-apa. Kamu sudah sampai di sini dan masih peduli. Besok kembali lagi.</p>
    <div class="row"><button class="btn pri">Simpan & tutup hari</button></div></form>`);
  $('#fClose').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), Lg = dayLog(d);
    Lg.wins = [0, 1, 2].map(i => (f.get('w' + i) || '').trim()); Lg.up = f.getAll('up'); Lg.down = f.getAll('down');
    Lg.eat = Object.fromEntries(f.getAll('eat').map(k => [k, 1])); Lg.grat = (f.get('grat') || '').trim(); Lg.appr = (f.get('appr') || '').trim();
    stamp(Lg); save(); closeModal(); toast('Hari ini tercatat. Istirahat yang tenang.'); render();
  };
}
function prepModal() {
  const d = addDays(today(), 1), L = S.log[d] || {}, P = L.plan || {}, pr = L.prep || {};
  const p = plan(d).filter(h => !h.extra);
  modal(`<h2>Siapkan besok</h2><p class="mute">${fmtDate(d)} · bangun ${esc(S.settings.wake)}, tidur malam ini ${esc(S.settings.sleep)}</p>
  <form id="fPrep" class="stack mt">
    <ul class="checks">${(B.prepList || []).map((t, i) => `<li><label><input type="checkbox" name="pr" value="${i}" ${pr[i] ? 'checked' : ''}> ${esc(t)}</label></li>`).join('')}</ul>
    <label class="f">Tugas pertama besok (setelah ritual pagi)<span class="h">Tulis spesifik: "Kirim lamaran ke PT X untuk posisi Y", bukan "cari kerja".</span><input type="text" name="first" value="${esc(P.first || '')}" autofocus></label>
    <label class="f">Satu hal kecil yang aku tunggu besok pagi<span class="h">Kopi favorit, podcast, sarapan enak, jalan ke taman. Ini alasan untuk bangun.</span><input type="text" name="joy" value="${esc(P.joy || '')}"></label>
    <label class="f">Tugas tambahan besok (satu per baris)<span class="h">Misalnya: interview jam 10, bayar listrik, kirim editan.</span><textarea name="extra">${esc((L.extra || []).map(x => x.t).join('\n'))}</textarea></label>
    <details><summary>Jadwal besok (${p.length} langkah)</summary><ul class="small">${p.map(h => `<li>${h.time || ''} ${esc(h.name)}${h.min ? ' · ' + h.min + ' mnt' : ''}</li>`).join('')}</ul></details>
    <div class="row"><button class="btn pri">Simpan rencana besok</button></div></form>`);
  $('#fPrep').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), Lg = dayLog(d);
    Lg.plan = { first: (f.get('first') || '').trim(), joy: (f.get('joy') || '').trim() };
    Lg.prep = Object.fromEntries(f.getAll('pr').map(i => [i, 1]));
    const lines = String(f.get('extra') || '').split('\n').map(s => s.trim()).filter(Boolean), old = Lg.extra || [];
    Lg.extra = lines.map(t => old.find(x => x.t === t) || { id: uid(), t, done: 0 });
    stamp(Lg); save(); closeModal(); toast('Besok sudah siap. Tinggal tidur tepat waktu.'); render();
  };
}
function addExtraModal(d) {
  modal(`<h2>Tambah tugas hari ini</h2><form id="fEx" class="form mt"><label class="f full">Tugas<input type="text" name="t" required autofocus placeholder="Misalnya: interview online PT X"></label>
  <label class="f">Jam (boleh kosong)<input type="time" name="time"></label><label class="f">Menit<input type="number" name="min" min="0" value="30"></label>
  <div class="full"><button class="btn pri">Tambah</button></div></form>`);
  $('#fEx').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target), L = dayLog(d); (L.extra = L.extra || []).push({ id: uid(), t: f.get('t').trim(), time: f.get('time') || '', min: +f.get('min') || 0, done: 0 }); stamp(L); save(); closeModal(); render(); };
}

/* ---------- JADWAL MINGGUAN ---------- */
R.minggu = () => {
  const t = today(), wk = weekKey(t), hs = habits();
  const cell = (h, d) => {
    if (!activeOn(h, d)) return `<td class="c"><span class="mute">·</span></td>`;
    const v = doneVal(view_(h, d), d), past = d < t;
    const cls = v === 1 ? 'done' : v ? 'mini' : past ? 'miss' : 'on';
    return `<td class="c"><button class="dot ${cls}" data-a="tick" data-id="${h.id}" data-d="${d}" ${d > t ? 'disabled' : ''} title="${DOW[dow(d)]}">${v === 1 ? '✓' : v ? '½' : past ? '×' : ''}</button></td>`;
  };
  const days = WEEK.map((_, i) => addDays(wk, i));
  const mins = days.map(d => plan(d).reduce((s, h) => s + (+h.min || 0), 0));
  return `<section class="band"><span class="eyebrow">Jadwal mingguan</span><h1>Tidak semua harus setiap hari.</h1>
  <p class="mute" style="max-width:70ch">Yang harian hanya yang kecil (bangun, gerak, skincare, catat uang, siapkan besok). Yang besar bergiliran: lamaran di hari kerja, course Senin-Rabu-Jumat, Azkie Selasa-Kamis-Sabtu, radar peluang Selasa & Jumat, kulik Rabu & Sabtu, bodycare tiap 2 minggu. Minggu adalah hari pulih dan review.</p>
  <div class="card mt"><div class="scroll"><table><thead><tr><th>Kebiasaan</th>${days.map(d => `<th class="c">${DOW3[dow(d)]}<br><span class="mute" style="font-weight:400">${parseYmd(d).getDate()}</span></th>`).join('')}<th></th></tr></thead><tbody>
  ${hs.map(h => `<tr${h.off ? ' style="opacity:.45"' : ''}><td><b style="font-weight:600">${esc(view_(h, t).name)}</b><br><span class="small mute">${h.time || ''}${h.min ? ' · ' + h.min + ' mnt' : h.kind === 'gerak' ? ' · ' + view_(h, t).min + ' mnt' : ''}${h.every ? ' · tiap ' + h.every + ' hari' : ''}</span></td>${days.map(d => cell(h, d)).join('')}<td><button class="btn sm ghost" data-a="editH" data-id="${h.id}">Ubah</button></td></tr>`).join('')}
  <tr><td class="small mute">Total waktu</td>${mins.map(m => `<td class="c small mute">${Math.round(m / 6) / 10}j</td>`).join('')}<td></td></tr></tbody></table></div>
  <div class="row mt"><button class="btn" data-a="editH" data-id="">+ Kebiasaan baru</button><button class="btn pri" data-a="ics">Masukkan ke Google Calendar (.ics)</button></div>
  <p class="small mute mt">Tombol kalender membuat file jadwal berulang dengan pengingat. Buka Google Calendar di laptop → Pengaturan → Impor & ekspor → pilih file ini. Pengingat akan muncul di HP.</p></div>
  <div class="grid3 mt2">
    <div class="card"><h3>Kenapa dibuat begini</h3><p class="small">Kebiasaan menempel lewat pengulangan di waktu dan tempat yang sama, bukan lewat semangat. Penelitian Lally dkk. (2009) menemukan rata-rata butuh sekitar 66 hari sampai terasa otomatis, dan bolong sehari tidak merusak prosesnya.</p></div>
    <div class="card"><h3>Kalau ada jadwal mendadak</h3><p class="small">Interview atau acara keluarga? Tambah sebagai tugas di Hari ini, lalu pakai versi mini untuk sisanya. Hari itu tetap dihitung.</p></div>
    <div class="card"><h3>Ubah sesukamu</h3><p class="small">Semua jam, menit, dan hari bisa diubah. Kalau ada kebiasaan yang 2 minggu berturut-turut tidak jalan, kecilkan dulu menitnya, jangan dihapus.</p></div>
  </div></section>`;
};
function editHabitModal(id) {
  const h = id ? habit(id) : { id: '', name: '', time: '', min: 30, days: WD, target: '', mini: '' };
  modal(`<h2>${id ? 'Ubah kebiasaan' : 'Kebiasaan baru'}</h2><form id="fH" class="form mt">
  <label class="f full">Nama<input type="text" name="name" value="${esc(h.name)}" required></label>
  <label class="f">Jam mulai<input type="time" name="time" value="${esc(h.time || '')}"></label>
  <label class="f">Menit${h.kind === 'gerak' ? '<span class="h">Kosongkan atau 0 untuk program bertahap otomatis</span>' : ''}<input type="number" name="min" min="0" value="${h.kind === 'gerak' && !(S.habits.gerak && S.habits.gerak.min) ? 0 : h.min || 0}"></label>
  <div class="f full"><span class="eyebrow">Hari</span><div class="row">${WEEK.map(i => `<label class="chip" style="cursor:pointer"><input type="checkbox" name="days" value="${i}" ${(h.days || []).includes(i) ? 'checked' : ''}> ${DOW3[i]}</label>`).join('')}</div></div>
  <label class="f">Ulangi tiap N hari (opsional)<span class="h">Isi 14 untuk 2 minggu sekali</span><input type="number" name="every" min="0" value="${h.every || ''}"></label>
  <label class="f full">Target<input type="text" name="target" value="${esc(h.target || '')}"></label>
  <label class="f full">Versi mini (untuk hari berat)<input type="text" name="mini" value="${esc(h.mini || '')}"></label>
  <label class="full row"><input type="checkbox" name="off" ${h.off ? 'checked' : ''}> Jeda dulu (tidak muncul di jadwal)</label>
  <div class="full row"><button class="btn pri">Simpan</button>${id && !H0.some(x => x.id === id) ? '<button type="button" class="btn ghost" data-a="delH" data-id="' + id + '">Hapus</button>' : ''}${id && H0.some(x => x.id === id) && S.habits[id] ? '<button type="button" class="btn ghost" data-a="resetH" data-id="' + id + '">Kembalikan bawaan</button>' : ''}</div></form>`);
  $('#fH').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), k = id || 'h' + uid();
    const o = Object.assign({}, H0.some(x => x.id === k) ? {} : { custom: true }, S.habits[k] || {}, { name: f.get('name').trim(), time: f.get('time'), min: +f.get('min') || 0, days: f.getAll('days').map(Number), every: +f.get('every') || 0, target: f.get('target').trim(), mini: f.get('mini').trim(), off: !!f.get('off') });
    if (o.every && !o.anchor) o.anchor = (H0.find(x => x.id === k) || {}).anchor || today();
    S.habits[k] = stamp(o); save(); closeModal(); render();
  };
}
function icsExport() {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Bloom Board//ID', 'CALSCALE:GREGORIAN'];
  const BY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], t = today(), stampZ = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const ev = (id, name, start, min, rrule, desc) => { const s = start.replace(/-/g, '') + 'T' + (name.time || '').replace(':', '') + '00'; lines.push('BEGIN:VEVENT', 'UID:' + id + '@bloomboard', 'DTSTAMP:' + stampZ, 'DTSTART:' + s, 'DURATION:PT' + Math.max(5, min) + 'M', ...(rrule ? ['RRULE:' + rrule] : []), 'SUMMARY:' + name.name.replace(/[,;]/g, ' '), 'DESCRIPTION:' + (desc || '').replace(/[,;\n]/g, ' '), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + name.name.replace(/[,;]/g, ' '), 'TRIGGER:-PT0M', 'END:VALARM', 'END:VEVENT'); };
  habits().filter(h => !h.off && h.time && (h.days || []).length).forEach(h => {
    if (h.kind === 'skd') return Object.keys(SKD_DAY).filter(d => d >= t && activeOn(h, d)).forEach(d => { const v = view_(h, d); ev(h.id + '-' + d, { name: v.name, time: h.time }, d, v.min, '', v.target); });
    let s = t; if (h.every) { s = h.anchor || t; while (s < t) s = addDays(s, h.every); } else while (!h.days.includes(dow(s))) s = addDays(s, 1);
    const v = view_(h, s);
    ev(h.id, { name: v.kind === 'gerak' ? 'Olahraga' : v.name, time: h.time }, s, v.min || 10, h.every ? `FREQ=DAILY;INTERVAL=${h.every}` : `FREQ=WEEKLY;BYDAY=${h.days.map(i => BY[i]).join(',')}`, h.target);
  });
  ev('jeda-siang', { name: 'Jeda sadar: napas 1 menit & syukur', time: '12:30' }, t, 5, 'FREQ=DAILY', 'Tarik napas. Takut yang sehat supaya bergerak, syukur supaya tenang. Terlewat bukan gagal: ingat lalu kembali.');
  ev('jeda-sore', { name: 'Kembali lagi: lanjut langkah berikutnya', time: '15:30' }, t, 5, 'FREQ=DAILY', 'Kalau tadi terlewat, tidak apa-apa. Buka Bloom Board dan lanjut dari langkah berikutnya.');
  ev('tidur', { name: 'Tidur: HP jauh dari kasur', time: S.settings.sleep }, t, 10, 'FREQ=DAILY', 'Tidur cukup supaya bangun pagi mudah');
  lines.push('END:VCALENDAR');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' })); a.download = 'jadwal-bloom-board.ics'; a.click();
  toast('File jadwal diunduh. Impor ke Google Calendar.');
}

/* ---------- LAMARAN (mengikuti tampilan Bloom Board lama) ---------- */
// Status sama persis dengan Bloom Board lama supaya data lama bisa langsung masuk.
const STATUSES = ['Terkirim', 'Dilihat', 'Psikotes', 'Interview', 'Tes teknis', 'Offering', 'Diterima', 'Ditolak'];
const SRC = ['LinkedIn Easy Apply', 'LinkedIn', 'Website Resmi', 'Job Fair', 'Email', 'Glints', 'Kalibrr', 'JobStreet', 'Dealls', 'KitaLulus', 'Karirhub', 'Rekrutmen BUMN', 'Instagram', 'Referral', 'Lainnya'];
const PORTALS = [['LinkedIn Jobs', 'https://www.linkedin.com/jobs'], ['Glints', 'https://glints.com/id'], ['Kalibrr', 'https://www.kalibrr.com'], ['JobStreet', 'https://id.jobstreet.com'], ['Dealls', 'https://dealls.com'], ['KitaLulus', 'https://www.kitalulus.com'], ['Karirhub Kemnaker', 'https://karirhub.kemnaker.go.id'], ['TechInAsia Jobs', 'https://www.techinasia.com/jobs']];
const GOOD = ['Psikotes', 'Interview', 'Tes teknis', 'Offering', 'Diterima'];
const stChip = s => s === 'Ditolak' ? 'red' : GOOD.includes(s) ? 'ok' : s === 'Dilihat' ? 'lilac' : '';
const needFU = a => a.st === 'Terkirim' && a.d && diffDays(a.d, today()) >= 7 && !a.fu;
const allApps = () => live(S.apps).map(([id, a]) => Object.assign({ id }, a));
const sentTotal = () => allApps().length;
function apGoal() {
  // target besar (misal 100 lamaran) dibagi sisa hari sampai tenggat
  const tot = +S.settings.apTotal || 100, dl = S.settings.apDeadline || '', n = sentTotal(), t = today();
  const left = dl ? diffDays(t, dl) + 1 : 0, rem = Math.max(0, tot - n);
  const need = left > 0 ? Math.max(1, Math.ceil(rem / left)) : S.settings.apTarget;
  return { tot, dl, n, left, rem, need, over: !!dl && left <= 0 && rem > 0, done: rem === 0 };
}
const dailyTarget = () => { const g = apGoal(); return g.over || g.done ? S.settings.apTarget : Math.max(S.settings.apTarget, Math.min(g.need, 8)); };
R.lamaran = () => {
  const all = allApps().sort((a, b) => (b.d || '').localeCompare(a.d || '') || (b.u || 0) - (a.u || 0));
  const g = apGoal(), t = today(), td = sentOn(t), need = dailyTarget();
  const counts = {}; all.forEach(a => counts[a.st] = (counts[a.st] || 0) + 1);
  const responded = all.filter(a => !['Terkirim', 'Dilihat'].includes(a.st)).length, follow = all.filter(needFU);
  const f = tab.ap || 'semua', q = (tab.apq || '').toLowerCase();
  let list = f === 'follow' ? follow : f === 'semua' ? all : all.filter(a => a.st === f);
  if (q) list = list.filter(a => (a.co + ' ' + a.role + ' ' + (a.loc || '') + ' ' + (a.nt || '')).toLowerCase().includes(q));
  const days = [...Array(14)].map((_, i) => addDays(t, i - 13)), per = days.map(sentOn), mx = Math.max(need, ...per, 1);
  const eyebrow = `Target ${g.tot}${g.dl ? ' sebelum ' + parseYmd(g.dl).toLocaleDateString('id-ID', { day: 'numeric', month: 'long' }) : ''}`;
  const lead = g.done ? `Target ${g.tot} lamaran tercapai! Pasang target baru di Pengaturan, atau fokus ke follow-up dan persiapan interview.`
    : g.over ? `Sudah <b>${g.n}</b> terkirim. Tenggat ${fmtShort(g.dl)} sudah lewat, tidak apa-apa. <button class="btn sm" data-a="newGoal">Pasang tenggat baru</button>`
    : g.dl ? `Sudah <b>${g.n}</b> terkirim. Sisa <b>${g.rem}</b> dalam ${g.left} hari, jadi rata-rata <b>${g.need} per hari</b>.${g.need > 8 ? ' Itu terlalu berat, lebih baik geser tenggatnya supaya tetap konsisten.' : ''} Tambahkan lamaran begitu terkirim, jangan ditumpuk di malam hari.`
    : `Sudah <b>${g.n}</b> terkirim. Target harianmu ${need} lamaran.`;
  return `<section class="band"><span class="eyebrow">${esc(eyebrow)}</span><h1>Lamaran kerja</h1><p class="hand">${td >= need ? 'target hari ini tercapai!' : 'satu lamaran lagi, yuk!'}</p><p class="mute" style="max-width:70ch">${lead}</p>
  <div class="board mt">
    <div class="track"><span class="t-name">Terkirim</span><div class="t-big">${g.n}<small> / ${g.tot}</small></div><div class="rail"><i style="width:${Math.min(100, pct(g.n, g.tot))}%"></i></div></div>
    <div class="track"><span class="t-name">Hari ini</span><div class="t-big">${td}<small> / ${need}</small></div><div class="rail gold"><i style="width:${Math.min(100, pct(td, need))}%"></i></div></div>
    <div class="track"><span class="t-name">Ada respons</span><div class="t-big">${responded}<small> (${pct(responded, g.n)}%)</small></div><div class="t-foot">psikotes, interview, tes, offering, ditolak</div></div>
    <button class="track" data-a="apf" data-v="follow"><span class="t-name">Perlu follow-up</span><div class="t-big">${follow.length}</div><div class="t-foot">terkirim lebih dari 7 hari tanpa kabar</div></button>
  </div>
  ${wishCard()}
  <div class="card mt2"><h2>Tambah lamaran</h2><form id="fApp" class="form mt">
    <label class="f">Perusahaan<input type="text" name="co" required placeholder="PT …"></label>
    <label class="f">Posisi<input type="text" name="role" required placeholder="Computer Vision Engineer"></label>
    <label class="f">Lokasi<input type="text" name="loc" placeholder="Kota / Remote"></label>
    <label class="f">Sumber<select name="src">${SRC.map(s => `<option ${s === (tab.lastSrc || SRC[0]) ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
    <label class="f">Tanggal<input type="date" name="d" value="${t}"></label>
    <label class="f">Link lowongan<input type="url" name="url" placeholder="https://…"></label>
    <details class="full"><summary>Cek sebelum kirim (anti ceroboh)</summary><ul class="checks">${(B.applyCheck || []).map(c => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join('')}</ul></details>
    <div class="full"><button class="btn pri">Simpan lamaran</button></div></form></div>
  <div class="grid2 mt2">
    <div class="card binder"><div class="row between"><h2>14 hari terakhir</h2><span class="small mute">garis = target harian ${need}</span></div>
      <div class="bars2 mt">${per.map((v, i) => `<div class="b ${days[i] === t ? 'today' : ''}" style="height:${v / mx * 100}%" title="${fmtShort(days[i])}: ${v}">${v ? `<span>${v}</span>` : ''}</div>`).join('')}<div class="target" style="bottom:${need / mx * 100}%"></div></div>
      <div class="bars2x">${days.map(d => `<span>${parseYmd(d).getDate()}</span>`).join('')}</div>
      <h2 class="mt2">Cara mengejar ${g.tot} dengan cerdas</h2>
      <div class="tips mt">
        <div class="li"><span class="chip red">Batch</span><div>Pisahkan <b>mencari</b> dan <b>mengirim</b>. Pagi: kumpulkan 10 lowongan ke daftar. Lalu kirim semuanya dalam satu blok tanpa buka media sosial.</div></div>
        <div class="li"><span class="chip red">70/30</span><div>70% lamaran cepat (Easy Apply, CV standar). 30% lamaran yang sangat cocok: sesuaikan CV dan cover letter dengan analisis lowongan di samping.</div></div>
        <div class="li"><span class="chip red">Kata kunci</span><div>Cari dengan variasi: computer vision, machine learning engineer, AI engineer, data scientist junior, automation engineer, R&amp;D engineer, product engineer, management trainee (MT) teknik.</div></div>
        <div class="li"><span class="chip red">Follow-up</span><div>7 hari tanpa kabar: kirim pesan singkat ke recruiter di LinkedIn. Tekan "Follow-up" di tabel supaya tidak dobel.</div></div>
        <div class="li"><span class="chip red">Template</span><div>Simpan 3 versi CV: CV/AI, automation/industri, dan product. Ganti satu baris ringkasan sesuai posisi.</div></div>
      </div>
      <div class="row small mt">${PORTALS.map(([n, u]) => `<a class="btn sm" href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join('')}</div></div>
    <div class="card"><h2>Template follow-up</h2><p class="small mute">Pakai untuk lamaran yang 7 hari belum ada kabar.</p>
      <p class="small mt" id="fuT" style="background:var(--soft);padding:10px 12px;border-radius:10px">Selamat pagi Bapak/Ibu. Saya Vica Mawaddatus Syifa, lulusan Teknik Robotika dan Kecerdasan Buatan Universitas Airlangga. Pada [tanggal] saya melamar posisi [posisi] di [perusahaan]. Saya ingin menanyakan perkembangan proses seleksinya, dan saya tetap sangat tertarik untuk berkontribusi. Terima kasih atas waktunya.</p><button class="btn sm" data-a="copy" data-t="fuT">Salin template</button>
    </div>
  </div>
  <div class="card mt2"><div class="row between"><h2>Daftar lamaran</h2><span class="small mute">${list.length} ditampilkan</span></div>
    <div class="row mt"><select id="apFilter" aria-label="Filter status" style="max-width:260px"><option value="semua">Semua status</option><option value="follow" ${f === 'follow' ? 'selected' : ''}>Perlu follow-up (${follow.length})</option>${STATUSES.map(s => `<option ${f === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
      <input type="search" id="apq" placeholder="Cari perusahaan / posisi" value="${esc(tab.apq || '')}" style="flex:1;min-width:180px"></div>
    <div class="row small mt">${STATUSES.filter(s => counts[s]).map(s => `<span class="chip ${stChip(s)}">${s} ${counts[s]}</span>`).join('')}</div>
    ${list.length ? `<div class="scroll mt tblw"><table><thead><tr><th>Tanggal</th><th>Perusahaan</th><th>Posisi</th><th>Sumber</th><th>Status</th><th></th></tr></thead><tbody>
    ${list.map(a => `<tr><td class="small" style="white-space:nowrap">${a.d ? fmtShort(a.d) : '-'}</td><td>${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.co)}</a>` : esc(a.co)}${a.loc ? `<div class="small mute">${esc(a.loc)}</div>` : ''}</td><td>${esc(a.role)}${a.nt ? `<div class="small mute">${esc(a.nt)}</div>` : ''}</td><td class="small">${esc(a.src || '')}</td>
      <td><select data-a="apSt" data-id="${a.id}" aria-label="Status">${STATUSES.map(s => `<option ${a.st === s ? 'selected' : ''}>${s}</option>`).join('')}</select>${a.st === 'Terkirim' && a.d && diffDays(a.d, t) >= 7 ? (a.fu ? ' <span class="chip ok">sudah follow-up</span>' : ` <button class="btn sm" data-a="fuDone" data-id="${a.id}">Follow-up</button>`) : ''}</td>
      <td><button class="x2" data-a="editApp" data-id="${a.id}" aria-label="Ubah">✎</button></td></tr>`).join('')}</tbody></table></div>`
      : `<p class="small mute mt">${all.length ? 'Tidak ada lamaran yang cocok dengan filter ini.' : 'Belum ada lamaran. Pindahkan dari Bloom Board lama lewat tombol di bawah.'}</p>`}
    <div class="row mt"><label class="btn sm">Impor cadangan Bloom Board lama<input type="file" id="impFile" accept=".json,.csv,application/json,text/csv" hidden></label><button class="btn sm ghost" data-a="importApps">Tempel tabel / CSV</button><button class="btn sm ghost" data-a="exportApps">Ekspor CSV</button></div>
  </div></section>`;
};
R.lamaran.after = () => {
  const q = $('#apq'); if (q) q.oninput = () => { tab.apq = q.value; clearTimeout(q.h); q.h = setTimeout(() => { const p = q.selectionStart; render(); const n = $('#apq'); n.focus(); n.setSelectionRange(p, p); }, 300); };
  const fl = $('#apFilter'); if (fl) fl.onchange = () => { tab.ap = fl.value; render(); };
  const im = $('#impFile'); if (im) im.onchange = () => im.files[0] && im.files[0].text().then(t => importText(t));
  const f = $('#fApp'); if (f) f.onsubmit = e => {
    e.preventDefault(); const d = new FormData(f);
    const o = { co: d.get('co').trim(), role: d.get('role').trim(), loc: d.get('loc').trim(), src: d.get('src'), d: d.get('d') || today(), url: d.get('url').trim(), st: 'Terkirim', hist: [[today(), 'Terkirim']] };
    if (live(S.apps).some(([, a]) => a.co.toLowerCase() === o.co.toLowerCase() && a.role.toLowerCase() === o.role.toLowerCase()) && !confirm(`Kamu sudah pernah mencatat ${o.co} · ${o.role}. Tetap simpan?`)) return;
    S.apps[uid()] = stamp(o); tab.lastSrc = o.src; save();
    const n = sentOn(today()), need = dailyTarget(); toast(o.d !== today() ? 'Tersimpan' : n >= need ? `${n} lamaran hari ini. Target tercapai!` : `${n}/${need} hari ini. Satu langkah lebih dekat.`);
    render(); const c = $('#fApp [name=co]'); if (c) c.focus();
  };
};
function appModal(id) {
  const a = S.apps[id]; if (!a) return;
  modal(`<h2>Ubah lamaran</h2><form id="fAppE" class="form mt">
  <label class="f">Perusahaan<input type="text" name="co" value="${esc(a.co)}" required></label>
  <label class="f">Posisi<input type="text" name="role" value="${esc(a.role)}" required></label>
  <label class="f">Lokasi<input type="text" name="loc" value="${esc(a.loc || '')}"></label>
  <label class="f">Sumber<select name="src">${[...new Set([a.src, ...SRC])].filter(Boolean).map(s => `<option ${s === a.src ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></label>
  <label class="f">Tanggal<input type="date" name="d" value="${esc(a.d || '')}"></label>
  <label class="f">Status<select name="st">${STATUSES.map(s => `<option ${s === a.st ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
  <label class="f full">Link lowongan<input type="url" name="url" value="${esc(a.url || '')}"></label>
  <label class="f full">Catatan<span class="h">Kontak HR, jadwal tes, gaji, kesan interview</span><textarea name="nt">${esc(a.nt || '')}</textarea></label>
  ${(a.hist || []).length > 1 ? `<p class="small mute full">Riwayat: ${a.hist.map(([d, s]) => fmtShort(d) + ' ' + s).join(' → ')}</p>` : ''}
  <div class="full row"><button class="btn pri">Simpan</button><button type="button" class="btn ghost" data-a="delApp" data-id="${id}">Hapus</button></div></form>`);
  $('#fAppE').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), o = Object.assign({}, a, Object.fromEntries(['co', 'role', 'loc', 'src', 'd', 'st', 'url', 'nt'].map(k => [k, String(f.get(k) || '').trim()])));
    if (a.st !== o.st) o.hist = (a.hist || []).concat([[today(), o.st]]);
    S.apps[id] = stamp(o); save(); closeModal(); toast('Tersimpan'); render();
  };
}
// Impor: file cadangan Bloom Board lama (bloom-board-cadangan-*.json), JSON lain, CSV, atau tabel yang ditempel
const normSt = s => { s = String(s || '').trim(); const hit = STATUSES.find(x => x.toLowerCase() === s.toLowerCase()); if (hit) return hit; s = s.toLowerCase(); if (/diterima|accept|hired/.test(s)) return 'Diterima'; if (/offer/.test(s)) return 'Offering'; if (/tolak|reject|gagal/.test(s)) return 'Ditolak'; if (/interview|wawancara/.test(s)) return 'Interview'; if (/psiko/.test(s)) return 'Psikotes'; if (/tes|test|assess/.test(s)) return 'Tes teknis'; if (/lihat|view|screen|review|proses/.test(s)) return 'Dilihat'; return 'Terkirim'; };
function parseCSV(t) { const rows = []; let r = [], c = '', q = false; for (let i = 0; i < t.length; i++) { const ch = t[i]; if (q) { if (ch === '"' && t[i + 1] === '"') { c += '"'; i++; } else if (ch === '"') q = false; else c += ch; } else if (ch === '"') q = true; else if (ch === ',' || ch === ';' || ch === '\t') { r.push(c); c = ''; } else if (ch === '\n') { r.push(c); rows.push(r); r = []; c = ''; } else if (ch !== '\r') c += ch; } if (c || r.length) { r.push(c); rows.push(r); } return rows.filter(x => x.some(Boolean)); }
const toYmd = s => { s = String(s || '').trim(); if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10); const m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/); if (m) return `${m[3].length === 2 ? '20' + m[3] : m[3]}-${pad(m[2])}-${pad(m[1])}`; const d = new Date(s); return isNaN(d) ? '' : ymd(d); };
function importAppsModal() {
  modal(`<h2>Pindahkan lamaran</h2>
  <p class="small"><b>Cara paling mudah:</b> buka Bloom Board lama (iwillbloom.netlify.app) di HP yang sama → menu cadangan → <b>Unduh cadangan</b>. Lalu di sini tekan "Pilih file cadangan" dan pilih file <code>bloom-board-cadangan-….json</code>. Semua lamaran, status, dan follow-up ikut pindah.</p>
  <label class="btn pri">Pilih file cadangan<input type="file" id="impFile2" accept=".json,.csv,application/json,text/csv" hidden></label>
  <p class="small mt">Atau tempel tabel dari Excel/Google Sheets (dengan baris judul), CSV, atau JSON:</p>
  <textarea id="impT" style="min-height:160px" placeholder="Tempel di sini"></textarea><div class="row mt"><button class="btn" data-a="doImport">Impor teks</button></div>`);
  $('#impFile2').onchange = e => e.target.files[0] && e.target.files[0].text().then(t => importText(t));
}
function importText(t) {
  t = String(t || '').trim(); if (!t) return;
  let rows = [], oldCourses = null;
  try {
    const j = JSON.parse(t);
    if (j && j.app === 'bloom-board' && j.apps) { rows = Object.entries(j.apps).map(([id, a]) => Object.assign({ _id: id }, a)); oldCourses = j.meta && j.meta.courses; }
    else { const arr = Array.isArray(j) ? j : (j.apps && typeof j.apps === 'object' ? Object.values(j.apps) : Object.values(j).find(Array.isArray) || []); rows = arr.filter(x => x && typeof x === 'object'); }
  } catch (e) { const c = parseCSV(t); const hd = (c.shift() || []).map(h => h.toLowerCase().trim()); rows = c.map(r => Object.fromEntries(hd.map((h, i) => [h, r[i]]))); }
  const pick = (o, ks) => { for (const k of ks) if (o[k] != null && o[k] !== '') return String(o[k]).trim(); for (const k of Object.keys(o)) if (k.length > 2 && ks.some(x => x.length > 2 && k.toLowerCase().includes(x))) return String(o[k] ?? '').trim(); return ''; };
  let n = 0, dup = 0;
  rows.forEach(o => {
    // kolom Bloom Board lama: c perusahaan, p posisi, l lokasi, s sumber, d tanggal, u link, st status, fu follow-up
    const co = pick(o, ['c', 'perusahaan', 'company', 'instansi', 'employer']), role = pick(o, ['p', 'posisi', 'position', 'role', 'jabatan', 'title']);
    if (!co && !role) return;
    if (live(S.apps).some(([, a]) => a.co === co && a.role === role && (a.d || '') === (toYmd(pick(o, ['d', 'tanggal', 'date'])) || a.d))) { dup++; return; }
    const a = { co: co || '?', role: role || '?', d: toYmd(pick(o, ['d', 'tanggal', 'date', 'tgl', 'applied'])) || today(), st: normSt(pick(o, ['st', 'status', 'tahap', 'stage'])), src: pick(o, ['s', 'sumber', 'source', 'platform', 'via']) || 'Lainnya', url: pick(o, ['u', 'link', 'url']), loc: pick(o, ['l', 'lokasi', 'location', 'kota']), nt: pick(o, ['n', 'note', 'notes', 'catatan', 'keterangan']) };
    if (o.fu) a.fu = typeof o.fu === 'string' && /^\d{4}/.test(o.fu) ? o.fu : today();
    S.apps[o._id && !S.apps[o._id] ? 'old-' + o._id : uid()] = stamp(a); n++;
  });
  if (oldCourses && oldCourses.length && !S.settings.course) { const c = oldCourses.find(x => x.status !== 'selesai') || oldCourses[0]; S.settings.course = `${c.n}${c.p ? ' (' + c.p + ')' : ''}`; S.settings.coursePct = +c.pr || 0; stamp(S.settings); }
  save(); closeModal(); toast(n ? `${n} lamaran dipindahkan${dup ? `, ${dup} sudah ada` : ''}` : dup ? 'Semua lamaran sudah ada' : 'Tidak ada baris yang bisa dibaca. Periksa judul kolom.'); render();
}
function doImport() { importText($('#impT').value); }
function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
function exportApps() {
  const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = [['Tanggal', 'Perusahaan', 'Posisi', 'Status', 'Sumber', 'Lokasi', 'Link', 'Catatan'].map(q).join(',')].concat(allApps().sort((a, b) => (a.d || '').localeCompare(b.d || '')).map(a => [a.d, a.co, a.role, a.st, a.src, a.loc, a.url, a.nt].map(q).join(',')));
  download('lamaran-' + today() + '.csv', '﻿' + rows.join('\n'), 'text/csv');
}

/* ---------- lowongan mau dicoba ---------- */
// Tempat menyimpan lowongan yang ditemukan di mana saja (LinkedIn, Instagram, grup WA) supaya tidak hilang.
const wishes = () => live(S.wish).filter(([, w]) => w.st === 'antri').map(([id, w]) => Object.assign({ id }, w)).sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999') || (a.added || '').localeCompare(b.added || ''));
const srcFromUrl = u => { const h = (u.match(/^https?:\/\/([^/]+)/i) || [])[1] || ''; return /linkedin/.test(h) ? 'LinkedIn' : /glints/.test(h) ? 'Glints' : /jobstreet/.test(h) ? 'JobStreet' : /kalibrr/.test(h) ? 'Kalibrr' : /dealls/.test(h) ? 'Dealls' : /kitalulus/.test(h) ? 'KitaLulus' : /karirhub/.test(h) ? 'Karirhub' : /instagram/.test(h) ? 'Instagram' : /fhcibumn|rekrutmenbersama/.test(h) ? 'Rekrutmen BUMN' : h ? 'Website Resmi' : ''; };
function wishForm(w = {}, id = '') {
  return `<form id="fWish" class="form" data-id="${id}">
    <label class="f full">Link lowongan<span class="h">Salin link dari LinkedIn, Instagram, atau web, lalu tempel di sini.</span><div class="row" style="flex-wrap:nowrap"><input type="url" name="url" value="${esc(w.url || '')}" placeholder="https://…">${navigator.clipboard && navigator.clipboard.readText ? '<button type="button" class="btn sm" data-a="pasteUrl">Tempel</button>' : ''}</div></label>
    <label class="f">Perusahaan<input type="text" name="co" value="${esc(w.co || '')}" placeholder="PT …"></label>
    <label class="f">Posisi<input type="text" name="role" value="${esc(w.role || '')}" placeholder="AI Engineer"></label>
    <label class="f">Lokasi<input type="text" name="loc" value="${esc(w.loc || '')}" placeholder="Kota / Remote"></label>
    <label class="f">Tenggat (kalau ada)<input type="date" name="deadline" value="${esc(w.deadline || '')}"></label>
    <label class="f">Prioritas<select name="prio"><option value="biasa">Biasa</option><option value="tinggi" ${w.prio === 'tinggi' ? 'selected' : ''}>Tinggi: sangat cocok</option></select></label>
    <label class="f">Ditemukan di<select name="src">${['', ...SRC].map(x => `<option value="${esc(x)}" ${x === (w.src || '') ? 'selected' : ''}>${x || 'Tebak dari link'}</option>`).join('')}</select></label>
    <label class="f full">Catatan<span class="h">Syarat, cara daftar, email HR, atau tempel isi postingan supaya infonya tidak hilang.</span><textarea name="nt">${esc(w.nt || '')}</textarea></label>
    <div class="full row"><button class="btn pri">${id ? 'Simpan' : 'Simpan untuk dicoba'}</button>${id ? `<button type="button" class="btn ghost" data-a="wishSkip" data-id="${id}">Hapus dari daftar</button>` : ''}</div></form>`;
}
function bindWishForm(after) {
  const f = $('#fWish'); if (!f) return;
  f.onsubmit = e => {
    e.preventDefault(); const d = new FormData(f), id = f.dataset.id;
    const w = Object.fromEntries(['url', 'co', 'role', 'loc', 'deadline', 'prio', 'src', 'nt'].map(k => [k, String(d.get(k) || '').trim()]));
    if (!w.url && !w.co && !w.role) return toast('Isi minimal link atau nama perusahaan');
    if (!w.src) w.src = srcFromUrl(w.url) || 'Lainnya';
    if (!id && w.url && live(S.wish).some(([, x]) => x.url === w.url)) return toast('Lowongan ini sudah ada di daftar');
    S.wish[id || uid()] = stamp(Object.assign({}, id ? S.wish[id] : { added: today(), st: 'antri' }, w));
    save(); toast(id ? 'Tersimpan' : 'Tersimpan di "Mau dicoba". Infonya tidak akan hilang.'); if (after) after(); else render();
  };
}
function wishModal(id, pre) { modal(`<h2>${id ? 'Ubah lowongan' : 'Lowongan untuk dicoba'}</h2><div class="mt">${wishForm(id ? S.wish[id] : pre || {}, id || '')}</div>`); bindWishForm(() => { closeModal(); render(); }); }
function wishRow(w, compact) {
  const t = today(), n = w.deadline ? diffDays(t, w.deadline) : null, age = w.added ? diffDays(w.added, t) : 0;
  return `<div class="item"><div class="h"><div><b>${esc(w.co || 'Perusahaan belum diisi')}</b>${w.role ? ` <span class="mute">· ${esc(w.role)}</span>` : ''}</div>
    <div class="row">${w.prio === 'tinggi' ? '<span class="chip red">prioritas</span>' : ''}${n != null ? `<span class="chip ${n < 0 ? '' : n <= 3 ? 'red' : 'sky'}">${n < 0 ? 'tenggat lewat' : n === 0 ? 'tenggat hari ini' : 'tenggat ' + n + ' hari lagi'}</span>` : ''}${age >= 3 ? `<span class="chip warn">disimpan ${age} hari lalu</span>` : ''}</div></div>
    ${!compact && w.nt ? `<div class="small" style="white-space:pre-line">${esc(w.nt.length > 220 ? w.nt.slice(0, 220) + '…' : w.nt)}</div>` : ''}
    <div class="row small">${w.loc ? `<span class="mute">${esc(w.loc)}</span>` : ''}${w.src ? `<span class="mute">via ${esc(w.src)}</span>` : ''}
      ${w.url ? `<a class="btn sm" href="${esc(w.url)}" target="_blank" rel="noopener">Buka lowongan ↗</a>` : ''}<button class="btn sm pri" data-a="wishSent" data-id="${w.id}">Sudah kirim</button>${compact ? '' : `<button class="btn sm ghost" data-a="wishEdit" data-id="${w.id}">Ubah</button><button class="btn sm ghost" data-a="wishSkip" data-id="${w.id}">Lewati</button>`}</div></div>`;
}
function wishSent(id) {
  const w = S.wish[id]; if (!w) return;
  if (!w.co || !w.role) { const co = w.co || prompt('Nama perusahaan?') || '', role = w.role || prompt('Posisi?') || ''; if (!co || !role) return toast('Perlu nama perusahaan dan posisi'); w.co = co.trim(); w.role = role.trim(); }
  S.apps[uid()] = stamp({ co: w.co, role: w.role, loc: w.loc || '', src: w.src || 'Lainnya', d: today(), url: w.url || '', nt: w.nt ? w.nt.slice(0, 300) : '', st: 'Terkirim', hist: [[today(), 'Terkirim']] });
  w.st = 'kirim'; stamp(w); save(); closeModal();
  const n = sentOn(today()), need = dailyTarget(); toast(n >= need ? `${n} lamaran hari ini. Target tercapai!` : `Masuk ke daftar lamaran. ${n}/${need} hari ini.`); render();
}
function wishCard() {
  const ws = wishes(), old = ws.filter(w => w.added && diffDays(w.added, today()) >= 3).length;
  return `<div class="card butter mt2"><div class="row between"><div><h2>Lowongan mau dicoba</h2><p class="small" style="margin:2px 0 0">${ws.length ? `${ws.length} menunggu${old ? ` · ${old} sudah disimpan 3+ hari, coba kirim hari ini` : ''}` : 'Temukan lowongan di LinkedIn, Instagram, atau grup? Simpan di sini dulu supaya tidak lupa.'}</p></div><button class="btn pri" data-a="wishNew">+ Simpan lowongan</button></div>
    ${ws.length ? `<div class="list mt">${ws.map(w => wishRow(w)).join('')}</div>` : ''}
    <p class="small mute mt">Tekan <b>Sudah kirim</b> setelah melamar: lowongan pindah ke Daftar lamaran dan hitungan hari ini bertambah.</p></div>`;
}

/* ---------- PELUANG ---------- */
const OCAT = { kerja: 'Lowongan kerja', bumn: 'BUMN', cpns: 'CPNS & instansi', mt: 'Management Trainee / ODP', beasiswa: 'Beasiswa & S2', magang: 'Magang & pelatihan', lomba: 'Lomba & komunitas', lain: 'Lainnya' };
const OST = [['minat', 'Tertarik'], ['siapkan', 'Menyiapkan berkas'], ['daftar', 'Sudah daftar'], ['hasil', 'Selesai / ada hasil'], ['lewat', 'Terlewat'], ['arsip', 'Tidak jadi']];
let radar = { items: [], updated: '' };
fetch('data/radar.json?' + Date.now()).then(r => r.ok ? r.json() : null).then(j => { if (j && Array.isArray(j.items)) { radar = j; if (!modalOpen()) render(); } }).catch(() => { });
// "baru" = ditemukan setelah terakhir kali halaman Radar dibuka
let radarSeenBefore = null;
const isNew = x => !!x.found && (S.settings.radarSeen ? x.found > (radarSeenBefore ?? S.settings.radarSeen) : diffDays(x.found, today()) <= 3);
const radarNew = () => radarItems().filter(x => (!x.deadline || x.deadline >= today()) && isNew(x)).length;
const radarItems = () => { const seen = new Set(); return [...(radar.items || []), ...(B.radarSeed || [])].filter(x => { const k = (x.url || '') + '|' + x.title; if (seen.has(k)) return false; seen.add(k); return true; }); };
const savedOpp = x => live(S.opps).find(([, o]) => o.title === x.title && (o.url || '') === (x.url || ''));
function todaysSources() { const s = (B.sources || []).filter(x => x.cat !== 'kerja'); if (!s.length) return []; const k = diffDays('2026-01-01', today()); return [0, 1, 2].map(i => s[(k * 3 + i) % s.length]); }
R.peluang = () => {
  const tb = tab.op || 'radar', t = today();
  if (tb === 'radar' && radarSeenBefore === null) radarSeenBefore = S.settings.radarSeen || '';
  const tabs = [['radar', 'Radar'], ['daftar', 'Daftarku'], ['sumber', 'Sumber resmi'], ['cari', 'Cari cepat'], ['cuan', 'Peluang cuan']];
  let body = '';
  if (tb === 'radar') {
    const all = radarItems(), act = all.filter(x => !x.deadline || x.deadline >= t), gone = all.filter(x => x.deadline && x.deadline < t);
    const cats = [...new Set(act.map(x => x.cat))], fc = tab.rc || 'semua';
    const xs = act.filter(x => fc === 'semua' || x.cat === fc).sort((a, b) => (isNew(b) - isNew(a)) || (a.deadline || '9999').localeCompare(b.deadline || '9999'));
    const card = x => { const sv = savedOpp(x), n = x.deadline ? diffDays(t, x.deadline) : null; return `<div class="item"><div class="h"><div><b>${esc(x.title)}</b> <span class="mute">· ${esc(x.org || '')}</span></div><div class="row">${isNew(x) ? '<span class="chip ok">baru</span>' : ''}<span class="chip">${esc(OCAT[x.cat] || x.cat || '')}</span>${n != null ? `<span class="chip ${n < 0 ? '' : n <= 14 ? 'red' : 'sky'}">${n < 0 ? 'lewat ' + fmtShort(x.deadline) : 'tenggat ' + fmtShort(x.deadline) + ' · ' + (n === 0 ? 'hari ini' : n + ' hari')}</span>` : '<span class="chip">tanggal belum diumumkan</span>'}</div></div>
      <div class="small">${esc(x.note || '')}</div><div class="row small">${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">Buka sumber resmi ↗</a>` : ''}${x.found ? `<span class="mute">ditemukan ${fmtShort(x.found)}</span>` : ''}${sv ? '<span class="chip ok">Tersimpan di Daftarku</span>' : `<button class="btn sm" data-a="saveOpp" data-k="${esc(x.title)}">Simpan ke Daftarku</button>`}${['kerja', 'mt', 'bumn', 'magang'].includes(x.cat) ? (live(S.wish).some(([, w]) => w.url && w.url === x.url) ? '<span class="chip ok">Ada di Mau dicoba</span>' : `<button class="btn sm ghost" data-a="radarWish" data-k="${esc(x.title)}">+ Mau dicoba</button>`) : ''}</div></div>`; };
    body = `<div class="card sky"><div class="row between"><div><b>${act.length} peluang aktif</b>${radarSeenBefore !== null && all.some(isNew) ? ` · <b>${all.filter(isNew).length} baru</b> sejak terakhir kamu buka` : ''}</div><span class="small">${radar.updated ? 'Diperbarui ' + esc(radar.updated) : 'Belum ada pembaruan otomatis'}</span></div>
      <p class="small" style="margin-bottom:0">Asisten riset memeriksa sumber resmi setiap pagi: menambah lowongan, beasiswa, BUMN, dan CPNS baru, serta memperbarui tenggat. Yang tenggatnya lewat otomatis turun ke bawah. Tetap cek ulang di situs resminya, dan jangan pernah membayar untuk ikut seleksi.</p></div>
    <div class="tabs">${[['semua', 'Semua'], ...cats.map(c => [c, OCAT[c] || c])].map(([k, n]) => `<button class="${fc === k ? 'on' : ''}" data-a="rcTab" data-v="${esc(k)}">${esc(n)}</button>`).join('')}</div>
    <div class="list mt">${xs.map(card).join('') || '<div class="card"><p>Belum ada peluang aktif di kategori ini.</p></div>'}</div>
    ${gone.length ? `<details class="mt"><summary>Sudah lewat tenggat (${gone.length})</summary><div class="list mt">${gone.map(card).join('')}</div></details>` : ''}`;
  } else if (tb === 'daftar') {
    const xs = live(S.opps).map(([id, o]) => Object.assign({ id }, o)).sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999'));
    body = `<div class="row"><button class="btn pri" data-a="oppModal">+ Tambah peluang sendiri</button></div><div class="list mt">${xs.map(o => { const n = o.deadline ? diffDays(t, o.deadline) : null; return `<div class="item"><div class="h"><div><b>${esc(o.title)}</b> <span class="mute">· ${esc(o.org || '')}</span></div><div class="row"><select data-a="opSt" data-id="${o.id}">${OST.map(([k, v]) => `<option value="${k}" ${k === o.st ? 'selected' : ''}>${v}</option>`).join('')}</select><button class="btn sm ghost" data-a="oppModal" data-id="${o.id}">Ubah</button></div></div>
      <div class="row small"><span class="chip">${esc(OCAT[o.cat] || '')}</span>${n != null ? `<span class="chip ${n < 0 ? '' : n <= 7 ? 'red' : 'sky'}">${n < 0 ? 'lewat ' + fmtShort(o.deadline) : n + ' hari lagi · ' + fmtShort(o.deadline)}</span>` : ''}${o.url ? `<a href="${esc(o.url)}" target="_blank" rel="noopener">Buka ↗</a>` : ''}</div>${o.note ? `<div class="small">${esc(o.note)}</div>` : ''}</div>`; }).join('') || '<div class="card"><p>Belum ada. Simpan dari Radar atau tambahkan sendiri (info dari Instagram, teman, grup alumni).</p></div>'}</div>`;
  } else if (tb === 'sumber') {
    const td = todaysSources().map(s => s.name);
    const g = {}; (B.sources || []).forEach(s => (g[s.cat] = g[s.cat] || []).push(s));
    body = `<p class="small mute">Cek bergiliran saat jadwal "Radar peluang". Sumber yang disarankan hari ini ditandai. Selalu ikuti akun resmi (centang biru) dan waspada akun tiruan.</p>${Object.entries(g).map(([c, xs]) => `<details ${c === (tab.src || 'bumn') ? 'open' : ''}><summary>${esc(OCAT[c] || c)} (${xs.length})</summary>${xs.map(s => { const ck = S.checked[s.name]; return `<div class="src"><div class="row between"><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} ↗</a><div class="row">${td.includes(s.name) ? '<span class="chip red">cek hari ini</span>' : ''}${s.deadline ? `<span class="chip sky">tenggat ${fmtShort(s.deadline)}</span>` : ''}<button class="btn sm ghost" data-a="chk" data-k="${esc(s.name)}">${ck && ck.d === t ? '✓ sudah dicek' : 'Tandai dicek'}</button></div></div>
      <div class="small">${esc(s.what || '')}${s.when ? ` <b>Kapan:</b> ${esc(s.when)}` : ''}</div>${s.fit ? `<div class="small mute">${esc(s.fit)}</div>` : ''}${s.tip ? `<div class="small"><i>Tips:</i> ${esc(s.tip)}</div>` : ''}<div class="row small">${s.ig ? `<a href="https://instagram.com/${esc(s.ig.replace('@', ''))}" target="_blank" rel="noopener">Instagram ${esc(s.ig)} ↗</a>` : ''}${ck ? `<span class="mute">terakhir dicek ${fmtShort(ck.d)}</span>` : ''}</div></div>`; }).join('')}</details>`).join('')}`;
  } else if (tb === 'cari') {
    body = `<p class="small mute">Pencarian siap pakai untuk posisi targetmu. Buka satu per satu saat jadwal lamaran, pilih 3 yang paling cocok.</p><div class="grid3 mt">${(B.searches || []).map(s => `<a class="card" style="text-decoration:none" href="${esc(s.url)}" target="_blank" rel="noopener"><b>${esc(s.name)} ↗</b>${s.note ? `<p class="small mute">${esc(s.note)}</p>` : ''}</a>`).join('')}</div>`;
  } else {
    body = `<p class="small mute" style="max-width:70ch">Ide penghasilan tambahan yang sedang tumbuh dan nyambung dengan latar belakangmu. Jangan coba semuanya: pilih 1, jalankan eksperimen 2 minggunya di jadwal "Kulik bisnis", lalu nilai di Arah hidup.</p>
    <div class="grid3 mt">${(B.cuan || []).map((c, i) => `<div class="card"><span class="chip">${esc(c.cat || '')}</span><h3 style="margin-top:8px">${esc(c.name)}</h3><p class="small">${esc(c.fit || '')}</p>
      <p class="small"><b>Potensi:</b> ${esc(c.earn || '')}<br><b>Waktu:</b> ${esc(c.time || '')}</p>
      <details><summary>Mulai dari mana</summary><ol class="small">${(c.start || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol>${c.test ? `<p class="small"><b>Eksperimen 2 minggu:</b> ${esc(c.test)}</p>` : ''}${c.risk ? `<p class="small"><b>Waspada:</b> ${esc(c.risk)}</p>` : ''}<div class="row small">${(c.platforms || []).map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)} ↗</a>`).join('')}</div></details>
      <button class="btn sm mt" data-a="tryCuan" data-i="${i}">Jadikan eksperimen</button></div>`).join('')}</div>
    ${(B.cuanWarn || []).length ? `<div class="card butter mt2"><h3>Tanda penipuan kerja online</h3><ul class="small">${B.cuanWarn.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>` : ''}`;
  }
  return `<section class="band"><span class="eyebrow">Peluang</span><h1>Pintu-pintu yang bisa kamu ketuk.</h1>
  <div class="tabs">${tabs.map(([k, n]) => `<button class="${tb === k ? 'on' : ''}" data-a="opTab" data-v="${k}">${n}</button>`).join('')}</div><div class="mt">${body}</div></section>`;
};
R.peluang.after = () => {
  if ((tab.op || 'radar') !== 'radar') return;
  const mx = radarItems().reduce((m, x) => x.found && x.found > m ? x.found : m, '');
  if (mx && mx !== S.settings.radarSeen) { S.settings.radarSeen = mx; stamp(S.settings); save(); }
};
function oppModal(id, pre) {
  const o = id ? S.opps[id] : Object.assign({ title: '', org: '', cat: 'beasiswa', url: '', deadline: '', note: '', st: 'minat' }, pre || {});
  modal(`<h2>${id ? 'Ubah peluang' : 'Tambah peluang'}</h2><form id="fOp" class="form mt">
  <label class="f full">Nama peluang<input type="text" name="title" value="${esc(o.title)}" required autofocus></label>
  <label class="f">Penyelenggara<input type="text" name="org" value="${esc(o.org || '')}"></label>
  <label class="f">Jenis<select name="cat">${Object.entries(OCAT).map(([k, v]) => `<option value="${k}" ${k === o.cat ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
  <label class="f">Tenggat<input type="date" name="deadline" value="${esc(o.deadline || '')}"></label>
  <label class="f">Status<select name="st">${OST.map(([k, v]) => `<option value="${k}" ${k === o.st ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
  <label class="f full">Link<input type="url" name="url" value="${esc(o.url || '')}"></label>
  <label class="f full">Catatan / syarat<textarea name="note">${esc(o.note || '')}</textarea></label>
  <div class="full row"><button class="btn pri">Simpan</button>${id ? `<button type="button" class="btn ghost" data-a="delOpp" data-id="${id}">Hapus</button>` : ''}</div></form>`);
  $('#fOp').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); const k = id || uid(); S.opps[k] = stamp(Object.assign({}, S.opps[k] || {}, Object.fromEntries(['title', 'org', 'cat', 'deadline', 'st', 'url', 'note'].map(x => [x, String(f.get(x) || '').trim()])))); save(); closeModal(); toast('Tersimpan di Daftarku'); render(); };
}

/* ---------- UANG ---------- */
const OUTC = ['Makan & minum', 'Transport', 'Pulsa & internet', 'Kebutuhan rumah', 'Skincare & bodycare', 'Lamaran & belajar', 'Kesehatan', 'Jajan & hiburan', 'Keluarga & sedekah', 'Cicilan / utang', 'Biaya admin & transfer', 'Lainnya'];
const INC = ['Azkie English', 'PetunjukKU', 'Freelance', 'Uang saku / keluarga', 'Lainnya'];
const parseAmt = s => { s = String(s || '').toLowerCase().replace(/\s/g, '').replace(/rp/g, ''); let m = 1; if (/(jt|juta)$/.test(s)) { m = 1e6; s = s.replace(/(jt|juta)$/, ''); } else if (/(rb|ribu|k)$/.test(s)) { m = 1e3; s = s.replace(/(rb|ribu|k)$/, ''); } s = m > 1 ? s.replace(',', '.') : s.replace(/[.,]/g, ''); return Math.round(parseFloat(s) * m) || 0; };
/* ---------- akun, saldo, tagihan, utang-piutang ---------- */
// Jenis transaksi di S.tx: in (pemasukan), out (pengeluaran), tf (pindah saldo antar-akun),
// adj (penyesuaian saldo, bertanda), debt (uang utang/piutang masuk-keluar akun, bertanda).
// Hanya in & out yang dihitung sebagai pemasukan/pengeluaran; tf, adj, debt hanya menggeser saldo akun.
const AKIND = [['tunai', 'Tunai / dompet'], ['bank', 'Rekening bank'], ['ewallet', 'E-wallet'], ['tabungan', 'Tabungan'], ['investasi', 'Investasi / emas'], ['lain', 'Lainnya']];
const LIQ = ['tunai', 'bank', 'ewallet'];
const akName = k => (AKIND.find(x => x[0] === k) || AKIND[5])[1];
const accs = () => live(S.acc).map(([id, a]) => Object.assign({ id }, a)).sort((a, b) => AKIND.findIndex(k => k[0] === a.kind) - AKIND.findIndex(k => k[0] === b.kind) || String(a.name).localeCompare(b.name));
const accLabel = id => { const a = S.acc[id]; return a && !a.del ? a.name : ''; };
function txEff(x, id) {
  if (x.t === 'in') return x.acc === id ? x.a : 0;
  if (x.t === 'out') return x.acc === id ? -x.a : 0;
  if (x.t === 'adj' || x.t === 'debt') return x.acc === id ? x.a : 0;
  if (x.t === 'tf') return (x.to === id ? x.a : 0) - (x.from === id ? x.a : 0);
  return 0;
}
// saldo = saldo awal + semua transaksi akun ini sejak tanggal saldo awal
function balance(id) { const a = S.acc[id]; if (!a || a.del) return 0; return live(S.tx).reduce((s, [, x]) => s + (x.d >= (a.since || '') ? txEff(x, id) : 0), +a.start || 0); }
const accOpts = (sel, blankLabel) => `${blankLabel ? `<option value="">${blankLabel}</option>` : ''}${accs().map(a => `<option value="${a.id}" ${a.id === sel ? 'selected' : ''}>${esc(a.name)} · ${rp(balance(a.id)).replace('Rp ', '')}</option>`).join('')}`;
const accSel = (name, sel) => accs().length ? `<label class="f">${name === 'acc' ? 'Dari / ke akun' : 'Akun'}<select name="${name}">${accOpts(sel ?? S.settings.lastAcc, '(tanpa akun)')}</select></label>` : '';
const debts = () => live(S.debts).map(([id, x]) => Object.assign({ id }, x));
const debtLeft = x => Math.max(0, (x.a || 0) - (x.paid || 0));
const bills = () => live(S.bills).map(([id, x]) => Object.assign({ id }, x)).sort((a, b) => (a.day || 0) - (b.day || 0));
function billDue(b, mo) { const [y, m] = mo.split('-').map(Number), dim = new Date(y, m, 0).getDate(); return `${mo}-${pad(Math.min(dim, Math.max(1, +b.day || 1)))}`; }
const billPaid = (b, mo) => !!(b.paid || {})[mo];
// bulan pertama tagihan berlaku (tagihan tidak ditampilkan di bulan sebelum dibuat)
const billFrom = b => (b.since || (b.u ? ymd(new Date(b.u)) : today())).slice(0, 7);
function newTx(o) { const id = uid(); S.tx[id] = stamp(o); if (o.acc && (o.t === 'in' || o.t === 'out')) setS('lastAcc', o.acc); return id; }

function accModal(id) {
  const a = id ? S.acc[id] : { name: '', kind: 'ewallet', start: 0, since: today() };
  const bal = id ? balance(id) : 0;
  modal(`<h2>${id ? 'Ubah akun' : 'Tambah akun'}</h2><p class="small mute">Satu akun untuk setiap tempat uangmu berada: dompet, rekening, GoPay, OVO, DANA, ShopeePay, tabungan, emas.</p>
  <form id="fAcc" class="form mt"><label class="f">Nama<input type="text" name="name" value="${esc(a.name)}" required autofocus placeholder="misal: GoPay, BCA, Celengan"></label>
  <label class="f">Jenis<select name="kind">${AKIND.map(([k, n]) => `<option value="${k}" ${k === a.kind ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
  ${id ? `<p class="small full">Saldo sekarang menurut catatan: <b>${rp(bal)}</b>. Kalau berbeda dengan aplikasinya, pakai tombol <b>Cocokkan saldo</b>.</p>`
      : `<label class="f">Saldo sekarang<span class="h">Lihat di aplikasi bank / e-wallet</span><input type="text" name="start" inputmode="decimal" placeholder="0"></label><label class="f">Per tanggal<input type="date" name="since" value="${today()}"></label>`}
  <label class="f full">Catatan<input type="text" name="n" value="${esc(a.n || '')}" placeholder="misal: untuk belanja harian"></label>
  <div class="full row"><button class="btn pri">Simpan</button>${id ? `<button type="button" class="btn ghost" data-a="delAcc" data-id="${id}">Hapus akun</button>` : ''}</div></form>`);
  $('#fAcc').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target);
    const o = Object.assign({}, a, { name: f.get('name').trim(), kind: f.get('kind'), n: (f.get('n') || '').trim() });
    if (!id) { o.start = parseAmt(f.get('start')); o.since = f.get('since') || today(); o.recon = today(); }
    S.acc[id || uid()] = stamp(o); save(); closeModal(); toast(id ? 'Akun diperbarui' : 'Akun ditambahkan'); render();
  };
}
function tfModal(pre = {}) {
  const as = accs(); if (as.length < 2) return toast('Tambahkan minimal 2 akun dulu');
  modal(`<h2>Pindah saldo</h2><p class="small mute">Top up e-wallet, tarik tunai, setor ke tabungan. Ini bukan pengeluaran, hanya pindah tempat.</p>
  <form id="fTf" class="form mt"><label class="f">Dari<select name="from">${accOpts(pre.from || as[0].id)}</select></label><label class="f">Ke<select name="to">${accOpts(pre.to || as[1].id)}</select></label>
  <label class="f">Jumlah<input type="text" name="a" required autofocus inputmode="decimal" placeholder="100rb"></label><label class="f">Biaya admin<span class="h">Dicatat sebagai pengeluaran</span><input type="text" name="fee" inputmode="decimal" placeholder="0"></label>
  <label class="f">Tanggal<input type="date" name="d" value="${today()}"></label><label class="f">Catatan<input type="text" name="n" placeholder="misal: top up"></label>
  <div class="full"><button class="btn pri">Pindahkan</button></div></form>`);
  $('#fTf').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), a = parseAmt(f.get('a')), fee = parseAmt(f.get('fee')), from = f.get('from'), to = f.get('to'), d = f.get('d') || today();
    if (!a) return toast('Jumlahnya belum terbaca'); if (from === to) return toast('Akun asal dan tujuan sama');
    newTx({ t: 'tf', a, from, to, d, n: (f.get('n') || '').trim(), c: 'Pindah saldo' });
    if (fee) newTx({ t: 'out', a: fee, c: 'Biaya admin & transfer', acc: from, d, n: `${accLabel(from)} → ${accLabel(to)}` });
    save(); closeModal(); toast(`${rp(a)} pindah ke ${accLabel(to)}`); render();
  };
}
function reconModal() {
  const as = accs(); if (!as.length) return accModal();
  modal(`<h2>Cocokkan saldo</h2><p class="small mute">Buka aplikasi bank dan e-wallet, lalu tulis saldo yang tertera. Selisihnya dicatat sebagai penyesuaian (bukan pengeluaran), jadi catatanmu kembali sama dengan kenyataan. Kosongkan yang tidak dicek.</p>
  <form id="fRc" class="form mt">${as.map(a => `<label class="f">${esc(a.name)}<span class="h">Catatan: ${rp(balance(a.id))}${a.recon ? ' · dicek ' + fmtShort(a.recon) : ''}</span><input type="text" name="${a.id}" inputmode="decimal" placeholder="${(Math.round(balance(a.id))).toLocaleString('id-ID')}"></label>`).join('')}
  <div class="full"><button class="btn pri">Simpan</button></div></form>`);
  $('#fRc').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target); let n = 0, diffs = [];
    as.forEach(a => {
      const raw = String(f.get(a.id) || '').trim(); if (!raw) return;
      const real = /^0+$/.test(raw.replace(/\D/g, '')) ? 0 : parseAmt(raw), diff = real - balance(a.id);
      if (diff) { newTx({ t: 'adj', a: diff, acc: a.id, d: today(), c: 'Penyesuaian saldo', n: diff > 0 ? 'Saldo nyata lebih besar' : 'Ada yang belum tercatat' }); diffs.push(diff); }
      S.acc[a.id].recon = today(); stamp(S.acc[a.id]); n++;
    });
    save(); closeModal();
    const miss = diffs.filter(d => d < 0).reduce((s, d) => s - d, 0);
    toast(!n ? 'Tidak ada yang diubah' : miss ? `${n} akun dicocokkan. ${rp(miss)} keluar tanpa catatan` : `${n} akun dicocokkan`); render();
  };
}
function billModal(id) {
  const b = id ? S.bills[id] : { name: '', a: 0, day: 1, c: 'Pulsa & internet', acc: '' };
  modal(`<h2>${id ? 'Ubah tagihan' : 'Tagihan rutin'}</h2><p class="small mute">Pengeluaran yang datang tiap bulan: kos, listrik, paket data, langganan, cicilan, BPJS, iuran.</p>
  <form id="fBill" class="form mt"><label class="f full">Nama<input type="text" name="name" value="${esc(b.name)}" required autofocus placeholder="misal: Paket data, Spotify, Kos"></label>
  <label class="f">Jumlah per bulan<input type="text" name="a" inputmode="decimal" value="${b.a ? b.a.toLocaleString('id-ID') : ''}" required></label>
  <label class="f">Jatuh tempo tanggal<input type="number" name="day" min="1" max="31" value="${b.day || 1}"></label>
  <label class="f">Kategori<select name="c">${OUTC.map(c => `<option ${c === b.c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
  ${accs().length ? `<label class="f">Biasanya dibayar dari<select name="acc">${accOpts(b.acc, '(pilih saat bayar)')}</select></label>` : ''}
  <div class="full row"><button class="btn pri">Simpan</button>${id ? `<button type="button" class="btn ghost" data-a="delBill" data-id="${id}">Hapus</button>` : ''}</div></form>`);
  $('#fBill').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target);
    S.bills[id || uid()] = stamp(Object.assign({ since: today() }, b, { name: f.get('name').trim(), a: parseAmt(f.get('a')), day: Math.min(31, Math.max(1, +f.get('day') || 1)), c: f.get('c'), acc: f.get('acc') || '' }));
    save(); closeModal(); render();
  };
}
function payBillModal(id) {
  const b = S.bills[id], mo = today().slice(0, 7);
  modal(`<h2>Bayar ${esc(b.name)}</h2><form id="fPay" class="form mt"><label class="f">Jumlah<input type="text" name="a" inputmode="decimal" value="${(b.a || 0).toLocaleString('id-ID')}" required></label>
  ${accSel('acc', b.acc || S.settings.lastAcc)}<label class="f">Tanggal<input type="date" name="d" value="${today()}"></label>
  <div class="full"><button class="btn pri">Sudah dibayar</button></div></form>`);
  $('#fPay').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), a = parseAmt(f.get('a')); if (!a) return toast('Jumlahnya belum terbaca');
    const tid = newTx({ t: 'out', a, c: b.c, acc: f.get('acc') || '', d: f.get('d') || today(), n: b.name });
    b.paid = Object.assign({}, b.paid, { [mo]: tid }); stamp(b); save(); closeModal(); toast(b.name + ' lunas bulan ini'); render();
  };
}
function debtModal(id) {
  const x = id ? S.debts[id] : { dir: 'utang', who: '', a: 0, paid: 0, due: '', n: '' };
  modal(`<h2>${id ? 'Ubah catatan' : 'Utang / piutang'}</h2><form id="fDebt" class="form mt">
  <label class="f">Jenis<select name="dir"><option value="utang" ${x.dir === 'utang' ? 'selected' : ''}>Aku berutang ke…</option><option value="piutang" ${x.dir === 'piutang' ? 'selected' : ''}>Orang berutang ke aku</option></select></label>
  <label class="f">Nama orang / pihak<input type="text" name="who" value="${esc(x.who)}" required></label>
  <label class="f">Jumlah<input type="text" name="a" inputmode="decimal" value="${x.a ? x.a.toLocaleString('id-ID') : ''}" required></label>
  <label class="f">Janji lunas<input type="date" name="due" value="${esc(x.due || '')}"></label>
  ${!id && accs().length ? `<label class="f">Uangnya ${'masuk ke / keluar dari'}<span class="h">Kosongkan kalau tidak lewat akunmu</span><select name="acc">${accOpts('', '(tidak lewat akun)')}</select></label>` : ''}
  <label class="f full">Catatan<input type="text" name="n" value="${esc(x.n || '')}" placeholder="untuk apa"></label>
  <div class="full row"><button class="btn pri">Simpan</button>${id ? `<button type="button" class="btn ghost" data-a="delDebt" data-id="${id}">Hapus</button>` : ''}</div></form>`);
  $('#fDebt').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), o = Object.assign({}, x, { dir: f.get('dir'), who: f.get('who').trim(), a: parseAmt(f.get('a')), due: f.get('due') || '', n: (f.get('n') || '').trim() });
    if (!o.a) return toast('Jumlahnya belum terbaca');
    if (!id) { o.d = today(); o.paid = 0; const acc = f.get('acc'); if (acc) newTx({ t: 'debt', a: o.dir === 'utang' ? o.a : -o.a, acc, d: today(), c: o.dir === 'utang' ? 'Pinjam uang' : 'Meminjamkan uang', n: o.who }); }
    S.debts[id || uid()] = stamp(o); save(); closeModal(); render();
  };
}
function debtPayModal(id) {
  const x = S.debts[id], left = debtLeft(x), ut = x.dir === 'utang';
  modal(`<h2>${ut ? 'Bayar utang ke' : 'Terima pembayaran dari'} ${esc(x.who)}</h2><p class="small mute">Sisa ${rp(left)}.</p><form id="fDp" class="form mt">
  <label class="f">Jumlah<input type="text" name="a" inputmode="decimal" value="${left.toLocaleString('id-ID')}" required autofocus></label>${accSel('acc')}
  <div class="full"><button class="btn pri">Catat</button></div></form>`);
  $('#fDp').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), a = Math.min(left, parseAmt(f.get('a'))); if (!a) return toast('Jumlahnya belum terbaca');
    const acc = f.get('acc'); if (acc) newTx({ t: 'debt', a: ut ? -a : a, acc, d: today(), c: ut ? 'Bayar utang' : 'Piutang kembali', n: x.who });
    x.paid = (x.paid || 0) + a; if (debtLeft(x) <= 0) x.done = today(); stamp(x); save(); closeModal(); toast(debtLeft(x) <= 0 ? 'Lunas!' : `Sisa ${rp(debtLeft(x))}`); render();
  };
}
function billAlerts(t = today()) {
  const mo = t.slice(0, 7);
  return bills().filter(b => billFrom(b) <= mo && !billPaid(b, mo)).map(b => ({ b, n: diffDays(t, billDue(b, mo)) })).filter(x => x.n <= 3);
}

R.uang = () => {
  const mo = tab.mo || today().slice(0, 7), t = today();
  const [y, m] = mo.split('-').map(Number), dim = new Date(y, m, 0).getDate();
  const txs = live(S.tx).map(([id, x]) => Object.assign({ id }, x)).filter(x => x.d.startsWith(mo)).sort((a, b) => b.d.localeCompare(a.d) || b.u - a.u);
  const inn = txs.filter(x => x.t === 'in').reduce((s, x) => s + x.a, 0), out = txs.filter(x => x.t === 'out').reduce((s, x) => s + x.a, 0);
  const bc = S.budget.cats || {}, byc = {}; txs.filter(x => x.t === 'out').forEach(x => byc[x.c] = (byc[x.c] || 0) + x.a);
  const cur = mo === t.slice(0, 7), dayN = cur ? parseYmd(t).getDate() : dim, left = cur ? dim - dayN + 1 : 0;
  const as = accs(), bal = Object.fromEntries(as.map(a => [a.id, balance(a.id)]));
  const total = as.reduce((s, a) => s + bal[a.id], 0), liquid = as.filter(a => LIQ.includes(a.kind)).reduce((s, a) => s + bal[a.id], 0);
  const ds = debts().filter(x => debtLeft(x) > 0), owe = ds.filter(x => x.dir === 'utang').reduce((s, x) => s + debtLeft(x), 0), owed = ds.filter(x => x.dir === 'piutang').reduce((s, x) => s + debtLeft(x), 0);
  const bl = bills().filter(b => billFrom(b) <= mo), unpaid = cur ? bl.filter(b => !billPaid(b, mo)) : [], unpaidSum = unpaid.reduce((s, b) => s + (b.a || 0), 0);
  const tips = [];
  const totalB = Object.values(bc).reduce((s, v) => s + (+v || 0), 0);
  if (cur) {
    if (as.some(a => LIQ.includes(a.kind))) {
      const safe = (liquid - unpaidSum - (+S.budget.save || 0)) / Math.max(1, left);
      tips.push([safe > 0 ? 'ok' : 'warn', `Uang siap pakai (tunai, bank, e-wallet) ${rp(liquid)}${unpaidSum ? `, dikurangi tagihan belum dibayar ${rp(unpaidSum)}` : ''}${S.budget.save ? ' dan target tabungan' : ''}: aman dipakai <b>${rp(Math.max(0, safe))}/hari</b> sampai akhir bulan.`]);
    } else {
      const base = inn || totalB;
      if (base) { const safe = (base - out - (+S.budget.save || 0)) / Math.max(1, left); tips.push([safe > 0 ? 'ok' : 'warn', `Sisa aman dipakai: <b>${rp(Math.max(0, safe))}/hari</b> sampai akhir bulan (${inn ? 'pemasukan' : 'total anggaran'} − pengeluaran${S.budget.save ? ' − target tabungan' : ''}).`]); }
      else tips.push(['', 'Tambahkan akunmu (dompet, rekening, e-wallet) dengan saldonya sekarang, atau catat pemasukan bulan ini, supaya asisten bisa menghitung sisa aman per hari.']);
    }
    if (out && dayN > 3) tips.push(['', `Rata-rata pengeluaranmu ${rp(out / dayN)}/hari. Kalau terus begini, akhir bulan totalnya sekitar <b>${rp(out / dayN * dim)}</b>.`]);
    billAlerts(t).forEach(({ b, n }) => tips.push(['warn', `Tagihan <b>${esc(b.name)}</b> ${rp(b.a)} ${n < 0 ? `sudah lewat ${-n} hari` : n === 0 ? 'jatuh tempo hari ini' : `jatuh tempo ${n} hari lagi`}.`]));
    ds.filter(x => x.due && x.due <= addDays(t, 7)).forEach(x => tips.push(['warn', `${x.dir === 'utang' ? 'Utang ke' : 'Piutang dari'} <b>${esc(x.who)}</b> ${rp(debtLeft(x))} ${x.due < t ? 'sudah lewat janji lunas' : 'dijanjikan lunas ' + fmtShort(x.due)}.`]));
    const stale = as.filter(a => LIQ.includes(a.kind) && (!a.recon || diffDays(a.recon, t) >= 14));
    if (stale.length) tips.push(['', `Saldo ${stale.map(a => esc(a.name)).join(', ')} belum dicocokkan 2 minggu. Tekan <b>Cocokkan saldo</b> supaya angka di sini tetap sama dengan aplikasinya.`]);
  }
  Object.entries(byc).forEach(([c, v]) => { if (bc[c] && v > bc[c]) tips.push(['warn', `Kategori <b>${esc(c)}</b> sudah ${pct(v, bc[c])}% dari anggaran.`]); else if (bc[c] && v > bc[c] * .8 && cur) tips.push(['warn', `<b>${esc(c)}</b> sudah ${pct(v, bc[c])}% anggaran, rem sedikit.`]); });
  const top = Object.entries(byc).sort((a, b) => b[1] - a[1])[0];
  if (top && out) tips.push(['', `Pengeluaran terbesar: <b>${esc(top[0])}</b> (${pct(top[1], out)}% dari total). Satu perubahan kecil di sini paling terasa.`]);
  if (inn && cur) { const r = Math.round((inn - out) / inn * 100); tips.push([r >= 10 ? 'ok' : 'warn', `Bulan ini ${r >= 0 ? `${r}% pemasukan tersisa` : 'pengeluaran melebihi pemasukan'}. Patokan sehat: sisihkan minimal 10–20%.`]); }
  const avgOut = (() => { const ms = [1, 2, 3].map(i => { const d = new Date(y, m - 1 - i, 1); return ymd(d).slice(0, 7); }); const v = ms.map(k => live(S.tx).filter(([, x]) => x.t === 'out' && x.d.startsWith(k)).reduce((s, [, x]) => s + x.a, 0)).filter(Boolean); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : out / Math.max(1, dayN) * dim; })();
  if (as.length && avgOut) { const mo3 = liquid + as.filter(a => a.kind === 'tabungan').reduce((s, a) => s + bal[a.id], 0); tips.push([mo3 >= avgOut * 3 ? 'ok' : '', `Dana daruratmu setara <b>${(mo3 / avgOut).toFixed(1).replace('.', ',')} bulan</b> pengeluaran. Target aman: 3 bulan (${rp(avgOut * 3)}).`]); }
  const noLog = cur ? [...Array(Math.min(7, dayN))].map((_, i) => addDays(t, -i)).filter(d => !(S.log[d] || {}).noSpend && !live(S.tx).some(([, x]) => x.d === d)).length : 0;
  if (noLog >= 3) tips.push(['warn', `${noLog} dari 7 hari terakhir belum ada catatan. Catat walau kecil, atau tekan "Hari ini tidak belanja".`]);
  const goals = live(S.goals);
  const cats = [...new Set([...Object.keys(bc).filter(c => +bc[c]), ...Object.keys(byc)])];
  const txRow = x => {
    let label, amt, cls = x.t, sign;
    if (x.t === 'tf') { label = `Pindah saldo: ${esc(accLabel(x.from) || '?')} → ${esc(accLabel(x.to) || '?')}`; sign = '⇄ '; cls = 'tf'; }
    else if (x.t === 'adj' || x.t === 'debt') { label = `${esc(x.c)} · ${esc(accLabel(x.acc))}`; sign = x.a >= 0 ? '+' : '−'; cls = 'tf'; }
    else { label = `${esc(x.c)}${x.acc && accLabel(x.acc) ? ` <span class="chip">${esc(accLabel(x.acc))}</span>` : ''}`; sign = x.t === 'in' ? '+' : '−'; }
    amt = rp(Math.abs(x.a)).replace('Rp ', '');
    return `<div class="tx"><span class="small mute">${fmtShort(x.d)}</span><span>${label}${x.n ? ` <span class="mute small">· ${esc(x.n)}</span>` : ''}</span><span class="amt ${cls}">${sign}${amt}</span><button class="x2" data-a="delTx" data-id="${x.id}" aria-label="Hapus">×</button></div>`;
  };
  const accCard = `<div class="card"><div class="row between"><h3>Dompet, rekening & e-wallet</h3><button class="btn sm ghost" data-a="accNew">+ Akun</button></div>
    ${as.length ? `${AKIND.filter(([k]) => as.some(a => a.kind === k)).map(([k, n]) => `<div class="slot">${n}</div>${as.filter(a => a.kind === k).map(a => `<div class="acc"><button class="lnk" data-a="accEdit" data-id="${a.id}">${esc(a.name)}</button><span class="small mute">${a.recon ? 'dicek ' + fmtShort(a.recon) : ''}</span><b class="${bal[a.id] < 0 ? 'neg' : ''}">${rp(bal[a.id])}</b></div>`).join('')}`).join('')}
    <div class="acc tot"><span>Total saldo</span><span></span><b>${rp(total)}</b></div>
    <div class="row mt"><button class="btn sm pri" data-a="recon">Cocokkan saldo</button>${as.length > 1 ? '<button class="btn sm" data-a="tf">Pindah saldo / top up</button>' : ''}</div>`
    : `<p class="small">Belum ada akun. Tambahkan setiap tempat uangmu berada (dompet, rekening, GoPay, OVO, DANA, ShopeePay, tabungan) dengan saldonya sekarang. Setelah itu setiap catatan pengeluaran/pemasukan otomatis menggeser saldonya.</p><div class="row mt"><button class="btn sm pri" data-a="accNew">+ Tambah akun pertama</button></div>`}</div>`;
  const billCard = `<div class="card"><div class="row between"><h3>Tagihan rutin</h3><button class="btn sm ghost" data-a="billNew">+ Tagihan</button></div>
    ${bl.length ? `<div class="mt">${bl.map(b => { const paid = billPaid(b, mo), n = diffDays(t, billDue(b, mo)); return `<div class="acc"><button class="lnk" data-a="billEdit" data-id="${b.id}">${esc(b.name)}</button><span class="small mute">tgl ${b.day} · ${rp(b.a).replace('Rp ', '')}</span>${paid ? '<span class="chip ok">Lunas</span>' : cur ? `<button class="btn sm ${n <= 3 ? 'pri' : 'ghost'}" data-a="billPay" data-id="${b.id}">${n < 0 ? 'Lewat · bayar' : n === 0 ? 'Hari ini · bayar' : 'Bayar'}</button>` : '<span class="chip">Belum</span>'}</div>`; }).join('')}</div>
    <p class="small mute mt">Total ${rp(bl.reduce((s, b) => s + (b.a || 0), 0))}/bulan${cur && unpaidSum ? ` · belum dibayar ${rp(unpaidSum)}` : ''}.</p>`
    : '<p class="small">Catat kos, listrik, paket data, langganan, cicilan, BPJS. Asisten mengingatkan 3 hari sebelum jatuh tempo, juga di halaman Hari ini.</p>'}</div>`;
  const debtCard = `<div class="card lilac"><div class="row between"><h3>Utang & piutang</h3><button class="btn sm ghost" data-a="debtNew">+ Catat</button></div>
    ${ds.length ? `<div class="mt">${ds.map(x => `<div class="acc"><button class="lnk" data-a="debtEdit" data-id="${x.id}">${x.dir === 'utang' ? 'Ke' : 'Dari'} ${esc(x.who)}</button><span class="small mute">${x.n ? esc(x.n) + ' · ' : ''}${x.due ? 'janji ' + fmtShort(x.due) : ''}</span><span class="row" style="gap:6px"><b class="${x.dir === 'utang' ? 'neg' : 'pos'}">${rp(debtLeft(x))}</b><button class="btn sm ghost" data-a="debtPay" data-id="${x.id}">${x.dir === 'utang' ? 'Bayar' : 'Terima'}</button></span></div>`).join('')}</div>
    <p class="small mt">Aku berutang <b>${rp(owe)}</b> · orang berutang ke aku <b>${rp(owed)}</b>.</p>`
    : '<p class="small">Pinjam ke teman, paylater, atau uang yang dipinjam orang. Tercatat supaya tidak lupa dan tidak canggung menagih.</p>'}</div>`;
  return `<section class="band"><div class="row between"><div><span class="eyebrow">Asisten keuangan</span><h1>Uang yang tercatat lebih mudah dijaga.</h1></div>
  <div class="row"><button class="btn sm ghost" data-a="mo" data-v="-1">‹</button><b>${parseYmd(mo + '-01').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</b><button class="btn sm ghost" data-a="mo" data-v="1">›</button></div></div>
  <div class="card mt"><div class="stats money">${as.length ? `<div class="stat"><b>${rp(total - owe + owed)}</b><span>kekayaan bersih (saldo − utang + piutang)</span></div><div class="stat"><b>${rp(liquid)}</b><span>siap pakai</span></div>` : ''}<div class="stat"><b>${rp(inn)}</b><span>masuk bulan ini</span></div><div class="stat"><b>${rp(out)}</b><span>keluar bulan ini</span></div><div class="stat"><b>${rp(inn - out)}</b><span>selisih</span></div></div></div>
  <div class="grid2 mt"><div class="stack">
    <div class="card"><form id="fTx" class="form"><label class="f">Jenis<select name="t"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></label>
      <label class="f">Jumlah<span class="h">Boleh "25rb" atau "1,5jt"</span><input type="text" name="a" inputmode="decimal" required placeholder="25rb"></label>
      <label class="f">Kategori<select name="c" id="txC">${OUTC.map(c => `<option>${c}</option>`).join('')}</select></label>
      ${accSel('acc')}
      <label class="f">Tanggal<input type="date" name="d" value="${cur ? t : mo + '-01'}"></label>
      <label class="f full">Catatan<input type="text" name="n" placeholder="misal: makan siang, bensin"></label>
      <div class="full row"><button class="btn pri">Catat</button><button type="button" class="btn ghost" data-a="noSpend">Hari ini tidak belanja</button></div></form></div>
    ${accCard}
    <div class="card"><h3>Riwayat</h3>${txs.length ? txs.map(txRow).join('') : '<p class="small mute">Belum ada catatan bulan ini.</p>'}</div>
  </div><div class="stack">
    <div class="card butter"><span class="eyebrow">Kata asisten</span><div class="stack mt">${tips.map(([c, h]) => `<p class="tip ${c}">${h}</p>`).join('') || '<p class="small">Mulai catat dulu, nanti asisten memberi saran dari datamu.</p>'}</div></div>
    ${billCard}
    ${debtCard}
    <div class="card"><div class="row between"><h3>Per kategori</h3><button class="btn sm ghost" data-a="budget">Atur anggaran</button></div><div class="bars mt">${cats.map(c => { const v = byc[c] || 0, b = +bc[c] || 0; return `<div class="bar"><span>${esc(c)}</span><div class="meter"><i class="${b && v > b ? 'over' : b ? 'ok' : ''}" style="width:${b ? Math.min(100, pct(v, b)) : out ? pct(v, out) : 0}%"></i></div><span class="v">${rp(v).replace('Rp ', '')}${b ? ' / ' + rp(b).replace('Rp ', '') : ''}</span></div>`; }).join('') || '<p class="small mute">Belum ada data.</p>'}</div></div>
    <div class="card mint"><div class="row between"><h3>Tabungan & tujuan</h3><button class="btn sm ghost" data-a="goal">+ Tujuan</button></div>
      ${goals.length ? goals.map(([id, g]) => { const sv = goalSaved(g); return `<div class="mt"><div class="row between small"><b>${esc(g.name)}</b><span>${rp(sv)} / ${rp(g.target)}</span></div><div class="meter mt" style="margin-top:4px"><i class="ok" style="width:${Math.min(100, pct(sv, g.target))}%"></i></div><p class="small mute" style="margin:4px 0 0">${g.acc && accLabel(g.acc) ? `Otomatis dari saldo ${esc(accLabel(g.acc))}` : ''}${g.target > sv && g.by ? `${g.acc ? ' · ' : ''}perlu ${rp((g.target - sv) / Math.max(1, Math.ceil(diffDays(t, g.by) / 30)))}/bulan sampai ${fmtShort(g.by)}` : ''}</p><div class="row mt">${g.acc ? '' : `<button class="btn sm" data-a="goalAdd" data-id="${id}">+ Tambah setoran</button>`}<button class="btn sm ghost" data-a="goal" data-id="${id}">Ubah</button></div></div>`; }).join('') : '<p class="small">Mulai dari dana darurat: targetkan 3× pengeluaran bulanan, dicicil kecil tiap ada pemasukan.</p>'}</div>
    <div class="card"><h3>Prinsip sederhana</h3><ul class="small"><li>Saat pemasukan datang, sisihkan tabungan dulu, baru belanja.</li><li>Cocokkan saldo seminggu sekali. Selisih kecil itu wajar; yang penting ketahuan.</li><li>Tunda belanja non-penting 48 jam. Kalau masih ingin, baru beli.</li><li>Biaya mencari kerja (cetak, tes, transport interview) punya kategori sendiri: itu investasi, tapi tetap dibatasi.</li><li>Hindari pinjol dan "investasi" dengan imbal hasil pasti tinggi. Cek legalitas di situs OJK. Aplikasi ini mencatat dan menganalisis, bukan memberi saran investasi.</li></ul></div>
  </div></div></section>`;
};
R.uang.after = () => {
  const f = $('#fTx'); if (!f) return;
  f.t.onchange = () => { $('#txC').innerHTML = (f.t.value === 'in' ? INC : OUTC).map(c => `<option>${c}</option>`).join(''); };
  f.onsubmit = e => { e.preventDefault(); const a = parseAmt(f.a.value); if (!a) return toast('Jumlahnya belum terbaca'); newTx({ t: f.t.value, a, c: f.c.value, d: f.d.value || today(), n: f.n.value.trim(), acc: f.acc ? f.acc.value : '' }); save(); toast(`${f.t.value === 'in' ? 'Pemasukan' : 'Pengeluaran'} ${rp(a)} tercatat`); render(); };
};
const goalSaved = g => g.acc && S.acc[g.acc] && !S.acc[g.acc].del ? balance(g.acc) : g.saved || 0;
function budgetModal() {
  const bc = S.budget.cats || {};
  modal(`<h2>Anggaran bulanan</h2><p class="small mute">Isi kira-kira saja dulu. Setelah sebulan mencatat, sesuaikan dengan angka nyata.</p><form id="fB" class="form mt">${OUTC.map(c => `<label class="f">${c}<input type="text" name="${esc(c)}" inputmode="numeric" value="${bc[c] ? bc[c].toLocaleString('id-ID') : ''}" placeholder="0"></label>`).join('')}
  <label class="f full">Target tabungan per bulan<input type="text" name="__save" inputmode="numeric" value="${S.budget.save ? (+S.budget.save).toLocaleString('id-ID') : ''}"></label><div class="full"><button class="btn pri">Simpan</button></div></form>`);
  $('#fB').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); S.budget = stamp({ cats: Object.fromEntries(OUTC.map(c => [c, parseAmt(f.get(c))]).filter(([, v]) => v)), save: parseAmt(f.get('__save')) }); save(); closeModal(); render(); };
}
function goalModal(id) {
  const g = id ? S.goals[id] : { name: 'Dana darurat', target: 0, saved: 0 };
  modal(`<h2>${id ? 'Ubah tujuan' : 'Tujuan tabungan'}</h2><form id="fG" class="form mt"><label class="f full">Nama<input type="text" name="name" value="${esc(g.name)}" required></label><label class="f">Target<input type="text" name="target" value="${g.target ? g.target.toLocaleString('id-ID') : ''}" required></label><label class="f">Sudah terkumpul<span class="h">Abaikan kalau memakai saldo akun</span><input type="text" name="saved" value="${g.saved ? g.saved.toLocaleString('id-ID') : ''}"></label>
  <label class="f">Target tercapai<input type="date" name="by" value="${esc(g.by || '')}"></label>
  ${accs().length ? `<label class="f">Hitung dari saldo akun<span class="h">Misalnya akun Tabungan atau Emas</span><select name="acc">${accOpts(g.acc || '', '(isi manual)')}</select></label>` : ''}
  <div class="full row"><button class="btn pri">Simpan</button>${id ? `<button type="button" class="btn ghost" data-a="delGoal" data-id="${id}">Hapus</button>` : ''}</div></form>`);
  $('#fG').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); S.goals[id || uid()] = stamp({ name: f.get('name').trim(), target: parseAmt(f.get('target')), saved: parseAmt(f.get('saved')), by: f.get('by') || '', acc: f.get('acc') || '' }); save(); closeModal(); render(); };
}

/* ---------- BADAN ---------- */
R.badan = () => {
  const ws = live(S.body).filter(([, w]) => w.kg).sort((a, b) => a[0].localeCompare(b[0])), t = today();
  const last = ws[ws.length - 1], first = ws[0], hgt = +S.settings.height || 0, goal = +S.settings.goalKg || 0;
  const bmi = last && hgt ? last[1].kg / Math.pow(hgt / 100, 2) : 0;
  const L = wLevel(t);
  const days7 = [...Array(7)].map((_, i) => addDays(t, -i));
  const eatS = (B.eatHabits || []).map(([k, n]) => [n, days7.filter(d => ((S.log[d] || {}).eat || {})[k]).length]);
  const moveN = days7.filter(d => (S.log[d] || {}).done && S.log[d].done.gerak).length;
  let chart = '<p class="small mute">Belum ada data berat badan. Timbang seminggu sekali, pagi setelah bangun dan ke kamar mandi.</p>';
  if (ws.length >= 1) {
    const vals = ws.map(w => w[1].kg).concat(goal ? [goal] : []), mn = Math.min(...vals) - 1, mx = Math.max(...vals) + 1, W = 420, H = 150;
    const X = i => ws.length === 1 ? W / 2 : 20 + i * (W - 40) / (ws.length - 1), Y = v => 10 + (mx - v) / (mx - mn) * (H - 30);
    chart = `<svg class="svgc" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik berat badan">${goal ? `<line x1="0" x2="${W}" y1="${Y(goal)}" y2="${Y(goal)}" stroke="#2f7a48" stroke-dasharray="5 4"/><text x="${W - 4}" y="${Y(goal) - 4}" text-anchor="end" font-size="11" fill="#2f7a48">target ${goal} kg</text>` : ''}
      <polyline fill="none" stroke="#d9577f" stroke-width="2.5" points="${ws.map((w, i) => X(i) + ',' + Y(w[1].kg)).join(' ')}"/>${ws.map((w, i) => `<circle cx="${X(i)}" cy="${Y(w[1].kg)}" r="4" fill="#6b1a3a"/>${i === ws.length - 1 || i === 0 ? `<text x="${X(i)}" y="${Y(w[1].kg) - 8}" text-anchor="middle" font-size="11" fill="#6b1a3a">${w[1].kg}</text>` : ''}<text x="${X(i)}" y="${H - 4}" text-anchor="middle" font-size="10" fill="#93607a">${fmtShort(w[0])}</text>`).join('')}</svg>`;
  }
  return `<section class="band"><span class="eyebrow">Badan</span><h1>Turun pelan, tapi tidak kembali naik.</h1>
  <p class="mute" style="max-width:70ch">Diet ketat biasanya gagal karena terlalu besar untuk dipertahankan. Di sini fokusnya kebiasaan kecil: gerak setiap hari, 4 kebiasaan makan, tidur cukup, dan timbang seminggu sekali. Target realistis 0,25–0,5 kg per minggu.</p>
  <div class="grid2 mt"><div class="stack">
    <div class="card"><div class="row between"><h3>Berat badan</h3><button class="btn sm pri" data-a="weigh">+ Timbang</button></div>
      <div class="stats mt"><div class="stat"><b>${last ? last[1].kg + ' kg' : '—'}</b><span>terakhir${last ? ' · ' + fmtShort(last[0]) : ''}</span></div><div class="stat"><b>${first && last && ws.length > 1 ? ((last[1].kg - first[1].kg > 0 ? '+' : '') + Math.round((last[1].kg - first[1].kg) * 10) / 10) + ' kg' : '—'}</b><span>sejak awal</span></div><div class="stat"><b>${bmi ? Math.round(bmi * 10) / 10 : '—'}</b><span>IMT${hgt ? '' : ' (isi tinggi di Pengaturan)'}</span></div></div>
      <div class="mt">${chart}</div></div>
    <div class="card"><h3>Kebiasaan 7 hari terakhir</h3><div class="bars mt"><div class="bar"><span>Olahraga</span><div class="meter"><i class="ok" style="width:${pct(moveN, 7)}%"></i></div><span class="v">${moveN}/7</span></div>${eatS.map(([n, c]) => `<div class="bar"><span>${esc(n)}</span><div class="meter"><i class="ok" style="width:${pct(c, 7)}%"></i></div><span class="v">${c}/7</span></div>`).join('')}</div><p class="small mute mt">Kebiasaan makan dicentang setiap malam di "Tutup hari".</p></div>
  </div><div class="stack">
    <div class="card mint"><span class="eyebrow">Program gerak · level ${L.lvl}</span><h3 style="margin-top:4px">Jalan cepat ${L.walk} menit · latihan di rumah ${L.home} menit</h3><p class="small">${esc(L.note)} Senin-Rabu-Jumat latihan di rumah, hari lain jalan cepat. Level naik otomatis tiap 2 minggu.</p>
      <details open><summary>Latihan di rumah (tanpa alat)</summary><ol class="small">${(B.homeRoutine || []).map(([a, b]) => `<li>${esc(a)}${b ? ` · <b>${esc(b)}</b>` : ''}</li>`).join('')}</ol></details></div>
    <div class="card"><h3>Yang paling berpengaruh</h3><ul class="small"><li><b>Mencatat</b>: orang yang memantau makan dan beratnya cenderung lebih berhasil menurunkan berat badan.</li><li><b>Protein & sayur dulu</b> di piring membuat kenyang lebih lama.</li><li><b>Minuman manis</b> adalah kalori yang paling mudah dipangkas.</li><li><b>Tidur kurang</b> menaikkan rasa lapar keesokan harinya. Jam tidur ikut menentukan.</li><li>Kalau gagal sehari, lanjutkan di makan berikutnya. Bukan "mulai lagi Senin".</li></ul></div>
  </div></div></section>`;
};
function weighModal() {
  modal(`<h2>Timbang</h2><form id="fW" class="form mt"><label class="f">Berat (kg)<input type="number" step="0.1" name="kg" required autofocus></label><label class="f">Tanggal<input type="date" name="d" value="${today()}"></label><div class="full"><button class="btn pri">Simpan</button></div></form>`);
  $('#fW').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); S.body[f.get('d')] = stamp({ kg: +f.get('kg') }); save(); closeModal(); toast('Tercatat. Angka naik-turun harian itu normal, lihat trennya.'); render(); };
}

/* ---------- ARAH HIDUP ---------- */
R.arah = () => {
  const t = today(), days = [...Array(42)].map((_, i) => addDays(t, -i));
  const up = {}, dn = {}; let jn = 0;
  days.forEach(d => { const L = S.log[d]; if (!L) return; if ((L.up || []).length || (L.down || []).length) jn++; (L.up || []).forEach(k => up[k] = (up[k] || 0) + 1); (L.down || []).forEach(k => dn[k] = (dn[k] || 0) + 1); });
  const tn = Object.fromEntries(B.energyTags || []);
  const tagBars = (o, cls) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `<div class="bar"><span>${esc(tn[k] || k)}</span><div class="meter"><i class="${cls}" style="width:${pct(v, jn)}%"></i></div><span class="v">${v}×</span></div>`).join('');
  const C = S.compass, ik = C.ikigai || {}, vals = (C.values || {}).list || [];
  const wins = Object.entries(S.log).filter(([, L]) => (L.wins || []).some(Boolean)).sort((a, b) => b[0].localeCompare(a[0]));
  const nWins = wins.reduce((s, [, L]) => s + L.wins.filter(Boolean).length, 0);
  const exps = live(S.exps).sort((a, b) => (b[1].start || '').localeCompare(a[1].start || ''));
  const hl = B.hotline;
  return `<section class="band"><span class="eyebrow">Arah hidup</span><h1>Passion ditemukan dengan mencoba, bukan menunggu.</h1>
  <p class="mute" style="max-width:72ch">Kamu belum harus tahu mau jadi apa. Cara yang paling bisa diandalkan: catat apa yang memberi energi setiap hari, coba eksperimen kecil 2 minggu di beberapa jalur, lalu lihat mana yang membuatmu ingin lanjut. Minat tumbuh dari keterlibatan, dan rasa "aku bisa" datang setelah ada bukti kecil.</p>
  <div class="grid2 mt"><div class="stack">
    <div class="card mint"><h3>Jurnal energi · ${jn} hari tercatat (6 minggu)</h3>${jn < 10 ? `<p class="small">Isi "Tutup hari" setiap malam. Setelah sekitar 3 minggu pola mulai terlihat di sini.</p>` : ''}
      ${Object.keys(up).length ? `<p class="eyebrow mt">Memberi energi</p><div class="bars">${tagBars(up, 'ok')}</div>` : ''}${Object.keys(dn).length ? `<p class="eyebrow mt">Menguras energi</p><div class="bars">${tagBars(dn, 'over')}</div>` : ''}</div>
    <div class="card"><h3>Enam jalur yang masuk akal untukmu</h3><p class="small mute">Dari ijazah Teknik Robotika & AI, pengalaman di Yamaha, kerja edit dan konten edukasi. Coba eksperimen 2 minggunya satu per satu, lalu beri nilai jujur.</p>
      ${(B.paths || []).map(p => { const r = S.paths[p.id] || {}; return `<details><summary>${esc(p.name)} ${r.st === 'coba' ? '<span class="chip warn">sedang dicoba</span>' : r.st === 'selesai' ? `<span class="chip ok">minat ${r.like || '?'}/5 · energi ${r.energy || '?'}/5</span>` : ''}</summary>
        <p class="small">${esc(p.look)}</p><p class="small"><b>Kenapa cocok:</b> ${esc(p.why)}</p><p class="small"><b>Eksperimen 2 minggu:</b> ${esc(p.exp)}</p><p class="small"><b>Langkah pertama:</b> ${esc(p.first)}</p>
        <div class="row mt"><button class="btn sm" data-a="pathTry" data-id="${p.id}">${r.st === 'coba' ? 'Sedang dicoba' : 'Mulai eksperimen ini'}</button><button class="btn sm ghost" data-a="pathRate" data-id="${p.id}">Beri nilai</button></div>${r.note ? `<p class="small mute">Catatan: ${esc(r.note)}</p>` : ''}</details>`; }).join('')}</div>
    <div class="card"><div class="row between"><h3>Eksperimen</h3><button class="btn sm ghost" data-a="expModal">+ Eksperimen</button></div>
      ${exps.length ? exps.map(([id, x]) => `<div class="src"><div class="row between"><b>${esc(x.what)}</b><button class="btn sm ghost" data-a="expModal" data-id="${id}">Ubah</button></div><div class="small mute">${x.start ? fmtShort(x.start) : ''}${x.end ? ' – ' + fmtShort(x.end) : ''}${x.path ? ' · ' + esc(x.path) : ''}</div>${x.result ? `<div class="small">Hasil: ${esc(x.result)}</div>` : ''}</div>`).join('') : '<p class="small">Eksperimen = tindakan kecil dengan batas waktu untuk menguji satu kemungkinan. Contoh: "Buat 3 video AI sederhana dalam 2 minggu".</p>'}</div>
  </div><div class="stack">
    <div class="card lilac"><h3>Ikigai</h3><p class="small">Tulis bebas, ubah kapan saja. Yang ada di irisan keempatnya adalah kandidat arah.</p>
      <form id="fIk" class="stack mt">${(B.ikigai || []).map(([k, n, h]) => `<label class="f">${esc(n)}<span class="h">${esc(h)}</span><textarea name="${k}">${esc(ik[k] || '')}</textarea></label>`).join('')}<div><button class="btn sm pri">Simpan ikigai</button></div></form></div>
    <div class="card"><h3>Nilai hidupku</h3><p class="small mute">Pilih 5 yang paling penting. Saat bingung memilih tawaran, kembali ke sini.</p><div class="row mt">${(B.values || []).map(v => `<button class="chip ${vals.includes(v) ? 'red' : ''}" style="border:0;cursor:pointer" data-a="val" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div></div>
    <div class="card"><h3>Tiga versi hidupku 5 tahun lagi</h3><p class="small mute">Dari buku Designing Your Life: (1) jalur yang sekarang kamu jalani, (2) kalau jalur itu tiba-tiba hilang, (3) kalau uang dan pendapat orang tidak jadi masalah.</p>
      <form id="fOd" class="stack mt">${[['a', 'Versi 1'], ['b', 'Versi 2'], ['c', 'Versi 3']].map(([k, n]) => `<label class="f">${n}<textarea name="${k}">${esc((C.odyssey || {})[k] || '')}</textarea></label>`).join('')}<div><button class="btn sm pri">Simpan</button></div></form></div>
    <div class="card butter"><h3>Bukti kemajuan · ${nWins} kemenangan</h3><p class="small">Saat merasa tertinggal, baca ulang ini. Semua ini kamu yang melakukannya.</p>${wins.slice(0, 10).map(([d, L]) => `<p class="small"><b>${fmtShort(d)}</b> · ${L.wins.filter(Boolean).map(esc).join(' · ')}${L.appr ? `<br><i>${esc(L.appr)}</i>` : ''}</p>`).join('') || '<p class="small mute">Belum ada. Isi "Tutup hari" malam ini.</p>'}</div>
    <div class="card mint"><h3>Jurnal syukur</h3>${Object.entries(S.log).filter(([, L]) => L.grat || (L.thanks || []).length).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 12).map(([d, L]) => `<p class="small"><b>${fmtShort(d)}</b> · ${[...(L.thanks || []), L.grat].filter(Boolean).map(esc).join(' · ')}</p>`).join('') || '<p class="small mute">Belum ada. Tekan "Aku bersyukur atas…" di Hari ini.</p>'}</div>
    <div class="card sky"><h3>Kalau beratnya terasa terlalu lama</h3><p class="small">Merasa sedih dan lelah saat belum dapat kerja itu sangat umum dan bukan tanda kamu lemah. Tapi kalau perasaan itu menetap lebih dari 2 minggu, mengganggu tidur atau makan, atau muncul pikiran menyakiti diri, ceritakan ke orang yang kamu percaya dan cari bantuan profesional (psikolog puskesmas, layanan konseling kampus/alumni).</p>${hl && hl.number ? `<p class="small"><b>${esc(hl.name)}:</b> ${esc(hl.number)}${hl.note ? ' · ' + esc(hl.note) : ''}${hl.url ? ` · <a href="${esc(hl.url)}" target="_blank" rel="noopener">info ↗</a>` : ''}</p>` : ''}</div>
  </div></div></section>`;
};
R.arah.after = () => {
  const ik = $('#fIk'); if (ik) ik.onsubmit = e => { e.preventDefault(); const f = new FormData(ik); S.compass.ikigai = stamp(Object.fromEntries((B.ikigai || []).map(([k]) => [k, f.get(k)]))); save(); toast('Ikigai tersimpan'); };
  const od = $('#fOd'); if (od) od.onsubmit = e => { e.preventDefault(); const f = new FormData(od); S.compass.odyssey = stamp({ a: f.get('a'), b: f.get('b'), c: f.get('c') }); save(); toast('Tersimpan'); };
};
function expModal(id, pre) {
  const x = id ? S.exps[id] : Object.assign({ what: '', path: '', start: today(), end: addDays(today(), 14), result: '' }, pre || {});
  modal(`<h2>${id ? 'Ubah eksperimen' : 'Eksperimen baru'}</h2><form id="fX" class="form mt"><label class="f full">Apa yang dicoba<input type="text" name="what" value="${esc(x.what)}" required autofocus></label>
  <label class="f">Jalur / ide<input type="text" name="path" value="${esc(x.path || '')}"></label><label class="f">Mulai<input type="date" name="start" value="${esc(x.start || '')}"></label><label class="f">Selesai<input type="date" name="end" value="${esc(x.end || '')}"></label>
  <label class="f full">Hasil & perasaanku<span class="h">Apa yang terjadi? Seru atau menguras? Ingin lanjut?</span><textarea name="result">${esc(x.result || '')}</textarea></label>
  <div class="full row"><button class="btn pri">Simpan</button>${id ? `<button type="button" class="btn ghost" data-a="delExp" data-id="${id}">Hapus</button>` : ''}</div></form>`);
  $('#fX').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); S.exps[id || uid()] = stamp(Object.fromEntries(['what', 'path', 'start', 'end', 'result'].map(k => [k, String(f.get(k) || '').trim()]))); save(); closeModal(); render(); };
}
function pathRateModal(id) {
  const p = (B.paths || []).find(x => x.id === id), r = S.paths[id] || {};
  const sel = (n, v) => `<select name="${n}">${[0, 1, 2, 3, 4, 5].map(i => `<option value="${i}" ${+v === i ? 'selected' : ''}>${i || '—'}</option>`).join('')}</select>`;
  modal(`<h2>${esc(p.name)}</h2><form id="fPr" class="form mt"><label class="f">Seberapa ingin lanjut? (1–5)${sel('like', r.like)}</label><label class="f">Energi saat mengerjakan (1–5)${sel('energy', r.energy)}</label>
  <label class="f full">Catatan<textarea name="note">${esc(r.note || '')}</textarea></label><label class="full row"><input type="checkbox" name="done" ${r.st === 'selesai' ? 'checked' : ''}> Eksperimen jalur ini sudah selesai</label><div class="full"><button class="btn pri">Simpan</button></div></form>`);
  $('#fPr').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); S.paths[id] = stamp({ like: +f.get('like'), energy: +f.get('energy'), note: f.get('note').trim(), st: f.get('done') ? 'selesai' : r.st || '' }); save(); closeModal(); render(); };
}

/* ---------- BACAAN ---------- */
const TOP = { kebiasaan: 'Kebiasaan', fokus: 'Fokus', mental: 'Kesehatan mental', karier: 'Karier & cari kerja', tujuan: 'Tujuan hidup', uang: 'Uang', badan: 'Badan' };
const RST = [['', 'Belum'], ['mau', 'Mau baca'], ['baca', 'Sedang dibaca'], ['selesai', 'Selesai']];
R.bacaan = () => {
  const tp = tab.rd || 'semua', xs = (B.reads || []).map((r, i) => Object.assign({ i, k: r.title }, r)).filter(r => tp === 'semua' || r.topic === tp);
  const st = k => (S.reads[k] || {}).st || '';
  const now = (B.reads || []).filter(r => st(r.title) === 'baca');
  return `<section class="band"><span class="eyebrow">Bacaan</span><h1>Belajar dari orang yang sudah meneliti.</h1>
  <p class="mute" style="max-width:70ch">Buku, jurnal ilmiah, dan artikel yang dipilih untuk masalahmu: konsistensi, fokus, cari kerja, mencari arah, uang, badan, dan menjaga hati. Cukup satu bacaan dalam satu waktu, 10–15 menit sebelum tidur.</p>
  ${now.length ? `<div class="card mint mt"><span class="eyebrow">Sedang dibaca</span>${now.map(r => `<p><b>${esc(r.title)}</b> · ${esc(r.author || '')}</p>`).join('')}</div>` : ''}
  <div class="tabs">${[['semua', 'Semua'], ...Object.entries(TOP)].map(([k, n]) => `<button class="${tp === k ? 'on' : ''}" data-a="rdTab" data-v="${k}">${n}</button>`).join('')}</div>
  <div class="grid3 mt">${xs.map(r => `<div class="card"><div class="row"><span class="chip ${r.type === 'jurnal' ? 'lilac' : r.type === 'artikel' ? 'sky' : ''}">${esc(r.type)}</span><span class="chip">${esc(TOP[r.topic] || r.topic)}</span></div>
    <h3 style="margin-top:8px">${esc(r.title)}</h3><p class="small mute">${esc(r.author || '')}${r.year ? ', ' + r.year : ''}</p><p class="small">${esc(r.why || '')}</p><p class="small"><b>Praktikkan:</b> ${esc(r.takeaway || '')}</p>
    <div class="row mt">${r.url ? `<a class="btn sm ghost" href="${esc(r.url)}" target="_blank" rel="noopener">Buka ↗</a>` : ''}<select data-a="rdSt" data-k="${esc(r.title)}" style="width:auto;min-height:36px;font-size:14px">${RST.map(([k, n]) => `<option value="${k}" ${st(r.title) === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>`).join('') || '<div class="card"><p>Daftar bacaan sedang disiapkan.</p></div>'}</div></section>`;
};

/* ---------- REVIEW MINGGUAN ---------- */
R.review = () => {
  const t = today(), wk = tab.wk || weekKey(t), days = WEEK.map((_, i) => addDays(wk, i)).filter(d => d <= t);
  const nz = days.filter(notZero).length;
  const hs = habits().filter(h => !h.off).map(h => { let n = 0, ok = 0; days.forEach(d => { if (activeOn(h, d)) { n++; if (doneVal(view_(h, d), d)) ok++; } }); return [view_(h, t).name, ok, n]; }).filter(x => x[2]);
  const sent = days.reduce((s, d) => s + sentOn(d), 0);
  const out = live(S.tx).filter(([, x]) => x.t === 'out' && days.includes(x.d)).reduce((s, [, x]) => s + x.a, 0);
  const wins = days.flatMap(d => ((S.log[d] || {}).wins || []).filter(Boolean));
  const moods = days.map(d => (S.log[d] || {}).mood).filter(Boolean);
  const wakes = days.map(d => (S.log[d] || {}).wake).filter(Boolean);
  const R0 = S.reviews[wk] || {};
  const past = Object.keys(S.reviews).filter(k => k !== wk && !S.reviews[k].del).sort().reverse();
  const Q = [['thanks', 'Apa yang aku syukuri minggu ini?'], ['good', 'Apa yang berjalan baik minggu ini?'], ['block', 'Apa yang paling menghambat? (tanpa menyalahkan diri)'], ['change', 'Satu hal kecil yang aku ubah minggu depan'], ['focus', 'Fokus utama minggu depan']];
  return `<section class="band"><div class="row between"><div><span class="eyebrow">Review mingguan · ${fmtShort(wk)} – ${fmtShort(addDays(wk, 6))}</span><h1>Lihat, jangan hakimi.</h1></div>
  <div class="row"><button class="btn sm ghost" data-a="wk" data-v="-7">‹ Minggu lalu</button>${wk < weekKey(t) ? '<button class="btn sm ghost" data-a="wk" data-v="7">Berikutnya ›</button>' : ''}</div></div>
  <div class="grid2 mt"><div class="stack">
    <div class="card"><div class="stats"><div class="stat"><b>${nz}/${days.length}</b><span>hari tidak nol</span></div><div class="stat"><b>${sent}</b><span>lamaran terkirim</span></div><div class="stat"><b>${rp(out)}</b><span>pengeluaran</span></div><div class="stat"><b>${moods.length ? Math.round(moods.reduce((a, b) => a + b, 0) / moods.length * 10) / 10 : '—'}</b><span>rata-rata energi</span></div><div class="stat"><b>${wakes.length ? m2hm(Math.round(wakes.reduce((s, w) => s + hm2m(w), 0) / wakes.length)) : '—'}</b><span>rata-rata bangun</span></div></div></div>
    <div class="card"><h3>Per kebiasaan</h3><div class="bars mt">${hs.map(([n, ok, all]) => `<div class="bar"><span>${esc(n)}</span><div class="meter"><i class="${ok / all >= .7 ? 'ok' : ''}" style="width:${pct(ok, all)}%"></i></div><span class="v">${ok}/${all}</span></div>`).join('')}</div>
      <p class="small mute mt">Kebiasaan di bawah 50% dua minggu berturut-turut? Kecilkan menitnya di Jadwal. Lebih baik 10 menit yang jalan daripada 60 menit yang tidak.</p></div>
    <div class="card butter"><h3>Kemenangan minggu ini (${wins.length})</h3>${wins.length ? `<ul class="small">${wins.map(w => `<li>${esc(w)}</li>`).join('')}</ul>` : '<p class="small mute">Belum ada yang tercatat.</p>'}</div>
  </div><div class="stack">
    <div class="card lilac"><form id="fRv" class="stack">${Q.map(([k, q]) => `<label class="f">${q}<textarea name="${k}">${esc(R0[k] || '')}</textarea></label>`).join('')}<div><button class="btn pri">Simpan review</button></div></form></div>
    ${past.length ? `<div class="card"><h3>Review sebelumnya</h3>${past.slice(0, 6).map(k => `<details><summary>${fmtShort(k)} – ${fmtShort(addDays(k, 6))}</summary>${Q.map(([q, n]) => S.reviews[k][q] ? `<p class="small"><b>${n}</b><br>${esc(S.reviews[k][q])}</p>` : '').join('')}</details>`).join('')}</div>` : ''}
  </div></div></section>`;
};
R.review.after = () => { const f = $('#fRv'); if (f) f.onsubmit = e => { e.preventDefault(); const d = new FormData(f); S.reviews[tab.wk || weekKey(today())] = stamp(Object.fromEntries(['thanks', 'good', 'block', 'change', 'focus'].map(k => [k, String(d.get(k) || '').trim()]))); save(); toast('Review tersimpan. Minggu baru, lembar baru.'); render(); }; };

/* ---------- PENGATURAN ---------- */
R.pengaturan = () => {
  const s = S.settings;
  return `<section class="band"><span class="eyebrow">Pengaturan</span><h1>Atur sesuai hidupmu.</h1>
  <div class="grid2 mt"><div class="stack">
    <div class="card"><form id="fSet" class="form">
      <label class="f">Nama panggilan<input type="text" name="name" value="${esc(s.name)}"></label>
      <label class="f">Target bangun<input type="time" name="wake" value="${esc(s.wake)}"></label>
      <label class="f">Target tidur<input type="time" name="sleep" value="${esc(s.sleep)}"></label>
      <label class="f">Mulai program<span class="h">Menentukan level olahraga</span><input type="date" name="start" value="${esc(s.start)}"></label>
      <label class="f">Target lamaran per hari (minimal)<input type="number" name="apTarget" min="1" value="${s.apTarget}"></label>
      <label class="f">Target total lamaran<input type="number" name="apTotal" min="1" value="${s.apTotal || 100}"></label>
      <label class="f">Tenggat target total<input type="date" name="apDeadline" value="${esc(s.apDeadline || '')}"></label>
      <label class="f">Tinggi badan (cm)<input type="number" name="height" value="${s.height || ''}"></label>
      <label class="f">Target berat (kg)<input type="number" step="0.1" name="goalKg" value="${s.goalKg || ''}"></label>
      <label class="f full">Course yang sedang diikuti<input type="text" name="course" value="${esc(s.course)}" placeholder="misal: Google Data Analytics (Coursera)"></label>
      <label class="f">Progres course (%)<input type="number" name="coursePct" min="0" max="100" value="${s.coursePct || 0}"></label>
      <label class="f">Target selesai course<input type="date" name="courseEnd" value="${esc(s.courseEnd)}"></label>
      <label class="f full">Alamat aplikasi TOEFL<input type="url" name="toefl" value="${esc(s.toefl)}"></label>
      <p class="small mute full">Mengubah jam bangun tidak menggeser jam kebiasaan lain. Ubah jamnya di Jadwal → Ubah.</p>
      <div class="full"><button class="btn pri">Simpan pengaturan</button></div></form></div>
  </div><div class="stack">
    ${syncCard()}
    <div class="card"><h2>Cadangan</h2><p class="small">Unduh semua data sebagai file, atau pulihkan dari file cadangan.</p><div class="row mt"><button class="btn" data-a="backup">Unduh cadangan</button><label class="btn ghost">Pulihkan<input type="file" id="restore" accept=".json" hidden></label></div></div>
    <div class="card"><h2>Pindahkan lamaran dari Bloom Board lama</h2><p class="small">Bloom Board lama menyimpan data di browser tempat kamu membukanya. Di Bloom Board lama, unduh cadangan, lalu pilih file itu di sini.</p><button class="btn mt" data-a="importApps">Impor lamaran</button></div>
    <div class="card"><h2>Pasang di HP</h2><p class="small">Buka aplikasi ini di Chrome HP → menu ⋮ → <b>Tambahkan ke layar utama</b>. Aplikasi bisa dibuka tanpa internet.</p></div>
  </div></div></section>`;
};
R.pengaturan.after = () => {
  const f = $('#fSet'); if (f) f.onsubmit = e => { e.preventDefault(); const d = new FormData(f); for (const [k, v] of d) S.settings[k] = ['apTarget', 'apTotal', 'height', 'goalKg', 'coursePct'].includes(k) ? +v || 0 : String(v).trim(); stamp(S.settings); save(); toast('Pengaturan tersimpan'); render(); };
  const r = $('#restore'); if (r) r.onchange = () => { const fl = r.files[0]; if (!fl) return; fl.text().then(t => { try { const j = JSON.parse(t); if (!j.settings) throw 0; S = mergeState(S, j); save(); toast('Data dipulihkan'); render(); } catch (e) { toast('File cadangan tidak terbaca'); } }); };
  bindSyncCard();
};

/* ---------- PANDUAN ---------- */
const MENUS = [
  ['hari-ini', 'Hari ini', 'Halaman utama. Kotak gelap "Lakukan sekarang" selalu berisi satu langkah berikutnya. Tekan Mulai untuk mode fokus (timer + cara mengerjakan), lalu Selesai. Di bawahnya jadwal lengkap per pagi, siang, sore, malam.'],
  ['minggu', 'Jadwal', 'Tabel kebiasaan Senin–Minggu. Ubah jam, menit, hari, dan versi mini setiap kebiasaan, tambah kebiasaan baru, atau masukkan semuanya ke Google Calendar supaya ada pengingat di HP.'],
  ['lamaran', 'Lamaran', 'Sama seperti Bloom Board lama: target besar, hitungan hari ini, respons, follow-up, form tambah lamaran, dan tabel. Ada juga daftar "Lowongan mau dicoba" untuk menyimpan lowongan yang kamu temukan.'],
  ['peluang', 'Peluang', 'Radar diperbarui otomatis tiap pagi (BUMN, CPNS, MT, lowongan, beasiswa). Simpan yang cocok ke Daftarku supaya tenggatnya muncul di Hari ini. Ada juga sumber resmi, pencarian siap pakai, dan ide cuan.'],
  ['uang', 'Uang', 'Catat pemasukan dan pengeluaran (boleh tulis "25rb"). Asisten menghitung sisa aman per hari, kategori terbesar, dan peringatan anggaran. Ada tujuan tabungan seperti dana darurat.'],
  ['badan', 'Badan', 'Timbang seminggu sekali, lihat grafiknya, ikuti program olahraga bertahap, dan pantau 4 kebiasaan makan.'],
  ['arah', 'Arah hidup', 'Jurnal energi, enam jalur yang cocok dengan latar belakangmu beserta eksperimen 2 minggu, ikigai, nilai hidup, tiga versi hidup, dan bukti kemajuan.'],
  ['bacaan', 'Bacaan', 'Buku, jurnal, dan artikel pilihan. Tandai "sedang dibaca" supaya muncul di atas. Satu bacaan dalam satu waktu.'],
  ['review', 'Review', 'Setiap Minggu malam: lihat angka minggu ini tanpa menghakimi, jawab 4 pertanyaan, pilih 1 fokus minggu depan.'],
  ['pengaturan', 'Pengaturan', 'Jam bangun dan tidur, target lamaran, course, tinggi dan target berat, sinkron Google, cadangan data.']
];
function setupSteps() {
  const L = Object.values(S.log);
  return [
    ['Isi Pengaturan: jam bangun, jam tidur, course, tinggi & target berat', !!(S.settings.u && (S.settings.course || S.settings.height)), '#pengaturan'],
    ['Pindahkan lamaran dari Bloom Board lama (file cadangan)', live(S.apps).length > 0, '#lamaran'],
    ['Masuk dengan Google supaya laptop dan HP sama', !!sync.user, '#pengaturan'],
    ['Pasang aplikasi di layar utama HP', window.matchMedia && matchMedia('(display-mode: standalone)').matches, null],
    ['Masukkan jadwal ke Google Calendar (file .ics)', !!S.settings.icsDone, '#minggu'],
    ['Malam ini: isi "Siapkan besok"', L.some(x => x && x.plan), '#hari-ini'],
    ['Simpan 1 peluang dari Radar ke Daftarku', live(S.opps).length > 0, '#peluang'],
    ['Pilih 1 jalur di Arah hidup dan mulai eksperimennya', live(S.exps).length > 0, '#arah']
  ];
}
R.panduan = () => {
  const st = setupSteps(), done = st.filter(x => x[1]).length, t = today();
  const wk = WEEK.map(i => { const d = addDays(weekKey(t), (i + 6) % 7); return [DOW[i], plan(d).filter(h => !h.extra && !['bangun', 'uang', 'skincare', 'besok', 'tutup', 'gerak'].includes(h.id)).map(h => h.name)]; });
  return `<section class="band"><span class="eyebrow">Panduan</span><h1>Cukup ikuti satu langkah berikutnya.</h1><p class="hand">sisanya biar aplikasi yang atur</p>
  <p class="mute" style="max-width:70ch">Aplikasi ini dibuat supaya kamu tidak perlu memikirkan harus mulai dari mana. Buka <b>Hari ini</b>, kerjakan kotak "Lakukan sekarang", tandai selesai, lalu lanjut ke langkah berikutnya. Mood sedang turun? Pakai versi mini. Kecil tetap dihitung.</p>
  <div class="grid2 mt"><div class="stack">
    <div class="card butter"><div class="row between"><h2>Langkah awal</h2><span class="chip">${done}/${st.length}</span></div><p class="small">Sekali saja di minggu pertama. Yang sudah selesai tercentang otomatis.</p>
      <ul class="checks">${st.map(([n, ok, href]) => `<li><label style="cursor:default"><input type="checkbox" disabled ${ok ? 'checked' : ''}> <span>${ok ? `<s class="mute">${esc(n)}</s>` : href ? `<a href="${href}">${esc(n)}</a>` : esc(n)}</span></label></li>`).join('')}</ul></div>
    <div class="card"><h2>Alur satu hari</h2><ol class="steps">
      <li><b>Pagi:</b> berdiri, tekan <i>Aku sudah bangun</i>, jalani ritual 10 menit, pilih energi hari ini, lalu olahraga. 30 menit pertama tanpa urusan lamaran.</li>
      <li><b>Pagi–siang:</b> bahasa Inggris (aplikasi TOEFL), kirim lamaran, cek email. Hari Senin, Rabu, Jumat ada course.</li>
      <li><b>Siang–sore:</b> sesuai giliran hari itu: radar peluang, editan Azkie, kulik bisnis/konten, atau bodycare.</li>
      <li><b>Malam:</b> catat uang, skincare, <i>Siapkan besok</i> (tugas pertama + satu hal yang kamu tunggu), lalu <i>Tutup hari</i> (3 kemenangan + jurnal energi).</li>
      <li><b>Tidur</b> pukul ${esc(S.settings.sleep)}, HP dicas jauh dari kasur.</li></ol></div>
    <div class="card"><h2>Giliran minggu ini</h2><p class="small mute">Di luar kebiasaan harian (bangun, olahraga, uang, skincare, siapkan besok, tutup hari).</p>
      <table class="mt"><tbody>${wk.map(([d, xs]) => `<tr><td style="white-space:nowrap"><b style="font-weight:600">${d}</b></td><td class="small">${xs.map(esc).join(' · ') || '<span class="mute">Hari pulih</span>'}</td></tr>`).join('')}</tbody></table></div>
    <div class="card"><h2>Setiap menu</h2>${MENUS.map(([h, n, d]) => `<div class="src"><a href="#${h}">${n} →</a><div class="small">${d}</div></div>`).join('')}
      <div class="src"><b>Tombol + Catat</b><div class="small">Di pojok kanan atas. Catat cepat pengeluaran, pemasukan, lamaran, peluang, kemenangan, berat badan, atau tugas mendadak dari halaman mana pun.</div></div></div>
  </div><div class="stack">
    <div class="card mint"><h2>Hari berat</h2><p class="small">Pilih energi "Berat" atau "Lelah", atau tekan <i>Hari berat? Pakai versi mini</i>. Setiap kebiasaan berubah jadi versi kecilnya (jalan 5 menit, kirim 1 lamaran, cuci muka + pelembap). Selesaikan minimal 2 langkah dan bunga hari itu tetap tumbuh.</p>
      <p class="small"><b>Aturan emas:</b> boleh bolong sehari, jangan dua hari berturut-turut.</p></div>
    <div class="card"><h2>Kebun bunga</h2><div class="row mt">${[[1, 'tunas', '1 langkah'], [2, 'kuncup', 'minimal 2 langkah'], [3, 'mekar', 'separuh jadwal'], [4, 'mekar penuh', 'hampir semua']].map(([l, n, d]) => `<div style="text-align:center;width:76px"><div style="width:52px;margin:auto">${flower(l, l)}</div><div class="small"><b>${n}</b><br><span class="mute">${d}</span></div></div>`).join('')}</div>
      <p class="small mt">"Hari tidak nol" = minimal 2 langkah selesai. Angka di atas kebun menghitung berapa hari berturut-turut kamu tidak nol.</p></div>
    <div class="card butter"><h2>Supaya tidak tidur lagi</h2><ul class="small"><li>Alarm di seberang kamar, bukan di samping bantal.</li><li>Botol air di sebelah alarm: begitu berdiri, langsung minum.</li><li>Semalam sudah tahu satu hal kecil yang ditunggu pagi ini.</li><li>Rapikan kasur dan pindah ruangan sebelum buka HP.</li><li>Bangun terlambat? Tetap tekan <i>Aku sudah bangun</i>. Itu tetap kemenangan.</li></ul></div>
    <div class="card"><h2>Fokus & anti ceroboh</h2><ul class="small"><li>Tekan <b>Mulai</b> pada langkah mana pun untuk mode fokus: timer 10/25/45 menit, HP disingkirkan, langkah-langkah tertulis.</li><li>Sebelum kirim lamaran, buka <b>Cek sebelum kirim</b> di form lamaran: nama perusahaan, posisi, file CV, lampiran.</li><li>Aplikasi memberi tahu kalau perusahaan dan posisi yang sama pernah kamu catat.</li></ul></div>
    <div class="card sky"><h2>Radar otomatis</h2><p class="small">Setiap pagi pukul 06.00 asisten riset di laptop mencari peluang baru dari sumber resmi lalu mengirimnya ke aplikasi. Peluang baru diberi tanda <span class="chip ok">baru</span> dan angkanya muncul di menu Peluang. Syaratnya laptop dan aplikasi Claude menyala; kalau tidak, radar jalan begitu dibuka lagi.</p><p class="small">Selalu cek ulang di situs resmi. Seleksi resmi tidak pernah meminta bayaran.</p></div>
    <div class="card"><h2>HP, sinkron, dan data</h2><ul class="small">
      <li><b>Pasang di HP:</b> buka alamat aplikasi di Safari → tombol Bagikan → <i>Tambahkan ke Layar Utama</i> (iPhone), atau Chrome → ⋮ → <i>Tambahkan ke layar utama</i> (Android).</li>
      <li><b>Sinkron:</b> Pengaturan → Masuk dengan Google, di laptop dan HP dengan akun yang sama.</li>
      <li><b>Data lama:</b> di Bloom Board lama tekan unduh cadangan, lalu di Lamaran pilih <i>Impor cadangan Bloom Board lama</i>.</li>
      <li><b>Cadangan:</b> Pengaturan → Unduh cadangan, sebulan sekali.</li>
      <li><b>Pengingat:</b> Jadwal → Masukkan ke Google Calendar, lalu impor file .ics di Google Calendar (laptop).</li></ul></div>
  </div></div></section>`;
};
function welcome() {
  S.settings.guideSeen = 1; stamp(S.settings); save();
  modal(`<span class="hand">selamat datang!</span><h2>Begini cara pakainya</h2>
  <ol class="steps"><li><b>Buka Hari ini setiap pagi</b> dan kerjakan kotak "Lakukan sekarang". Itu selalu langkah berikutnya.</li><li><b>Mood sedang berat?</b> Pakai versi mini. Kecil tetap dihitung dan bunga tetap tumbuh.</li><li><b>Setiap malam</b> isi <i>Siapkan besok</i> dan <i>Tutup hari</i>, supaya besok pagi tinggal jalan.</li></ol>
  <div class="row mt"><a class="btn pri" href="#panduan" data-close>Baca panduan & langkah awal</a><button class="btn ghost" data-close>Langsung mulai</button></div>`);
}

/* ---------- catat cepat ---------- */
function quickModal() {
  modal(`<h2>Catat cepat</h2><div class="grid3 mt" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">
  <button class="btn" data-a="qOut">Pengeluaran</button><button class="btn" data-a="qIn">Pemasukan</button><button class="btn" data-a="wishNew">Lowongan mau dicoba</button><button class="btn" data-a="addApp">Lamaran terkirim</button><button class="btn" data-a="oppModal">Peluang</button><button class="btn" data-a="qWin">Kemenangan</button><button class="btn" data-a="weigh">Berat badan</button><button class="btn" data-a="addExtra" data-d="${today()}">Tugas hari ini</button></div>`);
}
function quickTx(t) {
  modal(`<h2>${t === 'in' ? 'Pemasukan' : 'Pengeluaran'}</h2><form id="fQ" class="form mt"><label class="f">Jumlah<input type="text" name="a" required autofocus placeholder="25rb"></label><label class="f">Kategori<select name="c">${(t === 'in' ? INC : OUTC).map(c => `<option>${c}</option>`).join('')}</select></label>${accSel('acc')}<label class="f full">Catatan<input type="text" name="n"></label><div class="full"><button class="btn pri">Catat</button></div></form>`);
  $('#fQ').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target), a = parseAmt(f.get('a')); if (!a) return toast('Jumlahnya belum terbaca'); newTx({ t, a, c: f.get('c'), d: today(), n: f.get('n').trim(), acc: f.get('acc') || '' }); save(); closeModal(); toast(rp(a) + ' tercatat'); render(); };
}
function quickWin() {
  modal(`<h2>Kemenangan kecil</h2><form id="fQw" class="mt stack"><input type="text" name="w" required autofocus placeholder="Apa yang barusan berhasil?"><button class="btn pri">Simpan</button></form>`);
  $('#fQw').onsubmit = e => { e.preventDefault(); const L = dayLog(today()), w = (L.wins || ['', '', '']).slice(); const i = w.findIndex(x => !x); if (i >= 0) w[i] = e.target.w.value.trim(); else w.push(e.target.w.value.trim()); L.wins = w; stamp(L); save(); closeModal(); toast('Kemenangan dicatat'); render(); };
}

/* ---------- aksi ---------- */
const A = {
  tick: el => { const id = el.dataset.id, d = el.dataset.d || today(); const h = plan(d).find(x => x.id === id) || (habit(id) && view_(habit(id), d)); if (!h) return; const v = doneVal(h, d); if (!v && h.kind === 'close') return closeDayModal(d); if (!v && h.kind === 'prep' && d === today()) return prepModal(); if (!v && h.kind === 'wake' && d === today() && new Date().getHours() < 12) return doWake(); setDone(id, d, v ? 0 : ((S.log[d] || {}).mini ? 0.5 : 1)); if (!v) toast('Selesai. Satu kelopak lagi mekar.'); render(); },
  focus: el => focusModal(el.dataset.id),
  fset: el => { focusT.end = 0; focusT.left = +el.dataset.m * 60; $('#clock').textContent = fmtClock(focusT.left); $('#fgo').textContent = 'Mulai timer'; },
  fgo: el => { if (focusT.end) { focusT.left = Math.max(0, (focusT.end - Date.now()) / 1000); focusT.end = 0; el.textContent = 'Lanjutkan'; } else { focusT.end = Date.now() + (focusT.left || 600) * 1000; el.textContent = 'Jeda'; tickClock(); } },
  fdone: el => { setDone(el.dataset.id, today(), +el.dataset.v); focusT = { id: null, end: 0, left: 0, h: clearInterval(focusT.h) }; document.title = 'Bloom Board'; closeModal(); toast(+el.dataset.v === 1 ? 'Selesai. Kamu menepati janji ke dirimu sendiri.' : 'Versi mini selesai. Tetap dihitung!'); render(); },
  wake: () => doWake(),
  wishNew: () => wishModal(), wishEdit: el => wishModal(el.dataset.id), wishSent: el => wishSent(el.dataset.id),
  wishSkip: el => { const w = S.wish[el.dataset.id]; if (!w) return; w.st = 'lewat'; stamp(w); save(); closeModal(); toast('Dilewati. Fokus ke yang lebih cocok.'); render(); },
  radarWish: el => { const x = radarItems().find(r => r.title === el.dataset.k); if (!x) return; S.wish[uid()] = stamp({ co: x.org || '', role: x.title, url: x.url || '', deadline: x.deadline || '', nt: x.note || '', src: srcFromUrl(x.url || '') || 'Lainnya', prio: 'biasa', added: today(), st: 'antri' }); save(); toast('Masuk ke "Lowongan mau dicoba"'); render(); },
  pasteUrl: () => navigator.clipboard.readText().then(t => { const m = String(t).match(/https?:\/\/\S+/); const f = $('#fWish'); if (!f) return; if (m) { f.url.value = m[0]; if (!f.src.value) f.src.value = srcFromUrl(m[0]); } if (String(t).trim() !== (m ? m[0] : '') && !f.nt.value) f.nt.value = String(t).trim(); }, () => toast('Tidak bisa membaca clipboard. Tempel manual saja.')),
  breathe: () => breatheModal(), grateful: () => gratefulModal(),
  ritual: el => { const L = dayLog(today()); L.ritual = L.ritual || {}; L.ritual[el.dataset.i] = el.checked ? 1 : 0; stamp(L); save(); if ((B.wakeRitual || []).every((_, i) => L.ritual[i])) { toast('Ritual pagi selesai. Hari ini sudah dimulai dengan menang.'); render(); } },
  mood: el => { const L = dayLog(today()); L.mood = +el.dataset.v; if (L.mood <= 2) L.mini = true; stamp(L); save(); toast(L.mood <= 2 ? 'Oke. Hari ini pakai versi mini. Kecil tetap dihitung.' : 'Tercatat. Yuk mulai dari langkah berikutnya.'); render(); },
  mini: () => { const L = dayLog(today()); L.mini = !L.mini; stamp(L); save(); render(); },
  addExtra: el => addExtraModal(el.dataset.d || today()),
  editH: el => editHabitModal(el.dataset.id),
  delH: el => { if (!confirm('Hapus kebiasaan ini?')) return; S.habits[el.dataset.id] = stamp({ del: true }); save(); closeModal(); render(); },
  resetH: el => { S.habits[el.dataset.id] = stamp({}); save(); closeModal(); render(); },
  ics: () => { icsExport(); setS('icsDone', 1); save(); },
  addApp: () => { closeModal(); if (location.hash !== '#lamaran') location.hash = '#lamaran'; setTimeout(() => { const c = $('#fApp [name=co]'); if (c) { c.scrollIntoView({ block: 'center' }); c.focus(); } }, 80); },
  newGoal: () => { location.hash = '#pengaturan'; setTimeout(() => { const c = $('#fSet [name=apDeadline]'); if (c) { c.scrollIntoView({ block: 'center' }); c.focus(); } }, 80); },
  editApp: el => appModal(el.dataset.id),
  delApp: el => { if (!confirm('Hapus lamaran ini?')) return; S.apps[el.dataset.id] = stamp({ del: true }); save(); closeModal(); render(); },
  apf: el => { tab.ap = el.dataset.v; if (location.hash !== '#lamaran') location.hash = '#lamaran'; else render(); setTimeout(() => { const t = $('.tblw') || $('#apFilter'); if (t) t.scrollIntoView({ block: 'start' }); }, 80); },
  fuDone: el => { const a = S.apps[el.dataset.id]; a.fu = today(); stamp(a); save(); toast('Follow-up dicatat'); render(); },
  copy: el => { const t = $('#' + el.dataset.t).textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Tersalin'), () => toast('Salin manual saja')); },
  exportApps: () => exportApps(), importApps: () => importAppsModal(), doImport: () => doImport(),
  opTab: el => { tab.op = el.dataset.v; render(); },
  rcTab: el => { tab.rc = el.dataset.v; render(); },
  cuanTab: () => { tab.op = 'cuan'; },
  saveOpp: el => { const x = radarItems().find(r => r.title === el.dataset.k); if (!x) return; S.opps[uid()] = stamp({ title: x.title, org: x.org || '', cat: x.cat || 'lain', url: x.url || '', deadline: x.deadline || '', note: x.note || '', st: 'minat' }); save(); toast('Tersimpan. Tenggatnya muncul di Hari ini.'); render(); },
  oppModal: el => oppModal(el.dataset.id),
  delOpp: el => { S.opps[el.dataset.id] = stamp({ del: true }); save(); closeModal(); render(); },
  chk: el => { S.checked[el.dataset.k] = stamp({ d: today() }); save(); render(); },
  tryCuan: el => { const c = B.cuan[+el.dataset.i]; expModal(null, { what: c.test || c.name, path: c.name }); },
  mo: el => { const [y, m] = (tab.mo || today().slice(0, 7)).split('-').map(Number); const d = new Date(y, m - 1 + +el.dataset.v, 1); tab.mo = ymd(d).slice(0, 7); render(); },
  noSpend: () => { const L = dayLog(today()); L.noSpend = true; stamp(L); save(); toast('Hari tanpa belanja tercatat. Keren.'); render(); },
  delTx: el => { const id = el.dataset.id; S.tx[id] = stamp({ del: true }); live(S.bills).forEach(([, b]) => { const k = Object.keys(b.paid || {}).find(m => b.paid[m] === id); if (k) { b.paid = Object.assign({}, b.paid); delete b.paid[k]; stamp(b); } }); save(); render(); },
  accNew: () => accModal(), accEdit: el => accModal(el.dataset.id), recon: () => reconModal(), tf: () => tfModal(),
  delAcc: el => { if (!confirm('Hapus akun ini? Catatan transaksinya tetap ada.')) return; S.acc[el.dataset.id] = stamp(Object.assign({}, S.acc[el.dataset.id], { del: true })); save(); closeModal(); render(); },
  billNew: () => billModal(), billEdit: el => billModal(el.dataset.id), billPay: el => payBillModal(el.dataset.id),
  delBill: el => { S.bills[el.dataset.id] = stamp({ del: true }); save(); closeModal(); render(); },
  debtNew: () => debtModal(), debtEdit: el => debtModal(el.dataset.id), debtPay: el => debtPayModal(el.dataset.id),
  delDebt: el => { if (!confirm('Hapus catatan ini?')) return; S.debts[el.dataset.id] = stamp({ del: true }); save(); closeModal(); render(); },
  budget: () => budgetModal(), goal: el => goalModal(el.dataset.id),
  goalAdd: el => { const g = S.goals[el.dataset.id], v = parseAmt(prompt('Tambah berapa? (misal 50rb)') || ''); if (!v) return; g.saved = (g.saved || 0) + v; stamp(g); save(); toast(rp(v) + ' masuk ke ' + g.name); render(); },
  delGoal: el => { S.goals[el.dataset.id] = stamp({ del: true }); save(); closeModal(); render(); },
  weigh: () => weighModal(),
  pathTry: el => { const id = el.dataset.id, p = B.paths.find(x => x.id === id); S.paths[id] = stamp(Object.assign({}, S.paths[id] || {}, { st: 'coba' })); expModal(null, { what: p.exp, path: p.name }); save(); },
  pathRate: el => pathRateModal(el.dataset.id),
  expModal: el => expModal(el.dataset.id), delExp: el => { S.exps[el.dataset.id] = stamp({ del: true }); save(); closeModal(); render(); },
  val: el => { const v = el.dataset.v, cur = ((S.compass.values || {}).list || []).slice(); const i = cur.indexOf(v); if (i >= 0) cur.splice(i, 1); else if (cur.length >= 5) return toast('Maksimal 5. Lepas satu dulu.'); else cur.push(v); S.compass.values = stamp({ list: cur }); save(); render(); },
  rdTab: el => { tab.rd = el.dataset.v; render(); },
  wk: el => { tab.wk = addDays(tab.wk || weekKey(today()), +el.dataset.v); render(); },
  backup: () => download('bloom-board-' + today() + '.json', JSON.stringify(S), 'application/json'),
  qOut: () => quickTx('out'), qIn: () => quickTx('in'), qWin: () => quickWin()
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (el && A[el.dataset.a] && el.tagName !== 'SELECT' && !(el.tagName === 'INPUT' && el.type === 'checkbox' && el.dataset.a !== 'ritual')) { if (el.tagName !== 'A') e.preventDefault(); A[el.dataset.a](el, e); }
  if (e.target.closest('[data-close]')) closeModal();
});
document.addEventListener('change', e => {
  const el = e.target, a = el.dataset.a;
  if (a === 'apSt') { const o = S.apps[el.dataset.id]; if (o.st !== el.value) o.hist = (o.hist || []).concat([[today(), el.value]]); o.st = el.value; stamp(o); save(); toast(el.value === 'Interview' ? 'Interview! Siapkan cerita proyek skripsimu.' : el.value === 'Offering' || el.value === 'Diterima' ? 'Selamat! Kerja kerasmu berbuah.' : el.value === 'Ditolak' ? 'Belum jodoh. Satu pintu tertutup, lanjut ketuk pintu lain.' : 'Status diperbarui'); render(); }
  if (a === 'wakeAt') {
    const d = el.dataset.d || today(), L = dayLog(d);
    if (el.value) { L.wake = el.value; const ok = hm2m(el.value) <= hm2m(S.settings.wake) + 15; toast(ok ? `Bangun ${el.value}, tepat waktu.` : `Bangun ${el.value} tercatat. Besok coba sedikit lebih awal.`); }
    else { delete L.wake; if (L.done) delete L.done.bangun; }
    stamp(L); save(); render();
  }
  if (a === 'opSt') { const o = S.opps[el.dataset.id]; o.st = el.value; stamp(o); save(); render(); }
  if (a === 'rdSt') { S.reads[el.dataset.k] = stamp({ st: el.value }); save(); render(); }
});
$('#quickAdd').onclick = quickModal;

/* ---------- sinkron laptop & HP (Firebase, proyek yang sama dengan TOEFL 30 Hari) ---------- */
// Data Bloom disimpan di field "bloom" pada dokumen users/{uid}, terpisah dari field milik aplikasi TOEFL.
const FB = window.FIREBASE_CONFIG, FBV = '10.12.2';
const DEV = localStorage.getItem('bloom.dev') || (() => { const d = uid(); localStorage.setItem('bloom.dev', d); return d; })();
const sync = { ready: false, user: null, on: false, ref: null, unsub: null, timer: null, status: 'Belum masuk' };
function syncBadge() {
  const b = $('.saved'); if (!b) return;
  const on = sync.user && sync.on, err = /gagal|terputus|belum terkirim/i.test(sync.status);
  b.innerHTML = `<i class="${on ? (err ? 'warn' : 'on') : ''}"></i>${on ? (err ? 'Sinkron tertunda' : 'Tersinkron') : 'Tersimpan di perangkat ini'}`;
  b.title = sync.status; const s = $('#syncSt'); if (s) s.textContent = sync.status;
}
function setSync(t) { sync.status = t; syncBadge(); }
function loadScript(src) { return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
async function initSync() {
  syncBadge(); if (!FB || !FB.apiKey) return;
  try {
    for (const m of ['app', 'auth', 'firestore']) await loadScript(`https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}-compat.js`);
    firebase.initializeApp(FB); sync.ready = true;
    firebase.auth().getRedirectResult().catch(e => setSync('Gagal masuk: ' + e.code));
    firebase.auth().onAuthStateChanged(u => { sync.user = u; if (u) startSync(); else { if (sync.unsub) sync.unsub(); sync.on = false; sync.ref = null; setSync('Belum masuk'); } if (location.hash === '#pengaturan') render(); });
  } catch (e) { setSync('Sinkron tidak bisa dimuat (sedang offline?). Data tetap tersimpan di perangkat ini.'); }
}
const modalOpen = () => !$('#modal').hidden;
async function startSync() {
  sync.ref = firebase.firestore().collection('users').doc(sync.user.uid); setSync('Menyinkronkan…');
  try {
    const snap = await sync.ref.get();
    if (snap.exists && snap.data().bloom) { S = mergeState(S, JSON.parse(snap.data().bloom)); localSave(); }
    sync.on = true; await pushNow(); if (!modalOpen()) render();
    if (sync.unsub) sync.unsub();
    sync.unsub = sync.ref.onSnapshot(sn => {
      if (!sn.exists || sn.metadata.hasPendingWrites) return; const d = sn.data(); if (!d.bloom || d.bloomDev === DEV) return;
      S = mergeState(S, JSON.parse(d.bloom)); localSave(); setSync('Tersinkron ' + nowHM());
      if (!modalOpen() && !(document.activeElement && document.activeElement.matches('input,textarea,select'))) render();
    }, e => setSync('Sinkron terputus: ' + e.code));
  } catch (e) { setSync('Gagal sinkron: ' + (e.code || e.message)); }
}
function pushNow() {
  if (!sync.ref || !sync.on) return Promise.resolve(); clearTimeout(sync.timer); setSync('Mengirim…');
  return sync.ref.set({ bloom: JSON.stringify(S), bloomAt: Date.now(), bloomDev: DEV }, { merge: true })
    .then(() => setSync('Tersinkron ' + nowHM())).catch(e => setSync('Belum terkirim (' + (e.code || 'offline') + '). Dicoba lagi saat menyimpan berikutnya.'));
}
window.__bloomSync = () => { if (!sync.on) return; clearTimeout(sync.timer); sync.timer = setTimeout(pushNow, 2000); };
function signIn() {
  if (!sync.ready) return toast('Sinkron belum siap. Periksa koneksi internet.');
  const p = new firebase.auth.GoogleAuthProvider();
  firebase.auth().signInWithPopup(p).catch(e => { if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment', 'auth/cancelled-popup-request', 'auth/web-storage-unsupported'].includes(e.code)) firebase.auth().signInWithRedirect(p); else if (e.code !== 'auth/popup-closed-by-user') setSync('Gagal masuk: ' + e.code); });
}
function syncCard() {
  if (!FB || !FB.apiKey) return '';
  return `<div class="card"><h2>Sinkron laptop & HP</h2>${sync.user ? `<p class="small">Masuk sebagai <b>${esc(sync.user.email || 'akun Google')}</b>. Data sama di semua perangkat yang masuk dengan akun ini.</p>` : `<p class="small">Masuk dengan akun Google yang sama seperti di aplikasi TOEFL. Data di laptop dan HP digabung, tidak ada yang hilang.</p>`}
  <p class="small mute">Status: <span id="syncSt">${esc(sync.status)}</span></p><div class="row mt">${sync.user ? `<button class="btn pri" id="snow">Sinkronkan sekarang</button><button class="btn ghost" id="sout">Keluar</button>` : `<button class="btn pri" id="sin">Masuk dengan Google</button>`}</div></div>`;
}
function bindSyncCard() { const a = $('#sin'); if (a) a.onclick = signIn; const b = $('#snow'); if (b) b.onclick = () => (sync.on ? pushNow() : startSync()); const c = $('#sout'); if (c) c.onclick = () => firebase.auth().signOut(); }

// muat ulang tampilan saat hari berganti atau aplikasi dibuka lagi
let lastDay = today();
document.addEventListener('visibilitychange', () => { if (!document.hidden && !modalOpen() && (today() !== lastDay || location.hash === '' || location.hash === '#hari-ini')) { lastDay = today(); render(); } });
setInterval(() => { if (!modalOpen() && (location.hash === '' || location.hash === '#hari-ini') && !(document.activeElement && document.activeElement.matches('input,textarea,select'))) render(); }, 5 * 60 * 1000);
{ const q = new URLSearchParams(location.search); if (q.has('share')) { const txt = [q.get('title'), q.get('text')].filter(Boolean).join('\n'), url = q.get('url') || (txt.match(/https?:\/\/\S+/) || [])[0] || ''; history.replaceState(null, '', location.pathname + '#lamaran'); setTimeout(() => wishModal(null, { url, nt: txt, src: srcFromUrl(url) }), 300); } }
render();
if (!S.settings.guideSeen && !live(S.apps).length) welcome();
initSync();
}
