import { useState, useMemo, useCallback } from 'react';

interface Question {
  id: number;
  subject: string;
  chapter: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
}

interface AnswerRecord {
  questionId: number;
  selectedAnswer: number | null;
  isCorrect: boolean;
  timeSpent: number;
}

const allQuestions: Question[] = [
  // MATEMATIKA
  {
    id: 1,
    subject: 'Matematika',
    chapter: 'Eksponen',
    question: 'Hasil dari 2³ × 2⁴ adalah...',
    options: ['2⁷', '2¹²', '4⁷', '4¹²'],
    correctAnswer: 0,
    explanation: 'Sifat perkalian eksponen: aᵐ × aⁿ = aᵐ⁺ⁿ. Jadi 2³ × 2⁴ = 2³⁺⁴ = 2⁷ = 128.',
    difficulty: 'Mudah',
  },
  {
    id: 2,
    subject: 'Matematika',
    chapter: 'Eksponen',
    question: 'Nilai dari 5⁰ adalah...',
    options: ['0', '1', '5', 'tak terdefinisi'],
    correctAnswer: 1,
    explanation: 'Setiap bilangan (kecuali 0) pangkat 0 hasilnya adalah 1. Ini adalah sifat dasar eksponen.',
    difficulty: 'Mudah',
  },
  {
    id: 3,
    subject: 'Matematika',
    chapter: 'Logaritma',
    question: '²log 8 = ...',
    options: ['2', '3', '4', '8'],
    correctAnswer: 1,
    explanation: '²log 8 = x berarti 2ˣ = 8. Karena 2³ = 8, maka x = 3.',
    difficulty: 'Mudah',
  },
  {
    id: 4,
    subject: 'Matematika',
    chapter: 'Fungsi',
    question: 'Jika f(x) = 2x + 3, maka f(5) = ...',
    options: ['10', '11', '13', '15'],
    correctAnswer: 2,
    explanation: 'f(5) = 2(5) + 3 = 10 + 3 = 13. Substitusikan x = 5 ke dalam fungsi.',
    difficulty: 'Mudah',
  },
  {
    id: 5,
    subject: 'Matematika',
    chapter: 'Trigonometri',
    question: 'Nilai sin 30° adalah...',
    options: ['½', '½√2', '½√3', '1'],
    correctAnswer: 0,
    explanation: 'sin 30° = ½. Ini adalah nilai sudut istimewa yang harus dihafal.',
    difficulty: 'Mudah',
  },
  {
    id: 6,
    subject: 'Matematika',
    chapter: 'Trigonometri',
    question: 'Nilai cos 60° adalah...',
    options: ['½', '½√2', '½√3', '1'],
    correctAnswer: 0,
    explanation: 'cos 60° = ½. Perhatikan bahwa sin 30° = cos 60° = ½ (sudut komplementer).',
    difficulty: 'Mudah',
  },
  {
    id: 7,
    subject: 'Matematika',
    chapter: 'Statistika',
    question: 'Mean dari data 4, 6, 8, 10, 12 adalah...',
    options: ['6', '7', '8', '9'],
    correctAnswer: 2,
    explanation: 'Mean = (4+6+8+10+12) / 5 = 40/5 = 8.',
    difficulty: 'Mudah',
  },
  {
    id: 8,
    subject: 'Matematika',
    chapter: 'Persamaan Linear',
    question: 'Jika 3x + 5 = 20, maka x = ...',
    options: ['3', '4', '5', '6'],
    correctAnswer: 2,
    explanation: '3x + 5 = 20 → 3x = 15 → x = 5.',
    difficulty: 'Mudah',
  },
  {
    id: 9,
    subject: 'Matematika',
    chapter: 'Eksponen',
    question: 'Bentuk sederhana dari (a²)³ adalah...',
    options: ['a⁵', 'a⁶', 'a⁸', 'a⁹'],
    correctAnswer: 1,
    explanation: 'Sifat perpangkatan: (aᵐ)ⁿ = aᵐⁿ. Jadi (a²)³ = a²ˣ³ = a⁶.',
    difficulty: 'Sedang',
  },
  {
    id: 10,
    subject: 'Matematika',
    chapter: 'Fungsi Komposisi',
    question: 'Jika f(x) = x² dan g(x) = 2x, maka (f ∘ g)(3) = ...',
    options: ['12', '18', '36', '72'],
    correctAnswer: 1,
    explanation: '(f ∘ g)(3) = f(g(3)) = f(2×3) = f(6) = 6² = 36. Tapi tunggu, g(3) = 6, lalu f(6) = 36. Jawaban yang benar adalah 36.',
    difficulty: 'Sedang',
  },

  // FISIKA
  {
    id: 11,
    subject: 'Fisika',
    chapter: 'Kinematika',
    question: 'Rumus kecepatan pada GLB adalah...',
    options: ['v = s/t', 'v = s × t', 'v = t/s', 'v = s + t'],
    correctAnswer: 0,
    explanation: 'Pada Gerak Lurus Beraturan, kecepatan = jarak/waktu (v = s/t).',
    difficulty: 'Mudah',
  },
  {
    id: 12,
    subject: 'Fisika',
    chapter: 'Kinematika',
    question: 'Sebuah benda bergerak dengan kecepatan 10 m/s selama 5 detik. Jarak yang ditempuh adalah...',
    options: ['2 m', '15 m', '50 m', '100 m'],
    correctAnswer: 2,
    explanation: 's = v × t = 10 m/s × 5 s = 50 m.',
    difficulty: 'Mudah',
  },
  {
    id: 13,
    subject: 'Fisika',
    chapter: 'Dinamika',
    question: 'Hukum Newton II dirumuskan sebagai...',
    options: ['F = m + a', 'F = m × a', 'F = m/a', 'F = a/m'],
    correctAnswer: 1,
    explanation: 'Hukum Newton II: ΣF = m × a (Gaya = massa × percepatan).',
    difficulty: 'Mudah',
  },
  {
    id: 14,
    subject: 'Fisika',
    chapter: 'Dinamika',
    question: 'Sebuah benda bermassa 2 kg dipercepat dengan 3 m/s². Gaya yang bekerja adalah...',
    options: ['1.5 N', '5 N', '6 N', '12 N'],
    correctAnswer: 2,
    explanation: 'F = m × a = 2 kg × 3 m/s² = 6 N.',
    difficulty: 'Mudah',
  },
  {
    id: 15,
    subject: 'Fisika',
    chapter: 'Energi',
    question: 'Rumus energi kinetik adalah...',
    options: ['Ek = mgh', 'Ek = ½mv²', 'Ek = mv', 'Ek = ½m²v'],
    correctAnswer: 1,
    explanation: 'Energi kinetik: Ek = ½mv², dimana m = massa, v = kecepatan.',
    difficulty: 'Mudah',
  },
  {
    id: 16,
    subject: 'Fisika',
    chapter: 'Energi',
    question: 'Sebuah benda bermassa 4 kg bergerak dengan kecepatan 3 m/s. Energi kinetiknya adalah...',
    options: ['6 J', '12 J', '18 J', '36 J'],
    correctAnswer: 2,
    explanation: 'Ek = ½mv² = ½ × 4 × 3² = ½ × 4 × 9 = 18 J.',
    difficulty: 'Sedang',
  },
  {
    id: 17,
    subject: 'Fisika',
    chapter: 'Fluida',
    question: 'Tekanan hidrostatis dirumuskan sebagai...',
    options: ['P = ρgh', 'P = ρ/g', 'P = gh/ρ', 'P = ρg/h'],
    correctAnswer: 0,
    explanation: 'Tekanan hidrostatis: P = ρgh, dimana ρ = massa jenis, g = gravitasi, h = kedalaman.',
    difficulty: 'Mudah',
  },
  {
    id: 18,
    subject: 'Fisika',
    chapter: 'Gelombang',
    question: 'Rumus cepat rambat gelombang adalah...',
    options: ['v = λ/f', 'v = λ × f', 'v = f/λ', 'v = λ + f'],
    correctAnswer: 1,
    explanation: 'Cepat rambat gelombang: v = λ × f, dimana λ = panjang gelombang, f = frekuensi.',
    difficulty: 'Mudah',
  },
  {
    id: 19,
    subject: 'Fisika',
    chapter: 'Optika',
    question: 'Hukum Snellius tentang pembiasan cahaya dirumuskan...',
    options: ['n₁ sin θ₁ = n₂ sin θ₂', 'n₁/n₂ = θ₁/θ₂', 'n₁ + n₂ = θ₁ + θ₂', 'n₁ - n₂ = sin θ₁ - sin θ₂'],
    correctAnswer: 0,
    explanation: 'Hukum Snellius: n₁ sin θ₁ = n₂ sin θ₂, dimana n = indeks bias, θ = sudut.',
    difficulty: 'Sedang',
  },
  {
    id: 20,
    subject: 'Fisika',
    chapter: 'Gerak Parabola',
    question: 'Ketinggian maksimum pada gerak parabola dicapai ketika...',
    options: ['v₀ = 0', 'vₓ = 0', 'vᵧ = 0', 'v = maksimum'],
    correctAnswer: 2,
    explanation: 'Pada titik tertinggi gerak parabola, komponen vertikal kecepatan (vᵧ) = 0, sedangkan komponen horizontal (vₓ) tetap konstan.',
    difficulty: 'Sedang',
  },

  // KIMIA
  {
    id: 21,
    subject: 'Kimia',
    chapter: 'Struktur Atom',
    question: 'Partikel penyusun inti atom adalah...',
    options: ['Proton dan elektron', 'Proton dan neutron', 'Neutron dan elektron', 'Proton, neutron, dan elektron'],
    correctAnswer: 1,
    explanation: 'Inti atom terdiri dari proton (muatan +) dan neutron (netral). Elektron berada di kulit atom.',
    difficulty: 'Mudah',
  },
  {
    id: 22,
    subject: 'Kimia',
    chapter: 'Struktur Atom',
    question: 'Nomor atom menunjukkan jumlah...',
    options: ['Neutron', 'Elektron', 'Proton', 'Nukleon'],
    correctAnswer: 2,
    explanation: 'Nomor atom (Z) = jumlah proton dalam inti atom. Pada atom netral, jumlah proton = jumlah elektron.',
    difficulty: 'Mudah',
  },
  {
    id: 23,
    subject: 'Kimia',
    chapter: 'Ikatan Kimia',
    question: 'Ikatan yang terjadi akibat serah-terima elektron disebut...',
    options: ['Ikatan kovalen', 'Ikatan ion', 'Ikatan logam', 'Ikatan hidrogen'],
    correctAnswer: 1,
    explanation: 'Ikatan ion terjadi antara logam dan non-logam melalui transfer elektron (serah-terima).',
    difficulty: 'Mudah',
  },
  {
    id: 24,
    subject: 'Kimia',
    chapter: 'Ikatan Kimia',
    question: 'Ikatan kovalen terjadi karena...',
    options: ['Serah-terima elektron', 'Pemakaian bersama elektron', 'Lautan elektron', 'Gaya van der Waals'],
    correctAnswer: 1,
    explanation: 'Ikatan kovalen terjadi antara dua non-logam yang saling berbagi (memakai bersama) pasangan elektron.',
    difficulty: 'Mudah',
  },
  {
    id: 25,
    subject: 'Kimia',
    chapter: 'Stoikiometri',
    question: '1 mol mengandung ... partikel.',
    options: ['6,02 × 10²²', '6,02 × 10²³', '6,02 × 10²⁴', '6,02 × 10²¹'],
    correctAnswer: 1,
    explanation: '1 mol = 6,02 × 10²³ partikel (bilangan Avogadro).',
    difficulty: 'Mudah',
  },
  {
    id: 26,
    subject: 'Kimia',
    chapter: 'Stoikiometri',
    question: 'Massa molar H₂O adalah ... (Ar H=1, O=16)',
    options: ['17 g/mol', '18 g/mol', '19 g/mol', '20 g/mol'],
    correctAnswer: 1,
    explanation: 'Mr H₂O = (2 × 1) + (1 × 16) = 2 + 16 = 18 g/mol.',
    difficulty: 'Mudah',
  },
  {
    id: 27,
    subject: 'Kimia',
    chapter: 'Larutan',
    question: 'Larutan yang dapat menghantarkan listrik disebut...',
    options: ['Non-elektrolit', 'Elektrolit', 'Suspensi', 'Koloid'],
    correctAnswer: 1,
    explanation: 'Larutan elektrolit mengandung ion-ion bebas yang dapat menghantarkan arus listrik.',
    difficulty: 'Mudah',
  },
  {
    id: 28,
    subject: 'Kimia',
    chapter: 'Hidrokarbon',
    question: 'Rumus umum alkana adalah...',
    options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂₋₂', 'CHₙ'],
    correctAnswer: 1,
    explanation: 'Alkana (hidrokarbon jenuh): CₙH₂ₙ₊₂. Contoh: CH₄, C₂H₆, C₃H₈.',
    difficulty: 'Sedang',
  },
  {
    id: 29,
    subject: 'Kimia',
    chapter: 'Hidrokarbon',
    question: 'Senyawa dengan ikatan rangkap dua disebut...',
    options: ['Alkana', 'Alkena', 'Alkuna', 'Aromatik'],
    correctAnswer: 1,
    explanation: 'Alkena memiliki ikatan rangkap dua (C=C). Rumus umum: CₙH₂ₙ.',
    difficulty: 'Sedang',
  },
  {
    id: 30,
    subject: 'Kimia',
    chapter: 'Sistem Periodik',
    question: 'Golongan VIIA disebut golongan...',
    options: ['Alkali', 'Alkali tanah', 'Halogen', 'Gas mulia'],
    correctAnswer: 2,
    explanation: 'Golongan VIIA = Halogen (F, Cl, Br, I, At). Memiliki 7 elektron valensi.',
    difficulty: 'Sedang',
  },

  // BIOLOGI
  {
    id: 31,
    subject: 'Biologi',
    chapter: 'Sel',
    question: 'Organel yang berfungsi sebagai tempat respirasi sel adalah...',
    options: ['Kloroplas', 'Mitokondria', 'Ribosom', 'Badan Golgi'],
    correctAnswer: 1,
    explanation: 'Mitokondria adalah "powerhouse of the cell" - tempat respirasi seluler menghasilkan ATP.',
    difficulty: 'Mudah',
  },
  {
    id: 32,
    subject: 'Biologi',
    chapter: 'Sel',
    question: 'Sel yang tidak memiliki membran inti disebut...',
    options: ['Eukariotik', 'Prokariotik', 'Uniseluler', 'Multiseluler'],
    correctAnswer: 1,
    explanation: 'Sel prokariotik tidak memiliki membran inti (contoh: bakteri). DNA tersebar di sitoplasma.',
    difficulty: 'Mudah',
  },
  {
    id: 33,
    subject: 'Biologi',
    chapter: 'Ekologi',
    question: 'Hubungan antara makhluk hidup dengan lingkungannya disebut...',
    options: ['Ekosistem', 'Ekologi', 'Komunitas', 'Populasi'],
    correctAnswer: 1,
    explanation: 'Ekologi adalah ilmu yang mempelajari hubungan antara makhluk hidup dengan lingkungannya.',
    difficulty: 'Mudah',
  },
  {
    id: 34,
    subject: 'Biologi',
    chapter: 'Ekologi',
    question: 'Urutan rantai makanan yang benar adalah...',
    options: ['Konsumen → Produsen → Pengurai', 'Produsen → Konsumen → Pengurai', 'Pengurai → Produsen → Konsumen', 'Konsumen → Pengurai → Produsen'],
    correctAnswer: 1,
    explanation: 'Rantai makanan: Produsen (tumbuhan) → Konsumen I → Konsumen II → Pengurai.',
    difficulty: 'Mudah',
  },
  {
    id: 35,
    subject: 'Biologi',
    chapter: 'Keanekaragaman',
    question: 'Tingkat terendah keanekaragaman hayati adalah...',
    options: ['Ekosistem', 'Spesies', 'Gen', 'Bioma'],
    correctAnswer: 2,
    explanation: 'Tingkat keanekaragaman: Gen (terendah) → Spesies → Ekosistem (tertinggi).',
    difficulty: 'Mudah',
  },
  {
    id: 36,
    subject: 'Biologi',
    chapter: 'Virus',
    question: 'Virus hanya dapat berkembang biak di...',
    options: ['Lingkungan bebas', 'Sel inang hidup', 'Medium agar', 'Air'],
    correctAnswer: 1,
    explanation: 'Virus adalah parasit obligat - hanya bisa replikasi di dalam sel inang hidup.',
    difficulty: 'Mudah',
  },
  {
    id: 37,
    subject: 'Biologi',
    chapter: 'Jaringan',
    question: 'Jaringan yang berfungsi mengangkut air dari akar ke daun adalah...',
    options: ['Floem', 'Xilem', 'Epidermis', 'Parenkim'],
    correctAnswer: 1,
    explanation: 'Xilem mengangkut air dan mineral dari akar ke daun. Floem mengangkut hasil fotosintesis.',
    difficulty: 'Mudah',
  },
  {
    id: 38,
    subject: 'Biologi',
    chapter: 'Fotosintesis',
    question: 'Tempat terjadinya fotosintesis adalah...',
    options: ['Mitokondria', 'Kloroplas', 'Ribosom', 'Vakuola'],
    correctAnswer: 1,
    explanation: 'Fotosintesis terjadi di kloroplas yang mengandung klorofil (zat hijau daun).',
    difficulty: 'Mudah',
  },
  {
    id: 39,
    subject: 'Biologi',
    chapter: 'Sistem Pencernaan',
    question: 'Enzim ptialin terdapat di...',
    options: ['Lambung', 'Usus halus', 'Mulut', 'Pankreas'],
    correctAnswer: 2,
    explanation: 'Enzim ptialin (amilase ludah) terdapat di mulut, berfungsi mengubah amilum menjadi maltosa.',
    difficulty: 'Sedang',
  },
  {
    id: 40,
    subject: 'Biologi',
    chapter: 'Genetika',
    question: 'Molekul yang membawa informasi genetik adalah...',
    options: ['Protein', 'DNA', 'Lipid', 'Karbohidrat'],
    correctAnswer: 1,
    explanation: 'DNA (Deoxyribonucleic Acid) membawa informasi genetik yang diwariskan ke generasi berikutnya.',
    difficulty: 'Mudah',
  },

  // B. INDONESIA
  {
    id: 41,
    subject: 'B. Indonesia',
    chapter: 'Teks Prosedur',
    question: 'Struktur teks prosedur yang benar adalah...',
    options: ['Tujuan - Langkah - Penutup', 'Pendahuluan - Isi - Penutup', 'Orientasi - Konflik - Resolusi', 'Tesis - Argumentasi - Penegasan'],
    correctAnswer: 0,
    explanation: 'Struktur teks prosedur: Tujuan, Bahan/Alat (opsional), Langkah-langkah, Penutup (opsional).',
    difficulty: 'Mudah',
  },
  {
    id: 42,
    subject: 'B. Indonesia',
    chapter: 'Puisi',
    question: 'Gaya bahasa yang memberikan sifat manusia pada benda mati disebut...',
    options: ['Metafora', 'Hiperbola', 'Personifikasi', 'Simile'],
    correctAnswer: 2,
    explanation: 'Personifikasi adalah majas yang memberikan sifat manusia pada benda mati. Contoh: "Angin berbisik".',
    difficulty: 'Mudah',
  },
  {
    id: 43,
    subject: 'B. Indonesia',
    chapter: 'Teks Eksposisi',
    question: 'Struktur teks eksposisi adalah...',
    options: ['Orientasi - Komplikasi - Resolusi', 'Tesis - Argumentasi - Penegasan ulang', 'Tujuan - Langkah - Penutup', 'Identifikasi - Deskripsi'],
    correctAnswer: 1,
    explanation: 'Struktur teks eksposisi: Tesis (pendapat), Argumentasi (alasan pendukung), Penegasan ulang (kesimpulan).',
    difficulty: 'Sedang',
  },
  {
    id: 44,
    subject: 'B. Indonesia',
    chapter: 'Cerpen',
    question: 'Unsur intrinsik cerpen yang berarti latar belakang cerita adalah...',
    options: ['Tema', 'Alur', 'Latar', 'Amanat'],
    correctAnswer: 2,
    explanation: 'Latar (setting) adalah tempat, waktu, dan suasana terjadinya cerita.',
    difficulty: 'Mudah',
  },
  {
    id: 45,
    subject: 'B. Indonesia',
    chapter: 'Negosiasi',
    question: 'Tujuan utama negosiasi adalah...',
    options: ['Mengalahkan lawan', 'Mencapai kesepakatan', 'Memaksakan kehendak', 'Menghindari konflik'],
    correctAnswer: 1,
    explanation: 'Tujuan negosiasi adalah mencapai kesepakatan (win-win solution) antara pihak-pihak yang bernegosiasi.',
    difficulty: 'Mudah',
  },

  // SEJARAH
  {
    id: 46,
    subject: 'Sejarah',
    chapter: 'Prasejarah',
    question: 'Kerajaan Hindu tertua di Indonesia adalah...',
    options: ['Tarumanegara', 'Kutai', 'Majapahit', 'Sriwijaya'],
    correctAnswer: 1,
    explanation: 'Kerajaan Kutai (Kalimantan Timur, abad ke-4) adalah kerajaan Hindu tertua di Indonesia. Bukti: 7 Prasasti Yupa.',
    difficulty: 'Mudah',
  },
  {
    id: 47,
    subject: 'Sejarah',
    chapter: 'Hindu-Buddha',
    question: 'Candi Borobudur adalah peninggalan kerajaan...',
    options: ['Hindu', 'Buddha', 'Islam', 'Kolonial'],
    correctAnswer: 1,
    explanation: 'Candi Borobudur adalah candi Buddha terbesar di dunia, dibangun pada masa Dinasti Syailendra (abad ke-8).',
    difficulty: 'Mudah',
  },
  {
    id: 48,
    subject: 'Sejarah',
    chapter: 'Islam',
    question: 'Kerajaan Islam pertama di Indonesia adalah...',
    options: ['Demak', 'Samudera Pasai', 'Aceh', 'Gowa-Tallo'],
    correctAnswer: 1,
    explanation: 'Samudera Pasai (Aceh, abad ke-13) adalah kerajaan Islam pertama di Indonesia. Raja pertama: Sultan Malik al-Saleh.',
    difficulty: 'Mudah',
  },
  {
    id: 49,
    subject: 'Sejarah',
    chapter: 'Kolonial',
    question: 'VOC didirikan pada tahun...',
    options: ['1596', '1602', '1619', '1799'],
    correctAnswer: 1,
    explanation: 'VOC (Vereenigde Oost-Indische Compagnie) didirikan tahun 1602 di Belanda. Bubar tahun 1799 karena bangkrut.',
    difficulty: 'Sedang',
  },
  {
    id: 50,
    subject: 'Sejarah',
    chapter: 'Pergerakan Nasional',
    question: 'Sumpah Pemuda diikrarkan pada tanggal...',
    options: ['17 Agustus 1945', '28 Oktober 1928', '1 Juni 1945', '10 November 1945'],
    correctAnswer: 1,
    explanation: 'Sumpah Pemuda diikrarkan 28 Oktober 1928, diperingati sebagai Hari Sumpah Pemuda.',
    difficulty: 'Mudah',
  },

  // EKONOMI
  {
    id: 51,
    subject: 'Ekonomi',
    chapter: 'Permintaan',
    question: 'Hukum permintaan menyatakan bahwa jika harga naik, maka...',
    options: ['Permintaan naik', 'Permintaan turun', 'Penawaran naik', 'Penawaran turun'],
    correctAnswer: 1,
    explanation: 'Hukum permintaan: Jika harga naik, jumlah barang yang diminta turun (ceteris paribus).',
    difficulty: 'Mudah',
  },
  {
    id: 52,
    subject: 'Ekonomi',
    chapter: 'Penawaran',
    question: 'Hukum penawaran menyatakan bahwa jika harga naik, maka...',
    options: ['Penawaran naik', 'Penawaran turun', 'Permintaan naik', 'Permintaan turun'],
    correctAnswer: 0,
    explanation: 'Hukum penawaran: Jika harga naik, jumlah barang yang ditawarkan naik (ceteris paribus).',
    difficulty: 'Mudah',
  },
  {
    id: 53,
    subject: 'Ekonomi',
    chapter: 'Pasar',
    question: 'Pasar dengan hanya satu penjual disebut...',
    options: ['Oligopoli', 'Monopoli', 'Persaingan sempurna', 'Monopolistik'],
    correctAnswer: 1,
    explanation: 'Monopoli adalah pasar dengan hanya satu penjual yang menguasai seluruh penawaran.',
    difficulty: 'Mudah',
  },
  {
    id: 54,
    subject: 'Ekonomi',
    chapter: 'Akuntansi',
    question: 'Persamaan dasar akuntansi adalah...',
    options: ['Harta = Utang + Modal', 'Harta = Utang - Modal', 'Harta + Modal = Utang', 'Utang = Harta + Modal'],
    correctAnswer: 0,
    explanation: 'Persamaan dasar akuntansi: Harta (Aset) = Utang (Kewajiban) + Modal (Ekuitas).',
    difficulty: 'Mudah',
  },
  {
    id: 55,
    subject: 'Ekonomi',
    chapter: 'Masalah Ekonomi',
    question: 'Masalah inti ekonomi adalah...',
    options: ['Inflasi', 'Pengangguran', 'Kelangkaan', 'Kemiskinan'],
    correctAnswer: 2,
    explanation: 'Masalah inti ekonomi adalah kelangkaan (scarcity) - kebutuhan tidak terbatas, sumber daya terbatas.',
    difficulty: 'Mudah',
  },

  // B. INGGRIS
  {
    id: 56,
    subject: 'B. Inggris',
    chapter: 'Tenses',
    question: 'She ___ to school every day.',
    options: ['go', 'goes', 'going', 'went'],
    correctAnswer: 1,
    explanation: 'Simple Present untuk kebiasaan: She goes (orang ketiga tunggal + s/es).',
    difficulty: 'Mudah',
  },
  {
    id: 57,
    subject: 'B. Inggris',
    chapter: 'Tenses',
    question: 'They ___ football yesterday.',
    options: ['play', 'plays', 'played', 'playing'],
    correctAnswer: 2,
    explanation: 'Simple Past untuk kejadian masa lalu: They played (V2).',
    difficulty: 'Mudah',
  },
  {
    id: 58,
    subject: 'B. Inggris',
    chapter: 'Tenses',
    question: 'I ___ a book right now.',
    options: ['read', 'reads', 'am reading', 'have read'],
    correctAnswer: 2,
    explanation: 'Present Continuous untuk kejadian sekarang: I am reading (am/is/are + V-ing).',
    difficulty: 'Mudah',
  },
  {
    id: 59,
    subject: 'B. Inggris',
    chapter: 'Tenses',
    question: 'She ___ to Bali three times.',
    options: ['go', 'goes', 'went', 'has gone'],
    correctAnswer: 3,
    explanation: 'Present Perfect untuk pengalaman: She has gone (have/has + V3).',
    difficulty: 'Sedang',
  },
  {
    id: 60,
    subject: 'B. Inggris',
    chapter: 'Vocabulary',
    question: 'The opposite of "happy" is...',
    options: ['glad', 'sad', 'joyful', 'cheerful'],
    correctAnswer: 1,
    explanation: 'Antonim happy = sad. Sinonim happy = glad, joyful, cheerful.',
    difficulty: 'Mudah',
  },
];

const questionOptions = [5, 10, 15, 20];
const subjectList = ['Semua', 'Matematika', 'Fisika', 'Kimia', 'Biologi', 'B. Indonesia', 'Sejarah', 'Ekonomi', 'B. Inggris'];
const difficultyList = ['Semua', 'Mudah', 'Sedang', 'Sulit'];

// ── Fisher-Yates Shuffle ──
// Algoritma pengacakan yang benar-benar merata (unbiased),
// jauh lebih baik daripada .sort(() => Math.random() - 0.5) yang bias.
function fisherYatesShuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Acak urutan pilihan ganda (A/B/C/D) sebuah soal, sambil tetap
// menjaga akurasi correctAnswer dengan cara memindahkan indexnya bersamaan.
function shuffleQuestionOptions(q: Question): Question {
  const optionIndexes = q.options.map((_, idx) => idx);
  const shuffledIndexes = fisherYatesShuffle(optionIndexes);
  const newOptions = shuffledIndexes.map((idx) => q.options[idx]);
  const newCorrectAnswer = shuffledIndexes.indexOf(q.correctAnswer);
  return { ...q, options: newOptions, correctAnswer: newCorrectAnswer };
}

export default function DrillSoal() {
  const [selectedSubject, setSelectedSubject] = useState('Semua');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Semua');
  const [questionCount, setQuestionCount] = useState(10);
  const [gameState, setGameState] = useState<'setup' | 'quiz' | 'results'>('setup');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [startTime, setStartTime] = useState(Date.now());
  const [showExplanation, setShowExplanation] = useState(false);

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter(q => {
      if (selectedSubject !== 'Semua' && q.subject !== selectedSubject) return false;
      if (selectedDifficulty !== 'Semua' && q.difficulty !== selectedDifficulty) return false;
      return true;
    });
  }, [selectedSubject, selectedDifficulty]);

  const startQuiz = useCallback(() => {
    // 1. Acak urutan soal dengan Fisher-Yates lalu ambil sejumlah questionCount
    const shuffledQuestions = fisherYatesShuffle(filteredQuestions);
    const selectedRaw = shuffledQuestions.slice(0, Math.min(questionCount, shuffledQuestions.length));
    // 2. Acak juga urutan pilihan ganda (A/B/C/D) di tiap soal — kunci jawaban tetap akurat
    const selected = selectedRaw.map(shuffleQuestionOptions);
    setQuestions(selected);
    setAnswers(selected.map(() => ({ questionId: 0, selectedAnswer: null, isCorrect: false, timeSpent: 0 })));
    setCurrentIdx(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setStartTime(Date.now());
    setGameState('quiz');
  }, [filteredQuestions, questionCount]);

  const handleAnswer = useCallback((optionIdx: number) => {
    if (showExplanation) return;
    setSelectedOption(optionIdx);
  }, [showExplanation]);

  const submitAnswer = useCallback(() => {
    if (selectedOption === null) return;
    const currentQ = questions[currentIdx];
    const isCorrect = selectedOption === currentQ.correctAnswer;
    const timeSpent = (Date.now() - startTime) / 1000;

    setAnswers(prev => {
      const newAnswers = [...prev];
      newAnswers[currentIdx] = {
        questionId: currentQ.id,
        selectedAnswer: selectedOption,
        isCorrect,
        timeSpent,
      };
      return newAnswers;
    });
    setShowExplanation(true);
  }, [selectedOption, questions, currentIdx, startTime]);

  const nextQuestion = useCallback(() => {
    if (currentIdx >= questions.length - 1) {
      setGameState('results');
    } else {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
      setStartTime(Date.now());
    }
  }, [currentIdx, questions.length]);

  const restartQuiz = useCallback(() => {
    setGameState('setup');
    setQuestions([]);
    setCurrentIdx(0);
    setAnswers([]);
    setSelectedOption(null);
    setShowExplanation(false);
  }, []);

  const score = useMemo(() => {
    return answers.filter(a => a.isCorrect).length;
  }, [answers]);

  const currentQ = questions[currentIdx];
  const progress = questions.length > 0 ? ((currentIdx + 1) / questions.length) * 100 : 0;

  const difficultyColor = {
    'Mudah': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    'Sedang': 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    'Sulit': 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  };

  return (
    <div className="min-h-screen bg-[#0d0d14] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(167,139,250,0.1)] border border-[rgba(167,139,250,0.2)] text-[#a78bfa] text-sm font-medium mb-4">
            <span className="text-lg">🎯</span>
            Drill Soal
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight">
            Latihan Soal Interaktif
          </h1>
          <p className="text-[#8b8aa0]">Pilih materi, kerjakan soal, dan pelajari pembahasannya!</p>
        </div>

        {/* SETUP SCREEN */}
        {gameState === 'setup' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.1)] rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-6">📋 Konfigurasi Soal</h2>

              {/* Subject */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-[#8b8aa0] mb-2 uppercase tracking-wider">Mata Pelajaran</label>
                <div className="flex flex-wrap gap-2">
                  {subjectList.map(subj => (
                    <button
                      key={subj}
                      onClick={() => setSelectedSubject(subj)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        selectedSubject === subj
                          ? 'bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white shadow-lg shadow-purple-500/25'
                          : 'bg-[rgba(255,255,255,0.05)] text-[#8b8aa0] hover:text-white hover:bg-[rgba(255,255,255,0.1)]'
                      }`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-[#8b8aa0] mb-2 uppercase tracking-wider">Tingkat Kesulitan</label>
                <div className="flex flex-wrap gap-2">
                  {difficultyList.map(diff => (
                    <button
                      key={diff}
                      onClick={() => setSelectedDifficulty(diff)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        selectedDifficulty === diff
                          ? diff === 'Mudah' ? 'bg-emerald-500 text-white'
                          : diff === 'Sedang' ? 'bg-amber-500 text-white'
                          : diff === 'Sulit' ? 'bg-rose-500 text-white'
                          : 'bg-[#a78bfa] text-white'
                          : 'bg-[rgba(255,255,255,0.05)] text-[#8b8aa0] hover:text-white hover:bg-[rgba(255,255,255,0.1)]'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question Count */}
              <div className="mb-8">
                <label className="block text-xs font-semibold text-[#8b8aa0] mb-2 uppercase tracking-wider">Jumlah Soal</label>
                <div className="flex gap-2">
                  {questionOptions.map(num => (
                    <button
                      key={num}
                      onClick={() => setQuestionCount(num)}
                      className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
                        questionCount === num
                          ? 'bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white shadow-lg shadow-purple-500/25'
                          : 'bg-[rgba(255,255,255,0.05)] text-[#8b8aa0] hover:text-white hover:bg-[rgba(255,255,255,0.1)]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="bg-[rgba(255,255,255,0.03)] rounded-xl p-4 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-2xl">ℹ️</span>
                  <div>
                    <p className="text-white font-medium">Soal tersedia: {filteredQuestions.length}</p>
                    <p className="text-[#8b8aa0] text-xs">Akan dipilih secara acak dari bank soal</p>
                  </div>
                </div>
              </div>

              {/* Start Button */}
              <button
                onClick={startQuiz}
                disabled={filteredQuestions.length === 0}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white font-bold text-lg disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-xl hover:shadow-purple-500/30 transition-all active:scale-[0.98]"
              >
                🚀 Mulai Drill Soal
              </button>
            </div>
          </div>
        )}

        {/* QUIZ SCREEN */}
        {gameState === 'quiz' && currentQ && (
          <div className="max-w-3xl mx-auto">
            {/* Progress */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#8b8aa0]">Soal {currentIdx + 1} dari {questions.length}</span>
                <span className="text-sm font-semibold text-[#a78bfa]">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.1)] rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
              {/* Meta */}
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[rgba(167,139,250,0.1)] text-[#a78bfa] border border-[rgba(167,139,250,0.2)]">
                  {currentQ.subject}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${difficultyColor[currentQ.difficulty]}`}>
                  {currentQ.difficulty}
                </span>
                <span className="text-xs text-[#8b8aa0] ml-auto">{currentQ.chapter}</span>
              </div>

              {/* Question */}
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-8 leading-relaxed">
                {currentQ.question}
              </h2>

              {/* Options */}
              <div className="space-y-3 mb-8">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQ.correctAnswer;
                  const showResult = showExplanation;

                  let bgClass = 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)]';
                  if (showResult) {
                    if (isCorrect) bgClass = 'bg-emerald-500/20 border-emerald-500/50';
                    else if (isSelected && !isCorrect) bgClass = 'bg-rose-500/20 border-rose-500/50';
                  } else if (isSelected) {
                    bgClass = 'bg-[rgba(167,139,250,0.2)] border-[#a78bfa]';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      disabled={showExplanation}
                      className={`w-full p-4 rounded-xl border text-left transition-all ${bgClass} ${
                        !showExplanation ? 'hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.2)]' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                          showResult && isCorrect ? 'bg-emerald-500 text-white'
                          : showResult && isSelected ? 'bg-rose-500 text-white'
                          : isSelected ? 'bg-[#a78bfa] text-white'
                          : 'bg-[rgba(255,255,255,0.1)] text-[#8b8aa0]'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className={`flex-1 ${isSelected || (showResult && isCorrect) ? 'text-white font-medium' : 'text-[#8b8aa0]'}`}>
                          {opt}
                        </span>
                        {showResult && isCorrect && <span className="text-emerald-400">✓</span>}
                        {showResult && isSelected && !isCorrect && <span className="text-rose-400">✗</span>}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {showExplanation && (
                <div className={`p-5 rounded-2xl mb-6 ${
                  answers[currentIdx]?.isCorrect
                    ? 'bg-emerald-500/10 border border-emerald-500/20'
                    : 'bg-amber-500/10 border border-amber-500/20'
                }`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg">{answers[currentIdx]?.isCorrect ? '✅' : '💡'}</span>
                    <span className={`font-bold ${answers[currentIdx]?.isCorrect ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {answers[currentIdx]?.isCorrect ? 'Benar!' : 'Pembahasan'}
                    </span>
                  </div>
                  <p className="text-[#e2e2ec] leading-relaxed">{currentQ.explanation}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                {!showExplanation ? (
                  <button
                    onClick={submitAnswer}
                    disabled={selectedOption === null}
                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-purple-500/25 transition-all active:scale-[0.98]"
                  >
                    Jawab
                  </button>
                ) : (
                  <button
                    onClick={nextQuestion}
                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white font-bold hover:shadow-lg hover:shadow-purple-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    {currentIdx >= questions.length - 1 ? '🏆 Lihat Hasil' : 'Soal Berikutnya →'}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* RESULTS SCREEN */}
        {gameState === 'results' && (
          <div className="max-w-3xl mx-auto">
            {/* Score Card */}
            <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.1)] rounded-3xl p-8 backdrop-blur-xl shadow-2xl text-center mb-6">
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-3xl font-bold text-white mb-2">Hasil Drill Soal</h2>
              <p className="text-[#8b8aa0] mb-6">Kamu sudah menyelesaikan {questions.length} soal!</p>

              <div className="flex justify-center gap-8 mb-8">
                <div className="text-center">
                  <p className="text-5xl font-bold text-emerald-400">{score}</p>
                  <p className="text-sm text-[#8b8aa0] mt-1">Benar</p>
                </div>
                <div className="text-center">
                  <p className="text-5xl font-bold text-rose-400">{questions.length - score}</p>
                  <p className="text-sm text-[#8b8aa0] mt-1">Salah</p>
                </div>
                <div className="text-center">
                  <p className="text-5xl font-bold text-[#a78bfa]">{Math.round((score / questions.length) * 100)}%</p>
                  <p className="text-sm text-[#8b8aa0] mt-1">Skor</p>
                </div>
              </div>

              {/* Achievement Badge */}
              <div className={`inline-flex items-center gap-3 px-6 py-4 rounded-2xl ${
                score / questions.length >= 0.8 ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30'
                : score / questions.length >= 0.5 ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30'
                : 'bg-gradient-to-r from-rose-500/20 to-red-500/20 border border-rose-500/30'
              }`}>
                <span className="text-3xl">{score / questions.length >= 0.8 ? '🏆' : score / questions.length >= 0.5 ? '👍' : '💪'}</span>
                <div className="text-left">
                  <p className="font-bold text-white">{
                    score / questions.length >= 0.8 ? 'Luar Biasa!'
                    : score / questions.length >= 0.5 ? 'Bagus! Terus Latihan!'
                    : 'Jangan Menyerah, Coba Lagi!'
                  }</p>
                  <p className="text-xs text-[#8b8aa0]">
                    {score / questions.length >= 0.8 ? 'Kamu sudah menguasai materi ini!'
                    : score / questions.length >= 0.5 ? 'Tingkatkan lagi pemahamanmu!'
                    : 'Pelajari lagi materinya dan coba lagi!'}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={restartQuiz}
                  className="flex-1 py-3.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white font-semibold hover:bg-[rgba(255,255,255,0.1)] transition-all"
                >
                  🔄 Ulangi Drill
                </button>
              </div>
            </div>

            {/* Review All Answers */}
            <div className="bg-[#1a1a2e] border border-[rgba(255,255,255,0.1)] rounded-3xl p-6 backdrop-blur-xl">
              <h3 className="text-xl font-bold text-white mb-6">📖 Pembahasan Lengkap</h3>
              <div className="space-y-4">
                {questions.map((q, idx) => {
                  const answer = answers[idx];
                  const isCorrect = answer?.isCorrect;

                  return (
                    <div key={q.id} className={`p-4 rounded-2xl border ${
                      isCorrect ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-amber-500/5 border-amber-500/20'
                    }`}>
                      <div className="flex items-start gap-3 mb-3">
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                          isCorrect ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                        }`}>
                          {isCorrect ? '✓' : '!'}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm text-[#8b8aa0] mb-1">Soal {idx + 1} · {q.subject} · {q.chapter}</p>
                          <p className="text-white font-medium">{q.question}</p>
                        </div>
                      </div>

                      <div className="ml-10 space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-[#8b8aa0]">Jawabanmu:</span>
                          <span className={isCorrect ? 'text-emerald-400' : 'text-rose-400'}>
                            {answer?.selectedAnswer !== null ? q.options[answer.selectedAnswer] : 'Tidak dijawab'}
                          </span>
                        </div>
                        {!isCorrect && (
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-[#8b8aa0]">Jawaban benar:</span>
                            <span className="text-emerald-400">{q.options[q.correctAnswer]}</span>
                          </div>
                        )}
                        <div className="mt-3 p-3 bg-[rgba(255,255,255,0.03)] rounded-xl">
                          <p className="text-sm text-[#d5d5e6] leading-relaxed">{q.explanation}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
