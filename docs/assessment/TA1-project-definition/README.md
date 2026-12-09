# TA1 — Definisi proyek Cari Aja Dulu

BINUS University · COMP6800001 Human and Computer Interaction · 2026–2027 Semester 1

## Latar belakang dan masalah

Calon pembeli HP di Indonesia dapat menemukan spesifikasi di katalog, ulasan di YouTube atau TikTok, dan harga di toko atau marketplace. Ketika informasi terpisah, pengguna perlu mengingat nama varian, mengulang pencarian, dan menyandingkan informasi secara manual. Hipotesis TA2 adalah bahwa perpindahan ini meningkatkan waktu dan kebingungan saat memilih HP. Tim akan meminta peserta menceritakan proses pencarian terakhir untuk memeriksanya.

## Tujuan dan batas cakupan

1. Memberi satu titik awal untuk mencari HP, menjelajahi perangkat sesuai anggaran, menemukan ulasan kreator, dan membuka sumber aslinya.
2. Membantu pengguna membandingkan sampai tiga HP, memahami perbedaan, dan menyimpan kandidat untuk dipertimbangkan kembali.
3. Mengeksplorasi rekomendasi berbasis preferensi melalui Smart Finder, dengan alasan yang dapat dipahami pengguna.
4. Mengembangkan antarmuka dalam empat iterasi, dengan prototipe akhir yang dapat digunakan di PC dan HP. Amati penyelesaian tugas, waktu, kesalahan, dan tingkat kesulitan ketika pengujian pengguna berlangsung.

Produk yang direncanakan mencakup katalog dan sumber data, video dari kreator yang dipilih, Compare, Smart Finder, dan Watchlist lokal. Di luar cakupan mencakup transaksi, checkout, pembayaran, pengiriman, akun, sinkronisasi antarperangkat, database, analitik pengunjung, dan pemeringkatan pasar. Bagian Sedang Dibahas menjelaskan cakupan kreator dan periode data agar keterlihatan video tidak dibaca sebagai ukuran popularitas pasar.

Target utama adalah calon pembeli yang peka terhadap anggaran, gamer mobile dan penggemar teknologi, serta pembeli yang membutuhkan penjelasan spesifikasi dalam bahasa sehari-hari. Mereka dapat memulai dari nama HP yang sudah diketahui, batas pengeluaran, kebutuhan, atau ulasan. Solusi menghubungkan jalur tersebut ke detail yang sama. Manfaat yang diharapkan adalah lebih sedikit perpindahan platform, kriteria perbandingan yang terlihat, dan alasan pemilihan yang dapat ditinjau lagi. Manfaat ini akan diperiksa dengan riset dan evaluasi.

## Tim dan tanggung jawab

| Placeholder | Tanggung jawab |
| --- | --- |
| Anggota 1 · [nama/NIM] | Koordinasi, ruang lingkup, dokumen rubrik, dan presentasi |
| Anggota 2 · [nama/NIM] | Riset, rekrutmen, dan sintesis TA2–TA3 |
| Anggota 3 · [nama/NIM] | Arsitektur informasi, prototipe, dan dokumentasi keputusan interaksi |
| Anggota 4 · [opsional] | Implementasi frontend dan kurasi sumber data |
| Anggota 5 · [opsional] | Evaluasi, aksesibilitas, bukti pengujian, dan koordinasi revisi |

Jika tim beranggotakan tiga orang, Anggota 3 merangkap implementasi. Anggota 1 dan 2 berbagi koordinasi evaluasi dan pengecekan bukti.

## Interaction design, HCI, dan bidang terkait

Interaction design merancang tindakan yang dapat diambil pengguna, cara memasukkan pilihan, umpan balik sistem, dan langkah pemulihan. HCI mempelajari hubungan manusia dengan sistem komputasi dan menyediakan cara untuk mengevaluasi apakah keputusan itu bekerja. Di Compare, rancangan interaksi menetapkan cara menambah dan menghapus HP. Evaluasi HCI memeriksa apakah pengguna bisa menyelesaikan perbandingan dan memahami batas tiga perangkat. [Rogers, Sharp, dan Preece, edisi ke-6](https://www.wiley.com/en-us/interaction-design-beyond-human-computer-interaction-6th-edition-p-9781119901112)

| Bidang | Penerapan pada Cari Aja Dulu |
| --- | --- |
| Psikologi kognitif | Chip filter aktif dan saran pencarian memberi petunjuk yang dapat dikenali saat pengguna melanjutkan tugas. |
| Ilmu komputer | Pencocokan alias mengarahkan nama pendek ke varian yang benar dan menahan tautan saat kecocokan ambigu. |
| Desain grafis | Hierarki judul, pengelompokan fakta, dan perataan spesifikasi membantu pengguna memindai detail dan perbandingan. |
| Sosiologi | Wawancara menggali cara teman, keluarga, komunitas, dan kreator memengaruhi keputusan serta kepercayaan terhadap sumber. |
| Ergonomi | Sasaran sentuh utama yang lapang dan menu yang dapat dioperasikan dengan keyboard mendukung konteks penggunaan yang berbeda. |
| Rekayasa perangkat lunak | Skenario regresi untuk batas Compare dan penyimpanan Watchlist menjaga perilaku dari satu iterasi ke iterasi berikutnya. |

Contoh baik dan potensi friksi dari antarmuka kompetitor dipetakan ke heuristik pada [observasi kompetitor](observasi-kompetitor.md).

## Riwayat konsep

| Tanggal | Konsep atau keputusan | Alasan dan dasar |
| --- | --- | --- |
| 9 Desember 2026 | Mendokumentasikan konsep Cari Aja Dulu dan menetapkan empat iterasi. | Brief pengguna dan deskripsi assessment. |
| 9 Desember 2026 | Memusatkan alur pada eksplorasi, review, dan perbandingan. Popularitas pasar berada di luar cakupan. | Sumber kreator yang dikonfigurasi hanya mewakili video yang tercakup. |

Riwayat topik sebelum konsep ini belum diberikan. Jika terjadi perubahan, tambahkan tanggal, topik sebelumnya, pemicu, dan dampaknya pada kebutuhan atau alur.
