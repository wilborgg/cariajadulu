# TA3 — Analisis pengguna dan tugas

Pembaruan 10 Desember 2026 WIB, berdasarkan [survei TA2](../TA2-data-gathering/analisis.md) (kuesioner online, N = 22).

- Prototype V1 dan V2 dirancang dari kebutuhan PROVISIONAL tim. Survei diisi pada 9 Desember 2026, bersamaan dengan penyelesaian V2, sehingga survei **bukan** dasar desain V1 atau V2.
- Survei dipakai untuk memvalidasi sebagian requirement V2 dan sebagai masukan Prototype V3.
- Persona, journey map, dan HTA ada di [persona dan journey map](persona-dan-journey.md) serta [Hierarchical Task Analysis](hta.md).

## Label bukti

| Label | Arti |
| --- | --- |
| **SURVEY-SUPPORTED** | Didukung data survei. Selalu mencantumkan S#, n/22, dan persentase. Validasi lanjutan dilakukan lewat TA6 (heuristic evaluation dan cognitive walkthrough) dan TA7 (task usability testing). |
| **SURVEY-SUPPORTED (sebagian)** | Hanya sebagian isi butir yang didukung survei. Bagian yang tidak ditanyakan survei disebut di kolom catatan dan tetap merupakan keputusan tim. |
| **TEAM-DECISION** | Tidak diukur survei. Dasarnya konsep produk, arahan dosen, atau master prompt proyek. |
| **PROVISIONAL** | Asumsi yang perlu divalidasi. Label ini juga dipakai untuk hal yang diukur survei tetapi buktinya lemah. |

Kolom **kekuatan** adalah penilaian tim, bukan uji statistik. *Kuat*: dipilih lebih dari sepertiga responden pada item yang langsung relevan. *Sedang*: dipilih 4–6 dari 22 responden pada item yang langsung relevan. *Lemah*: dipilih 3 dari 22 responden atau kurang. Semua persentase dihitung dari 22 responden.

## Karakteristik pengguna

Karakteristik berikut hanya menggambarkan 22 responden survei, yang diambil secara convenience dari satu grup WhatsApp angkatan.

| Karakteristik | Bukti | Label |
| --- | --- | --- |
| Mencari informasi smartphone secara sesekali, ketika ingin membeli HP | S1: 20/22 (90,91%) | SURVEY-SUPPORTED |
| Memakai beberapa sumber sekaligus, terutama video dan mesin pencari | S2: rata-rata 3,09 sumber. 21/22 (95,45%) memakai dua sumber atau lebih. YouTube 17/22 (77,27%), TikTok 14/22 (63,64%), Google 13/22 (59,09%). | SURVEY-SUPPORTED |
| Paling memprioritaskan performa atau chipset, lalu harga | S4: performa atau chipset 9/22 (40,91%), harga 5/22 (22,73%), kamera 4/22 (18,18%), RAM dan penyimpanan 3/22 (13,64%), baterai 1/22 (4,55%) | SURVEY-SUPPORTED |
| Review kreator cukup berpengaruh terhadap keputusan | S5: median 4, modus 4. Skor 4–5: 15/22 (68,18%). | SURVEY-SUPPORTED |
| Kesulitan memilih tersebar, tanpa satu kesulitan dominan | S3: membandingkan spesifikasi 6/22 (27,27%), budget 5/22 (22,73%), kepercayaan review 5/22 (22,73%), terlalu banyak pilihan 4/22 (18,18%), istilah teknis 2/22 (9,09%) | SURVEY-SUPPORTED |
| Tingkat pemahaman istilah teknis | Tidak diukur langsung. Istilah teknis jarang menjadi kesulitan terbesar (S3: 2/22, 9,09%). | PROVISIONAL |
| Usia, domisili, jurusan, pekerjaan, gender, budget, dan perangkat yang dipakai untuk mencari | Tidak tercatat. Survei tidak memuat pertanyaan penyaring. | — |

## User needs

ID N01–N10 dipertahankan dari Fase 1 agar riwayat V1 dan V2 tetap dapat ditelusuri. N03 diperjelas menjadi kebutuhan melihat review kreator, sedangkan kebutuhan menemukan HP yang sedang dibahas dipisah menjadi N11 supaya label buktinya tidak tercampur. N12–N14 adalah kebutuhan baru dari survei.

| ID | Kebutuhan | Bukti | Label | Kekuatan | Validasi lanjutan |
| --- | --- | --- | --- | --- | --- |
| N01 | Menemukan HP dari nama model yang dikenal | Tidak diukur survei. Konteks: S2 Google 13/22 (59,09%) menunjukkan kebiasaan memakai mesin pencari. | TEAM-DECISION | — | TA6 heuristic evaluation (H6, H7) |
| N02 | Mempersempit pilihan berdasarkan budget dan spesifikasi | S6: 8/22 (36,36%). S3 budget: 5/22 (22,73%). S4 harga: 5/22 (22,73%). | SURVEY-SUPPORTED | Kuat | TA6 walkthrough C2, TA7 skenario 2 |
| N03 | Melihat review kreator sebagai bahan pertimbangan | S2 YouTube: 17/22 (77,27%). S5 skor 4–5: 15/22 (68,18%). | SURVEY-SUPPORTED | Kuat | TA6 walkthrough C4, TA7 skenario 4 |
| N04 | Mengetahui harga, varian, dan spesifikasi utama, terutama chipset | S4: performa atau chipset 9/22 (40,91%), harga 5/22 (22,73%) | SURVEY-SUPPORTED | Kuat | TA6 heuristic evaluation (H1, H2), TA7 skenario 2 dan 3 |
| N05 | Membandingkan beberapa kandidat | S6: 5/22 (22,73%). S3 membandingkan spesifikasi: 6/22 (27,27%). | SURVEY-SUPPORTED | Sedang | TA6 walkthrough C3, TA7 skenario 3 |
| N06 | Mendapat arahan ketika pilihan terlalu banyak atau belum punya kandidat | S6 Smart Finder: 4/22 (18,18%). S3 terlalu banyak pilihan: 4/22 (18,18%). Nama fitur tidak dijelaskan di form. | SURVEY-SUPPORTED | Sedang | TA6 walkthrough C5, TA7 skenario 5 |
| N07 | Kembali ke kandidat yang pernah ditemukan | Tidak diukur survei | TEAM-DECISION | — | TA6 heuristic evaluation (H3) |
| N08 | Menyelesaikan alur di HP dan laptop | Tidak diukur survei. Arahan dosen: prototipe harus berjalan di PC dan HP. | TEAM-DECISION | — | TA6 evaluasi responsive dan aksesibilitas, TA7 di HP dan PC |
| N09 | Tetap bisa memakai katalog saat sumber review bermasalah | Tidak diukur survei | TEAM-DECISION | — | Tes otomatis, TA6 heuristic evaluation (H9) |
| N10 | Membagikan atau melanjutkan pilihan yang sama | Tidak diukur survei | TEAM-DECISION | — | TA6 heuristic evaluation (H7) |
| N11 | Menemukan HP yang sedang dibahas kreator sebagai titik awal | S6: 2/22 (9,09%). Dari 15 responden dengan skor S5 4–5, hanya 1 yang memilih fitur ini. | PROVISIONAL | Lemah | TA6 walkthrough C1, TA7 skenario 1 |
| N12 | Menilai apakah review dan data dapat dipercaya | S3: 5/22 (22,73%) | SURVEY-SUPPORTED | Sedang | TA6 heuristic evaluation (H1, H10), TA7 pertanyaan pasca-tugas |
| N13 | Memahami istilah spesifikasi dengan bahasa sederhana | S6: 3/22 (13,64%). S3 istilah teknis: 2/22 (9,09%). | PROVISIONAL | Lemah | TA6 heuristic evaluation (H2), TA7 pertanyaan pemahaman istilah |
| N14 | Menyelesaikan tugas utama tanpa harus mempelajari antarmuka terlebih dahulu | S1: 20/22 (90,91%) mencari hanya ketika ingin membeli. Kaitannya dengan learnability merupakan inferensi tim. | SURVEY-SUPPORTED | Kuat | TA6 walkthrough C1–C5, TA7 keberhasilan percobaan pertama |

## User requirements

Kolom **Label** mengikuti need terkait, kecuali disebut lain. Requirement SURVEY-SUPPORTED tetap divalidasi di TA6 dan TA7 sesuai kolom validasi pada tabel need.

### Functional requirements

| ID | Need | Requirement | Label dan bukti |
| --- | --- | --- | --- |
| R01 | N01 | Pencarian nama dan alias dengan saran yang bisa dipilih, riwayat pencarian, dan status tanpa hasil. | TEAM-DECISION |
| R02 | N02 | Explore menyediakan filter rentang budget, budget maksimal, kebutuhan, dan spesifikasi. Filter aktif terlihat dan bisa direset. | SURVEY-SUPPORTED · S6 8/22 (36,36%), S3 5/22 (22,73%) |
| R03 | N03 | Review kreator tampil di Detail dan Trending dengan nama kreator, tanggal unggah, sumber, dan tautan ke video asli. | SURVEY-SUPPORTED · S2 17/22 (77,27%), S5 skor 4–5 15/22 (68,18%) |
| R05 | N05 | Compare menambah dan menghapus sampai tiga HP, menampilkan baris spesifikasi yang objektif, dan menjelaskan batas dengan feedback. | SURVEY-SUPPORTED · S6 5/22 (22,73%), S3 6/22 (27,27%) |
| R06 | N06 | Smart Finder memandu preferensi secara bertahap, mengizinkan revisi langkah, dan menjelaskan alasan setiap hasil. | SURVEY-SUPPORTED · S6 4/22 (18,18%), S3 4/22 (18,18%) |
| R07 | N07 | Watchlist menyimpan kandidat di perangkat, dengan hapus, Urungkan, dan akses cepat ke Compare. **Dihapus di V2.2** atas keputusan tim (17 Desember 2026). Pilihan Compare (maksimal tiga HP) tetap tersimpan di browser. | TEAM-DECISION |
| R10 | N10 | Explore dan Compare memakai URL yang merepresentasikan pilihan. | TEAM-DECISION |
| R11 | N11 | Bagian "Sedang Dibahas Kreator" dan Trending menampilkan video dari kreator yang dikonfigurasi beserta HP terkait, dengan penjelasan bahwa daftar ini bukan ranking pasar. | PROVISIONAL · S6 2/22 (9,09%) |

### Data requirements

| ID | Need | Requirement | Label dan bukti |
| --- | --- | --- | --- |
| R04 | N04 | Detail memuat varian, harga beserta sumber dan tanggal, spesifikasi yang dikelompokkan, dan status data per field. Chipset dan harga termasuk informasi ringkas yang terlihat di kartu, Detail, dan Compare. | SURVEY-SUPPORTED · S4 9/22 (40,91%) dan 5/22 (22,73%) |
| R12 | N12 | Setiap harga, spesifikasi, dan review menampilkan sumber, tanggal pengecekan atau unggah, dan atribusi kreator. Data yang belum terverifikasi diberi label. | SURVEY-SUPPORTED · S3 5/22 (22,73%) |
| R09 | N09 | Katalog, Detail, Explore, Compare, Smart Finder, dan Watchlist (sampai V2.1) berjalan dari data JSON lokal. Data YouTube hanya diambil dari server, dengan status Connected, Not Configured, Unavailable, atau Stale. | TEAM-DECISION |

### Non-functional requirements

| ID | Need | Requirement | Label dan bukti |
| --- | --- | --- | --- |
| R08 | N08 | Layout reflow tanpa horizontal overflow pada 360–1920 px, sasaran sentuh utama minimal 44 px, fokus terlihat, dan alur utama bisa dioperasikan dengan keyboard (pedoman WCAG 2.2 AA). | TEAM-DECISION |
| R09-NF | N09 | Build dan halaman tetap berjalan tanpa `YOUTUBE_API_KEY`. Panggilan YouTube di-cache dan memiliki timeout serta retry terbatas. | TEAM-DECISION |
| R15 | — | Tidak ada akun, database, analytics, atau penyimpanan data pengguna di server. Pilihan pengguna hanya disimpan di localStorage. | TEAM-DECISION (scope lock) |

### Environment requirements

| ID | Requirement | Label dan bukti |
| --- | --- | --- |
| E1 | Dipakai di PC dan HP. Perangkat yang dipakai responden untuk mencari tidak ditanyakan. | TEAM-DECISION (arahan dosen) |
| E2 | Keputusan bisa terjadi dalam beberapa sesi, dan pembelian terjadi di luar Cari Aja Dulu. Marketplace merupakan salah satu sumber informasi (S2: 8/22, 36,36%), tetapi alur pembelian tidak diukur. | PROVISIONAL |
| E3 | Koneksi internet bisa tidak stabil, sehingga katalog lokal tetap harus dapat diakses. | PROVISIONAL |

### User characteristics requirements

| ID | Need | Requirement | Label dan bukti |
| --- | --- | --- | --- |
| R14 | N14 | Jalan masuk ke tugas utama (pencarian, budget, Compare, Smart Finder) terlihat dari Beranda tanpa perlu diingat, karena pengguna datang sesekali. | SURVEY-SUPPORTED · S1 20/22 (90,91%) |
| R13 | N13 | Istilah spesifikasi utama, misalnya chipset dan refresh rate, bisa dijelaskan dengan bahasa sederhana tanpa menyembunyikan nilai teknisnya. | PROVISIONAL · S6 3/22 (13,64%), S3 2/22 (9,09%) |
| R16 | — | Bahasa Indonesia, Rupiah, dan zona waktu WIB. | TEAM-DECISION |

### Usability goals

| ID | Goal | Fokus pada Cari Aja Dulu | Label dan bukti |
| --- | --- | --- | --- |
| UG1 | Learnability | Berhasil pada percobaan pertama karena pengguna datang sesekali. | SURVEY-SUPPORTED · S1 20/22 (90,91%) |
| UG2 | Efficiency | Mengurangi perpindahan antarsumber saat menyaring dan membandingkan. | SURVEY-SUPPORTED · S2 21/22 (95,45%) memakai dua sumber atau lebih |
| UG3 | Utility | Menampilkan informasi yang diprioritaskan pengguna, yaitu chipset dan harga. | SURVEY-SUPPORTED · S4 9/22 (40,91%) dan 5/22 (22,73%) |
| UG4 | Effectiveness | Tugas utama TA7 dapat diselesaikan. | TEAM-DECISION · diukur di TA7 |
| UG5 | Safety | Batas Compare, reset filter, dan Urungkan mencegah kesalahan yang sulit dipulihkan. | TEAM-DECISION |
| UG6 | Memorability | Pengguna yang kembali pada pembelian berikutnya tetap mengenali menu dan tindakan. | PROVISIONAL |

### User experience goals

| ID | Goal | Fokus pada Cari Aja Dulu | Label dan bukti |
| --- | --- | --- | --- |
| UX1 | Trustworthy dan reassuring | Sumber, tanggal, dan atribusi kreator terlihat, sehingga pengguna bisa menilai informasi. | SURVEY-SUPPORTED · S3 5/22 (22,73%) |
| UX2 | Helpful, tidak membingungkan | Pilihan dipersempit secara bertahap ketika terlalu banyak. | SURVEY-SUPPORTED · S3 4/22 (18,18%) |
| UX3 | Empowering | Pengguna bisa mengubah filter, preferensi, dan kandidat kapan saja. | TEAM-DECISION |
| UX4 | Tidak frustrating | Bahasa pesan kosong dan pesan error yang ramah, dengan langkah pemulihan. | TEAM-DECISION |

## Prioritas MoSCoW

Prioritas di bawah adalah usulan tim. Dokumen ini tidak memindahkan prioritas dan tidak menghapus fitur yang sudah dibuat. Ketegangan antara prioritas dan bukti survei dicatat sebagai rekomendasi untuk diputuskan tim.

| Prioritas | Fitur | Need | Label dan bukti | Catatan dan rekomendasi |
| --- | --- | --- | --- | --- |
| Must | Search | N01 | TEAM-DECISION · pencarian nama tidak diukur | S6 mengukur pencarian berdasarkan budget dan spesifikasi, bukan pencarian nama. |
| Must | Filter budget dan spesifikasi | N02 | SURVEY-SUPPORTED · S6 8/22 (36,36%), S3 5/22 (22,73%) | Bukti terkuat di S6. Konsisten dengan prioritas Must. |
| Must | Compare | N05 | SURVEY-SUPPORTED · S6 5/22 (22,73%), S3 6/22 (27,27%) | Konsisten. |
| Must | Smart Finder | N06 | SURVEY-SUPPORTED · S6 4/22 (18,18%), S3 4/22 (18,18%) | Bukti sedang, dan responden tidak mengetahui wujud fiturnya. Prioritas Must tetap keputusan tim karena Smart Finder satu-satunya jalur guided interaction bagi pengguna yang belum punya kandidat. Validasi lewat TA7 skenario 5. |
| Must | Informasi harga beserta sumbernya | N04, N12 | SURVEY-SUPPORTED (sebagian) · S4 harga 5/22 (22,73%), S3 kepercayaan 5/22 (22,73%) | Survei mendukung kebutuhan informasi harga dan kepercayaan, tetapi tidak menanyakan sumber atau tanggal harga secara khusus. Bagian sumber dan tanggal adalah keputusan tim. Di V2.1, tanggal harga tampil di kartu dan Compare (SRV-04). |
| Should | Penjelasan spesifikasi sederhana | N13 | PROVISIONAL · S6 3/22 (13,64%), S3 2/22 (9,09%) | **Bukti lemah.** Dua responden yang kesulitan dengan istilah teknis tidak memilih fitur ini. Rekomendasi: pertahankan sebagai Should dengan cakupan ringan, misalnya penjelasan singkat untuk chipset dan refresh rate. Tambah cakupan hanya jika TA6 atau TA7 menemukan istilah yang menghambat. |
| Should | Integrasi review YouTube | N03 | SURVEY-SUPPORTED · S2 17/22 (77,27%), S5 skor 4–5 15/22 (68,18%) | Bukti kuat untuk review sebagai bahan pertimbangan. Prioritas Should konsisten dengan S5 × S6. Di production, status sumber YouTube saat ini Not Configured, sehingga yang tampil adalah tautan kurasi. |
| Should | Sedang Dibahas Kreator | N11 | PROVISIONAL · S6 2/22 (9,09%) | **Ketegangan.** Fitur ini paling jarang dipilih sebagai fitur paling dibutuhkan, tetapi di V2 menjadi bagian kedua Beranda dan CTA utama hero. Rekomendasi: pertahankan fitur dan prioritasnya, lalu evaluasi ulang posisinya di Beranda ([SRV-06](../TA6-evaluation/backlog-revisi-v3.md)). Validasi lewat TA7 skenario 1. |
| Could | Watchlist | N07 | TEAM-DECISION · tidak ditanyakan | Dibuat di V2 dan dipertahankan di V2.1. Dihapus di V2.2 atas keputusan tim. |
| Could | Tautan TikTok kurasi | N03 | TEAM-DECISION · tidak ditanyakan | S2 menunjukkan TikTok dipakai 14/22 (63,64%) sebagai sumber informasi, tetapi fitur tautan kurasi tidak ditanyakan. Saat ini belum ada tautan TikTok kurasi, sehingga bagiannya disembunyikan. |
| Won't | Akun, transaksi, sinkronisasi antarperangkat, database, analytics, skor popularitas, Tier List, TikTok API | — | TEAM-DECISION · scope lock | Di luar cakupan proyek. |

[Ketertelusuran bukti survei → kebutuhan → requirement → komponen UI → prinsip HCI → evaluasi](../../REQUIREMENTS_TRACEABILITY.md)
