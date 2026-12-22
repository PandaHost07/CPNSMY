(function () {
  'use strict';

  window.CPNS_DATA = window.CPNS_DATA || { subtests: [] };

  window.CPNS_DATA.strategy = [
    {
      title: 'Aturan 60 detik',
      text: 'Kalau 60 detik belum ketemu polanya, tandai soal, lompat, lalu kembali nanti. Jangan biarkan satu soal memakan waktu lima soal lain.'
    },
    {
      title: 'Eliminasi dulu, baru hitung',
      text: 'Buang dua opsi yang jelas tidak mungkin. Sering kali cukup satu langkah untuk mengunci jawaban tanpa menghitung semuanya.'
    },
    {
      title: 'TKP jangan sampai kosong',
      text: 'Di TKP tidak ada jawaban bernilai nol asalkan masih ada waktu. Pilih respons yang paling proaktif, jujur, dan membantu orang lain.'
    },
    {
      title: 'Hafal pola, bukan soal',
      text: 'Setelah menjawab, tanyakan: "kalau angkanya diganti, triknya masih berlaku?" Itu yang dilatih, bukan hafalan jawaban.'
    },
    {
      title: 'Latihan bertahap',
      text: 'Mulai dari 10 soal per kategori tanpa target waktu, lalu tambahkan tenggat. Kecepatan tumbuh dari ketenangan, bukan dari panik.'
    }
  ];

  window.CPNS_DATA.subtests.push({
    id: 'twk',
    code: 'TWK',
    name: 'Tes Wawasan Kebangsaan',
    emoji: '📜',
    color: '#dc2626',
    soft: '#fee2e2',
    blurb: 'Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika, nasionalisme–integritas–bela negara, dan Bahasa Indonesia.',
    categories: [
      {
        id: 'twk-pancasila',
        name: 'Pancasila',
        desc: 'Sejarah perumusan, makna sila, dan pengamalan dalam kehidupan sehari-hari.',
        tips: [
          'Hafalkan tiga tanggal: 1 Juni 1945 (pidato Soekarno), 22 Juni 1945 (Piagam Jakarta), 18 Agustus 1945 (UUD disahkan).',
          'Urutan pengusul dasar negara: Muhammad Yamin (29 Mei), Soepomo (31 Mei), Soekarno (1 Juni 1945).',
          'Lambang sila: bintang (1), rantai (2), pohon beringin (3), kepala banteng (4), padi dan kapas (5).'
        ],
        questions: [
          {
            q: 'Rumusan sila pertama dalam Piagam Jakarta tanggal 22 Juni 1945 berbunyi ...',
            options: [
              'Ketuhanan Yang Maha Esa',
              'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya',
              'Ketuhanan yang berkebudayaan',
              'Ketuhanan Yang Maha Kuasa',
              'Ketuhanan yang berdasarkan keadilan'
            ],
            answer: 1,
            explain: 'Piagam Jakarta memuat sila pertama "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya". Pada 18 Agustus 1945 rumusan itu diubah menjadi "Ketuhanan Yang Maha Esa".',
            trick: 'Kata kunci Piagam Jakarta adalah "syariat Islam bagi pemeluk-pemeluknya". Jangan tertukar dengan rumusan final "Ketuhanan Yang Maha Esa".'
          },
          {
            q: 'Sikap mengutamakan musyawarah untuk mufakat dalam mengambil keputusan merupakan pengamalan Pancasila sila ...',
            options: ['Pertama', 'Kedua', 'Ketiga', 'Keempat', 'Kelima'],
            answer: 3,
            explain: 'Sila keempat berbunyi "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan". Musyawarah untuk mufakat adalah pengamalan sila keempat.',
            trick: 'Kata kunci musyawarah, mufakat, dan perwakilan selalu mengarah ke sila keempat.'
          },
          {
            q: 'Tokoh yang mengusulkan rumusan dasar negara pada sidang BPUPKI tanggal 29 Mei 1945 adalah ...',
            options: ['Ir. Soekarno', 'Mr. Muhammad Yamin', 'Prof. Dr. Soepomo', 'Drs. Moh. Hatta', 'H. Agus Salim'],
            answer: 1,
            explain: 'Muhammad Yamin menyampaikan usulan pada 29 Mei 1945, Soepomo pada 31 Mei 1945, dan Soekarno pada 1 Juni 1945.',
            trick: 'Urutan 29–31–1: Yamin (29 Mei), Soepomo (31 Mei), Soekarno (1 Juni).'
          },
          {
            q: 'Lambang sila kedua Pancasila adalah ...',
            options: ['Bintang', 'Rantai', 'Pohon beringin', 'Kepala banteng', 'Padi dan kapas'],
            answer: 1,
            explain: 'Rantai melambangkan sila kedua, "Kemanusiaan yang adil dan beradab".',
            trick: 'Bintang 1, rantai 2, beringin 3, banteng 4, padi-kapas 5.'
          },
          {
            q: 'Pernyataan yang mencerminkan pengamalan sila ketiga Pancasila adalah ...',
            options: [
              'Menghormati hak orang lain dan tidak memaksakan kehendak',
              'Mengembangkan sikap cinta tanah air dan mengutamakan persatuan di atas kepentingan golongan',
              'Membantu korban bencana alam',
              'Tidak memaksakan agama kepada orang lain',
              'Menghargai hasil karya orang lain'
            ],
            answer: 1,
            explain: 'Sila ketiga, "Persatuan Indonesia", menekankan cinta tanah air, rela berkorban, dan mengutamakan persatuan bangsa di atas kepentingan pribadi atau golongan.',
            trick: 'Kata kunci sila ketiga: persatuan, kesatuan, dan kepentingan bangsa di atas golongan.'
          }
        ]
      },
      {
        id: 'twk-uud',
        name: 'UUD 1945 & Konstitusi',
        desc: 'Sejarah konstitusi, pasal-pasal penting, lembaga negara, dan amendemen.',
        tips: [
          'Bedakan: UUD disahkan 18 Agustus 1945; amendemen 4 kali (1999–2002).',
          'MK menguji UU terhadap UUD (Pasal 24C); MA menguji peraturan di bawah UU.',
          'Hafal pasal kunci: Pasal 1 ayat (2) kedaulatan rakyat; Pasal 27 ayat (3) bela negara; Pasal 33 ayat (3) bumi dan air dikuasai negara untuk kemakmuran rakyat.'
        ],
        questions: [
          {
            q: 'UUD 1945 disahkan oleh PPKI pada ...',
            options: ['17 Agustus 1945', '18 Agustus 1945', '1 Juni 1945', '22 Juni 1945', '27 Desember 1949'],
            answer: 1,
            explain: 'UUD 1945 disahkan dalam sidang PPKI pada 18 Agustus 1945, sehari setelah Proklamasi Kemerdekaan.',
            trick: 'Proklamasi 17 Agustus; UUD disahkan 18 Agustus. Selisih satu hari.'
          },
          {
            q: 'Lembaga negara yang berwenang menguji undang-undang terhadap UUD 1945 adalah ...',
            options: ['Mahkamah Agung', 'Mahkamah Konstitusi', 'Komisi Yudisial', 'Dewan Perwakilan Rakyat', 'Majelis Permusyawaratan Rakyat'],
            answer: 1,
            explain: 'Pasal 24C ayat (1) UUD 1945 menetapkan Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD.',
            trick: '"UU terhadap UUD" = Mahkamah Konstitusi. "Peraturan di bawah UU" = Mahkamah Agung.'
          },
          {
            q: 'Menurut Pasal 1 ayat (2) UUD 1945 hasil amendemen, kedaulatan berada di tangan ...',
            options: [
              'Presiden dan DPR',
              'Rakyat, dan dilaksanakan menurut Undang-Undang Dasar',
              'Majelis Permusyawaratan Rakyat',
              'Pemerintah pusat',
              'Lembaga-lembaga negara'
            ],
            answer: 1,
            explain: 'Pasal 1 ayat (2) hasil amendemen berbunyi: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."',
            trick: 'Hafalkan kalimat utuhnya; kata kuncinya "di tangan rakyat" dan "menurut Undang-Undang Dasar".'
          },
          {
            q: 'Pasal 33 ayat (3) UUD 1945 menegaskan bahwa bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara untuk ...',
            options: ['Kepentingan pemerintah', 'Kemakmuran rakyat', 'Investasi nasional', 'Kepentingan golongan', 'Kepentingan swasta'],
            answer: 1,
            explain: 'Pasal 33 ayat (3) berbunyi: "Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat."',
            trick: 'Kalimat kuncinya: untuk sebesar-besar kemakmuran rakyat.'
          },
          {
            q: 'Amendemen UUD 1945 dilakukan sebanyak ...',
            options: ['Satu kali', 'Dua kali', 'Tiga kali', 'Empat kali', 'Lima kali'],
            answer: 3,
            explain: 'Amendemen UUD 1945 dilakukan empat kali dalam empat tahap: 1999, 2000, 2001, dan 2002.',
            trick: 'Ingat 4 tahap: 1999–2000–2001–2002.'
          }
        ]
      },
      {
        id: 'twk-nkri',
        name: 'NKRI & Bhinneka Tunggal Ika',
        desc: 'Wilayah, sejarah persatuan, Wawasan Nusantara, dan keberagaman.',
        tips: [
          'Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular.',
          'Deklarasi Djuanda 13 Desember 1957: laut antarpulau adalah bagian wilayah NKRI, bukan pemisah.',
          'Sumpah Pemuda 28 Oktober 1928: satu nusa, satu bangsa, satu bahasa Indonesia.'
        ],
        questions: [
          {
            q: 'Ungkapan Bhinneka Tunggal Ika berasal dari kitab ...',
            options: ['Negarakertagama', 'Sutasoma', 'Pararaton', 'Arjunawiwaha', 'Ramayana'],
            answer: 1,
            explain: 'Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular pada masa Majapahit.',
            trick: 'Sutasoma = Bhinneka Tunggal Ika. Negarakertagama = Mpu Prapanca.'
          },
          {
            q: 'Tujuan utama Wawasan Nusantara adalah ...',
            options: [
              'Mewujudkan persatuan dan kesatuan bangsa dalam seluruh aspek kehidupan',
              'Memperluas wilayah kedaulatan Indonesia ke negara tetangga',
              'Meningkatkan produksi ekonomi setiap daerah',
              'Mengatur hubungan antardaerah hanya di bidang politik',
              'Memperkuat kekuasaan pemerintah pusat atas daerah'
            ],
            answer: 0,
            explain: 'Wawasan Nusantara adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya, dengan mengutamakan persatuan dan kesatuan wilayah serta bangsa dalam seluruh aspek kehidupan.',
            trick: 'Kata kunci Wawasan Nusantara: persatuan dan kesatuan dalam segala aspek kehidupan.'
          },
          {
            q: 'Deklarasi Djuanda 13 Desember 1957 berisi ...',
            options: [
              'Pengakuan kedaulatan Indonesia oleh Belanda',
              'Pernyataan bahwa laut di sekitar dan di antara pulau-pulau Indonesia merupakan bagian tak terpisahkan dari wilayah NKRI',
              'Pembentukan Perserikatan Bangsa-Bangsa',
              'Penetapan Zona Ekonomi Eksklusif 200 mil',
              'Penghapusan negara federal'
            ],
            answer: 1,
            explain: 'Deklarasi Djuanda menegaskan bahwa laut di sekitar, di antara, dan di dalam pulau-pulau Indonesia merupakan bagian tak terpisahkan dari wilayah NKRI.',
            trick: 'Djuanda = laut antarpulau bukan pemisah, melainkan penghubung.'
          },
          {
            q: 'Sumpah Pemuda 28 Oktober 1928 menghasilkan tiga ikrar, yaitu ...',
            options: [
              'Satu nusa, satu bangsa, satu bahasa Indonesia',
              'Satu bumi, satu bangsa, satu bahasa',
              'Satu negara, satu bangsa, satu bahasa daerah',
              'Satu nusa, satu negara, satu bahasa Indonesia',
              'Satu bangsa, satu agama, satu bahasa'
            ],
            answer: 0,
            explain: 'Tiga ikrar Sumpah Pemuda: bertumpah darah yang satu, tanah Indonesia; berbangsa yang satu, bangsa Indonesia; dan menjunjung bahasa persatuan, bahasa Indonesia.',
            trick: 'Hafal urutannya: satu nusa, satu bangsa, satu bahasa Indonesia.'
          },
          {
            q: 'Prinsip Bhinneka Tunggal Ika menegaskan bahwa perbedaan ...',
            options: [
              'harus dihapus agar tercipta keseragaman',
              'tidak boleh menjadi alasan perpecahan',
              'hanya berlaku pada perbedaan agama',
              'hanya berlaku di daerah tertentu',
              'boleh dijadikan alasan bersaing saling menjatuhkan'
            ],
            answer: 1,
            explain: 'Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu. Keberagaman dijaga sebagai kekuatan pemersatu, bukan pemicu perpecahan.',
            trick: 'Arti harfiahnya "berbeda-beda tetapi tetap satu" → perbedaan tidak boleh memecah belah.'
          }
        ]
      },
      {
        id: 'twk-nasionalisme',
        name: 'Nasionalisme, Integritas & Bela Negara',
        desc: 'Dasar hukum bela negara, ancaman, dan sikap nasionalis di kehidupan modern.',
        tips: [
          'Pasal 27 ayat (3) UUD 1945 adalah dasar bela negara.',
          'Hari Bela Negara diperingati 19 Desember, terkait pembentukan PDRI tahun 1948.',
          'Ancaman nonmiliter: ideologi, ekonomi, sosial budaya. Ancaman militer: agresi, pemberontakan bersenjata.'
        ],
        questions: [
          {
            q: 'Dasar konstitusional bela negara bagi setiap warga negara terdapat dalam ...',
            options: [
              'Pasal 27 ayat (3) UUD 1945',
              'Pasal 28D ayat (1) UUD 1945',
              'Pasal 29 ayat (2) UUD 1945',
              'Pasal 31 ayat (1) UUD 1945',
              'Pasal 33 ayat (1) UUD 1945'
            ],
            answer: 0,
            explain: 'Pasal 27 ayat (3) UUD 1945 menyatakan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.',
            trick: 'Hafal pasal kunci: 27(3) bela negara, 31(1) hak pendidikan, 33(3) bumi dan air untuk kemakmuran rakyat.'
          },
          {
            q: 'Hari Bela Negara diperingati setiap tanggal ...',
            options: ['1 Juni', '17 Agustus', '28 Oktober', '19 Desember', '22 Juni'],
            answer: 3,
            explain: 'Hari Bela Negara diperingati 19 Desember, merujuk pada pembentukan Pemerintahan Darurat Republik Indonesia (PDRI) pada 1948.',
            trick: '19 Desember = PDRI = Hari Bela Negara.'
          },
          {
            q: 'Integritas paling tepat diartikan sebagai ...',
            options: [
              'Keberanian berbicara di depan umum',
              'Kesesuaian antara ucapan dan perbuatan serta konsistensi pada nilai dan norma',
              'Kemampuan bekerja sama dalam tim',
              'Kedewasaan dalam mengambil keputusan',
              'Kepatuhan penuh pada perintah atasan'
            ],
            answer: 1,
            explain: 'Integritas adalah kesesuaian antara perkataan dan perbuatan serta konsistensi menjaga nilai dan norma yang benar, termasuk saat tidak ada yang mengawasi.',
            trick: 'Kata kunci integritas: konsisten, jujur, dan selaras antara ucapan dan perbuatan.'
          },
          {
            q: 'Contoh sikap nasionalisme yang tepat di media sosial adalah ...',
            options: [
              'Menyebarkan berita sensasional agar cepat viral',
              'Membela negara dengan menyerang akun pengguna negara lain',
              'Memverifikasi informasi sebelum menyebarkan dan menyampaikan kritik yang membangun',
              'Mengabaikan produk dalam negeri karena dianggap lebih rendah kualitasnya',
              'Membandingkan budaya untuk merendahkan budaya lain'
            ],
            answer: 2,
            explain: 'Nasionalisme di era digital diwujudkan dengan tanggung jawab: tidak menyebarkan hoaks, mengkritik secara membangun, dan menjaga nama baik bangsa.',
            trick: 'Cari opsi yang bertanggung jawab dan membangun, bukan yang emosional atau merendahkan pihak lain.'
          },
          {
            q: 'Ancaman nonmiliter terhadap kedaulatan negara mencakup ...',
            options: [
              'Agresi militer negara lain',
              'Pemberontakan bersenjata',
              'Ancaman di bidang ideologi, ekonomi, dan sosial budaya',
              'Perang terbuka antarnegara',
              'Modernisasi alat utama sistem persenjataan'
            ],
            answer: 2,
            explain: 'Ancaman nonmiliter mencakup bidang ideologi, ekonomi, sosial budaya, teknologi, dan informasi. Agresi dan pemberontakan bersenjata termasuk ancaman militer.',
            trick: 'Kalau menyebut serangan bersenjata atau alutsista, itu militer. Selain itu, nonmiliter.'
          }
        ]
      },
      {
        id: 'twk-bahasa',
        name: 'Bahasa Indonesia',
        desc: 'Ide pokok, kalimat efektif, kata baku, ejaan, dan jenis kalimat.',
        tips: [
          'Kata baku jebakan: praktik, apotek, nasihat, risiko, izin, kualitas.',
          '"di" sebagai kata depan dipisah (di ruang rapat), awalan di- disambung (diproses).',
          'Ide pokok paragraf deduktif di awal, induktif di akhir, campuran di awal dan akhir.'
        ],
        questions: [
          {
            q: 'Kalimat berikut yang menggunakan ejaan dan kata baku dengan benar adalah ...',
            options: [
              'Mereka berdiskusi di ruang rapat tentang resiko usaha.',
              'Mereka berdiskusi di ruang rapat tentang risiko usaha.',
              'Mereka berdiskusi diruang rapat tentang resiko usaha.',
              'Mereka berdiskusi di ruang rapat tentang resiko usahanya.',
              'Mereka berdiskusi diruang rapat tentang risiko usaha.'
            ],
            answer: 1,
            explain: '"di ruang rapat" ditulis terpisah karena "di" adalah kata depan. Kata baku yang benar adalah "risiko", bukan "resiko".',
            trick: 'Cek dua hal: posisi "di" (kata depan = pisah) dan kata baku "risiko".'
          },
          {
            q: 'Kelompok kata berikut yang semuanya baku adalah ...',
            options: [
              'praktik, apotek, nasihat, risiko',
              'praktek, apotik, nasihat, resiko',
              'praktik, apotik, nasihat, risiko',
              'praktek, apotek, nasehat, risiko',
              'praktik, apotek, nasehat, resiko'
            ],
            answer: 0,
            explain: 'Bentuk baku: praktik (bukan praktek), apotek (bukan apotik), nasihat (bukan nasehat), dan risiko (bukan resiko).',
            trick: 'Hafalkan empat pasangan jebakan: praktik, apotek, nasihat, risiko.'
          },
          {
            q: 'Ide pokok paragraf deduktif terletak pada ...',
            options: [
              'Awal paragraf',
              'Akhir paragraf',
              'Tengah paragraf',
              'Gabungan awal dan akhir paragraf',
              'Seluruh kalimat penjelas'
            ],
            answer: 0,
            explain: 'Paragraf deduktif meletakkan kalimat utama di awal, kemudian diikuti kalimat-kalimat penjelas.',
            trick: 'Deduktif = awal; induktif = akhir; campuran = awal dan akhir.'
          },
          {
            q: 'Kalimat berikut yang paling efektif adalah ...',
            options: [
              'Para hadirin sekalian dimohon untuk hadir tepat waktu.',
              'Hadirin dimohon hadir tepat waktu.',
              'Para hadirin-hadirin dimohon hadir pada waktu yang tepat.',
              'Kepada para hadirin dimohon untuk hadir tepat waktu.',
              'Semua para hadirin sekalian diharapkan kehadirannya tepat waktu.'
            ],
            answer: 1,
            explain: 'Kalimat efektif harus ringkas dan tidak boros kata. "Hadirin" sudah bermakna jamak, sehingga tidak perlu "para", "sekalian", atau "kepada para" sekaligus.',
            trick: 'Makin ringkas dan jelas, biasanya makin efektif. Waspadai "para hadirin sekalian".'
          },
          {
            q: 'Kalimat "Ia bekerja keras agar keluarganya dapat hidup sejahtera." merupakan kalimat ...',
            options: ['Tunggal', 'Majemuk setara', 'Majemuk bertingkat', 'Majemuk campuran', 'Tidak efektif'],
            answer: 2,
            explain: 'Kalimat tersebut memiliki induk kalimat "Ia bekerja keras" dan anak kalimat "agar keluarganya dapat hidup sejahtera". Konjungsi "agar" menyatakan tujuan, sehingga termasuk kalimat majemuk bertingkat.',
            trick: 'Ada konjungsi seperti "agar", "karena", "ketika", atau "jika" → kalimat majemuk bertingkat.'
          }
        ]
      }
    ]
  });
})();
