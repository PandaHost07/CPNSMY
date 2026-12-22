(function () {
  'use strict';

  window.CPNS_DATA = window.CPNS_DATA || { subtests: [] };

  window.CPNS_DATA.subtests.push({
    id: 'tkp',
    code: 'TKP',
    name: 'Tes Karakteristik Pribadi',
    emoji: '🤝',
    color: '#0f766e',
    soft: '#ccfbf1',
    blurb: 'Soal situasi kerja dengan skor 1–5 per opsi. Tidak ada jawaban benar-mutlak, tetapi ada respons yang paling profesional.',
    categories: [
      {
        id: 'tkp-pelayanan',
        name: 'Pelayanan Publik',
        desc: 'Sikap melayani warga dan pemohon layanan: ramah, responsif, adil, dan solutif.',
        tips: [
          'Prinsipnya: ramah, responsif, solutif, adil, dan tidak diskriminatif.',
          'Opsi "menenangkan + mencari solusi" hampir selalu lebih tinggi daripada "menunggu" atau "melempar ke atasan".',
          'Gratifikasi selalu jebakan; opsi yang menolak dan tetap adil bernilai tinggi.'
        ],
        questions: [
          {
            q: 'Seorang warga marah-marah di loket karena antrean sangat panjang. Anda petugas di loket tersebut. Sikap Anda adalah ...',
            options: [
              'Menjelaskan urutan antrean dengan sopan, lalu menawarkan bantuan memeriksa kelengkapan berkas lebih dulu agar tidak ada kekurangan saat tiba di loket.',
              'Menjelaskan urutan antrean dengan sopan dan memintanya menunggu seperti warga lain.',
              'Meminta petugas keamanan menertibkan warga tersebut agar antrean tidak terganggu.',
              'Membiarkannya karena semua warga juga menunggu.',
              'Meminta warga tersebut menyampaikan keluhan langsung kepada atasan.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Prioritas pelayanan publik: menenangkan warga dengan sopan lalu mencari solusi nyata. Menawarkan pengecekan berkas mengurangi risiko antrean terhenti tanpa melanggar urutan.',
            trick: 'Cari opsi yang "menenangkan + memberi solusi", bukan sekadar menunggu atau melempar ke atasan.'
          },
          {
            q: 'Seorang lansia kesulitan mengisi formulir pendaftaran daring, sementara antrean di belakangnya masih panjang. Sikap Anda ...',
            options: [
              'Membantu lansia tersebut mengisi formulir sambil menjelaskan langkah-langkahnya, lalu meminta rekan lain melanjutkan antrean agar warga lain tetap terlayani.',
              'Membimbing lansia tersebut langkah demi langkah sampai paham, lalu melanjutkan antrean setelahnya.',
              'Mengisikan formulir untuknya agar cepat selesai.',
              'Meminta lansia tersebut meminta bantuan keluarganya di rumah.',
              'Menyuruhnya menunggu sampai antrean sepi.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Pelayanan prima berarti membantu lansia sampai paham tanpa mengorbankan warga lain di antrean. Opsi terbaik menggabungkan pendampingan dengan pengaturan antrean lewat rekan lain. Membimbing tanpa mengatur antrean tetap baik, tetapi membuat warga lain menunggu lebih lama.',
            trick: 'Cari opsi "sabar mendampingi + antrean tetap jalan". Kalau hanya salah satunya, nilainya ada di bawahnya.'
          },
          {
            q: 'Seorang pemohon menawarkan uang agar berkasnya diproses lebih cepat dan didahulukan. Sikap Anda ...',
            options: [
              'Menolak dengan sopan, menjelaskan bahwa semua pemohon dilayani sesuai antrean, lalu memproses berkasnya sesuai urutan.',
              'Menolak tegas, mengembalikan uang, dan menjelaskan prosedur layanan yang berlaku.',
              'Menolak uangnya lalu melaporkan percobaan suap itu kepada atasan.',
              'Menerima uang lalu memproses berkasnya lebih cepat.',
              'Menerima uang, memproses lebih cepat, lalu membagi uang itu dengan rekan satu tim.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Gratifikasi tidak boleh diterima. Yang terbaik: menolak dengan sopan, menjelaskan aturan, dan melayani sesuai antrean. Melapor ke atasan juga benar, tetapi tidak langsung menyelesaikan kebutuhan pemohon di loket.',
            trick: 'Gratifikasi adalah jebakan klasik. Opsi "menolak + tetap adil" selalu lebih tinggi daripada "menerima".'
          },
          {
            q: 'Anda sedang melayani warga, tiba-tiba sistem komputer error dan warga mulai mengeluh. Sikap Anda ...',
            options: [
              'Memberi tahu warga tentang gangguan, segera melapor ke teknisi, dan bila memungkinkan tetap melayani secara manual sambil menjelaskan perkiraan waktu.',
              'Melapor ke teknisi dan memberi tahu warga bahwa sistem sedang diperbaiki, lalu meminta mereka menunggu tanpa menawarkan layanan alternatif.',
              'Memberi tahu warga bahwa sistem error lalu meminta mereka menunggu tanpa kepastian.',
              'Menyuruh warga kembali keesokan hari.',
              'Menyalahkan sistem yang error dan tidak melayani warga.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Sikap terbaik: transparan, mencari solusi (melapor ke teknisi sekaligus menyiapkan layanan manual), dan menjaga komunikasi dengan warga. Melapor lalu meminta warga menunggu belum memberi solusi langsung.',
            trick: 'Saat ada gangguan, pilih opsi yang memberi informasi + solusi langsung (lapor teknisi dan siapkan layanan manual), bukan sekadar meminta warga menunggu.'
          }
        ]
      },
      {
        id: 'tkp-jejaring',
        name: 'Jejaring Kerja',
        desc: 'Membangun dan menjaga kerja sama dengan rekan, unit lain, dan instansi mitra.',
        tips: [
          'Cari opsi proaktif, kolaboratif, dan saling menguntungkan.',
          'Komunikasi rutin dan dokumentasi kesepakatan menaikkan nilai.',
          'Menunggu, memaksa lewat atasan, atau mengabaikan rekan bernilai rendah.'
        ],
        questions: [
          {
            q: 'Unit Anda memerlukan data dari unit lain untuk menyelesaikan laporan, tetapi unit tersebut sedang sibuk dengan pekerjaannya sendiri. Sikap Anda ...',
            options: [
              'Menghubungi unit tersebut, menjelaskan kebutuhan dan tenggat, serta menawarkan bantuan untuk pekerjaan mereka yang bisa saya bantu.',
              'Mengirim permintaan resmi tertulis dengan tenggat yang jelas, lalu menindaklanjutinya dengan sopan.',
              'Mencari data serupa dari sumber lain tanpa memberi tahu unit tersebut.',
              'Meminta atasan saya memerintahkan unit tersebut menyerahkan data.',
              'Menunggu unit tersebut selesai dengan pekerjaannya.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Jejaring kerja dibangun dengan komunikasi, kolaborasi, dan sikap saling membantu. Menawarkan bantuan membuat unit lain lebih mudah memprioritaskan permintaan kita.',
            trick: 'Pilih opsi yang proaktif dan saling menguntungkan, bukan menunggu atau memaksa lewat atasan.'
          },
          {
            q: 'Anda dipercaya menjadi penghubung dengan instansi mitra untuk sebuah kegiatan bersama. Sikap Anda ...',
            options: [
              'Menghubungi mitra secara berkala, menyepakati peran masing-masing, dan mendokumentasikan hasil komunikasi.',
              'Menghubungi mitra saat ada agenda penting dan mencatat kesepakatan.',
              'Menunggu pihak mitra menghubungi lebih dulu.',
              'Menyerahkan seluruh komunikasi dengan mitra kepada atasan.',
              'Baru menghubungi mitra saat hari pelaksanaan kegiatan.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Penghubung yang baik bersikap proaktif, rutin berkomunikasi, dan mendokumentasikan kesepakatan agar tidak terjadi miskomunikasi.',
            trick: 'Opsi terbaik biasanya yang aktif, terencana, dan terdokumentasi.'
          },
          {
            q: 'Rekan dari divisi lain meminta bantuan Anda mengurus data, padahal pekerjaan Anda sendiri sedang menumpuk. Sikap Anda ...',
            options: [
              'Menjelaskan kondisi pekerjaan saya, lalu menyepakati waktu atau bentuk bantuan yang realistis.',
              'Membantu sepenuhnya meskipun pekerjaan saya sendiri tertunda.',
              'Menolak karena pekerjaan sendiri sedang menumpuk.',
              'Menyarankan rekan tersebut meminta bantuan orang lain.',
              'Mengabaikan permintaan karena bukan bagian tugas saya.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Terbaik: membantu dengan batas yang realistis dan komunikasi jelas, sehingga kerja sama tetap terjaga tanpa mengorbankan tanggung jawab sendiri.',
            trick: 'Pilih opsi yang seimbang: membantu, tetapi tetap bertanggung jawab pada pekerjaan sendiri.'
          },
          {
            q: 'Anda baru bergabung dalam tim lintas unit. Pada rapat pertama, ide Anda kurang mendapat respons. Sikap Anda ...',
            options: [
              'Tetap menyampaikan ide dengan data pendukung, mendengarkan masukan, dan mencari titik temu.',
              'Mendiskusikan ide dengan beberapa anggota tim untuk mendapat masukan, lalu mengajukannya kembali dengan lebih matang.',
              'Menyampaikan ide sekali lagi pada rapat berikutnya.',
              'Diam dan mengikuti keputusan tim.',
              'Kecewa dan tidak mau menghadiri rapat berikutnya.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Ide perlu didukung data dan komunikasi yang tepat. Aktif mendengarkan masukan serta menyempurnakan ide adalah bentuk kerja sama tim yang baik.',
            trick: 'Kalau ide belum diterima, pilih opsi yang memperbaiki ide dan tetap membangun relasi.'
          }
        ]
      },
      {
        id: 'tkp-sosial',
        name: 'Sosial Budaya',
        desc: 'Toleransi, adaptasi, dan kepedulian di tengah keberagaman masyarakat.',
        tips: [
          'Pilih sikap toleran, adaptif, dan aktif menghargai perbedaan.',
          'Menghindar dan memisahkan diri selalu bernilai rendah.',
          'Toleransi bukan cuma "tidak mengganggu", tapi juga aktif menjaga kesempatan orang lain.'
        ],
        questions: [
          {
            q: 'Anda ditempatkan bertugas di daerah yang adat dan kebiasaannya sangat berbeda dari daerah asal Anda. Sikap Anda ...',
            options: [
              'Mempelajari adat setempat, menghormati perbedaan, dan menyesuaikan diri sambil tetap bekerja profesional.',
              'Mengikuti kegiatan sosial setempat untuk lebih mengenal masyarakat dan beradaptasi.',
              'Menjalankan tugas seperti biasa dengan tetap sopan kepada siapa pun.',
              'Bergaul hanya dengan sesama pendatang agar tidak salah bersikap.',
              'Meminta pindah ke daerah asal karena tidak nyaman.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Adaptasi terbaik: memahami dan menghormati budaya setempat tanpa meninggalkan profesionalisme.',
            trick: 'Opsi yang mempelajari + menghormati + berbaur satu tingkat di atas sekadar sopan atau menghindar.'
          },
          {
            q: 'Rekan kerja Anda yang berbeda agama hendak melaksanakan ibadah pada jam istirahat. Sikap Anda ...',
            options: [
              'Memberi kesempatan, menghormati, dan tidak mengganggu.',
              'Mengajak rekan lain untuk ikut menghormati kesempatan tersebut.',
              'Bersikap biasa saja.',
              'Melaporkannya kepada atasan karena dianggap mengganggu pekerjaan.',
              'Menegur karena seharusnya beribadah di luar jam kerja.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Menghormati ibadah rekan yang berbeda agama adalah wujud toleransi. Yang terbaik adalah aktif menjaga suasana saling menghormati.',
            trick: 'Toleransi bukan sekadar tidak mengganggu, tetapi juga aktif menjaga kesempatan orang lain beribadah.'
          },
          {
            q: 'Terjadi bencana alam di daerah lain yang penduduknya berbeda suku dengan Anda. Sikap Anda ...',
            options: [
              'Berinisiatif berdonasi atau menjadi relawan sesuai kemampuan dan mengajak rekan di sekitar.',
              'Berdonasi sesuai kemampuan.',
              'Menyebarkan informasi bencana di media sosial.',
              'Menunggu organisasi yang berangkat membantu.',
              'Membiarkannya karena daerah itu jauh dan saya tidak mengenal siapa pun di sana.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Kepedulian sosial tidak dibatasi suku atau jarak. Berinisiatif membantu dan menggerakkan orang lain adalah wujud solidaritas terbaik.',
            trick: 'Opsi yang berinisiatif + mengajak lebih tinggi daripada sekadar ikut membantu.'
          },
          {
            q: 'Anda menghadiri pernikahan rekan kerja dengan adat yang berbeda dari adat Anda. Sikap Anda ...',
            options: [
              'Datang, menghormati rangkaian acara, dan berbaur dengan keluarga serta tamu yang berbeda budaya.',
              'Datang dan mencoba memahami makna rangkaian adat, bertanya dengan santun bila ada yang belum dimengerti.',
              'Datang, memberi ucapan, lalu duduk dengan tamu yang berasal dari daerah yang sama.',
              'Datang sebentar lalu pulang agar tidak salah bersikap.',
              'Tidak hadir dan hanya mengirim ucapan.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Menghadiri undangan dengan menghormati adat tuan rumah menunjukkan kemampuan beradaptasi dan menghargai keberagaman.',
            trick: 'Pilih opsi yang hadir, menghormati, dan berbaur; hindari sikap menghindar.'
          }
        ]
      },
      {
        id: 'tkp-profesionalisme',
        name: 'Profesionalisme',
        desc: 'Tanggung jawab, perencanaan kerja, kemauan belajar, dan sikap terhadap kritik.',
        tips: [
          'Utamakan perencanaan, tanggung jawab, kemauan belajar, dan perbaikan diri.',
          'Kerja keras tanpa perencanaan biasanya di bawah opsi terencana.',
          'Mengakui kesalahan + segera memperbaiki selalu lebih tinggi daripada menutupi atau menyalahkan orang lain.'
        ],
        questions: [
          {
            q: 'Anda diberi tugas penting dengan tenggat yang sangat dekat. Sikap Anda ...',
            options: [
              'Menyusun prioritas, bekerja efektif, dan mengomunikasikan kemajuan serta risiko kepada atasan.',
              'Langsung bekerja keras dan lembur tanpa banyak rencana.',
              'Meminta perpanjangan waktu sejak awal.',
              'Membagi tugas kepada rekan tanpa sepengetahuan atasan.',
              'Menunda sampai ada kejelasan.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Profesional: terencana, mengutamakan prioritas, dan komunikatif. Lembur tanpa rencana memang menunjukkan dedikasi, tetapi kurang efektif.',
            trick: 'Pilih opsi yang punya perencanaan dan komunikasi, bukan sekadar kerja keras.'
          },
          {
            q: 'Atasan mengkritik hasil kerja Anda dan menyebutnya kurang memuaskan. Sikap Anda ...',
            options: [
              'Mendengarkan, meminta saran perbaikan, lalu memperbaiki dan mengevaluasi diri.',
              'Menerima kritik dan langsung memperbaiki.',
              'Membela diri dengan menjelaskan alasan yang objektif.',
              'Diam dan merasa kecewa.',
              'Menganggap kritik itu masalah pribadi lalu mengabaikannya.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Kritik adalah peluang perbaikan. Yang terbaik: mendengar, menindaklanjuti, dan belajar.',
            trick: 'Opsi yang menerima + memperbaiki lebih tinggi daripada membela diri atau mengabaikan.'
          },
          {
            q: 'Anda ditugaskan di bidang yang belum Anda kuasai. Sikap Anda ...',
            options: [
              'Mempelajari cepat melalui pelatihan atau bertanya kepada rekan, lalu mengerjakan tugas dengan sungguh-sungguh.',
              'Langsung mengerjakan sambil belajar sendiri.',
              'Meminta ditugaskan di bidang yang sudah saya kuasai.',
              'Menerima tugas tetapi hanya menunggu bantuan orang lain.',
              'Menolak tugas tersebut.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Profesionalisme termasuk kemauan belajar. Aktif belajar dan bertanya adalah cara terbaik menyelesaikan tugas baru.',
            trick: 'Pilih opsi yang belajar aktif, bukan menunggu atau menolak.'
          },
          {
            q: 'Anda menyadari telah melakukan kesalahan dalam laporan yang sudah dikirim kepada atasan. Sikap Anda ...',
            options: [
              'Segera memberi tahu atasan, mengakui kesalahan, dan mengirimkan koreksi secepatnya.',
              'Memperbaiki sendiri lalu mengirim versi revisi tanpa memberi tahu.',
              'Memberi tahu atasan keesokan hari dan baru memperbaiki saat itu.',
              'Menyalahkan data yang diberikan rekan.',
              'Berharap kesalahan tidak ketahuan.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Integritas dan profesionalisme menuntut keberanian mengakui kesalahan dan segera memperbaikinya.',
            trick: 'Pilih opsi yang mengakui + segera memperbaiki.'
          }
        ]
      },
      {
        id: 'tkp-antirad',
        name: 'Anti-Radikalisme',
        desc: 'Menolak ajakan intoleran, memeriksa hoaks, dan menjaga dialog di ruang publik.',
        tips: [
          'Tolak ajakan intoleran, jangan sebarkan provokasi, verifikasi hoaks, dan laporkan bila ada ancaman kekerasan.',
          'Opsi "diam saja" dan "ikut bergabung" bernilai rendah.',
          'Berbeda pandangan disikapi dengan dialog berbasis data, bukan emosi.'
        ],
        questions: [
          {
            q: 'Di grup percakapan, seseorang mengajak bergabung ke kelompok yang menganggap golongan lain sesat dan harus dimusuhi. Sikap Anda ...',
            options: [
              'Menolak tegas ajakan itu, mengingatkan pentingnya toleransi, dan melaporkannya bila mengarah pada ajakan kekerasan.',
              'Menolak ajakan dan keluar dari grup.',
              'Mengingatkan pengirim secara pribadi agar tidak menyebarkan ajakan tersebut.',
              'Diam saja dan tidak menanggapi.',
              'Ikut bergabung untuk mengetahui isinya.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Radikalisme dimulai dari ajakan memusuhi golongan lain. Sikap terbaik: menolak tegas, mengingatkan, dan melaporkan jika ada ancaman kekerasan.',
            trick: 'Pilih opsi yang menolak tegas + mencegah penyebaran.'
          },
          {
            q: 'Teman Anda mengirim unggahan provokatif yang merendahkan suku lain di media sosial. Sikap Anda ...',
            options: [
              'Tidak ikut menyebarkan, mengingatkan teman dengan baik, dan melaporkan konten jika melanggar.',
              'Mengingatkan teman secara pribadi agar menghapus unggahan.',
              'Mengomentari unggahan itu agar teman sadar.',
              'Membiarkan karena itu urusan teman.',
              'Ikut menyebarkan karena merasa satu suku.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Jangan memperkeruh suasana dengan ikut menyebarkan. Yang terbaik: mencegah penyebaran, mengingatkan, dan melapor bila melanggar aturan.',
            trick: 'Provokasi SARA: jangan sebarkan, jangan ikut emosi, lakukan langkah pencegahan.'
          },
          {
            q: 'Anda menerima pesan berantai berisi tuduhan SARA terhadap kelompok tertentu tanpa sumber yang jelas. Sikap Anda ...',
            options: [
              'Memeriksa kebenaran informasi dari sumber terpercaya, tidak menyebarkan, dan mengingatkan pengirim.',
              'Menanyakan kebenarannya kepada pengirim dan memeriksa sumbernya sebelum bersikap.',
              'Tidak menyebarkan dan menghapus pesan tersebut.',
              'Menyebarkan dengan catatan bahwa berita itu belum tentu benar.',
              'Menyebarkan agar orang lain waspada.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Hoaks SARA mudah memicu konflik. Verifikasi dulu, jangan sebarkan, dan ingatkan orang lain.',
            trick: 'Pesan berantai tanpa sumber = verifikasi dulu. "Share sambil kasih catatan" tetap salah.'
          },
          {
            q: 'Dalam sebuah diskusi, peserta lain menyampaikan pandangan yang sangat berbeda dan cenderung memojokkan kelompok Anda. Sikap Anda ...',
            options: [
              'Mendengarkan dengan tenang, menanggapi dengan data, dan mencari titik temu tanpa menyerang pribadi.',
              'Menanggapi dengan sopan dan menjelaskan sudut pandang kelompok saya.',
              'Diam dan menahan diri.',
              'Langsung membantah dengan keras agar kelompok saya tidak direndahkan.',
              'Meninggalkan forum diskusi.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Perbedaan pandangan disikapi dengan dialog berbasis data, bukan emosi atau menghindar.',
            trick: 'Pilih opsi yang tenang, berbasis data, dan tetap membangun komunikasi.'
          }
        ]
      },
      {
        id: 'tkp-integritas',
        name: 'Integritas',
        desc: 'Kejujuran, konsistensi, dan keberanian menolak pelanggaran meski tidak diawasi.',
        tips: [
          'Jujur, konsisten, taat aturan, berani menolak pelanggaran, dan menepati janji.',
          'Hindari alasan "demi kepentingan bersama" untuk membenarkan pelanggaran.',
          'Kalau ada kalimat "tidak ada yang mengawasi", opsi terbaik pasti tetap menepati tanggung jawab.'
        ],
        questions: [
          {
            q: 'Anda menemukan dompet berisi uang di area parkir kantor. Sikap Anda ...',
            options: [
              'Menyerahkan dompet kepada petugas atau atasan sesuai prosedur dan berusaha menemukan pemiliknya.',
              'Mengumumkan penemuan dompet di grup kantor sambil menyimpannya dengan aman.',
              'Menyimpan dompet dan menunggu sampai ada yang mencari.',
              'Membiarkan dompet itu karena bukan urusan saya.',
              'Mengambil isinya lalu membuang dompetnya.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Integritas berarti jujur dan taat prosedur. Serahkan kepada pihak berwenang agar pemilik bisa ditemukan dengan aman.',
            trick: 'Pilih opsi yang jujur + sesuai prosedur.'
          },
          {
            q: 'Atasan meminta Anda melebihkan biaya perjalanan dinas dalam laporan agar ada dana tambahan untuk acara kantor. Sikap Anda ...',
            options: [
              'Menolak dengan sopan, menjelaskan bahwa laporan harus sesuai fakta, dan mengusulkan pengajuan anggaran resmi.',
              'Menolak, lalu melaporkan permintaan tersebut kepada pihak yang berwenang.',
              'Menolak karena takut ketahuan.',
              'Mengikuti perintah atasan tetapi menyimpan bukti untuk berjaga-jaga.',
              'Mengikuti perintah atasan karena itu demi kepentingan kantor.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Mark up laporan keuangan adalah pelanggaran integritas, meskipun untuk acara kantor. Solusinya bukan menuruti, tetapi menolak dan menempuh jalur anggaran resmi.',
            trick: 'Alasan "untuk kepentingan bersama" tidak membenarkan pelanggaran. Cari opsi yang menolak + mengusulkan jalur resmi.'
          },
          {
            q: 'Anda dititipi tugas oleh rekan kerja, tetapi ada kesempatan untuk menundanya karena atasan tidak sedang di tempat. Sikap Anda ...',
            options: [
              'Menyelesaikan tugas sesuai kesepakatan dan memberi kabar bila ada kendala.',
              'Mengerjakan tugas tersebut setelah pekerjaan lain selesai, sesuai kesepakatan waktu.',
              'Menyelesaikan tugas seadanya yang penting selesai.',
              'Meminta rekan lain mengerjakannya.',
              'Menunda karena tidak ada yang mengawasi.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Integritas adalah konsisten melakukan hal benar meski tidak diawasi. Menepati janji dan menjaga kualitas kerja adalah kuncinya.',
            trick: 'Kalau ada kalimat "tidak ada yang mengawasi", opsi terbaik pasti menepati tanggung jawab.'
          },
          {
            q: 'Anda mengetahui seorang rekan memanipulasi data absensi. Sikap Anda ...',
            options: [
              'Menegaskan tidak ikut terlibat, mengingatkan rekan secara pribadi, dan melaporkan kepada atasan atau unit berwenang bila tetap dilakukan.',
              'Menegur rekan secara pribadi dan memintanya memperbaiki data.',
              'Membicarakannya dengan rekan lain untuk mencari dukungan agar laporan lebih kuat.',
              'Membiarkan karena itu bukan urusan saya.',
              'Ikut memanfaatkan manipulasi itu agar absensi saya aman.'
            ],
            scores: [5, 4, 3, 2, 1],
            explain: 'Integritas juga berarti berani menegakkan aturan. Mengingatkan dulu secara pribadi itu baik, tetapi pelanggaran yang dibiarkan perlu dilaporkan.',
            trick: 'Pilih opsi yang jujur dan berani melapor; hindari ikut serta atau membiarkan.'
          }
        ]
      }
    ]
  });
})();
