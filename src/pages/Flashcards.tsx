import { useState, useEffect } from 'react';

interface FlashcardData {
  id: number;
  question: string;
  answer: string;
  category: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
}

interface SubjectData {
  id: string;
  name: string;
  icon: string;
  color: string;
  cards: FlashcardData[];
}

const allFlashcards: SubjectData[] = [
  /* ════════════════════════════════════════ */
  /*   📐 MATEMATIKA                            */
  /* ════════════════════════════════════════ */
  {
    id: 'mat',
    name: 'Matematika',
    icon: '📐',
    color: '#a78bfa',
    cards: [
      { id: 1, question: 'Apa yang dimaksud dengan eksponen?', answer: 'Eksponen (pangkat) adalah bentuk perkalian berulang dari suatu bilangan.\n\nContoh: aⁿ = a × a × a × ... × a (sebanyak n faktor)', category: 'Eksponen', difficulty: 'Mudah' },
      { id: 2, question: 'Sebutkan sifat-sifat utama eksponen!', answer: '1. aᵐ × aⁿ = aᵐ⁺ⁿ (perkalian)\n2. aᵐ : aⁿ = aᵐ⁻ⁿ (pembagian)\n3. (aᵐ)ⁿ = aᵐⁿ (perpangkatan)\n4. a⁰ = 1\n5. a⁻ⁿ = 1/aⁿ', category: 'Eksponen', difficulty: 'Mudah' },
      { id: 3, question: 'Apa yang dimaksud dengan logaritma?', answer: 'Logaritma adalah kebalikan dari perpangkatan.\n\nᵃlog b = c ↔ aᶜ = b\n\nKeterangan:\n- a = basis\n- b = numerus\n- c = hasil logaritma', category: 'Logaritma', difficulty: 'Sedang' },
      { id: 4, question: 'Apa perbedaan relasi dan fungsi?', answer: 'Relasi: Hubungan antara dua himpunan yang hanya menghubungkan, tanpa aturan khusus.\n\nFungsi (pemetaan): Relasi khusus di mana setiap anggota domain (daerah asal) dipasangkan dengan TEPAT SATU anggota kodomain (daerah kawan).', category: 'Fungsi', difficulty: 'Mudah' },
      { id: 5, question: 'Apa itu komposisi fungsi?', answer: 'Komposisi fungsi adalah penggabungan dua fungsi f dan g sehingga membentuk fungsi baru.\n\nNotasi: (f ⚬ g)(x) = f(g(x))\n\nArtinya: fungsi g mengolah x terlebih dahulu, hasilnya lalu diolah oleh f.', category: 'Fungsi', difficulty: 'Sedang' },
      { id: 6, question: 'Apa yang dimaksud fungsi invers?', answer: 'Fungsi invers (kebalikan) adalah fungsi yang membalik aksi dari fungsi asal.\n\nJika f(x) = y, maka f⁻¹(y) = x.\n\nContoh: f(x) = 2x + 3, maka f⁻¹(x) = (x - 3)/2', category: 'Fungsi', difficulty: 'Sedang' },
      { id: 7, question: 'Sebutkan 3 metode penyelesaian SPLDV!', answer: '1. Metode Substitusi: mengganti salah satu variabel\n2. Metode Eliminasi: menghilangkan salah satu variabel\n3. Metode Campuran: gabungan eliminasi dan substitusi\n4. Metode Grafik: menentukan titik potong dua garis', category: 'SPLTV', difficulty: 'Mudah' },
      { id: 8, question: 'Sebutkan perbandingan trigonometri pada segitiga siku-siku!', answer: 'sin θ = depan / miring\ncos θ = samping / miring\ntan θ = depan / samping\n\nCara mengingat: SOH - CAH - TOA', category: 'Trigonometri', difficulty: 'Mudah' },
      { id: 9, question: 'Berapa nilai sin 30°, cos 60°, tan 45°?', answer: 'sin 30° = 1/2\ncos 60° = 1/2\ntan 45° = 1', category: 'Trigonometri', difficulty: 'Sedang' },
      { id: 10, question: 'Apa yang dimaksud mean, median, modus?', answer: 'Mean: Rata-rata (jumlah semua data ÷ banyak data)\nMedian: Nilai tengah setelah data diurutkan\nModus: Nilai yang paling sering muncul', category: 'Statistika', difficulty: 'Mudah' },
      { id: 11, question: 'Apa itu peluang?', answer: 'Peluang adalah ukuran kemungkinan terjadinya suatu peristiwa, bernilai antara 0 dan 1.\n\nRumus: P(A) = n(A) / n(S)\n\nn(A) = banyak kejadian yang diinginkan\nn(S) = banyak kejadian yang mungkin', category: 'Peluang', difficulty: 'Sedang' },
      { id: 12, question: 'Apa yang dimaksud barisan aritmatika?', answer: 'Barisan aritmatika adalah barisan bilangan dengan SELISIH tetap (beda = b) antar suku berurutan.\n\nRumus suku ke-n: Un = a + (n-1)b\n\nJumlah n suku: Sn = n/2 × (a + Un)', category: 'Barisan', difficulty: 'Sedang' },
    ],
  },

  /* ════════════════════════════════════════ */
  /*   ⚡ FISIKA                                */
  /* ════════════════════════════════════════ */
  {
    id: 'fis',
    name: 'Fisika',
    icon: '⚡',
    color: '#60a5fa',
    cards: [
      { id: 1, question: 'Apa perbedaan besaran pokok dan besaran turunan?', answer: 'Besaran pokok: Besaran yang ditetapkan terlebih dahulu (7 besaran: panjang, massa, waktu, suhu, kuat arus, intensitas cahaya, jumlah zat)\n\nBesaran turunan: Besaran yang diturunkan dari besaran pokok (contoh: kecepatan, luas, volume, gaya, dll.)', category: 'Besaran', difficulty: 'Mudah' },
      { id: 2, question: 'Sebutkan perbedaan GLB dan GLBB!', answer: 'GLB (Gerak Lurus Beraturan):\n- Lintasan lurus\n- Kecepatan tetap\n- Percepatan = 0\n\nGLBB (Gerak Lurus Berubah Beraturan):\n- Lintasan lurus\n- Kecepatan berubah beraturan\n- Percepatan tetap', category: 'Kinematika', difficulty: 'Mudah' },
      { id: 3, question: 'Sebutkan bunyi Hukum Newton I, II, III!', answer: 'Newton I (Inersia): Benda diam akan tetap diam, bergerak lurus beraturan akan tetap bergerak jika resultan gaya = 0\n\nNewton II: Percepatan benda sebanding dengan resultan gaya dan berbanding terbalik dengan massanya → F = m × a\n\nNewton III: Aksi = Reaksi (gaya aksi menimbulkan gaya reaksi yang besarnya sama namun arah berlawanan)', category: 'Dinamika', difficulty: 'Sedang' },
      { id: 4, question: 'Apa yang dimaksud dengan energi?', answer: 'Energi adalah kemampuan untuk melakukan usaha (kerja). Satuan SI: Joule (J).\n\nJenis-jenis energi:\n- Energi kinetik (gerak): EK = ½mv²\n- Energi potensial (posisi): EP = mgh\n- Energi mekanik = EK + EP', category: 'Energi', difficulty: 'Sedang' },
      { id: 5, question: 'Apa hukum kekekalan energi mekanik?', answer: 'Hukum kekekalan energi mekanik:\n\n"Pada sistem yang terisolasi (hanya dipengaruhi gaya gravitasi), jumlah energi kinetik dan energi potensial selalu tetap."\n\nEM₁ = EM₂\nEK₁ + EP₁ = EK₂ + EP₂', category: 'Energi', difficulty: 'Sedang' },
      { id: 6, question: 'Apa itu momentum dan impuls?', answer: 'Momentum (p): Ukuran kesukaran menghentikan benda → p = m × v\n\nImpuls (I): Perubahan momentum atau gaya kali waktu kontak → I = F × Δt = Δp', category: 'Momentum', difficulty: 'Sedang' },
      { id: 7, question: 'Sebutkan jenis-jenis gaya!', answer: '1. Gaya sentuh: gesekan, normal, otot, pegas\n2. Gaya tak sentuh: gravitasi, listrik, magnet\n\nGaya gesekan ada 2:\n- Gaya gesek statis (benda belum bergerak)\n- Gaya gesek kinetis (benda sudah bergerak)', category: 'Gaya', difficulty: 'Mudah' },
      { id: 8, question: 'Apa yang dimaksud tekanan hidrostatis?', answer: 'Tekanan yang diakibatkan oleh zat cair diam pada kedalaman tertentu.\n\nRumus: P = ρ × g × h\n\nKeterangan:\nρ = massa jenis zat cair\ng = percepatan gravitasi\nh = kedalaman', category: 'Fluida', difficulty: 'Sedang' },
      { id: 9, question: 'Sebutkan bunyi Hukum Archimedes!', answer: '"Benda yang dicelupkan sebagian atau seluruhnya ke dalam zat cair akan mengalami gaya ke atas sebesar berat zat cair yang dipindahkan."\n\nRumus: FA = ρ × g × V\n\nPenerapan: kapal laut, hidrometer, balon udara', category: 'Fluida', difficulty: 'Sedang' },
      { id: 10, question: 'Apa perbedaan gelombang transversal dan longitudinal?', answer: 'Transversal: Arah getar tegak lurus arah rambat (contoh: gelombang tali, cahaya, gelombang air)\n\nLongitudinal: Arah getar searah/sejajar dengan arah rambat (contoh: gelombang bunyi, pegas)', category: 'Gelombang', difficulty: 'Mudah' },
    ],
  },

  /* ════════════════════════════════════════ */
  /*   🧪 KIMIA                                */
  /* ════════════════════════════════════════ */
  {
    id: 'kim',
    name: 'Kimia',
    icon: '🧪',
    color: '#34d399',
    cards: [
      { id: 1, question: 'Apa itu atom? Sebutkan partikel dasar penyusunnya!', answer: 'Atom adalah unit terkecil suatu unsur yang tidak dapat dibagi lagi secara kimia.\n\nPartikel dasar:\n- Proton: bermuatan positif, ada di inti\n- Neutron: tidak bermuatan, ada di inti\n- Elektron: bermuatan negatif, mengelilingi inti', category: 'Struktur Atom', difficulty: 'Mudah' },
      { id: 2, question: 'Sebutkan perkembangan model atom dari waktu ke waktu!', answer: '1. Dalton (1803): Bola pejal\n2. Thomson (1897): Roti kismis (elektron tersebar merata)\n3. Rutherford (1911): Inti atom positif, elektron mengelilingi\n4. Bohr (1913): Elektron pada lintasan/kulit tertentu\n5. Mekanika kuantum (modern): Elektron ada di orbital', category: 'Struktur Atom', difficulty: 'Sedang' },
      { id: 3, question: 'Apa yang dimaksud ikatan ion?', answer: 'Ikatan ion adalah ikatan yang terjadi karena SERAH TERIMA elektron.\n\nTerjadi antara:\n- Unsur logam (melepaskan elektron → kation)\n- Unsur non-logam (menerima elektron → anion)\n\nContoh: NaCl (Na serahkan 1 elektron ke Cl)', category: 'Ikatan Kimia', difficulty: 'Mudah' },
      { id: 4, question: 'Apa itu ikatan kovalen?', answer: 'Ikatan kovalen adalah ikatan yang terjadi karena PEMAKAIAN BERSAMA pasangan elektron.\n\nTerjadi antar unsur non-logam.\n\nContoh: H₂O, HCl, CH₄, O₂', category: 'Ikatan Kimia', difficulty: 'Mudah' },
      { id: 5, question: 'Apa yang dimaksud dengan mol?', answer: 'Mol adalah satuan jumlah zat dalam kimia.\n\n1 mol zat mengandung 6.02 × 10²³ partikel (bilangan Avogadro/L).\n\nRumus hubungan:\nn (mol) = massa / Mr\nn = volume (STP) / 22.4 L\nn = jumlah partikel / L', category: 'Stoikiometri', difficulty: 'Sedang' },
      { id: 6, question: 'Sebutkan 4 hukum dasar kimia!', answer: '1. Hukum Kekekalan Massa (Lavoisier): Massa sebelum dan sesudah reaksi sama\n2. Hukum Perbandingan Tetap (Proust): Perbandingan massa unsur dalam senyawa tetap\n3. Hukum Perbandingan Berganda (Dalton): Bila dua unsur membentuk lebih dari satu senyawa, perbandingan massa salah satu adalah bilangan bulat sederhana\n4. Hukum Perbandingan Volume (Gay-Lussac)', category: 'Stoikiometri', difficulty: 'Sedang' },
      { id: 7, question: 'Apa perbedaan larutan elektrolit dan non-elektrolit?', answer: 'Elektrolit:\n- Dapat menghantarkan arus listrik\n- Menghasilkan ion\n- Menyebabkan lampu menyala\n- Contoh: garam dapur, asam, basa\n\nNon-elektrolit:\n- Tidak menghantarkan arus listrik\n- Tidak terionisasi\n- Lampu tetap padam\n- Contoh: gula, alkohol, urea', category: 'Larutan', difficulty: 'Mudah' },
      { id: 8, question: 'Apa yang dimaksud dengan reaksi redoks?', answer: 'Redoks (Reduksi-Oksidasi) adalah reaksi yang melibatkan perubahan bilangan oksidasi.\n\nOksidasi: kenaikan biloks, pelepasan elektron, penerima oksigen\nReduksi: penurunan biloks, penerimaan elektron, pelepasan oksigen\n\nIngat: "OIL-RIG"\nOIL = Oxidation Is Loss of electrons\nRIG = Reduction Is Gain of electrons', category: 'Reaksi Redoks', difficulty: 'Sedang' },
      { id: 9, question: 'Sebutkan rumus empiris dan rumus molekul!', answer: 'Rumus Empiris: Rumus paling sederhana yang menunjukkan perbandingan jumlah atom (contoh: CH₂O untuk glukosa)\n\nRumus Molekul: Rumus yang menunjukkan jumlah atom sebenarnya (contoh: C₆H₁₂O₆ untuk glukosa)', category: 'Stoikiometri', difficulty: 'Sulit' },
      { id: 10, question: 'Apa perbedaan unsur, senyawa, dan campuran?', answer: 'Unsur: Zat murni yang tidak dapat diuraikan lagi (contoh: O₂, Fe, H₂)\n\nSenyawa: Zat murni dari gabungan dua unsur atau lebih dengan perbandingan tetap (contoh: H₂O, NaCl, CO₂)\n\nCampuran: Gabungan dua zat atau lebih tanpa perbandingan tetap (contoh: udara, tanah, larutan gula)', category: 'Materi', difficulty: 'Mudah' },
    ],
  },

  /* ════════════════════════════════════════ */
  /*   🌿 BIOLOGI                              */
  /* ════════════════════════════════════════ */
  {
    id: 'bio',
    name: 'Biologi',
    icon: '🌿',
    color: '#4ade80',
    cards: [
      { id: 1, question: 'Apa pengertian Biologi?', answer: 'Biologi berasal dari bahasa Yunani: "bios" (hidup) dan "logos" (ilmu). Jadi, Biologi adalah ilmu yang mempelajari tentang makhluk hidup dan fenomena kehidupan.', category: 'Dasar', difficulty: 'Mudah' },
      { id: 2, question: 'Sebutkan 7 ciri-ciri makhluk hidup!', answer: '1. Bernapas (respirasi)\n2. Bergerak\n3. Tumbuh dan berkembang\n4. Berkembang biak (reproduksi)\n5. Peka terhadap rangsang (iritabilitas)\n6. Memerlukan nutrisi\n7. Beradaptasi dan mengeluarkan zat sisa', category: 'Ciri Makhluk Hidup', difficulty: 'Mudah' },
      { id: 3, question: 'Apa perbedaan sel prokariotik dan eukariotik?', answer: 'Sel Prokariotik (tidak ada membran inti):\n- Materi genetik tersebar di sitoplasma\n- Tidak punya organel bermembran\n- Contoh: bakteri dan archaea\n\nSel Eukariotik (ada membran inti):\n- Inti sel dibungkus membran\n- Punya organel kompleks (mitokondria, dll)\n- Contoh: hewan, tumbuhan, jamur, protista', category: 'Sel', difficulty: 'Sedang' },
      { id: 4, question: 'Sebutkan organel yang hanya ada di sel tumbuhan!', answer: '1. Dinding sel (tersusun dari selulosa)\n2. Kloroplas (tempat fotosintesis)\n3. Vakuola sentral (ukuran besar)\n\nOrganel sel hewan yang tidak ada di tumbuhan: sentriol dan lisosom', category: 'Sel', difficulty: 'Sedang' },
      { id: 5, question: 'Jelaskan tingkatan organisasi kehidupan dari yang terkecil!', answer: '1. Molekul (contoh: DNA, protein)\n2. Sel (unit kehidupan terkecil)\n3. Jaringan (kumpulan sel bentuk & fungsi sama)\n4. Organ (gabungan berbagai jaringan)\n5. Sistem organ\n6. Organisme (individu)\n7. Populasi → Komunitas → Ekosistem → Bioma → Biosfer', category: 'Organisasi', difficulty: 'Sedang' },
      { id: 6, question: 'Apa perbedaan ekosistem dan bioma?', answer: 'Ekosistem: Kesatuan komunitas (makhluk hidup) dengan lingkungan tak hidup (abiotik) di area tertentu.\n\nBioma: Kumpulan ekosistem besar dengan ciri iklim dan vegetasi khas yang sama. Contoh: hutan hujan tropis, gurun, tundra, sabana.', category: 'Ekologi', difficulty: 'Sulit' },
      { id: 7, question: 'Apa yang dimaksud simbiosis? Sebutkan jenisnya!', answer: 'Simbiosis adalah interaksi antara dua spesies yang hidup bersama.\n\nJenisnya:\n1. Mutualisme: saling menguntungkan (contoh: kupu-kupu dengan bunga)\n2. Komensalisme: satu untung, yang lain tidak dirugikan (contoh: anggrek dan pohon inang)\n3. Parasitisme: satu untung, yang lain dirugikan (contoh: cacing pita di usus manusia)', category: 'Ekologi', difficulty: 'Mudah' },
      { id: 8, question: 'Apakah virus itu makhluk hidup? Jelaskan!', answer: 'Virus adalah "mikroorganisme peralihan" karena:\n\nCiri makhluk hidup:\n- Memiliki materi genetik (DNA/RNA)\n- Dapat bereproduksi (di dalam sel inang)\n\nCiri benda mati:\n- Tidak memiliki sel\n- Tidak dapat metabolisme sendiri\n- Dapat dikristalkan\n- Tidak bergerak di luar inang', category: 'Virus', difficulty: 'Sulit' },
      { id: 9, question: 'Sebutkan tahapan metode ilmiah!', answer: '1. Observasi (pengamatan)\n2. Merumuskan masalah\n3. Mengumpulkan informasi\n4. Mengajukan hipotesis\n5. Melakukan eksperimen\n6. Mengolah data dan menganalisis\n7. Menarik kesimpulan\n8. Mempublikasikan hasil', category: 'Metode Ilmiah', difficulty: 'Mudah' },
      { id: 10, question: 'Sebutkan 5 kingdom klasifikasi makhluk hidup (Whittaker)!', answer: '1. Monera (prokariota: bakteri, archaea)\n2. Protista (eukariota sederhana: alga, protozoa)\n3. Fungi (jamur)\n4. Plantae (tumbuhan)\n5. Animalia (hewan)', category: 'Klasifikasi', difficulty: 'Sedang' },
    ],
  },

  /* ════════════════════════════════════════ */
  /*   📝 B. INDONESIA                         */
  /* ════════════════════════════════════════ */
  {
    id: 'bin',
    name: 'B. Indonesia',
    icon: '📝',
    color: '#f87171',
    cards: [
      { id: 1, question: 'Apa itu teks prosedur?', answer: 'Teks prosedur adalah teks yang berisi langkah-langkah atau tahapan yang harus diikuti untuk melakukan atau membuat sesuatu.\n\nTujuan: Memberi instruksi agar pembaca bisa melakukan sesuatu dengan benar dan urut.', category: 'Teks Prosedur', difficulty: 'Mudah' },
      { id: 2, question: 'Sebutkan struktur teks prosedur!', answer: '1. Judul\n2. Tujuan\n3. Alat dan Bahan (opsional)\n4. Langkah-langkah (steps)\n5. Penutup (manfaat/hasil)', category: 'Teks Prosedur', difficulty: 'Mudah' },
      { id: 3, question: 'Sebutkan ciri kebahasaan teks prosedur!', answer: '1. Menggunakan kalimat imperatif (perintah/larangan)\n2. Menggunakan kata kerja aktif\n3. Menggunakan konjungsi temporal (kemudian, selanjutnya, setelah itu)\n4. Menggunakan keterangan cara, alat, tempat\n5. Menggunakan nomor/penomoran', category: 'Teks Prosedur', difficulty: 'Sedang' },
      { id: 4, question: 'Apa itu puisi?', answer: 'Puisi adalah karya sastra yang mengungkapkan pikiran dan perasaan penyair secara imajinatif, disusun dengan mengonsentrasikan kekuatan bahasa dengan struktur fisik dan struktur batinnya.\n\nUnsur: Diksi, rima, imaji, majas, dan tipografi.', category: 'Puisi', difficulty: 'Mudah' },
      { id: 5, question: 'Sebutkan dan jelaskan jenis-jenis majas (gaya bahasa)!', answer: '1. Hiperbola: melebih-lebihkan\n2. Metafora: perbandingan tanpa kata penghubung\n3. Personifikasi: benda mati dianggap hidup\n4. Simile: perbandingan dengan kata "seperti", "bagai"\n5. Litotes: merendahkan diri (lawan hiperbola)\n6. Ironi: menyindir/menyatakan makna berlawanan', category: 'Puisi', difficulty: 'Sedang' },
      { id: 6, question: 'Apa yang dimaksud teks negosiasi?', answer: 'Teks negosiasi adalah teks yang berisi proses tawar-menawar antara dua pihak untuk mencapai kesepakatan bersama.\n\nStruktur: Pembukaan → Isi (tawar-menawar) → Penutup (kesepakatan)', category: 'Negosiasi', difficulty: 'Mudah' },
      { id: 7, question: 'Apa itu teks eksposisi?', answer: 'Teks eksposisi adalah teks yang menjelaskan/memaparkan informasi secara objektif tanpa memihak.\n\nTujuan: Memberikan pengetahuan kepada pembaca.\n\nStruktur: Tesis → Argumentasi → Penegasan ulang', category: 'Eksposisi', difficulty: 'Mudah' },
      { id: 8, question: 'Jelaskan struktur teks anekdot!', answer: '1. Abstrak: gambaran awal/ringkasan isi\n2. Orientasi: pengenalan tokoh/latar\n3. Krisis: masalah utama yang lucu/aneh\n4. Reaksi: respons terhadap krisis\n5. Koda: kesimpulan/amanat (opsional)', category: 'Anekdot', difficulty: 'Sedang' },
      { id: 9, question: 'Apa perbedaan kalimat aktif dan kalimat pasif?', answer: 'Kalimat Aktif: Subjek melakukan pekerjaan → Predikat berimbuhan me-/\nContoh: Ibu memasak nasi\n\nKalimat Pasif: Subjek dikenai pekerjaan → Predikat berimbuhan di- / ter-\nContoh: Nasi dimasak oleh Ibu', category: 'Kalimat', difficulty: 'Mudah' },
      { id: 10, question: 'Sebutkan unsur intrinsik cerpen!', answer: '1. Tema: ide pokok\n2. Alur/plot: rangkaian peristiwa\n3. Penokohan: karakter tokoh\n4. Latar (setting): waktu, tempat, suasana\n5. Sudut pandang: cara penutur bercerita\n6. Amanat: pesan yang ingin disampaikan\n7. Gaya bahasa', category: 'Cerpen', difficulty: 'Sedang' },
    ],
  },

  /* ════════════════════════════════════════ */
  /*   🏛️ SEJARAH                              */
  /* ════════════════════════════════════════ */
  {
    id: 'sej',
    name: 'Sejarah',
    icon: '🏛️',
    color: '#fbbf24',
    cards: [
      { id: 1, question: 'Sebutkan 3 masa di zaman prasejarah Indonesia!', answer: '1. Masa Berburu dan Mengumpulkan Makanan (Paleolitikum):\n   - hidup nomaden, alat dari batu kasar\n2. Masa Bercocok Tanam (Mesolitikum-Neolitikum):\n   - hidup semi-sedenter, mulai bercocok tanam\n3. Masa Perundagian (Logam):\n   - sudah menetap, pandai membuat alat logam', category: 'Prasejarah', difficulty: 'Mudah' },
      { id: 2, question: 'Sebutkan teori masuknya Hindu-Buddha ke Nusantara!', answer: '1. Teori Brahmana: dibawa oleh kaum Brahmana dari India\n2. Teori Ksatria: dibawa oleh prajurit/ksatria\n3. Teori Waisya: dibawa oleh pedagang\n4. Teori Arus Balik: orang Nusantara belajar ke India lalu menyebarkan kembali', category: 'Kerajaan Hindu-Buddha', difficulty: 'Sedang' },
      { id: 3, question: 'Sebutkan kerajaan Hindu-Buddha di Indonesia dan peninggalannya!', answer: 'Kerajaan Hindu:\n- Kutai (Kalimantan Timur, raja Mulawarman)\n- Tarumanegara (Jawa Barat)\n- Mataram Kuno (Dinasti Sanjaya, Candi Prambanan)\n- Majapahit (Hayam Wuruk + Gajah Mada, Sumpah Palapa)\n\nKerajaan Buddha:\n- Sriwijaya (Sumatera Selatan, pusat pembelajaran Buddha)\n- Mataram Kuno (Dinasti Syailendra, Candi Borobudur)', category: 'Kerajaan Kuno', difficulty: 'Sedang' },
      { id: 4, question: 'Apa yang kamu ketahui tentang Sumpah Palapa Gajah Mada?', answer: 'Sumpah Palapa diucapkan Gajah Mada saat diangkat menjadi Patih Majapahit (1336 M).\n\nIsi: Gajah Mada bersumpah tidak akan memakan buah palapa (istirahat/bersenang-senang) sebelum berhasil menyatukan seluruh wilayah Nusantara di bawah Majapahit.', category: 'Majapahit', difficulty: 'Sedang' },
      { id: 5, question: 'Bagaimana Islam masuk ke Nusantara?', answer: 'Teori masuknya Islam:\n1. Dihantarkan oleh pedagang Arab, Persia, dan Gujarat (India)\n2. Perkawinan antara pedagang muslim dengan putri raja\n3. Dakwah oleh para wali (Wali Songo di Jawa)\n4. Dakwah melalui kesenian (wayang, gamelan)\n5. Pengaruh kerajaan Islam yang sudah ada (Samudra Pasai)', category: 'Kerajaan Islam', difficulty: 'Mudah' },
      { id: 6, question: 'Sebutkan kerajaan-kerajaan Islam di Indonesia!', answer: '1. Samudra Pasai (Aceh, kerajaan Islam pertama)\n2. Aceh Darussalam (Sultan Iskandar Muda)\n3. Demak (kerajaan Islam pertama di Jawa)\n4. Mataram Islam (Sultan Agung)\n5. Banten (Sultan Hasanuddin)\n6. Gowa-Tallo (Sultan Hasanuddin di Makassar)\n7. Ternate dan Tidore (Maluku)', category: 'Kerajaan Islam', difficulty: 'Sedang' },
      { id: 7, question: 'Siapa itu Wali Songo?', answer: 'Wali Songo adalah 9 orang penyebar agama Islam di Pulau Jawa pada abad 15-16. Nama-namanya:\n\n1. Sunan Gresik (Maulana Malik Ibrahim)\n2. Sunan Ampel\n3. Sunan Bonang\n4. Sunan Drajat\n5. Sunan Kudus\n6. Sunan Giri\n7. Sunan Kalijaga\n8. Sunan Gunung Jati\n9. Sunan Muria', category: 'Dakwah Islam', difficulty: 'Sedang' },
      { id: 8, question: 'Apa tujuan kedatangan bangsa Eropa ke Nusantara?', answer: 'Tujuan utama: "3G" — Gold, Gospel, Glory.\n\n1. Gold: Mencari kekayaan (khususnya rempah-rempah)\n2. Glory: Mencari kejayaan/kekuasaan\n3. Gospel: Menyebarkan agama Kristen', category: 'Kolonial', difficulty: 'Mudah' },
      { id: 9, question: 'Sebutkan organisasi pergerakan nasional sebelum kemerdekaan!', answer: '1. Budi Utomo (1908) — awal kebangkitan nasional\n2. Sarekat Islam (1912)\n3. Indische Partij (1912) — Tiga Serangkai\n4. Perhimpunan Indonesia (1924)\n5. Partai Nasional Indonesia (PNI, 1927) — Ir. Soekarno', category: 'Pergerakan Nasional', difficulty: 'Mudah' },
      { id: 10, question: 'Apa makna Sumpah Pemuda (28 Oktober 1928)?', answer: 'Isi Sumpah Pemuda:\n1. Bertumpah darah satu, tanah air Indonesia\n2. Berbangsa satu, bangsa Indonesia\n3. Berbahasa satu, bahasa Indonesia\n\nMakna: Pengakuan akan persatuan Indonesia sebagai satu tanah air, satu bangsa, dan satu bahasa.', category: 'Sumpah Pemuda', difficulty: 'Mudah' },
    ],
  },

  /* ════════════════════════════════════════ */
  /*   📊 EKONOMI                              */
  /* ════════════════════════════════════════ */
  {
    id: 'eko',
    name: 'Ekonomi',
    icon: '📊',
    color: '#818cf8',
    cards: [
      { id: 1, question: 'Apa masalah utama dalam ekonomi?', answer: 'Masalah utama ekonomi: Kelangkaan (scarcity) — kebutuhan manusia tidak terbatas tetapi sumber daya yang tersedia terbatas.\n\nAkibatnya: Harus menentukan pilihan (choice) dan menanggung biaya peluang (opportunity cost).', category: 'Konsep Dasar', difficulty: 'Mudah' },
      { id: 2, question: 'Apa yang dimaksud biaya peluang (opportunity cost)?', answer: 'Biaya peluang adalah alternatif terbaik yang dikorbankan ketika memilih suatu pilihan.\n\nContoh: Setelah lulus, jika kamu memilih kuliah, biaya peluangnya adalah gaji yang bisa kamu dapatkan jika langsung bekerja.', category: 'Konsep Dasar', difficulty: 'Sedang' },
      { id: 3, question: 'Sebutkan dan jelaskan 3 masalah pokok ekonomi!', answer: '1. Barang apa yang akan diproduksi dan berapa banyak (What)\n2. Bagaimana cara memproduksinya (How)\n3. Untuk siapa barang diproduksi (For whom)', category: 'Masalah Ekonomi', difficulty: 'Mudah' },
      { id: 4, question: 'Apa itu hukum permintaan dan penawaran?', answer: 'Hukum Permintaan (Law of Demand):\n"Jika harga naik, jumlah barang yang diminta turun; jika harga turun, jumlah barang yang diminta naik (cateris paribus)."\n\nHukum Penawaran (Law of Supply):\n"Jika harga naik, jumlah barang yang ditawarkan bertambah; jika harga turun, jumlah barang yang ditawarkan berkurang (cateris paribus)."', category: 'Penawaran-Permintaan', difficulty: 'Mudah' },
      { id: 5, question: 'Apa yang dimaksud harga keseimbangan (equilibrium)?', answer: 'Harga keseimbangan adalah titik pertemuan antara kurva permintaan dan penawaran, di mana jumlah yang diminta sama dengan jumlah yang ditawarkan.\n\nJika harga di atas ekuilibrium → surplus (kelebihan penawaran)\nJika harga di bawah ekuilibrium → shortage (kekurangan)', category: 'Harga', difficulty: 'Sedang' },
      { id: 6, question: 'Sebutkan jenis-jenis struktur pasar!', answer: '1. Persaingan Sempurna: banyak penjual dan pembeli, barang homogen\n2. Monopoli: hanya satu penjual\n3. Oligopoli: beberapa penjual yang saling mempengaruhi\n4. Persaingan Monopolistik: banyak penjual, barang terdiferensiasi\n5. Monopsoni: hanya satu pembeli', category: 'Pasar', difficulty: 'Sedang' },
      { id: 7, question: 'Apa perbedaan pajak dan subsidi?', answer: 'Pajak: Pungutan wajib dari rakyat kepada pemerintah untuk membiayai pengeluaran negara, mengurangi pendapatan yang diminta/ditawarkan.\n\nSubsidi: Bantuan pemerintah kepada masyarakat/produsen, dapat menurunkan harga dan meningkatkan jumlah barang yang beredar.', category: 'Kebijakan Pemerintah', difficulty: 'Mudah' },
      { id: 8, question: 'Apa fungsi pajak?', answer: '1. Fungsi budgeter: sumber pendapatan negara (APBN)\n2. Fungsi reguler: mengatur perekonomian\n3. Fungsi stabilitas: menjaga kestabilan ekonomi\n4. Fungsi redistribusi: pemerataan pendapatan', category: 'Kebijakan Fiskal', difficulty: 'Sedang' },
      { id: 9, question: 'Sebutkan dan jelaskan persamaan dasar akuntansi!', answer: 'Persamaan dasar akuntansi:\n\nAset = Kewajiban + Ekuitas (Modal)\n\nAset: harta yang dimiliki perusahaan\nKewajiban: utang pada pihak ketiga\nEkuitas: hak pemilik perusahaan', category: 'Akuntansi', difficulty: 'Mudah' },
      { id: 10, question: 'Apa komponen laporan laba rugi?', answer: 'Laporan laba rugi menghitung:\n\nPendapatan\n(-) Beban Pokok Penjualan\n= Laba Kotor\n(-) Beban Operasional\n= Laba Bersih\n\nLaba bersih positif = untung\nLaba bersih negatif = rugi', category: 'Akuntansi', difficulty: 'Sulit' },
    ],
  },

  /* ════════════════════════════════════════ */
  /*   🌐 B. INGGRIS                           */
  /* ════════════════════════════════════════ */
  {
    id: 'bing',
    name: 'B. Inggris',
    icon: '🌐',
    color: '#f472b6',
    cards: [
      { id: 1, question: 'Kapan menggunakan Simple Present Tense? Berikan rumusnya!', answer: 'Simple Present Tense digunakan untuk:\n- Fakta/kebenaran umum\n- Kebiasaan/rutinitas\n- Jadwal tetap\n\nRumus:\n(+) S + V1 (s/es untuk he/she/it)\n(-) S + do/does + not + V1\n(?) Do/Does + S + V1?\n\nContoh: "She drinks coffee every morning."', category: 'Tenses', difficulty: 'Mudah' },
      { id: 2, question: 'Kapan menggunakan Simple Past Tense? Berikan rumusnya!', answer: 'Simple Past Tense digunakan untuk kegiatan yang selesai di masa lalu pada waktu spesifik.\n\nRumus:\n(+) S + V2\n(-) S + did + not + V1\n(?) Did + S + V1?\n\nContoh: "I watched a movie yesterday."', category: 'Tenses', difficulty: 'Mudah' },
      { id: 3, question: 'Apa perbedaan Present Continuous dan Present Perfect?', answer: 'Present Continuous (am/is/are + V-ing):\n- Sedang berlangsung sekarang\n- Contoh: "I am studying right now."\n\nPresent Perfect (have/has + V3):\n- Kegiatan yang baru saja selesai / sudah pernah dilakukan / masih ada hubungannya dengan sekarang\n- Contoh: "I have finished my homework."', category: 'Tenses', difficulty: 'Sedang' },
      { id: 4, question: 'Apa itu Narrative Text? Sebutkan struktur dan cirinya!', answer: 'Narrative text adalah teks yang menceritakan cerita imajinatif/ dongeng untuk menghibur pembaca.\n\nStruktur:\n1. Orientation (pengenalan tokoh, latar)\n2. Complication (masalah muncul)\n3. Resolution (masalah selesai)\n4. Reorientation (amanat, opsional)\n\nCiri: Menggunakan Past Tense', category: 'Reading: Narrative', difficulty: 'Mudah' },
      { id: 5, question: 'Apa itu Descriptive Text?', answer: 'Descriptive text adalah teks yang menggambarkan/menjelaskan suatu benda, orang, tempat, atau hewan secara detail.\n\nStruktur:\n1. Identification (identifikasi)\n2. Description (ciri-ciri/deskripsi)\n\nContoh: "My Favorite Cat", "Borobudur Temple"', category: 'Reading: Descriptive', difficulty: 'Mudah' },
      { id: 6, question: 'Apa itu Procedure Text?', answer: 'Procedure text adalah teks yang menjelaskan langkah-langkah membuat/ melakukan sesuatu.\n\nStruktur:\n1. Goal/Aim (tujuan)\n2. Materials/Ingredients\n3. Steps (langkah-langkah)\n\nCiri bahasa: Imperatives, action verbs, numbering, present tense\n\nContoh: "How to Make Fried Rice"', category: 'Reading: Procedure', difficulty: 'Mudah' },
      { id: 7, question: 'Apa perbedaan Active dan Passive Voice?', answer: 'Active Voice: Subjek melakukan aksi.\nContoh: "The cat eats the fish."\n\nPassive Voice: Subjek dikenai aksi.\nRumus: be (to be) + V3\nContoh: "The fish is eaten by the cat."\n\nPassive digunakan jika fokus pada penerima aksi atau pelaku tidak penting.', category: 'Grammar', difficulty: 'Sedang' },
      { id: 8, question: 'Apa itu modal verb? Sebutkan contohnya!', answer: 'Modal verb adalah kata kerja bantu untuk menyatakan kemampuan, izin, kemungkinan, kewajiban, saran.\n\nCan/could → kemampuan/izin\nMay/might → izin/kemungkinan\nMust/have to → kewajiban\nShould → saran\nWill/would → kemauan/permintaan\n\nSetelah modal selalu V1 (tanpa "to").', category: 'Grammar', difficulty: 'Mudah' },
      { id: 9, question: 'Sebutkan dan jelaskan 3 jenis artikel (a, an, the)!', answer: 'A: Untuk kata benda tunggal yang dimulai bunyi konsonan.\n   Contoh: a book, a car\n\nAn: Untuk kata benda tunggal yang dimulai bunyi vokal (a, i, u, e, o).\n   Contoh: an apple, an hour\n\nThe: Untuk benda yang spesifik/sudah dikenal.\n   Contoh: "The sun", "The book I bought yesterday"', category: 'Determiner', difficulty: 'Mudah' },
      { id: 10, question: 'Apa itu gerund dan infinitive? Berikan contohnya!', answer: 'Gerund: Kata kerja yang ditambah -ing, berfungsi sebagai kata benda.\nContoh: Swimming is fun. I like reading.\n\nInfinitive: to + V1.\nContoh: I want to go. She decided to study.\n\nBeberapa kata kerja diikuti gerund (enjoy, avoid, mind), beberapa infinitive (want, hope, decide), dan beberapa keduanya dengan beda makna (remember/stop/forget).', category: 'Grammar', difficulty: 'Sulit' },
    ],
  },
];

export default function Flashcards() {
  const [selectedSubject, setSelectedSubject] = useState<string>('bio');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [completed, setCompleted] = useState<Record<string, Set<number>>>({});

  const subject = allFlashcards.find((s) => s.id === selectedSubject) || allFlashcards[0];
  const currentCard = subject.cards[currentIndex];
  const progress = ((currentIndex + 1) / subject.cards.length) * 100;
  const subjectCompleted = completed[subject.id] || new Set();
  const overallCompleted = Object.values(completed).reduce((sum, set) => sum + set.size, 0);
  const totalCards = allFlashcards.reduce((sum, s) => sum + s.cards.length, 0);

  const handleFlip = () => {
    if (!isAnimating) setIsFlipped(!isFlipped);
  };

  const changeCard = (newIndex: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsAnimating(false);
    }, 300);
  };

  const handleNext = () => {
    if (currentIndex < subject.cards.length - 1) changeCard(currentIndex + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) changeCard(currentIndex - 1);
  };

  const handleComplete = () => {
    setCompleted((prev) => {
      const newSet = new Set(prev[subject.id] || []);
      newSet.add(currentCard.id);
      return { ...prev, [subject.id]: newSet };
    });
    if (currentIndex < subject.cards.length - 1) handleNext();
  };

  const selectSubject = (id: string) => {
    setSelectedSubject(id);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isAnimating]);

  const difficultyBg = {
    'Mudah': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'Sedang': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    'Sulit': 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  };

  return (
    <div className="min-h-screen bg-[#0d0d14] relative overflow-hidden pb-20">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[128px] transition-colors duration-700"
          style={{ backgroundColor: subject.color + '20' }}
        />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px]" />
      </div>

      <div className="fixed inset-0 pointer-events-none opacity-30">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="absolute rounded-full bg-[#a78bfa] animate-pulse"
            style={{
              width: `${2 + (i % 3) * 2}px`,
              height: `${2 + (i % 3) * 2}px`,
              left: `${(i * 37 + 13) % 100}%`,
              top: `${(i * 53 + 17) % 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${2 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(167,139,250,0.1)] border border-[rgba(167,139,250,0.2)] text-[#a78bfa] text-sm font-medium mb-4">
            <span className="text-lg">🧠</span>
            AI Flashcards
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
            Kuasai Semua Mapel
          </h1>
          <p className="text-[#8b8aa0]">
            {totalCards} kartu · {allFlashcards.length} mata pelajaran · {overallCompleted} sudah dikuasai
          </p>
        </div>

        {/* Subject Selector */}
        <div className="mb-8 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-3 min-w-max sm:justify-center">
            {allFlashcards.map((s) => {
              const subjCompleted = completed[s.id]?.size || 0;
              const pct = Math.round((subjCompleted / s.cards.length) * 100);
              const isActive = s.id === selectedSubject;
              return (
                <button
                  key={s.id}
                  onClick={() => selectSubject(s.id)}
                  className={`relative flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm transition-all whitespace-nowrap ${
                    isActive
                      ? 'text-white shadow-lg'
                      : 'bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[#8b8aa0] hover:bg-[rgba(255,255,255,0.06)] hover:text-white'
                  }`}
                  style={isActive ? { backgroundColor: s.color, boxShadow: `0 10px 30px -10px ${s.color}80` } : {}}
                >
                  <span className="text-lg">{s.icon}</span>
                  <span>{s.name}</span>
                  {subjCompleted > 0 && (
                    <span className="ml-1 text-[10px] font-mono bg-black/20 px-1.5 py-0.5 rounded-full">
                      {pct}%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#8b8aa0]">
              {subject.icon} {subject.name} · Kartu {currentIndex + 1}/{subject.cards.length}
            </span>
            <span className="text-sm font-semibold" style={{ color: subject.color }}>
              {Math.round(progress)}% selesai
            </span>
          </div>
          <div className="h-1.5 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${subject.color}, ${subject.color}cc)` }}
            />
          </div>
        </div>

        {/* Flashcard */}
        <div className="perspective-1000 mb-6" style={{ perspective: '1200px' }}>
          <div
            className="relative w-full h-[400px] sm:h-[440px] cursor-pointer group"
            onClick={handleFlip}
            style={{
              transformStyle: 'preserve-3d',
              transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* Front Side */}
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden' }}>
              <div
                className="h-full rounded-3xl border backdrop-blur-xl p-6 sm:p-8 flex flex-col shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${subject.color}10, ${subject.color}05)`,
                  borderColor: `${subject.color}30`,
                  boxShadow: `0 25px 50px -12px ${subject.color}20`,
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${difficultyBg[currentCard.difficulty]}`}>
                    {currentCard.difficulty}
                  </span>
                  <span className="text-xs text-[#8b8aa0] font-medium">{currentCard.category}</span>
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: subject.color }}>
                    Pertanyaan
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
                    {currentCard.question}
                  </h2>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-[#8b8aa0] mt-4">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777" />
                  </svg>
                  Klik kartu untuk melihat jawaban
                </div>
              </div>
            </div>

            {/* Back Side */}
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
              <div className="h-full rounded-3xl bg-gradient-to-br from-[rgba(96,165,250,0.1)] to-[rgba(29,78,216,0.05)] border border-[rgba(96,165,250,0.2)] backdrop-blur-xl p-6 sm:p-8 flex flex-col shadow-2xl shadow-blue-900/20">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    Jawaban
                  </span>
                  <span className="text-xs text-[#8b8aa0] font-medium">{currentCard.category}</span>
                </div>
                <div className="flex-1 flex flex-col justify-center overflow-y-auto">
                  <div className="text-sm text-[#60a5fa] font-semibold mb-3 uppercase tracking-wider">Penjelasan</div>
                  <div className="text-base sm:text-lg text-white leading-relaxed whitespace-pre-line">
                    {currentCard.answer}
                  </div>
                </div>
                <div className="mt-4">
                  <button
                    onClick={(e) => { e.stopPropagation(); handleComplete(); }}
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${
                      subjectCompleted.has(currentCard.id)
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'text-white hover:shadow-lg'
                    }`}
                    style={
                      !subjectCompleted.has(currentCard.id)
                        ? { background: `linear-gradient(90deg, ${subject.color}, ${subject.color}cc)` }
                        : {}
                    }
                  >
                    {subjectCompleted.has(currentCard.id) ? '✓ Sudah Dikuasai' : 'Tandai Sudah Dikuasai'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white font-medium text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[rgba(255,255,255,0.1)] transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Sebelumnya
          </button>

          <div className="flex items-center gap-1.5 order-last sm:order-none w-full sm:w-auto justify-center flex-wrap">
            {subject.cards.map((card, idx) => (
              <button
                key={idx}
                onClick={() => changeCard(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex
                    ? 'w-8'
                    : subjectCompleted.has(card.id)
                    ? 'w-2 bg-emerald-500'
                    : 'w-2 bg-[rgba(255,255,255,0.2)]'
                }`}
                style={idx === currentIndex ? { backgroundColor: subject.color } : {}}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={currentIndex === subject.cards.length - 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg transition-all"
            style={{ background: `linear-gradient(90deg, ${subject.color}, ${subject.color}cc)` }}
          >
            Lanjut ke Kartu Berikutnya
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Shortcuts */}
        <div className="mt-6 text-center">
          <p className="text-xs text-[#8b8aa0]">
            <span className="inline-flex items-center gap-2 flex-wrap justify-center">
              <kbd className="px-2 py-0.5 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-[10px]">Space</kbd>
              flip
              <span className="mx-1 hidden sm:inline">•</span>
              <kbd className="px-2 py-0.5 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-[10px]">←</kbd>
              <kbd className="px-2 py-0.5 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-[10px]">→</kbd>
              navigasi
            </span>
          </p>
        </div>

        {/* All done for this subject */}
        {subjectCompleted.size === subject.cards.length && (
          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-center">
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="text-xl font-bold text-white mb-2">Luar Biasa!</h3>
            <p className="text-[#8b8aa0]">
              Kamu sudah menguasai semua kartu <span style={{ color: subject.color }}>{subject.name}</span>! Pilih mapel lain.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
