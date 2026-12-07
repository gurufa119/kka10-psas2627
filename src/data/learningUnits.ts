export interface VideoSlide {
  judul: string;
  narasi: string;
  poinVisual: string[];
  kodeContoh?: string;
}

export interface QuickCheck {
  pertanyaan: string;
  opsi: string[];
  jawabanBenar: number;
  pembahasan: string;
}

export interface LearningUnit {
  iktpId: string;
  apersepsi: string;
  pertanyaanPemantik: string;
  tujuan: string;
  prasyarat: string[];
  konsepInti: {
    judul: string;
    uraian: string;
    poinKunci: string[];
  }[];
  contohKonkret: {
    judul: string;
    skenario: string;
    tabelAtauKode?: string;
  };
  miskonsepsiUmum: {
    keliru: string;
    pelurusan: string;
  }[];
  aktivitasBuku: {
    kode: string;
    judul: string;
    jenis: string;
    instruksi: string[];
  };
  videoSlides: VideoSlide[];
  latihanFormatif: QuickCheck;
  penerapanKontekstual: string;
  rangkuman: string[];
  tindakLanjut: {
    remedial: string;
    pengayaan: string;
  };
}

export const LEARNING_UNITS: Record<string, LearningUnit> = {
  '1.1.1': {
    iktpId: '1.1.1',
    apersepsi:
      'Setiap hari tanpa sadar kita menghadapi persoalan seperti antrean panjang di kantin saat istirahat atau menumpuknya tugas sekolah. Agar tidak bingung harus memulai dari mana, ilmuwan komputer menggunakan kerangka berpikir komputasional.',
    pertanyaanPemantik:
      'Mengapa masalah sederhana seperti printer tidak aktif bisa langsung diselesaikan, sedangkan antrean panjang di kantin membutuhkan analisis dan strategi khusus?',
    tujuan:
      'Menjelaskan konsep berpikir komputasional beserta empat pilar utamanya (dekomposisi, pengenalan pola, abstraksi, dan algoritma) untuk menyelesaikan masalah kompleks sehari-hari.',
    prasyarat: [
      'Kemampuan mengamati masalah nyata di lingkungan rumah dan sekolah.',
      'Keterampilan dasar menggunakan perangkat digital dan mencatat informasi secara runtut.',
    ],
    konsepInti: [
      {
        judul: 'Masalah Sederhana vs Masalah Kompleks (Tabel 1.1 Buku Siswa)',
        uraian:
          'Masalah sederhana memiliki penyebab tunggal dan solusinya dapat langsung dipraktikkan (contoh: printer tidak aktif). Sebaliknya, masalah kompleks melibatkan banyak faktor yang saling berkaitan, banyak kemungkinan solusi, serta memerlukan analisis, uji coba, dan evaluasi (contoh: sistem pencatatan kehadiran atau antrean kantin yang tidak efektif).',
        poinKunci: [
          'Masalah sederhana: langkah langsung, penyebab tunggal, langsung dipraktikkan.',
          'Masalah kompleks: perlu analisis & strategi, banyak penyebab saling terkait, perlu uji coba & evaluasi.',
        ],
      },
      {
        judul: 'Empat Cornerstone (Pilar) Berpikir Komputasional',
        uraian:
          'Berpikir komputasional membantu kita menguraikan masalah besar menjadi langkah sistematis yang dapat dijalankan manusia maupun komputer melalui empat pilar utama.',
        poinKunci: [
          'Dekomposisi: memecah masalah besar/kompleks menjadi bagian-bagian kecil yang lebih mudah ditangani.',
          'Pengenalan Pola (Pattern Recognition): mendeteksi kesamaan, tren, atau keterulangan dalam data/kejadian (misal jam istirahat paling padat).',
          'Abstraksi: menyaring informasi yang benar-benar penting dan mengabaikan detail yang tidak relevan (misal mengabaikan warna meja atau jenis seragam petugas kantin).',
          'Algoritma: merumuskan langkah-langkah solusi yang jelas, logis, dan berurutan.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Menyiapkan Bekal Sekolah (Aktivitas BK-K10-03)',
      skenario:
        'Aktivitas rutin menyiapkan bekal pagi hari dapat dipecah dengan empat pilar berpikir komputasional agar hemat waktu dan praktis:',
      tabelAtauKode:
        'Aktivitas       : Menyiapkan bekal sekolah\nDekomposisi     : Belanja bahan, masak nasi, goreng telur\nPengenalan Pola : Urutan rutin belanja bahan -> masak nasi -> goreng telur\nAbstraksi       : Fokus bahwa bekal harus cepat dan praktis (abaikan merek wajan/warna kotak)\nAlgoritma       : 1. Siapkan bahan malam hari\n                  2. Gunakan lauk sisa yang layak\n                  3. Goreng telur terlebih dahulu',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Berpikir komputasional hanya berguna untuk programer atau ahli komputer.',
        pelurusan:
          'Salah. Sesuai Buku Siswa hlm. 5 & 7, berpikir komputasional adalah keterampilan literasi abad ke-21 yang dipakai di bidang pendidikan, kesehatan, bisnis, hingga ilmu sosial oleh siapa saja.',
      },
      {
        keliru: 'Abstraksi berarti menghilangkan semua detail masalah secara acak.',
        pelurusan:
          'Abstraksi adalah memilah informasi relevan yang memengaruhi solusi dan mengabaikan detail yang tidak berdampak pada masalah utama.',
      },
    ],
    aktivitasBuku: {
      kode: 'BK-K10-01 & BK-K10-02',
      judul: 'Observasi Masalah Kantin Sekolah dengan 4 Pilar CT',
      jenis: 'Kelompok / Simulasi Mandiri',
      instruksi: [
        'Amati situasi antrean di kantin sekolah, catat gejala, perkiraan masalah, dan dampaknya (waktu istirahat habis untuk menunggu).',
        'Identifikasi pola waktu terjadinya antrean terpadat (misal jam istirahat ke-1).',
        'Lakukan abstraksi dengan memilih 3 hal utama perbaikan dan membuang detail tidak relevan (warna meja/seragam).',
        'Susun algoritma solusi berupa urutan langkah perbaikan alur pelayanan.',
      ],
    },
    videoSlides: [
      {
        judul: 'Apa Itu Berpikir Komputasional?',
        narasi:
          'Berpikir komputasional bukan berarti berpikir seperti komputer, melainkan cara berpikir sistematis dan logis seperti ilmuwan komputer untuk memecahkan masalah kompleks.',
        poinVisual: ['Masalah Kompleks -> Banyak Faktor & Saling Terkait', 'Solusi Harus Sistematis, Efisien, Efektif'],
      },
      {
        judul: 'Empat Cornerstone Utama',
        narasi:
          'Ada empat pilar utama: Dekomposisi memecah masalah, Pengenalan Pola mencari kesamaan tren, Abstraksi menyaring info penting, dan Algoritma menyusun langkah berurutan.',
        poinVisual: ['1. Dekomposisi', '2. Pengenalan Pola', '3. Abstraksi', '4. Algoritma'],
      },
      {
        judul: 'Contoh Nyata di Kantin Sekolah',
        narasi:
          'Saat kantin macet, kita tidak langsung menyalahkan siapa pun. Kita pecah proses antre-bayar-ambil, cari pola jam padat, abaikan warna meja, lalu buat SOP antrean baru.',
        poinVisual: ['Pecah: Pesan -> Bayar -> Ambil', 'Pola: Padat pukul 09.45', 'Abstraksi: Fokus alur, bukan warna meja'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Dalam pengamatan kantin sekolah (BK-K10-02), tindakan mengabaikan warna meja dan jenis seragam petugas lalu merangkum masalah utama dalam satu kalimat merupakan penerapan pilar ...',
      opsi: ['Dekomposisi', 'Pengenalan Pola', 'Abstraksi', 'Algoritma'],
      jawabanBenar: 2,
      pembahasan:
        'Abstraksi adalah menyaring informasi inti yang memengaruhi solusi dan menyingkirkan detail yang tidak relevan seperti warna meja atau jenis seragam.',
    },
    penerapanKontekstual:
      'Di SMA Negeri 1 Kersana, pendekatan 4 pilar dapat diterapkan saat merancang jadwal piket kelas, mengatur manajemen sampah organik/anorganik sekolah, atau membagi tugas proyek kelompok.',
    rangkuman: [
      'Masalah kompleks memiliki banyak faktor saling terkait dan butuh analisis serta uji coba.',
      'Empat pilar CT: Dekomposisi (memecah), Pengenalan Pola (mencari kesamaan), Abstraksi (fokus inti), Algoritma (langkah terurut).',
    ],
    tindakLanjut: {
      remedial: 'Ulangi analogi sederhana (menyiapkan bekal/membuat sayur sop) dan coba Game Pilar CT Match.',
      pengayaan: 'Susun peta konsep pengelolaan sampah plastik sekolah berbasis 4 pilar di Portofolio Aktivitas.',
    },
  },

  '1.2.1': {
    iktpId: '1.2.1',
    apersepsi:
      'Ketika nilai ujian tiba-tiba turun atau aplikasi sekolah lambat, reaksi pertama manusia sering kali menyalahkan faktor luar tanpa memeriksa data. Berpikir kritis membantu kita melihat masalah secara objektif.',
    pertanyaanPemantik:
      'Bagaimana cara membedakan dugaan yang mengandung bias pribadi dengan akar masalah yang didukung fakta nyata?',
    tujuan:
      'Menganalisis informasi secara objektif, mengidentifikasi bias, menelusuri akar masalah dengan teknik 5 Whys, serta mengevaluasi solusi secara sistematis.',
    prasyarat: [
      'Memahami empat pilar berpikir komputasional (IKTP 1.1.1).',
      'Mampu membaca studi kasus dan menuliskan hubungan sebab-akibat.',
    ],
    konsepInti: [
      {
        judul: 'Berpikir Kritis & Identifikasi Bias',
        uraian:
          'Berpikir kritis adalah keterampilan abad ke-21 untuk menganalisis informasi secara objektif, mengenali prasangka (bias), dan menimbang berbagai perspektif sebelum mengambil keputusan.',
        poinKunci: [
          'Objektivitas: menilai masalah berdasarkan bukti/data yang dapat diamati, bukan asumsi emosional.',
          'Identifikasi Bias: mewaspadai kesimpulan terburu-buru seperti menyalahkan orang lain tanpa bukti.',
        ],
      },
      {
        judul: 'Teknik 5 Whys (Lima Mengapa) untuk Akar Masalah',
        uraian:
          'Gejala di permukaan sering kali bukan akar masalah. Dengan bertanya "Mengapa?" secara berantai (lazimnya 5 kali), kita menembus gejala menuju penyebab mendasar yang bisa diperbaiki.',
        poinKunci: [
          'Contoh Kantin (BS hlm. 8): Pelayanan lambat -> hanya 1 petugas melayani -> petugas lain di dapur -> belum ada pembagian tugas/SOP -> pengelola belum mendapat pelatihan manajemen pelayanan.',
          'Mengatasi akar masalah (pelatihan & SOP) jauh lebih efektif daripada sekadar memarahi petugas.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Studi Kasus Penurunan Nilai Dela (Aktivitas BK-K10-04)',
      skenario:
        'Nilai Matematika dan Bahasa Inggris Dela turun drastis. Awalnya ia mengira guru terlalu ketat atau soal terlalu sulit (bias). Setelah dianalisis dengan CT & 5 Whys:',
      tabelAtauKode:
        'Dekomposisi    : Penurunan terjadi hanya pada 2 mapel (Matematika & B. Inggris), bukan semua.\nPengenalan Pola: Terjadi setelah ikut ekskul baru + sering tidur larut main ponsel.\nAkar Masalah   : Kurang tidur & manajemen waktu buruk -> cepat lelah -> sulit fokus + lewati latihan soal.\nEvaluasi       : Belajar dengan merasa "sudah paham" tanpa latihan soal tidak efektif.\nPerspektif Lain: Faktor kelelahan fisik, beban jadwal ekskul, serta dukungan keluarga.',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Gejala masalah (misal nilai turun atau antrean panjang) adalah akar masalah.',
        pelurusan:
          'Gejala adalah dampak yang tampak di permukaan; akar masalah adalah penyebab terdalam (seperti belum adanya SOP atau kebiasaan tidur larut).',
      },
      {
        keliru: 'Dalam 5 Whys harus selalu pas 5 pertanyaan, tidak boleh 4 atau 6.',
        pelurusan:
          'Angka 5 adalah panduan praktis untuk menggali cukup dalam hingga ditemukan akar masalah yang dapat ditindaklanjuti.',
      },
    ],
    aktivitasBuku: {
      kode: 'BK-K10-04',
      judul: 'Analisis Kasus Penurunan Nilai Dela',
      jenis: 'Mandiri',
      instruksi: [
        'Identifikasi mata pelajaran yang mengalami penurunan nilai (Dekomposisi).',
        'Temukan perubahan kebiasaan yang bertepatan dengan penurunan nilai (Pengenalan Pola).',
        'Rumuskan akar masalah utama dan evaluasi efektivitas metode belajar Dela.',
        'Tambahkan perspektif faktor luar selain kebiasaan pribadi.',
      ],
    },
    videoSlides: [
      {
        judul: 'Mengapa Masalah Kompleks Butuh Berpikir Kritis?',
        narasi:
          'Tanpa berpikir kritis, kita mudah terjebak bias, misalnya langsung menyalahkan guru atau keadaan tanpa memeriksa data perubahan rutinitas kita.',
        poinVisual: ['Bias: "Soalnya terlalu sulit"', 'Fakta: Tidur larut + lewatkan latihan soal'],
      },
      {
        judul: 'Menemukan Akar Masalah dengan 5 Whys',
        narasi:
          'Teknik 5 Whys menanyakan mengapa berulang kali hingga menemukan akar masalah yang bisa diberi solusi nyata, seperti penyusunan SOP kantin atau jadwal tidur teratur.',
        poinVisual: ['Gejala -> Sebab 1 -> Sebab 2 -> Sebab 3 -> Akar Masalah'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Pada kasus Dela (BK-K10-04), dugaan awalnya bahwa "guru memberi nilai terlalu ketat" tanpa mengecek perubahan jam tidurnya menunjukkan perlunya keterampilan ...',
      opsi: [
        'Menghafal rumus cepat',
        'Mengidentifikasi bias dan menganalisis informasi secara objektif',
        'Menambah jumlah jam bermain ponsel',
        'Mengganti seluruh mata pelajaran',
      ],
      jawabanBenar: 1,
      pembahasan:
        'Berpikir kritis melatih murid mengidentifikasi bias pribadi dan memeriksa fakta objektif (rutinitas ekskul, tidur larut, melewatkan latihan soal).',
    },
    penerapanKontekstual:
      'Sebelum menghadapi PSAS, murid kelas X-3 dan X-4 dapat menerapkan teknik 5 Whys untuk menganalisis materi mana yang skor latihannya paling rendah dan memperbaiki jadwal belajarnya.',
    rangkuman: [
      'Analisis masalah menuntut objektivitas data dan kewaspadaan terhadap bias.',
      'Teknik 5 Whys menelusuri rantai sebab-akibat hingga akar masalah.',
    ],
    tindakLanjut: {
      remedial: 'Lengkapi latihan rantai 5 Whys pada studi kasus antrean kantin di buku catatan.',
      pengayaan: 'Lakukan analisis 5 Whys terhadap persiapan PSAS pribadimu pada menu Portofolio.',
    },
  },

  '1.3.1': {
    iktpId: '1.3.1',
    apersepsi:
      'Setiap pagi kamu memilih antara jalan raya yang lurus tapi sering macet, atau jalan kecil yang sepi namun berbelok-belok. Bagaimana aplikasi peta menyederhanakan peta kota yang rumit untuk memilih rute tercepat?',
    pertanyaanPemantik:
      'Bagaimana mengubah peta jalan raya yang penuh detail visual menjadi model matematika sederhana agar bisa dihitung oleh komputer?',
    tujuan:
      'Merancang simulasi penyelesaian masalah kompleks sehari-hari dengan memodelkan masalah ke bentuk graf dan menerapkan algoritma pencarian rute.',
    prasyarat: [
      'Menguasai empat pilar berpikir komputasional dan analisis faktor masalah (IKTP 1.1.1 & 1.2.1).',
    ],
    konsepInti: [
      {
        judul: 'Abstraksi Model Graf (Node, Edge, Weight)',
        uraian:
          'Untuk mencari rute tercepat, peta dunia nyata disederhanakan menjadi struktur graf berbobot (weighted graph) dengan mengabaikan warna gedung atau jenis pohon.',
        poinKunci: [
          'Node (Titik/Simpul): merepresentasikan rumah, persimpangan jalan, dan sekolah.',
          'Edge (Sisi): merepresentasikan ruas jalan yang menghubungkan dua titik.',
          'Weight (Bobot): nilai jarak (km) atau waktu tempuh (menit) pada suatu sisi.',
        ],
      },
      {
        judul: 'Algoritma Dijkstra, A* (A-Star), dan 6 Langkah Simulasi',
        uraian:
          'Buku Siswa memperkenalkan dua algoritma pencarian jalur terpendek: Dijkstra dan A*, yang dijalankan melalui 6 langkah simulasi terstruktur.',
        poinKunci: [
          'Dijkstra: memeriksa semua kemungkinan rute dari titik awal ke tujuan untuk menemukan bobot total terkecil.',
          'A* (A-Star): mirip Dijkstra tetapi lebih cepat karena menggunakan perkiraan (heuristik) arah menuju tujuan.',
          '6 Langkah Simulasi: (1) Input Lokasi, (2) Kumpulkan Data Jalan, (3) Tentukan Rute Alternatif, (4) Hitung Total Waktu Tempuh, (5) Bandingkan Semua Rute, (6) Tampilkan Hasil.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Perbandingan 3 Jalur ke Sekolah (BS Bab 1 hlm. 18)',
      skenario:
        'Jika terdapat dua jalur dengan waktu tempuh sama (12 menit), faktor stabilitas dan jumlah persimpangan menjadi penentu:',
      tabelAtauKode:
        'Jalur 1: Rumah -> Jalan A -> Sekolah          = 12 menit (1 persimpangan)\nJalur 2: Rumah -> Jalan B -> Sekolah          = 13 menit\nJalur 3: Rumah -> Jalan C -> D -> Sekolah     = 12 menit (2 persimpangan)\nKeputusan Optimal: Jalur 1 dipilih karena waktunya paling cepat DAN jumlah persimpangannya lebih sedikit sehingga risiko keterlambatan lebih rendah.',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Rute dengan jarak kilometer terpendek selalu menjadi rute tercepat.',
        pelurusan:
          'Tidak selalu. Jalan utama bisa lebih pendek jaraknya tetapi memiliki waktu tempuh lebih lama saat jam sibuk atau lampu merah; karena itu bobot graf bisa berupa waktu tempuh.',
      },
      {
        keliru: 'Dijkstra lebih cepat daripada A* pada peta besar.',
        pelurusan:
          'Sesuai Buku Siswa hlm. 17, A* lebih cepat daripada Dijkstra karena A* memperkirakan arah tujuan.',
      },
    ],
    aktivitasBuku: {
      kode: 'BK-K10-05',
      judul: 'Simulasi Menentukan Rute Tercepat dari Rumah ke Sekolah',
      jenis: 'Mandiri (Lab Simulasi Graf)',
      instruksi: [
        'Buka tab Lab Virtual -> Simulasi Graf & Rute Tercepat.',
        'Amati model graf Rumah (R) menuju Sekolah (S) dengan persimpangan A–E.',
        'Aktifkan skenario "Jam Sibuk Pagi" atau "Jalan Banjir" dan bandingkan rute terpilih antara Dijkstra dan A*.',
      ],
    },
    videoSlides: [
      {
        judul: 'Dari Peta Dunia Nyata ke Model Graf',
        narasi:
          'Aplikasi navigasi tidak membaca foto pepohonan di pinggir jalan. Ia menyederhanakan peta menjadi Node untuk persimpangan, Edge untuk jalan, dan Weight untuk waktu tempuh.',
        poinVisual: ['Node = Persimpangan/Lokasi', 'Edge = Ruas Jalan', 'Weight = Waktu/Jarak'],
      },
      {
        judul: 'Dijkstra vs A* (A-Star)',
        narasi:
          'Dijkstra menelusuri jalur dari titik awal ke segala arah hingga menemukan jalur terpendek. A* mempercepat pencarian dengan memperkirakan arah menuju sekolah.',
        poinVisual: ['Dijkstra: Menyeluruh & Akurat', 'A*: Lebih Cepat dengan Arah Tujuan'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Dalam abstraksi peta digital menjadi graf berbobot (BK-K10-05), persimpangan jalan dimodelkan sebagai ..., sedangkan waktu tempuh antarpersimpangan dimodelkan sebagai ...',
      opsi: [
        'Edge; Node',
        'Node; Weight',
        'Weight; Edge',
        'Algoritma; Pola',
      ],
      jawabanBenar: 1,
      pembahasan:
        'Node (titik) mewakili rumah, sekolah, dan persimpangan; Edge (sisi) mewakili ruas jalan; dan Weight (bobot) mewakili jarak atau waktu tempuh.',
    },
    penerapanKontekstual:
      'Konsep graf berbobot tidak hanya dipakai di aplikasi peta, tetapi juga pada pengiriman paket logistik, jaringan internet (routing data), dan penjadwalan transportasi umum.',
    rangkuman: [
      'Abstraksi graf menggunakan Node, Edge, dan Weight.',
      'A* lebih cepat dari Dijkstra karena memperkirakan arah tujuan.',
      'Jika waktu tempuh sama, pilih rute paling stabil dengan persimpangan lebih sedikit.',
    ],
    tindakLanjut: {
      remedial: 'Hitung manual total bobot 3 alternatif jalur pada Lab Graf dengan kondisi normal.',
      pengayaan: 'Bandingkan jumlah simpul yang dikunjungi algoritma Dijkstra vs A* di Lab Graf.',
    },
  },

  '1.3.2': {
    iktpId: '1.3.2',
    apersepsi:
      'Simulasi graf statis hanya bekerja jika kondisi jalan tidak pernah berubah. Padahal di dunia nyata, hujan tiba-tiba turun atau ada kecelakaan mendadak. Di sinilah Kecerdasan Artifisial (KA) memperkaya berpikir komputasional.',
    pertanyaanPemantik:
      'Bagaimana sistem KA mengumpulkan data jalan secara langsung, menyusunnya, mengambil keputusan, lalu belajar dari perjalanan kemarin?',
    tujuan:
      'Mengintegrasikan konsep berpikir komputasional dengan pendekatan Kecerdasan Artifisial melalui empat kategori utama: Perception, Data Representation, Reasoning, dan Learning.',
    prasyarat: [
      'Memahami simulasi graf rute tercepat (IKTP 1.3.1).',
    ],
    konsepInti: [
      {
        judul: 'Empat Kategori Integrasi KA dalam Berpikir Komputasional',
        uraian:
          'Buku Siswa Bab 1 Subbab D menjelaskan empat lapisan kerja sistem KA yang terhubung langsung dengan berpikir komputasional:',
        poinKunci: [
          '1. Perception (Sensory): mengumpulkan data real-time dari lingkungan via GPS perangkat, Google Maps/Waze API, sensor IoT/CCTV lalu lintas, dan data cuaca BMKG.',
          '2. Data Representation: mengorganisasikan data menjadi graf berbobot dinamis (bobot diperbarui tiap 5 menit) serta data waktu berformat time series (misal kepadatan 06.00–08.00 WIB).',
          '3. Reasoning: mengambil keputusan rute terbaik memakai algoritma Dijkstra/A*, rule-based reasoning (hindari rute rawan banjir saat hujan), dan probabilistic reasoning (peluang macet historis).',
          '4. Learning: meningkatkan akurasi seiring waktu memakai Machine Learning (Q-Learning), Deep Learning (LSTM untuk prediksi time series), dan umpan balik waktu tempuh aktual pengguna.',
        ],
      },
      {
        judul: 'Etika & Pemanfaatan KA (Buku Guru hlm. 38–39)',
        uraian:
          'Saat mengintegrasikan KA dalam proyek sosial sekolah (BK-K10-06), data pribadi harus dijaga kerahasiaannya (anonimisasi), sumber fakta harus valid, dan solusi tidak boleh diskriminatif.',
        poinKunci: [
          'Anonimisasi data survei murid sebelum dianalisis.',
          'Waspadai bias data dan validasi keluaran KA sebelum diterapkan.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Kasus Terintegrasi Berangkat Pukul 06.30 WIB (BS hlm. 21)',
      skenario:
        'Alur lengkap 4 tahap KA ketika siswa berangkat ke sekolah pukul 06.30 WIB saat prediksi hujan ringan:',
      tabelAtauKode:
        '1. Perception         : Ambil kepadatan jalan real-time (Maps API) + cuaca hujan ringan (BMKG).\n2. Data Representation: Bangun graf berbobot 3 rute dengan bobot terbaru kecepatan kendaraan.\n3. Reasoning          : Jalankan A* + rule-based reasoning untuk menghindari ruas jalan rawan banjir.\n4. Learning           : Catat waktu tempuh aktual setelah tiba di sekolah untuk melatih prediksi esok.',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Semua sistem pintar otomatis melakukan tahap Learning setiap detik.',
        pelurusan:
          'Rule-based reasoning bekerja berdasarkan aturan tetap ("jika hujan -> hindari jalan rawan banjir"), sedangkan tahap Learning baru terjadi ketika model memperbarui parameternya dari data historis & umpan balik.',
      },
    ],
    aktivitasBuku: {
      kode: 'BK-K10-06',
      judul: 'Integrasi CT dan KA pada Masalah Sekolah',
      jenis: 'Kelompok / Rancangan Proyek Mini',
      instruksi: [
        'Pilih satu dari 5 tema buku: (1) Sampah rumah tangga, (2) Rekomendasi buku perpustakaan, (3) Pengelolaan kegiatan ekskul, (4) Deteksi & cegah perundungan, (5) Hemat air di sekolah.',
        'Petakan kebutuhan Perception (data apa yang dikumpulkan), Data Representation, Reasoning, dan Learning.',
        'Periksa potensi risiko privasi dan cara menjaga anonimitas data warga sekolah.',
      ],
    },
    videoSlides: [
      {
        judul: '4 Lapisan Sistem Cerdas Berbasis CT + KA',
        narasi:
          'Agar aplikasi navigasi atau layanan sekolah menjadi cerdas, berpikir komputasional dipadukan dengan empat tahapan KA: Perception, Data Representation, Reasoning, dan Learning.',
        poinVisual: ['Perception (Sensor/API)', 'Data Representation (Graf/Time Series)', 'Reasoning (A*/Aturan)', 'Learning (Q-Learning/LSTM)'],
      },
      {
        judul: 'Contoh Integrasi pada Prediksi Rute',
        narasi:
          'BMKG dan API lalu lintas masuk pada tahap Perception, graf dinamis di Representation, A* menghindari banjir di Reasoning, dan waktu tempuh aktual dicatat di tahap Learning.',
        poinVisual: ['Input Nyata -> Struktur Data -> Keputusan Logis -> Belajar dari Umpan Balik'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Ketika sistem KA memperbarui bobot graf lalu lintas dalam format time series setiap 5 menit sebelum diproses algoritma A*, tahapan yang sedang berjalan adalah ...',
      opsi: ['Perception', 'Data Representation', 'Reasoning', 'Learning'],
      jawabanBenar: 1,
      pembahasan:
        'Mengorganisasikan data mentah lalu lintas dan waktu menjadi struktur graf berbobot dan format time series termasuk tahap Data Representation.',
    },
    penerapanKontekstual:
      'Konsep 4 tahap ini juga digunakan pada sistem rekomendasi buku perpustakaan sekolah maupun sistem peringatan dini kebocoran air di sekolah.',
    rangkuman: [
      'Perception mengumpulkan data sensor/API/cuaca.',
      'Data Representation menyusun data ke graf dinamis & time series.',
      'Reasoning menentukan keputusan (A*, rule-based, probabilistic).',
      'Learning memperbaiki prediksi lewat data historis (Q-Learning, LSTM) & umpan balik.',
    ],
    tindakLanjut: {
      remedial: 'Cocokkan 4 contoh kasus nyata (CCTV, Time Series, A*, Umpan Balik) pada kuis latihan IKTP 1.3.2.',
      pengayaan: 'Tuliskan rancangan proyek tema BK-K10-06 pilihanmu pada catatan Portofolio.',
    },
  },

  '2.1.1': {
    iktpId: '2.1.1',
    apersepsi:
      'Sebelum menulis satu baris kode pun dalam bahasa Python atau C, seorang pemrogram harus menyusun rencana langkah-langkah logis terlebih dahulu agar program tidak kacau di tengah jalan.',
    pertanyaanPemantik:
      'Mengapa algoritma tidak boleh memiliki langkah yang ambigu atau berjalan tanpa batas akhir?',
    tujuan:
      'Menjelaskan konsep algoritma dasar, karakteristik algoritma yang baik, dan empat bentuk penyajian algoritma secara sistematis.',
    prasyarat: [
      'Memahami penyusunan langkah solusi pada berpikir komputasional (Bab 1).',
    ],
    konsepInti: [
      {
        judul: 'Definisi & Karakteristik Algoritma',
        uraian:
          'Algoritma adalah rangkaian langkah-langkah logis yang disusun secara sistematis untuk menyelesaikan suatu masalah atau mencapai tujuan tertentu.',
        poinKunci: [
          'Memiliki output yang relevan dengan masalah.',
          'Langkah jelas dan tidak ambigu (pasti/terdefinisi baik).',
          'Jumlah langkah terbatas (finite — harus berhenti pada suatu titik).',
          'Dapat dieksekusi secara efektif dan perintah terstruktur.',
        ],
      },
      {
        judul: 'Empat Bentuk Penyajian Algoritma (BS Bab 2 hlm. 34)',
        uraian:
          'Agar mudah dipahami sebelum diterjemahkan menjadi kode program, algoritma disajikan dalam empat format:',
        poinKunci: [
          '1. Uraian Naratif: langkah ditulis menggunakan bahasa sehari-hari yang runtut (contoh AP-K10-01 Langkah Menuju Sekolah).',
          '2. Pseudocode: penulisan algoritma menyerupai struktur kode program namun bebas dari aturan sintaks bahasa pemrograman tertentu, biasanya terdiri dari Judul, Kamus, dan Deskripsi (contoh AP-K10-02).',
          '3. Tabel Input–Proses–Output (IPO): memetakan masukan data, langkah pengolahan, dan keluaran hasil (contoh AP-K10-03 rata-rata 3 mapel).',
          '4. Flowchart (Diagram Alir): representasi visual alur logika memakai simbol-simbol standar.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Pemetaan IPO & Pseudocode Pilihan Jalur ke Sekolah (AP-K10-02 & AP-K10-03)',
      skenario:
        'Tabel IPO untuk menghitung rata-rata 3 mata pelajaran serta bentuk pseudocode kondisi IF-THEN untuk berangkat ke sekolah:',
      tabelAtauKode:
        '=== Tabel IPO Rata-rata 3 Mapel (AP-K10-03) ===\nInput  : nilai_mtk, nilai_bindo, nilai_bing\nProses : rata_rata = (nilai_mtk + nilai_bindo + nilai_bing) / 3\nOutput : Tampilkan nilai rata_rata\n\n=== Pseudocode Pilihan Jalur (AP-K10-02) ===\nIF bangun == "tepat waktu" THEN\n    sarapan dengan tenang; jalan kaki lewat jalan biasa\nELSE\n    IF ada_sepeda == Ya THEN naik sepeda sendiri\n    ELSE berlari\n    END IF\nEND IF',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Algoritma sama dengan bahasa pemrograman (seperti Python atau C).',
        pelurusan:
          'Berbeda! Algoritma adalah rancangan logika langkah penyelesaian masalah yang bersifat independen bahasa, sedangkan bahasa pemrograman adalah alat tulis kode untuk mengeksekusinya di komputer.',
      },
      {
        keliru: 'Algoritma boleh memiliki langkah yang tidak terbatas.',
        pelurusan:
          'Karakteristik wajib algoritma adalah memiliki langkah yang terbatas (finite) agar program selesai dan menghasilkan output.',
      },
    ],
    aktivitasBuku: {
      kode: 'AP-K10-01, AP-K10-02, AP-K10-03',
      judul: 'Dari Narasi ke Pseudocode dan Tabel IPO',
      jenis: 'Kelompok & Mandiri',
      instruksi: [
        'Susun urutan langkah menuju sekolah secara runtut tanpa melompat-lompat (AP-K10-01).',
        'Ubah skenario bangun tepat waktu vs terlambat (sepeda/berlari) ke pseudocode IF-THEN (AP-K10-02).',
        'Bagi kasus rata-rata nilai Matematika, B. Indonesia, dan B. Inggris ke tahap Input-Proses-Output (AP-K10-03).',
      ],
    },
    videoSlides: [
      {
        judul: 'Apa Syarat Algoritma yang Baik?',
        narasi:
          'Sebuah urutan langkah baru disebut algoritma yang baik jika instruksinya jelas tidak bermakna ganda, langkahnya terbatas hingga berhenti, efektif dijalankan, dan menghasilkan output relevan.',
        poinVisual: ['Output Relevan', 'Jelas & Tidak Ambigu', 'Langkah Terbatas', 'Efektif'],
      },
      {
        judul: 'Empat Cara Menulis Algoritma',
        narasi:
          'Kita dapat menuangkan algoritma sebagai uraian naratif, tabel Input-Proses-Output, pseudocode yang mirip kode, atau flowchart berbentuk diagram alir.',
        poinVisual: ['Narasi', 'Tabel IPO', 'Pseudocode', 'Flowchart'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Manakah yang BUKAN termasuk karakteristik algoritma yang benar?',
      opsi: [
        'Memiliki output yang relevan',
        'Langkah yang jelas dan tidak ambigu',
        'Langkah yang tidak terbatas (tanpa henti)',
        'Dapat dieksekusi secara efektif',
      ],
      jawabanBenar: 2,
      pembahasan:
        'Berdasarkan Formatif Awal BS Bab 2 hlm. 32, algoritma harus memiliki langkah yang terbatas agar dapat berakhir dan menghasilkan output.',
    },
    penerapanKontekstual:
      'Memetakan Input-Proses-Output membantu saat membuat kalkulator nilai rapor, sistem kasir toko, atau mesin pencatat kehadiran di sekolah.',
    rangkuman: [
      'Algoritma harus jelas, terbatas, efektif, dan menghasilkan output relevan.',
      'Empat format algoritma: narasi, pseudocode, tabel IPO, dan flowchart.',
    ],
    tindakLanjut: {
      remedial: 'Latih diri mengidentifikasi komponen Input, Proses, dan Output pada 3 kasus harian.',
      pengayaan: 'Tuliskan pseudocode lengkap dengan bagian Kamus untuk menentukan diskon belanja.',
    },
  },

  '2.2.1': {
    iktpId: '2.2.1',
    apersepsi:
      'Ketika alur program sudah memiliki cabang keputusan ("jika nilai >= 60 maka lulus") atau pengulangan ("ulangi dari 1 sampai 10"), teks biasa sering sulit dibaca. Diagram alir (flowchart) membuat alur logika terlihat jelas dalam sekejap.',
    pertanyaanPemantik:
      'Bagaimana cara membedakan simbol untuk menerima masukan data, menghitung rumus, dan mengambil keputusan Ya/Tidak dalam flowchart?',
    tujuan:
      'Memahami tiga jenis logika pemrograman (Sequence, Selection, Iteration/Looping) dan menggambar alur penyelesaian masalah menggunakan simbol standar flowchart.',
    prasyarat: [
      'Mengetahui komponen Input, Proses, Output dan bentuk algoritma dasar (IKTP 2.1.1).',
    ],
    konsepInti: [
      {
        judul: 'Tiga Jenis Logika Pemrograman (BS Bab 2 hlm. 39–42)',
        uraian:
          'Logika pemrograman (dari kata Yunani logos = ilmu) tidak terikat pada satu bahasa tertentu, melainkan terdiri atas tiga struktur dasar:',
        poinKunci: [
          '1. Logika Urutan (Sequence Logic): pernyataan dieksekusi satu per satu dari atas ke bawah tanpa cabang atau ulang (contoh: hitung rata-rata 4 nilai).',
          '2. Logika Seleksi/Percabangan (Selection Logic): membuat keputusan berdasarkan kondisi boolean memakai if, if-else, atau switch-case (contoh: nilaiSiswa >= 60 -> Lulus/Tidak Lulus).',
          '3. Logika Perulangan (Iteration/Looping Logic): mengulang blok instruksi selama kondisi terpenuhi memakai struktur For, While do, atau Repeat Until (contoh: mencetak counter = 1 sampai 10).',
        ],
      },
      {
        judul: 'Simbol Standar Flowchart',
        uraian:
          'Setiap langkah di dalam flowchart memiliki bentuk geometri baku sesuai fungsinya:',
        poinKunci: [
          'Terminator (Oval / Persegi Panjang Sudut Membulat): menandai awal (Start) dan akhir (End) program.',
          'Input / Output (Jajargenjang): menerima masukan data dari pengguna atau menampilkan hasil ke layar.',
          'Proses (Persegi Panjang): melakukan perhitungan atau pemberian nilai variabel (misal counter = counter + 1).',
          'Keputusan / Decision (Belah Ketupat): menguji kondisi yang bercabang dua (Ya / Tidak).',
          'Garis Alir (Panah): menunjukkan arah urutan eksekusi.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Klasifikasi Jenis Kalimat (AP-K10-06) & Loop Counter 1–10',
      skenario:
        'Dalam aktivitas AP-K10-06, kalimat diperiksa bertahap memakai simbol belah ketupat (Decision):',
      tabelAtauKode:
        'Start -> [Jajargenjang] Input kalimat\n  -> <Belah Ketupat> Diakhiri tanda tanya (?) ?\n       |-- Ya    --> [Jajargenjang] Output "Kalimat Tanya" -> End\n       |-- Tidak --> <Belah Ketupat> Ada kata perintah / tanda seru (!) ?\n                       |-- Ya    --> [Jajargenjang] Output "Kalimat Perintah" -> End\n                       |-- Tidak --> [Jajargenjang] Output "Kalimat Berita" -> End',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Simbol persegi panjang dipakai untuk mencetak output atau mengecek kondisi.',
        pelurusan:
          'Keliru. Persegi panjang khusus untuk Proses/pengolahan (seperti rumus matematika). Input/Output menggunakan Jajargenjang, sedangkan pengecekan kondisi menggunakan Belah Ketupat.',
      },
      {
        keliru: 'Pada flowchart perulangan (while), garis panah selalu turun tanpa pernah kembali ke atas.',
        pelurusan:
          'Dalam loop (misal Counter <= 10), setelah mencetak dan menambah counter = counter + 1, panah WAJIB kembali ke atas menuju kondisi belah ketupat untuk dicek ulang.',
      },
    ],
    aktivitasBuku: {
      kode: 'AP-K10-04, AP-K10-05, AP-K10-06',
      judul: 'Menyusun & Menguji Flowchart Interaktif',
      jenis: 'Mandiri / Lab Flowchart',
      instruksi: [
        'Buka Lab Virtual -> Flowchart Interaktif.',
        'Pilih skenario AP-K10-03 (Rata-rata), Kelulusan >= 60, Loop 1–10, atau AP-K10-06 (Jenis Kalimat).',
        'Jalankan fitur "Lacak Langkah" dan amati perubahan nilai variabel pada tiap simbol.',
      ],
    },
    videoSlides: [
      {
        judul: '3 Pilar Logika Pemrograman',
        narasi:
          'Semua program kompleks dibangun dari kombinasi 3 logika sederhana: Urutan (Sequence), Percabangan (Selection), dan Perulangan (Iteration).',
        poinVisual: ['Sequence: Jalan Lurus', 'Selection: Memilih Cabang Ya/Tidak', 'Iteration: Mengulang Hingga Batas'],
      },
      {
        judul: 'Membaca Simbol Flowchart dengan Tepat',
        narasi:
          'Ingat empat simbol wajib: Kapsul untuk Start/End, Jajargenjang untuk Input/Output, Persegi Panjang untuk Proses, dan Belah Ketupat untuk Keputusan kondisi.',
        poinVisual: ['Start/End = Kapsul', 'Input/Output = Jajargenjang', 'Proses = Persegi Panjang', 'Kondisi = Belah Ketupat'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Berdasarkan Uji Kompetensi Bab 2 no. 2, simbol persegi panjang dalam flowchart berfungsi untuk ...',
      opsi: [
        'Menandakan dimulainya program',
        'Input / output data',
        'Proses pengolahan atau perhitungan',
        'Pengecekan kondisi Ya/Tidak',
      ],
      jawabanBenar: 2,
      pembahasan:
        'Persegi panjang merepresentasikan proses (seperti menghitung rata-rata atau menambah counter), sedangkan Start/End memakai terminator dan kondisi memakai belah ketupat.',
    },
    penerapanKontekstual:
      'Flowchart digunakan tim pengembang aplikasi perbankan, kasir minimarket, hingga sistem pendaftaran siswa baru agar bebas cacat alur sebelum dikoding.',
    rangkuman: [
      'Tiga logika pemrograman: Sequence, Selection (if/switch), dan Iteration (For/While/Repeat Until).',
      'Simbol standar flowchart memisahkan awal/akhir, I/O, proses, dan percabangan kondisi.',
    ],
    tindakLanjut: {
      remedial: 'Gunakan mode Susun Blok di Lab Flowchart untuk melatih penempatan simbol yang benar.',
      pengayaan: 'Buat alur flowchart untuk sistem diskon toko 10% pada belanja di atas Rp100.000 (Uji Kompetensi B.1).',
    },
  },

  '2.3.1': {
    iktpId: '2.3.1',
    apersepsi:
      'Dalam dunia nyata, keputusan jarang hanya bergantung pada satu syarat. Misalnya, kelulusan siswa bisa dipengaruhi oleh nilai akhir sekaligus persentase kehadiran, atau diagnosa demam bergantung pada suhu, batuk, dan sakit kepala.',
    pertanyaanPemantik:
      'Bagaimana menyusun aturan bertingkat agar program tidak salah mengambil keputusan saat ada syarat pengecualian?',
    tujuan:
      'Memahami struktur data Array dan menuliskan/menelusuri program pengondisian bertingkat (nested if), algoritma rule-based, serta pengenalan algoritma Machine Learning.',
    prasyarat: [
      'Memahami percabangan if-else tunggal dan simbol flowchart (IKTP 2.2.1).',
    ],
    konsepInti: [
      {
        judul: 'Struktur Data Array & Indeks Nol',
        uraian:
          'Array menyimpan sekumpulan nilai bertipe data sama dalam satu variabel. Setiap elemen memiliki posisi unik bernama indeks yang umumnya dimulai dari 0.',
        poinKunci: [
          'Jika A = [10, 2, 30, 4], maka elemen pertama A[0] = 10, A[1] = 2, A[2] = 30, dan A[3] = 4.',
          'Catatan Koreksi Buku (BS hlm. 46): Pada buku cetak tertulis A[3]=30 dan A[4]=4 serta Jumlah=A[1]+A[4]=2+4=6; secara konsep pemrograman indeks dimulai dari 0 sehingga indeks terakhir array 4 elemen adalah 3 (A[2]=30, A[3]=4).',
        ],
      },
      {
        judul: 'Pengondisian Bertingkat (Nested If) & Rule-Based',
        uraian:
          'Nested if menempatkan blok if di dalam blok if atau else lain untuk menangani keputusan majemuk. Konsep ini menjadi dasar Algoritma Rule-Based pada KA awal.',
        poinKunci: [
          'Contoh Predikat Nilai (BS hlm. 47): >=90 "A", >=75 "B", >=60 "C", selainnya "D".',
          'Contoh Kelulusan AP-K10-07: lulus jika (nilai >= 75 dan kehadiran >= 80%) ATAU (nilai 70–74 dan kehadiran > 90%).',
          'Contoh Rule-Based DiagnosaKesehatan (BS hlm. 57–58): memeriksa suhu > 37.5, lalu batuk, lalu sakit kepala.',
        ],
      },
      {
        judul: 'Pengenalan 4 Algoritma Machine Learning (BS hlm. 58–71)',
        uraian:
          'Selain aturan manual (rule-based), KA menggunakan algoritma pembelajaran mesin dari data:',
        poinKunci: [
          'Decision Tree: struktur pohon berisi Root Node (pertanyaan pertama), Decision Node (pertanyaan lanjutan), dan Leaf Node (keputusan akhir, misal klasifikasi hewan).',
          'Linear Regression: memprediksi nilai kontinu Y dari X memakai garis Y = a + bX (b = slope, a = intercept), contoh prediksi berat badan dari tinggi badan.',
          'K-Means Clustering: mengelompokkan data ke K klaster berdasarkan jarak terdekat (rumus Pythagoras) terhadap titik pusat (sentroid) hingga sentroid tidak berubah.',
          'Naive Bayes: mengklasifikasikan data berdasarkan probabilitas awal (prior) dan probabilitas bersyarat (conditional probability P(A|B)), contoh klasifikasi buah Apel/Jeruk/Anggur.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Aturan Kelulusan Bertingkat (Aktivitas AP-K10-07)',
      skenario:
        'Siswa dengan nilai 72 (di antara 70–74) tetap dapat lulus apabila kehadirannya di atas 90%:',
      tabelAtauKode:
        'if nilai >= 75 and kehadiran >= 80:\n    status = "Lulus"\nelif 70 <= nilai <= 74 and kehadiran > 90:\n    status = "Lulus (Pertimbangan Kehadiran > 90%)"\nelse:\n    status = "Tidak Lulus"',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Indeks elemen pertama pada array selalu dimulai dari angka 1.',
        pelurusan:
          'Dalam mayoritas bahasa pemrograman (C, Python, Java) dan contoh BS hlm. 45, indeks array dimulai dari 0.',
      },
      {
        keliru: 'Dalam K-Means Clustering, iterasi berhenti setelah pengelompokan pertama saja.',
        pelurusan:
          'Langkah diulang (hitung sentroid baru lalu kelompokkan ulang) hingga pusat sentroid tidak berubah lagi.',
      },
    ],
    aktivitasBuku: {
      kode: 'AP-K10-07',
      judul: 'Simulasi Nested If Kelulusan & Eksperimen ML Dasar',
      jenis: 'Mandiri / Lab Virtual',
      instruksi: [
        'Uji beberapa kombinasi nilai & kehadiran (misal nilai=72, hadir=95% vs nilai=80, hadir=75%) pada Playground & Flowchart.',
        'Buka Lab Virtual -> Cari, Urut & ML untuk mencoba kalkulator Regresi Linear (tinggi -> berat badan) dan Klasifikasi Buah Naive Bayes.',
      ],
    },
    videoSlides: [
      {
        judul: 'Cara Kerja Nested If',
        narasi:
          'Nested if memeriksa kondisi lapis pertama. Jika syarat luar terpenuhi (atau masuk blok else), program baru memeriksa syarat di lapisan dalam.',
        poinVisual: ['Syarat 1 (Luar) -> Benar -> Cek Syarat 2 (Dalam)', 'Dipakai di Sistem Kelulusan & Rule-Based'],
      },
      {
        judul: 'Dari Rule-Based ke Machine Learning',
        narasi:
          'Rule-based menulis aturan manual, sedangkan Decision Tree, Linear Regression, K-Means, dan Naive Bayes membantu komputer membuat prediksi dan pengelompokan dari data.',
        poinVisual: ['Decision Tree (Root/Decision/Leaf)', 'Linear Regression (Y = a + bX)', 'K-Means (Sentroid)', 'Naive Bayes (Probabilitas)'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Berdasarkan ketentuan AP-K10-07, seorang siswa memperoleh nilai akhir 73 dengan persentase kehadiran 92%. Hasil keputusan algoritma nested if adalah ...',
      opsi: [
        'Tidak Lulus karena nilai di bawah 75',
        'Lulus karena nilai 70–74 dan kehadiran di atas 90%',
        'Tidak Lulus karena kehadiran belum 100%',
        'Program mengalami syntax error',
      ],
      jawabanBenar: 1,
      pembahasan:
        'Sesuai aturan c pada AP-K10-07, jika nilai antara 70–74 dan kehadiran di atas 90%, peserta didik tetap dinyatakan lulus.',
    },
    penerapanKontekstual:
      'Nested if digunakan pada seleksi beasiswa (cek nilai + prestasi + penghasilan), sedangkan Regresi Linear & K-Means digunakan dalam analitik penjualan dan pengelompokan minat belajar.',
    rangkuman: [
      'Indeks array dimulai dari 0.',
      'Nested if dan rule-based menangani keputusan bertingkat dengan banyak syarat.',
      '4 algoritma ML dasar: Decision Tree, Linear Regression, K-Means, Naive Bayes.',
    ],
    tindakLanjut: {
      remedial: 'Buat tabel kebenaran 4 skenario uji untuk aturan kelulusan AP-K10-07.',
      pengayaan: 'Hitung manual probabilitas buah Baru (Besar, Manis) memakai tabel Naive Bayes BS hlm. 70.',
    },
  },

  '2.3.2': {
    iktpId: '2.3.2',
    apersepsi:
      'Pernahkah kamu mencetak tabel perkalian baris dan kolom, atau mencari satu nama di daftar absen yang berisi ratusan siswa? Cara kita mengulang proses dan memilih algoritma pencarian/pengurutan sangat menentukan kecepatan program.',
    pertanyaanPemantik:
      'Mengapa pada 100 data terurut, Binary Search maksimal hanya butuh sekitar 7 kali loop, sedangkan Sequential Search bisa mencapai 100 kali?',
    tujuan:
      'Menggunakan perulangan bersarang (nested loop) serta membandingkan cara kerja dan efisiensi algoritma pencarian (Sequential vs Binary Search) dan pengurutan (Selection vs Insertion Sort).',
    prasyarat: [
      'Memahami struktur perulangan dasar dan array (IKTP 2.2.1 & 2.3.1).',
    ],
    konsepInti: [
      {
        judul: 'Pengulangan Bersarang (Nested Loop)',
        uraian:
          'Satu loop di dalam loop lainnya. Setiap kali loop luar berjalan 1 iterasi, loop dalam akan menyelesaikan seluruh putarannya terlebih dahulu.',
        poinKunci: [
          'Total eksekusi blok terdalam = jumlah iterasi loop luar × jumlah iterasi loop dalam.',
          'Contoh BS hlm. 49: for i = 1 to 3 dengan for j = 1 to 5 mencetak 3 × 5 = 15 angka perkalian.',
          'Contoh Uji Kompetensi hlm. 96: for i in range(3): for j in range(2): print("Loop") mencetak 3 × 2 = 6 kali.',
        ],
      },
      {
        judul: 'Algoritma Pencarian: Sequential Search vs Binary Search (Tabel 2.1)',
        uraian:
          'Keduanya mencari posisi indeks elemen x dalam array (mengembalikan -1 jika tidak ketemu).',
        poinKunci: [
          'Sequential/Linear Search: memeriksa satu per satu dari indeks 0 sampai akhir. Tidak perlu terurut. Untuk 100 data, maksimal 100 perbandingan.',
          'Binary Search: membagi array menjadi dua berulang kali dan mengecek elemen tengah (tengah = (awal + akhir) div 2). WAJIB terurut terlebih dahulu. Untuk 100 data, maksimal cukup 7 kali loop.',
          'Catatan Koreksi Buku (BS hlm. 51): Pada contoh pseudocode Binary Search di buku cetak tertulis judul "Algoritma SequentialSearch" dan array [1, 5, 10, 7, 15] belum terurut. Secara konsep benar (hlm. 51 & 53), data Binary Search HARUS diurutkan terlebih dahulu menjadi [1, 5, 7, 10, 15].',
        ],
      },
      {
        judul: 'Algoritma Pengurutan: Selection Sort vs Insertion Sort (Tabel 2.2)',
        uraian:
          'Mengurutkan data adalah prasyarat penting sebelum melakukan Binary Search.',
        poinKunci: [
          'Selection Sort: mencari elemen terkecil (atau terbesar) dari bagian yang belum terurut lalu menukarnya ke posisi depan. Jumlah pertukaran lebih sedikit.',
          'Insertion Sort: bekerja seperti menyusun kartu di tangan — mengambil elemen berikutnya, membandingkan ke belakang, menggeser elemen lebih besar ke kanan, lalu menyisipkan ke posisi tepat. Pergeseran lebih banyak.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Jejak Selection Sort vs Insertion Sort & Dataset AP-K10-08',
      skenario:
        'Array BS hlm. 53: [6, 3, 8, 5, 2] dengan Selection Sort:',
      tabelAtauKode:
        'Awal       : [6, 3, 8, 5, 2]\nLangkah 1  : Terkecil 2 -> tukar posisi 0 -> [2, 3, 8, 5, 6]\nLangkah 2  : Terkecil 3 -> tetap di posisi 1 -> [2, 3, 8, 5, 6]\nLangkah 3  : Terkecil 5 -> tukar posisi 2 -> [2, 3, 5, 8, 6]\nLangkah 4  : Terkecil 6 -> tukar posisi 3 -> [2, 3, 5, 6, 8]\n\nKasus AP-K10-08: Jika [15, 25, 13, 5, 30, 40, 7] diubah menjadi [1, 25, 13, 5, 2, 40, 7],\nurutan langkah pertukaran sebelumnya TIDAK bisa langsung diterapkan karena nilai minimum di indeks 0 sudah berubah (1 sudah paling kecil)!',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Binary Search bisa langsung dipakai pada array acak tanpa diurutkan.',
        pelurusan:
          'Salah. Binary Search membuang separuh ruang pencarian dengan asumsi nilai di kiri lebih kecil dan di kanan lebih besar; jika acak, pencarian akan meleset.',
      },
      {
        keliru: 'Pada nested loop for i in range(3): for j in range(2): perintah di dalam dijalankan 3 + 2 = 5 kali.',
        pelurusan:
          'Salah. Jumlah eksekusi adalah perkaliannya (3 × 2 = 6 kali), bukan penjumlahan.',
      },
    ],
    aktivitasBuku: {
      kode: 'AP-K10-08',
      judul: 'Visualizer Searching & Sorting Data Array',
      jenis: 'Berpasangan / Lab Virtual',
      instruksi: [
        'Buka Lab Virtual -> Lab Algoritma Cari, Urut & ML.',
        'Masukkan array AP-K10-08: 15, 25, 13, 5, 30, 40, 7 lalu jalankan Selection Sort dan Insertion Sort step-by-step.',
        'Ubah elemen menjadi 1, 25, 13, 5, 2, 40, 7 dan amati mengapa langkah pertukarannya berubah.',
        'Bandingkan jumlah langkah Sequential Search vs Binary Search pada array terurut.',
      ],
    },
    videoSlides: [
      {
        judul: 'Memahami Nested Loop',
        narasi:
          'Bayangkan jarum jam: jarum menit (loop dalam) harus berputar penuh sebelum jarum jam (loop luar) bergeser 1 langkah. Itulah sebabnya total eksekusi adalah hasil kali keduanya.',
        poinVisual: ['i = 0 -> j berjalan 0, 1', 'i = 1 -> j berjalan 0, 1', 'i = 2 -> j berjalan 0, 1 (Total 6x)'],
      },
      {
        judul: 'Sequential vs Binary Search & Selection vs Insertion Sort',
        narasi:
          'Sequential memeriksa satu per satu tanpa syarat urut. Binary Search membelah dua data terurut sehingga untuk 100 data hanya butuh maksimal 7 langkah. Selection Sort memilih yang terkecil dan menukar, sedangkan Insertion Sort menyisipkan seperti kartu.',
        poinVisual: ['100 data: Linear (100x) vs Binary (7x)', 'Selection (Tukar Sedikit) vs Insertion (Sisip & Geser)'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Jika terdapat 100 data yang sudah diurutkan secara menaik, jumlah perulangan maksimal yang dibutuhkan oleh Binary Search adalah ...',
      opsi: ['100 kali', '50 kali', '14 kali', '7 kali'],
      jawabanBenar: 3,
      pembahasan:
        'Sesuai Tabel 2.1 BS hlm. 53, karena ruang pencarian selalu dibagi dua setiap iterasi (2^7 = 128 >= 100), Binary Search cukup maksimal 7 kali loop.',
    },
    penerapanKontekstual:
      'Nested loop dipakai untuk mengolah tabel nilai siswa atau citra piksel, sementara Binary Search mempercepat pencarian kontak atau katalog buku digital.',
    rangkuman: [
      'Total eksekusi nested loop = iterasi luar × iterasi dalam.',
      'Binary Search wajib data terurut dan jauh lebih cepat (maks 7 langkah untuk 100 data).',
      'Selection Sort menukar elemen terkecil ke depan; Insertion Sort menyisipkan elemen ke posisi tepat.',
    ],
    tindakLanjut: {
      remedial: 'Uji array [6, 3, 8, 5, 2] di Lab Virtual mode Step-by-Step hingga memahami tiap pertukaran.',
      pengayaan: 'Mainkan Game Tebak Kompleksitas Cari & Urut hingga meraih skor di atas 80.',
    },
  },

  '2.4.1': {
    iktpId: '2.4.1',
    apersepsi:
      'Saat beralih dari menyusun blok visual (Scratch/Blockly) ke menulis kode berbasis teks (Python, C, Java), munculnya pesan eror adalah hal yang sangat wajar. Bahkan pemrogram berpengalaman pun mengalaminya setiap hari.',
    pertanyaanPemantik:
      'Mengapa ada program yang ditolak sebelum berjalan, ada yang mendadak berhenti di tengah jalan, dan ada pula yang berjalan lancar tetapi hasilnya keliru?',
    tujuan:
      'Memahami alur pemrograman tekstual, perbedaan sintaks dasar C, Python, dan Java, serta melakukan analisis kesalahan (debugging) untuk memperbaiki kode eror dan menjelaskan penyebabnya.',
    prasyarat: [
      'Memahami logika algoritma dan perbedaan pemrograman blok vs teks (IKTP 2.1.1–2.3.2).',
    ],
    konsepInti: [
      {
        judul: 'Pemrograman Tekstual & Alur Eksekusi (BS hlm. 71–74)',
        uraian:
          'Berbeda dengan pemrograman visual (Scratch, Blockly, MIT App), pemrograman tekstual (C, Python, Java) mengetikkan instruksi manual dengan aturan sintaks ketat melalui editor atau tool daring seperti OnlineGDB dan Google Colab.',
        poinKunci: [
          'Tahapan: Source Code (Tekstual) -> Compiler/Interpreter (cek sintaks & terjemahkan ke kode mesin) -> Execute -> Output.',
          'Bahasa C: butuh #include <stdio.h>, fungsi int main() { ... }, printf(...), return 0;, komentar // atau /* */, pernyataan diakhiri titik koma (;), case-sensitive.',
          'Bahasa Python: tidak butuh fungsi main(), output pakai print(...), input pakai input(), komentar pakai #, tidak wajib titik koma (;), case-sensitive. (Catatan koreksi buku hlm. 76: contoh Python di kotak atas tertulis printf("Halo, dunia!\\n"); padahal di Python fungsi yang benar adalah print("Halo, dunia!")).',
          'Bahasa Java: kode berada di dalam public class NamaKelas (sama dengan nama fail .java), butuh public static void main(String[] args), output System.out.println(...), case-sensitive. (Catatan koreksi buku hlm. 78: poin e tertulis tidak wajib titik koma, padahal di Java pernyataan wajib diakhiri titik koma ; seperti contoh di hlm. 89).',
        ],
      },
      {
        judul: 'Tiga Jenis Kesalahan (Bug) & 4 Langkah Debugging (BS hlm. 89–93)',
        uraian:
          'Debugging adalah proses mencari, menemukan, dan memperbaiki kesalahan kode agar berjalan sesuai tujuan.',
        poinKunci: [
          '1. Syntax Error: melanggar tata bahasa pemrograman; langsung ditolak compiler/interpreter (contoh: lupa titik koma di Java/C, salah ketik pint() alih-alih print() di Python, atau memanggil print() di bahasa C).',
          '2. Logic Error: program berjalan tanpa pesan eror, tetapi hasilnya salah (contoh: berniat menjumlahkan a + b namun tertulis hasil = a - b).',
          '3. Runtime Error: terjadi saat program sedang dijalankan (contoh: pembagian dengan nol a / 0 di C menyebabkan Division by zero, atau menjumlahkan string + int atau membandingkan str >= int pada input() tanpa int() di Python menyebabkan TypeError).',
          '4 Langkah Debugging: (a) Baca pesan error & nomor baris, (b) Tambahkan output sementara (print debugging), (c) Gunakan debugger tools / breakpoint, (d) Periksa kode dengan saksama.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Debugging F-String Python (Aktivitas AP-K10-10) & Input Kondisi',
      skenario:
        'Perhatikan dua contoh bug klasik dari Buku Siswa hlm. 92 & 94:',
      tabelAtauKode:
        '# Kasus 1 (AP-K10-10) — Bug f-string:\nusia = int(input("Masukkan usia anda: "))\nprint(f"Usia anda adalah {} tahun", usia)  # SALAH: {} kosong & argumen koma\n# Perbaikan:\nprint(f"Usia anda adalah {usia} tahun")\n\n# Kasus 2 (BS hlm. 92) — TypeError str >= int:\nnilai = input("Masukkan nilai ujian: ")    # SALAH: input() bertipe string\nif nilai >= 75: ...\n# Perbaikan:\nnilai = int(input("Masukkan nilai ujian: "))',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Jika program berhasil dijalankan tanpa pesan error merah, berarti program pasti bebas bug.',
        pelurusan:
          'Tidak! Logic error (seperti salah rumus a - b padahal maunya penjumlahan a + b) tidak memunculkan pesan error dari compiler/interpreter, tetapi menghasilkan output yang keliru.',
      },
      {
        keliru: 'Hasil fungsi input() di Python otomatis berupa angka jika pengguna mengetikkan angka.',
        pelurusan:
          'input() di Python selalu menghasilkan string (str). Harus dikonversi dengan int() atau float() sebelum dipakai dalam operasi hitung atau perbandingan numerik.',
      },
    ],
    aktivitasBuku: {
      kode: 'AP-K10-10 & AP-K10-11',
      judul: 'Menemukan & Memperbaiki Bug di Playground Debugging',
      jenis: 'Mandiri & Berpasangan',
      instruksi: [
        'Buka Lab Virtual -> Playground Kode & Debugging.',
        'Muat tantangan AP-K10-10, amati pesan error yang muncul, lalu perbaiki sintaks f-string.',
        'Selesaikan juga tantangan TypeError konversi int(), Logic Error penjumlahan, dan kasus scanf("%d", &umur) pada C.',
      ],
    },
    videoSlides: [
      {
        judul: 'Alur Pemrograman Teks & Perbandingan C, Python, Java',
        narasi:
          'Kode sumber (source code) diterjemahkan oleh compiler atau interpreter menjadi instruksi mesin untuk dieksekusi. Python ringkas tanpa main(), sedangkan C dan Java memiliki struktur fungsi utama dan titik koma.',
        poinVisual: ['Source Code -> Compiler -> Execute -> Output', 'C: printf() | Python: print() | Java: System.out.println()'],
      },
      {
        judul: 'Kenali 3 Jenis Error Saat Debugging',
        narasi:
          'Syntax Error langsung ditolak karena salah tulis tata bahasa. Runtime Error muncul saat program berjalan seperti bagi nol atau TypeError. Logic Error paling licin karena program jalan tapi hasilnya keliru.',
        poinVisual: ['Syntax Error: Salah Aturan Tulis', 'Runtime Error: Gagal Saat Jalan', 'Logic Error: Jalan Tapi Hasil Salah'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Kode Python: nilai = input("Nilai: ") diikuti if nilai >= 75: menimbulkan TypeError saat dijalankan. Penyebab dan perbaikan yang tepat adalah ...',
      opsi: [
        'Salah ketik print; ganti menjadi printf',
        'input() menghasilkan string sehingga tidak bisa dibandingkan >= 75; ubah menjadi int(input(...))',
        'Kurang titik koma di akhir baris if; tambahkan ;',
        'Kurang fungsi int main(); tambahkan main()',
      ],
      jawabanBenar: 1,
      pembahasan:
        'Sesuai BS hlm. 92–93, input() menghasilkan tipe str sehingga perbandingan str >= int memicu TypeError. Perbaikannya membungkus input() dengan int().',
    },
    penerapanKontekstual:
      'Keterampilan membaca traceback dan melakukan print debugging sangat penting saat mengembangkan program di Google Colab, OnlineGDB, maupun proyek web nyata.',
    rangkuman: [
      'C, Python, dan Java semuanya bersifat case-sensitive dan melarang spasi/angka di awal nama variabel.',
      'Tiga jenis error: Syntax Error, Logic Error, dan Runtime Error.',
      'Selalu baca baris & pesan error untuk menemukan penyebab sebelum memperbaiki kode.',
    ],
    tindakLanjut: {
      remedial: 'Ulangi 4 latihan identifikasi jenis error pada Game Debug Rush.',
      pengayaan: 'Buat 1 program kecil dengan 2 kesalahan tersembunyi lalu uji kemampuan teman menganalisisnya (model AP-K10-11).',
    },
  },

  '2.4.2': {
    iktpId: '2.4.2',
    apersepsi:
      'Program yang benar-benar interaktif seperti mesin ATM, kalkulator kasir, atau chatbot sekolah tidak berhenti setelah satu kali tanya. Ia terus mengulang mendengarkan perintah hingga pengguna memilih keluar.',
    pertanyaanPemantik:
      'Bagaimana cara menggabungkan perulangan while True dengan percabangan if-elif-else agar program bisa melayani banyak perintah lalu berhenti saat diminta?',
    tujuan:
      'Menggabungkan struktur pengondisian dan perulangan dalam pemrograman berbasis teks untuk menyelesaikan permasalahan kontekstual.',
    prasyarat: [
      'Menguasai sintaks dasar Python dan struktur nested if serta loop (IKTP 2.3.1, 2.3.2, 2.4.1).',
    ],
    konsepInti: [
      {
        judul: 'Percabangan Majemuk if-elif-else dalam Python (BS hlm. 78–82 & 99–100)',
        uraian:
          'Python menggunakan kata kunci if, elif, dan else dengan indentasi (spasi menjorok ke dalam) sebagai penanda blok kode.',
        poinKunci: [
          'Contoh AP-K10-09 (1): Membandingkan panjang == lebar untuk menentukan "Sama sisi" atau "Persegi panjang".',
          'Contoh AP-K10-09 (2): Menghitung tahun lahir = 2025 - umur dan mencetak dengan penggabungan string atau .format().',
          'Contoh Pengayaan Klinik (Tabel 2.7): Mengelompokkan usia menjadi Bayi (0–1), Balita (2–5), Anak-anak (6–12), Remaja (13–17), Dewasa (18–59), dan Lansia (>=60).',
        ],
      },
      {
        judul: 'Gabungan Loop & Kondisi: Chatbot Asisten Sekolah (AP-K10-12)',
        uraian:
          'Chatbot sederhana pada Buku Siswa hlm. 101 memadukan perulangan while True dengan percabangan if-elif-else untuk memeriksa kata kunci masukan pengguna.',
        poinKunci: [
          'while True: membuat program terus aktif menunggu pertanyaan berikutnya.',
          '.lower(): mengubah masukan pengguna menjadi huruf kecil agar pencocokan kata kunci tidak gagal karena huruf kapital.',
          'Operator keanggotaan "in": memeriksa apakah kata kunci (misal "jadwal", "guru", "istirahat", "keluar") ada di dalam kalimat pertanyaan.',
          'break: menghentikan perulangan while True secara bersih saat pengguna mengetikkan "keluar".',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Kode Chatbot Asisten Sekolah (BS Bab 2 hlm. 101)',
      skenario:
        'Salin dan uji kode berikut langsung di Lab Playground Kode Interaktif:',
      tabelAtauKode:
        'print("Halo! Saya Bot Asisten Sekolah.")\nwhile True:\n    pertanyaan = input("Kamu: ").lower()\n    if "jadwal" in pertanyaan:\n        print("Bot: Jadwal pelajaran hari ini bisa dilihat di papan pengumuman.")\n    elif "guru" in pertanyaan:\n        print("Bot: Guru pengampu Matematika adalah Ibu Rina.")\n    elif "istirahat" in pertanyaan:\n        print("Bot: Waktu istirahat dimulai pukul 10.15 selama 15 menit.")\n    elif "hai" in pertanyaan or "halo" in pertanyaan:\n        print("Bot: Hai juga! Ada yang bisa saya bantu?")\n    elif "keluar" in pertanyaan:\n        print("Bot: Terima kasih, sampai jumpa!")\n        break\n    else:\n        print("Bot: Maaf, saya belum mengerti pertanyaan itu.")',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Chatbot berbasis kata kunci (if-elif-else) sudah menggunakan kecerdasan artifisial generatif yang memahami konteks bebas.',
        pelurusan:
          'Sesuai catatan Buku Siswa hlm. 101, chatbot sederhana ini belum menggunakan KA canggih, melainkan aturan pencocokan kata kunci statis.',
      },
      {
        keliru: 'Dalam Python, blok kode di dalam if atau while ditandai dengan kurung kurawal { ... }.',
        pelurusan:
          'Kurung kurawal untuk blok kode dipakai di C dan Java. Python menggunakan titik dua (:) dan indentasi yang konsisten.',
      },
    ],
    aktivitasBuku: {
      kode: 'AP-K10-09 & AP-K10-12',
      judul: 'Praktik Coding Playground: Chatbot & Kategori Usia',
      jenis: 'Mandiri / Playground Kode',
      instruksi: [
        'Buka Lab Virtual -> Playground Kode & Debugging.',
        'Jalankan preset "Chatbot Asisten Sekolah (AP-K10-12)" dan uji masukkan kata: Halo, Siapa nama gurumu?, Kapan waktu istirahat?, Keluar.',
        'Tambahkan satu cabang elif baru untuk menjawab pertanyaan tentang "kepala sekolah" atau "lokasi kelas"!',
      ],
    },
    videoSlides: [
      {
        judul: 'Anatomi Gabungan Loop + Kondisi',
        narasi:
          'Dengan meletakkan if-elif-else di dalam while True, program mampu merespons berulang kali sampai kondisi break terpenuhi.',
        poinVisual: ['while True -> Terima Input -> Cek Kata Kunci (if/elif) -> break jika "keluar"'],
      },
      {
        judul: 'Pentingnya .lower() dan Indentasi',
        narasi:
          'Metode .lower() memastikan "Halo", "HALO", dan "halo" dikenali sama, sedangkan indentasi menentukan baris mana yang berada di dalam loop atau kondisi.',
        poinVisual: ['"Halo".lower() == "halo"', 'Titik dua (:) + 4 spasi indentasi'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Pada program Chatbot Asisten Sekolah (AP-K10-12), fungsi perintah break di dalam blok elif "keluar" in pertanyaan: adalah ...',
      opsi: [
        'Menghapus seluruh isi variabel pertanyaan',
        'Mengubah huruf kapital menjadi huruf kecil',
        'Menghentikan perulangan while True agar program selesai',
        'Mengulangi pertanyaan sebelumnya satu kali lagi',
      ],
      jawabanBenar: 2,
      pembahasan:
        'Tanpa break, loop while True akan berjalan terus tanpa henti. Perintah break keluar dari loop setelah pesan perpisahan dicetak.',
    },
    penerapanKontekstual:
      'Pola loop + kondisi dipakai pada menu layanan pelanggan otomatis sekolah, sistem kasir berulang, hingga pengisian nilai banyak siswa sekaligus.',
    rangkuman: [
      'Python memakai titik dua (:) dan indentasi untuk blok if-elif-else dan while/for.',
      'Gabungan while True, .lower(), if-elif-else, dan break membentuk program interaktif berulang.',
    ],
    tindakLanjut: {
      remedial: 'Uji contoh kategori usia pasien dan bidang persegi panjang di Playground.',
      pengayaan: 'Modifikasi chatbot sekolah agar dapat menghitung rata-rata 3 nilai ketika pengguna mengetik "hitung nilai".',
    },
  },

  '2.5.1': {
    iktpId: '2.5.1',
    apersepsi:
      'Menjelang Penilaian Sumatif Akhir Semester (PSAS), kamu perlu memadukan seluruh keterampilan Bab 1 dan Bab 2: membaca flowchart, membandingkan efisiensi algoritma, memetakan Input-Proses-Output dalam Python/C, dan menuntaskan debugging.',
    pertanyaanPemantik:
      'Kesalahan kecil apa saja yang sering menjebak siswa pada soal uji kompetensi bahasa C, Python, dan pembacaan flowchart?',
    tujuan:
      'Memperbaiki kode eror serta menjelaskan penyebabnya, membandingkan algoritma, dan melakukan refleksi kesiapan belajar sebelum PSAS.',
    prasyarat: [
      'Telah mempelajari IKTP 1.1.1 hingga IKTP 2.4.2.',
    ],
    konsepInti: [
      {
        judul: 'Bedah Soal Uji Kompetensi Bab 2 (BS hlm. 95–98)',
        uraian:
          'Soal uji kompetensi menekankan keterpaduan konsep logika, penulisan sintaks, dan debugging lintas bahasa:',
        poinKunci: [
          'Membaca Flowchart: jika nilai 85 diuji pada kondisi Nilai >= 70?, jalur mengarah ke cabang Ya -> Output "Lulus".',
          'Sintaks IF Python: bentuk benar adalah if x > 10: (tanpa kata "then", tanpa kurung kurawal "{", dan wajib diakhiri titik dua ":").',
          'Identifikasi IPO pada Kode Python & C: inisialisasi a=5, b=3 adalah input; hasil = a + b adalah proses; print/printf adalah output.',
          'Debugging scanf Bahasa C (Uji Kompetensi B.4 hlm. 98): kode scanf("%d", umur); eror/gagal menyimpan input karena kekurangan operator alamat (&). Perbaikan yang benar adalah scanf("%d", &umur); karena scanf membutuhkan alamat memori variabel.',
        ],
      },
      {
        judul: 'Refleksi Diri & Kesiapan PSAS (BS hlm. 102–103 & BG hlm. 85–92)',
        uraian:
          'Refleksi membantu siswa menyadari pemahaman baru, subbab yang masih menantang, serta menyusun strategi belajar mandiri.',
        poinKunci: [
          'Evaluasi kejujuran: bagian mana yang sudah lancar dan mana yang masih perlu latihan ulang?',
          'Gunakan hasil analitik 11 IKTP setelah mencoba Simulasi Evaluasi PSAS 55 soal untuk memfokuskan belajar.',
        ],
      },
    ],
    contohKonkret: {
      judul: 'Analisis Bug scanf Bahasa C (Uji Kompetensi B.4 BS hlm. 98)',
      skenario:
        'Perhatikan potongan kode C berikut dan mengapa kesalahannya sangat penting dipahami:',
      tabelAtauKode:
        '#include <stdio.h>\nint main() {\n    int umur;\n    printf("Masukkan umur Anda: ");\n    scanf("%d", umur);   // BUG: tidak ada tanda & sebelum variabel umur!\n    printf("Umur Anda adalah: %d\\n", umur);\n    return 0;\n}\n\n// Penjelasan: scanf() memerlukan alamat memori tempat menyimpan data input.\n// Perbaikan: scanf("%d", &umur);',
    },
    miskonsepsiUmum: [
      {
        keliru: 'Dalam bahasa C, cara memanggil variabel di printf dan scanf sama persis tanpa simbol &.',
        pelurusan:
          'Keliru. printf("%d", umur) membaca isi nilai variabel umur, sedangkan scanf("%d", &umur) wajib memakai & (address-of operator) agar input tersimpan ke alamat memori variabel.',
      },
      {
        keliru: 'Penulisan if di Python menggunakan tanda kurung kurawal { } atau kata then seperti pseudocode.',
        pelurusan:
          'Di Python cukup menulis if x > 10: tanpa then dan tanpa { }.',
      },
    ],
    aktivitasBuku: {
      kode: 'Uji Kompetensi & Refleksi Bab 2',
      judul: 'Simulasi Evaluasi PSAS & Jurnal Refleksi Akhir',
      jenis: 'Mandiri (Mode Evaluasi 90 Menit)',
      instruksi: [
        'Pastikan seluruh modul Bab 1 dan Bab 2 telah dipelajari.',
        'Kerjakan Paket Evaluasi PSAS (55 soal acak lintas 11 IKTP, durasi 90 menit) pada menu Kuis & Evaluasi.',
        'Tinjau rekap capaian per IKTP pada menu Analitik & Portofolio, lalu isi Refleksi Akhir.',
      ],
    },
    videoSlides: [
      {
        judul: 'Jebakan Umum Saat Debugging C & Python',
        narasi:
          'Di bahasa C, jangan lupakan #include <stdio.h>, titik koma (;), serta tanda & di dalam scanf("%d", &variabel). Di Python, perhatikan titik dua (:), indentasi, dan konversi int(input()).',
        poinVisual: ['C: scanf("%d", &umur);', 'Python: if x > 10:', 'Nested Loop: total = luar × dalam'],
      },
      {
        judul: 'Strategi Sukses PSAS 90 Menit',
        narasi:
          'Teliti jenis soal (PG tunggal, PG kompleks dengan banyak jawaban benar, Benar/Salah, Menjodohkan, dan Isian Singkat). Setelah selesai, cek analitik IKTP untuk remedial terarah.',
        poinVisual: ['55 Soal | 11 IKTP | 90 Menit', 'Rekap Otomatis & Remedial Terarah'],
      },
    ],
    latihanFormatif: {
      pertanyaan:
        'Pada potongan kode bahasa C: scanf("%d", umur); — kesalahan yang terjadi dan penyebabnya adalah ...',
      opsi: [
        'Salah fungsi cetak, seharusnya memakai println',
        'Kekurangan tanda & sebelum umur karena scanf membutuhkan alamat memori variabel',
        'Tipe data int tidak boleh digunakan untuk umur',
        'Kurang tanda titik dua setelah kurung tutup',
      ],
      jawabanBenar: 1,
      pembahasan:
        'Sesuai Uji Kompetensi Bab 2 no. 4 hlm. 98, fungsi scanf membutuhkan operator alamat (&) yaitu &umur agar input dapat disimpan ke lokasi memori variabel umur.',
    },
    penerapanKontekstual:
      'Kebiasaan memeriksa tipe data, alamat memori/referensi, dan sintaks cabang secara teliti menjadi bekal utama menghadapi evaluasi akhir semester maupun proyek koding lanjutan.',
    rangkuman: [
      'C membutuhkan & pada scanf untuk menyimpan input ke alamat variabel.',
      'Python memakai if kondisi: tanpa then maupun kurung kurawal.',
      'Evaluasi diri dan analitik per IKTP membantu mengarahkan remedial secara tepat sasaran.',
    ],
    tindakLanjut: {
      remedial: 'Buka menu Analitik & Portofolio untuk melihat daftar IKTP dengan skor < 75% dan kerjakan Latihan Terbimbing.',
      pengayaan: 'Kerjakan Mode Evaluasi PSAS penuh 55 soal dan raih skor ≥ 85 dalam waktu di bawah 90 menit.',
    },
  },
};
