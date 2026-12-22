(function () {
  'use strict';

  var FIG = window.FIG;
  var FLAG = FIG.flag();
  var FLAG_MIRROR = FIG.transform(FLAG, 'translate(120 0) scale(-1 1)');

  function rotateSvg(markup, deg) {
    return FIG.transform(markup, 'rotate(' + deg + ' 60 60)');
  }

  function mirrorSvg(markup) {
    return FIG.transform(markup, 'translate(120 0) scale(-1 1)');
  }

  function scaleSvg(markup, factor) {
    return FIG.transform(markup, 'translate(60 60) scale(' + factor + ') translate(-60 -60)');
  }

  window.CPNS_DATA = window.CPNS_DATA || { subtests: [] };

  window.CPNS_DATA.subtests.push({
    id: 'tiu',
    code: 'TIU',
    name: 'Tes Intelegensia Umum',
    emoji: '🧠',
    color: '#4338ca',
    soft: '#e0e7ff',
    blurb: 'Deret angka dan huruf, hitungan cepat, perbandingan kuantitatif, silogisme, penalaran analitis, dan figural.',
    categories: [
      {
        id: 'tiu-deret-angka',
        name: 'Deret Angka',
        desc: 'Pola bilangan: selisih, rasio, loncat, loncat kuadrat, prima, dan Fibonacci.',
        tips: [
          'Cek selisih antarsuku dulu (+/−). Kalau selisihnya belum tetap, cek selisih bertingkat.',
          'Kalau naik cepat, cek rasio (×2, ×3). Kalau polanya loncat, lihat per pasangan suku.',
          'Hafalkan pola klasik: kuadrat (1, 4, 9, 16), prima (2, 3, 5, 7, 11), Fibonacci (jumlah dua suku sebelumnya), n²+1 (2, 5, 10, 17), n(n+1) (2, 6, 12, 20).'
        ],
        questions: [
          {
            q: '3, 6, 12, 24, 48, ...',
            options: ['84', '96', '72', '108', '90'],
            answer: 1,
            explain: 'Setiap suku dikali 2: 3×2=6, 6×2=12, 12×2=24, 24×2=48. Maka suku berikutnya 48×2=96.',
            trick: 'Naik hampir dua kali lipat? Cek rasio ×2. Butuh tiga detik.'
          },
          {
            q: '2, 5, 10, 17, 26, ...',
            options: ['35', '36', '37', '38', '34'],
            answer: 2,
            explain: 'Polanya n²+1: 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26. Maka 6²+1=37.',
            trick: 'Angka 2, 5, 10, 17, 26 adalah "kuadrat +1". Hafalkan; kalau 2, 6, 12, 20, 30 itu n(n+1).'
          },
          {
            q: '1, 2, 3, 5, 8, 13, ...',
            options: ['20', '21', '22', '19', '24'],
            answer: 1,
            explain: 'Pola Fibonacci: setiap suku adalah jumlah dua suku sebelumnya. 5+8=13, maka 8+13=21.',
            trick: 'Cek jumlah dua suku sebelumnya. Kalau berlaku di semua suku, lanjutkan sekali lagi.'
          },
          {
            q: '5, 8, 14, 23, 35, ...',
            options: ['47', '48', '50', '51', '46'],
            answer: 2,
            explain: 'Selisih antarsuku: 3, 6, 9, 12 (bertambah 3). Selisih berikutnya 15, jadi 35+15=50.',
            trick: 'Selisih belum konstan? Lihat selisih dari selisih: di sini bertambah 3 tetap.'
          },
          {
            q: '3, 4, 8, 17, 33, ...',
            options: ['52', '56', '58', '60', '54'],
            answer: 2,
            explain: 'Selisihnya 1, 4, 9, 16, yaitu kuadrat 1² sampai 4². Selisih berikutnya 25, jadi 33+25=58.',
            trick: 'Kalau selisihnya 1, 4, 9, 16, tambahkan kuadrat berikutnya.'
          },
          {
            q: '7, 14, 12, 24, 22, 44, ...',
            options: ['40', '42', '44', '46', '88'],
            answer: 1,
            explain: 'Polanya bergantian ×2 lalu −2: 7×2=14, 14−2=12, 12×2=24, 24−2=22, 22×2=44, lalu 44−2=42.',
            trick: 'Kalau polanya loncat, lihat per pasangan suku: 7→14, 12→24, 22→44.'
          },
          {
            q: '100, 95, 85, 70, 50, ...',
            options: ['30', '25', '35', '20', '45'],
            answer: 1,
            explain: 'Selisihnya 5, 10, 15, 20 (bertambah 5). Selisih berikutnya 25, jadi 50−25=25.',
            trick: 'Penurunan makin besar → selisih bertingkat. Di sini berkurang 5, 10, 15, 20, lalu 25.'
          },
          {
            q: '2, 3, 5, 7, 11, ...',
            options: ['13', '12', '14', '15', '17'],
            answer: 0,
            explain: 'Deret bilangan prima: 2, 3, 5, 7, 11, maka berikutnya 13.',
            trick: 'Angka 2, 3, 5, 7, 11 hampir pasti prima. Setelah 11 adalah 13, bukan 12.'
          },
          {
            q: '2, 6, 12, 20, 30, ...',
            options: ['38', '40', '42', '44', '36'],
            answer: 2,
            explain: 'Selisihnya 4, 6, 8, 10 (bertambah 2). Selisih berikutnya 12, jadi 30+12=42. Pola ini juga n(n+1).',
            trick: '2, 6, 12, 20, 30 = n(n+1). Selisihnya pun berpola +2.'
          },
          {
            q: '1, 3, 6, 10, 15, ...',
            options: ['20', '21', '22', '18', '24'],
            answer: 1,
            explain: 'Selisihnya 2, 3, 4, 5 (bertambah 1). Selisih berikutnya 6, jadi 15+6=21.',
            trick: 'Selisih 2, 3, 4, 5 → langsung tambah 6. Ini pola bilangan segitiga.'
          },
          {
            q: '4, 9, 19, 39, 79, ...',
            options: ['158', '159', '157', '160', '161'],
            answer: 1,
            explain: 'Polanya ×2 lalu +1: 4×2+1=9, 9×2+1=19, 19×2+1=39, 39×2+1=79. Maka 79×2+1=159.',
            trick: 'Kalau setiap suku ≈ dua kali suku sebelumnya, curigai ×2+1 atau ×2−1.'
          }
        ]
      },
      {
        id: 'tiu-deret-huruf',
        name: 'Deret Huruf',
        desc: 'Ubah huruf jadi angka (A=1 sampai Z=26), lalu pakai pola deret angka.',
        tips: [
          'Tulis posisi huruf di atas soal: A=1, B=2, ..., Z=26. Polanya jadi mudah terlihat.',
          'Untuk deret mundur, hitung lompatannya; jangan menghitung huruf satu per satu.',
          'Pola loncat (+3, −1) sering muncul; periksa selang-seling atau per pasangan.'
        ],
        questions: [
          {
            q: 'A, C, E, G, I, ...',
            options: ['J', 'K', 'L', 'M', 'N'],
            answer: 1,
            explain: 'Posisi huruf: 1, 3, 5, 7, 9 (selalu +2). Berikutnya 11, yaitu K.',
            trick: 'A-C-E-G-I jelas +2. I adalah huruf ke-9, ditambah 2 menjadi ke-11 = K.'
          },
          {
            q: 'B, D, G, K, P, ...',
            options: ['U', 'V', 'W', 'T', 'X'],
            answer: 1,
            explain: 'Posisi: 2, 4, 7, 11, 16. Selisihnya +2, +3, +4, +5, jadi berikutnya +6 = 22, yaitu V.',
            trick: 'Kalau lompatan makin besar, jumlahkan selisihnya: +2, +3, +4, +5, +6.'
          },
          {
            q: 'Z, X, U, Q, L, ...',
            options: ['G', 'F', 'E', 'H', 'D'],
            answer: 1,
            explain: 'Posisi: 26, 24, 21, 17, 12. Selisihnya −2, −3, −4, −5, jadi berikutnya −6 = 6, yaitu F.',
            trick: 'Mundur: kurangi 2, 3, 4, 5, lalu 6. Dari L (12) dikurangi 6 menjadi F (6).'
          },
          {
            q: 'A, C, F, J, O, ...',
            options: ['T', 'U', 'V', 'S', 'W'],
            answer: 1,
            explain: 'Posisi: 1, 3, 6, 10, 15. Selisihnya +2, +3, +4, +5, jadi berikutnya +6 = 21, yaitu U.',
            trick: 'Lompatan naik satu: +2, +3, +4, +5, +6.'
          },
          {
            q: 'A, B, D, G, K, ...',
            options: ['O', 'P', 'Q', 'N', 'R'],
            answer: 1,
            explain: 'Posisi: 1, 2, 4, 7, 11. Selisihnya +1, +2, +3, +4, jadi berikutnya +5 = 16, yaitu P.',
            trick: 'Lompatan kecil tapi bertambah: +1, +2, +3, +4, +5.'
          },
          {
            q: 'B, E, D, G, F, I, H, ...',
            options: ['J', 'K', 'L', 'I', 'M'],
            answer: 1,
            explain: 'Posisi: 2, 5, 4, 7, 6, 9, 8. Polanya +3 lalu −1 berulang, jadi 8+3 = 11, yaitu K.',
            trick: 'Kalau naik-turun bergantian, cek pola +3 lalu −1 di setiap langkah.'
          },
          {
            q: 'A, B, D, E, G, H, J, ...',
            options: ['K', 'L', 'I', 'M', 'N'],
            answer: 0,
            explain: 'Pasangan huruf berurutan lalu lompat dua huruf: (A,B), (D,E), (G,H), (J,K). Setelah J adalah K.',
            trick: 'Kelompokkan dua huruf: AB, DE, GH, JK. Tidak perlu menghitung satu per satu.'
          },
          {
            q: 'Z, W, S, N, H, ...',
            options: ['A', 'B', 'C', 'D', 'E'],
            answer: 0,
            explain: 'Posisi: 26, 23, 19, 14, 8. Selisihnya −3, −4, −5, −6, jadi berikutnya −7 = 1, yaitu A.',
            trick: 'Dari H (8) kurangi 7 → 1 = A. Lompatan mundurnya bertambah satu.'
          },
          {
            q: 'A, E, I, M, Q, ...',
            options: ['T', 'U', 'V', 'S', 'W'],
            answer: 1,
            explain: 'Posisi: 1, 5, 9, 13, 17 (selalu +4). Berikutnya 21, yaitu U.',
            trick: 'A-E-I-M-Q adalah +4 tetap. Q (17) + 4 = 21 = U.'
          }
        ]
      },
      {
        id: 'tiu-hitung-cepat',
        name: 'Hitungan Cepat',
        desc: 'Aritmetika sampai SMP: persen, pecahan, kuadrat, aljabar sederhana. Fokus ke jalan pintas.',
        tips: [
          '×25 = ×100 ÷ 4; ×50 = ×100 ÷ 2; ×5 = ×10 ÷ 2.',
          'Hafal persen istimewa: 12,5% = 1/8; 37,5% = 3/8; 62,5% = 5/8; 87,5% = 7/8.',
          'Diskon bertingkat: kalikan faktornya (0,8 × 0,9), jangan dijumlahkan.',
          'Kuadrat dekat 50: (50+a)² = 2.500 + 100a + a².'
        ],
        questions: [
          {
            q: '47 × 53 = ...',
            options: ['2.481', '2.491', '2.501', '2.511', '2.400'],
            answer: 1,
            explain: 'Gunakan (50−3)(50+3) = 50² − 3² = 2.500 − 9 = 2.491.',
            trick: 'Dua bilangan berjarak sama dari 50 → (50−a)(50+a) = 2.500 − a². Cepat sekali.'
          },
          {
            q: '35% dari 480 = ...',
            options: ['156', '162', '168', '172', '176'],
            answer: 2,
            explain: '10% dari 480 = 48. Maka 30% = 144 dan 5% = 24. Jumlahnya 144 + 24 = 168.',
            trick: 'Pecah persennya: 35% = 30% + 5%, atau 25% + 10%.'
          },
          {
            q: '72 × 25 = ...',
            options: ['1.700', '1.750', '1.800', '1.850', '1.900'],
            answer: 2,
            explain: '×25 sama dengan ×100 lalu ÷4. Jadi 7.200 ÷ 4 = 1.800.',
            trick: 'Lihat ×25 → langsung ×100 ÷ 4.'
          },
          {
            q: '37,5% dari 240 = ...',
            options: ['80', '85', '90', '95', '100'],
            answer: 2,
            explain: '37,5% = 3/8. Maka 240 ÷ 8 = 30, lalu 30 × 3 = 90.',
            trick: 'Persen istimewa: 37,5% = 3/8. Bagi 8, kalikan 3.'
          },
          {
            q: '999 × 15 = ...',
            options: ['14.985', '14.995', '14.085', '15.015', '13.985'],
            answer: 0,
            explain: 'Bulatkan 999 menjadi 1.000: 1.000 × 15 = 15.000, lalu kurangi 15 hasilnya 14.985.',
            trick: 'Angka berulang 9 → bulatkan ke atas, lalu kurangi selisihnya.'
          },
          {
            q: '84 ÷ 0,7 = ...',
            options: ['12', '112', '120', '118', '1,2'],
            answer: 2,
            explain: 'Kalikan pembilang dan penyebut dengan 10: 840 ÷ 7 = 120.',
            trick: 'Bagi desimal → ubah dulu jadi bilangan bulat. 84 ÷ 0,7 = 840 ÷ 7.'
          },
          {
            q: 'Rata-rata 5 bilangan adalah 32. Jika rata-rata 4 bilangan lainnya adalah 30, bilangan kelima adalah ...',
            options: ['36', '38', '40', '42', '44'],
            answer: 2,
            explain: 'Jumlah 5 bilangan = 32 × 5 = 160. Jumlah 4 bilangan = 30 × 4 = 120. Bilangan kelima = 160 − 120 = 40.',
            trick: 'Rata-rata × banyak data = jumlah. Jangan mencari masing-masing bilangan.'
          },
          {
            q: '√2.116 = ...',
            options: ['44', '45', '46', '47', '48'],
            answer: 2,
            explain: '46² = 2.116. Cara cepat: 45² = 2.025, lalu 46² = 2.025 + 45 + 46 = 2.116.',
            trick: 'Cari kuadrat terdekat yang sudah hafal (45² = 2.025), lalu tambahkan 45 + 46.'
          },
          {
            q: 'Jika 3x + 7 = 28, maka 6x + 5 = ...',
            options: ['42', '47', '49', '52', '45'],
            answer: 1,
            explain: '3x = 28 − 7 = 21, jadi x = 7. Maka 6x + 5 = 6(7) + 5 = 47.',
            trick: 'Dari 3x = 21, langsung 6x = 42 (dua kali lipat), lalu 42 + 5 = 47.'
          },
          {
            q: 'Harga barang Rp500.000 didiskon 20%, lalu diskon tambahan 10% dari harga setelah diskon. Harga akhirnya adalah ...',
            options: ['Rp360.000', 'Rp350.000', 'Rp340.000', 'Rp380.000', 'Rp400.000'],
            answer: 0,
            explain: 'Setelah diskon 20%: 500.000 × 0,8 = 400.000. Setelah diskon 10%: 400.000 × 0,9 = 360.000.',
            trick: 'Diskon bertingkat bukan 30%. Pakai faktor: 0,8 × 0,9 = 0,72 → diskon total 28%.'
          }
        ]
      },
      {
        id: 'tiu-perbandingan',
        name: 'Perbandingan Kuantitatif',
        desc: 'Membandingkan dua nilai, rasio, laju, rata-rata, dan perbandingan berbalik nilai.',
        tips: [
          'Untuk soal "x ... y", hitung dulu nilai masing-masing; jangan menebak dari bentuknya.',
          'Perbandingan berbalik nilai: hasil kali tetap (pekerja × hari = total kerja).',
          'Selisih umur selalu tetap; selisih perbandingan menyatakan berapa bagian.'
        ],
        questions: [
          {
            q: 'Jika x = 0,75 × 8 dan y = 6, maka ...',
            options: ['x > y', 'x < y', 'x = y', 'Tidak dapat ditentukan'],
            answer: 2,
            explain: '0,75 = 3/4, sehingga x = 3/4 × 8 = 6. Jadi x = y.',
            trick: '0,75 selalu 3/4. Kalikan langsung: 8 ÷ 4 × 3 = 6.'
          },
          {
            q: 'Jika x = 2/3 dari 48 dan y = 3/4 dari 42, maka ...',
            options: ['x > y', 'x < y', 'x = y', 'Tidak dapat ditentukan'],
            answer: 0,
            explain: 'x = 2/3 × 48 = 32. y = 3/4 × 42 = 31,5. Jadi x > y.',
            trick: 'Hitung cepat: 48 ÷ 3 × 2 = 32; 42 ÷ 4 × 3 = 31,5.'
          },
          {
            q: 'A : B = 3 : 5. Jika A + B = 64, maka B = ...',
            options: ['24', '32', '40', '45', '48'],
            answer: 2,
            explain: 'Total perbandingan = 3 + 5 = 8 bagian. Satu bagian = 64 ÷ 8 = 8. Maka B = 5 × 8 = 40.',
            trick: 'Jumlahkan angka perbandingan, bagi total, lalu kalikan bagian yang ditanya.'
          },
          {
            q: 'Harga 4 buku adalah Rp52.000. Harga 7 buku yang sama adalah ...',
            options: ['Rp86.000', 'Rp88.000', 'Rp91.000', 'Rp93.000', 'Rp95.000'],
            answer: 2,
            explain: 'Harga satu buku = 52.000 ÷ 4 = 13.000. Harga 7 buku = 13.000 × 7 = 91.000.',
            trick: 'Cari harga satuan dulu, baru kalikan jumlah yang diminta.'
          },
          {
            q: 'Enam pekerja dapat menyelesaikan sebuah pekerjaan dalam 12 hari. Jika dikerjakan 8 pekerja, pekerjaan selesai dalam ...',
            options: ['8 hari', '9 hari', '10 hari', '16 hari', '18 hari'],
            answer: 1,
            explain: 'Total kerja = 6 × 12 = 72 hari-orang. Dengan 8 pekerja: 72 ÷ 8 = 9 hari.',
            trick: 'Perbandingan berbalik nilai: pekerja × hari tetap. Kalikan lalu bagi.'
          },
          {
            q: 'Sebuah mobil menempuh jarak 150 km dengan kecepatan rata-rata 60 km/jam. Waktu tempuhnya adalah ...',
            options: ['2 jam', '2,5 jam', '3 jam', '2,25 jam', '3,5 jam'],
            answer: 1,
            explain: 'Waktu = jarak ÷ kecepatan = 150 ÷ 60 = 2,5 jam.',
            trick: 'Rumus segitiga: J = K × W. Tutupi yang dicari.'
          },
          {
            q: 'Umur ayah 3 kali umur anak. Selisih umur mereka 30 tahun. Umur anak adalah ...',
            options: ['10 tahun', '12 tahun', '15 tahun', '18 tahun', '20 tahun'],
            answer: 2,
            explain: 'Misal umur anak = a, maka ayah = 3a. Selisih 3a − a = 2a = 30, jadi a = 15.',
            trick: 'Selisih = 2 bagian = 30 tahun, maka 1 bagian = 15 tahun.'
          },
          {
            q: 'Sebuah larutan 200 ml mengandung 20% gula. Jika ditambahkan 50 ml air, konsentrasi gula menjadi ...',
            options: ['12%', '14%', '15%', '16%', '18%'],
            answer: 3,
            explain: 'Gula = 20% × 200 = 40 ml. Volume baru = 200 + 50 = 250 ml. Konsentrasi = 40 ÷ 250 × 100% = 16%.',
            trick: 'Zat terlarut tetap, pembaginya bertambah. Langsung 40 ÷ 250 = 0,16 = 16%.'
          },
          {
            q: 'Jika x = 0,3² dan y = 0,3, maka ...',
            options: ['x > y', 'x < y', 'x = y', 'Tidak dapat ditentukan'],
            answer: 1,
            explain: '0,3² = 0,09. Karena 0,09 < 0,3, maka x < y.',
            trick: 'Kuadrat bilangan antara 0 dan 1 selalu lebih kecil dari bilangan aslinya.'
          },
          {
            q: 'Jika x = 2⁶ dan y = 8², maka ...',
            options: ['x > y', 'x < y', 'x = y', 'Tidak dapat ditentukan'],
            answer: 2,
            explain: '2⁶ = 64 dan 8² = 64. Jadi x = y.',
            trick: '8 = 2³, sehingga 8² = 2⁶. Sama dengan x tanpa menghitung.'
          }
        ]
      },
      {
        id: 'tiu-silogisme',
        name: 'Silogisme & Penalaran Logis',
        desc: 'Menarik kesimpulan yang sah dari premis, negasi, dan ingkaran implikasi.',
        tips: [
          'Nilai validitas, bukan kebenaran menurut pengetahuan umum.',
          'Semua A adalah B + x adalah A → x adalah B. Tidak ada A yang B + x adalah A → x bukan B.',
          'Ingkaran "semua A adalah B" = "ada A yang bukan B". Ingkaran p → q = p dan bukan q.',
          'Bingung? Gambar diagram Venn; untuk "sebagian", periksa irisannya.'
        ],
        questions: [
          {
            q: 'Semua guru pandai bercerita. Sebagian pegawai adalah guru. Kesimpulan yang paling tepat adalah ...',
            options: [
              'Semua pegawai pandai bercerita',
              'Sebagian pegawai pandai bercerita',
              'Tidak ada pegawai yang pandai bercerita',
              'Semua yang pandai bercerita adalah guru',
              'Tidak dapat disimpulkan'
            ],
            answer: 1,
            explain: '"Sebagian pegawai adalah guru" berarti ada pegawai yang sekaligus guru. Karena semua guru pandai bercerita, pegawai yang juga guru itu pasti pandai bercerita. Jadi sebagian pegawai pandai bercerita.',
            trick: 'Cari irisan: pegawai ∩ guru ada isinya, dan irisan itu masuk ke himpunan "pandai bercerita".'
          },
          {
            q: 'Semua mahasiswa adalah pembaca buku. Tidak ada pembaca buku yang buta huruf. Kesimpulan yang paling tepat adalah ...',
            options: [
              'Semua mahasiswa buta huruf',
              'Tidak ada mahasiswa yang buta huruf',
              'Sebagian mahasiswa buta huruf',
              'Semua yang buta huruf adalah mahasiswa',
              'Tidak dapat disimpulkan'
            ],
            answer: 1,
            explain: 'Mahasiswa termasuk pembaca buku, sedangkan pembaca buku tidak ada yang buta huruf. Jadi tidak ada mahasiswa yang buta huruf.',
            trick: 'Rantai: mahasiswa ⊆ pembaca buku; pembaca buku ∩ buta huruf = kosong → mahasiswa ∩ buta huruf = kosong.'
          },
          {
            q: 'Jika hujan deras, jalan protokol banjir. Hari ini jalan protokol tidak banjir. Kesimpulan yang tepat adalah ...',
            options: [
              'Hari ini tidak hujan deras',
              'Hari ini hujan deras',
              'Jalan protokol tidak pernah banjir',
              'Banjir selalu disebabkan hujan deras',
              'Tidak dapat disimpulkan'
            ],
            answer: 0,
            explain: 'Modus tollens: jika p → q dan q tidak terjadi, maka p tidak terjadi. Karena tidak banjir, hujan deras tidak terjadi hari ini.',
            trick: 'p → q dan ¬q ⇒ ¬p (modus tollens). Langsung balik dan negasikan.'
          },
          {
            q: 'Ingkaran dari pernyataan "Semua siswa lulus ujian" adalah ...',
            options: [
              'Semua siswa tidak lulus ujian',
              'Beberapa siswa lulus ujian',
              'Ada siswa yang tidak lulus ujian',
              'Tidak ada siswa yang lulus ujian',
              'Sebagian siswa tidak mengikuti ujian'
            ],
            answer: 2,
            explain: 'Ingkaran "semua A adalah B" adalah "ada A yang bukan B". Jadi: ada siswa yang tidak lulus ujian.',
            trick: 'Negasi "semua" = "ada ... yang tidak"; negasi "lulus" = "tidak lulus".'
          },
          {
            q: 'Ingkaran dari "Jika saya rajin belajar, maka saya lulus CPNS" adalah ...',
            options: [
              'Jika saya lulus CPNS, maka saya rajin belajar',
              'Saya rajin belajar dan saya tidak lulus CPNS',
              'Saya tidak rajin belajar dan saya lulus CPNS',
              'Jika saya tidak rajin belajar, maka saya tidak lulus CPNS',
              'Saya rajin belajar atau saya tidak lulus CPNS'
            ],
            answer: 1,
            explain: 'Ingkaran implikasi p → q adalah p ∧ ¬q: "Saya rajin belajar dan saya tidak lulus CPNS".',
            trick: 'Negasi "jika ... maka ..." = "pernyataan pertama tetap, pernyataan kedua dibalik dengan dan".'
          },
          {
            q: 'Semua P adalah Q. Sebagian Q adalah R. Kesimpulan yang pasti benar adalah ...',
            options: [
              'Sebagian P adalah R',
              'Semua P adalah R',
              'Tidak ada P yang R',
              'Sebagian R adalah P',
              'Tidak dapat ditarik kesimpulan yang pasti'
            ],
            answer: 4,
            explain: 'R bisa berada di bagian Q yang bukan P, sehingga tidak bisa dipastikan ada R yang juga P. Tidak ada kesimpulan yang pasti benar.',
            trick: 'Pada premis "sebagian", kalau tidak ada jaminan irisan, jangan pilih kesimpulan yang mengikat.'
          },
          {
            q: 'Jika listrik padam, lampu mati. Jika lampu mati, suasana gelap. Saat ini listrik padam. Kesimpulan yang tepat adalah ...',
            options: [
              'Listrik tidak padam',
              'Lampu tidak mati',
              'Suasana gelap',
              'Suasana tidak gelap',
              'Tidak dapat disimpulkan'
            ],
            answer: 2,
            explain: 'Rantai: listrik padam → lampu mati → suasana gelap. Karena listrik padam, maka lampu mati dan suasana gelap.',
            trick: 'Susun rantai p → q → r; kalau p benar, r pasti benar.'
          },
          {
            q: 'Semua karyawan memakai seragam. Budi tidak memakai seragam. Kesimpulan yang tepat adalah ...',
            options: [
              'Budi adalah karyawan',
              'Budi bukan karyawan',
              'Sebagian karyawan tidak memakai seragam',
              'Budi akan memakai seragam besok',
              'Tidak dapat disimpulkan'
            ],
            answer: 1,
            explain: 'Semua karyawan memakai seragam. Karena Budi tidak memakai seragam, Budi bukan karyawan.',
            trick: 'Semua A adalah B; x bukan B ⇒ x bukan A. Modus tollens lagi.'
          },
          {
            q: 'Tidak ada ikan yang bisa terbang. Semua yang bisa terbang adalah burung. Kesimpulan yang pasti benar adalah ...',
            options: [
              'Tidak ada ikan yang merupakan burung',
              'Semua burung bisa terbang',
              'Tidak dapat ditarik kesimpulan yang pasti',
              'Tidak ada burung yang merupakan ikan',
              'Semua ikan bukan burung'
            ],
            answer: 2,
            explain: 'Premis hanya menghubungkan "ikan" dengan "bisa terbang", dan "bisa terbang" dengan "burung". Hubungan langsung ikan–burung tidak dijamin, jadi tidak ada kesimpulan pasti.',
            trick: 'Jangan bawa fakta biologi ke soal logika. Kalau tidak ada rantai yang menghubungkan, pilih "tidak dapat disimpulkan".'
          }
        ]
      },
      {
        id: 'tiu-analitis',
        name: 'Penalaran Analitis',
        desc: 'Urutan, posisi duduk, dan persamaan sederhana dari sebuah cerita.',
        tips: [
          'Gambar garis urutan dan letakkan yang posisinya paling pasti (paling tinggi/paling kiri) lebih dulu.',
          'Gabungkan syarat menjadi satu rantai: A > B dan B > C ⇒ A > B > C.',
          'Kalau ada jumlah total, ubah semua ke satu variabel lalu selesaikan persamaannya.'
        ],
        questions: [
          {
            q: 'Rani lebih tinggi daripada Sari. Sari lebih tinggi daripada Tono. Rina lebih tinggi daripada Rani, tetapi lebih pendek daripada Dina. Siapa yang paling tinggi?',
            options: ['Rina', 'Rani', 'Dina', 'Sari', 'Tono'],
            answer: 2,
            explain: 'Urutan dari tertinggi: Dina > Rina > Rani > Sari > Tono. Jadi yang paling tinggi adalah Dina.',
            trick: 'Gambar satu garis: taruh yang punya batas bawah dan atas, lalu sisipkan dari ujung.'
          },
          {
            q: 'Anto, Bayu, Citra, Dina, dan Eka duduk berjajar. Eka paling kanan. Dina tepat di kiri Eka. Citra paling kiri. Anto tepat di sebelah kanan Bayu. Siapa yang duduk di posisi ketiga dari kiri?',
            options: ['Bayu', 'Anto', 'Dina', 'Citra', 'Eka'],
            answer: 1,
            explain: 'Susunan dari kiri ke kanan: Citra, Bayu, Anto, Dina, Eka. Posisi ketiga ditempati Anto.',
            trick: 'Isi yang paling pasti dulu: ujung kiri (Citra) dan dua ujung kanan (Dina, Eka). Sisa dua kursi untuk Bayu–Anto.'
          },
          {
            q: 'Rina lebih cepat menyelesaikan tugas daripada Sari, tetapi lebih lambat daripada Tika. Umi lebih cepat daripada Rina dan Tika. Siapa yang paling lambat?',
            options: ['Rina', 'Sari', 'Tika', 'Umi', 'Tidak dapat ditentukan'],
            answer: 1,
            explain: 'Urutan dari paling cepat: Umi > Tika > Rina > Sari. Yang paling lambat adalah Sari.',
            trick: 'Kata "lambat" berarti urutan paling akhir. Susun rantainya lalu ambil ujung yang diminta.'
          },
          {
            q: 'Alif memiliki 2 mobil lebih banyak daripada Budi. Citra memiliki dua kali jumlah mobil Budi. Jika total mobil mereka 26, Budi memiliki ... mobil.',
            options: ['5', '6', '7', '8', '10'],
            answer: 1,
            explain: 'Misal mobil Budi = b. Maka Alif = b + 2 dan Citra = 2b. b + (b+2) + 2b = 26 → 4b = 24 → b = 6.',
            trick: 'Pakai variabel untuk yang paling sedikit (Budi), lalu ubah semuanya ke variabel itu.'
          },
          {
            q: 'Nilai Andi lebih tinggi daripada Bayu. Citra lebih tinggi daripada Andi. Dina lebih rendah daripada Bayu. Eka lebih tinggi daripada Citra, tetapi lebih rendah daripada Fajar. Siapa yang nilainya ketiga tertinggi?',
            options: ['Eka', 'Citra', 'Andi', 'Bayu', 'Fajar'],
            answer: 1,
            explain: 'Urutan dari tertinggi: Fajar > Eka > Citra > Andi > Bayu > Dina. Peringkat ketiga adalah Citra.',
            trick: 'Gabungkan dua rantai lewat titik sambung (Citra): Fajar–Eka–Citra lalu Citra–Andi–Bayu–Dina.'
          },
          {
            q: 'Lima rapat A, B, C, D, dan E dilaksanakan berurutan. D sebelum A, A sebelum B, B sebelum C, dan E setelah B tetapi sebelum C. Rapat yang dilaksanakan ketiga adalah ...',
            options: ['A', 'B', 'C', 'E', 'D'],
            answer: 1,
            explain: 'Urutan lengkapnya: D, A, B, E, C. Rapat ketiga adalah B.',
            trick: 'Semua syarat membentuk satu rantai: D < A < B < E < C. Urutan ketiga langsung terlihat.'
          }
        ]
      },
      {
        id: 'tiu-figural-serial',
        name: 'Figural: Serial Gambar',
        desc: 'Melanjutkan pola gambar: rotasi, posisi bergeser, jumlah elemen, warna bergantian.',
        tips: [
          'Periksa rotasi (90°/180°), cermin, jumlah elemen, dan posisi bergeser.',
          'Kalau ada dua hal yang berubah (bentuk dan warna), cek satu per satu.',
          'Gunakan eliminasi: buang opsi yang melanggar satu aturan saja.'
        ],
        questions: [
          {
            q: 'Perhatikan arah panah berikut. Gambar yang tepat untuk melanjutkan pola adalah ...',
            figure: FIG.row([FIG.arrow(0), FIG.arrow(90), FIG.arrow(180)]),
            figural: true,
            options: [FIG.arrow(270), FIG.arrow(0), FIG.arrow(90), FIG.arrow(180)],
            answer: 0,
            explain: 'Panah berputar 90° searah jarum jam setiap langkah: atas → kanan → bawah. Berikutnya panah mengarah ke kiri.',
            trick: 'Fokus ke satu elemen: arah panah. Cukup hitung putaran 90°.'
          },
          {
            q: 'Perhatikan perpindahan titik di dalam kotak berikut. Gambar yang tepat untuk melanjutkan pola adalah ...',
            figure: FIG.row([FIG.gridDot(0), FIG.gridDot(1), FIG.gridDot(2)]),
            figural: true,
            options: [FIG.gridDot(3), FIG.gridDot(0), FIG.gridDot(1), FIG.gridDot(2)],
            answer: 0,
            explain: 'Titik bergerak searah jarum jam satu kotak setiap langkah: kiri atas → kanan atas → kanan bawah. Berikutnya kiri bawah.',
            trick: 'Tandai satu patokan (misalnya arah jarum jam), lalu hitung perpindahan kotaknya.'
          },
          {
            q: 'Perhatikan jumlah sisi bangun berikut. Gambar yang tepat untuk melanjutkan pola adalah ...',
            figure: FIG.row([FIG.poly(3), FIG.poly(4), FIG.poly(5)]),
            figural: true,
            options: [FIG.poly(6), FIG.poly(5), FIG.poly(4), FIG.poly(7)],
            answer: 0,
            explain: 'Jumlah sisi bertambah satu setiap langkah: segitiga (3) → segi empat (4) → segi lima (5). Berikutnya segi enam (6).',
            trick: 'Hitung sisi: 3, 4, 5 → 6. Jangan terkecoh rotasi kecil pada gambar.'
          },
          {
            q: 'Perhatikan posisi dan warna titik pada lingkaran berikut. Gambar yang tepat untuk melanjutkan pola adalah ...',
            figure: FIG.row([FIG.circleDot(-90), FIG.circleDot(0, '#ffffff'), FIG.circleDot(90)]),
            figural: true,
            options: [FIG.circleDot(180, '#ffffff'), FIG.circleDot(180), FIG.circleDot(-90, '#ffffff'), FIG.circleDot(0)],
            answer: 0,
            explain: 'Ada dua aturan: posisi titik berputar 90° searah jarum jam (atas → kanan → bawah → kiri), dan warna titik bergantian hitam–putih–hitam–putih. Jawabannya titik di kiri berwarna putih.',
            trick: 'Kalau ada dua perubahan, periksa satu per satu. Buang opsi yang melanggar salah satunya.'
          },
          {
            q: 'Perhatikan bagian kotak yang dihitamkan berikut. Gambar yang tepat untuk melanjutkan pola adalah ...',
            figure: FIG.row([FIG.half('top'), FIG.half('right'), FIG.half('bottom')]),
            figural: true,
            options: [FIG.half('left'), FIG.half('top'), FIG.half('right'), FIG.half('bottom')],
            answer: 0,
            explain: 'Bagian hitam berputar 90° searah jarum jam: atas → kanan → bawah. Berikutnya kiri.',
            trick: 'Bayangkan kotak berputar; warna hitam ikut berpindah seperempat putaran.'
          },
          {
            q: 'Perhatikan jumlah titik berikut. Gambar yang tepat untuk melanjutkan pola adalah ...',
            figure: FIG.row([FIG.dots(2), FIG.dots(4), FIG.dots(6)]),
            figural: true,
            options: [FIG.dots(8), FIG.dots(7), FIG.dots(6), FIG.dots(5)],
            answer: 0,
            explain: 'Jumlah titik bertambah 2 setiap langkah: 2, 4, 6, maka berikutnya 8.',
            trick: 'Hitung saja jumlah elemennya; jangan terkecoh posisinya.'
          }
        ]
      },
      {
        id: 'tiu-figural-analogi',
        name: 'Figural: Analogi Gambar',
        desc: 'Cari hubungan A ke B, lalu terapkan hubungan yang sama ke C.',
        tips: [
          'Cari hubungan A→B dalam satu kalimat: "diubah warna", "ditambah sisi", "diputar 90°".',
          'Terapkan hubungan yang sama persis ke C. Jangan mencari hubungan lain yang terdengar masuk akal.',
          'Cek bentuk, ukuran, warna, posisi, dan jumlah elemen.'
        ],
        questions: [
          {
            q: 'Perhatikan hubungan pasangan gambar berikut. Gambar yang tepat untuk menggantikan tanda tanya adalah ...',
            figure: FIG.analogy(FIG.poly(3, '#1e293b'), FIG.poly(3, '#ffffff'), FIG.circle('#1e293b')),
            figural: true,
            options: [FIG.circle('#ffffff'), FIG.circle('#1e293b'), FIG.square('#ffffff'), FIG.square('#1e293b')],
            answer: 0,
            explain: 'Hubungannya: bentuk tetap, warna berubah dari hitam menjadi putih. Segitiga hitam : segitiga putih :: lingkaran hitam : lingkaran putih.',
            trick: 'Tulis hubungannya dalam 3 kata: "warna dibalik". Lalu terapkan ke gambar kedua.'
          },
          {
            q: 'Perhatikan hubungan pasangan gambar berikut. Gambar yang tepat untuk menggantikan tanda tanya adalah ...',
            figure: FIG.analogy(FIG.poly(3), FIG.poly(4), FIG.poly(5)),
            figural: true,
            options: [FIG.poly(6), FIG.poly(5), FIG.poly(4), FIG.poly(7)],
            answer: 0,
            explain: 'Jumlah sisi bertambah satu: segitiga (3) → segi empat (4); segi lima (5) → segi enam (6).',
            trick: 'Hubungannya "tambah satu sisi". Tinggal lanjutkan dari gambar ketiga.'
          },
          {
            q: 'Perhatikan hubungan pasangan gambar berikut. Gambar yang tepat untuk menggantikan tanda tanya adalah ...',
            figure: FIG.analogy(FLAG, rotateSvg(FLAG, 90), FLAG_MIRROR),
            figural: true,
            options: [rotateSvg(FLAG_MIRROR, 90), FLAG_MIRROR, rotateSvg(FLAG_MIRROR, -90), rotateSvg(FLAG_MIRROR, 180)],
            answer: 0,
            explain: 'Dari gambar pertama ke gambar kedua, bangun diputar 90° searah jarum jam: tiang yang semula berdiri di kiri menjadi mendatar di atas, dan bendera yang semula di kanan atas kini menjuntai di kanan bawah. Terapkan ke gambar ketiga (tiang di kanan): setelah diputar 90° searah jarum jam, tiangnya mendatar di bawah dan bendera mengarah naik di kanan.',
            trick: 'Tentukan jenis transformasinya dulu: ini rotasi 90° searah jarum jam, bukan pencerminan. Pada bangun yang tidak simetris, hasil rotasi dan cermin berbeda.'
          },
          {
            q: 'Perhatikan hubungan pasangan gambar berikut. Gambar yang tepat untuk menggantikan tanda tanya adalah ...',
            figure: FIG.analogy(FIG.shapeDot('circle', true), FIG.shapeDot('circle', false), FIG.shapeDot('square', true)),
            figural: true,
            options: [FIG.shapeDot('square', false), FIG.shapeDot('square', true), FIG.shapeDot('circle', false), FIG.shapeDot('circle', true)],
            answer: 0,
            explain: 'Hubungannya: posisi titik berpindah dari dalam ke luar, sedangkan bentuknya tetap. Jadi lingkaran bertitik di dalam menjadi lingkaran bertitik di luar; kotak bertitik di dalam menjadi kotak bertitik di luar.',
            trick: 'Amati apa yang berubah dan apa yang tetap. Di sini yang berubah hanya posisi titik.'
          },
          {
            q: 'Perhatikan hubungan pasangan gambar berikut. Gambar yang tepat untuk menggantikan tanda tanya adalah ...',
            figure: FIG.analogy(scaleSvg(FIG.circle(), 0.55), FIG.circle(), scaleSvg(FIG.square(), 0.55)),
            figural: true,
            options: [FIG.square(), scaleSvg(FIG.square(), 0.55), FIG.circle(), scaleSvg(FIG.circle(), 0.55)],
            answer: 0,
            explain: 'Hubungannya: bentuk dan warna tetap, ukurannya diperbesar. Lingkaran kecil menjadi lingkaran besar; maka persegi kecil menjadi persegi besar.',
            trick: 'Perhatikan ukuran, bukan jumlah atau warna. Di sini yang berubah hanya besar-kecil.'
          },
          {
            q: 'Perhatikan hubungan pasangan gambar berikut. Gambar yang tepat untuk menggantikan tanda tanya adalah ...',
            figure: FIG.analogy(FLAG, FLAG_MIRROR, rotateSvg(FLAG, 90)),
            figural: true,
            options: [mirrorSvg(rotateSvg(FLAG, 90)), rotateSvg(FLAG, 90), FLAG_MIRROR, rotateSvg(FLAG_MIRROR, 90)],
            answer: 0,
            explain: 'Pasangan pertama adalah pencerminan kiri-kanan: tiang di kiri menjadi di kanan dan arah bendera ikut bertukar, sedangkan posisi atas-bawah tetap. Gambar ketiga adalah bendera yang diputar 90° searah jarum jam: tiangnya mendatar di atas dan bendera menjuntai di kanan. Cermin kiri-kanannya adalah bendera dengan tiang mendatar di atas dan bendera menjuntai di kiri.',
            trick: 'Cermin kiri-kanan menukar sisi kiri dan kanan tanpa membalik atas-bawah. Jangan tertukar dengan rotasi; pada bangun tidak simetris, keduanya memberi hasil berbeda.'
          }
        ]
      },
      {
        id: 'tiu-figural-ketidaksamaan',
        name: 'Figural: Ketidaksamaan',
        desc: 'Temukan satu gambar yang berbeda dari kelompoknya berdasarkan ciri yang konsisten.',
        tips: [
          'Hitung elemen yang berubah: jumlah sisi, jumlah titik, arah, warna.',
          'Cari satu ciri yang dimiliki tiga gambar tetapi tidak dimiliki satu gambar.',
          'Jangan terpaku pada rotasi; kadang semua gambar diputar dan yang berbeda justru jumlahnya.'
        ],
        questions: [
          {
            q: 'Manakah gambar yang tidak sekelompok dengan gambar lainnya?',
            figural: true,
            options: [FIG.square(), FIG.square(), FIG.square(), FIG.poly(3)],
            answer: 3,
            explain: 'Tiga gambar adalah persegi dengan 4 sisi, sedangkan satu gambar adalah segitiga dengan 3 sisi.',
            trick: 'Hitung sisi: 4, 4, 4 lawan 3. Yang berbeda jumlah sisinya adalah jawabannya.'
          },
          {
            q: 'Manakah gambar yang tidak sekelompok dengan gambar lainnya?',
            figural: true,
            options: [FIG.circle('#1e293b'), FIG.square('#1e293b'), FIG.poly(3, '#1e293b'), FIG.circle('#ffffff')],
            answer: 3,
            explain: 'Tiga gambar berwarna hitam (terisi), sedangkan satu gambar berupa lingkaran putih tanpa isian.',
            trick: 'Cari ciri yang sama pada tiga gambar: semuanya terisi penuh hitam.'
          },
          {
            q: 'Manakah gambar yang tidak sekelompok dengan gambar lainnya?',
            figural: true,
            options: [FIG.diag('/'), FIG.diag('/'), FIG.diag('/'), FIG.diag('\\')],
            answer: 3,
            explain: 'Tiga gambar memiliki diagonal miring ke kanan atas (/), sedangkan satu gambar memiliki diagonal miring ke kanan bawah (\\).',
            trick: 'Perhatikan arah garis diagonal, bukan bentuk luarnya yang sama.'
          },
          {
            q: 'Manakah gambar yang tidak sekelompok dengan gambar lainnya?',
            figural: true,
            options: [FIG.dots(3), FIG.dots(3), FIG.dots(4), FIG.dots(3)],
            answer: 2,
            explain: 'Tiga gambar berisi 3 titik, sedangkan satu gambar berisi 4 titik.',
            trick: 'Hitung jumlah titik tanpa melihat susunannya.'
          },
          {
            q: 'Manakah gambar yang tidak sekelompok dengan gambar lainnya?',
            figural: true,
            options: [FIG.triInCircle(0), FIG.triInCircle(60), FIG.triInCircle(120), FIG.circleInTriangle()],
            answer: 3,
            explain: 'Tiga gambar berisi segitiga di dalam lingkaran, sedangkan satu gambar berisi lingkaran di dalam segitiga.',
            trick: 'Perhatikan bentuk mana yang di luar dan mana yang di dalam.'
          },
          {
            q: 'Manakah gambar yang tidak sekelompok dengan gambar lainnya?',
            figural: true,
            options: [FIG.star(5), FIG.star(5), FIG.star(6), FIG.star(5)],
            answer: 2,
            explain: 'Tiga gambar adalah bintang berujung lima, sedangkan satu gambar bintang berujung enam.',
            trick: 'Hitung jumlah ujung bintang dengan teliti; satu perbedaan cukup untuk menentukan jawaban.'
          }
        ]
      }
    ]
  });
})();
