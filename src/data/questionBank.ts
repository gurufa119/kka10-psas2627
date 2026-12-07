import { Question } from '../types/mpi';

export const QUESTION_DISTRIBUTION_SUMMARY = {
  total: 55,
  durationMinutes: 90,
  byType: {
    pg_tunggal: 11,
    pg_kompleks: 11,
    benar_salah: 11,
    menjodohkan: 11,
    isian_singkat: 11,
    uraian: 0,
  },
  byDifficulty: {
    Mudah: 14,
    Sedang: 29,
    Sukar: 12,
  },
  maxRawScore: 88,
  normalizationFormula: 'Nilai Akhir (0-100) = Math.round((Skor Mentah / 88) * 100)',
};

export const QUESTION_BANK: Question[] = [
  // ============================================================================
  // IKTP 1.1.1 — Menjelaskan konsep berpikir komputasional (5 soal)
  // ============================================================================
  {
    id: 'Q01',
    number: 1,
    iktpId: '1.1.1',
    babId: 'bab1',
    type: 'pg_tunggal',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Mengurutkan penerapan empat pilar berpikir komputasional dari studi kasus harian.',
    prompt:
      'Selama perjalanan ke sekolah, Andi menghadapi kemacetan. Ia memecah masalah menjadi waktu berangkat, rute, dan kondisi lalu lintas; lalu mengamati jam-jam sibuk dari pengalaman sebelumnya; kemudian mengabaikan detail jalan yang tidak penting; dan akhirnya menyusun langkah memilih rute tercepat. Urutan pilar berpikir komputasional yang dilakukan Andi adalah ...',
    options: [
      'Abstraksi → Pengenalan Pola → Algoritma → Dekomposisi',
      'Dekomposisi → Pengenalan Pola → Abstraksi → Algoritma',
      'Pengenalan Pola → Dekomposisi → Algoritma → Abstraksi',
      'Dekomposisi → Abstraksi → Pengenalan Pola → Algoritma',
      'Algoritma → Abstraksi → Dekomposisi → Pengenalan Pola',
    ],
    correctOptionIndex: 1,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat! Memecah masalah menjadi bagian kecil adalah Dekomposisi, mengenali jam sibuk adalah Pengenalan Pola, mengabaikan hal tidak penting adalah Abstraksi, dan menyusun langkah adalah Algoritma.',
    explanationIncorrect:
      'Perhatikan urutan prosesnya: memecah masalah (Dekomposisi) → mengenali jam sibuk (Pengenalan Pola) → mengabaikan detail tak penting (Abstraksi) → menyusun langkah sistematis (Algoritma).',
  },
  {
    id: 'Q02',
    number: 2,
    iktpId: '1.1.1',
    babId: 'bab1',
    type: 'pg_kompleks',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Membedakan karakteristik masalah kompleks dengan masalah sederhana.',
    prompt:
      'Manakah pernyataan yang TEPAT menggambarkan ciri masalah kompleks dibandingkan masalah sederhana? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Penyebabnya banyak dan saling berkaitan satu sama lain',
      'Solusinya memerlukan analisis, strategi, uji coba, dan evaluasi',
      'Penyebabnya selalu tunggal dan dapat diselesaikan langsung sekali jalan',
      'Melibatkan banyak langkah serta memiliki beragam kemungkinan solusi',
    ],
    correctOptionIndices: [0, 1, 3],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Benar! Masalah kompleks memiliki penyebab majemuk yang saling terkait, banyak langkah/opsi solusi, dan membutuhkan analisis serta uji coba (Tabel 1.1 Buku Siswa).',
    explanationIncorrect:
      'Opsi "penyebab selalu tunggal dan langsung selesai" adalah ciri masalah sederhana (contoh: printer tidak aktif), bukan masalah kompleks.',
  },
  {
    id: 'Q03',
    number: 3,
    iktpId: '1.1.1',
    babId: 'bab1',
    type: 'benar_salah',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Menilai cakupan penerapan berpikir komputasional di luar bidang komputer.',
    prompt:
      'Berpikir komputasional hanya bermanfaat bagi siswa yang bercita-cita menjadi programer atau ahli komputer karena selalu harus menggunakan bahasa pemrograman.',
    correctBoolean: false,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat, pernyataan itu SALAH. Berpikir komputasional berguna di bidang pendidikan, kesehatan, bisnis, hingga masalah harian (seperti mengelola antrean kantin atau bekal) tanpa harus menulis kode program.',
    explanationIncorrect:
      'Pernyataan tersebut SALAH. Buku Siswa menegaskan berpikir komputasional adalah literasi abad ke-21 yang bermanfaat bagi semua orang di berbagai bidang kehidupan.',
  },
  {
    id: 'Q04',
    number: 4,
    iktpId: '1.1.1',
    babId: 'bab1',
    type: 'menjodohkan',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Menghubungkan empat pilar berpikir komputasional dengan contoh penerapannya di kantin sekolah.',
    prompt: 'Jodohkan setiap pilar berpikir komputasional di sebelah kiri dengan contoh penerapannya pada kasus antrean kantin sekolah!',
    pairs: [
      { id: 'p1', left: 'Dekomposisi', right: 'Memecah masalah kantin ke alur pemesanan, pembayaran, dan pengambilan' },
      { id: 'p2', left: 'Pengenalan Pola', right: 'Menemukan bahwa antrean selalu menumpuk pada jam istirahat pertama' },
      { id: 'p3', left: 'Abstraksi', right: 'Mengabaikan warna meja dan seragam petugas, fokus pada alur pelayanan' },
      { id: 'p4', left: 'Algoritma', right: 'Menyusun urutan SOP baru: pesan di loket A, bayar di B, ambil di C' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect:
      'Sempurna! Setiap aktivitas kantin terpetakan tepat ke Dekomposisi, Pengenalan Pola, Abstraksi, dan Algoritma.',
    explanationIncorrect:
      'Ingat kata kuncinya: Dekomposisi = memecah; Pola = kesamaan waktu/kejadian; Abstraksi = buang detail tak relevan; Algoritma = urutan langkah SOP.',
  },
  {
    id: 'Q05',
    number: 5,
    iktpId: '1.1.1',
    babId: 'bab1',
    type: 'isian_singkat',
    cognitive: 'C1',
    difficulty: 'Mudah',
    indicator: 'Menyebutkan istilah pilar penyaringan informasi penting dalam berpikir komputasional.',
    prompt:
      'Pilar berpikir komputasional yang berfokus menyaring informasi penting dan mengabaikan detail yang tidak relevan (seperti merek kemasan saat memilah sampah) disebut ...',
    acceptedAnswers: ['abstraksi', 'abstraction'],
    sampleAnswer: 'abstraksi',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! Abstraksi berfokus pada inti persoalan dan mengabaikan detail yang tidak relevan.',
    explanationIncorrect: 'Jawaban yang tepat adalah "abstraksi" (abstraction).',
  },

  // ============================================================================
  // IKTP 1.2.1 — Menganalisis dan menyelesaikan masalah kompleks (5 soal)
  // ============================================================================
  {
    id: 'Q06',
    number: 6,
    iktpId: '1.2.1',
    babId: 'bab1',
    type: 'pg_tunggal',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Mengidentifikasi bias dan menganalisis informasi objektif pada studi kasus BK-K10-04.',
    prompt:
      'Pada kasus BK-K10-04, nilai Matematika dan Bahasa Inggris Dela turun drastis. Awalnya ia menduga gurunya terlalu ketat memberi nilai. Namun catatan kebiasaannya menunjukkan sejak awal semester ia ikut ekskul baru yang menyita waktu, sering tidur larut karena bermain ponsel, dan sering melewatkan latihan soal. Kesimpulan yang paling objektif dan bebas bias adalah ...',
    options: [
      'Guru Matematika dan Bahasa Inggris sengaja menurunkan nilai seluruh kelas',
      'Penurunan nilai dipicu kelelahan akibat perubahan rutinitas dan kurangnya latihan soal',
      'Dela tidak lagi memiliki bakat pada mata pelajaran eksakta maupun bahasa',
      'Kegiatan ekstrakurikuler selalu merusak nilai rapor semua peserta didik',
      'Soal ujian semester ini tidak sesuai dengan kurikulum sekolah',
    ],
    correctOptionIndex: 1,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat! Analisis objektif mencocokkan fakta perubahan kebiasaan (tidur larut, kurang fokus, melewatkan latihan soal) tanpa menyalahkan guru secara sepihak.',
    explanationIncorrect:
      'Menyalahkan guru atau menggeneralisasi ekskul adalah bentuk bias. Data pada teks menunjukkan akar masalahnya adalah kelelahan, kurang tidur, dan melewatkan latihan soal.',
  },
  {
    id: 'Q07',
    number: 7,
    iktpId: '1.2.1',
    babId: 'bab1',
    type: 'pg_kompleks',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menentukan ciri-ciri pemikiran kritis dalam analisis masalah.',
    prompt:
      'Manakah tindakan yang mencerminkan proses berpikir kritis dan analisis masalah yang sistematis? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Mengumpulkan informasi dan fakta yang valid sebelum menyimpulkan',
      'Mengidentifikasi akar penyebab masalah memakai pertanyaan berantai (5 Whys)',
      'Mempertimbangkan berbagai perspektif selain asumsi pribadi',
      'Langsung menetapkan solusi berdasarkan dugaan pertama tanpa evaluasi',
    ],
    correctOptionIndices: [0, 1, 2],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Benar! Berpikir kritis mencakup validitas data, pencarian akar masalah (5 Whys), dan keterbukaan terhadap banyak perspektif.',
    explanationIncorrect:
      'Mengambil kesimpulan tergesa-gesa dari dugaan awal tanpa evaluasi justru bertentangan dengan prinsip analisis masalah objektif.',
  },
  {
    id: 'Q08',
    number: 8,
    iktpId: '1.2.1',
    babId: 'bab1',
    type: 'benar_salah',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Memahami fungsi metode 5 Whys dalam analisis masalah.',
    prompt:
      'Tujuan utama metode 5 Whys pada analisis pelayanan kantin adalah menemukan kesalahan individu petugas di permukaan, bukan menelusuri akar penyebab sistemik seperti belum adanya SOP.',
    correctBoolean: false,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat, pernyataan itu SALAH. Pada contoh Buku Siswa hlm. 8, metode 5 Whys justru menelusuri hingga ke akar sistemik (belum ada SOP dan pengelola belum mendapat pelatihan manajemen pelayanan).',
    explanationIncorrect:
      'Pernyataan tersebut SALAH. Teknik 5 Whys bertujuan menembus gejala permukaan menuju akar masalah sistemik agar solusinya berkelanjutan.',
  },
  {
    id: 'Q09',
    number: 9,
    iktpId: '1.2.1',
    babId: 'bab1',
    type: 'menjodohkan',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Memetakan pertanyaan analisis kasus Dela (BK-K10-04) ke langkah berpikir kritis & CT.',
    prompt: 'Jodohkan pertanyaan investigasi kasus Dela di sebelah kiri dengan fokus analisisnya di sebelah kanan!',
    pairs: [
      { id: 'p1', left: 'Mapel mana saja yang turun nilainya: semua atau sebagian?', right: 'Dekomposisi ruang lingkup masalah' },
      { id: 'p2', left: 'Apakah penurunan muncul setelah perubahan rutinitas tertentu?', right: 'Mencari Pola pemicu waktu/kejadian' },
      { id: 'p3', left: 'Mengapa Dela cepat lelah dan gagal fokus saat belajar?', right: 'Identifikasi Akar Masalah' },
      { id: 'p4', left: 'Apakah faktor luar seperti beban ekskul ikut berpengaruh?', right: 'Mempertimbangkan Berbagai Perspektif' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect:
      'Tepat sekali! Setiap pertanyaan pada aktivitas BK-K10-04 melatih tahap analisis yang spesifik.',
    explanationIncorrect:
      'Cocokkan kata kunci: ruang lingkup mapel = Dekomposisi; perubahan kebiasaan = Mencari Pola; penyebab utama = Akar Masalah; faktor eksternal = Berbagai Perspektif.',
  },
  {
    id: 'Q10',
    number: 10,
    iktpId: '1.2.1',
    babId: 'bab1',
    type: 'isian_singkat',
    cognitive: 'C1',
    difficulty: 'Mudah',
    indicator: 'Menyebutkan nama metode bertanya berantai untuk menelusuri akar masalah.',
    prompt:
      'Metode analisis masalah dengan mengajukan pertanyaan "mengapa" secara berulang hingga lima tingkat untuk menemukan akar penyebab disebut metode ...',
    acceptedAnswers: ['5 whys', 'five whys', '5 why', 'lima mengapa'],
    sampleAnswer: '5 Whys',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! Metode 5 Whys (Lima Mengapa) digunakan untuk menelusuri akar masalah.',
    explanationIncorrect: 'Jawaban yang benar adalah "5 Whys" (atau "Lima Mengapa").',
  },

  // ============================================================================
  // IKTP 1.3.1 — Merancang penyelesaian masalah menggunakan CT (5 soal)
  // ============================================================================
  {
    id: 'Q11',
    number: 11,
    iktpId: '1.3.1',
    babId: 'bab1',
    type: 'pg_tunggal',
    cognitive: 'C5',
    difficulty: 'Sedang',
    indicator: 'Mengevaluasi pemilihan rute tercepat dan paling stabil pada simulasi BK-K10-05.',
    prompt:
      'Pada simulasi rute menuju sekolah terdapat tiga pilihan: Jalur 1 (Rumah → Jalan A → Sekolah, 12 menit), Jalur 2 (Rumah → Jalan B → Sekolah, 13 menit), dan Jalur 3 (Rumah → Jalan C → Jalan D → Sekolah, 12 menit). Aplikasi peta cenderung merekomendasikan Jalur 1 karena ...',
    options: [
      'Jalur 1 selalu memiliki jarak kilometer paling panjang',
      'Jalur 1 memiliki waktu tempuh tercepat sekaligus jumlah persimpangan lebih sedikit',
      'Jalur 2 dan Jalur 3 pasti mengalami banjir setiap hari',
      'Aplikasi peta tidak dapat memproses jalur yang melewati dua jalan berbeda',
      'Jalur 1 mengabaikan bobot waktu tempuh di setiap ruas jalan',
    ],
    correctOptionIndex: 1,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat! Sesuai BS hlm. 18, jika dua jalur memiliki waktu sama (12 menit), aplikasi memilih Jalur 1 karena persimpangannya lebih sedikit sehingga lebih stabil/minim hambatan.',
    explanationIncorrect:
      'Jalur 1 dan Jalur 3 sama-sama 12 menit, namun Jalur 1 lebih unggul karena memiliki lebih sedikit persimpangan (titik rawan keterlambatan).',
  },
  {
    id: 'Q12',
    number: 12,
    iktpId: '1.3.1',
    babId: 'bab1',
    type: 'pg_kompleks',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Mengidentifikasi pola-pola lalu lintas yang diamati dalam simulasi rute BK-K10-05.',
    prompt:
      'Dalam tahap Pengenalan Pola simulasi rute ke sekolah (BS hlm. 16), pola-pola lalu lintas apa saja yang perlu diperhatikan? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Jalan besar cenderung lebih cepat tetapi sering mengalami kemacetan pada jam tertentu',
      'Jalan kecil lebih sepi namun memiliki banyak tikungan atau persimpangan',
      'Persimpangan sering menjadi titik rawan keterlambatan',
      'Warna cat rumah warga di sepanjang rute menentukan kecepatan kendaraan',
    ],
    correctOptionIndices: [0, 1, 2],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Benar! Karakteristik jalan besar vs kecil, titik rawan persimpangan, dan jam macet/banjir merupakan pola nyata rute perjalanan.',
    explanationIncorrect:
      'Warna cat rumah di sepanjang jalan merupakan detail tidak relevan yang harus diabaikan dalam abstraksi.',
  },
  {
    id: 'Q13',
    number: 13,
    iktpId: '1.3.1',
    babId: 'bab1',
    type: 'benar_salah',
    cognitive: 'C2',
    difficulty: 'Sedang',
    indicator: 'Membandingkan efisiensi algoritma pencarian rute A* dengan Dijkstra.',
    prompt:
      'Algoritma A* (A-Star) bekerja mirip dengan algoritma Dijkstra untuk mencari rute terpendek, tetapi A* umumnya lebih cepat karena memperkirakan arah tujuan.',
    correctBoolean: true,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Benar! Sesuai Buku Siswa hlm. 17, algoritma A* memperkirakan arah tujuan (heuristik) sehingga lebih cepat daripada Dijkstra yang memeriksa lebih banyak jalur.',
    explanationIncorrect:
      'Pernyataan tersebut BENAR. A* memang mengoptimalkan pencarian rute dengan memperkirakan arah menuju titik tujuan.',
  },
  {
    id: 'Q14',
    number: 14,
    iktpId: '1.3.1',
    babId: 'bab1',
    type: 'menjodohkan',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Menjodohkan komponen abstraksi model graf rute perjalanan.',
    prompt: 'Jodohkan istilah model graf di sebelah kiri dengan perannya pada simulasi rute rumah ke sekolah!',
    pairs: [
      { id: 'p1', left: 'Node (Titik)', right: 'Rumah, sekolah, dan persimpangan jalan' },
      { id: 'p2', left: 'Edge (Sisi)', right: 'Ruas jalan yang menghubungkan antartitik' },
      { id: 'p3', left: 'Weight (Bobot)', right: 'Waktu tempuh atau jarak dari satu titik ke titik lain' },
      { id: 'p4', left: 'Algoritma Dijkstra', right: 'Menghitung total bobot terpendek dari titik awal ke tujuan' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect: 'Tepat! Pemodelan graf Node–Edge–Weight adalah inti abstraksi navigasi.',
    explanationIncorrect: 'Ingat: Node = titik/persimpangan, Edge = garis/ruas jalan, Weight = nilai jarak/waktu.',
  },
  {
    id: 'Q15',
    number: 15,
    iktpId: '1.3.1',
    babId: 'bab1',
    type: 'isian_singkat',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Menghitung total bobot jalur optimal dalam model graf sederhana.',
    prompt:
      'Diketahui jalur R → A (4 menit) → C (5 menit) → S (3 menit) dan jalur R → B (6 menit) → S (7 menit). Waktu tempuh tercepat menuju sekolah (S) dari rumah (R) adalah ... menit. (Tulis angkanya saja)',
    acceptedAnswers: ['12', '12 menit'],
    sampleAnswer: '12',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! Jalur R → A → C → S berjumlah 4 + 5 + 3 = 12 menit, lebih cepat dari 6 + 7 = 13 menit.',
    explanationIncorrect: 'Hitung jumlah bobot tiap rute: (4+5+3) = 12 menit vs (6+7) = 13 menit, jadi yang tercepat adalah 12.',
  },

  // ============================================================================
  // IKTP 1.3.2 — Mengintegrasikan cara berpikir komputasional menggunakan KA (5 soal)
  // ============================================================================
  {
    id: 'Q16',
    number: 16,
    iktpId: '1.3.2',
    babId: 'bab1',
    type: 'pg_tunggal',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Mengidentifikasi kategori Learning pada integrasi berpikir komputasional dan KA.',
    prompt:
      'Sekolah mengembangkan sistem navigasi cerdas berbasis KA yang terhubung ke API peta, data cuaca BMKG, dan algoritma A*. Jika sistem juga mencatat waktu tempuh aktual perjalanan setiap hari lalu memperbarui model prediksi agar semakin akurat di masa depan, aspek integrasi KA yang paling dominan bekerja pada proses pembaruan tersebut adalah ...',
    options: ['Perception (Sensory)', 'Data Representation', 'Reasoning', 'Learning', 'Dekomposisi Statis'],
    correctOptionIndex: 3,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat! Sesuai Uji Kompetensi Bab 1 no. 3, memanfaatkan data historis dan umpan balik waktu tempuh aktual untuk meningkatkan akurasi adalah tahap Learning.',
    explanationIncorrect:
      'Mengumpulkan sensor/API = Perception; menyusun graf/time series = Data Representation; memilih rute A* = Reasoning; belajar dari data historis & umpan balik = Learning.',
  },
  {
    id: 'Q17',
    number: 17,
    iktpId: '1.3.2',
    babId: 'bab1',
    type: 'pg_kompleks',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Menentukan komponen yang termasuk tahap Perception (Sensory) pada sistem KA lalu lintas.',
    prompt:
      'Sumber data mana saja yang termasuk dalam tahap Perception (Sensory) pada integrasi KA untuk memantau kemacetan? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Data kecepatan & kepadatan real-time dari Google Maps / Waze API',
      'Sensor IoT pada lampu lalu lintas atau kamera CCTV',
      'Data kondisi cuaca dari BMKG',
      'Pembaruan bobot model jaringan LSTM dari waktu tempuh bulan lalu',
    ],
    correctOptionIndices: [0, 1, 2],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Benar! API lalu lintas, sensor IoT/CCTV, dan data cuaca BMKG merupakan pengumpulan data sensorik lingkungan secara real-time.',
    explanationIncorrect:
      'Pembaruan model prediksi dari data historis menggunakan LSTM termasuk tahap Learning, bukan Perception.',
  },
  {
    id: 'Q18',
    number: 18,
    iktpId: '1.3.2',
    babId: 'bab1',
    type: 'benar_salah',
    cognitive: 'C3',
    difficulty: 'Mudah',
    indicator: 'Menilai etika pengelolaan data pribadi saat menganalisis masalah dengan dukungan KA.',
    prompt:
      'Saat siswa menganalisis data survei nyata warga sekolah menggunakan perangkat bantu analisis atau KA, data pribadi responden harus dijaga kerahasiaannya dan dilakukan anonimisasi bila diperlukan.',
    correctBoolean: true,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Benar! Sesuai Panduan Guru Bab 1 hlm. 38–39, menjaga privasi dan melakukan anonimisasi data pribadi adalah bagian wajib etika analisis.',
    explanationIncorrect:
      'Pernyataan ini BENAR. Data survei nyata tidak boleh disebarluaskan dengan identitas pribadi tanpa perlindungan privasi/anonimisasi.',
  },
  {
    id: 'Q19',
    number: 19,
    iktpId: '1.3.2',
    babId: 'bab1',
    type: 'menjodohkan',
    cognitive: 'C3',
    difficulty: 'Sukar',
    indicator: 'Menghubungkan 4 kategori integrasi KA dengan teknik atau format yang digunakan.',
    prompt: 'Jodohkan empat kategori integrasi KA di sebelah kiri dengan implementasi teknisnya di sebelah kanan!',
    pairs: [
      { id: 'p1', left: 'Perception', right: 'Mengambil data GPS pengguna dan cuaca real-time BMKG' },
      { id: 'p2', left: 'Data Representation', right: 'Menyusun graf berbobot dinamis dan format time series jam sibuk' },
      { id: 'p3', left: 'Reasoning', right: 'Menerapkan algoritma A* dan rule-based hindari jalan banjir' },
      { id: 'p4', left: 'Learning', right: 'Melatih model Q-Learning / LSTM dari umpan balik perjalanan' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect: 'Hebat! Keempat lapisan arsitektur KA–CT terhubung dengan sangat akurat.',
    explanationIncorrect: 'Periksa kembali ciri khas tiap lapisan di Bab 1 Subbab D (hlm. 18–21).',
  },
  {
    id: 'Q20',
    number: 20,
    iktpId: '1.3.2',
    babId: 'bab1',
    type: 'isian_singkat',
    cognitive: 'C2',
    difficulty: 'Sedang',
    indicator: 'Menyebutkan format data berbasis deret waktu pada tahap Data Representation.',
    prompt:
      'Pada tahap Data Representation sistem KA lalu lintas, data perubahan kepadatan berdasarkan jam sibuk (misal pukul 06.00–08.00 WIB) diwakili dalam format deret waktu yang disebut ...',
    acceptedAnswers: ['time series', 'timeseries', 'deret waktu'],
    sampleAnswer: 'time series',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! Format time series melacak perubahan data dari waktu ke waktu.',
    explanationIncorrect: 'Istilah pada Buku Siswa hlm. 19 adalah "time series".',
  },

  // ============================================================================
  // IKTP 2.1.1 — Menjelaskan konsep algoritma dasar & logika sistematis (5 soal)
  // ============================================================================
  {
    id: 'Q21',
    number: 21,
    iktpId: '2.1.1',
    babId: 'bab2',
    type: 'pg_tunggal',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Mengidentifikasi sifat yang bukan merupakan karakteristik algoritma.',
    prompt:
      'Berikut ini yang TIDAK termasuk karakteristik algoritma yang baik adalah ...',
    options: [
      'Menghasilkan output yang relevan dengan masalah',
      'Langkah-langkahnya jelas dan tidak ambigu',
      'Memiliki jumlah langkah yang tidak terbatas',
      'Dapat dieksekusi secara efektif oleh komputer atau manusia',
      'Memiliki urutan perintah yang terstruktur',
    ],
    correctOptionIndex: 2,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat! Sesuai Formatif Awal Bab 2 hlm. 32, algoritma harus memiliki langkah yang terbatas (harus berhenti), bukan tidak terbatas.',
    explanationIncorrect:
      'Algoritma wajib berhenti setelah sejumlah langkah terbatas. Langkah yang tidak terbatas membuat program mengalami infinite loop dan tidak pernah selesai.',
  },
  {
    id: 'Q22',
    number: 22,
    iktpId: '2.1.1',
    babId: 'bab2',
    type: 'pg_kompleks',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Mengenali format-format penyajian algoritma dasar.',
    prompt:
      'Untuk memudahkan pemahaman sebelum menulis kode program, algoritma dasar dapat disajikan dalam format apa saja menurut Buku Siswa Bab 2? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Uraian naratif dengan kalimat runtut',
      'Pseudocode yang menyerupai struktur logika program',
      'Tabel Input-Proses-Output (IPO)',
      'Flowchart menggunakan simbol-simbol standar',
    ],
    correctOptionIndices: [0, 1, 2, 3],
    maxScore: 2,
    scoringRule: 'Semua 4 benar = 2; 2–3 benar = 1; <2 benar = 0.',
    explanationCorrect:
      'Benar! Keempat format tersebut (narasi, pseudocode, tabel IPO, dan flowchart) adalah format resmi penyajian algoritma dasar di BS Bab 2 hlm. 34.',
    explanationIncorrect:
      'Keempat opsi tersebut semuanya merupakan format penyajian algoritma dasar yang dibahas pada Subbab A.1.',
  },
  {
    id: 'Q23',
    number: 23,
    iktpId: '2.1.1',
    babId: 'bab2',
    type: 'benar_salah',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Membedakan logika pemrograman dengan sintaks bahasa tertentu.',
    prompt:
      'Logika pemrograman selalu bergantung secara kaku pada aturan sintaks satu bahasa pemrograman saja, sehingga logika dari Python tidak dapat diterapkan ke bahasa C atau Java.',
    correctBoolean: false,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat, pernyataan itu SALAH. Sesuai BS hlm. 39, logika pemrograman tidak bergantung pada aturan sintaks bahasa tertentu melainkan menjadi dasar bagi C++, Pascal, Java, maupun Python.',
    explanationIncorrect:
      'Pernyataan tersebut SALAH. Logika pemrograman bersifat universal lintas bahasa; yang berbeda antarbahasa hanyalah aturan sintaks penulisannya.',
  },
  {
    id: 'Q24',
    number: 24,
    iktpId: '2.1.1',
    babId: 'bab2',
    type: 'menjodohkan',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Memetakan komponen Input-Proses-Output pada kasus penghitungan nilai (AP-K10-03 & Uji Kompetensi).',
    prompt: 'Jodohkan potongan langkah algoritma rata-rata 3 mata pelajaran (AP-K10-03) dengan kategorinya pada tabel IPO!',
    pairs: [
      { id: 'p1', left: 'Nilai Matematika, Bahasa Indonesia, dan Bahasa Inggris', right: 'Input' },
      { id: 'p2', left: 'Menjumlahkan ketiga nilai lalu membaginya dengan 3', right: 'Proses' },
      { id: 'p3', left: 'Menampilkan hasil nilai rata-rata ke layar', right: 'Output' },
      { id: 'p4', left: 'Kamus deklarasi tipe data variabel sebelum Deskripsi', right: 'Struktur Pseudocode' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect: 'Tepat! Pemetaan Input, Proses, Output, dan Kamus pseudocode sudah benar.',
    explanationIncorrect: 'Data yang diterima = Input; perhitungan rumus = Proses; yang dicetak/ditampilkan = Output.',
  },
  {
    id: 'Q25',
    number: 25,
    iktpId: '2.1.1',
    babId: 'bab2',
    type: 'isian_singkat',
    cognitive: 'C1',
    difficulty: 'Mudah',
    indicator: 'Mengenali contoh bahasa pemrograman berbasis blok dan teks dari Formatif Awal Bab 2.',
    prompt:
      'Scratch dan Blockly merupakan contoh pemrograman berbasis blok (visual), sedangkan Python dan C menggunakan pemrograman berbasis ...',
    acceptedAnswers: ['teks', 'tekstual', 'text'],
    sampleAnswer: 'teks',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! Python dan C menggunakan pemrograman berbasis teks (tekstual).',
    explanationIncorrect: 'Jawaban yang tepat adalah "teks" (atau "tekstual").',
  },

  // ============================================================================
  // IKTP 2.2.1 — Menggambarkan alur melalui flowchart/pseudocode (5 soal)
  // ============================================================================
  {
    id: 'Q26',
    number: 26,
    iktpId: '2.2.1',
    babId: 'bab2',
    type: 'pg_tunggal',
    cognitive: 'C3',
    difficulty: 'Mudah',
    indicator: 'Menelusuri keluaran flowchart seleksi kondisi (Uji Kompetensi Bab 2 no. 1).',
    prompt:
      'Perhatikan alur flowchart berikut: Start → Input Nilai → Keputusan (Nilai >= 70?). Jika cabang "Ya" menuju Output "Lulus" dan cabang "Tidak" menuju Output "Tidak Lulus", maka ketika nilai yang dimasukkan adalah 85, output yang dihasilkan adalah ...',
    options: ['Eror', 'Tidak Lulus', 'Lulus', 'Gagal', 'Tidak menghasilkan output'],
    correctOptionIndex: 2,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Benar! Karena 85 >= 70 bernilai benar (Ya), alur flowchart berjalan ke cabang Ya dan mencetak "Lulus".',
    explanationIncorrect:
      'Uji kondisi 85 >= 70 menghasilkan Ya (True), sehingga flowchart mengikuti panah Ya menuju Output "Lulus".',
  },
  {
    id: 'Q27',
    number: 27,
    iktpId: '2.2.1',
    babId: 'bab2',
    type: 'pg_kompleks',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Memilih penggunaan logika perulangan dan percabangan dalam flowchart.',
    prompt:
      'Pada kasus penulisan surat izin tidak masuk sekolah (AP-K10-05) dan pencetakan angka 1–10 (BS hlm. 42), pernyataan mana yang BENAR mengenai implementasi flowchart-nya? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Menentukan format surat orang tua vs format pribadi menggunakan simbol belah ketupat (Selection)',
      'Mencetak angka 1 hingga 10 menggunakan panah balik ke simbol kondisi Counter <= 10 (Iteration)',
      'Menuliskan tanggal surat dan nama lengkap menggunakan simbol proses/langkah berurutan (Sequence)',
      'Kondisi Counter <= 10 harus berakhir menuju Start ketika bernilai Tidak',
    ],
    correctOptionIndices: [0, 1, 2],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Benar! Pemilihan format surat memakai Selection, pencetakan 1–10 memakai Iteration dengan panah kembali ke kondisi, dan langkah tetap memakai Sequence.',
    explanationIncorrect:
      'Ketika kondisi Counter <= 10 bernilai Tidak, loop berhenti dan panah mengarah ke End, bukan kembali ke Start.',
  },
  {
    id: 'Q28',
    number: 28,
    iktpId: '2.2.1',
    babId: 'bab2',
    type: 'benar_salah',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Memahami jenis logika urutan (Sequence Logic).',
    prompt:
      'Logika Urutan (Sequence Logic) mengeksekusi pernyataan secara berurutan dari atas ke bawah satu per satu tanpa adanya percabangan ataupun pengulangan.',
    correctBoolean: true,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Benar! Sequence Logic mengeksekusi instruksi lurus dari atas ke bawah, seperti contoh menghitung rata-rata 4 nilai tetap.',
    explanationIncorrect:
      'Pernyataan tersebut BENAR sesuai definisi Sequence Logic di Buku Siswa Bab 2 hlm. 39.',
  },
  {
    id: 'Q29',
    number: 29,
    iktpId: '2.2.1',
    babId: 'bab2',
    type: 'menjodohkan',
    cognitive: 'C2',
    difficulty: 'Sedang',
    indicator: 'Menghubungkan simbol standar flowchart dengan fungsinya.',
    prompt: 'Jodohkan simbol standar flowchart di sebelah kiri dengan fungsinya yang tepat di sebelah kanan!',
    pairs: [
      { id: 'p1', left: 'Oval / Kapsul (Terminator)', right: 'Menandai awal (Start) dan akhir (End) program' },
      { id: 'p2', left: 'Jajargenjang', right: 'Menerima Input data atau menampilkan Output' },
      { id: 'p3', left: 'Persegi Panjang', right: 'Menjalankan Proses perhitungan atau pengubahan nilai' },
      { id: 'p4', left: 'Belah Ketupat', right: 'Mengevaluasi kondisi bercabang Ya atau Tidak' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect: 'Tepat! Keempat simbol standar flowchart sudah dipasangkan dengan benar.',
    explanationIncorrect: 'Ingat: Oval = Start/End, Jajargenjang = Input/Output, Persegi Panjang = Proses, Belah Ketupat = Keputusan.',
  },
  {
    id: 'Q30',
    number: 30,
    iktpId: '2.2.1',
    babId: 'bab2',
    type: 'isian_singkat',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Menentukan hasil klasifikasi kalimat pada flowchart AP-K10-06.',
    prompt:
      'Pada flowchart klasifikasi kalimat (AP-K10-06), kalimat "Tutup pintunya!" tidak berakhiran tanda tanya (?) namun memiliki kata kerja perintah dan tanda seru (!), sehingga output alur tersebut adalah ...',
    acceptedAnswers: ['kalimat perintah', 'perintah'],
    sampleAnswer: 'kalimat perintah',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! Sesuai langkah AP-K10-06, karena ada kata kerja perintah / tanda seru (!), hasilnya adalah "kalimat perintah".',
    explanationIncorrect: 'Jawaban yang tepat adalah "kalimat perintah".',
  },

  // ============================================================================
  // IKTP 2.3.1 — Pengondisian bertingkat (nested if) & Rule-based/ML (5 soal)
  // ============================================================================
  {
    id: 'Q31',
    number: 31,
    iktpId: '2.3.1',
    babId: 'bab2',
    type: 'pg_tunggal',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Menelusuri keluaran algoritma nested if kelulusan (AP-K10-07).',
    prompt:
      'Suatu aturan kelulusan (AP-K10-07) menetapkan: siswa lulus jika nilai akhir >= 75 dan kehadiran >= 80%; namun jika nilai antara 70–74, siswa tetap lulus apabila kehadiran di atas 90%; selain itu tidak lulus. Jika Raka memperoleh nilai 73 dan kehadiran 88%, maka status Raka adalah ...',
    options: [
      'Lulus karena nilai sudah di atas 70',
      'Lulus karena kehadiran di atas 80%',
      'Tidak Lulus karena nilai 73 membutuhkan kehadiran di atas 90%',
      'Lulus bersyarat dengan nilai A',
      'Tidak dapat diproses karena nilai ganjil',
    ],
    correctOptionIndex: 2,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat! Nilai 73 masuk rentang 70–74 sehingga syarat pengecualian menuntut kehadiran > 90%. Karena kehadirannya 88% (<= 90%), Raka Tidak Lulus.',
    explanationIncorrect:
      'Syarat pertama gagal (nilai 73 < 75). Syarat kedua (nilai 70–74) mensyaratkan kehadiran di atas 90%, sedangkan kehadiran Raka baru 88%. Jadi hasilnya Tidak Lulus.',
  },
  {
    id: 'Q32',
    number: 32,
    iktpId: '2.3.1',
    babId: 'bab2',
    type: 'pg_kompleks',
    cognitive: 'C4',
    difficulty: 'Sukar',
    indicator: 'Menelusuri cabang algoritma rule-based DiagnosaKesehatan (BS hlm. 57–58).',
    prompt:
      'Perhatikan logika DiagnosaKesehatan berikut: Jika suhubadan > 37.5 dicek batuk dan sakitkepala; jika tidak (>37.5 tidak terpenuhi) dicek batuk dan sakitkepala untuk diagnosa ringan. Manakah pasangan input dan diagnosa yang BENAR sesuai algoritma di Buku Siswa? (Pilih lebih dari satu jawaban benar)',
    codeSnippet:
      'if suhubadan > 37.5:\n  if batuk == "ya":\n    "terkena Flu atau Infeksi Virus" if sakitkepala=="ya" else "Demam dan Batuk"\n  else:\n    "Demam biasa" if sakitkepala=="ya" else "Demam ringan"\nelse:\n  if batuk == "ya":\n    "kelelahan" if sakitkepala=="ya" else "Batuk ringan"\n  else:\n    "Sakit kepala ringan" if sakitkepala=="ya" else "Kondisi sehat"',
    options: [
      'suhubadan = 38.2, batuk = "ya", sakitkepala = "tidak" → Diagnosa: Demam dan Batuk',
      'suhubadan = 36.8, batuk = "tidak", sakitkepala = "tidak" → Kondisi sehat',
      'suhubadan = 38.0, batuk = "tidak", sakitkepala = "ya" → Diagnosa: Demam biasa',
      'suhubadan = 36.5, batuk = "ya", sakitkepala = "ya" → Diagnosa: Flu atau Infeksi Virus',
    ],
    correctOptionIndices: [0, 1, 2],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Luar biasa! Ketiga kasus pertama sesuai persis dengan cabang nested if pada DiagnosaKesehatan.',
    explanationIncorrect:
      'Untuk suhubadan = 36.5 (tidak > 37.5), batuk = "ya", sakitkepala = "ya", cabang else menghasilkan Diagnosa: kelelahan, bukan Flu/Infeksi Virus.',
  },
  {
    id: 'Q33',
    number: 33,
    iktpId: '2.3.1',
    babId: 'bab2',
    type: 'benar_salah',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Memahami aturan penomoran indeks pada struktur data array.',
    prompt:
      'Pada array A = [10, 2, 30, 4] yang indeks pertamanya dimulai dari angka 0, nilai elemen ke-3 (angka 30) berada pada posisi A[2].',
    correctBoolean: true,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Benar! Jika indeks dimulai dari 0, maka A[0]=10, A[1]=2, A[2]=30, dan A[3]=4.',
    explanationIncorrect:
      'Pernyataan tersebut BENAR. Hitung mulai dari 0: indeks 0 → 10, indeks 1 → 2, indeks 2 → 30.',
  },
  {
    id: 'Q34',
    number: 34,
    iktpId: '2.3.1',
    babId: 'bab2',
    type: 'menjodohkan',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Menghubungkan empat algoritma pengenalan Machine Learning pada Subbab C.7 dengan fungsinya.',
    prompt: 'Jodohkan empat algoritma Machine Learning pada Buku Siswa Bab 2 dengan kegunaan dan konsep khasnya!',
    pairs: [
      { id: 'p1', left: 'Decision Tree', right: 'Struktur pohon berisi Root Node, Decision Node, dan Leaf Node' },
      { id: 'p2', left: 'Linear Regression', right: 'Memprediksi nilai kontinu Y memakai garis Y = a + bX' },
      { id: 'p3', left: 'K-Means Clustering', right: 'Mengelompokkan data ke K klaster berdasarkan jarak ke sentroid' },
      { id: 'p4', left: 'Naive Bayes', right: 'Klasifikasi kelas menggunakan probabilitas prior & bersyarat' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect: 'Tepat! Keempat algoritma ML pada Subbab C.7 teridentifikasi sempurna.',
    explanationIncorrect: 'Cocokkan ciri khas: Tree = Root/Leaf; Regresi = garis Y=a+bX; K-Means = sentroid; Naive Bayes = probabilitas.',
  },
  {
    id: 'Q35',
    number: 35,
    iktpId: '2.3.1',
    babId: 'bab2',
    type: 'isian_singkat',
    cognitive: 'C3',
    difficulty: 'Sukar',
    indicator: 'Menghitung prediksi nilai menggunakan persamaan Regresi Linear.',
    prompt:
      'Diketahui persamaan regresi linear prediksi berat badan dari tinggi badan: Y = -59,6 + (0,7 × X). Jika tinggi badan seseorang X = 180 cm, maka prediksi berat badannya adalah ... kg. (Tulis angka desimal menggunakan koma atau titik)',
    acceptedAnswers: ['66.4', '66,4', '66.4 kg', '66,4 kg'],
    sampleAnswer: '66.4',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! -59,6 + (0,7 × 180) = -59,6 + 126 = 66,4 kg.',
    explanationIncorrect: 'Hitung langkahnya: 0,7 × 180 = 126, lalu -59,6 + 126 = 66,4.',
  },

  // ============================================================================
  // IKTP 2.3.2 — Menggunakan perulangan bersarang (nested loop), Search, Sort (5 soal)
  // ============================================================================
  {
    id: 'Q36',
    number: 36,
    iktpId: '2.3.2',
    babId: 'bab2',
    type: 'pg_tunggal',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Menghitung jumlah eksekusi perintah di dalam nested loop (Uji Kompetensi Bab 2 no. 5).',
    prompt:
      'Perintah print("Loop") dalam potongan kode Python berikut dijalankan sebanyak ...',
    codeSnippet: 'for i in range(3):\n    for j in range(2):\n        print("Loop")',
    options: ['2 kali', '3 kali', '4 kali', '5 kali', '6 kali'],
    correctOptionIndex: 4,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Benar! Loop luar (i) berputar 3 kali, dan setiap 1 putaran luar, loop dalam (j) berputar 2 kali. Total = 3 × 2 = 6 kali.',
    explanationIncorrect:
      'Dalam nested loop, total eksekusi adalah hasil kali jumlah iterasi luar dan dalam: 3 × 2 = 6 kali (bukan 3 + 2).',
  },
  {
    id: 'Q37',
    number: 37,
    iktpId: '2.3.2',
    babId: 'bab2',
    type: 'pg_kompleks',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Membandingkan algoritma Sequential Search dan Binary Search (Tabel 2.1).',
    prompt:
      'Berdasarkan Tabel 2.1 perbandingan Sequential Search dan Binary Search, pernyataan manakah yang BENAR? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Binary Search mewajibkan data array dalam keadaan terurut terlebih dahulu',
      'Sequential Search dapat langsung digunakan pada data yang belum terurut',
      'Untuk 100 data, Binary Search membutuhkan maksimal sekitar 7 kali loop, jauh lebih sedikit dari 100 kali pada Sequential Search',
      'Binary Search selalu memulai pemeriksaan dari indeks 0 lalu maju satu per satu',
    ],
    correctOptionIndices: [0, 1, 2],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Benar! Binary Search butuh data terurut, membelah dua ruang pencarian, dan maksimal 7 kali loop untuk 100 data.',
    explanationIncorrect:
      'Memeriksa dari indeks 0 satu per satu adalah cara kerja Sequential Search, sedangkan Binary Search memeriksa elemen tengah terlebih dahulu.',
  },
  {
    id: 'Q38',
    number: 38,
    iktpId: '2.3.2',
    babId: 'bab2',
    type: 'benar_salah',
    cognitive: 'C4',
    difficulty: 'Sukar',
    indicator: 'Menganalisis perubahan proses pengurutan saat nilai array diubah (Aktivitas AP-K10-08).',
    prompt:
      'Pada kasus AP-K10-08, jika langkah simulasi pertukaran Selection Sort sudah disusun untuk array [15, 25, 13, 5, 30, 40, 7], lalu data diubah menjadi [1, 25, 13, 5, 2, 40, 7], maka urutan langkah pertukaran sebelumnya tetap sama persis tanpa perubahan.',
    correctBoolean: false,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat, pernyataan itu SALAH! Pada array baru, elemen pertama sudah bernilai 1 (terkecil) dan ada angka 2 di indeks 4, sehingga pasangan indeks yang ditukar pada tiap langkah berubah.',
    explanationIncorrect:
      'Pernyataan tersebut SALAH. Nilai elemen yang berubah memengaruhi posisi nilai minimum pada tiap iterasi Selection Sort, sehingga jejak langkah pertukarannya ikut berubah.',
  },
  {
    id: 'Q39',
    number: 39,
    iktpId: '2.3.2',
    babId: 'bab2',
    type: 'menjodohkan',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Membedakan karakteristik algoritma Selection Sort dan Insertion Sort (Tabel 2.2).',
    prompt: 'Jodohkan konsep pengurutan berikut dengan algoritma yang tepat (Selection Sort atau Insertion Sort)!',
    pairs: [
      { id: 'p1', left: 'Memilih elemen terkecil dari sisa array lalu menukarnya ke posisi depan', right: 'Cara kerja Selection Sort' },
      { id: 'p2', left: 'Menyisipkan elemen satu per satu seperti menyusun kartu di tangan', right: 'Cara kerja Insertion Sort' },
      { id: 'p3', left: 'Jumlah pertukaran elemen lebih sedikit', right: 'Karakteristik Selection Sort' },
      { id: 'p4', left: 'Lebih sering menggeser elemen ke kanan untuk menyisipkan nilai', right: 'Karakteristik Insertion Sort' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect: 'Tepat! Perbandingan Tabel 2.2 antara Selection Sort dan Insertion Sort sudah dikuasai.',
    explanationIncorrect: 'Selection = seleksi nilai terkecil & tukar; Insertion = bandingkan ke belakang, geser, dan sisipkan.',
  },
  {
    id: 'Q40',
    number: 40,
    iktpId: '2.3.2',
    babId: 'bab2',
    type: 'isian_singkat',
    cognitive: 'C3',
    difficulty: 'Sukar',
    indicator: 'Menelusuri hasil langkah pertama Selection Sort pada array.',
    prompt:
      'Diketahui array awal [6, 3, 8, 5, 2]. Setelah menyelesaikan tepat 1 langkah pertama Selection Sort menaik (ascending), susunan array menjadi ... (Contoh penulisan: [1, 2, 3, 4, 5])',
    acceptedAnswers: ['[2, 3, 8, 5, 6]', '[2,3,8,5,6]', '2, 3, 8, 5, 6', '2,3,8,5,6'],
    sampleAnswer: '[2, 3, 8, 5, 6]',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! Elemen terkecil adalah 2 (indeks 4), ditukar dengan indeks 0 (6) sehingga menjadi [2, 3, 8, 5, 6].',
    explanationIncorrect: 'Cari nilai terkecil dari [6, 3, 8, 5, 2] yaitu 2, lalu tukar posisinya dengan 6 di awal → [2, 3, 8, 5, 6].',
  },

  // ============================================================================
  // IKTP 2.4.1 — Memperbaiki kode eror dan menjelaskan penyebabnya (5 soal)
  // ============================================================================
  {
    id: 'Q41',
    number: 41,
    iktpId: '2.4.1',
    babId: 'bab2',
    type: 'pg_tunggal',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Menentukan penyebab dan perbaikan kode eror f-string Python (Aktivitas AP-K10-10).',
    prompt:
      'Perhatikan potongan kode Python pada Aktivitas AP-K10-10 berikut:\nBaris 1: usia = int(input("Masukkan usia anda: "))\nBaris 2: print(f"Usia anda adalah {} tahun", usia)\nMengapa baris ke-2 mengalami kesalahan dan bagaimana perbaikannya?',
    options: [
      'Kurang tanda titik koma; tambahkan ; di akhir baris 2',
      'Kurung kurawal {} pada f-string kosong dan variabel usia diletakkan di luar string; ubah menjadi print(f"Usia anda adalah {usia} tahun")',
      'Fungsi int() tidak boleh dipakai pada input(); hapus int()',
      'Fungsi print harus diganti menjadi printf agar terbaca oleh Python',
      'Variabel usia harus ditulis dengan huruf kapital USIA pada baris 2',
    ],
    correctOptionIndex: 1,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat! Dalam f-string Python, nama variabel wajib dituliskan di dalam kurung kurawal {usia} dan tidak dipisah sebagai argumen koma.',
    explanationIncorrect:
      'Python memicu SyntaxError pada f-string dengan {} kosong! Nama variabel harus dimasukkan ke dalam kurung kurawal: print(f"Usia anda adalah {usia} tahun").',
  },
  {
    id: 'Q42',
    number: 42,
    iktpId: '2.4.1',
    babId: 'bab2',
    type: 'pg_kompleks',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Mengelompokkan contoh kasus Syntax Error, Logic Error, dan Runtime Error.',
    prompt:
      'Manakah pernyataan yang BENAR tentang jenis kesalahan kode program (bug) pada Buku Siswa Bab 2? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Menulis pint("Halo dunia") di Python termasuk Syntax Error yang langsung ditolak interpreter',
      'Program C dengan hasil = a - b padahal tujuannya penjumlahan adalah Logic Error yang tidak memunculkan pesan eror sistem',
      'Membagi bilangan dengan angka 0 (a / 0) di C menyebabkan Runtime Error: Division by zero',
      'Menjumlahkan string "10" + 5 di Python termasuk Syntax Error sebelum program dijalankan',
    ],
    correctOptionIndices: [0, 1, 2],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Benar! Salah ketik pint() adalah Syntax Error, salah rumus a - b adalah Logic Error, dan a / 0 adalah Runtime Error.',
    explanationIncorrect:
      'Di Python, "10" + 5 adalah Runtime Error (TypeError) yang muncul saat baris tersebut dieksekusi, bukan Syntax Error.',
  },
  {
    id: 'Q43',
    number: 43,
    iktpId: '2.4.1',
    babId: 'bab2',
    type: 'benar_salah',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Memahami aturan penamaan variabel dan sifat case-sensitive di C, Python, dan Java.',
    prompt:
      'Dalam bahasa pemrograman C, Python, dan Java, penamaan variabel bersifat case-sensitive sehingga variabel bernama "NAMA" dan "nama" dianggap sama oleh komputer.',
    correctBoolean: false,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat, pernyataan itu SALAH! Karena bersifat case-sensitive, huruf kapital dan huruf kecil dibedakan sehingga "NAMA" dan "nama" adalah dua pengenal yang berbeda.',
    explanationIncorrect:
      'Pernyataan tersebut SALAH. Case-sensitive berarti peka huruf besar-kecil: "NAMA" dan "nama" dianggap berbeda.',
  },
  {
    id: 'Q44',
    number: 44,
    iktpId: '2.4.1',
    babId: 'bab2',
    type: 'menjodohkan',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Membedakan sintaks dasar antarbahasa C, Python, dan Java (Tabel 2.4–2.6).',
    prompt: 'Jodohkan potongan sintaks di sebelah kiri dengan bahasa pemrograman dan keterangannya di sebelah kanan!',
    pairs: [
      { id: 'p1', left: '#include <stdio.h> dan printf(...)', right: 'Bahasa C: pustaka I/O dan cetak output' },
      { id: 'p2', left: 'print(...) dan komentar #', right: 'Bahasa Python: cetak output tanpa fungsi main()' },
      { id: 'p3', left: 'public static void main(String[] args)', right: 'Bahasa Java: titik awal eksekusi dalam kelas' },
      { id: 'p4', left: 'Compiler', right: 'Penerjemah source code menjadi kode mesin/executable' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect: 'Mantap! Perbedaan sintaks C, Python, Java, dan peran compiler sudah tepat.',
    explanationIncorrect: 'Ingat: printf = C; print + # = Python; public static void main = Java.',
  },
  {
    id: 'Q45',
    number: 45,
    iktpId: '2.4.1',
    babId: 'bab2',
    type: 'isian_singkat',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Mengetahui nama error tipe data saat membandingkan string input() dengan integer.',
    prompt:
      'Jika pada Python tertulis nilai = input("Nilai: ") tanpa int(), lalu dijalankan if nilai >= 75:, Python menampilkan pesan kesalahan runtime berupa ... (contoh: NameError / SyntaxError / TypeError)',
    acceptedAnswers: ['typeerror', 'type error'],
    sampleAnswer: 'TypeError',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! Membandingkan str dan int dengan >= memicu TypeError.',
    explanationIncorrect: 'Sesuai BS hlm. 92, pesan kesalahannya adalah "TypeError".',
  },

  // ============================================================================
  // IKTP 2.4.2 — Menggabungkan pengondisian dan perulangan (5 soal)
  // ============================================================================
  {
    id: 'Q46',
    number: 46,
    iktpId: '2.4.2',
    babId: 'bab2',
    type: 'pg_tunggal',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Menentukan output program Python gabungan input, percabangan, dan loop Chatbot (AP-K10-12).',
    prompt:
      'Pada program Chatbot Asisten Sekolah (AP-K10-12) yang memakai while True: dan pertanyaan = input("Kamu: ").lower(), jika pengguna mengetikkan "Kapan WAKTU ISTIRAHAT ya?", respons chatbot yang tercetak adalah ...',
    codeSnippet:
      'if "jadwal" in pertanyaan:\n    print("Bot: Jadwal pelajaran...")\nelif "guru" in pertanyaan:\n    print("Bot: Guru pengampu...")\nelif "istirahat" in pertanyaan:\n    print("Bot: Waktu istirahat dimulai pukul 10.15 selama 15 menit.")',
    options: [
      'Bot: Maaf, saya belum mengerti pertanyaan itu.',
      'Bot: Waktu istirahat dimulai pukul 10.15 selama 15 menit.',
      'Bot: Jadwal pelajaran hari ini bisa dilihat di papan pengumuman.',
      'Program berhenti karena terdapat huruf kapital pada input',
      'Terjadi TypeError karena kata lebih dari satu',
    ],
    correctOptionIndex: 1,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Benar! Fungsi .lower() mengubah seluruh kalimat menjadi huruf kecil sehingga kata "istirahat" cocok dengan cabang elif ketiga.',
    explanationIncorrect:
      'Karena .lower() mengubah "ISTIRAHAT" menjadi "istirahat", kondisi "istirahat" in pertanyaan bernilai True.',
  },
  {
    id: 'Q47',
    number: 47,
    iktpId: '2.4.2',
    babId: 'bab2',
    type: 'pg_kompleks',
    cognitive: 'C4',
    difficulty: 'Sukar',
    indicator: 'Menganalisis kerja blok if-elif-else dan while-break pada program Python.',
    prompt:
      'Manakah pernyataan yang BENAR mengenai penggabungan pengondisian dan perulangan dalam Python? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Setiap cabang if, elif, dan else wajib diakhiri tanda titik dua (:) dan bloknya diberi indentasi',
      'Perintah break digunakan untuk menghentikan perulangan while True saat kondisi keluar terpenuhi',
      'Pada program kategori usia pasien (Tabel 2.7), urutan elif usia <= 5: setelah if usia >= 0 and usia <= 1: membuat usia 3 masuk kategori Balita',
      'Pada Python, penulisan if (x > 10) tanpa titik dua adalah sintaks yang valid',
    ],
    correctOptionIndices: [0, 1, 2],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Tepat! Titik dua + indentasi, perintah break untuk keluar loop, dan evaluasi berurutan elif kategori usia semuanya benar.',
    explanationIncorrect:
      'Dalam Python, penulisan if (x > 10) tanpa titik dua (:) di akhir adalah Syntax Error (Uji Kompetensi no. 4).',
  },
  {
    id: 'Q48',
    number: 48,
    iktpId: '2.4.2',
    babId: 'bab2',
    type: 'benar_salah',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Menelusuri hasil program kategori usia pasien (Pengayaan BS hlm. 100).',
    prompt:
      'Pada program pengelompokan usia pasien di klinik (BS hlm. 100), jika nilai variabel usia yang dimasukkan adalah -3, maka program akan menampilkan output "Kategori: Bayi".',
    correctBoolean: false,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat, pernyataan itu SALAH! Pada kondisi pertama tertulis if usia >= 0 and usia <= 1: sehingga usia -3 tidak memenuhi; tapi hati-hati: pada kode asli buku elif usia <= 5: tidak mengecek >= 2 sehingga -3 justru akan masuk elif usia <= 5 ("Kategori: Balita"), bukan "Kategori: Bayi"!',
    explanationIncorrect:
      'Pernyataan tersebut SALAH. Syarat Bayi adalah usia >= 0 and usia <= 1, sehingga -3 tidak akan masuk ke cabang Bayi.',
  },
  {
    id: 'Q49',
    number: 49,
    iktpId: '2.4.2',
    babId: 'bab2',
    type: 'menjodohkan',
    cognitive: 'C3',
    difficulty: 'Sedang',
    indicator: 'Memetakan fungsi metode/kata kunci Python dalam program gabungan loop dan kondisi.',
    prompt: 'Jodohkan kata kunci/fungsi Python di sebelah kiri dengan perannya pada program AP-K10-09 & AP-K10-12!',
    pairs: [
      { id: 'p1', left: 'while True:', right: 'Memulai perulangan yang terus aktif hingga ada perintah keluar' },
      { id: 'p2', left: '.lower()', right: 'Mengubah semua huruf input menjadi huruf kecil sebelum dicek' },
      { id: 'p3', left: 'break', right: 'Keluar dan menghentikan eksekusi perulangan secara langsung' },
      { id: 'p4', left: 'int(input(...))', right: 'Membaca masukan pengguna lalu mengonversinya ke bilangan bulat' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect: 'Tepat sekali! Keempat elemen inti Python sudah terhubung dengan fungsinya.',
    explanationIncorrect: 'Periksa kembali fungsi while True, .lower(), break, dan int(input()).',
  },
  {
    id: 'Q50',
    number: 50,
    iktpId: '2.4.2',
    babId: 'bab2',
    type: 'isian_singkat',
    cognitive: 'C3',
    difficulty: 'Sukar',
    indicator: 'Menelusuri keluaran gabungan perulangan for dan kondisi if modulo dalam Python.',
    prompt:
      'Perhatikan kode Python berikut:\njumlah = 0\nfor i in range(1, 6):\n    if i % 2 == 0:\n        jumlah = jumlah + i\nprint(jumlah)\nNilai yang tercetak oleh program tersebut adalah ... (Tulis angkanya saja)',
    acceptedAnswers: ['6'],
    sampleAnswer: '6',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! range(1, 6) menghasilkan 1, 2, 3, 4, 5. Yang habis dibagi 2 adalah 2 dan 4, sehingga jumlah = 2 + 4 = 6.',
    explanationIncorrect: 'Periksa nilai i dari 1 sampai 5: hanya i=2 dan i=4 yang memenuhi i % 2 == 0, jadi jumlah = 2 + 4 = 6.',
  },

  // ============================================================================
  // IKTP 2.5.1 — Uji kompetensi & refleksi: memperbaiki kode eror & analisis (5 soal)
  // ============================================================================
  {
    id: 'Q51',
    number: 51,
    iktpId: '2.5.1',
    babId: 'bab2',
    type: 'pg_tunggal',
    cognitive: 'C4',
    difficulty: 'Sedang',
    indicator: 'Mengidentifikasi kesalahan pada potongan kode C dengan scanf() (Uji Kompetensi B.4 BS hlm. 98).',
    prompt:
      'Perhatikan potongan kode bahasa C berikut (Uji Kompetensi Bab 2 no. 4):\nint umur;\nprintf("Masukkan umur Anda: ");\nscanf("%d", umur);\nprintf("Umur Anda adalah: %d\\n", umur);\nKesalahan pada kode program tersebut beserta penyebabnya adalah ...',
    options: [
      'Fungsi printf tidak boleh dipakai dua kali dalam fungsi main()',
      'Penulisan scanf("%d", umur); kekurangan operator & sebelum umur karena scanf membutuhkan alamat memori variabel',
      'Variabel umur seharusnya bertipe string agar bisa menerima angka',
      'Format %d pada scanf harus diganti menjadi %s untuk bilangan bulat',
      'Fungsi main() tidak boleh mengembalikan nilai return 0;',
    ],
    correctOptionIndex: 1,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat! Pada bahasa C, scanf("%d", &umur); wajib menyertakan operator alamat (&) agar data masukan disimpan ke lokasi memori variabel umur.',
    explanationIncorrect:
      'Perhatikan baris scanf("%d", umur); — dalam bahasa C, scanf membutuhkan alamat memori (&umur), bukan sekadar nilai variabel umur.',
  },
  {
    id: 'Q52',
    number: 52,
    iktpId: '2.5.1',
    babId: 'bab2',
    type: 'pg_kompleks',
    cognitive: 'C5',
    difficulty: 'Sukar',
    indicator: 'Mengevaluasi dan mengoreksi berbagai kekeliruan penulisan sintaks lintas bahasa.',
    prompt:
      'Dalam soal evaluasi sintaks Python, C, dan Java, manakah potongan kode yang VALID (bebas kesalahan sintaks)? (Pilih lebih dari satu jawaban benar)',
    options: [
      'Python: if x > 10:\n    print("Besar")',
      'C: printf("Halo, dunia!\\n");',
      'Java: System.out.println("Halo, dunia!");',
      'Python: if x > 10 then:\n    print("Besar")',
    ],
    correctOptionIndices: [0, 1, 2],
    maxScore: 2,
    scoringRule: 'Semua benar tanpa pilihan salah = 2; sebagian benar tanpa pilihan salah = 1; ada pilihan salah = 0.',
    explanationCorrect:
      'Benar! Tiga kode pertama masing-masing mematuhi sintaks Python, C, dan Java dengan tepat.',
    explanationIncorrect:
      'Python tidak memakai kata kunci "then" pada struktur if! Bentuk validnya hanya if x > 10:.',
  },
  {
    id: 'Q53',
    number: 53,
    iktpId: '2.5.1',
    babId: 'bab2',
    type: 'benar_salah',
    cognitive: 'C2',
    difficulty: 'Mudah',
    indicator: 'Memahami tujuan refleksi pembelajaran setelah uji kompetensi.',
    prompt:
      'Kegiatan refleksi di akhir Bab 1 dan Bab 2 dinilai berdasarkan jawaban benar atau salah secara ketat layaknya ujian pilihan ganda.',
    correctBoolean: false,
    maxScore: 1,
    scoringRule: 'Benar = 1 poin, Salah = 0 poin.',
    explanationCorrect:
      'Tepat, pernyataan itu SALAH! Sesuai BS hlm. 27 dan 102, refleksi tidak dinilai benar/salah, melainkan mengutamakan kejujuran dan kesadaran diri atas pemahaman serta tantangan belajar.',
    explanationIncorrect:
      'Pernyataan tersebut SALAH. Refleksi bersifat jujur tanpa penilaian benar atau salah untuk membantu guru dan siswa merencanakan tindak lanjut belajar.',
  },
  {
    id: 'Q54',
    number: 54,
    iktpId: '2.5.1',
    babId: 'bab2',
    type: 'menjodohkan',
    cognitive: 'C5',
    difficulty: 'Sukar',
    indicator: 'Memasangkan potongan kode bermasalah dengan perbaikan debugging yang tepat.',
    prompt: 'Jodohkan kode eror di sebelah kiri dengan tindakan perbaikan debugging yang paling tepat di sebelah kanan!',
    pairs: [
      { id: 'p1', left: 'C: scanf("%d", umur);', right: 'Tambahkan & menjadi scanf("%d", &umur);' },
      { id: 'p2', left: 'Java: System.out.println("Halo")', right: 'Tambahkan tanda titik koma (;) di akhir pernyataan' },
      { id: 'p3', left: 'Python: a = "10"; print(a + 5)', right: 'Konversi a menjadi int(a) sebelum dijumlahkan' },
      { id: 'p4', left: 'C Penjumlahan: hasil = a - b;', right: 'Ubah operator logika menjadi hasil = a + b;' },
    ],
    maxScore: 2,
    scoringRule: '4 cocok = 2 poin; 2–3 cocok = 1 poin; <2 cocok = 0 poin.',
    explanationCorrect: 'Sempurna! Kamu berhasil menuntaskan debugging pada C, Java, Python, dan Logic Error sekaligus.',
    explanationIncorrect: 'Periksa penyebab tiap bug: scanf butuh &, Java butuh ;, string+int butuh int(), dan logic error butuh operator +.',
  },
  {
    id: 'Q55',
    number: 55,
    iktpId: '2.5.1',
    babId: 'bab2',
    type: 'isian_singkat',
    cognitive: 'C1',
    difficulty: 'Mudah',
    indicator: 'Menjelaskan istilah proses mencari, menemukan, dan memperbaiki kesalahan dalam kode program.',
    prompt:
      'Proses sistematis untuk mencari, menemukan, menganalisis penyebab, dan memperbaiki kesalahan (bug) di dalam kode program agar berjalan semestinya disebut ...',
    acceptedAnswers: ['debugging', 'debug'],
    sampleAnswer: 'debugging',
    maxScore: 2,
    scoringRule: 'Sesuai kunci = 2 poin, Selain itu = 0 poin.',
    explanationCorrect: 'Benar! Debugging adalah proses mencari, menemukan, dan memperbaiki kesalahan program.',
    explanationIncorrect: 'Jawaban yang tepat adalah "debugging".',
  },
];
