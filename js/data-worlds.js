/**
 * WORLDS_DATA: 6 Worlds x 4 Progressive Levels = 24 complete interactive levels
 * covering SMP Kelas 7–9 with verified math, step-by-step examples, hints, and explanations.
 */
const WORLDS_DATA = [
  {
    id: 1,
    name: 'Dunia Penjumlahan dan Pengurangan',
    shortName: 'Tambah & Kurang',
    gradeRange: 'Kelas 7 (Dasar)',
    themeColor: '#7C3AED',
    bgGradient: 'linear-gradient(135deg, #8B5CF6, #38BDF8)',
    icon: '➕',
    desc: 'Mulai petualangan dari Kerajaan Tambah-Kurang! Taklukkan bilangan bulat positif dan negatif.',
    levels: [
      {
        levelNum: 1,
        globalIndex: 0,
        title: 'Petualangan Garis Bilangan',
        grade: 'Kelas 7',
        mode: 'tebak',
        modeLabel: 'Tebak Angka',
        materi: {
          heading: 'Penjumlahan Bilangan Bulat',
          text: 'Bayangkan kamu berjalan di garis bilangan! Bilangan positif artinya melangkah ke KANAN, sedangkan bilangan negatif melangkah ke KIRI.',
          formula: '(+) + (+) = Positif | (−) + (−) = Negatif | Beda tanda: kurangi nilai besar dengan kecil, ikuti tanda angka terbesar!'
        },
        contoh: {
          soal: 'Hitung hasil dari −7 + 12 = ...',
          steps: [
            'Mulai dari titik −7 (7 langkah di kiri nol).',
            'Tambah 12 artinya melangkah 12 satuan ke kanan.',
            'Karena tanda berbeda, kurangi 12 − 7 = 5. Angka terbesar (12) bertanda positif, jadi hasilnya +5.'
          ]
        },
        latihan: [
          {
            q: 'Berapakah hasil dari −5 + 9?',
            options: ['−4', '4', '14', '−14'],
            answer: '4',
            hint: 'Angka 9 lebih besar dari 5 dan bertanda positif. Hitung 9 − 5!',
            explain: '−5 + 9 memiliki tanda berbeda. 9 − 5 = 4, karena 9 positif maka hasilnya 4.'
          },
          {
            q: 'Berapakah hasil dari −6 + (−8)?',
            options: ['−14', '−2', '2', '14'],
            answer: '−14',
            hint: 'Keduanya bertanda negatif, jadi langkahnya terus ke kiri (dijumlahkan, tanda tetap minus).',
            explain: '−6 + (−8) berarti 6 langkah ke kiri lalu 8 langkah lagi ke kiri = −14.'
          }
        ],
        kuis: [
          {
            q: 'Hasil dari −15 + 23 adalah ...',
            options: ['−8', '8', '38', '−38'],
            answer: '8',
            hint: 'Kurangi 23 dengan 15, lalu lihat tanda angka yang lebih besar.',
            explain: '23 − 15 = 8. Karena 23 bertanda positif dan lebih besar dari 15, hasilnya adalah 8.'
          },
          {
            q: 'Hasil dari 14 + (−20) adalah ...',
            options: ['6', '−6', '34', '−34'],
            answer: '−6',
            hint: '20 lebih besar daripada 14 dan bertanda negatif.',
            explain: '20 − 14 = 6. Karena angka yang lebih besar (20) negatif, maka 14 + (−20) = −6.'
          },
          {
            q: 'Seekor lumba-lumba berada 12 meter di bawah permukaan laut (−12), lalu berenang naik 19 meter. Posisi lumba-lumba sekarang berada pada ketinggian ...',
            options: ['7 meter di atas laut', '7 meter di bawah laut', '31 meter di atas laut', '−7 meter'],
            answer: '7 meter di atas laut',
            hint: 'Hitung −12 + 19.',
            explain: '−12 + 19 = 19 − 12 = +7, artinya 7 meter di atas permukaan laut.'
          },
          {
            q: 'Hasil dari −18 + (−12) + 10 adalah ...',
            options: ['−40', '−20', '20', '−16'],
            answer: '−20',
            hint: 'Jumlahkan dulu −18 + (−12), baru tambahkan 10.',
            explain: '−18 + (−12) = −30. Lalu −30 + 10 = −20.'
          }
        ]
      },
      {
        levelNum: 2,
        globalIndex: 1,
        title: 'Misteri Suhu Kutub',
        grade: 'Kelas 7',
        mode: 'detektif',
        modeLabel: 'Detektif Matematika',
        materi: {
          heading: 'Pengurangan Bilangan Bulat & Selisih',
          text: 'Ingat jurus rahasia MIMO: mengurangkan bilangan negatif sama saja dengan MENJUMLAHKAN! Sedangkan selisih dua suhu dihitung dengan: Nilai Terbesar − Nilai Terkecil.',
          formula: 'a − (−b) = a + b | Selisih = Besar − Kecil'
        },
        contoh: {
          soal: 'Suhu di Puncak Jayawijaya pagi hari −4°C, siang hari naik menjadi 11°C. Berapa selisih suhunya?',
          steps: [
            'Suhu terbesar = 11°C, suhu terkecil = −4°C.',
            'Selisih = 11 − (−4).',
            'Karena tanda kurang bertemu negatif jadi tambah: 11 + 4 = 15°C.'
          ]
        },
        latihan: [
          {
            q: 'Hitung hasil dari 8 − (−5) = ...',
            options: ['3', '−3', '13', '−13'],
            answer: '13',
            hint: 'Dua tanda minus bersebelahan (− (−5)) berubah menjadi +5!',
            explain: '8 − (−5) = 8 + 5 = 13.'
          }
        ],
        kuis: [
          {
            caseTitle: 'Kasus #1: Kulkas Es Krim MIMO',
            clues: [
              'Suhu awal freezer adalah −14°C.',
              'Karena pintu kulkas lupa ditutup MIMO, suhunya naik 9°C.',
              'Berapa suhu freezer sekarang?'
            ],
            options: ['−23°C', '−5°C', '5°C', '23°C'],
            answer: '−5°C',
            hint: 'Naik berarti ditambah: −14 + 9.',
            explain: '−14 + 9 = −5°C. Untung es krimnya belum mencair!'
          },
          {
            caseTitle: 'Kasus #2: Lift Menara Angka',
            clues: [
              'Detektif berada di lantai basement B3 (posisi −3).',
              'Ia naik ke lantai 12 untuk menangkap pencuri angka 8.',
              'Berapa lantai yang ia lewati (selisih lantai 12 dan −3)?'
            ],
            options: ['9 lantai', '15 lantai', '−15 lantai', '14 lantai'],
            answer: '15 lantai',
            hint: 'Hitung 12 − (−3).',
            explain: '12 − (−3) = 12 + 3 = 15 lantai.'
          },
          {
            caseTitle: 'Kasus #3: Brankas Angka Rahasia',
            clues: [
              'Aku adalah sebuah bilangan bulat.',
              'Jika aku dikurangi −12, hasilnya adalah 5.',
              'Siapakah aku?'
            ],
            options: ['−7', '7', '17', '−17'],
            answer: '−7',
            hint: 'x − (−12) = 5 sama dengan x + 12 = 5. Jadi x = 5 − 12.',
            explain: 'x + 12 = 5 → x = 5 − 12 = −7. Cek: −7 − (−12) = −7 + 12 = 5. Cocok!'
          }
        ]
      },
      {
        levelNum: 3,
        globalIndex: 2,
        title: 'Lomba Hitung Kilat',
        grade: 'Kelas 7',
        mode: 'kilat',
        modeLabel: 'Hitung Kilat',
        timePerQuestion: 20,
        materi: {
          heading: 'Trik Cepat Tambah-Kurang',
          text: 'Agar cepat seperti kilat, cari pasangan angka yang berjumlah puluhan atau ratusan dulu (seperti 7+3=10, 25+75=100)!',
          formula: '27 + 48 + 13 = (27 + 13) + 48 = 40 + 48 = 88'
        },
        contoh: {
          soal: 'Hitung cepat: 36 + 29 + 14 = ...',
          steps: [
            'Pasangkan 36 dan 14 karena 6 + 4 = 10 → 36 + 14 = 50.',
            'Tinggal tambahkan 50 + 29 = 79!'
          ]
        },
        latihan: [
          {
            q: 'Hitung cepat: 45 + 37 + 15 = ...',
            options: ['87', '97', '107', '92'],
            answer: '97',
            hint: 'Gabungkan 45 + 15 terlebih dahulu menjadi 60.',
            explain: '(45 + 15) + 37 = 60 + 37 = 97.'
          }
        ],
        kuis: [
          {
            q: '28 + 35 + 12 = ...',
            options: ['65', '75', '85', '73'],
            answer: '75',
            hint: '28 + 12 = 40, lalu tambah 35.',
            explain: '(28 + 12) + 35 = 40 + 35 = 75.'
          },
          {
            q: '100 − 37 − 13 = ...',
            options: ['50', '60', '40', '55'],
            answer: '50',
            hint: '37 + 13 = 50, jadi 100 − 50.',
            explain: '100 − (37 + 13) = 100 − 50 = 50.'
          },
          {
            q: '−25 + 60 − 15 = ...',
            options: ['20', '−20', '30', '10'],
            answer: '20',
            hint: 'Gabungkan −25 − 15 = −40, lalu tambah 60.',
            explain: '(−25 − 15) + 60 = −40 + 60 = 20.'
          },
          {
            q: '84 − (−16) = ...',
            options: ['68', '100', '90', '−100'],
            answer: '100',
            hint: 'Minus ketemu minus jadi plus!',
            explain: '84 − (−16) = 84 + 16 = 100.'
          },
          {
            q: '−42 + 19 + 42 = ...',
            options: ['0', '19', '−19', '61'],
            answer: '19',
            hint: 'Lihat angka −42 dan +42, keduanya saling meniadakan!',
            explain: '(−42 + 42) + 19 = 0 + 19 = 19.'
          }
        ]
      },
      {
        levelNum: 4,
        globalIndex: 3,
        title: 'Bos Raja Minus',
        grade: 'Kelas 7',
        mode: 'bos',
        modeLabel: 'Bos Matematika',
        bossName: 'Raja Minus',
        bossTaunt: 'Hahaha! Tak ada yang bisa lolos dari labirin tanda negatifku!',
        materi: {
          heading: 'Menaklukkan Operasi Campuran',
          text: 'Sebelum menghadapi Raja Minus, ingat: kerjakan operasi di dalam KURUNG terlebih dahulu, lalu kerjakan dari kiri ke kanan!',
          formula: 'Kerjakan (...) dulu → lalu + dan − dari kiri ke kanan'
        },
        contoh: {
          soal: '15 − (8 − 14) + (−5) = ...',
          steps: [
            'Kerjakan dalam kurung: 8 − 14 = −6.',
            'Jadi: 15 − (−6) + (−5) = 15 + 6 − 5.',
            'Hitung dari kiri: 21 − 5 = 16.'
          ]
        },
        latihan: [
          {
            q: '20 − (5 − 12) = ...',
            options: ['13', '27', '3', '−27'],
            answer: '27',
            hint: 'Hitung (5 − 12) = −7 dulu, lalu 20 − (−7).',
            explain: '5 − 12 = −7. Maka 20 − (−7) = 20 + 7 = 27.'
          }
        ],
        kuis: [
          {
            q: 'Hasil dari −12 + (25 − 18) adalah ...',
            options: ['−5', '5', '−19', '19'],
            answer: '−5',
            hint: 'Hitung 25 − 18 = 7 terlebih dahulu.',
            explain: '25 − 18 = 7. Lalu −12 + 7 = −5.'
          },
          {
            q: 'Hasil dari 30 − (−15) + (−25) adalah ...',
            options: ['−10', '20', '70', '10'],
            answer: '20',
            hint: '30 − (−15) = 45, lalu kurangi 25.',
            explain: '30 + 15 − 25 = 45 − 25 = 20.'
          },
          {
            q: 'Dalam kuis matematika, jawaban benar diberi skor +4, salah −2, dan tidak dijawab −1. Jika Andi menjawab 10 benar, 3 salah, dan 2 tidak dijawab, total skor Andi adalah ...',
            options: ['32', '34', '36', '38'],
            answer: '32',
            hint: 'Skor benar = 40, salah = −6, kosong = −2. Jumlahkan semuanya!',
            explain: '(10 × 4) + (3 × −2) + (2 × −1) = 40 − 6 − 2 = 32.'
          },
          {
            q: 'Serangan Terakhir! Nilai dari (−17 − 13) − (−45) adalah ...',
            options: ['−75', '15', '−15', '75'],
            answer: '15',
            hint: '−17 − 13 = −30. Kemudian −30 − (−45) = −30 + 45.',
            explain: '−17 − 13 = −30. Lalu −30 + 45 = 15. Raja Minus tumbang!'
          }
        ]
      }
    ]
  },

  {
    id: 2,
    name: 'Dunia Perkalian dan Pembagian',
    shortName: 'Kali & Bagi',
    gradeRange: 'Kelas 7',
    themeColor: '#F59E0B',
    bgGradient: 'linear-gradient(135deg, #F59E0B, #F97316)',
    icon: '✖️',
    desc: 'Jelajahi Hutan Kali-Bagi! Kuasai aturan tanda, urutan operasi KABATAKU, dan FPB-KPK.',
    levels: [
      {
        levelNum: 1,
        globalIndex: 4,
        title: 'Pasangan Kali & Bagi',
        grade: 'Kelas 7',
        mode: 'cocokkan',
        modeLabel: 'Cocokkan Jawaban',
        materi: {
          heading: 'Aturan Tanda Perkalian & Pembagian',
          text: 'Sangat mudah diingat! Jika dua tanda SAMA (sama-sama + atau sama-sama −), hasilnya POSITIF. Jika tandanya BEDA, hasilnya NEGATIF.',
          formula: '(+)×(+) = (+) | (−)×(−) = (+) | (+)×(−) = (−) | (−)÷(−) = (+)'
        },
        contoh: {
          soal: 'Hitung (−6) × (−4) dan (−36) ÷ 9',
          steps: [
            '(−6) × (−4): kedua tanda sama (negatif), hasilnya positif → 24.',
            '(−36) ÷ 9: tanda berbeda (negatif & positif), hasilnya negatif → −4.'
          ]
        },
        latihan: [
          {
            q: 'Hasil dari (−8) × 5 adalah ...',
            options: ['40', '−40', '−13', '13'],
            answer: '−40',
            hint: 'Tanda negatif dikali positif hasilnya negatif.',
            explain: '8 × 5 = 40, karena berbeda tanda hasilnya −40.'
          }
        ],
        kuis: [
          {
            title: 'Papan 1: Perkalian Bilangan Bulat',
            pairs: [
              { left: '(−7) × 4', right: '−28' },
              { left: '(−6) × (−5)', right: '30' },
              { left: '9 × (−3)', right: '−27' },
              { left: '(−8) × (−4)', right: '32' }
            ],
            explain: 'Tanda sama menghasilkan (+), tanda berbeda menghasilkan (−).'
          },
          {
            title: 'Papan 2: Pembagian Bilangan Bulat',
            pairs: [
              { left: '(−48) ÷ 6', right: '−8' },
              { left: '(−54) ÷ (−9)', right: '6' },
              { left: '42 ÷ (−7)', right: '−6' },
              { left: '(−72) ÷ (−8)', right: '9' }
            ],
            explain: 'Pembagian mengikuti aturan tanda yang sama persis dengan perkalian!'
          }
        ]
      },
      {
        levelNum: 2,
        globalIndex: 5,
        title: 'Arsitek Rumus KABATAKU',
        grade: 'Kelas 7',
        mode: 'susun',
        modeLabel: 'Susun Rumus',
        materi: {
          heading: 'Urutan Operasi (KABATAKU)',
          text: 'Di Negeri Matematika ada aturan lalu lintas operasi hitung: Kurung dulu, lalu Kali/Bagi, baru Tambah/Kurang!',
          formula: '1. Kurung ( ) → 2. Kali/Bagi (× ÷) → 3. Tambah/Kurang (+ −)'
        },
        contoh: {
          soal: 'Mengapa 4 + 3 × 5 = 19, bukan 35?',
          steps: [
            'Perkalian lebih kuat dari penjumlahan, jadi kerjakan 3 × 5 = 15 dahulu.',
            'Baru tambahkan 4 + 15 = 19!'
          ]
        },
        latihan: [
          {
            q: 'Berapakah hasil dari 10 + 4 × 3?',
            options: ['42', '22', '17', '24'],
            answer: '22',
            hint: 'Kerjakan 4 × 3 dahulu!',
            explain: '4 × 3 = 12, lalu 10 + 12 = 22.'
          }
        ],
        kuis: [
          {
            prompt: 'Susun angka dan simbol agar menghasilkan angka 14!',
            target: 14,
            tiles: ['2', '3', '4', '+', '×'],
            hint: 'Kalikan 3 × 4 dulu supaya jadi 12, lalu tambah 2!',
            explain: '2 + 3 × 4 = 2 + 12 = 14 (atau 3 × 4 + 2 = 14).'
          },
          {
            prompt: 'Susun operasi yang hasilnya sama dengan 20!',
            target: 20,
            tiles: ['8', '3', '4', '×', '−'],
            hint: 'Kalikan 8 × 3 = 24, lalu kurangi dengan 4!',
            explain: '8 × 3 − 4 = 24 − 4 = 20.'
          },
          {
            prompt: 'Susun operasi dengan tanda kurung agar hasilnya 24!',
            target: 24,
            tiles: ['(', '2', '+', '4', ')', '×', '4'],
            hint: 'Jumlahkan 2 + 4 di dalam kurung agar menjadi 6, lalu kalikan 4!',
            explain: '(2 + 4) × 4 = 6 × 4 = 24.'
          }
        ]
      },
      {
        levelNum: 3,
        globalIndex: 6,
        title: 'Misi FPB & KPK',
        grade: 'Kelas 7',
        mode: 'tebak',
        modeLabel: 'Tebak Angka',
        materi: {
          heading: 'FPB dan KPK',
          text: 'FPB (Faktor Persekutuan Terbesar) dipakai untuk membagi barang sama banyak. KPK (Kelipatan Persekutuan Terkecil) dipakai untuk mencari kapan dua kejadian terjadi bersamaan lagi!',
          formula: 'FPB = faktor sama pangkat terkecil | KPK = semua faktor pangkat terbesar'
        },
        contoh: {
          soal: 'Tentukan FPB dan KPK dari 12 dan 18.',
          steps: [
            '12 = 2² × 3 dan 18 = 2 × 3².',
            'FPB = 2 × 3 = 6.',
            'KPK = 2² × 3² = 4 × 9 = 36.'
          ]
        },
        latihan: [
          {
            q: 'Berapakah KPK dari 6 dan 8?',
            options: ['2', '12', '24', '48'],
            answer: '24',
            hint: 'Kelipatan 6: 6, 12, 18, 24... Kelipatan 8: 8, 16, 24...',
            explain: 'Kelipatan persekutuan terkecil dari 6 dan 8 adalah 24.'
          }
        ],
        kuis: [
          {
            q: 'FPB dari 24 dan 36 adalah ...',
            options: ['6', '12', '18', '72'],
            answer: '12',
            hint: '24 = 2³ × 3 dan 36 = 2² × 3². Ambil pangkat terkecil dari faktor yang sama!',
            explain: 'FPB(24, 36) = 2² × 3 = 4 × 3 = 12.'
          },
          {
            q: 'Lampu A berkedip setiap 4 detik, dan lampu B berkedip setiap 6 detik. Jika berkedip bersamaan sekarang, berapa detik lagi keduanya berkedip bersamaan?',
            options: ['10 detik', '12 detik', '24 detik', '2 detik'],
            answer: '12 detik',
            hint: 'Cari KPK dari 4 dan 6.',
            explain: 'KPK(4, 6) = 12. Jadi setiap 12 detik lampu berkedip bersamaan.'
          },
          {
            q: 'MIMO punya 18 permen stroberi dan 24 cokelat untuk dibagikan ke teman-temannya dengan jumlah sama rata. Maksimal berapa teman yang bisa mendapat bagian?',
            options: ['4 teman', '6 teman', '8 teman', '12 teman'],
            answer: '6 teman',
            hint: 'Cari FPB dari 18 dan 24.',
            explain: 'FPB(18, 24) = 6. Masing-masing teman mendapat 3 permen dan 4 cokelat.'
          },
          {
            q: 'KPK dari 10, 15, dan 20 adalah ...',
            options: ['30', '40', '60', '120'],
            answer: '60',
            hint: 'Cari bilangan terkecil yang habis dibagi 10, 15, dan 20.',
            explain: '10 = 2×5, 15 = 3×5, 20 = 2²×5. KPK = 2² × 3 × 5 = 60.'
          }
        ]
      },
      {
        levelNum: 4,
        globalIndex: 7,
        title: 'Bos Monster Faktor',
        grade: 'Kelas 7',
        mode: 'bos',
        modeLabel: 'Bos Matematika',
        bossName: 'Monster Faktor',
        bossTaunt: 'Grrr! Kalau salah urutan kali dan bagi, kamu bakal tersesat di hutanku!',
        materi: {
          heading: 'Sifat Distributif & Operasi Campuran',
          text: 'Sifat distributif mempermudah perhitungan besar tanpa kalkulator! Contoh: (17 × 6) + (17 × 4) = 17 × (6 + 4) = 170.',
          formula: 'a × b + a × c = a × (b + c)'
        },
        contoh: {
          soal: 'Hitung cepat: 25 × 7 + 25 × 3 = ...',
          steps: [
            'Keluarkan angka yang sama yaitu 25.',
            '25 × (7 + 3) = 25 × 10 = 250!'
          ]
        },
        latihan: [
          {
            q: 'Nilai dari (−24) ÷ 4 × (−3) adalah ...',
            options: ['−18', '18', '2', '−2'],
            answer: '18',
            hint: 'Bagi dan kali setara, kerjakan dari kiri: (−24 ÷ 4) = −6, lalu kalikan (−3).',
            explain: '(−24 ÷ 4) × (−3) = (−6) × (−3) = 18.'
          }
        ],
        kuis: [
          {
            q: 'Hasil dari 36 − 12 ÷ (−3) adalah ...',
            options: ['−8', '32', '40', '8'],
            answer: '40',
            hint: 'Kerjakan pembagian 12 ÷ (−3) = −4 dulu! Lalu 36 − (−4).',
            explain: '12 ÷ (−3) = −4. Maka 36 − (−4) = 36 + 4 = 40.'
          },
          {
            q: 'Dengan sifat distributif, nilai dari 19 × 14 − 19 × 4 adalah ...',
            options: ['190', '266', '150', '342'],
            answer: '190',
            hint: '19 × (14 − 4) = ...',
            explain: '19 × (14 − 4) = 19 × 10 = 190.'
          },
          {
            q: 'Bus Kota berangkat setiap 15 menit, sedangkan Bus Wisata setiap 20 menit. Jika pukul 08.00 berangkat bersama, pukul berapa berangkat bersama lagi?',
            options: ['08.35', '09.00', '09.15', '10.00'],
            answer: '09.00',
            hint: 'Cari KPK(15, 20) dalam menit!',
            explain: 'KPK(15, 20) = 60 menit = 1 jam. Jadi berangkat bersama lagi pukul 09.00.'
          },
          {
            q: 'Serangan Pamungkas! Hasil dari (−5) × (8 − 12) + 18 ÷ (−6) adalah ...',
            options: ['17', '23', '−23', '−17'],
            answer: '17',
            hint: '(8 − 12) = −4. Kalikan (−5)×(−4) = 20, lalu tambah 18÷(−6) = −3.',
            explain: '(−5) × (−4) + (−3) = 20 − 3 = 17. Monster Faktor kalah telak!'
          }
        ]
      }
    ]
  },

  {
    id: 3,
    name: 'Dunia Pecahan',
    shortName: 'Pecahan',
    gradeRange: 'Kelas 7–8',
    themeColor: '#0EA5E9',
    bgGradient: 'linear-gradient(135deg, #0EA5E9, #6366F1)',
    icon: '🍕',
    desc: 'Selamat datang di Pulau Pecahan! Bagi pizza secara adil dan ubah pecahan jadi desimal.',
    levels: [
      {
        levelNum: 1,
        globalIndex: 8,
        title: 'Pecahan Senilai',
        grade: 'Kelas 7',
        mode: 'cocokkan',
        modeLabel: 'Cocokkan Jawaban',
        materi: {
          heading: 'Menyederhanakan & Pecahan Senilai',
          text: 'Dua pecahan bernilai sama jika pembilang (atas) dan penyebut (bawah) dikali atau dibagi dengan bilangan yang sama!',
          formula: 'a/b = (a × k)/(b × k) = (a ÷ k)/(b ÷ k)'
        },
        contoh: {
          soal: 'Sederhanakan pecahan 12/18!',
          steps: [
            'Cari FPB dari 12 dan 18, yaitu 6.',
            'Bagi atas dan bawah dengan 6: (12÷6)/(18÷6) = 2/3.'
          ]
        },
        latihan: [
          {
            q: 'Bentuk paling sederhana dari 15/25 adalah ...',
            options: ['3/5', '5/3', '1/5', '3/25'],
            answer: '3/5',
            hint: 'Bagi pembilang dan penyebut dengan 5.',
            explain: '15÷5 = 3 dan 25÷5 = 5, jadi bentuk sederhananya 3/5.'
          }
        ],
        kuis: [
          {
            title: 'Papan 1: Sederhanakan Pecahan!',
            pairs: [
              { left: '6/12', right: '1/2' },
              { left: '9/12', right: '3/4' },
              { left: '10/25', right: '2/5' },
              { left: '14/21', right: '2/3' }
            ],
            explain: 'Bagilah pembilang dan penyebut dengan FPB masing-masing!'
          },
          {
            title: 'Papan 2: Pecahan Campuran ke Biasa',
            pairs: [
              { left: '1 ½', right: '3/2' },
              { left: '2 ¼', right: '9/4' },
              { left: '1 ⅔', right: '5/3' },
              { left: '3 ⅕', right: '16/5' }
            ],
            explain: 'Rumus: (bilangan bulat × penyebut + pembilang) / penyebut.'
          }
        ]
      },
      {
        levelNum: 2,
        globalIndex: 9,
        title: 'Pesta Pizza Pecahan',
        grade: 'Kelas 7',
        mode: 'tebak',
        modeLabel: 'Tebak Angka',
        materi: {
          heading: 'Penjumlahan & Pengurangan Pecahan',
          text: 'Jangan langsung menjumlahkan penyebutnya! Samakan dulu penyebut dengan mencari KPK-nya, baru jumlahkan pembilangnya.',
          formula: 'a/b + c/d = (a×d + c×b) / (b×d)'
        },
        contoh: {
          soal: 'Hitung 1/3 + 1/4 = ...',
          steps: [
            'KPK dari 3 dan 4 adalah 12.',
            '1/3 = 4/12 dan 1/4 = 3/12.',
            'Jumlahkan: 4/12 + 3/12 = 7/12.'
          ]
        },
        latihan: [
          {
            q: 'Hasil dari 1/2 + 1/4 adalah ...',
            options: ['2/6', '3/4', '1/6', '2/4'],
            answer: '3/4',
            hint: 'Ubah 1/2 menjadi 2/4 terlebih dahulu.',
            explain: '1/2 = 2/4. Jadi 2/4 + 1/4 = 3/4.'
          }
        ],
        kuis: [
          {
            q: 'Hasil dari 2/3 + 1/6 adalah ...',
            options: ['3/9', '5/6', '3/6', '1/2'],
            answer: '5/6',
            hint: 'Ubah 2/3 menjadi 4/6 agar penyebutnya sama-sama 6.',
            explain: '2/3 = 4/6. Maka 4/6 + 1/6 = 5/6.'
          },
          {
            q: 'Hasil dari 3/4 − 1/3 adalah ...',
            options: ['2/1', '5/12', '2/12', '7/12'],
            answer: '5/12',
            hint: 'Samakan penyebut menjadi 12: 9/12 − 4/12.',
            explain: '3/4 = 9/12 dan 1/3 = 4/12. Jadi 9/12 − 4/12 = 5/12.'
          },
          {
            q: 'MIMO makan 2/5 loyang kue dan adiknya makan 1/5 loyang. Berapa bagian kue yang masih tersisa?',
            options: ['2/5', '3/5', '1/5', '4/5'],
            answer: '2/5',
            hint: '1 loyang utuh = 5/5. Kurangi bagian yang dimakan (2/5 + 1/5 = 3/5).',
            explain: 'Total dimakan = 3/5. Sisa = 5/5 − 3/5 = 2/5.'
          },
          {
            q: 'Hasil dari 1 ½ + 2 ¼ adalah ...',
            options: ['3 ¼', '3 ¾', '4 ¼', '3 ½'],
            answer: '3 ¾',
            hint: 'Jumlahkan bilangan bulat (1+2=3) dan pecahannya (1/2 + 1/4 = 3/4).',
            explain: '1 + 2 = 3, dan 1/2 + 1/4 = 2/4 + 1/4 = 3/4. Totalnya 3 ¾.'
          }
        ]
      },
      {
        levelNum: 3,
        globalIndex: 10,
        title: 'Kilat Kali-Bagi & Desimal',
        grade: 'Kelas 7–8',
        mode: 'kilat',
        modeLabel: 'Hitung Kilat',
        timePerQuestion: 22,
        materi: {
          heading: 'Perkalian, Pembagian Pecahan & Desimal',
          text: 'Perkalian pecahan tinggal kali lurus (atas×atas, bawah×bawah). Pembagian pecahan cukup balik pecahan kedua lalu dikali!',
          formula: '(a/b) × (c/d) = (a×c)/(b×d) | (a/b) ÷ (c/d) = (a/b) × (d/c)'
        },
        contoh: {
          soal: 'Hitung 2/3 ÷ 4/5 = ...',
          steps: [
            'Balik pecahan kedua 4/5 menjadi 5/4.',
            'Kalikan: (2/3) × (5/4) = 10/12.',
            'Sederhanakan dibagi 2 menjadi 5/6.'
          ]
        },
        latihan: [
          {
            q: 'Bentuk desimal dari 3/4 adalah ...',
            options: ['0,25', '0,5', '0,75', '0,34'],
            answer: '0,75',
            hint: '3 dibagi 4, atau kalikan pembilang & penyebut dengan 25 menjadi 75/100.',
            explain: '3/4 = 75/100 = 0,75.'
          }
        ],
        kuis: [
          {
            q: 'Hasil dari 2/5 × 3/4 adalah ...',
            options: ['3/10', '5/9', '6/9', '8/15'],
            answer: '3/10',
            hint: 'Kalikan lurus 2×3 = 6 dan 5×4 = 20, lalu sederhanakan.',
            explain: '6/20 disederhanakan (dibagi 2) menjadi 3/10.'
          },
          {
            q: 'Hasil dari 1/2 ÷ 1/4 adalah ...',
            options: ['1/8', '2', '4', '1/2'],
            answer: '2',
            hint: '1/2 × 4/1 = 4/2.',
            explain: '1/2 ÷ 1/4 = 1/2 × 4/1 = 4/2 = 2.'
          },
          {
            q: 'Bentuk desimal dari 3/5 adalah ...',
            options: ['0,3', '0,5', '0,6', '0,35'],
            answer: '0,6',
            hint: 'Ubah penyebut menjadi 10: 3/5 = 6/10.',
            explain: '3/5 = 6/10 = 0,6.'
          },
          {
            q: 'Hasil dari 0,4 × 0,5 adalah ...',
            options: ['2,0', '0,2', '0,02', '0,9'],
            answer: '0,2',
            hint: '4 × 5 = 20, ada 2 angka di belakang koma → 0,20 = 0,2.',
            explain: '0,4 × 0,5 = 4/10 × 5/10 = 20/100 = 0,2.'
          },
          {
            q: 'Hasil dari 3/4 × 12 adalah ...',
            options: ['9', '8', '16', '3'],
            answer: '9',
            hint: '12 ÷ 4 = 3, lalu kalikan 3.',
            explain: '(3 × 12) / 4 = 36 / 4 = 9.'
          }
        ]
      },
      {
        levelNum: 4,
        globalIndex: 11,
        title: 'Bos Ksatria Desimal',
        grade: 'Kelas 7–8',
        mode: 'bos',
        modeLabel: 'Bos Matematika',
        bossName: 'Ksatria Desimal',
        bossTaunt: 'Perisai desimalku tak tertembus pecahan biasa!',
        materi: {
          heading: 'Operasi Campuran Pecahan & Desimal',
          text: 'Jika soal mencampur pecahan dan desimal, ubah semuanya ke satu bentuk yang paling mudah (sama-sama pecahan atau sama-sama desimal)!',
          formula: '1/2 = 0,5 | 1/4 = 0,25 | 3/4 = 0,75 | 1/5 = 0,2'
        },
        contoh: {
          soal: 'Hitung 0,5 + 3/4 = ...',
          steps: [
            'Ubah 3/4 menjadi desimal: 0,75.',
            'Jumlahkan: 0,5 + 0,75 = 1,25 (atau 1 ¼).'
          ]
        },
        latihan: [
          {
            q: 'Hasil dari 0,75 − 1/4 adalah ...',
            options: ['0,25', '0,5', '1,0', '0,6'],
            answer: '0,5',
            hint: '1/4 = 0,25. Hitung 0,75 − 0,25.',
            explain: '0,75 − 0,25 = 0,5.'
          }
        ],
        kuis: [
          {
            q: 'Hasil dari 1,2 + 3/5 adalah ...',
            options: ['1,5', '1,8', '2,0', '1,7'],
            answer: '1,8',
            hint: '3/5 = 0,6. Jumlahkan 1,2 + 0,6.',
            explain: '3/5 = 0,6, sehingga 1,2 + 0,6 = 1,8.'
          },
          {
            q: 'Ibu membeli 2,5 kg gula dan menggunakan 3/4 kg untuk membuat kue. Sisa gula ibu adalah ...',
            options: ['1,75 kg', '1,25 kg', '2,25 kg', '1,5 kg'],
            answer: '1,75 kg',
            hint: '3/4 kg = 0,75 kg. Hitung 2,5 − 0,75.',
            explain: '2,50 − 0,75 = 1,75 kg.'
          },
          {
            q: 'Hasil dari (1/2 + 1/3) × 6 adalah ...',
            options: ['5', '6', '2', '3'],
            answer: '5',
            hint: '1/2 + 1/3 = 5/6, lalu kalikan 6!',
            explain: '1/2 + 1/3 = 3/6 + 2/6 = 5/6. Kemudian 5/6 × 6 = 5.'
          },
          {
            q: 'Serangan Terakhir! Hasil dari 2/3 × 0,75 + 1/2 adalah ...',
            options: ['1', '1,5', '0,5', '2'],
            answer: '1',
            hint: '0,75 = 3/4. Jadi 2/3 × 3/4 = 1/2. Lalu tambah 1/2!',
            explain: '2/3 × 3/4 = 6/12 = 1/2. Kemudian 1/2 + 1/2 = 1. Ksatria Desimal dikalahkan!'
          }
        ]
      }
    ]
  },

  {
    id: 4,
    name: 'Dunia Aljabar',
    shortName: 'Aljabar',
    gradeRange: 'Kelas 7–9',
    themeColor: '#8B5CF6',
    bgGradient: 'linear-gradient(135deg, #6D28D9, #EC4899)',
    icon: '🔮',
    desc: 'Masuki Menara Aljabar! Pecahkan misteri huruf x dan y mulai dari dasar kelas 7 hingga kelas 9.',
    levels: [
      {
        levelNum: 1,
        globalIndex: 12,
        title: 'Suku Sejenis & Persamaan',
        grade: 'Kelas 7',
        mode: 'susun',
        modeLabel: 'Susun Rumus',
        materi: {
          heading: 'Mengenal Variabel & Suku Sejenis',
          text: 'Huruf seperti x atau y disebut variabel (angka misterius). Hanya suku yang hurufnya sama yang boleh dijumlah atau dikurang (3 apel + 2 apel = 5 apel, jadi 3x + 2x = 5x)!',
          formula: 'ax + bx = (a + b)x | Contoh: 4x + 3x − 2 = 7x − 2'
        },
        contoh: {
          soal: 'Sederhanakan 5x + 3y − 2x + y!',
          steps: [
            'Kumpulkan suku berhuruf x: 5x − 2x = 3x.',
            'Kumpulkan suku berhuruf y: 3y + 1y = 4y.',
            'Hasilnya: 3x + 4y.'
          ]
        },
        latihan: [
          {
            q: 'Bentuk sederhana dari 6x + 4 − 2x + 5 adalah ...',
            options: ['4x + 9', '8x + 9', '13x', '4x − 1'],
            answer: '4x + 9',
            hint: 'Gabungkan 6x − 2x, dan gabungkan 4 + 5.',
            explain: '(6x − 2x) + (4 + 5) = 4x + 9.'
          }
        ],
        kuis: [
          {
            prompt: 'Jika x = 5, susun operasi menggunakan x agar hasilnya 17!',
            target: 17,
            tiles: ['3', 'x', '+', '2', '×'],
            evalVars: { x: 5 },
            hint: 'Kalikan 3 × x dulu (3 × 5 = 15), lalu tambah 2!',
            explain: '3 × x + 2 = 3 × 5 + 2 = 15 + 2 = 17.'
          },
          {
            prompt: 'Jika x = 4, susun operasi yang menghasilkan 20!',
            target: 20,
            tiles: ['2', 'x', '(', '+', '6', ')', '×'],
            evalVars: { x: 4 },
            hint: 'Jumlahkan x + 6 di dalam kurung (4 + 6 = 10), lalu kalikan 2!',
            explain: '2 × (x + 6) = 2 × (4 + 6) = 2 × 10 = 20.'
          },
          {
            prompt: 'Jika x = 7 dan y = 3, susun operasi yang bernilai 11!',
            target: 11,
            tiles: ['2', 'x', '−', 'y', '×'],
            evalVars: { x: 7, y: 3 },
            hint: '2 × x = 14, lalu kurangi y (3)!',
            explain: '2 × x − y = 2 × 7 − 3 = 14 − 3 = 11.'
          }
        ]
      },
      {
        levelNum: 2,
        globalIndex: 13,
        title: 'Detektif Variabel X',
        grade: 'Kelas 7',
        mode: 'detektif',
        modeLabel: 'Detektif Matematika',
        materi: {
          heading: 'Persamaan Linear Satu Variabel (PLSV)',
          text: 'Untuk mencari nilai x, anggap tanda "=" seperti timbangan! Apa pun yang dilakukan di sisi kiri harus dilakukan juga di sisi kanan (pindah ruas ganti tanda).',
          formula: '2x + 4 = 14 → 2x = 14 − 4 → 2x = 10 → x = 5'
        },
        contoh: {
          soal: 'Tentukan nilai x jika 3x − 5 = 16.',
          steps: [
            'Tambahkan 5 di kedua sisi: 3x = 16 + 5 = 21.',
            'Bagi dengan 3: x = 21 ÷ 3 = 7.'
          ]
        },
        latihan: [
          {
            q: 'Jika x + 9 = 15, maka nilai x adalah ...',
            options: ['6', '24', '−6', '5'],
            answer: '6',
            hint: 'x = 15 − 9.',
            explain: 'x = 15 − 9 = 6.'
          }
        ],
        kuis: [
          {
            caseTitle: 'Kasus #1: Kode Rahasia Menara',
            clues: [
              'Tiga kali sebuah bilangan misterius x ditambah 4 hasilnya 25.',
              'Persamaannya: 3x + 4 = 25.',
              'Berapakah nilai x?'
            ],
            options: ['6', '7', '8', '9'],
            answer: '7',
            hint: '3x = 25 − 4 = 21. Bagi 21 dengan 3!',
            explain: '3x = 21 → x = 21 ÷ 3 = 7.'
          },
          {
            caseTitle: 'Kasus #2: Umur MIMO & Koko',
            clues: [
              'Umur Koko dua kali umur adiknya (2x).',
              'Jumlah umur mereka berdua adalah 24 tahun (2x + x = 24).',
              'Berapa umur adik Koko (nilai x)?'
            ],
            options: ['6 tahun', '8 tahun', '12 tahun', '16 tahun'],
            answer: '8 tahun',
            hint: '2x + x = 3x. Jadi 3x = 24.',
            explain: '3x = 24 → x = 24 ÷ 3 = 8 tahun.'
          },
          {
            caseTitle: 'Kasus #3: Persamaan Dua Sisi',
            clues: [
              'Diketahui persamaan: 5x − 3 = 2x + 12.',
              'Kumpulkan x ke kiri dan angka ke kanan!',
              'Berapakah nilai x?'
            ],
            options: ['3', '4', '5', '6'],
            answer: '5',
            hint: '5x − 2x = 12 + 3 → 3x = 15.',
            explain: '5x − 2x = 12 + 3 → 3x = 15 → x = 5.'
          }
        ]
      },
      {
        levelNum: 3,
        globalIndex: 14,
        title: 'Aljabar Lanjutan & SPLDV',
        grade: 'Kelas 8–9',
        mode: 'tebak',
        modeLabel: 'Tebak Angka',
        materi: {
          heading: 'Perkalian Aljabar & SPLDV (Kelas 8–9)',
          text: 'Di kelas 8–9, kamu bertemu perkalian bentuk aljabar seperti a(x + b) = ax + ab serta Sistem Persamaan Linear Dua Variabel (SPLDV) untuk mencari nilai x dan y sekaligus!',
          formula: 'a(b + c) = ab + ac | (x + a)(x − a) = x² − a²'
        },
        contoh: {
          soal: 'Jika x + y = 10 dan x − y = 4, tentukan nilai x!',
          steps: [
            'Jumlahkan kedua persamaan: (x + y) + (x − y) = 10 + 4.',
            'Variabel y habis! Tersisa 2x = 14.',
            'Jadi x = 7 (dan y = 3).'
          ]
        },
        latihan: [
          {
            q: 'Hasil penjabaran dari 3(2x − 4) adalah ...',
            options: ['6x − 4', '6x − 12', '5x − 12', '6x + 12'],
            answer: '6x − 12',
            hint: 'Kalikan 3 dengan 2x dan juga dengan −4.',
            explain: '3 × 2x = 6x dan 3 × (−4) = −12, jadi 6x − 12.'
          }
        ],
        kuis: [
          {
            q: 'Hasil dari (x + 5)(x − 5) adalah ...',
            options: ['x² − 25', 'x² + 25', 'x² − 10', '2x − 25'],
            answer: 'x² − 25',
            hint: 'Gunakan rumus selisih kuadrat: (a + b)(a − b) = a² − b².',
            explain: '(x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25.'
          },
          {
            q: 'Jika x + y = 12 dan x − y = 2, maka nilai x adalah ...',
            options: ['5', '7', '6', '8'],
            answer: '7',
            hint: 'Jumlahkan kedua persamaan sehingga 2x = 14.',
            explain: '(x + y) + (x − y) = 12 + 2 → 2x = 14 → x = 7.'
          },
          {
            q: 'Harga 2 buku dan 1 pensil adalah Rp11.000. Harga 1 buku dan 1 pensil adalah Rp7.000. Berapa harga 1 buku?',
            options: ['Rp3.000', 'Rp4.000', 'Rp5.000', 'Rp6.000'],
            answer: 'Rp4.000',
            hint: 'Kurangi persamaan pertama dengan kedua: (2b + p) − (b + p) = 11.000 − 7.000.',
            explain: 'Selisihnya adalah 1 buku = 11.000 − 7.000 = Rp4.000.'
          },
          {
            q: 'Faktor dari x² − 9 adalah ...',
            options: ['(x − 3)(x − 3)', '(x + 3)(x − 3)', '(x + 9)(x − 1)', '(x + 3)(x + 3)'],
            answer: '(x + 3)(x − 3)',
            hint: '9 = 3², ingat pola a² − b² = (a + b)(a − b).',
            explain: 'x² − 3² = (x + 3)(x − 3).'
          }
        ]
      },
      {
        levelNum: 4,
        globalIndex: 15,
        title: 'Bos Penyihir Variabel X',
        grade: 'Kelas 8–9',
        mode: 'bos',
        modeLabel: 'Bos Matematika',
        bossName: 'Penyihir Variabel X',
        bossTaunt: 'Buktikan kamu menguasai sihir Aljabar dari Kelas 7 sampai Kelas 9!',
        materi: {
          heading: 'Persamaan Kuadrat & Substitusi',
          text: 'Jika (x − a)(x − b) = 0, maka akar-akarnya adalah x = a atau x = b! Dan untuk SPLDV, gunakan eliminasi lalu substitusi.',
          formula: 'Jika x² − 5x + 6 = (x − 2)(x − 3) = 0, maka x = 2 atau x = 3'
        },
        contoh: {
          soal: 'Jika 2x + 3y = 13 dan x = 2, berapa nilai y?',
          steps: [
            'Substitusi x = 2 ke persamaan: 2(2) + 3y = 13.',
            '4 + 3y = 13 → 3y = 9 → y = 3.'
          ]
        },
        latihan: [
          {
            q: 'Jika f(x) = 2x + 3, maka nilai f(4) adalah ...',
            options: ['9', '11', '14', '8'],
            answer: '11',
            hint: 'Ganti huruf x dengan angka 4.',
            explain: 'f(4) = 2(4) + 3 = 8 + 3 = 11.'
          }
        ],
        kuis: [
          {
            q: 'Penyelesaian dari 4(x − 2) = 20 adalah ...',
            options: ['x = 5', 'x = 7', 'x = 3', 'x = 6'],
            answer: 'x = 7',
            hint: 'Bagi kedua sisi dengan 4 terlebih dahulu: x − 2 = 5.',
            explain: '4(x − 2) = 20 → x − 2 = 5 → x = 7.'
          },
          {
            q: 'Diketahui fungsi f(x) = 3x − 5. Jika f(a) = 16, maka nilai a adalah ...',
            options: ['5', '6', '7', '8'],
            answer: '7',
            hint: '3a − 5 = 16 → 3a = 21.',
            explain: '3a − 5 = 16 → 3a = 21 → a = 7.'
          },
          {
            q: 'Jika 2x + y = 11 dan x + y = 7, berapakah nilai y?',
            options: ['3', '4', '5', '2'],
            answer: '3',
            hint: 'Kurangi kedua persamaan untuk dapat x = 4, lalu masukkan ke x + y = 7.',
            explain: '(2x + y) − (x + y) = 11 − 7 → x = 4. Maka 4 + y = 7 → y = 3.'
          },
          {
            q: 'Serangan Terakhir! Salah satu akar persamaan kuadrat x² − 7x + 12 = 0 adalah ...',
            options: ['x = 3 atau x = 4', 'x = 2 atau x = 6', 'x = −3 atau x = −4', 'x = 1 atau x = 12'],
            answer: 'x = 3 atau x = 4',
            hint: 'Cari dua angka yang jika dikali = 12 dan jika dijumlah = 7!',
            explain: 'x² − 7x + 12 = (x − 3)(x − 4) = 0, jadi x = 3 atau x = 4. Penyihir X takluk!'
          }
        ]
      }
    ]
  },

  {
    id: 5,
    name: 'Dunia Bangun Datar dan Bangun Ruang',
    shortName: 'Geometri',
    gradeRange: 'Kelas 7–9',
    themeColor: '#10B981',
    bgGradient: 'linear-gradient(135deg, #10B981, #06B6D4)',
    icon: '📐',
    desc: 'Ukur Lembah Geometri! Dari luas segitiga kelas 7, Pythagoras kelas 8, hingga volume tabung kelas 9.',
    levels: [
      {
        levelNum: 1,
        globalIndex: 16,
        title: 'Kilat Bangun Datar',
        grade: 'Kelas 7',
        mode: 'kilat',
        modeLabel: 'Hitung Kilat',
        timePerQuestion: 24,
        materi: {
          heading: 'Keliling & Luas Bangun Datar',
          text: 'Ingat rumus dasar bangun datar! Jangan tertukar antara Keliling (mengelilingi tepi luar) dan Luas (isi bagian dalam).',
          formula: 'L.Persegi = s² | L.Segitiga = ½ × a × t | L.Lingkaran = π × r² (π ≈ 22/7 atau 3,14)'
        },
        contoh: {
          soal: 'Hitung luas segitiga dengan alas 10 cm dan tinggi 8 cm!',
          steps: [
            'Gunakan rumus L = ½ × alas × tinggi.',
            'L = ½ × 10 × 8 = 5 × 8 = 40 cm².'
          ]
        },
        latihan: [
          {
            q: 'Keliling persegi yang sisinya 9 cm adalah ...',
            options: ['18 cm', '36 cm', '81 cm', '27 cm'],
            answer: '36 cm',
            hint: 'Persegi punya 4 sisi sama panjang: 4 × s.',
            explain: 'Keliling = 4 × 9 = 36 cm.'
          }
        ],
        kuis: [
          {
            q: 'Luas persegi panjang berukuran panjang 12 cm dan lebar 5 cm adalah ...',
            options: ['34 cm²', '60 cm²', '17 cm²', '120 cm²'],
            answer: '60 cm²',
            hint: 'Luas = panjang × lebar.',
            explain: 'L = 12 × 5 = 60 cm².'
          },
          {
            q: 'Luas segitiga dengan alas 14 cm dan tinggi 6 cm adalah ...',
            options: ['84 cm²', '42 cm²', '20 cm²', '21 cm²'],
            answer: '42 cm²',
            hint: 'L = ½ × 14 × 6.',
            explain: 'L = ½ × 14 × 6 = 7 × 6 = 42 cm².'
          },
          {
            q: 'Sebuah persegi memiliki luas 64 cm². Panjang sisinya adalah ...',
            options: ['16 cm', '8 cm', '32 cm', '6 cm'],
            answer: '8 cm',
            hint: 'Berapa kali berapa sama dengan 64?',
            explain: '√64 = 8 cm, karena 8 × 8 = 64.'
          },
          {
            q: 'Luas lingkaran berjari-jari 7 cm (gunakan π = 22/7) adalah ...',
            options: ['44 cm²', '154 cm²', '77 cm²', '308 cm²'],
            answer: '154 cm²',
            hint: 'L = 22/7 × 7 × 7.',
            explain: 'L = (22/7) × 7 × 7 = 22 × 7 = 154 cm².'
          },
          {
            q: 'Keliling persegi panjang dengan panjang 15 cm dan lebar 10 cm adalah ...',
            options: ['25 cm', '50 cm', '150 cm', '40 cm'],
            answer: '50 cm',
            hint: 'K = 2 × (p + l).',
            explain: 'K = 2 × (15 + 10) = 2 × 25 = 50 cm.'
          }
        ]
      },
      {
        levelNum: 2,
        globalIndex: 17,
        title: 'Teorema Pythagoras',
        grade: 'Kelas 8',
        mode: 'tebak',
        modeLabel: 'Tebak Angka',
        materi: {
          heading: 'Segitiga Siku-Siku & Tripel Pythagoras',
          text: 'Pada segitiga siku-siku, kuadrat sisi miring (hipotenusa, c) sama dengan jumlah kuadrat dua sisi penyikunya (a dan b)!',
          formula: 'c² = a² + b² | Tripel populer: (3,4,5), (5,12,13), (6,8,10), (8,15,17)'
        },
        contoh: {
          soal: 'Segitiga siku-siku punya sisi penyiku 6 cm dan 8 cm. Berapa sisi miringnya?',
          steps: [
            'c² = 6² + 8² = 36 + 64 = 100.',
            'c = √100 = 10 cm.'
          ]
        },
        latihan: [
          {
            q: 'Jika sisi penyiku segitiga siku-siku adalah 3 cm dan 4 cm, sisi miringnya adalah ...',
            options: ['5 cm', '6 cm', '7 cm', '12 cm'],
            answer: '5 cm',
            hint: '3² + 4² = 9 + 16 = 25. Akar dari 25?',
            explain: 'c = √(9 + 16) = √25 = 5 cm.'
          }
        ],
        kuis: [
          {
            q: 'Sisi penyiku segitiga siku-siku adalah 5 cm dan 12 cm. Panjang sisi miringnya adalah ...',
            options: ['13 cm', '15 cm', '17 cm', '14 cm'],
            answer: '13 cm',
            hint: '5² + 12² = 25 + 144 = 169.',
            explain: '√169 = 13 cm.'
          },
          {
            q: 'Sebuah tangga panjangnya 10 m bersandar pada tembok. Jarak kaki tangga ke tembok 6 m. Tinggi tembok yang dicapai tangga adalah ...',
            options: ['4 m', '8 m', '16 m', '7 m'],
            answer: '8 m',
            hint: 'Sisi miring = 10, alas = 6. Maka tinggi² = 10² − 6².',
            explain: 't² = 100 − 36 = 64 → t = √64 = 8 m.'
          },
          {
            q: 'Manakah yang merupakan tripel Pythagoras?',
            options: ['4, 5, 6', '8, 15, 17', '5, 10, 12', '6, 9, 12'],
            answer: '8, 15, 17',
            hint: 'Cek apakah a² + b² = c².',
            explain: '8² + 15² = 64 + 225 = 289 = 17². Benar!'
          },
          {
            q: 'Keliling segitiga siku-siku yang sisi penyikunya 9 cm dan 12 cm adalah ...',
            options: ['36 cm', '21 cm', '54 cm', '30 cm'],
            answer: '36 cm',
            hint: 'Cari sisi miring dulu: √(9² + 12²) = √225 = 15. Lalu jumlahkan ketiga sisinya!',
            explain: 'Sisi miring = 15 cm. Keliling = 9 + 12 + 15 = 36 cm.'
          }
        ]
      },
      {
        levelNum: 3,
        globalIndex: 18,
        title: 'Volume Bangun Ruang',
        grade: 'Kelas 8–9',
        mode: 'cocokkan',
        modeLabel: 'Cocokkan Jawaban',
        materi: {
          heading: 'Kubus, Balok, Prisma & Tabung',
          text: 'Volume bangun ruang bersisi tegak selalu punya pola emas: Luas Alas × Tinggi! Khusus bangun lancip (limas/kerucut) tinggal kali ⅓.',
          formula: 'V.Kubus = s³ | V.Balok = p×l×t | V.Tabung = π×r²×t'
        },
        contoh: {
          soal: 'Hitung volume balok berukuran 5 cm × 4 cm × 3 cm!',
          steps: [
            'Luas alas = 5 × 4 = 20 cm².',
            'Volume = 20 × 3 = 60 cm³.'
          ]
        },
        latihan: [
          {
            q: 'Volume kubus dengan panjang rusuk 4 cm adalah ...',
            options: ['16 cm³', '24 cm³', '64 cm³', '12 cm³'],
            answer: '64 cm³',
            hint: '4 × 4 × 4.',
            explain: 'V = s³ = 4 × 4 × 4 = 64 cm³.'
          }
        ],
        kuis: [
          {
            title: 'Papan 1: Volume Kubus & Balok',
            pairs: [
              { left: 'Kubus rusuk 5 cm', right: '125 cm³' },
              { left: 'Balok 6 × 4 × 3 cm', right: '72 cm³' },
              { left: 'Kubus rusuk 3 cm', right: '27 cm³' },
              { left: 'Balok 10 × 5 × 2 cm', right: '100 cm³' }
            ],
            explain: 'V.Kubus = s³ dan V.Balok = p × l × t.'
          },
          {
            title: 'Papan 2: Luas Permukaan & Tabung (π=22/7)',
            pairs: [
              { left: 'Luas perm. kubus s = 4 cm', right: '96 cm²' },
              { left: 'Vol. tabung r=7, t=10 cm', right: '1.540 cm³' },
              { left: 'Vol. prisma alas 18, t=5', right: '90 cm³' },
              { left: 'Vol. limas alas 30, t=6', right: '60 cm³' }
            ],
            explain: 'LP Kubus = 6×s²; V.Tabung = (22/7)×7²×10 = 154×10 = 1.540; V.Limas = ⅓×30×6 = 60.'
          }
        ]
      },
      {
        levelNum: 4,
        globalIndex: 19,
        title: 'Bos Titan Kubus',
        grade: 'Kelas 8–9',
        mode: 'bos',
        modeLabel: 'Bos Matematika',
        bossName: 'Titan Kubus',
        bossTaunt: 'Tubuhku kokoh bagai bangun ruang! Hitung volumenya jika berani!',
        materi: {
          heading: 'Bangun Ruang Sisi Lengkung (Kelas 9)',
          text: 'Di kelas 9, kamu mempelajari Tabung, Kerucut, dan Bola! Ingat: Volume Kerucut selalu ⅓ dari Volume Tabung dengan jari-jari dan tinggi yang sama.',
          formula: 'V.Tabung = πr²t | V.Kerucut = ⅓πr²t | V.Bola = (4/3)πr³'
        },
        contoh: {
          soal: 'Jika volume tabung 300 cm³, berapa volume kerucut dengan jari-jari dan tinggi sama?',
          steps: [
            'V.Kerucut = ⅓ × V.Tabung.',
            'V.Kerucut = ⅓ × 300 = 100 cm³.'
          ]
        },
        latihan: [
          {
            q: 'Luas permukaan sebuah kubus yang panjang rusuknya 5 cm adalah ...',
            options: ['125 cm²', '150 cm²', '100 cm²', '25 cm²'],
            answer: '150 cm²',
            hint: 'Kubus punya 6 sisi persegi: 6 × s².',
            explain: '6 × 5² = 6 × 25 = 150 cm².'
          }
        ],
        kuis: [
          {
            q: 'Sebuah balok memiliki panjang 8 cm, lebar 5 cm, dan volume 240 cm³. Tinggi balok tersebut adalah ...',
            options: ['5 cm', '6 cm', '8 cm', '4 cm'],
            answer: '6 cm',
            hint: 't = Volume ÷ (p × l) = 240 ÷ 40.',
            explain: 't = 240 ÷ (8 × 5) = 240 ÷ 40 = 6 cm.'
          },
          {
            q: 'Sebuah kerucut memiliki jari-jari 7 cm dan tinggi 12 cm (π = 22/7). Volumenya adalah ...',
            options: ['616 cm³', '1.848 cm³', '308 cm³', '462 cm³'],
            answer: '616 cm³',
            hint: 'V = ⅓ × (22/7) × 7 × 7 × 12.',
            explain: 'V = ⅓ × 154 × 12 = 154 × 4 = 616 cm³.'
          },
          {
            q: 'Sebuah bola memiliki jari-jari 3 cm (biarkan dalam π). Volume bola tersebut adalah ...',
            options: ['12π cm³', '36π cm³', '27π cm³', '108π cm³'],
            answer: '36π cm³',
            hint: 'V.Bola = (4/3) × π × r³ = (4/3) × π × 27.',
            explain: '(4/3) × 27 × π = 4 × 9 × π = 36π cm³.'
          },
          {
            q: 'Serangan Terakhir! Sebuah taman persegi panjang 12 m × 5 m akan dipasang pagar kawat secara diagonal. Panjang pagar diagonal tersebut adalah ...',
            options: ['13 m', '17 m', '15 m', '10 m'],
            answer: '13 m',
            hint: 'Gunakan Pythagoras pada sisi 12 m dan 5 m!',
            explain: 'd = √(12² + 5²) = √(144 + 25) = √169 = 13 m. Titan Kubus hancur berkeping-keping!'
          }
        ]
      }
    ]
  },

  {
    id: 6,
    name: 'Dunia Persentase dan Perbandingan',
    shortName: 'Persen & Rasio',
    gradeRange: 'Kelas 7–9',
    themeColor: '#EC4899',
    bgGradient: 'linear-gradient(135deg, #EC4899, #F59E0B)',
    icon: '🏷️',
    desc: 'Jelajahi Pasar Persen & Rasio! Hitung diskon belanja, skala peta, hingga perbandingan berbalik nilai.',
    levels: [
      {
        levelNum: 1,
        globalIndex: 20,
        title: 'Detektif Peta & Rasio',
        grade: 'Kelas 7',
        mode: 'detektif',
        modeLabel: 'Detektif Matematika',
        materi: {
          heading: 'Perbandingan (Rasio) & Skala',
          text: 'Rasio membandingkan dua besaran dalam bentuk paling sederhana. Pada peta, Skala 1 : 100.000 artinya 1 cm di peta sama dengan 100.000 cm (1 km) jarak sebenarnya!',
          formula: 'Jarak Sebenarnya = Jarak Peta × Penyebut Skala (1 km = 100.000 cm)'
        },
        contoh: {
          soal: 'Jarak dua kota di peta berskala 1 : 500.000 adalah 4 cm. Berapa km jarak sebenarnya?',
          steps: [
            'Jarak sebenarnya = 4 × 500.000 cm = 2.000.000 cm.',
            'Ubah ke km (bagi 100.000): 2.000.000 ÷ 100.000 = 20 km.'
          ]
        },
        latihan: [
          {
            q: 'Bentuk sederhana dari perbandingan 18 : 24 adalah ...',
            options: ['2 : 3', '3 : 4', '6 : 8', '9 : 12'],
            answer: '3 : 4',
            hint: 'Bagi kedua angka dengan FPB-nya yaitu 6.',
            explain: '18÷6 = 3 dan 24÷6 = 4, sehingga rasionya 3 : 4.'
          }
        ],
        kuis: [
          {
            caseTitle: 'Kasus #1: Peta Harta Karun MIMO',
            clues: [
              'Skala peta harta karun adalah 1 : 200.000.',
              'Jarak dari tenda MIMO ke gua permata di peta adalah 6 cm.',
              'Berapa km jarak sebenarnya yang harus ditempuh?'
            ],
            options: ['1,2 km', '12 km', '120 km', '30 km'],
            answer: '12 km',
            hint: '6 × 200.000 cm = 1.200.000 cm. Bagi 100.000 untuk jadi km!',
            explain: '1.200.000 cm ÷ 100.000 = 12 km.'
          },
          {
            caseTitle: 'Kasus #2: Ramuan Jus Angka',
            clues: [
              'Perbandingan sirup dan air adalah 2 : 5.',
              'MIMO menuangkan 60 ml sirup.',
              'Berapa ml air yang dibutuhkan agar rasanya pas?'
            ],
            options: ['120 ml', '150 ml', '180 ml', '200 ml'],
            answer: '150 ml',
            hint: 'Dari 2 menjadi 60 dikali 30. Maka 5 juga dikali 30!',
            explain: 'Air = (5/2) × 60 = 5 × 30 = 150 ml.'
          },
          {
            caseTitle: 'Kasus #3: Pembagian Hadiah Koin',
            clues: [
              'Perbandingan koin Budi dan Siti adalah 3 : 5.',
              'Total koin mereka berdua adalah 64 koin.',
              'Berapa koin milik Siti?'
            ],
            options: ['24 koin', '32 koin', '40 koin', '48 koin'],
            answer: '40 koin',
            hint: 'Total bagian = 3 + 5 = 8. Koin Siti = (5/8) × 64.',
            explain: 'Siti = (5/8) × 64 = 5 × 8 = 40 koin.'
          }
        ]
      },
      {
        levelNum: 2,
        globalIndex: 21,
        title: 'Diskon & Aritmetika Sosial',
        grade: 'Kelas 7–8',
        mode: 'tebak',
        modeLabel: 'Tebak Angka',
        materi: {
          heading: 'Persentase, Diskon, Untung & Rugi',
          text: 'Persen (%) artinya per seratus. Jika ada diskon 20%, kamu cukup membayar sisanya yaitu 80% dari harga awal!',
          formula: 'Harga Bayar = (100% − %Diskon) × Harga Awal | %Untung = (Untung / Harga Beli) × 100%'
        },
        contoh: {
          soal: 'Tas seharga Rp100.000 mendapat diskon 25%. Berapa harga yang harus dibayar?',
          steps: [
            'Besar diskon = 25% × 100.000 = Rp25.000.',
            'Harga bayar = 100.000 − 25.000 = Rp75.000.'
          ]
        },
        latihan: [
          {
            q: '20% dari 150 adalah ...',
            options: ['15', '20', '30', '45'],
            answer: '30',
            hint: '(20/100) × 150 = 1/5 × 150.',
            explain: '20% × 150 = (20/100) × 150 = 30.'
          }
        ],
        kuis: [
          {
            q: 'Sepatu seharga Rp200.000 didiskon 30%. Harga setelah diskon adalah ...',
            options: ['Rp60.000', 'Rp140.000', 'Rp170.000', 'Rp130.000'],
            answer: 'Rp140.000',
            hint: 'Diskonnya 30% × 200.000 = Rp60.000, lalu kurangkan dari harga awal.',
            explain: '200.000 − 60.000 = Rp140.000 (atau 70% × 200.000).'
          },
          {
            q: 'Pedagang membeli mainan seharga Rp40.000 lalu menjualnya Rp50.000. Persentase keuntungannya adalah ...',
            options: ['10%', '20%', '25%', '30%'],
            answer: '25%',
            hint: 'Untung = 10.000. Bagi dengan harga beli (40.000) lalu kali 100%.',
            explain: '(10.000 / 40.000) × 100% = ¼ × 100% = 25%.'
          },
          {
            q: 'Dari 40 siswa di kelas, 10 orang suka matematika murni dan sisanya suka soal cerita. Berapa persen yang suka soal cerita?',
            options: ['25%', '60%', '75%', '80%'],
            answer: '75%',
            hint: 'Yang suka soal cerita = 30 dari 40 siswa.',
            explain: '(30 / 40) × 100% = ¾ × 100% = 75%.'
          },
          {
            q: 'Setelah diskon 20%, harga sebuah buku menjadi Rp40.000. Harga asli buku sebelum diskon adalah ...',
            options: ['Rp48.000', 'Rp50.000', 'Rp60.000', 'Rp45.000'],
            answer: 'Rp50.000',
            hint: 'Rp40.000 adalah 80% dari harga asli: 40.000 ÷ 0,8.',
            explain: '80% × Harga Asli = 40.000 → Harga Asli = 40.000 × 100/80 = Rp50.000.'
          }
        ]
      },
      {
        levelNum: 3,
        globalIndex: 22,
        title: 'Susun Rumus Perbandingan',
        grade: 'Kelas 8–9',
        mode: 'susun',
        modeLabel: 'Susun Rumus',
        materi: {
          heading: 'Perbandingan Senilai & Berbalik Nilai',
          text: 'Senilai: satu naik, yang lain ikut naik (contoh: banyak barang & harga). Berbalik Nilai: satu naik, yang lain justru turun (contoh: makin banyak pekerja, waktu selesai makin cepat)!',
          formula: 'Senilai: a₁/b₁ = a₂/b₂ | Berbalik Nilai: a₁ × b₁ = a₂ × b₂'
        },
        contoh: {
          soal: '6 pekerja menyelesaikan proyek dalam 10 hari. Jika hanya 4 pekerja, berapa hari selesainya?',
          steps: [
            'Ini perbandingan berbalik nilai (pekerja sedikit → hari lebih lama).',
            'Kalikan sejajar: 6 × 10 = 4 × H.',
            '60 = 4 × H → H = 60 ÷ 4 = 15 hari!'
          ]
        },
        latihan: [
          {
            q: 'Harga 3 buku Rp15.000. Harga 5 buku yang sama adalah ...',
            options: ['Rp20.000', 'Rp25.000', 'Rp30.000', 'Rp22.500'],
            answer: 'Rp25.000',
            hint: '1 buku = 15.000 ÷ 3 = Rp5.000.',
            explain: 'Harga 5 buku = 5 × Rp5.000 = Rp25.000.'
          }
        ],
        kuis: [
          {
            prompt: '4 pekerja butuh 9 hari. Susun rumus untuk mencari hari jika pekerjanya 6 orang (Target = 6)!',
            target: 6,
            tiles: ['4', '9', '6', '×', '÷'],
            hint: 'Berbalik nilai: (4 × 9) ÷ 6!',
            explain: '(4 × 9) ÷ 6 = 36 ÷ 6 = 6 hari.'
          },
          {
            prompt: 'Mobil melaju 120 km dengan 8 liter bensin. Susun rumus mencari bensin (liter) untuk 150 km (Target = 10)!',
            target: 10,
            tiles: ['150', '8', '120', '×', '÷'],
            hint: 'Senilai: (150 × 8) ÷ 120 atau 150 ÷ (120 ÷ 8)!',
            explain: '120 ÷ 8 = 15 km/liter, lalu 150 ÷ 15 = 10 liter (atau 150 × 8 ÷ 120 = 10).'
          },
          {
            prompt: 'Persediaan makanan cukup untuk 12 ekor ayam selama 15 hari. Jika ayam ditambah jadi 20 ekor, susun rumus mencari berapa hari makanan cukup (Target = 9)!',
            target: 9,
            tiles: ['12', '15', '20', '×', '÷'],
            hint: 'Berbalik nilai: kalikan 12 × 15 lalu bagi 20!',
            explain: '(12 × 15) ÷ 20 = 180 ÷ 20 = 9 hari.'
          }
        ]
      },
      {
        levelNum: 4,
        globalIndex: 23,
        title: 'Bos Diskon Pamungkas',
        grade: 'Kelas 8–9',
        mode: 'bos',
        modeLabel: 'Bos Matematika',
        bossName: 'Bos Diskon',
        bossTaunt: 'Label harga dan bungaku sangat rumit! Sanggupkah kamu jadi Raja Matematika?',
        materi: {
          heading: 'Bunga Tunggal & Diskon Bertingkat',
          text: 'Hati-hati dengan diskon bertingkat (misal 50% + 20%): bukan 70%! Hitung diskon pertama dulu, lalu sisa harganya didiskon lagi 20%.',
          formula: 'Bunga Tunggal per tahun = (t/12) × %Bunga × Tabungan Awal'
        },
        contoh: {
          soal: 'Tabungan Rp1.000.000 berbunga 12% per tahun. Berapa bunga setelah 6 bulan?',
          steps: [
            'Bunga 1 tahun = 12% × 1.000.000 = Rp120.000.',
            'Untuk 6 bulan (6/12 = ½ tahun): ½ × 120.000 = Rp60.000.'
          ]
        },
        latihan: [
          {
            q: 'Tabungan Rp500.000 berbunga 10% per tahun. Total bunga dalam 1 tahun adalah ...',
            options: ['Rp5.000', 'Rp50.000', 'Rp100.000', 'Rp25.000'],
            answer: 'Rp50.000',
            hint: '10% × 500.000 = 500.000 ÷ 10.',
            explain: '10% × Rp500.000 = Rp50.000.'
          }
        ],
        kuis: [
          {
            q: 'Jaket Rp200.000 mendapat diskon bertingkat 50% + 20%. Harga yang harus dibayar adalah ...',
            options: ['Rp60.000', 'Rp80.000', 'Rp100.000', 'Rp70.000'],
            answer: 'Rp80.000',
            hint: 'Setelah diskon 50% harganya jadi Rp100.000. Lalu diskon lagi 20% dari Rp100.000!',
            explain: 'Tahap 1: 50% dari 200rb = 100rb. Tahap 2: 100rb − (20% × 100rb) = Rp80.000.'
          },
          {
            q: 'Sinta menabung Rp2.000.000 di bank dengan bunga tunggal 6% per tahun. Berapa jumlah uang Sinta seluruhnya setelah 1 tahun?',
            options: ['Rp2.060.000', 'Rp2.120.000', 'Rp2.200.000', 'Rp2.100.000'],
            answer: 'Rp2.120.000',
            hint: 'Bunga = 6% × 2.000.000 = Rp120.000. Tambahkan ke modal awal!',
            explain: 'Total = 2.000.000 + 120.000 = Rp2.120.000.'
          },
          {
            q: 'Dengan kecepatan 60 km/jam, mobil tiba dalam 4 jam. Jika ingin tiba dalam 3 jam, kecepatan mobil harus menjadi ...',
            options: ['70 km/jam', '75 km/jam', '80 km/jam', '90 km/jam'],
            answer: '80 km/jam',
            hint: 'Jarak = 60 × 4 = 240 km. Bagi 240 km dengan 3 jam!',
            explain: 'Berbalik nilai: (60 × 4) ÷ 3 = 240 ÷ 3 = 80 km/jam.'
          },
          {
            q: 'Serangan Terakhir Menyelamatkan Negeri Angka! Harga makanan Rp50.000 kena pajak restoran 10%, lalu mendapat voucher potongan Rp5.000. Total bayarnya adalah ...',
            options: ['Rp49.500', 'Rp50.000', 'Rp55.000', 'Rp45.000'],
            answer: 'Rp50.000',
            hint: 'Pajak 10% dari 50.000 = +5.000, lalu dikurangi voucher 5.000.',
            explain: '50.000 + 5.000 (pajak) − 5.000 (voucher) = Rp50.000! Bos Diskon tumbang, Negeri Angka selamat!'
          }
        ]
      }
    ]
  }
];
