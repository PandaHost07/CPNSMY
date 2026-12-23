# CPNS Speed Lab + HOTS Lab 2026

Satu aplikasi belajar SKD CPNS offline untuk dibuka di Chrome/Edge. **Cukup buka `index.html`** — di dalamnya ada dua mode yang bisa diakses dari satu halaman:

## Deploy ke Vercel

Repo GitHub: [PandaHost07/CPNSMY](https://github.com/PandaHost07/CPNSMY)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FPandaHost07%2FCPNSMY)

1. Klik tombol **Deploy with Vercel** di atas, lalu login dengan akun GitHub/GitLab milikmu.
2. Pilih repository **CPNSMY** dan tim/akun Vercel yang dipakai.
3. Biarkan pengaturan default (Framework Preset: **Other**, tanpa build command—aplikasi ini murni HTML statis).
4. Klik **Deploy**. Vercel akan memberi alamat `https://<nama-project>.vercel.app`.

Setelah terhubung, setiap push ke branch `main` di GitHub akan otomatis dideploy ulang oleh Vercel. `index.html` sudah mandiri (tanpa CDN, tanpa server, tanpa build step).

| Mode | Isi | Akses |
|---|---|---|
| **CPNS Speed Lab** | 122 soal (TWK 25, TIU 73, TKP 24), 20 kategori, soal figural SVG, tema Nyaman Mata | Menu **Dashboard / TWK / TIU / TKP / Trik Kilat / Statistik** |
| **CPNS HOTS Lab 2026** | 125 soal latihan HOTS orisinal (TWK 30, TIU 50, TKP 45), roadmap 6 minggu, drill trik licik, **petunjuk cara cari pola tiap soal**, **riwayat latihan persisten**, **Peta Cari Jawaban**, **Ulangi soal salah**, **SOP Rumus Pasti TIU**, simulasi CAT latihan 110 soal/100 menit, bank pola & sumber resmi, import JSON | Menu **HOTS Lab** di kanan atas (`index.html#/hots`) |

`index.html` sudah mandiri (CSS, JavaScript, Speed Lab, HOTS Lab, dan gambar SVG semuanya tertanam di file itu). Tidak perlu instalasi, akun, atau internet. File `latihan-cpns.html` tetap disimpan sebagai salinan mandiri mode HOTS, sedangkan folder `js/` dan `css/` adalah sumber Speed Lab — semuanya opsional untuk dibuka.

- **Speed Lab:** `index.html#/`, `index.html#/twk`, `index.html#/tiu`, `index.html#/tkp`, `index.html#/trik`, `index.html#/statistik`.
- **HOTS Lab:** klik menu **HOTS Lab** atau buka `index.html#/hots`. Tombol **← Speed Lab** di kiri bawah mengembalikan ke mode Speed Lab.
- Progres kedua mode tersimpan di browser yang sama (localStorage). Reload halaman tetap berada di mode yang sedang dibuka.

---

## A. Mode CPNS Speed Lab

Latihan SKD CPNS per kategori: soal, timer, pembahasan "cara cepat", halaman **Trik Kilat**, dan pengaturan **Nyaman Mata**.

### Isi

Total **122 soal** dalam **20 kategori**.

| Subtes | Fokus | Kategori | Soal |
|---|---|---|---|
| **TWK** | Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika, nasionalisme–integritas–bela negara, Bahasa Indonesia | 5 | 25 |
| **TIU** | Deret angka & huruf, hitungan cepat, perbandingan kuantitatif, silogisme, penalaran analitis, figural | 9 | 73 |
| **TKP** | Pelayanan publik, jejaring kerja, sosial budaya, profesionalisme, anti-radikalisme, integritas | 6 | 24 |
| | | **20** | **122** |

### Fitur

- Latihan per kategori, opsi jawaban diacak, timer per soal, dan **Ulangi yang belum tepat**.
- Pembahasan + kotak **Trik Kilat** di setiap soal.
- TKP memakai skor 1–5 per opsi; skor semua opsi tampil setelah menjawab.
- Halaman **Trik Kilat** (strategi umum + catatan trik semua kategori) dan **Statistik**.
- Menu **👁️ Nyaman**: tema Terang/Hangat/Gelap, ukuran teks 90–130%, kurangi animasi, mode fokus, serta pengingat istirahat **Pomodoro 25/5** dan **20-20-20**.
- Pintasan keyboard: `1–5` memilih opsi, `Enter` lanjut setelah menjawab.

### Saran memakai layar dengan nyaman

1. Samakan kecerahan layar dengan kondisi ruangan.
2. Jarak layar ±50–70 cm; posisi atas layar sejajar mata.
3. Pilih tema Hangat atau Gelap saat malam/ruangan redup, dan nyalakan Mode fokus saat mengerjakan soal.
4. Berkedip, minum air, berdiri, dan pandang jauh setiap 25–30 menit. Kalau mata sering perih/berair/pusing, periksa ke dokter mata.

---

## B. Mode CPNS HOTS Lab 2026

Aplikasi latihan HOTS orisinal dengan bank soal lebih besar, SOP Rumus Pasti TIU, roadmap, simulasi CAT latihan, dan import soal bantuan AI. Aspek materi mengikuti kisi-kisi resmi 2026 (KepmenPANRB 674/2026); **soal di aplikasi ini bukan soal resmi BKN**.

### Cara membuka

1. Buka `index.html`.
2. Klik menu **HOTS Lab** di kanan atas, atau langsung buka `index.html#/hots`.
3. HOTS Lab tampil penuh satu layar. Ada 7 tab: **Dashboard, Mode Drill, Simulasi CAT, Pola & Trik, SOP TIU, Peta Cari Jawaban, Riwayat**. Tombol **← Speed Lab** di kiri bawah untuk kembali.
4. Semua bank soal, gambar figural, sumber, dan data belajar ada di dalam file. Progres, statistik, riwayat, dan bank tambahan tersimpan di browser.

### Isi bank soal

Total **125 soal HOTS**:

- **TWK (30):** Pancasila (5), UUD 1945 (5), NKRI & Bhinneka Tunggal Ika (5), Nasionalisme & Bela Negara (5), Integritas (5), Bahasa Indonesia (5).
- **TIU (50):** Deret Angka (11), Hitung Cepat (8), Perbandingan Kuantitatif (5), Silogisme (4), Penalaran Induktif (2), Penalaran Analitis (3), Figural Serial (7), Figural Analogi (5), Penalaran Matriks (5). Termasuk 15 soal bertanda `tiu-operasi` (operasi + − × ÷).
- **TKP (45):** Pelayanan Publik (8), Jejaring Kerja (7), Sosial Budaya (7), Adaptasi TIK (8), Profesionalisme (8), Antiradikalisme (7).

Setiap soal punya: kunci/nilai, pembahasan, **Cara Biasa**, **Trik Licik (<20 detik)**, dan label pola.

Setiap soal juga punya petunjuk sebelum menjawab: **Cara cari pola** untuk 50 soal TIU (petunjuk spesifik per soal) dan **Cara baca soal** untuk TWK/TKP (petunjuk sesuai topik). Petunjuk ini muncul di drill, feedback, review, dan riwayat.

Semua tambahan TWK/TKP digabung ke bank yang sama di dalam aplikasi; tidak ada file soal terpisah.

### Fitur

- **Dashboard & Roadmap 6 Minggu** — 42 checklist harian (6 minggu × 7 hari), progres per minggu, total progres, dan reset roadmap.
- **Mode Drill Celah Cepat** — 14 chip filter: Semua Soal + 6 filter utama (TIU Deret, TIU Hitung Cepat, TIU Silogisme & Analitis, TIU Figural SVG, TKP Skor 5, TWK Penalaran) + 7 filter tambahan (TIU Pola Operasi (+ − × ÷), Perbandingan Kuantitatif, Penalaran Induktif, Pilar Negara, Nasionalisme/Integritas/Bela Negara, Bahasa Indonesia, Adaptasi TIK).
- **Petunjuk di setiap soal** — tombol lipat **“Cara cari pola”** (TIU) atau **“Cara baca soal”** (TWK/TKP) tampil sebelum menjawab. Isinya petunjuk cara menyederhanakan soal tanpa harus langsung membuka trik atau jawaban. Setelah menjawab, petunjuk ini juga ada di feedback.
- **Peta Cari Jawaban** — tab berisi **23 kartu jenis soal** (TWK 7, TIU 10, TKP 6). Tiap kartu menjelaskan **Pertama lihat**, **Cari di sini**, **Cara putuskan**, dan **CONTOH CEPAT** (contoh mini), plus tombol **Latihan sejenis**. Di atasnya ada alur cepat 4 langkah: 0–3 dtk kenali jenis, 3–15 dtk pakai satu kunci, 15–25 dtk cocokkan dan coret opsi, lewat 30–60 dtk tandai dan lanjut.
- **Timer per soal** — berjalan saat soal tampil; setelah dijawab muncul penanda cepat jika **<30 detik** (Kilat <20 dtk / Cepat <30 dtk).
- **Tombol "Bongkar Trik Licik (< 20 Detik)"** — membandingkan **Cara Biasa** vs **Trik Licik** untuk setiap soal di Mode Drill. Di Simulasi CAT, trik sengaja disembunyikan selama ujian dan baru muncul di review hasil.
- **Skor BKN** — TWK/TIU benar +5, salah/kosong 0; TKP menampilkan bobot 1–5 di semua opsi setelah dijawab dan menandai opsi terbaik.
- **SOP Rumus Pasti TIU** — tab berisi 10 kartu pola (4 numerik, 3 verbal, 3 figural) dalam **bahasa sehari-hari**. Tiap kartu dibuka dengan baris **“Intinya”**, lalu **5 bagian**: radar deteksi pola, diagram alur panah, protokol angka raksasa (trik hitung cepat), contoh HOTS orisinal + cara kerja <30 detik, dan jebakan + trik eliminasi opsi. Ada panduan “Cara baca halaman ini”, 4 kartu trik hitung dasar, 10 kartu **Rumus Angka Raksasa** (kapan dipakai, caranya, dan contoh: persen→pecahan, kali 5/25/125, ekor 8–9, diskon bertingkat, coret menyilang, cek satuan, rata-rata, kotak angka), tombol drill TIU Hitung Cepat/Pola Operasi, tombol Drill per pola, dan **Prompt Grandmaster TIU** yang bisa disalin.
- **Riwayat Latihan** — tab yang mencatat setiap jawaban drill dan setiap soal yang dijawab saat simulasi selesai. Menampilkan **Benar/Salah** (untuk TKP: skor per opsi, “benar” = skor maksimal), jawabanmu dan jawaban benar, pembahasan, petunjuk cari pola, topik, waktu pengerjaan, serta tanggal. Ada ringkasan total, benar, belum tepat, rata-rata waktu; filter (Semua, Belum tepat, TIU, TWK, TKP, Dari Drill, Dari Simulasi); serta **Hapus riwayat ini** / **Hapus semua riwayat** dengan konfirmasi. Riwayat tersimpan di localStorage dan tetap ada setelah refresh; tidak terhapus otomatis. Menghapus riwayat tidak menghapus statistik.
- **Ulangi soal salah** — tombol di halaman Riwayat: **“Ulangi soal salah (N soal)”**. N adalah jumlah soal unik yang terakhir kali kamu jawab belum tepat. Klik → drill langsung berisi soal-soal itu. Kalau sudah dijawab benar, soal tersebut otomatis keluar dari daftar; jika masih salah, tetap ada untuk diulang. Soal dari riwayat simulasi yang belum tepat ikut masuk.
- **Simulasi CAT (latihan mandiri)** — semua subtes dalam satu sesi (diacak di dalam tiap subtes lalu diurutkan TWK → TIU → TKP seperti SKD), timer hitung mundur, navigasi nomor **merah = belum dijawab** dan **hijau = sudah dijawab**, jawaban bisa diubah, selesai otomatis saat waktu habis, lalu skor per subtes + review lengkap. Ada **Kartu Peserta** opsional (nama/nomor peserta hanya tampil di layar lokal), tautan ke **Simulasi resmi CAT BKN**, dan label latihan mandiri. "Simulasi Baru" kembali ke layar persiapan.
  - Bank 125 soal → simulasi penuh **110 soal · 100 menit** dengan kuota **TWK 30 / TIU 35 / TKP 45**. Karena bank TIU berisi 50 soal, simulasi memilih 35 soal TIU secara acak; soal TIU lainnya tetap bisa dilatih di Mode Drill.
  - Hasil simulasi menampilkan skor per subtes dan perbandingan dengan ambang batas resmi 2026: **TWK 65, TIU 80, TKP 166**.
- **Bank Pola & Trik Licik** — 37 kartu ringkasan pola + trik per subtes, termasuk perubahan kisi-kisi 2026, batas data resmi, dan **6 sumber resmi** (KepmenPANRB 674/2026, simulasi CAT BKN, FAQ CAT BKN, rilis BKN soal bimbel, panduan CAT BKN, SSCASN).
- **Panduan Pola Gambar & Pola Operasi (+ − × ÷)** — 11 kartu baru: 4 lapis membaca gambar, 6 mesin pola serial, analogi, matriks 9 kotak, rotasi vs pencerminan, serta peta tambah/kurang, kali/bagi, kombinasi (×2−3, ÷2+8, +6×2), urutan operasi, dan kapan berhenti menghitung untuk eliminasi.
- **Soal figural & operasi baru** — 17 soal figural (serial, analogi, penalaran matriks) dengan rotasi, pencerminan, pergantian isi, siklus berulang, dua deret selang-seling, bentuk bersarang, dan matriks multi-atribut; 15 soal operasi hitung campuran yang bisa di-drill lewat filter **TIU Pola Operasi (+ − × ÷)**.
- **+ Tambah Bank Soal (Paste JSON)** — tempel bank soal latihan orisinal baru dari bantuan AI; langsung masuk ke filter drill dan simulasi. Tersedia tombol **Copy Prompt Soal Baru**, **Isi Contoh JSON**, validasi, deteksi duplikat, dan hapus bank tambahan.
- **Penyimpanan lokal** — progres roadmap, statistik drill, **riwayat lengkap jawaban**, riwayat simulasi, dan bank tambahan tersimpan di browser.
- **Pintasan keyboard** — angka `1–5` menjawab opsi di drill/simulasi, panah kiri/kanan untuk pindah nomor saat simulasi, `Enter` untuk lanjut di drill.

### Format JSON untuk bank soal tambahan

Bentuk yang diterima: `{ "questions": [ ... ] }` atau array soal langsung. Field wajib per soal:

```json
{
  "subtes": "TIU",
  "topic": "Deret Angka",
  "level": "HOTS",
  "tags": ["tiu-deret"],
  "q": "1, 4, 10, 22, 46, ...",
  "options": ["82", "90", "94", "98", "106"],
  "answer": 2,
  "explain": "Polanya ×2 lalu +2 ...",
  "biasa": "Hitung selisih antarsuku, lalu cari pola.",
  "licik": "Kalau angka hampir dua kali lipat, cek ×2+2.",
  "pola": "Deret dengan operasi ×2 lalu tambah konstanta.",
  "cariPola": "Cek operasi 1→4 dan 4→10; kalau hampir dua kali, coba ×2 lalu tambahkan angka tetap."
}
```

- `answer` = indeks opsi benar (0–4) untuk TWK/TIU.
- TKP: ganti `answer` dengan `scores` berisi **5 angka unik 1–5** sejajar dengan `options` (5 = opsi paling ideal).
- `options` harus tepat 5. `explain`, `biasa`, `licik`, dan `pola` wajib diisi.
- Tag TWK: `twk-penalaran`, `twk-pilar`, `twk-nasional`, `twk-bahasa`.
- Tag TIU: `tiu-deret`, `tiu-hitung`, `tiu-operasi`, `tiu-perbandingan`, `tiu-silogisme`, `tiu-figural`, `tiu-induktif`.
- Tag TKP: `tkp-skor5`, `tkp-pelayanan`, `tkp-jejaring`, `tkp-sosial`, `tkp-tik`, `tkp-profesional`, `tkp-antirad`.
- Opsional: `figure` (markup SVG/HTML gambar soal). Opsi figural bisa berupa 5 string SVG. Script/iframe/event handler dibersihkan saat import.
- Opsional: `cariPola` berisi petunjuk singkat cara mencari pola / membaca soal. Jika kosong pada soal TIU, petunjuk memakai `pola`; untuk soal TWK/TKP bawaan, petunjuk topik sudah terpasang; soal impor tanpa `cariPola` memakai `biasa`.
- Tag dan topic yang tidak dikenali akan diinferensi bila memungkinkan; bank yang tidak valid ditolak dengan pesan kesalahan.

Contoh lengkap ada di tombol **Isi Contoh JSON** di dalam modal import.

### Acuan resmi

Disusun dari kanal resmi pemerintah, diakses **22 Desember 2026**:

- **KepmenPANRB 674/2026** — [JDIH Kementerian PANRB](https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140): format SKD 110 soal (TWK 30, TIU 35, TKP 45), 100 menit, penilaian, dan ambang batas 2026.
- [BKN — Simulasi CAT BKN (resmi)](https://cat.bkn.go.id/simulasi): fasilitas resmi untuk mengenal tampilan dan mekanisme CAT; perlu akun dan tidak berisi substansi soal ujian.
- [BKN — FAQ CAT](https://cat.bkn.go.id/faq?page=20): BKN menegaskan simulasi hanya untuk pengenalan aplikasi, bukan bank soal.
- [BKN — Tidak Ada Bimbel CPNS yang Terkait dengan BKN](https://www.bkn.go.id/bkn-tegaskan-tidak-ada-bimbel-cpns-yang-terkait-dengan-bkn-jangan-percaya-janji-kelulusan/): rilis 15 Desember 2026 yang meminta pelamar mewaspadai bocoran dan janji kelulusan.
- [BKN — Buku Panduan Penggunaan Aplikasi CAT (PDF)](https://www.bkn.go.id/wp-content/uploads/2020/05/2.-Buku-Panduan-utk-Panitia-Instansi-v2.pdf): panduan umum CAT; warna navigasi nomor soal.
- [BKN — Portal SSCASN](https://sscasn.bkn.go.id/): kanal resmi pendaftaran seleksi ASN.

**Batas data resmi:** BKN tidak mempublikasikan bank soal SKD. Simulasi resmi CAT BKN sekadar pengenalan aplikasi dan tidak berisi substansi soal yang diujikan. Karena itu, seluruh soal, contoh, dan pembahasan di aplikasi ini adalah **latihan mandiri orisinal berdasarkan aspek kisi-kisi resmi** — bukan soal resmi, bocoran, atau salinan bank soal bimbel. Label "jebakan BKN" di SOP TIU adalah sebutan untuk jebakan umum pada tipe soal, bukan data internal BKN. Aplikasi ini bukan produk atau simulasi resmi BKN.

---

## Struktur file

```
index.html            APLIKASI UTAMA — Speed Lab + HOTS Lab (satu file mandiri)
latihan-cpns.html     Salinan mandiri mode HOTS Lab 2026 (opsional/backup)
README.md             Panduan ini
css/style.css         Sumber tampilan Speed Lab (opsional; index sudah inline)
js/figural.js         Sumber generator gambar figural SVG Speed Lab
js/data-twk.js        Sumber bank soal TWK Speed Lab
js/data-tiu.js        Sumber bank soal TIU Speed Lab
js/data-tkp.js        Sumber bank soal TKP Speed Lab
js/app.js             Sumber logika Speed Lab
```

- `index.html` sudah berisi seluruh aset Speed Lab dan HOTS Lab, jadi cukup file itu yang dibuka. Folder `js/` dan `css/` disimpan sebagai sumber; jika mengubah sumber, `index.html` tidak otomatis berubah.
- `latihan-cpns.html` bisa tetap dipakai sebagai versi mandiri mode HOTS, misalnya untuk mencoba HOTS Lab tanpa mode Speed Lab.

## Catatan penting

- Kisi-kisi dan ambang batas resmi bisa berubah; selalu cek pengumuman BKN/instansi tahun berjalan.
- Kedua mode adalah media latihan mandiri, **bukan** produk/simulasi resmi BKN. BKN tidak mempublikasikan bank soal; semua soal adalah latihan orisinal.
- Kunci TKP adalah interpretasi prinsip pelayanan/profesionalisme yang umum dipakai, bukan kunci resmi dari lembaga.
- Semua gambar figural dibuat dengan SVG lokal, jadi tetap tampil tanpa internet.
