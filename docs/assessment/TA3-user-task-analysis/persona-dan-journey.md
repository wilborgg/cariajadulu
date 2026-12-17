# Proto-persona dan user journey map

Bagian dari [TA3](README.md). Pembaruan 10 Desember 2026 WIB.

## Cara membaca

- Persona di bawah adalah **proto-persona**: rangkuman asumsi tim yang sebagian didukung survei. Persona ini **belum tervalidasi**.
- Penanda **[S#]** berarti atribut berasal dari survei TA2 (N = 22). Penanda **[ASUMSI]** berarti dugaan tim yang perlu divalidasi.
- Survei tidak memiliki pertanyaan demografi atau penyaring. Karena itu, usia, gender, pekerjaan, domisili, dan budget persona **tidak tercatat**, dan persona tidak diberi nama atau foto agar tidak menyiratkan demografi yang tidak ada datanya.
- Survei tidak cukup besar untuk membentuk segmen. Atribut [S#] diambil dari sebaran seluruh responden dan dari tabulasi silang deskriptif, bukan dari kelompok responden yang terbukti membentuk persona.

## Proto-persona

| Aspek | P1 · Pembeli hemat | P2 · Pemburu performa | P3 · Pembeli umum yang kurang memahami spesifikasi |
| --- | --- | --- | --- |
| Status | Proto-persona, sebagian didukung survei | Proto-persona, sebagian didukung survei | **Proto-persona, belum didukung survei (PROVISIONAL)** |
| Atribut dari data | Harga menjadi prioritas utama bagi 5/22 (22,73%) [S4]. Kesulitan terbesar menentukan HP sesuai budget dipilih 5/22 (22,73%) [S3]. Dari 5 responden yang memprioritaskan harga, 3 memilih pencarian budget dan spesifikasi, dan 2 memilih membandingkan [S4 × S6]. | Performa atau chipset menjadi prioritas utama bagi 9/22 (40,91%) [S4]. YouTube dipakai 17/22 (77,27%) dan TikTok 14/22 (63,64%) [S2]. Skor pengaruh kreator 4–5: 15/22 (68,18%) [S5]. Dua responden yang memilih fitur "sedang dibahas kreator" sama-sama memprioritaskan performa [S4 × S6]. | Istilah teknis menjadi kesulitan terbesar hanya bagi 2/22 (9,09%) [S3]. Penjelasan bahasa sederhana dipilih 3/22 (13,64%) [S6]. Kedua responden yang kesulitan dengan istilah tidak memilih fitur penjelasan bahasa sederhana [S3 × S6]. |
| Konteks | Mencari HP ketika ingin membeli, seperti 20/22 (90,91%) responden [S1]. Punya batas pengeluaran yang jelas [ASUMSI]. | Mencari HP ketika ingin membeli [S1]. Memakai HP untuk game atau aplikasi berat [ASUMSI, gaming tidak ditanyakan]. | Mencari HP ketika ingin membeli [S1]. Mengenal beberapa merek, tetapi tidak hafal varian [ASUMSI]. |
| Tujuan | Mendapat HP terbaik di dalam budget [ASUMSI, sejalan dengan S4 dan S3]. | Mendapat chipset dan performa terbaik untuk kebutuhannya [S4]. | Mendapat HP yang cukup untuk kebutuhan sehari-hari tanpa harus memahami semua istilah [ASUMSI]. |
| Hambatan | Harga berbeda menurut varian atau tanggal [ASUMSI]. Sulit menentukan HP sesuai budget [S3]. | Sulit membandingkan spesifikasi [S3: 6/22, 27,27%]. Sulit menilai kepercayaan review [S3: 5/22, 22,73%]. | Terlalu banyak pilihan [S3: 4/22, 18,18%]. Istilah teknis [ASUMSI, didukung lemah oleh S3: 2/22]. |
| Perilaku | Membuka beberapa sumber, rata-rata 3,09 per responden [S2]. Mengurutkan berdasarkan harga [ASUMSI]. | Menonton review kreator sebelum memutuskan [S2, S5]. Membandingkan dua atau tiga model [ASUMSI]. | Mengikuti rekomendasi atau panduan bertahap [ASUMSI]. |
| Fitur paling relevan | Filter budget, Explore, harga beserta sumber dan tanggal | Chipset di kartu dan Compare, review kreator beratribusi, Trending | Smart Finder dengan alasan, penjelasan spesifikasi sederhana |
| Yang perlu divalidasi | Apakah harga referensi dan sumbernya cukup dipahami (TA7 skenario 2). | Apakah chipset mudah ditemukan dan review membantu keputusan (TA7 skenario 3 dan 4). | Apakah persona ini ada pada pengguna nyata. Usulan: libatkan setidaknya satu peserta TA7 yang merasa kurang memahami spesifikasi. |

### Empathy map

Semua isi Says dan Thinks adalah [ASUMSI]. Isi Does dan Feels diberi penanda masing-masing.

| Persona | Says | Thinks | Does | Feels |
| --- | --- | --- | --- | --- |
| P1 | "Yang masih masuk budget yang mana?" [ASUMSI] | "Harga ini untuk varian yang mana?" [ASUMSI] | Membuka beberapa sumber [S2] dan menyaring berdasarkan harga [ASUMSI]. | Khawatir salah memilih saat harga atau varian tidak jelas [ASUMSI]. |
| P2 | "Chipset-nya apa? Kuat untuk game?" [ASUMSI] | "Apakah review ini menguji pemakaian seperti saya?" [ASUMSI] | Menonton review YouTube atau TikTok [S2] yang cukup memengaruhi keputusan [S5]. | Ragu ketika review sulit dinilai kepercayaannya [S3, 5/22]. |
| P3 | "Untuk dipakai sehari-hari, mulai dari mana?" [ASUMSI] | "Angka-angka ini artinya apa?" [ASUMSI] | Memakai panduan atau rekomendasi [ASUMSI]. | Bingung karena pilihan terlalu banyak [S3, 4/22]. |

## User journey map

Journey umum calon pembeli smartphone. Kolom **Basis** menunjukkan bagian yang berbasis survei (S1, S2, S3, dan item lain bila relevan) dan bagian yang masih asumsi. Seluruh emosi pada journey ini adalah asumsi.

| Tahap | Aktivitas | Titik sentuh | Kesulitan | Emosi | Peluang desain | Basis |
| --- | --- | --- | --- | --- | --- | --- |
| 1 · Pemicu | Mulai mencari karena ingin membeli atau mengganti HP. | — | Tidak tahu harus mulai dari mana [ASUMSI]. | Bersemangat, tetapi belum terarah [ASUMSI]. | Beranda langsung menawarkan pencarian dan jalan masuk budget (R14, [SRV-01](../TA6-evaluation/backlog-revisi-v3.md)). | **S1**: 20/22 (90,91%) mencari hanya ketika ingin membeli. Kesulitan dan emosi: ASUMSI. |
| 2 · Mengumpulkan informasi | Membuka beberapa sumber sekaligus. | YouTube, TikTok, Google, website spesifikasi, marketplace, forum | Informasi tersebar dan harus disatukan sendiri [ASUMSI]. | Lelah berpindah sumber [ASUMSI]. | Spesifikasi, harga, dan review dalam satu Detail (R03, R04). | **S2**: rata-rata 3,09 sumber; 21/22 (95,45%) memakai dua sumber atau lebih. Kesulitan dan emosi: ASUMSI. |
| 3 · Menyaring | Menyaring sesuai budget dan prioritas. | Cari Aja Dulu: Explore, Smart Finder | Sulit menentukan HP sesuai budget, dan pilihan terlalu banyak. | Ragu [ASUMSI]. | Filter budget dan spesifikasi (R02), Smart Finder (R06). | **S3**: budget 5/22 (22,73%), terlalu banyak pilihan 4/22 (18,18%). **S4**: prioritas performa 9/22 (40,91%), harga 5/22 (22,73%). |
| 4 · Membandingkan | Menyandingkan dua atau tiga kandidat. | Cari Aja Dulu: Compare | Sulit membandingkan spesifikasi dari berbagai HP. | Bingung bila data tidak sejajar [ASUMSI]. | Compare dengan harga dan chipset di baris awal (R05, R04). | **S3**: 6/22 (27,27%). Emosi: ASUMSI. |
| 5 · Menilai review | Menonton review kreator dan menilai kepercayaannya. | YouTube, TikTok, Detail, Trending | Sulit mengetahui apakah review dapat dipercaya. | Waspada [ASUMSI]. | Atribusi kreator, tanggal, dan sumber (R03, R12). | **S2**: YouTube 17/22 (77,27%). **S5**: skor 4–5 15/22 (68,18%). **S3**: 5/22 (22,73%). |
| 6 · Memutuskan dan membeli | Memilih satu HP lalu membeli di luar Cari Aja Dulu. | Marketplace atau toko [ASUMSI] | Harga berubah setelah dicek [ASUMSI]. | Lega atau masih ragu [ASUMSI]. | Watchlist untuk kembali ke kandidat (R07, dihapus di V2.2) dan tautan sumber harga (R12). | ASUMSI. Marketplace dipakai sebagai sumber informasi oleh 8/22 (36,36%) [S2], tetapi alur pembelian tidak ditanyakan. |
| 7 · Setelah membeli | Jarang mencari lagi sampai pembelian berikutnya. | — | Lupa cara memakai website saat kembali [ASUMSI]. | — | Navigasi dan label yang mudah dikenali kembali (UG6). | **S1** untuk frekuensi. Dampaknya pada memorability: ASUMSI. |

### Variasi per persona

| Persona | Jalur masuk yang diharapkan | Titik rawan | Basis |
| --- | --- | --- | --- |
| P1 | Beranda → Cari sesuai budget atau Explore → Detail → Watchlist | Jalan masuk budget di Beranda berada jauh di bawah ([SRV-01](../TA6-evaluation/backlog-revisi-v3.md)). Harga di kartu tidak menampilkan tanggal ([SRV-04](../TA6-evaluation/backlog-revisi-v3.md)). | S3, S4, S6. Jalur: asumsi berdasarkan struktur V2. |
| P2 | Pencarian atau Trending → Detail → Compare | Chipset di kartu kurang menonjol ([SRV-03](../TA6-evaluation/backlog-revisi-v3.md)). Nama model mirip [ASUMSI]. | S2, S4, S5. Jalur: asumsi. |
| P3 | Smart Finder → hasil dengan alasan → Detail | Smart Finder tidak memiliki jalan masuk di konten Beranda ([SRV-02](../TA6-evaluation/backlog-revisi-v3.md)). Istilah teknis tanpa penjelasan ([SRV-05](../TA6-evaluation/backlog-revisi-v3.md)). | Lemah: S3 4/22 dan 2/22, S6 3/22. Jalur dan persona: ASUMSI. |

Persona dan journey ini divalidasi lewat cognitive walkthrough (TA6) dan task usability testing (TA7). Hasil validasi belum ada.
