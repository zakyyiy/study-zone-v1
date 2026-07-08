import type { Subject } from '../types';
import { additionalChapters } from './subjectsAdditional';

// Helper: buat materi HTML dengan rumus & penjelasan
const m = (title: string, ...paragraphs: string[]) =>
  `<h2>${title}</h2>${paragraphs.map(p => p.startsWith('<') ? p : `<p>${p}</p>`).join('')}`;

const t = (nama: string, materi: string) => ({ nama, materi, gambar: '' });

export const subjects: Subject[] = [
  {
    id:'math', cls:'math', title:'Matematika', icon:'📐',
    filter:['eksakta'], badge:'Wajib bet',
    desc:'Logika, aljabar, dan geometri — pondasi berpikir kritis.',
    accentA:'#a78bfa', accentB:'#7c3aed',
    tagBg:'rgba(167,139,250,.12)', tagColor:'#a78bfa',
    topics:['Aljabar','Fungsi','Trigonometri','Statistika'],
    chapters:[
      { name:'Eksponen dan Logaritma', kelas:'X', topics:[
        t('Sifat-sifat eksponen', m('Sifat-sifat Eksponen',
          'Eksponen adalah perkalian berulang dari bilangan pokok yang sama.',
          '<h3>Bentuk Umum</h3><p>a<sup>n</sup> = a &times; a &times; a &times; ... &times; a (sebanyak n faktor)</p>',
          '<h3>Sifat-sifat Utama</h3><ul><li><b>Perkalian:</b> a<sup>m</sup> &times; a<sup>n</sup> = a<sup>m+n</sup><br/>Contoh: 2&sup3; &times; 2&sup2; = 2<sup>5</sup> = 32</li><li><b>Pembagian:</b> a<sup>m</sup> &divide; a<sup>n</sup> = a<sup>m&minus;n</sup><br/>Contoh: 5<sup>4</sup> &divide; 5<sup>2</sup> = 5<sup>2</sup> = 25</li><li><b>Perpangkatan:</b> (a<sup>m</sup>)<sup>n</sup> = a<sup>m&times;n</sup><br/>Contoh: (3<sup>2</sup>)<sup>3</sup> = 3<sup>6</sup> = 729</li><li><b>Pangkat nol:</b> a<sup>0</sup> = 1 (untuk a &ne; 0)</li><li><b>Pangkat negatif:</b> a<sup>&minus;n</sup> = 1/a<sup>n</sup><br/>Contoh: 4<sup>&minus;2</sup> = 1/16</li><li><b>Pangkat pecahan:</b> a<sup>m/n</sup> = <sup>n</sup>&radic;(a<sup>m</sup>)<br/>Contoh: 8<sup>2/3</sup> = (<sup>3</sup>&radic;8)<sup>2</sup> = 2<sup>2</sup> = 4</li></ul>',
        )),
        t('Persamaan eksponen', m('Persamaan Eksponen',
          'Persamaan eksponen adalah persamaan yang variabelnya terletak pada pangkat.',
          '<h3>Cara Menyelesaikan</h3><ul><li><b>Samakan basis:</b> Jika a<sup>f(x)</sup> = a<sup>g(x)</sup>, maka f(x) = g(x)</li><li><b>Logaritmakan:</b> Jika basis tidak bisa disamakan, ambil log kedua ruas</li></ul>',
          '<h3>Contoh Soal</h3><p>Tentukan x dari 2<sup>x+1</sup> = 8</p><p><b>Jawab:</b> 2<sup>x+1</sup> = 2<sup>3</sup> &rarr; x+1 = 3 &rarr; <b>x = 2</b></p>',
          '<h3>Contoh 2</h3><p>3<sup>2x&minus;1</sup> = 27</p><p>3<sup>2x&minus;1</sup> = 3<sup>3</sup> &rarr; 2x&minus;1 = 3 &rarr; 2x = 4 &rarr; <b>x = 2</b></p>',
        )),
        t('Definisi dan sifat logaritma', m('Logaritma',
          'Logaritma adalah operasi kebalikan dari eksponen.',
          '<h3>Definisi</h3><p><sup>a</sup>log b = c &harr; a<sup>c</sup> = b</p><p>Syarat: a &gt; 0, a &ne; 1, b &gt; 0</p>',
          '<h3>Sifat-sifat Logaritma</h3><ul><li><sup>a</sup>log(m &times; n) = <sup>a</sup>log m + <sup>a</sup>log n</li><li><sup>a</sup>log(m/n) = <sup>a</sup>log m &minus; <sup>a</sup>log n</li><li><sup>a</sup>log m<sup>n</sup> = n &times; <sup>a</sup>log m</li><li><sup>a</sup>log 1 = 0</li><li><sup>a</sup>log a = 1</li><li>Perubahan basis: <sup>a</sup>log b = log b / log a</li></ul>',
          '<h3>Contoh</h3><p><sup>2</sup>log 8 = 3 &larr; karena 2<sup>3</sup> = 8</p><p><sup>3</sup>log 81 = 4 &larr; karena 3<sup>4</sup> = 81</p>',
        )),
        t('Persamaan logaritma', m('Persamaan Logaritma',
          'Persamaan yang variabelnya berada di dalam logaritma.',
          '<h3>Bentuk Dasar</h3><p><sup>a</sup>log f(x) = <sup>a</sup>log g(x) &rarr; f(x) = g(x)</p><p>Syarat: f(x) &gt; 0 dan g(x) &gt; 0</p>',
          '<h3>Contoh</h3><p><sup>2</sup>log(x+3) = <sup>2</sup>log 7</p><p>x+3 = 7 &rarr; <b>x = 4</b></p><p>Cek: x+3 = 7 &gt; 0 &check;</p>',
        )),
        t('Pertidaksamaan eksponen dan logaritma', m('Pertidaksamaan Eksponen & Logaritma',
          '<h3>Pertidaksamaan Eksponen</h3><ul><li>Jika a &gt; 1: a<sup>f(x)</sup> &gt; a<sup>g(x)</sup> &rarr; f(x) &gt; g(x)</li><li>Jika 0 &lt; a &lt; 1: a<sup>f(x)</sup> &gt; a<sup>g(x)</sup> &rarr; f(x) &lt; g(x) (tanda balik!)</li></ul>',
          '<h3>Pertidaksamaan Logaritma</h3><ul><li>Jika a &gt; 1: <sup>a</sup>log f(x) &gt; <sup>a</sup>log g(x) &rarr; f(x) &gt; g(x) &gt; 0</li><li>Jika 0 &lt; a &lt; 1: tanda pertidaksamaan dibalik</li></ul>',
          '<h3>Contoh</h3><p>2<sup>x</sup> &gt; 16 &rarr; 2<sup>x</sup> &gt; 2<sup>4</sup> &rarr; x &gt; 4</p>',
        )),
      ]},
      { name:'Fungsi', kelas:'X', topics:[
        t('Pengertian relasi dan fungsi', m('Relasi dan Fungsi',
          'Relasi adalah hubungan antara anggota dua himpunan. Fungsi adalah relasi khusus dimana setiap anggota domain dipasangkan dengan tepat satu anggota kodomain.',
          '<h3>Syarat Fungsi</h3><ul><li>Setiap x di domain HARUS punya pasangan</li><li>Satu x hanya boleh punya SATU y</li></ul>',
          '<h3>Istilah Penting</h3><ul><li><b>Domain:</b> Himpunan semua x (masukan)</li><li><b>Kodomain:</b> Himpunan semua y yang mungkin</li><li><b>Range:</b> Himpunan y yang benar-benar terpasangkan</li></ul>',
        )),
        t('Jenis-jenis fungsi', m('Jenis-jenis Fungsi',
          '<ul><li><b>Fungsi Konstan:</b> f(x) = c &rarr; output selalu sama<br/>Contoh: f(x) = 5</li><li><b>Fungsi Identitas:</b> f(x) = x &rarr; output = input</li><li><b>Fungsi Linear:</b> f(x) = ax + b &rarr; grafik garis lurus<br/>Contoh: f(x) = 3x + 2</li><li><b>Fungsi Kuadrat:</b> f(x) = ax&sup2; + bx + c &rarr; grafik parabola<br/>Contoh: f(x) = x&sup2; &minus; 4</li><li><b>Fungsi Rasional:</b> f(x) = p(x)/q(x)<br/>Contoh: f(x) = (2x+1)/(x&minus;3)</li></ul>',
        )),
        t('Operasi aljabar fungsi', m('Operasi Aljabar Fungsi',
          'Dua fungsi f dan g bisa dioperasikan:',
          '<ul><li><b>Penjumlahan:</b> (f + g)(x) = f(x) + g(x)</li><li><b>Pengurangan:</b> (f &minus; g)(x) = f(x) &minus; g(x)</li><li><b>Perkalian:</b> (f &times; g)(x) = f(x) &times; g(x)</li><li><b>Pembagian:</b> (f/g)(x) = f(x)/g(x), g(x) &ne; 0</li></ul>',
          '<h3>Contoh</h3><p>f(x) = 2x, g(x) = x + 3</p><p>(f + g)(x) = 2x + x + 3 = 3x + 3</p><p>(f &times; g)(x) = 2x(x+3) = 2x&sup2; + 6x</p>',
        )),
        t('Komposisi fungsi', m('Komposisi Fungsi',
          '<h3>Rumus</h3><p>(f &compfn; g)(x) = f(g(x))</p><p>Dibaca: &quot;f komposisi g dari x&quot; &mdash; g dikerjakan dulu, hasilnya jadi input f.</p>',
          '<h3>Contoh</h3><p>f(x) = x&sup2;, g(x) = 2x &minus; 3</p><p>(f &compfn; g)(x) = f(g(x)) = f(2x&minus;3) = (2x&minus;3)&sup2; = 4x&sup2; &minus; 12x + 9</p>',
          '<h3>Penting!</h3><p>f(g(x)) &ne; g(f(x)) &mdash; urutan PENTING!</p>',
        )),
        t('Fungsi invers', m('Fungsi Invers',
          '<h3>Definisi</h3><p>f<sup>&minus;1</sup>(y) = x jika f(x) = y</p><p>Syarat: f harus bijektif (satu-satu dan onto)</p>',
          '<h3>Cara Mencari Invers</h3><ol><li>Tulis y = f(x)</li><li>Tukar x dan y</li><li>Selesaikan untuk y</li><li>Tulis sebagai f<sup>&minus;1</sup>(x)</li></ol>',
          '<h3>Contoh</h3><p>f(x) = 2x + 3</p><p>y = 2x + 3 &rarr; x = 2y + 3 &rarr; y = (x&minus;3)/2</p><p><b>f<sup>&minus;1</sup>(x) = (x&minus;3)/2</b></p><p>Verifikasi: f(4) = 2(4)+3 = 11, f<sup>&minus;1</sup>(11) = (11&minus;3)/2 = 4 &check;</p>',
        )),
      ]},
      { name:'Sistem Persamaan Linear', kelas:'X', topics:[
        t('SPLDV dan SPLTV', m('SPLDV dan SPLTV', 'SPLDV = Sistem Persamaan Linear Dua Variabel. SPLTV = tiga variabel.', '<h3>Bentuk Umum SPLDV</h3><p>ax + by = p<br/>cx + dy = q</p><h3>Bentuk Umum SPLTV</h3><p>ax + by + cz = p<br/>dx + ey + fz = q<br/>gx + hy + iz = r</p>')),
        t('Metode substitusi', m('Metode Substitusi', '<ol><li>Pilih salah satu persamaan, nyatakan satu variabel dalam variabel lain</li><li>Substitusikan ke persamaan lainnya</li><li>Selesaikan</li></ol>', '<h3>Contoh</h3><p>x + y = 5 ... (1)<br/>2x &minus; y = 1 ... (2)</p><p>Dari (1): y = 5 &minus; x<br/>Substitusi ke (2): 2x &minus; (5&minus;x) = 1 &rarr; 3x = 6 &rarr; <b>x = 2, y = 3</b></p>')),
        t('Metode eliminasi', m('Metode Eliminasi', '<ol><li>Samakan koefisien salah satu variabel</li><li>Kurangkan/jumlahkan persamaan untuk menghilangkan variabel itu</li><li>Selesaikan variabel yang tersisa</li></ol>', '<h3>Contoh</h3><p>2x + 3y = 12 ... (1)<br/>4x + 3y = 18 ... (2)</p><p>(2) &minus; (1): 2x = 6 &rarr; x = 3<br/>Substitusi: 6 + 3y = 12 &rarr; <b>y = 2</b></p>')),
        t('Metode Gauss', m('Metode Gauss (Eliminasi Gauss)', 'Digunakan untuk SPLTV. Ubah ke bentuk matriks eselon baris, lalu substitusi balik.', '<h3>Langkah</h3><ol><li>Tulis dalam matriks augmented</li><li>Operasi baris elementer hingga berbentuk segitiga</li><li>Substitusi balik dari bawah ke atas</li></ol>')),
        t('Penerapan SPLTV dalam masalah', m('Penerapan SPLTV', '<h3>Contoh Soal Cerita</h3><p>Harga 2 buku + 3 pensil = Rp13.000<br/>Harga 1 buku + 2 pensil = Rp8.000</p><p>Misal: buku = x, pensil = y<br/>2x + 3y = 13000<br/>x + 2y = 8000</p><p>Dari pers. 2: x = 8000 &minus; 2y<br/>Substitusi: 2(8000&minus;2y) + 3y = 13000<br/>16000 &minus; 4y + 3y = 13000 &rarr; y = 3000<br/>x = 8000 &minus; 6000 = <b>2000</b></p><p>Buku = Rp2.000, Pensil = Rp3.000</p>')),
      ]},
      { name:'Trigonometri', kelas:'X', topics:[
        t('Perbandingan trigonometri sudut khusus', m('Trigonometri Sudut Khusus',
          '<h3>Definisi pada Segitiga Siku-siku</h3><ul><li>sin &theta; = depan / miring</li><li>cos &theta; = samping / miring</li><li>tan &theta; = depan / samping</li></ul>',
          '<h3>Tabel Nilai Sudut Istimewa</h3><table style="width:100%;border-collapse:collapse;margin:12px 0"><tr style="border-bottom:1px solid rgba(255,255,255,0.1)"><th style="padding:6px;text-align:left">&theta;</th><th>0&deg;</th><th>30&deg;</th><th>45&deg;</th><th>60&deg;</th><th>90&deg;</th></tr><tr style="border-bottom:1px solid rgba(255,255,255,0.05)"><td style="padding:6px"><b>sin</b></td><td>0</td><td>&frac12;</td><td>&frac12;&radic;2</td><td>&frac12;&radic;3</td><td>1</td></tr><tr style="border-bottom:1px solid rgba(255,255,255,0.05)"><td style="padding:6px"><b>cos</b></td><td>1</td><td>&frac12;&radic;3</td><td>&frac12;&radic;2</td><td>&frac12;</td><td>0</td></tr><tr><td style="padding:6px"><b>tan</b></td><td>0</td><td>&frac13;&radic;3</td><td>1</td><td>&radic;3</td><td>&infin;</td></tr></table>',
        )),
        t('Identitas trigonometri', m('Identitas Trigonometri', '<h3>Identitas Fundamental</h3><ul><li>sin&sup2;&theta; + cos&sup2;&theta; = 1</li><li>1 + tan&sup2;&theta; = sec&sup2;&theta;</li><li>1 + cot&sup2;&theta; = csc&sup2;&theta;</li></ul>', '<h3>Rumus Sudut Rangkap</h3><ul><li>sin 2A = 2 sin A cos A</li><li>cos 2A = cos&sup2;A &minus; sin&sup2;A = 2cos&sup2;A &minus; 1</li></ul>', '<h3>Rumus Jumlah Sudut</h3><ul><li>sin(A+B) = sinA cosB + cosA sinB</li><li>cos(A+B) = cosA cosB &minus; sinA sinB</li></ul>')),
        t('Aturan sinus dan kosinus', m('Aturan Sinus & Kosinus', '<h3>Aturan Sinus</h3><p>a/sin A = b/sin B = c/sin C = 2R</p><p>Digunakan saat diketahui: satu sudut + sisi lawannya</p>', '<h3>Aturan Kosinus</h3><p>c&sup2; = a&sup2; + b&sup2; &minus; 2ab cos C</p><p>Digunakan saat diketahui: dua sisi + sudut apitnya, atau tiga sisi</p>', '<h3>Contoh</h3><p>Segitiga dengan a=7, B=60&deg;, C=40&deg;. Cari b!</p><p>A = 180&deg; &minus; 60&deg; &minus; 40&deg; = 80&deg;</p><p>b/sin80&deg; = 7/sin60&deg;</p><p>b = 7 &times; sin80&deg; / sin60&deg; &asymp; <b>7.97 cm</b></p>')),
        t('Luas segitiga dengan trigonometri', m('Luas Segitiga', '<h3>Rumus</h3><p>L = &frac12; &times; a &times; b &times; sin C</p><p>Dimana a, b = dua sisi, C = sudut apit kedua sisi tersebut.</p>', '<h3>Contoh</h3><p>a = 8 cm, b = 6 cm, C = 30&deg;</p><p>L = &frac12; &times; 8 &times; 6 &times; sin30&deg; = &frac12; &times; 48 &times; 0.5 = <b>12 cm&sup2;</b></p>')),
        t('Grafik fungsi trigonometri', m('Grafik Fungsi Trigonometri', '<h3>y = A sin(Bx + C) + D</h3><ul><li><b>A</b> = amplitudo (tinggi gelombang)</li><li><b>B</b> = mempengaruhi periode. Periode = 2&pi;/B</li><li><b>C</b> = pergeseran fase (horizontal)</li><li><b>D</b> = pergeseran vertikal</li></ul>', '<h3>Contoh</h3><p>y = 3 sin(2x) &rarr; Amplitudo = 3, Periode = &pi;</p>')),
      ]},
      { name:'Statistika dan Peluang', kelas:'X', topics:[
        t('Ukuran pemusatan data', m('Ukuran Pemusatan Data', '<h3>Mean (Rata-rata)</h3><p>x&#772; = &Sigma;x<sub>i</sub> / n</p>', '<h3>Median (Nilai Tengah)</h3><p>Urutkan data, ambil nilai tengah. Jika n genap: rata-rata dua nilai tengah.</p>', '<h3>Modus</h3><p>Nilai yang paling sering muncul.</p>', '<h3>Contoh</h3><p>Data: 3, 5, 7, 7, 8</p><p>Mean = 30/5 = 6, Median = 7, Modus = 7</p>')),
        t('Ukuran penyebaran data', m('Ukuran Penyebaran Data', '<h3>Jangkauan (Range)</h3><p>R = x<sub>maks</sub> &minus; x<sub>min</sub></p>', '<h3>Variansi</h3><p>s&sup2; = &Sigma;(x<sub>i</sub> &minus; x&#772;)&sup2; / n</p>', '<h3>Simpangan Baku (Standar Deviasi)</h3><p>s = &radic;(s&sup2;)</p><p>Semakin besar s, data semakin menyebar jauh dari rata-rata.</p>')),
        t('Histogram dan ogive', m('Histogram & Ogive', 'Histogram adalah diagram batang untuk data berkelompok. Ogive adalah grafik frekuensi kumulatif.', '<h3>Cara Membuat Histogram</h3><ol><li>Tentukan kelas interval</li><li>Hitung frekuensi tiap kelas</li><li>Gambar batang (tanpa jarak antar batang)</li></ol>')),
        t('Kaidah pencacahan', m('Kaidah Pencacahan', '<h3>Aturan Perkalian</h3><p>Jika kejadian A bisa terjadi m cara DAN kejadian B bisa terjadi n cara, maka total = m &times; n</p>', '<h3>Permutasi</h3><p>P(n,r) = n! / (n&minus;r)!</p><p>Urutan PENTING</p>', '<h3>Kombinasi</h3><p>C(n,r) = n! / (r!(n&minus;r)!)</p><p>Urutan TIDAK penting</p>', '<h3>Contoh</h3><p>Memilih 3 dari 5 siswa: C(5,3) = 10 cara</p>')),
        t('Peluang kejadian majemuk', m('Peluang Kejadian Majemuk', '<h3>Rumus Dasar</h3><p>P(A) = n(A) / n(S)</p>', '<h3>Kejadian Saling Lepas</h3><p>P(A &cup; B) = P(A) + P(B)</p>', '<h3>Kejadian Tidak Saling Lepas</h3><p>P(A &cup; B) = P(A) + P(B) &minus; P(A &cap; B)</p>', '<h3>Kejadian Saling Bebas</h3><p>P(A &cap; B) = P(A) &times; P(B)</p>')),
      ]},
    ]
  },

  {
    id:'fisika', cls:'fisika', title:'Fisika', icon:'⚡',
    filter:['sains','eksakta'], badge:'Wajib',
    desc:'Hukum-hukum alam yang mengatur gerak, energi, dan materi.',
    accentA:'#60a5fa', accentB:'#1d4ed8',
    tagBg:'rgba(96,165,250,.12)', tagColor:'#60a5fa',
    topics:['Kinematika','Dinamika','Gelombang','Fluida'],
    chapters:[
      { name:'Kinematika Gerak', kelas:'X', topics:[
        t('Besaran skalar dan vektor', m('Besaran Skalar & Vektor', '<h3>Skalar</h3><p>Besaran yang hanya punya besar (magnitude). Contoh: massa, suhu, waktu, jarak.</p>', '<h3>Vektor</h3><p>Besaran yang punya besar DAN arah. Contoh: perpindahan, kecepatan, percepatan, gaya.</p>', '<h3>Operasi Vektor</h3><p>Penjumlahan vektor bisa dengan metode jajargenjang atau segitiga.</p>')),
        t('GLB dan GLBB', m('GLB & GLBB', '<h3>GLB (Gerak Lurus Beraturan)</h3><p>Kecepatan tetap, percepatan = 0</p><p><b>s = v &times; t</b></p>', '<h3>GLBB (Gerak Lurus Berubah Beraturan)</h3><p>Percepatan tetap (a = konstan)</p><ul><li>v = v<sub>0</sub> + at</li><li>s = v<sub>0</sub>t + &frac12;at&sup2;</li><li>v&sup2; = v<sub>0</sub>&sup2; + 2as</li></ul>', '<h3>Contoh</h3><p>Mobil dari diam (v<sub>0</sub>=0) dipercepat 2 m/s&sup2; selama 5s:</p><p>v = 0 + 2(5) = <b>10 m/s</b></p><p>s = 0 + &frac12;(2)(25) = <b>25 m</b></p>')),
        t('Gerak jatuh bebas', m('Gerak Jatuh Bebas', 'Benda jatuh tanpa kecepatan awal, hanya dipengaruhi gravitasi.', '<h3>Rumus</h3><ul><li>v<sub>0</sub> = 0</li><li>a = g &asymp; 9,8 m/s&sup2;</li><li>v = g &times; t</li><li>h = &frac12;gt&sup2;</li><li>v = &radic;(2gh)</li></ul>', '<h3>Contoh</h3><p>Benda jatuh dari ketinggian 20m:</p><p>v = &radic;(2 &times; 10 &times; 20) = &radic;400 = <b>20 m/s</b></p><p>t = &radic;(2h/g) = &radic;4 = <b>2 s</b></p>')),
        t('Gerak parabola', m('Gerak Parabola', 'Gabungan GLB (horizontal) + GLBB (vertikal).', '<h3>Komponen</h3><ul><li>v<sub>0x</sub> = v<sub>0</sub> cos &alpha;</li><li>v<sub>0y</sub> = v<sub>0</sub> sin &alpha;</li></ul>', '<h3>Rumus Utama</h3><ul><li>x = v<sub>0x</sub> &times; t</li><li>y = v<sub>0y</sub>t &minus; &frac12;gt&sup2;</li><li>h<sub>maks</sub> = v<sub>0y</sub>&sup2; / (2g)</li><li>x<sub>maks</sub> = v<sub>0</sub>&sup2; sin 2&alpha; / g</li><li>t<sub>total</sub> = 2v<sub>0y</sub> / g</li></ul>', '<p>Jarak terjauh saat &alpha; = 45&deg;</p>')),
        t('Gerak melingkar', m('Gerak Melingkar Beraturan', '<h3>Besaran</h3><ul><li>Periode (T) = waktu 1 putaran penuh</li><li>Frekuensi (f) = 1/T</li><li>Kecepatan sudut: &omega; = 2&pi;/T = 2&pi;f</li><li>Kecepatan linear: v = &omega; &times; r</li><li>Percepatan sentripetal: a<sub>s</sub> = v&sup2;/r = &omega;&sup2;r</li></ul>')),
      ]},
      { name:'Dinamika Partikel', kelas:'X', topics:[
        t('Hukum Newton I, II, III', m('Hukum Newton', '<h3>Hukum I (Inersia)</h3><p>Benda diam tetap diam, bergerak tetap bergerak lurus beraturan, kecuali ada gaya netto.</p><p>&Sigma;F = 0 &rarr; a = 0</p>', '<h3>Hukum II</h3><p><b>&Sigma;F = m &times; a</b></p><p>F dalam Newton (N), m dalam kg, a dalam m/s&sup2;</p>', '<h3>Hukum III (Aksi-Reaksi)</h3><p>F<sub>aksi</sub> = &minus;F<sub>reaksi</sub></p><p>Sama besar, berlawanan arah, pada benda yang berbeda.</p>', '<h3>Contoh Hk. II</h3><p>m = 5 kg, F = 20 N</p><p>a = F/m = 20/5 = <b>4 m/s&sup2;</b></p>')),
        t('Gaya gesekan statis dan kinetis', m('Gaya Gesekan', '<h3>Gaya Gesek Statis</h3><p>f<sub>s</sub> &le; &mu;<sub>s</sub> &times; N</p><p>Bekerja saat benda BELUM bergerak.</p>', '<h3>Gaya Gesek Kinetis</h3><p>f<sub>k</sub> = &mu;<sub>k</sub> &times; N</p><p>Bekerja saat benda SEDANG bergerak. Selalu &mu;<sub>k</sub> &lt; &mu;<sub>s</sub></p>')),
        t('Gaya sentripetal', m('Gaya Sentripetal', '<p>Gaya yang mengarah ke pusat lingkaran, membuat benda bergerak melingkar.</p>', '<h3>Rumus</h3><p><b>F<sub>s</sub> = mv&sup2;/r = m&omega;&sup2;r</b></p>')),
        t('Usaha dan energi', m('Usaha & Energi', '<h3>Usaha (Work)</h3><p><b>W = F &times; s &times; cos &theta;</b></p><p>Satuan: Joule (J)</p>', '<h3>Energi Kinetik</h3><p>E<sub>k</sub> = &frac12;mv&sup2;</p>', '<h3>Energi Potensial Gravitasi</h3><p>E<sub>p</sub> = mgh</p>', '<h3>Hukum Kekekalan Energi Mekanik</h3><p>E<sub>k1</sub> + E<sub>p1</sub> = E<sub>k2</sub> + E<sub>p2</sub></p>')),
        t('Momentum dan impuls', m('Momentum & Impuls', '<h3>Momentum</h3><p><b>p = m &times; v</b> (kg&middot;m/s)</p>', '<h3>Impuls</h3><p><b>I = F &times; &Delta;t = &Delta;p</b></p>', '<h3>Hukum Kekekalan Momentum</h3><p>m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub> = m<sub>1</sub>v<sub>1</sub>&prime; + m<sub>2</sub>v<sub>2</sub>&prime;</p>', '<p>Berlaku pada tumbukan (elastis & inelastis) dan ledakan.</p>')),
      ]},
      { name:'Fluida', kelas:'X', topics:[
        t('Tekanan hidrostatis', m('Tekanan Hidrostatis', '<h3>Rumus</h3><p><b>P<sub>h</sub> = &rho; &times; g &times; h</b></p><ul><li>&rho; = massa jenis fluida (kg/m&sup3;)</li><li>g = percepatan gravitasi (m/s&sup2;)</li><li>h = kedalaman (m)</li></ul>', '<h3>Contoh</h3><p>Kedalaman 10m di air (&rho; = 1000 kg/m&sup3;):</p><p>P = 1000 &times; 10 &times; 10 = <b>100.000 Pa = 1 atm</b></p>')),
        t('Hukum Archimedes', m('Hukum Archimedes', '<p>Benda dalam fluida mendapat gaya apung sebesar berat fluida yang dipindahkan.</p>', '<h3>Rumus</h3><p><b>F<sub>A</sub> = &rho;<sub>f</sub> &times; V<sub>tercelup</sub> &times; g</b></p>', '<ul><li>Mengapung: &rho;<sub>benda</sub> &lt; &rho;<sub>fluida</sub></li><li>Melayang: &rho;<sub>benda</sub> = &rho;<sub>fluida</sub></li><li>Tenggelam: &rho;<sub>benda</sub> &gt; &rho;<sub>fluida</sub></li></ul>')),
        t('Hukum Pascal', m('Hukum Pascal', '<p>Tekanan yang diberikan pada fluida tertutup diteruskan sama besar ke segala arah.</p>', '<h3>Rumus</h3><p>F<sub>1</sub>/A<sub>1</sub> = F<sub>2</sub>/A<sub>2</sub></p>', '<h3>Penerapan</h3><p>Dongkrak hidrolik, rem hidrolik, mesin press.</p>')),
        t('Tegangan permukaan', m('Tegangan Permukaan', '<p>Gaya per satuan panjang pada permukaan fluida yang menyebabkan permukaan berlaku seperti membran elastis.</p>', '<h3>Rumus</h3><p>&gamma; = F / L</p><p>Satuan: N/m</p>', '<p>Contoh: serangga bisa berjalan di atas air karena tegangan permukaan.</p>')),
        t('Aliran fluida (Bernoulli)', m('Hukum Bernoulli', '<h3>Persamaan Kontinuitas</h3><p>A<sub>1</sub>v<sub>1</sub> = A<sub>2</sub>v<sub>2</sub></p>', '<h3>Persamaan Bernoulli</h3><p>P + &frac12;&rho;v&sup2; + &rho;gh = konstan</p>', '<p>Semakin cepat fluida mengalir, tekanannya semakin kecil.</p>', '<h3>Penerapan</h3><p>Sayap pesawat (gaya angkat), venturimeter, pipa semprot.</p>')),
      ]},
      { name:'Gelombang dan Bunyi', kelas:'X', topics:[
        t('Karakteristik gelombang', m('Karakteristik Gelombang', '<ul><li><b>Amplitudo (A):</b> simpangan maksimum</li><li><b>Panjang gelombang (&lambda;):</b> jarak satu gelombang penuh</li><li><b>Frekuensi (f):</b> jumlah gelombang per detik (Hz)</li><li><b>Periode (T):</b> waktu satu gelombang. T = 1/f</li><li><b>Cepat rambat:</b> v = &lambda; &times; f = &lambda;/T</li></ul>')),
        t('Gelombang transversal dan longitudinal', m('Jenis Gelombang', '<h3>Transversal</h3><p>Arah getar tegak lurus arah rambat. Contoh: gelombang tali, cahaya.</p>', '<h3>Longitudinal</h3><p>Arah getar sejajar arah rambat. Contoh: gelombang bunyi.</p>')),
        t('Interferensi dan difraksi', m('Interferensi & Difraksi', '<h3>Interferensi</h3><p>Dua gelombang bertemu. Konstruktif (saling menguatkan) jika &Delta;s = n&lambda;. Destruktif (saling melemahkan) jika &Delta;s = (n+&frac12;)&lambda;.</p>', '<h3>Difraksi</h3><p>Gelombang membelok saat melewati celah sempit.</p>')),
        t('Efek Doppler', m('Efek Doppler', '<p>Perubahan frekuensi bunyi karena gerak relatif sumber dan pendengar.</p>', '<h3>Rumus</h3><p>f&prime; = f &times; (v &pm; v<sub>p</sub>) / (v &mp; v<sub>s</sub>)</p><p>Mendekati: frekuensi naik. Menjauhi: frekuensi turun.</p>')),
        t('Intensitas bunyi (desibel)', m('Intensitas Bunyi', '<h3>Taraf Intensitas</h3><p>TI = 10 log (I/I<sub>0</sub>) dB</p><p>I<sub>0</sub> = 10<sup>&minus;12</sup> W/m&sup2; (ambang pendengaran)</p>')),
      ]},
      { name:'Optika Geometri', kelas:'X', topics:[
        t('Pemantulan cahaya', m('Pemantulan Cahaya', '<h3>Hukum Pemantulan</h3><ul><li>Sudut datang = sudut pantul (&theta;<sub>i</sub> = &theta;<sub>r</sub>)</li><li>Sinar datang, sinar pantul, dan garis normal pada satu bidang datar</li></ul>')),
        t('Pembiasan cahaya', m('Pembiasan Cahaya (Snellius)', '<h3>Hukum Snellius</h3><p><b>n<sub>1</sub> sin &theta;<sub>1</sub> = n<sub>2</sub> sin &theta;<sub>2</sub></b></p><p>n = indeks bias medium</p>', '<p>Dari medium rapat ke renggang: sinar menjauhi normal.</p><p>Dari renggang ke rapat: sinar mendekati normal.</p>')),
        t('Cermin datar dan lengkung', m('Cermin', '<h3>Cermin Datar</h3><p>Bayangan: maya, tegak, sama besar, jarak bayangan = jarak benda.</p>', '<h3>Cermin Cekung/Cembung</h3><p><b>1/f = 1/s + 1/s&prime;</b></p><p>f = R/2</p>', '<p>Perbesaran: M = &minus;s&prime;/s = h&prime;/h</p>')),
        t('Lensa cembung dan cekung', m('Lensa', '<h3>Rumus Lensa Tipis</h3><p><b>1/f = 1/s + 1/s&prime;</b></p>', '<ul><li>Lensa cembung: f positif (konvergen)</li><li>Lensa cekung: f negatif (divergen)</li></ul>', '<h3>Contoh</h3><p>f = 15 cm, s = 30 cm</p><p>1/s&prime; = 1/15 &minus; 1/30 = 1/30 &rarr; s&prime; = <b>30 cm</b> (nyata)</p>')),
        t('Alat optik (mata, lup, mikroskop)', m('Alat Optik', '<ul><li><b>Mata:</b> lensa mata memfokuskan cahaya ke retina</li><li><b>Lup:</b> M = Sn/f (Sn = titik dekat = 25 cm)</li><li><b>Mikroskop:</b> M = M<sub>objektif</sub> &times; M<sub>okuler</sub></li><li><b>Teropong:</b> M = f<sub>ob</sub>/f<sub>ok</sub></li></ul>')),
      ]},
    ]
  },

  {
    id:'kimia', cls:'kimia', title:'Kimia', icon:'🧪',
    filter:['sains','eksakta'], badge:'Wajib',
    desc:'Menjelajahi struktur materi, reaksi, dan transformasi zat.',
    accentA:'#34d399', accentB:'#065f46',
    tagBg:'rgba(52,211,153,.12)', tagColor:'#34d399',
    topics:['Atom','Ikatan Kimia','Stoikiometri','Laju Reaksi'],
    chapters:[
      { name:'Struktur Atom', kelas:'X', topics:[
        t('Model atom Dalton sampai Bohr', m('Model Atom', '<ul><li><b>Dalton:</b> Atom = bola pejal tak bisa dibagi</li><li><b>Thomson:</b> Atom = bola positif berisi elektron (roti kismis)</li><li><b>Rutherford:</b> Inti positif kecil, elektron mengelilingi</li><li><b>Bohr:</b> Elektron mengorbit pada lintasan tertentu (kulit K, L, M...)</li><li><b>Mekanika Kuantum:</b> Elektron dalam orbital (awan peluang)</li></ul>')),
        t('Konfigurasi elektron', m('Konfigurasi Elektron', '<h3>Aturan Pengisian</h3><ul><li><b>Aufbau:</b> Isi dari energi terendah (1s &rarr; 2s &rarr; 2p &rarr; 3s...)</li><li><b>Pauli:</b> Maks 2 elektron per orbital, spin berlawanan</li><li><b>Hund:</b> Isi orbital kosong dulu sebelum berpasangan</li></ul>', '<h3>Contoh</h3><p>Na (Z=11): 1s&sup2; 2s&sup2; 2p&sup6; 3s&sup1; &rarr; elektron valensi = 1</p><p>Cl (Z=17): 1s&sup2; 2s&sup2; 2p&sup6; 3s&sup2; 3p&sup5; &rarr; elektron valensi = 7</p>')),
        t('Bilangan kuantum', m('Bilangan Kuantum', '<ul><li><b>n</b> (utama): nomor kulit (1, 2, 3...)</li><li><b>l</b> (azimut): bentuk orbital (0=s, 1=p, 2=d, 3=f)</li><li><b>m<sub>l</sub></b> (magnetik): orientasi orbital (&minus;l sampai +l)</li><li><b>m<sub>s</sub></b> (spin): arah putar (+&frac12; atau &minus;&frac12;)</li></ul>')),
        t('Bentuk orbital', m('Bentuk Orbital', '<ul><li><b>s:</b> bola (spherical)</li><li><b>p:</b> dumbbell/barbel (3 orientasi: px, py, pz)</li><li><b>d:</b> daun semanggi (5 orientasi)</li><li><b>f:</b> bentuk kompleks (7 orientasi)</li></ul>')),
        t('Sistem periodik unsur', m('Sistem Periodik Unsur', '<h3>Periode</h3><p>Baris horizontal (1-7), menunjukkan jumlah kulit elektron.</p>', '<h3>Golongan</h3><p>Kolom vertikal, menunjukkan jumlah elektron valensi.</p>', '<h3>Sifat Periodik</h3><ul><li>Jari-jari atom: dalam satu periode makin kecil ke kanan</li><li>Energi ionisasi: makin besar ke kanan</li><li>Keelektronegatifan: makin besar ke kanan atas</li></ul>')),
      ]},
      { name:'Ikatan Kimia', kelas:'X', topics:[
        t('Ikatan ion', m('Ikatan Ion', '<p>Terjadi antara logam dan non-logam melalui serah-terima elektron.</p>', '<h3>Proses</h3><p>Na (2-8-1) &rarr; Na<sup>+</sup> (2-8) + e<sup>&minus;</sup></p><p>Cl (2-8-7) + e<sup>&minus;</sup> &rarr; Cl<sup>&minus;</sup> (2-8-8)</p><p>NaCl: Na<sup>+</sup>Cl<sup>&minus;</sup></p>', '<h3>Sifat</h3><p>Titik leleh tinggi, larut dalam air, menghantarkan listrik saat cair.</p>')),
        t('Ikatan kovalen', m('Ikatan Kovalen', '<p>Pemakaian bersama pasangan elektron antara dua non-logam.</p>', '<ul><li><b>Kovalen tunggal:</b> 1 pasang e&minus; (H&minus;H)</li><li><b>Kovalen rangkap dua:</b> 2 pasang e&minus; (O=O)</li><li><b>Kovalen rangkap tiga:</b> 3 pasang e&minus; (N&equiv;N)</li><li><b>Kovalen koordinasi:</b> 1 atom menyumbang kedua elektron</li></ul>')),
        t('Ikatan logam', m('Ikatan Logam', '<p>Elektron valensi bergerak bebas membentuk &quot;lautan elektron&quot; yang mengikat ion-ion logam positif.</p>', '<h3>Sifat akibat ikatan logam</h3><ul><li>Penghantar listrik dan panas yang baik</li><li>Mengkilap (logam memantulkan cahaya)</li><li>Dapat ditempa dan ditarik (ulet)</li></ul>')),
        t('Bentuk molekul (VSEPR)', m('Teori VSEPR', '<p>Pasangan elektron di kulit valensi atom pusat saling tolak untuk mendapatkan posisi sejauh mungkin.</p>', '<h3>Bentuk Dasar</h3><ul><li>2 PEI: <b>Linear</b> (180&deg;) &mdash; CO<sub>2</sub></li><li>3 PEI: <b>Trigonal planar</b> (120&deg;) &mdash; BF<sub>3</sub></li><li>4 PEI: <b>Tetrahedral</b> (109.5&deg;) &mdash; CH<sub>4</sub></li><li>3 PEI + 1 PEB: <b>Trigonal piramidal</b> (107&deg;) &mdash; NH<sub>3</sub></li><li>2 PEI + 2 PEB: <b>Bengkok</b> (104.5&deg;) &mdash; H<sub>2</sub>O</li></ul>')),
        t('Gaya antarmolekul', m('Gaya Antarmolekul', '<ul><li><b>Gaya London:</b> Gaya terlemah, ada di semua molekul</li><li><b>Gaya dipol-dipol:</b> Antar molekul polar</li><li><b>Ikatan hidrogen:</b> Antara H dengan F, O, atau N &mdash; paling kuat di antara gaya antarmolekul</li></ul>', '<p>Semakin kuat gaya antarmolekul, semakin tinggi titik didih.</p>')),
      ]},
      { name:'Stoikiometri', kelas:'X', topics:[
        t('Hukum dasar kimia', m('Hukum Dasar Kimia', '<ul><li><b>Lavoisier:</b> Massa zat sebelum dan sesudah reaksi adalah sama</li><li><b>Proust:</b> Perbandingan massa unsur dalam senyawa selalu tetap</li><li><b>Dalton:</b> Unsur dapat bergabung dengan perbandingan berbeda membentuk senyawa berbeda</li><li><b>Gay-Lussac:</b> Perbandingan volume gas = bilangan bulat sederhana</li><li><b>Avogadro:</b> Volume gas sama pada T dan P sama mengandung jumlah molekul sama</li></ul>')),
        t('Massa molar dan mol', m('Mol dan Massa Molar', '<h3>1 mol = 6,02 &times; 10&sup2;&sup3; partikel</h3>', '<h3>Rumus Penting</h3><ul><li>n = massa / Mr</li><li>n = jumlah partikel / 6,02&times;10&sup2;&sup3;</li><li>n = Volume gas (STP) / 22,4 L</li></ul>', '<h3>Contoh</h3><p>Berapa mol dalam 36 g H<sub>2</sub>O? (Mr = 18)</p><p>n = 36/18 = <b>2 mol</b></p>')),
        t('Persamaan reaksi', m('Persamaan Reaksi', '<p>Persamaan reaksi harus disetarakan agar memenuhi hukum kekekalan massa.</p>', '<h3>Contoh</h3><p>CH<sub>4</sub> + 2O<sub>2</sub> &rarr; CO<sub>2</sub> + 2H<sub>2</sub>O</p><p>Cek: C(1=1), H(4=4), O(4=4) &check;</p>')),
        t('Perhitungan kimia', m('Perhitungan Kimia', '<h3>Contoh</h3><p>Berapa gram CO<sub>2</sub> dari pembakaran 16g CH<sub>4</sub>?</p><p>n CH<sub>4</sub> = 16/16 = 1 mol</p><p>Dari persamaan: 1 mol CH<sub>4</sub> &rarr; 1 mol CO<sub>2</sub></p><p>Massa CO<sub>2</sub> = 1 &times; 44 = <b>44 gram</b></p>')),
        t('Reaktan pembatas', m('Reaktan Pembatas', '<p>Reaktan pembatas adalah reaktan yang habis lebih dulu dan menentukan jumlah produk.</p>', '<h3>Cara Menentukan</h3><ol><li>Hitung mol masing-masing reaktan</li><li>Bandingkan rasio mol dengan koefisien</li><li>Yang habis duluan = pembatas</li></ol>')),
      ]},
      { name:'Larutan Elektrolit dan Non-Elektrolit', kelas:'X', topics:[
        t('Pengertian larutan elektrolit', m('Larutan Elektrolit', '<p>Larutan yang dapat menghantarkan listrik karena mengandung ion-ion bebas.</p>', '<h3>Jenis</h3><ul><li><b>Elektrolit kuat:</b> terionisasi sempurna (NaCl, HCl, NaOH)</li><li><b>Elektrolit lemah:</b> terionisasi sebagian (CH<sub>3</sub>COOH, NH<sub>3</sub>)</li><li><b>Non-elektrolit:</b> tidak terionisasi (gula, alkohol)</li></ul>')),
        t('Derajat ionisasi', m('Derajat Ionisasi (&alpha;)', '<h3>Rumus</h3><p>&alpha; = jumlah zat terionisasi / jumlah zat mula-mula</p>', '<ul><li>&alpha; = 1 &rarr; elektrolit kuat</li><li>0 &lt; &alpha; &lt; 1 &rarr; elektrolit lemah</li><li>&alpha; = 0 &rarr; non-elektrolit</li></ul>')),
        t('Uji daya hantar listrik', m('Uji Daya Hantar Listrik', '<h3>Hasil Pengamatan</h3><ul><li><b>Elektrolit kuat:</b> lampu menyala terang, banyak gelembung</li><li><b>Elektrolit lemah:</b> lampu redup/tidak menyala, sedikit gelembung</li><li><b>Non-elektrolit:</b> lampu tidak menyala, tidak ada gelembung</li></ul>')),
        t('Contoh senyawa elektrolit', m('Contoh Senyawa Elektrolit', '<h3>Elektrolit Kuat</h3><p>NaCl, HCl, H<sub>2</sub>SO<sub>4</sub>, NaOH, KOH</p>', '<h3>Elektrolit Lemah</h3><p>CH<sub>3</sub>COOH (cuka), NH<sub>3</sub> (amonia), H<sub>2</sub>CO<sub>3</sub></p>', '<h3>Non-Elektrolit</h3><p>C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> (gula), C<sub>2</sub>H<sub>5</sub>OH (etanol), CO(NH<sub>2</sub>)<sub>2</sub> (urea)</p>')),
      ]},
      { name:'Hidrokarbon', kelas:'X', topics:[
        t('Alkana', m('Alkana (C<sub>n</sub>H<sub>2n+2</sub>)', '<p>Hidrokarbon jenuh (semua ikatan tunggal). Suffix: -ana</p>', '<h3>Deret Homolog</h3><p>CH<sub>4</sub> (metana), C<sub>2</sub>H<sub>6</sub> (etana), C<sub>3</sub>H<sub>8</sub> (propana), C<sub>4</sub>H<sub>10</sub> (butana)...</p>', '<h3>Sifat</h3><p>Makin panjang rantai, makin tinggi titik didih.</p>')),
        t('Alkena', m('Alkena (C<sub>n</sub>H<sub>2n</sub>)', '<p>Hidrokarbon tak jenuh dengan ikatan rangkap dua (C=C). Suffix: -ena</p>', '<p>C<sub>2</sub>H<sub>4</sub> (etena), C<sub>3</sub>H<sub>6</sub> (propena)...</p>', '<p>Lebih reaktif dari alkana karena ikatan &pi;.</p>')),
        t('Alkuna', m('Alkuna (C<sub>n</sub>H<sub>2n-2</sub>)', '<p>Ikatan rangkap tiga (C&equiv;C). Suffix: -una</p>', '<p>C<sub>2</sub>H<sub>2</sub> (etuna/asetilena), C<sub>3</sub>H<sub>4</sub> (propuna)...</p>')),
        t('Isomer hidrokarbon', m('Isomer', '<p>Senyawa dengan rumus molekul sama tapi struktur berbeda.</p>', '<h3>Jenis Isomer</h3><ul><li><b>Isomer rantai:</b> perbedaan cabang karbon</li><li><b>Isomer posisi:</b> perbedaan letak ikatan rangkap</li><li><b>Isomer fungsi:</b> perbedaan gugus fungsi</li></ul>')),
        t('Minyak bumi', m('Minyak Bumi', '<p>Campuran kompleks hidrokarbon yang terbentuk jutaan tahun lalu dari organisme purba.</p>', '<h3>Fraksi Distilasi</h3><ul><li>Gas (C1-C4): LPG</li><li>Bensin (C5-C12): bahan bakar kendaraan</li><li>Kerosin (C12-C16): avtur, minyak tanah</li><li>Solar (C16-C18): bahan bakar diesel</li><li>Aspal, lilin, pelumas</li></ul>')),
      ]},
    ]
  },

  {
    id:'bio', cls:'bio', title:'Biologi', icon:'🌿',
    filter:['sains'], badge:'Wajib',
    desc:'Memahami kehidupan dari sel hingga ekosistem.',
    accentA:'#4ade80', accentB:'#166534',
    tagBg:'rgba(74,222,128,.12)', tagColor:'#4ade80',
    topics:['Sel','Ekologi','Genetika','Evolusi'],
    chapters:[
      { name:'Sel dan Jaringan', kelas:'XI', topics:[
        t('Struktur dan fungsi sel', m('Struktur Sel', '<h3>Membran Sel</h3><p>Membran fosfolipid bilayer yang mengatur keluar-masuk zat. Bersifat selektif permeabel.</p>', '<h3>Sitoplasma</h3><p>Cairan sel tempat organel berada.</p>', '<h3>Inti Sel (Nukleus)</h3><p>Mengandung DNA, mengontrol aktivitas sel.</p>')),
        t('Organel sel', m('Organel Sel', '<ul><li><b>Mitokondria:</b> Respirasi seluler &rarr; menghasilkan ATP (energi)</li><li><b>Retikulum Endoplasma:</b> RE kasar (ribosom, sintesis protein), RE halus (lipid)</li><li><b>Badan Golgi:</b> Mengemas dan mengirim protein</li><li><b>Ribosom:</b> Sintesis protein</li><li><b>Lisosom:</b> Pencernaan intraseluler</li><li><b>Kloroplas:</b> Fotosintesis (hanya tumbuhan)</li><li><b>Vakuola:</b> Penyimpanan (besar di tumbuhan)</li></ul>')),
        t('Jaringan tumbuhan', m('Jaringan Tumbuhan', '<ul><li><b>Meristem:</b> Jaringan yang terus membelah (ujung akar, ujung batang)</li><li><b>Epidermis:</b> Pelindung luar</li><li><b>Parenkim:</b> Fotosintesis, penyimpanan</li><li><b>Kolenkim:</b> Penyokong muda (fleksibel)</li><li><b>Sklerenkim:</b> Penyokong keras</li><li><b>Xilem:</b> Mengangkut air dari akar ke daun</li><li><b>Floem:</b> Mengangkut hasil fotosintesis</li></ul>')),
        t('Jaringan hewan', m('Jaringan Hewan', '<ul><li><b>Jaringan Epitel:</b> Pelindung, pelapisan permukaan tubuh dan organ</li><li><b>Jaringan Ikat:</b> Penghubung (tulang, darah, lemak, tulang rawan)</li><li><b>Jaringan Otot:</b> Polos (organ dalam), lurik (rangka), jantung</li><li><b>Jaringan Saraf:</b> Menghantarkan impuls listrik</li></ul>')),
        t('Transport membran', m('Transport Membran', '<h3>Transport Pasif</h3><ul><li><b>Difusi:</b> Zat bergerak dari konsentrasi tinggi ke rendah</li><li><b>Osmosis:</b> Difusi air melalui membran semipermeabel</li></ul>', '<h3>Transport Aktif</h3><p>Membutuhkan energi (ATP). Melawan gradien konsentrasi.</p>', '<h3>Endositosis &amp; Eksositosis</h3><p>Memasukkan/mengeluarkan zat besar dengan membran.</p>')),
      ]},
      { name:'Ekologi', kelas:'X', topics:[
        t('Tingkat organisasi kehidupan', m('Organisasi Kehidupan', '<p>Individu &rarr; Populasi &rarr; Komunitas &rarr; Ekosistem &rarr; Bioma &rarr; Biosfer</p>', '<ul><li><b>Populasi:</b> Kumpulan individu sejenis di satu tempat</li><li><b>Komunitas:</b> Kumpulan populasi berbeda di satu tempat</li><li><b>Ekosistem:</b> Komunitas + lingkungan abiotik</li></ul>')),
        t('Ekosistem dan aliran energi', m('Aliran Energi', '<h3>Rantai Makanan</h3><p>Produsen &rarr; Konsumen I &rarr; Konsumen II &rarr; Konsumen III &rarr; Pengurai</p>', '<h3>Piramida Ekologi</h3><p>Energi berkurang 90% setiap tingkat trofik (aturan 10%).</p>')),
        t('Siklus biogeokimia', m('Siklus Biogeokimia', '<ul><li><b>Siklus karbon:</b> CO<sub>2</sub> &harr; fotosintesis &harr; respirasi</li><li><b>Siklus nitrogen:</b> N<sub>2</sub> &rarr; fiksasi &rarr; amonifikasi &rarr; nitrifikasi &rarr; denitrifikasi</li><li><b>Siklus air:</b> Evaporasi &rarr; kondensasi &rarr; presipitasi &rarr; infiltrasi</li></ul>')),
        t('Dampak aktivitas manusia', m('Dampak Manusia', '<ul><li>Pencemaran udara, air, tanah</li><li>Efek rumah kaca dan pemanasan global</li><li>Kerusakan lapisan ozon</li><li>Deforestasi dan hilangnya biodiversitas</li><li>Hujan asam</li></ul>')),
        t('Pencemaran lingkungan', m('Pencemaran Lingkungan', '<h3>Jenis Pencemaran</h3><ul><li><b>Pencemaran air:</b> Limbah industri, pestisida, deterjen</li><li><b>Pencemaran udara:</b> CO, SO<sub>2</sub>, NO<sub>x</sub>, partikulat</li><li><b>Pencemaran tanah:</b> Sampah plastik, logam berat</li></ul>', '<h3>Upaya Penanggulangan</h3><p>Reduce, Reuse, Recycle, pengolahan limbah, energi terbarukan.</p>')),
      ]},
      { name:'Keanekaragaman Hayati', kelas:'X', topics:[
        t('Tingkat keanekaragaman', m('Tingkat Keanekaragaman', '<ul><li><b>Gen:</b> Variasi antar individu dalam satu spesies (warna bunga mawar)</li><li><b>Spesies/Jenis:</b> Variasi antar spesies (kucing, harimau, singa = Felidae)</li><li><b>Ekosistem:</b> Variasi ekosistem (hutan hujan, savana, terumbu karang)</li></ul>')),
        t('Klasifikasi makhluk hidup', m('Klasifikasi (Taksonomi)', '<h3>Tingkat Takson</h3><p>Kingdom &rarr; Filum &rarr; Kelas &rarr; Ordo &rarr; Famili &rarr; Genus &rarr; Spesies</p>', '<p>Tata nama binomial: <i>Genus species</i> (cetak miring)</p><p>Contoh: <i>Homo sapiens</i>, <i>Oryza sativa</i></p>')),
        t('Kingdom Plantae', m('Kingdom Plantae', '<ul><li><b>Lumut (Bryophyta):</b> Tidak punya pembuluh, hidup di tempat lembab</li><li><b>Paku (Pteridophyta):</b> Punya pembuluh, reproduksi dengan spora</li><li><b>Berbiji terbuka (Gymnospermae):</b> Biji tidak terbungkus (pinus)</li><li><b>Berbiji tertutup (Angiospermae):</b> Biji terbungkus buah (monokotil, dikotil)</li></ul>')),
        t('Kingdom Animalia', m('Kingdom Animalia', '<h3>Invertebrata</h3><p>Porifera, Cnidaria, Platyhelminthes, Nematoda, Annelida, Mollusca, Arthropoda, Echinodermata</p>', '<h3>Vertebrata</h3><p>Pisces (ikan), Amphibia, Reptilia, Aves (burung), Mammalia</p>')),
        t('Pelestarian keanekaragaman hayati', m('Pelestarian', '<ul><li><b>In-situ:</b> Di habitat asli (taman nasional, cagar alam)</li><li><b>Ex-situ:</b> Di luar habitat (kebun raya, kebun binatang, bank gen)</li></ul>')),
      ]},
      { name:'Virus dan Bakteri', kelas:'X', topics:[
        t('Ciri-ciri virus', m('Ciri Virus', '<ul><li>Ukuran 20-300 nm (sangat kecil)</li><li>Bukan sel (aseluler)</li><li>Hanya punya satu jenis asam nukleat (DNA ATAU RNA)</li><li>Tidak bisa reproduksi sendiri (parasit obligat)</li><li>Dapat dikristalkan</li></ul>')),
        t('Replikasi virus', m('Replikasi Virus', '<h3>Siklus Litik</h3><p>Adsorbsi &rarr; Penetrasi &rarr; Sintesis &rarr; Perakitan &rarr; Lisis (sel inang pecah)</p>', '<h3>Siklus Lisogenik</h3><p>DNA virus menyisip ke DNA inang dan bereplikasi bersama sel inang tanpa merusak.</p>')),
        t('Peran virus dalam kehidupan', m('Peran Virus', '<h3>Merugikan</h3><p>Influenza, HIV/AIDS, COVID-19, Dengue, Rabies</p>', '<h3>Menguntungkan</h3><p>Vaksin, fag terapi (membunuh bakteri patogen), rekayasa genetika.</p>')),
        t('Ciri-ciri bakteri', m('Ciri Bakteri', '<ul><li>Prokariotik (tidak punya membran inti)</li><li>Ukuran 0.5-5 &mu;m</li><li>Dinding sel peptidoglikan</li><li>Reproduksi: pembelahan biner</li></ul>', '<h3>Bentuk</h3><ul><li>Kokus (bulat), Basil (batang), Spiral</li></ul>')),
        t('Archaebacteria dan Eubacteria', m('Archaebacteria & Eubacteria', '<h3>Archaebacteria</h3><p>Bakteri purba yang hidup di lingkungan ekstrem (panas, asam, garam tinggi).</p>', '<h3>Eubacteria</h3><p>Bakteri &quot;sejati&quot; &mdash; termasuk bakteri yang kita temui sehari-hari (E. coli, Lactobacillus, Streptococcus).</p>')),
      ]},
      { name:'Protista dan Fungi', kelas:'X', topics:[
        t('Protista mirip hewan', m('Protista Mirip Hewan (Protozoa)', '<ul><li><b>Rhizopoda:</b> Bergerak dengan kaki semu (Amoeba)</li><li><b>Ciliata:</b> Bergerak dengan silia (Paramecium)</li><li><b>Flagellata:</b> Bergerak dengan flagel (Trypanosoma)</li><li><b>Sporozoa:</b> Tidak bergerak aktif, parasit (Plasmodium &rarr; malaria)</li></ul>')),
        t('Protista mirip tumbuhan', m('Protista Mirip Tumbuhan (Alga)', '<ul><li><b>Chlorophyta:</b> Ganggang hijau</li><li><b>Phaeophyta:</b> Ganggang cokelat</li><li><b>Rhodophyta:</b> Ganggang merah (agar-agar)</li><li><b>Chrysophyta:</b> Ganggang keemasan (diatom)</li></ul>')),
        t('Protista mirip jamur', m('Protista Mirip Jamur', '<p>Myxomycota (jamur lendir) dan Oomycota (jamur air). Mirip jamur tapi sebenarnya protista.</p>')),
        t('Ciri-ciri fungi', m('Ciri Fungi', '<ul><li>Eukariotik, dinding sel kitin</li><li>Heterotrof (tidak bisa fotosintesis)</li><li>Tubuh berupa hifa &rarr; membentuk miselium</li><li>Reproduksi: spora (seksual & aseksual)</li></ul>', '<h3>Klasifikasi</h3><p>Zygomycota, Ascomycota, Basidiomycota, Deuteromycota</p>')),
        t('Peran fungi dalam kehidupan', m('Peran Fungi', '<h3>Menguntungkan</h3><ul><li>Ragi (Saccharomyces): fermentasi roti, alkohol</li><li>Tempe (Rhizopus)</li><li>Penisilin (Penicillium): antibiotik</li></ul>', '<h3>Merugikan</h3><ul><li>Panu, kurap (dermatofit)</li><li>Busuk pada makanan</li></ul>')),
      ]},
    ]
  },

  {
    id:'indo', cls:'indo', title:'B. Indonesia', icon:'📝',
    filter:['humaniora'], badge:'Wajib',
    desc:'Kuasai bahasa nasional — dari teks prosedur sampai puisi.',
    accentA:'#f87171', accentB:'#b91c1c',
    tagBg:'rgba(248,113,113,.12)', tagColor:'#f87171',
    topics:['Teks Prosedur','Puisi','Negosiasi','Debat'],
    chapters:[
      { name:'Teks Prosedur', kelas:'X', topics:[
        t('Struktur teks prosedur', m('Struktur Teks Prosedur', '<ol><li><b>Judul:</b> Nama kegiatan/prosedur</li><li><b>Tujuan:</b> Hasil yang ingin dicapai</li><li><b>Bahan/Alat:</b> Yang diperlukan</li><li><b>Langkah-langkah:</b> Urutan kegiatan</li><li><b>Penutup:</b> Simpulan (opsional)</li></ol>')),
        t('Kebahasaan teks prosedur', m('Kebahasaan', '<ul><li><b>Kata kerja imperatif:</b> campurkan, aduk, potong, rebus</li><li><b>Konjungsi temporal:</b> kemudian, selanjutnya, setelah itu</li><li><b>Verba material:</b> menjelaskan tindakan fisik</li><li><b>Bilangan/angka:</b> menunjukkan urutan dan takaran</li></ul>')),
        t('Menulis teks prosedur', m('Menulis Teks Prosedur', '<ol><li>Tentukan topik/tujuan</li><li>Susun bahan dan alat</li><li>Tulis langkah secara kronologis</li><li>Gunakan kalimat imperatif</li><li>Periksa kelengkapan dan urutan</li></ol>')),
        t('Menganalisis teks prosedur', m('Analisis Teks Prosedur', '<p>Saat menganalisis, perhatikan:</p><ul><li>Apakah struktur lengkap?</li><li>Apakah langkah runtut dan jelas?</li><li>Apakah kebahasaan sesuai?</li><li>Apakah tujuan tercapai jika langkah diikuti?</li></ul>')),
      ]},
      { name:'Puisi', kelas:'X', topics:[
        t('Unsur intrinsik puisi', m('Unsur Intrinsik Puisi', '<ul><li><b>Tema:</b> Pokok pikiran</li><li><b>Diksi:</b> Pilihan kata</li><li><b>Rima:</b> Pola bunyi akhir (a-a-a-a, a-b-a-b, dll)</li><li><b>Irama:</b> Alunan bunyi saat dibaca</li><li><b>Majas:</b> Gaya bahasa kiasan</li><li><b>Amanat:</b> Pesan moral</li><li><b>Tipografi:</b> Tata letak baris puisi</li></ul>')),
        t('Majas dan gaya bahasa', m('Majas', '<ul><li><b>Personifikasi:</b> Memberi sifat manusia pada benda mati<br/>&quot;Angin berbisik lembut&quot;</li><li><b>Metafora:</b> Perbandingan langsung<br/>&quot;Kau adalah matahari hidupku&quot;</li><li><b>Hiperbola:</b> Melebih-lebihkan<br/>&quot;Air matanya mengalir bagai sungai&quot;</li><li><b>Simile:</b> Perbandingan dengan kata &quot;seperti/bagai&quot;</li></ul>')),
        t('Menulis puisi', m('Menulis Puisi', '<ol><li>Tentukan tema dan amanat</li><li>Pilih kata-kata yang kuat (diksi)</li><li>Susun baris dengan irama yang enak</li><li>Gunakan majas untuk memperkuat makna</li><li>Perhatikan tipografi</li></ol>')),
        t('Membaca puisi', m('Membaca Puisi', '<h3>Teknik Membaca Puisi</h3><ul><li><b>Intonasi:</b> Tekanan suara naik-turun</li><li><b>Artikulasi:</b> Kejelasan pengucapan</li><li><b>Ekspresi:</b> Mimik wajah sesuai suasana</li><li><b>Penghayatan:</b> Memahami makna dan menyampaikan emosi</li></ul>')),
      ]},
      { name:'Teks Negosiasi', kelas:'XI', topics:[
        t('Pengertian negosiasi', m('Negosiasi', '<p>Negosiasi adalah proses tawar-menawar untuk mencapai kesepakatan antara dua pihak yang memiliki kepentingan berbeda.</p>')),
        t('Struktur teks negosiasi', m('Struktur Negosiasi', '<ol><li><b>Orientasi:</b> Pembuka, salam</li><li><b>Pengajuan:</b> Pihak pertama mengajukan keinginan</li><li><b>Penawaran:</b> Proses tawar-menawar</li><li><b>Persetujuan:</b> Kesepakatan tercapai</li><li><b>Penutup:</b> Salam penutup</li></ol>')),
        t('Strategi negosiasi', m('Strategi', '<ul><li>Win-win solution (saling menguntungkan)</li><li>Berikan alternatif/opsi</li><li>Gunakan data/fakta sebagai penguat</li><li>Tetap sopan dan tidak emosional</li></ul>')),
        t('Menulis teks negosiasi', m('Menulis Negosiasi', '<p>Buat dialog antara dua pihak dengan struktur lengkap: orientasi, pengajuan, penawaran, persetujuan, penutup.</p>')),
      ]},
      { name:'Teks Eksposisi', kelas:'XI', topics:[
        t('Struktur teks eksposisi', m('Struktur Eksposisi', '<ol><li><b>Tesis:</b> Pendapat/pernyataan umum</li><li><b>Argumentasi:</b> Alasan, bukti, data pendukung</li><li><b>Penegasan ulang:</b> Kesimpulan yang memperkuat tesis</li></ol>')),
        t('Jenis-jenis teks eksposisi', m('Jenis Eksposisi', '<ul><li>Eksposisi definisi</li><li>Eksposisi proses</li><li>Eksposisi ilustrasi</li><li>Eksposisi berita</li><li>Eksposisi perbandingan</li></ul>')),
        t('Kebahasaan teks eksposisi', m('Kebahasaan', '<ul><li>Kata teknis sesuai topik</li><li>Konjungsi kausalitas (karena, sebab, oleh karena itu)</li><li>Kata persuasif (sebaiknya, hendaknya)</li><li>Menggunakan data dan fakta</li></ul>')),
        t('Menulis teks eksposisi', m('Menulis Eksposisi', '<ol><li>Tentukan topik dan sudut pandang</li><li>Tulis tesis yang jelas</li><li>Kumpulkan data dan fakta</li><li>Susun argumentasi logis</li><li>Tulis penegasan ulang</li></ol>')),
      ]},
      { name:'Cerpen dan Novel', kelas:'XII', topics:[
        t('Unsur intrinsik cerpen', m('Unsur Intrinsik Cerpen', '<ul><li><b>Tema:</b> Gagasan pokok</li><li><b>Alur/Plot:</b> Perkenalan &rarr; konflik &rarr; klimaks &rarr; peleraian &rarr; penyelesaian</li><li><b>Tokoh:</b> Pelaku cerita (protagonis, antagonis, tritagonis)</li><li><b>Latar:</b> Tempat, waktu, suasana</li><li><b>Sudut pandang:</b> Orang pertama (aku), orang ketiga (dia)</li><li><b>Amanat:</b> Pesan moral</li></ul>')),
        t('Unsur intrinsik novel', m('Novel', '<p>Sama seperti cerpen, tetapi novel lebih panjang, alur lebih kompleks, tokoh lebih banyak, dan konflik lebih berlapis.</p>')),
        t('Menganalisis cerpen', m('Analisis Cerpen', '<p>Identifikasi setiap unsur intrinsik, hubungkan antar unsur, dan tentukan amanat/pesan pengarang.</p>')),
        t('Menulis cerpen', m('Menulis Cerpen', '<ol><li>Tentukan tema dan amanat</li><li>Buat kerangka alur</li><li>Kembangkan tokoh dan latar</li><li>Tulis narasi dengan gaya bahasa menarik</li><li>Buat ending yang berkesan</li></ol>')),
      ]},
    ]
  },

  {
    id:'sejarah', cls:'sejarah', title:'Sejarah', icon:'🏛️',
    filter:['humaniora'], badge:'Wajib',
    desc:'Menelusuri jejak peradaban dan peristiwa masa lalu.',
    accentA:'#fbbf24', accentB:'#92400e',
    tagBg:'rgba(251,191,36,.12)', tagColor:'#fbbf24',
    topics:['Zaman Prasejarah','Hindu-Buddha','Islam','Kolonial'],
    chapters:[
      { name:'Zaman Prasejarah Indonesia', topics:[
        t('Masa berburu dan mengumpulkan makanan', m('Masa Berburu', '<p>Manusia hidup nomaden, bergantung pada hasil berburu dan meramu. Alat dari batu (kapak genggam, kapak perimbas).</p>', '<h3>Peninggalan</h3><p>Kapak genggam, flakes, alat tulang.</p>')),
        t('Masa bercocok tanam', m('Bercocok Tanam', '<p>Manusia mulai menetap, bercocok tanam sederhana. Mengenal alat batu yang lebih halus (kapak persegi, beliung).</p>')),
        t('Masa perundagian', m('Masa Perundagian', '<p>Manusia mengenal logam (perunggu, besi). Peninggalan: nekara, moko, kapak corong, perhiasan perunggu.</p>')),
        t('Kehidupan sosial budaya', m('Sosial Budaya Prasejarah', '<ul><li>Kepercayaan animisme (roh alam) dan dinamisme (kekuatan benda)</li><li>Tradisi megalitik (menhir, dolmen, sarkofagus)</li><li>Gotong royong dalam berburu dan bertani</li></ul>')),
        t('Situs prasejarah di Indonesia', m('Situs Prasejarah', '<ul><li><b>Sangiran:</b> Fosil Homo erectus (Jawa Tengah)</li><li><b>Trinil:</b> Pithecanthropus erectus ditemukan Eugene Dubois</li><li><b>Wajak:</b> Homo sapiens (Tulungagung)</li><li><b>Liang Bua:</b> Homo floresiensis (Flores)</li></ul>')),
      ]},
      { name:'Peradaban Hindu-Buddha', topics:[
        t('Kerajaan Kutai dan Tarumanegara', m('Kutai & Tarumanegara', '<h3>Kutai (Kalimantan Timur, abad ke-4)</h3><p>Kerajaan Hindu tertua di Indonesia. Bukti: 7 Prasasti Yupa. Raja: Mulawarman.</p>', '<h3>Tarumanegara (Jawa Barat, abad ke-5)</h3><p>Bukti: Prasasti Tugu, Ciaruteun (telapak kaki Wisnu). Raja: Purnawarman.</p>')),
        t('Kerajaan Sriwijaya', m('Sriwijaya', '<p>Kerajaan maritim Buddha terbesar di Asia Tenggara (abad 7-13). Pusat: Palembang.</p>', '<h3>Kejayaan</h3><ul><li>Menguasai Selat Malaka</li><li>Pusat pembelajaran Buddha (I-tsing)</li><li>Armada laut kuat</li></ul>', '<p>Runtuh karena serangan Chola (India) dan bangkitnya Majapahit.</p>')),
        t('Kerajaan Majapahit', m('Majapahit', '<p>Kerajaan Hindu terbesar di Nusantara (1293-1500). Puncak kejayaan: masa Hayam Wuruk dan Gajah Mada.</p>', '<h3>Sumpah Palapa</h3><p>Gajah Mada bersumpah tidak makan palapa sampai Nusantara bersatu.</p>', '<h3>Peninggalan</h3><p>Candi Penataran, Kitab Negarakertagama (Prapanca), Kitab Sutasoma (Mpu Tantular).</p>')),
        t('Peninggalan Hindu-Buddha', m('Peninggalan', '<ul><li><b>Candi Borobudur:</b> Candi Buddha terbesar (Magelang)</li><li><b>Candi Prambanan:</b> Candi Hindu terbesar (Yogyakarta)</li><li><b>Candi Mendut, Kalasan, Sewu</b></li><li><b>Prasasti:</b> Yupa, Tugu, Canggal, Kalasan</li></ul>')),
        t('Kerajaan Mataram Kuno', m('Mataram Kuno', '<p>Terbagi menjadi dinasti Sanjaya (Hindu) dan Syailendra (Buddha).</p>', '<h3>Dinasti Sanjaya</h3><p>Membangun Candi Prambanan. Prasasti Canggal (732 M).</p>', '<h3>Dinasti Syailendra</h3><p>Membangun Candi Borobudur. Berkuasa abad ke-8-9.</p>')),
      ]},
      { name:'Peradaban Islam', topics:[
        t('Masuknya Islam ke Indonesia', m('Islam di Indonesia', '<h3>Teori Masuknya Islam</h3><ul><li><b>Teori Gujarat:</b> Islam dari India (abad 13)</li><li><b>Teori Mekah:</b> Langsung dari Arab (abad 7)</li><li><b>Teori Persia:</b> Dari Persia/Iran</li></ul>', '<h3>Jalur Penyebaran</h3><p>Melalui perdagangan, perkawinan, pendidikan (pesantren), dakwah, dan seni budaya.</p>')),
        t('Kerajaan Samudera Pasai', m('Samudera Pasai', '<p>Kerajaan Islam pertama di Indonesia (abad 13). Lokasi: Aceh. Raja pertama: Sultan Malik al-Saleh.</p>')),
        t('Kerajaan Demak', m('Kerajaan Demak', '<p>Kerajaan Islam pertama di Jawa (1475-1554). Didirikan oleh Raden Patah.</p>', '<p>Masjid Agung Demak: salah satu masjid tertua di Indonesia, dibangun oleh Wali Songo.</p>')),
        t('Kerajaan Gowa-Tallo', m('Gowa-Tallo', '<p>Kerajaan Islam di Sulawesi Selatan. Raja terkenal: Sultan Hasanuddin (&quot;Ayam Jantan dari Timur&quot;).</p>')),
        t('Peninggalan Islam', m('Peninggalan Islam', '<ul><li>Masjid (Demak, Kudus, Banten)</li><li>Keraton dan istana</li><li>Kitab dan naskah kuno</li><li>Tradisi pesantren</li><li>Seni kaligrafi dan batik</li></ul>')),
      ]},
      { name:'Masa Kolonial Eropa', topics:[
        t('Kedatangan Portugis dan Spanyol', m('Portugis & Spanyol', '<p>Portugis tiba di Malaka (1511), lalu ke Maluku untuk rempah-rempah. Spanyol tiba di Tidore.</p>', '<p>Motivasi: Gold, Glory, Gospel (3G).</p>')),
        t('VOC dan monopoli perdagangan', m('VOC', '<p>VOC (Vereenigde Oost-Indische Compagnie) didirikan 1602 oleh Belanda.</p>', '<h3>Kebijakan VOC</h3><ul><li>Monopoli perdagangan rempah</li><li>Pelayaran Hongi (patroli laut)</li><li>Extirpatie (penebangan tanaman rempah)</li></ul>', '<p>VOC bangkrut 1799 karena korupsi dan perang.</p>')),
        t('Pemerintahan Hindia Belanda', m('Hindia Belanda', '<p>Setelah VOC bubar, pemerintah Belanda mengambil alih secara langsung.</p>')),
        t('Tanam paksa (Cultuurstelsel)', m('Tanam Paksa', '<p>Kebijakan Gubernur Jenderal Van den Bosch (1830-1870).</p>', '<h3>Aturan</h3><ul><li>Rakyat wajib menyerahkan 1/5 tanahnya untuk tanaman ekspor</li><li>Bekerja 66 hari/tahun tanpa upah</li></ul>', '<h3>Dampak</h3><p>Kesengsaraan rakyat, kelaparan, tetapi menguntungkan Belanda besar-besaran.</p>')),
        t('Politik Etis', m('Politik Etis', '<p>Kebijakan balas budi Belanda (1901) atas usul Van Deventer.</p>', '<h3>Tiga Program</h3><ul><li><b>Edukasi:</b> Pendidikan untuk bumiputera</li><li><b>Irigasi:</b> Pembangunan pengairan</li><li><b>Emigrasi:</b> Perpindahan penduduk (transmigrasi)</li></ul>', '<p>Dampak positif: lahirnya kaum terpelajar bumiputera yang memimpin pergerakan nasional.</p>')),
      ]},
      { name:'Pergerakan Nasional', topics:[
        t('Budi Utomo', m('Budi Utomo (1908)', '<p>Organisasi modern pertama di Indonesia. Didirikan dr. Wahidin Sudirohusodo dan dr. Sutomo.</p>', '<p>Fokus: kemajuan pendidikan dan kebudayaan Jawa. Diperingati sebagai Hari Kebangkitan Nasional (20 Mei).</p>')),
        t('Sarekat Islam', m('Sarekat Islam', '<p>Awalnya Sarekat Dagang Islam (SDI, 1905) oleh Haji Samanhudi. Berubah jadi SI (1912).</p>', '<p>Organisasi massa pertama yang besar. Pernah punya jutaan anggota.</p>')),
        t('Indische Partij', m('Indische Partij (1912)', '<p>Partai politik pertama di Indonesia. Didirikan oleh Douwes Dekker, Cipto Mangunkusumo, dan Suwardi Suryaningrat (Ki Hajar Dewantara).</p>', '<p>Motto: &quot;Hindia untuk Hindia&quot;.</p>')),
        t('Sumpah Pemuda 1928', m('Sumpah Pemuda', '<h3>Isi Sumpah Pemuda (28 Oktober 1928)</h3><ol><li>Kami putra dan putri Indonesia mengaku bertumpah darah yang satu, tanah Indonesia.</li><li>Kami putra dan putri Indonesia mengaku berbangsa yang satu, bangsa Indonesia.</li><li>Kami putra dan putri Indonesia menjunjung bahasa persatuan, bahasa Indonesia.</li></ol>', '<p>Lagu Indonesia Raya pertama kali diperdengarkan oleh W.R. Supratman.</p>')),
        t('Partai Nasional Indonesia', m('PNI', '<p>Didirikan Soekarno (1927). Tujuan: Indonesia merdeka.</p>', '<p>PNI menggunakan strategi non-kooperatif (tidak bekerja sama dengan Belanda).</p>', '<p>Soekarno ditangkap 1929 dan PNI dibubarkan, tetapi semangat kemerdekaan terus menyala.</p>')),
      ]},
    ]
  },

  {
    id:'ekonomi', cls:'ekonomi', title:'Ekonomi', icon:'📊',
    filter:['sosial'], badge:'Pilihan',
    desc:'Memahami mekanisme pasar, keuangan, dan kebijakan.',
    accentA:'#818cf8', accentB:'#4338ca',
    tagBg:'rgba(129,140,248,.12)', tagColor:'#818cf8',
    topics:['Permintaan','Penawaran','Pasar','Akuntansi'],
    chapters:[
      { name:'Konsep Dasar Ekonomi', topics:[
        t('Masalah ekonomi dan kebutuhan manusia', m('Masalah Ekonomi', '<p>Inti masalah ekonomi: <b>kelangkaan</b> (scarcity) &mdash; kebutuhan manusia tidak terbatas, tetapi sumber daya terbatas.</p>', '<h3>Pertanyaan Dasar Ekonomi</h3><ul><li><b>What:</b> Barang apa yang diproduksi?</li><li><b>How:</b> Bagaimana cara memproduksi?</li><li><b>For whom:</b> Untuk siapa diproduksi?</li></ul>')),
        t('Sistem ekonomi', m('Sistem Ekonomi', '<ul><li><b>Tradisional:</b> Berdasarkan adat istiadat</li><li><b>Komando/Terpusat:</b> Pemerintah mengatur semua (sosialis)</li><li><b>Pasar/Liberal:</b> Mekanisme pasar mengatur (kapitalis)</li><li><b>Campuran:</b> Gabungan pemerintah dan pasar (Indonesia)</li></ul>')),
        t('Biaya peluang', m('Biaya Peluang (Opportunity Cost)', '<p>Biaya peluang adalah nilai terbaik yang dikorbankan ketika memilih satu alternatif.</p>', '<h3>Contoh</h3><p>Kamu punya Rp50.000. Pilihan: beli buku (Rp50.000) atau makan (Rp50.000). Jika pilih buku, biaya peluang = makan.</p>')),
        t('Kelangkaan sumber daya', m('Kelangkaan', '<p>Kelangkaan terjadi karena ketidakseimbangan antara kebutuhan dan ketersediaan sumber daya.</p>', '<h3>Penyebab</h3><ul><li>Sumber daya alam terbatas</li><li>Pertumbuhan penduduk</li><li>Kemampuan produksi terbatas</li><li>Bencana alam</li></ul>')),
      ]},
      { name:'Permintaan dan Penawaran', topics:[
        t('Hukum permintaan', m('Hukum Permintaan', '<p><b>&quot;Jika harga naik, jumlah barang yang diminta turun, ceteris paribus.&quot;</b></p>', '<h3>Kurva Permintaan</h3><p>Miring dari kiri atas ke kanan bawah (slope negatif).</p>', '<h3>Rumus Fungsi Permintaan</h3><p>Qd = a &minus; bP</p>')),
        t('Hukum penawaran', m('Hukum Penawaran', '<p><b>&quot;Jika harga naik, jumlah barang yang ditawarkan naik, ceteris paribus.&quot;</b></p>', '<h3>Kurva Penawaran</h3><p>Miring dari kiri bawah ke kanan atas (slope positif).</p>', '<h3>Rumus Fungsi Penawaran</h3><p>Qs = &minus;c + dP</p>')),
        t('Harga keseimbangan', m('Harga Keseimbangan', '<p>Harga di mana Qd = Qs (kurva permintaan dan penawaran berpotongan).</p>', '<h3>Contoh</h3><p>Qd = 100 &minus; 2P, Qs = &minus;20 + 3P</p><p>Qd = Qs &rarr; 100 &minus; 2P = &minus;20 + 3P &rarr; 5P = 120 &rarr; <b>P = 24</b></p><p>Q = 100 &minus; 48 = <b>52</b></p>')),
        t('Elastisitas', m('Elastisitas', '<h3>Elastisitas Permintaan</h3><p>Ed = (%&Delta;Qd) / (%&Delta;P)</p>', '<ul><li>Ed &gt; 1: elastis</li><li>Ed = 1: uniter</li><li>Ed &lt; 1: inelastis</li></ul>')),
        t('Faktor yang mempengaruhi permintaan dan penawaran', m('Faktor Permintaan & Penawaran', '<h3>Faktor Permintaan</h3><ul><li>Harga barang itu sendiri</li><li>Pendapatan konsumen</li><li>Selera</li><li>Harga barang substitusi/komplementer</li><li>Jumlah penduduk</li></ul>', '<h3>Faktor Penawaran</h3><ul><li>Harga barang</li><li>Biaya produksi</li><li>Teknologi</li><li>Kebijakan pemerintah</li></ul>')),
      ]},
      { name:'Pasar', topics:[
        t('Struktur pasar persaingan sempurna', m('Pasar Persaingan Sempurna', '<ul><li>Banyak penjual dan pembeli</li><li>Barang homogen</li><li>Bebas keluar masuk pasar</li><li>Informasi sempurna</li><li>Harga ditentukan pasar (price taker)</li></ul>')),
        t('Pasar monopoli', m('Pasar Monopoli', '<ul><li>Hanya SATU penjual</li><li>Tidak ada barang substitusi</li><li>Ada hambatan masuk pasar</li><li>Penjual sebagai price maker</li></ul>', '<p>Contoh: PLN (listrik), PDAM (air).</p>')),
        t('Pasar oligopoli', m('Pasar Oligopoli', '<ul><li>Beberapa penjual besar</li><li>Barang bisa homogen atau terdiferensiasi</li><li>Saling mempengaruhi harga</li></ul>', '<p>Contoh: industri semen, otomotif, telekomunikasi.</p>')),
        t('Pasar persaingan monopolistik', m('Persaingan Monopolistik', '<ul><li>Banyak penjual</li><li>Barang terdiferensiasi (beda merek/kualitas)</li><li>Relatif bebas masuk pasar</li></ul>', '<p>Contoh: restoran, pakaian, kosmetik.</p>')),
      ]},
      { name:'Kebijakan Pemerintah', topics:[
        t('Pajak', m('Pajak', '<p>Pajak adalah kontribusi wajib kepada negara yang bersifat memaksa berdasarkan UU.</p>', '<h3>Jenis</h3><ul><li><b>Pajak langsung:</b> PPh (Pajak Penghasilan)</li><li><b>Pajak tidak langsung:</b> PPN (Pajak Pertambahan Nilai)</li></ul>')),
        t('Subsidi', m('Subsidi', '<p>Bantuan pemerintah untuk menurunkan harga barang/jasa tertentu agar terjangkau masyarakat.</p>', '<p>Contoh: subsidi BBM, pupuk, listrik.</p>')),
        t('Harga maksimum dan minimum', m('Harga Maksimum & Minimum', '<h3>Harga Maksimum (Ceiling Price)</h3><p>Harga tertinggi yang ditetapkan pemerintah. Di bawah harga keseimbangan &rarr; melindungi konsumen.</p>', '<h3>Harga Minimum (Floor Price)</h3><p>Harga terendah yang ditetapkan pemerintah. Di atas harga keseimbangan &rarr; melindungi produsen.</p>')),
        t('APBN dan APBD', m('APBN & APBD', '<h3>APBN</h3><p>Anggaran Pendapatan dan Belanja Negara. Disusun pemerintah pusat, disahkan DPR.</p>', '<h3>APBD</h3><p>Anggaran Pendapatan dan Belanja Daerah. Disusun pemerintah daerah, disahkan DPRD.</p>', '<h3>Sumber Pendapatan</h3><p>Pajak, retribusi, penerimaan negara bukan pajak, hibah.</p>')),
      ]},
      { name:'Akuntansi Dasar', topics:[
        t('Persamaan dasar akuntansi', m('Persamaan Dasar Akuntansi', '<h3>Rumus</h3><p><b>Harta = Utang + Modal</b></p><p>atau: Aset = Kewajiban + Ekuitas</p>')),
        t('Jurnal umum', m('Jurnal Umum', '<p>Catatan kronologis semua transaksi keuangan.</p>', '<h3>Format</h3><p>Tanggal | Keterangan | Ref | Debit | Kredit</p>', '<p>Aturan: <b>Harta bertambah di Debit</b>, Utang/Modal bertambah di Kredit.</p>')),
        t('Buku besar', m('Buku Besar', '<p>Kumpulan semua akun yang dikelompokkan. Data dari jurnal umum dipindahkan (posting) ke buku besar.</p>')),
        t('Laporan keuangan', m('Laporan Keuangan', '<ul><li><b>Laporan Laba/Rugi:</b> Pendapatan &minus; Beban = Laba/Rugi</li><li><b>Laporan Perubahan Modal:</b> Modal awal + Laba &minus; Prive = Modal akhir</li><li><b>Neraca:</b> Harta = Utang + Modal (posisi keuangan)</li></ul>')),
      ]},
    ]
  },

  {
    id:'english', cls:'english', title:'B. Inggris', icon:'🌐',
    filter:['humaniora','bahasa'], badge:'Wajib',
    desc:'Tingkatkan kemampuan bahasa inggris untuk masa depan global.',
    accentA:'#f472b6', accentB:'#be185d',
    tagBg:'rgba(244,114,182,.12)', tagColor:'#f472b6',
    topics:['Grammar','Reading','Writing','Speaking'],
    chapters:[
      { name:'Tenses', topics:[
        t('Simple Present Tense', m('Simple Present Tense', '<h3>Kegunaan</h3><p>Kebiasaan, fakta umum, rutinitas.</p>', '<h3>Rumus</h3><ul><li>(+) S + V1(s/es) + O</li><li>(&minus;) S + do/does + not + V1</li><li>(?) Do/Does + S + V1?</li></ul>', '<h3>Contoh</h3><p>She <b>studies</b> English every day.</p><p>They <b>do not play</b> football.</p>')),
        t('Simple Past Tense', m('Simple Past Tense', '<h3>Kegunaan</h3><p>Kejadian yang sudah selesai di masa lalu.</p>', '<h3>Rumus</h3><ul><li>(+) S + V2 + O</li><li>(&minus;) S + did not + V1</li><li>(?) Did + S + V1?</li></ul>', '<h3>Contoh</h3><p>I <b>went</b> to school yesterday.</p><p>She <b>did not eat</b> breakfast.</p>')),
        t('Present Continuous Tense', m('Present Continuous', '<h3>Kegunaan</h3><p>Sedang terjadi sekarang.</p>', '<h3>Rumus</h3><p>S + am/is/are + V-ing</p>', '<p>Contoh: She <b>is reading</b> a book right now.</p>')),
        t('Present Perfect Tense', m('Present Perfect', '<h3>Kegunaan</h3><p>Pengalaman hidup, kejadian yang efeknya masih terasa sekarang.</p>', '<h3>Rumus</h3><p>S + have/has + V3</p>', '<p>Contoh: I <b>have visited</b> Bali three times.</p>', '<h3>Vs Simple Past</h3><p>Present Perfect: pengalaman tanpa waktu spesifik<br/>Simple Past: ada waktu spesifik (&quot;yesterday&quot;, &quot;last year&quot;)</p>')),
        t('Future Tense', m('Future Tense', '<h3>Rumus</h3><ul><li>S + will + V1 (keputusan spontan, prediksi)</li><li>S + am/is/are + going to + V1 (rencana)</li></ul>', '<p>Contoh: I <b>will help</b> you. We <b>are going to travel</b> next week.</p>')),
      ]},
      { name:'Reading Comprehension', topics:[
        t('Narrative text', m('Narrative Text', '<h3>Tujuan</h3><p>Menghibur pembaca dengan cerita.</p>', '<h3>Struktur</h3><ol><li>Orientation (pengenalan tokoh, latar)</li><li>Complication (konflik)</li><li>Resolution (penyelesaian)</li></ol>', '<p>Contoh: cerita rakyat, fabel, dongeng, legenda.</p>')),
        t('Descriptive text', m('Descriptive Text', '<h3>Tujuan</h3><p>Mendeskripsikan orang, tempat, atau benda secara detail.</p>', '<h3>Struktur</h3><ol><li>Identification (identifikasi objek)</li><li>Description (ciri-ciri, sifat, bagian)</li></ol>')),
        t('Procedure text', m('Procedure Text', '<h3>Tujuan</h3><p>Memberi petunjuk cara melakukan sesuatu.</p>', '<h3>Struktur</h3><ol><li>Goal/Aim</li><li>Materials/Ingredients</li><li>Steps/Instructions</li></ol>')),
        t('Recount text', m('Recount Text', '<h3>Tujuan</h3><p>Menceritakan ulang kejadian yang sudah terjadi.</p>', '<h3>Struktur</h3><ol><li>Orientation (who, what, where, when)</li><li>Events (urutan kejadian)</li><li>Reorientation (penutup/kesan)</li></ol>', '<p>Menggunakan Simple Past Tense.</p>')),
        t('Report text', m('Report Text', '<h3>Tujuan</h3><p>Menyampaikan informasi faktual tentang suatu hal secara umum.</p>', '<h3>Struktur</h3><ol><li>General classification (klasifikasi umum)</li><li>Description (ciri-ciri, perilaku, habitat)</li></ol>', '<p>Contoh: laporan tentang hewan, tumbuhan, fenomena alam.</p>')),
      ]},
      { name:'Writing Skills', topics:[
        t('Paragraph structure', m('Paragraph Structure', '<ul><li><b>Topic sentence:</b> Kalimat utama (ide pokok)</li><li><b>Supporting sentences:</b> Kalimat pendukung (detail, contoh)</li><li><b>Concluding sentence:</b> Kalimat penutup</li></ul>')),
        t('Essay writing', m('Essay Writing', '<h3>Struktur Essay</h3><ol><li><b>Introduction:</b> Hook + thesis statement</li><li><b>Body:</b> 2-3 paragraf pendukung</li><li><b>Conclusion:</b> Ringkasan + pesan akhir</li></ol>')),
        t('Formal letter', m('Formal Letter', '<h3>Format</h3><ul><li>Alamat pengirim (kanan atas)</li><li>Tanggal</li><li>Alamat penerima (kiri)</li><li>Salam pembuka (Dear Sir/Madam)</li><li>Isi surat</li><li>Salam penutup (Yours faithfully/sincerely)</li></ul>')),
        t('Email writing', m('Email Writing', '<h3>Bagian Email</h3><ul><li><b>To:</b> Alamat email penerima</li><li><b>Subject:</b> Judul singkat dan jelas</li><li><b>Greeting:</b> Dear..., Hi...,</li><li><b>Body:</b> Isi pesan (singkat, jelas)</li><li><b>Closing:</b> Best regards, Sincerely,</li></ul>')),
      ]},
      { name:'Speaking Skills', topics:[
        t('Pronunciation', m('Pronunciation', '<p>Pelafalan yang benar penting untuk dipahami. Perhatikan perbedaan bunyi vokal dan konsonan.</p>', '<h3>Tips</h3><ul><li>Dengarkan native speaker</li><li>Perhatikan stress (tekanan) pada suku kata</li><li>Latihan minimal pairs (ship/sheep, bit/beat)</li></ul>')),
        t('Intonation', m('Intonation', '<h3>Rising Intonation &uarr;</h3><p>Digunakan pada yes/no questions.</p><p>&quot;Are you coming?&quot; &uarr;</p>', '<h3>Falling Intonation &darr;</h3><p>Digunakan pada pernyataan dan WH-questions.</p><p>&quot;Where do you live?&quot; &darr;</p>')),
        t('Conversation practice', m('Conversation', '<h3>Expressions Penting</h3><ul><li><b>Greeting:</b> How are you? Nice to meet you.</li><li><b>Asking opinion:</b> What do you think about...?</li><li><b>Agreeing:</b> I agree. That is right.</li><li><b>Disagreeing:</b> I am afraid I disagree.</li><li><b>Suggesting:</b> How about...? Why do not we...?</li></ul>')),
        t('Presentation skills', m('Presentation Skills', '<h3>Struktur Presentasi</h3><ol><li><b>Opening:</b> Greeting + introduce topic</li><li><b>Body:</b> Main points + examples</li><li><b>Closing:</b> Summary + thank you + Q&A</li></ol>', '<h3>Tips</h3><ul><li>Eye contact dengan audiens</li><li>Bicara jelas dan tidak terlalu cepat</li><li>Gunakan visual aids</li></ul>')),
      ]},
      { name:'Vocabulary Building', topics:[
        t('Synonyms and antonyms', m('Synonyms & Antonyms', '<h3>Synonyms (Sinonim)</h3><p>Kata dengan makna mirip: big = large, happy = glad, start = begin</p>', '<h3>Antonyms (Antonim)</h3><p>Kata dengan makna berlawanan: hot &harr; cold, big &harr; small, happy &harr; sad</p>')),
        t('Idioms and expressions', m('Idioms', '<ul><li><b>Break the ice:</b> Mencairkan suasana</li><li><b>Hit the books:</b> Belajar giat</li><li><b>Piece of cake:</b> Sangat mudah</li><li><b>Under the weather:</b> Merasa tidak enak badan</li><li><b>Burn the midnight oil:</b> Begadang belajar/bekerja</li></ul>')),
        t('Phrasal verbs', m('Phrasal Verbs', '<ul><li><b>Look up:</b> Mencari (di kamus)</li><li><b>Turn off:</b> Mematikan</li><li><b>Give up:</b> Menyerah</li><li><b>Find out:</b> Menemukan/mengetahui</li><li><b>Put off:</b> Menunda</li><li><b>Come up with:</b> Mendapat ide</li></ul>')),
        t('Word formation', m('Word Formation', '<h3>Prefix (Awalan)</h3><p>un- (unhappy), dis- (disagree), re- (rewrite), pre- (preview)</p>', '<h3>Suffix (Akhiran)</h3><p>-tion (education), -ness (happiness), -ful (beautiful), -ly (quickly), -able (readable)</p>')),
      ]},
    ]
  },
];

// Gabungkan bab tambahan Kelas X/XI/XII (lihat subjectsAdditional.ts) ke tiap
// mata pelajaran berdasarkan id, sehingga satu subject bisa berisi bab dari
// berbagai jenjang kelas sekaligus.
subjects.forEach((subject) => {
  const extra = additionalChapters[subject.id];
  if (extra && extra.length) {
    subject.chapters.push(...extra);
  }
});

export const filterTabs = [
  { label: 'Semua', value: 'all' },
  { label: 'Eksakta', value: 'eksakta' },
  { label: 'Sains', value: 'sains' },
  { label: 'Humaniora', value: 'humaniora' },
  { label: 'Sosial', value: 'sosial' },
  { label: 'Bahasa', value: 'bahasa' },
];

export const kelasTabs = [
  { label: 'Semua Kelas', value: 'semua' },
  { label: 'Kelas X', value: 'X' },
  { label: 'Kelas XI', value: 'XI' },
  { label: 'Kelas XII', value: 'XII' },
];
