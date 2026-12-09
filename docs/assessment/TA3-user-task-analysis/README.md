# TA3 — Analisis pengguna dan tugas

**PROVISIONAL.** Persona, empathy map, journey, dan requirement di bawah merupakan hipotesis desain. Rujukan Q/W menunjukkan pertanyaan riset yang akan dipakai untuk memeriksa asumsi.

## Karakteristik dan kebutuhan

Target adalah pembeli di Indonesia dengan pengalaman teknis, anggaran, dan perangkat pencarian yang beragam. Pengguna bisa mengenal nama seri tanpa hafal varian, mengetahui kebutuhan tanpa memahami istilah spesifikasi, atau sudah memiliki dua kandidat yang ingin diperiksa. Konteks yang perlu diuji mencakup pemakaian sentuh, laptop dengan keyboard, sambungan internet yang tidak stabil, dan keputusan yang terjadi dalam beberapa sesi.

## Persona dan empathy map

| Persona provisional | Konteks, tujuan, dan hambatan | Says · pertanyaan yang mungkin diajukan | Thinks · keputusan yang dipertimbangkan | Does · perilaku yang akan diperiksa | Feels · respons yang akan diperiksa |
| --- | --- | --- | --- | --- | --- |
| P1 · Pembeli hemat | Membeli HP untuk rutinitas, memiliki batas pengeluaran, perlu menyaring harga dan menjelaskan pilihan. | Model mana yang masih masuk budget? | Apakah harga untuk varian yang saya lihat? | Mengurutkan harga, membuka sumber, lalu menyimpan kandidat. | Khawatir saat harga atau varian tidak jelas. |
| P2 · Gamer mobile dan penggemar teknologi | Mencari perangkat untuk game dan suka menelusuri detail teknis, perlu membandingkan spesifikasi serta melihat demonstrasi penggunaan. | Apa beda chipset, layar, dan baterainya? | Apakah ulasan menguji skenario saya? | Mencari model, membuka review, membandingkan dua atau tiga model. | Ragu saat judul ulasan atau skor tidak menjelaskan konteks. |
| P3 · Pembeli umum | Mengenal beberapa merek tetapi kurang familier dengan spesifikasi, perlu jalur untuk memulai dan bahasa yang mudah dipahami. | Kalau pemakaian saya seperti ini, mulai dari mana? | Apa arti spesifikasi ini untuk tugas sehari-hari? | Memilih kebutuhan di Smart Finder, membaca alasan, menyimpan hasil. | Bingung ketika semua pilihan terasa setara. |

Seluruh isi kolom empathy map adalah pertanyaan atau perkiraan kerja tim. Periksa P1 melalui Q06–Q09, W03–W04, dan W08. Periksa P2 melalui Q10–Q13 serta W05–W07. Periksa P3 melalui Q08 dan Q13–Q15 serta W04, W08, dan W09.

## User journey maps

| Persona | Pemicu dan masuk | Menyaring atau memahami | Menilai dan memutuskan | Friksi untuk diuji | Peluang desain |
| --- | --- | --- | --- | --- | --- |
| P1 | HP lama perlu diganti → Beranda → Explore | Memilih budget dan cek ringkasan hasil | Membuka detail harga, menyimpan kandidat, kembali di perangkat yang sama | Harga berbeda menurut varian atau tanggal | Tampilkan varian, sumber, tanggal, dan status simpan. |
| P2 | Ingin peningkatan untuk game → Trending | Menyaring kreator atau periode, lalu membuka satu HP | Menambah dua kandidat ke Compare dan membaca baris yang berbeda | Nama model mirip, video membahas varian lain, spesifikasi terlalu padat | Tampilkan nama varian di kartu dan tabel Compare dengan heading yang terjaga. |
| P3 | Menimbang penggantian HP → Smart Finder | Menentukan budget dan kebutuhan, lalu meninjau preferensi | Membaca alasan rekomendasi, membuka detail, dan menyimpan pilihan | Istilah teknis dan pilihan yang terlalu banyak sekaligus | Bagi pertanyaan menjadi langkah pendek dan sediakan tombol kembali. |

## Kebutuhan dan requirement

| Need | Kebutuhan sementara | Requirement dan kategori |
| --- | --- | --- |
| N01 | Menemukan HP dari nama yang dikenal | R01 · Fungsional dan karakteristik pengguna. Pencarian nama dan alias, saran yang bisa dipilih, serta status tanpa hasil. |
| N02 | Memulai dari batas harga dan kebutuhan | R02 · Fungsional. Explore menerapkan filter budget dan kebutuhan, menampilkan filter aktif, dan dapat direset. |
| N03 | Menemukan HP yang dibahas dan menilai sumber | R03 · Fungsional dan data. Trending menampilkan periode, kreator, dan status sumber. Data video ditautkan ke model hanya jika cocok. |
| N04 | Mengetahui varian, harga, dan spesifikasi | R04 · Data dan usability. Detail memuat varian, tanggal dan sumber harga, serta spesifikasi yang dikelompokkan. Field yang belum terverifikasi diberi status. |
| N05 | Menilai beberapa kandidat yang setara | R05 · Fungsional dan usability. Compare menambah atau menghapus sampai tiga HP, menampilkan baris objektif, serta menjelaskan batas dengan feedback. |
| N06 | Mendapat arahan ketika belum memiliki kandidat | R06 · Fungsional dan UX. Smart Finder memandu preferensi, mengizinkan revisi langkah, dan menjelaskan alasan hasil. |
| N07 | Kembali ke kandidat yang pernah ditemukan | R07 · Fungsional. Watchlist menyimpan kandidat di perangkat pada aplikasi, dengan hapus, undo, dan akses cepat ke Compare. |
| N08 | Menyelesaikan alur di HP dan laptop | R08 · Nonfungsional dan environment. Navigasi reflow, kontrol sentuh yang memadai, fokus terlihat, dan alur utama dapat dioperasikan dengan keyboard. |
| N09 | Melanjutkan pencarian saat sumber review bermasalah | R09 · Nonfungsional dan data. Katalog dan detail tetap dapat dibuka ketika YouTube belum dikonfigurasi atau sumber video mengalami gangguan. |
| N10 | Membagikan atau melanjutkan pencarian dengan pilihan yang sama | R10 · Fungsional. Explore dan Compare mendukung tautan yang merepresentasikan pilihan saat implementasi aplikasi. |

Usability goals yang diprioritaskan mencakup effectiveness (penyelesaian tugas), efficiency (waktu dan langkah), safety (pemulihan filter atau penghapusan), utility (informasi untuk mengambil keputusan), learnability (berhasil pada percobaan pertama), dan memorability (menemukan kembali tindakan saat kembali). UX goals mencakup helpful dan reassuring ketika menjelaskan sumber serta empowering ketika pengguna dapat mengubah pilihan. Evaluasi akan menilai kesulitan, alasan ragu, dan kepuasan peserta.

## Prioritas MoSCoW

| Prioritas | Requirement | Alasan sementara |
| --- | --- | --- |
| Must | R01–R09 | Menopang enam tugas utama atau menjaga akses dan interpretasi sumber. |
| Should | R10 | Membantu melanjutkan atau membagikan keputusan setelah jalur utama tersedia. |
| Could | Penjelasan istilah tambahan berdasarkan pertanyaan peserta. | Bergantung pada istilah yang terbukti menghambat keputusan. |
| Won’t pada proyek ini | Akun, transaksi, sinkronisasi antarperangkat, dan ranking pasar. | Berada di luar lingkup dan kebutuhan data program. |

## Hierarchical Task Analysis

| Tujuan | Subtugas dan rencana |
| --- | --- |
| HTA 1 · Menemukan HP yang dibahas | 1.1 Buka Trending dari Beranda atau navigasi. 1.2 Pilih periode dan bila perlu kreator. 1.3 Baca kartu dan pilih HP terkait. 1.4 Buka detail. Jalankan 1.1 → 1.2 → 1.3 → 1.4. Jika tidak ada hasil, ubah filter atau lanjut Explore. |
| HTA 2 · Mencari HP sesuai budget | 2.1 Buka Explore atau pilih budget dari Beranda. 2.2 Terapkan batas harga. 2.3 Periksa filter aktif dan daftar. 2.4 Buka kandidat. Jalankan 2.1 → 2.2 → 2.3 → 2.4. Jika daftar kosong, ubah filter atau reset di 2.2. |
| HTA 3 · Menemukan ulasan | 3.1 Mulai dari HP yang diketahui atau nama kreator. 3.2 Buka Detail → Review atau Trending → filter kreator. 3.3 Periksa judul, kreator, tanggal, dan varian. 3.4 Buka sumber asli saat tersedia. Ulangi 3.2 jika ulasan tidak relevan. |
| HTA 4 · Membandingkan HP | 4.1 Temukan kandidat. 4.2 Tambahkan kandidat sampai tersedia dua atau tiga. 4.3 Buka Compare. 4.4 Periksa baris yang diperlukan dan aktifkan perbedaan bila perlu. 4.5 Hapus atau ganti kandidat bila diperlukan dan kembali ke 4.2. Saat batas penuh, hapus satu sebelum menambah. |
| HTA 5 · Mendapat rekomendasi | 5.1 Buka Smart Finder. 5.2 Masukkan budget. 5.3 Pilih kebutuhan dan preferensi. 5.4 Baca alasan hasil. 5.5 Buka detail atau kembali untuk mengubah preferensi. Jika kosong, sesuaikan budget atau prioritas melalui 5.2–5.3. |
| HTA 6 · Menyimpan HP | 6.1 Buka kartu atau detail. 6.2 Aktifkan Simpan dan periksa feedback. 6.3 Buka Watchlist untuk menemukan HP. 6.4 Jika salah menghapus, pakai Urungkan dan periksa daftar. |

[Pemetaan kebutuhan ke bukti TA2 dan skenario uji](../../REQUIREMENTS_TRACEABILITY.md)
