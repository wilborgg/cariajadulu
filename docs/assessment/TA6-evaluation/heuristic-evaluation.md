# TA6 — Kit heuristic evaluation Nielsen (E1–E3)

**Status: SIAP DIPAKAI · BELUM DILAKUKAN.** Dokumen ini sengaja tidak berisi temuan. Temuan hanya ditulis setelah evaluasi benar-benar dijalankan.

## Ringkasan

| Item | Ketentuan |
| --- | --- |
| Evaluator | Tiga anggota tim dengan kode **E1**, **E2**, dan **E3**. Nama evaluator tidak dicatat di repository. |
| Cara menilai | Setiap evaluator menilai sendiri-sendiri selama **45–60 menit**. Jangan berdiskusi sebelum ketiga lembar terkumpul. |
| Objek | Prototype **V2.2** di https://cariajadulu.my.id setelah branch `feat/v2.2-ui` di-merge ke `main` (isi V2.1 ikut masuk). Catat hash commit `main` yang sedang live. |
| Perangkat | Setiap evaluator memeriksa **mobile** (HP fisik atau viewport 390 px) dan **desktop** (minimal 1280 px). |
| Tugas | Lima tugas inti yang sama dengan skenario TA7 dan cognitive walkthrough C1–C5. |
| Lembar | Salin [`he-lembar-evaluator.csv`](he-lembar-evaluator.csv) menjadi satu lembar per evaluator. |

## Persiapan (sekitar 5 menit)

1. Buka situs di jendela privat agar pilihan Compare, pencarian terakhir, tema, dan bahasa kembali ke keadaan awal.
2. Catat di bagian atas catatan pribadi: kode evaluator, tanggal dan jam WIB, hash commit, perangkat dan browser, ukuran layar, tema, serta status sumber YouTube yang tampil (Connected, Stale, Unavailable, atau Not Configured).
3. Selama sesi, jangan membuka kode, dokumen desain, atau backlog. Kerjakan tugas seperti pengguna yang baru pertama kali datang.

## Lima tugas inti

Jalankan kelima tugas di mobile dan desktop. Urutan perangkat boleh bergantian antarevaluator.

| Tugas | Skenario TA7 / CW | Instruksi | Mulai dari | Selesai jika |
| --- | --- | --- | --- | --- |
| T1 | Skenario 1 · C1 | Temukan satu HP yang sedang dibahas kreator teknologi, lalu buka Detail-nya. | Beranda | Halaman Detail HP terbuka. |
| T2 | Skenario 2 · C2 | Cari HP untuk gaming dengan budget maksimal Rp3 juta. | Beranda | Daftar hasil yang sesuai tampil di Explore. |
| T3 | Skenario 3 · C3 | Pilih dua HP yang berbeda, bandingkan, lalu sebutkan satu perbedaan spesifikasinya. | Explore atau Detail | Compare menampilkan dua HP. |
| T4 | Skenario 4 · C4 | Temukan video ulasan dari GadgetIn. | Beranda | Tautan video GadgetIn ditemukan. |
| T5 | Skenario 5 · C5 | Dengan budget tetap pilihanmu, minta saran HP, lalu jelaskan alasan salah satu hasil. | Beranda | Hasil Smart Finder dan alasannya terbaca. |

Setelah kelima tugas, sisakan sekitar 10 menit untuk menjelajah bagian lain: Rekomendasi di Beranda, galeri 3D di Detail (misalnya iPhone 18 Pro Max), tema gelap, pilihan bahasa ID/EN, Tentang Data, dan Privasi.

## Sepuluh heuristik dan pertanyaan pemeriksaan

| ID | Heuristik | Pertanyaan pemeriksaan |
| --- | --- | --- |
| H1 | Visibility of system status | Apakah filter aktif, jumlah hasil, dan perubahan daftar terlihat setelah memilih budget di Beranda atau Explore? Apakah status sumber YouTube, "Harga per [tanggal]*", dan progres Smart Finder mudah dibaca? Apakah ikon Bandingkan dan tray Compare memberi umpan balik yang jelas? |
| H2 | Match between system and real world | Apakah label budget, kebutuhan, dan kategori Rekomendasi sesuai cara pembeli HP di Indonesia berbicara? Apakah istilah spesifikasi di kartu, Detail, dan Compare dapat dipahami? Apakah urutan informasi di kartu sesuai urutan pertimbangan saat membeli HP? |
| H3 | User control and freedom | Apakah filter bisa dihapus, Compare bisa dikosongkan, Smart Finder bisa dimundurkan, dan pemutar 3D bisa ditutup? Apakah ada jalan keluar yang jelas dari pencarian, menu, filter mobile, dialog Compare, dan pemutar 3D? |
| H4 | Consistency and standards | Apakah tombol, chip, ikon panah, dan label status seragam di semua halaman, di tema terang dan gelap, serta dalam bahasa ID dan EN? Apakah format harga dan tanggal sama di kartu, Compare, dan Detail? |
| H5 | Error prevention | Apakah batas tiga HP di Compare dan validasi budget Smart Finder mencegah keadaan yang membingungkan? Adakah aksi yang mudah tertekan tanpa sengaja, misalnya Kosongkan? |
| H6 | Recognition rather than recall | Apakah budget, kebutuhan, dan HP yang sudah dipilih tetap terlihat tanpa harus diingat? Apakah ikon HP untuk Bandingkan di kartu dapat dikenali sebagai aksi Compare? |
| H7 | Flexibility and efficiency of use | Apakah pencarian (termasuk Ctrl/⌘ K), pilihan budget di hero, dan tautan Compare mempercepat pengguna yang sudah punya tujuan? Apakah tautan filter dan Compare dapat dibagikan? |
| H8 | Aesthetic and minimalist design | Apakah layar pertama Beranda menjadi terlalu padat dengan pilihan budget dan panel Smart Finder? Apakah kartu dan bagian Rekomendasi mendahulukan informasi yang paling dibutuhkan? |
| H9 | Help users recognize, diagnose, and recover from errors | Apakah hasil kosong, harga yang belum tersedia, dan sumber YouTube yang tidak terhubung dijelaskan bersama langkah pemulihannya? |
| H10 | Help and documentation | Apakah sumber harga, sumber spesifikasi, sumber Rekomendasi, kredit foto, dan kredit model 3D mudah ditemukan saat dibutuhkan? Apakah Tentang Data dan Privasi menjawab pertanyaan tentang data? |

## Skala severity

| Nilai | Arti |
| --- | --- |
| 0 | Bukan masalah usability. |
| 1 | Masalah kosmetik. Diperbaiki bila ada waktu. |
| 2 | Masalah minor. Prioritas rendah. |
| 3 | Masalah major. Penting diperbaiki, prioritas tinggi. |
| 4 | Masalah katastrofik. Wajib diperbaiki sebelum versi berikutnya dirilis. |

Pertimbangkan tiga faktor saat memberi nilai: seberapa sering masalah muncul, seberapa besar dampaknya pada tugas, dan apakah pengguna terus terganggu setelah mengetahuinya.

## Lembar individu

Gunakan [`he-lembar-evaluator.csv`](he-lembar-evaluator.csv). Kolomnya:

| Kolom | Isi |
| --- | --- |
| `id` | `HE-` + kode evaluator + nomor urut, misalnya `HE-E1-01`, `HE-E1-02`, `HE-E2-01`. |
| `halaman_komponen` | Halaman dan komponen, misalnya "Beranda · pilihan budget" atau "Compare · baris harga". |
| `heuristik` | Satu atau lebih dari H1–H10, dipisah titik koma. |
| `deskripsi` | Masalah yang terlihat dan dampaknya pada tugas. |
| `langkah_reproduksi` | Kondisi awal dan langkah sampai masalah muncul, termasuk perangkat dan tema. |
| `bukti` | Nama file screenshot atau catatan. Jangan simpan bukti yang memuat data pribadi di repository. |
| `severity` | 0–4 menurut skala di atas. |
| `usulan_perbaikan` | Usulan perubahan. Tidak wajib diisi. |

Satu baris untuk satu masalah. Jika masalah yang sama muncul di beberapa halaman, tulis sebagai satu baris dan sebutkan semua lokasinya.

## Prosedur penggabungan

1. Kumpulkan lembar E1, E2, dan E3 setelah ketiganya selesai.
2. Kelompokkan baris yang menggambarkan masalah yang sama, yaitu lokasi dan penyebabnya sama.
3. Beri setiap kelompok ID gabungan berurutan: `HE-01`, `HE-02`, dan seterusnya. Simpan rujukan ke ID individunya.
4. Catat evaluator yang menemukan masalah itu, misalnya "E1, E3". **Frekuensi** adalah jumlah evaluator yang menemukannya (1–3).
5. Setiap evaluator memberi severity secara mandiri untuk **semua** masalah gabungan, termasuk yang tidak ia temukan sendiri. **Severity rata-rata** adalah rata-rata ketiga nilai itu, ditulis dengan koma desimal, misalnya 2,67.
6. Tentukan prioritas:
   - **Prioritas 1:** severity rata-rata 3,00 atau lebih.
   - **Prioritas 2:** severity rata-rata 2,00–2,99, atau severity rata-rata 1,00–1,99 yang ditemukan ketiga evaluator.
   - **Prioritas 3:** selain di atas.
   - Dalam prioritas yang sama, urutkan dari severity rata-rata tertinggi, lalu frekuensi tertinggi.
7. Kaitkan setiap masalah dengan item [backlog SRV](backlog-revisi-v3.md) bila relevan, lalu tim memutuskan cakupan Prototype V3.

## Tabel gabungan

**PENDING — belum dilakukan.**

| ID gabungan | ID individu | Halaman/komponen | Heuristik | Deskripsi gabungan | Ditemukan oleh | Frekuensi | Severity E1 | Severity E2 | Severity E3 | Rata-rata | Prioritas | Usulan perbaikan | Terkait SRV |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — | — | — | — | — | — |

## Keterbatasan

- **Bias keakraban.** E1–E3 adalah anggota tim yang ikut merancang dan membangun prototipe. Mereka sudah mengenal alur, label, dan letak fitur, sehingga hambatan bagi pengguna yang baru pertama kali datang bisa terlewat. Untuk mengurangi bias ini, setiap evaluator memakai jendela privat, tidak membuka kode atau dokumen desain selama sesi, mencatat setiap keraguan sekecil apa pun, dan berpegang pada pertanyaan pemeriksaan di atas. Temuan tetap perlu dikonfirmasi lewat TA7 dengan peserta di luar tim.
- **Jumlah evaluator.** Tiga evaluator biasanya menemukan sebagian besar masalah, tetapi tidak semuanya.
- **Bukan pengujian pengguna.** Heuristic evaluation menilai antarmuka berdasarkan prinsip, bukan perilaku pengguna nyata.
- **Kondisi production dapat berubah.** Status sumber YouTube dan harga dapat berbeda antarsesi. Catat kondisi yang tampil pada saat evaluasi.
- **Foto produk sementara.** Foto dari GSMArena dipakai untuk keperluan tugas dan akan dihapus setelah penilaian. Temuan tentang foto berlaku untuk tampilan saat evaluasi.

[Heuristik Nielsen](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Panduan heuristic evaluation](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/) · [Severity rating](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/) · [Cognitive walkthrough](cognitive-walkthrough.md)
