# Hierarchical Task Analysis

Bagian dari [TA3](README.md). Pembaruan 10 Desember 2026 WIB. Langkah mengikuti alur Prototype V2 yang berjalan di production. Setiap tugas diberi label bukti dari need terkait. Notasi rencana: `→` berarti berurutan, dan *jika* menandai percabangan.

| HTA | Tugas | Need | Label dan bukti |
| --- | --- | --- | --- |
| 1 | Menemukan HP yang sedang dibahas kreator | N11 | PROVISIONAL · S6 2/22 (9,09%) |
| 2 | Mencari HP sesuai budget | N02 | SURVEY-SUPPORTED · S6 8/22 (36,36%), S3 5/22 (22,73%) |
| 3 | Menemukan review kreator | N03 | SURVEY-SUPPORTED · S2 YouTube 17/22 (77,27%), S5 skor 4–5 15/22 (68,18%) |
| 4 | Membandingkan HP | N05 | SURVEY-SUPPORTED · S6 5/22 (22,73%), S3 6/22 (27,27%) |
| 5 | Mendapat rekomendasi | N06 | SURVEY-SUPPORTED · S6 4/22 (18,18%), S3 4/22 (18,18%) |
| 6 | Menyimpan HP | N07 | TEAM-DECISION · tidak diukur survei |

Validasi lanjutan untuk semua tugas: cognitive walkthrough C1–C5 (TA6) dan skenario usability testing (TA7).

## HTA 1 · Menemukan HP yang sedang dibahas kreator

0. Menemukan HP yang sedang dibahas kreator
   1. Buka daftar ulasan
      1. Dari Beranda, pilih "Lihat yang Sedang Dibahas", atau gulir ke bagian Sedang Dibahas Kreator
      2. Atau buka Trending dari navigasi
   2. Sesuaikan daftar
      1. Pilih periode 7 atau 30 hari (sejak V2.1 disembunyikan saat status Not Configured atau Unavailable, dengan keterangan di baris status sumber)
      2. Pilih kreator di Trending
   3. Baca kartu video: kreator, tanggal, judul, dan nama HP terkait
   4. Pilih nama HP di kartu, atau di daftar "HP dalam ulasan ini" pada Trending, untuk membuka Detail

Rencana 0: 1 → 2 (opsional) → 3 → 4. *Jika* daftar kosong, pilih "Lihat periode 30 hari". Tombol ini juga mengembalikan pilihan ke semua kreator. *Jika* kartu tidak menautkan HP, lanjut ke pencarian (HTA 2 atau pencarian global).

Catatan survei: kebutuhan ini paling jarang dipilih di S6. Posisi bagiannya di Beranda dievaluasi di [SRV-06](../TA6-evaluation/backlog-revisi-v3.md).

## HTA 2 · Mencari HP sesuai budget

0. Mencari HP sesuai budget
   1. Masuk ke katalog
      1. Dari Beranda, pilih rentang di bagian "Cari sesuai budget"
      2. Atau buka Explore dari navigasi
   2. Tetapkan batas harga
      1. Pilih "Rentang budget" atau isi "Budget maksimal (Rp)"
      2. Pilih kebutuhan, misalnya Gaming, dan buka "Filter spesifikasi" bila perlu
      3. Tekan "Terapkan filter". Di HP, buka panel "Filter" terlebih dahulu.
   3. Periksa hasil
      1. Baca chip filter aktif dan jumlah hasil
      2. Ubah urutan, misalnya "Harga terendah"
   4. Buka Detail kandidat

Rencana 0: 1 → 2 → 3 → 4. Rencana 2: 2.1 → 2.2 (opsional) → 2.3. *Jika* hasil kosong, hapus salah satu chip atau pilih "Reset filter", lalu ulangi 2.

Catatan survei: kebutuhan dengan bukti terkuat di S6. Jalan masuk budget di Beranda berada jauh di bawah ([SRV-01](../TA6-evaluation/backlog-revisi-v3.md)).

## HTA 3 · Menemukan review kreator

0. Menemukan review kreator untuk HP tertentu
   1. Temukan HP lewat pencarian global (Ctrl/⌘ K) atau Explore
   2. Di Detail, buka bagian "Review terkait"
   3. Periksa kreator, tanggal unggah, dan label sumber (YouTube atau kurasi tim)
   4. Buka video asli di YouTube

Rencana 0: 1 → 2 → 3 → 4. *Jika* Detail tidak memiliki review, buka Trending dan pilih kreator (HTA 1.2.2).

## HTA 4 · Membandingkan HP

0. Membandingkan dua atau tiga HP
   1. Kumpulkan kandidat
      1. Tekan tombol Bandingkan di kartu atau Detail, atau
      2. Di halaman Compare, pilih dari "Tambah smartphone" lalu "Tambah"
   2. Buka Compare dari tray "Buka Compare" atau navigasi
   3. Baca tabel: harga referensi, chipset, lalu baris spesifikasi lain
   4. Aktifkan "Tampilkan perbedaan saja" bila perlu
   5. Hapus atau ganti kandidat
   6. Salin tautan untuk dibagikan (opsional)

Rencana 0: 1 → 2 → 3 → 4 (opsional) → 5 (bila perlu) → 6 (opsional). *Jika* sudah ada tiga kandidat, hapus satu sebelum menambah. Sistem memberi feedback batas tiga HP.

Catatan V2.2: Compare tidak lagi punya halaman dan menu sendiri. Compare dibuka sebagai jendela dari tombol "Bandingkan N HP" di tray, tombol "Bandingkan HP" di Beranda, atau tautan bagikan. Form "Tambah smartphone" ada di dalam jendela selama pilihan belum tiga.

## HTA 5 · Mendapat rekomendasi

0. Mendapat rekomendasi dari Smart Finder
   1. Buka Smart Finder dari navigasi
   2. Langkah 1: pilih atau isi budget maksimal
   3. Langkah 2: pilih kebutuhan utama
   4. Langkah 3: pilih merek, penyimpanan, dan prioritas tambahan (opsional)
   5. Baca hasil dan alasannya
   6. Buka Detail, tambahkan ke Compare, atau pilih "Ubah pilihan"

Rencana 0: 1 → 2 → 3 → 4 → 5 → 6. *Jika* hasil kosong, pilih "Ubah budget" dan ulangi 2. "Kembali" dan "Reset" tersedia di setiap langkah setelah langkah pertama.

Catatan survei: di V2, Smart Finder hanya dapat dibuka dari navigasi dan footer ([SRV-02](../TA6-evaluation/backlog-revisi-v3.md)).

## HTA 6 · Menyimpan HP

0. Menyimpan HP untuk ditinjau lagi
   1. Tekan Simpan di kartu atau Detail, lalu periksa notifikasi
   2. Buka Watchlist dari navigasi
   3. Tinjau daftar atau lanjutkan ke Compare
   4. Hapus HP yang tidak diperlukan

Rencana 0: 1 → 2 → 3 → 4 (opsional). *Jika* salah menghapus, pilih "Urungkan" pada notifikasi. Watchlist hanya tersimpan di browser yang sama.

Catatan V2.2: Watchlist dihapus atas keputusan tim (17 Desember 2026), jadi HTA 6 hanya berlaku sampai V2.1. Di V2.2, pilihan Compare (maksimal tiga HP) tetap tersimpan di browser.
