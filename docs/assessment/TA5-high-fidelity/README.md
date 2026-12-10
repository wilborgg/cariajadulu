# TA5 — Prototype V2 Initial High Fidelity

BINUS University · COMP6800001 Human and Computer Interaction · 2026–2027 Semester 1

Prototype V2 mengimplementasikan alur dari wireframe V1 sebagai website Next.js responsif. Target tugas dan kebutuhan pengguna V2 dirancang sebagai **PROVISIONAL**. Survei [TA2](../TA2-data-gathering/README.md) (kuesioner online, 22 respons, 9 Desember 2026) kemudian memvalidasi sebagian requirement V2 dan menjadi masukan V3, tetapi bukan dasar desain V2. [Requirements traceability](../../REQUIREMENTS_TRACEABILITY.md)

## Analisis referensi visual

Pada saat implementasi, folder `references/ui/` dan lampiran Fase 2 tidak memuat file gambar. Analisis berikut menggunakan deskripsi A–D pada brief Fase 2.

| Arahan | Unsur yang diterapkan | Hasil dalam V2 |
| --- | --- | --- |
| A · Premium smartphone product showcase | Editorial type, hero gelap, pencahayaan yang fokus, dan citra ponsel besar | Beranda memakai headline kuat dan ilustrasi editorial yang menyisakan ruang untuk pencarian dan CTA. Foto besar berada sejajar dengan informasi produk pada layar lebar. |
| B · Modern technology discovery | Featured story, daftar ringkas, kelompok informasi, dan whitespace | Ulasan utama dan tiga ulasan ringkas berada dalam satu blok. Browse berdasarkan budget dan kebutuhan mendapat komposisi yang bisa dipindai setelah Sorotan Tim. |
| C · Smartphone comparison | Struktur tabel, citra di kepala kolom, dan perbedaan objektif | Label spesifikasi terjaga saat tabel digeser. Sel yang diketahui berbeda diberi latar berbeda. Kontrol tambah dan hapus mendampingi pilihan. |
| D · Immersive product detail | Media besar, informasi utama, galeri, dan progressive disclosure | Pengguna melihat identitas, harga, dan aksi utama lalu menjelajahi tampak ilustrasi, spesifikasi, review, dan perangkat serupa. |

Preferensi merek, perangkat dan citra dirangkum di [Design system](../../DESIGN_SYSTEM.md). [Aset hero](../../../public/images/hero-editorial.webp) dibuat dengan tool ImageGen bawaan sebagai ilustrasi editorial tanpa merek.

## Perkembangan dari V1

| Alur | Prototype V1 | Prototype V2 | Dasar HCI |
| --- | --- | --- | --- |
| Berangkat dari nama HP | Input sederhana dengan contoh | Pencarian global dan hero, saran alias, pilihan keyboard, dan riwayat di browser | Visibility, recognition, dan efficiency |
| Menjelajahi ulasan | Judul dan filter video simulasi | Kreator yang dikonfigurasi, tautan kurasi, status API, filter periode dan tayangan saat terhubung | Feedback, trust, dan sumber terlihat |
| Mempersempit pilihan | Budget dan kebutuhan pada daftar kecil | Katalog 30 HP, sidebar/sheet, filter spesifikasi, chip aktif, reset, dan URL yang dapat dibagikan | Hick, progressive disclosure, dan user control |
| Memahami detail | Placeholder satu tampak dan data contoh | Galeri netral, harga dengan sumber dan tanggal, kelompok spesifikasi, review yang cocok, dan HP serupa | Hierarki informasi, affordance, dan utility |
| Membandingkan | Tabel simulasi dengan batas tiga | Pilihan tersimpan, tautan berbagi, tabel dengan penanda perbedaan, dan area scroll tersendiri | Constraints, feedback, dan safety |
| Menemukan panduan | Wizard contoh | Wizard tiga tahap dengan scoring deterministik dan alasan dari data yang tersedia | Mapping, learnability, dan kontrol pengguna |
| Menyimpan HP | Daftar sesi | Daftar lokal yang bertahan setelah reload, quick compare, dan Urungkan | Feedback, reversibility, dan memorability |

[Lihat Prototype V1 dan bukti desain sebelumnya](../../../prototypes/v1-low-fidelity/README.md)

## Interaction styles per tugas

| Tugas | Interaction style | Alasan |
| --- | --- | --- |
| Mencari HP | Search-based interaction dan autocomplete | Nama dan alias bisa dikenali dari saran, dan shortcut memperpendek akses. |
| Menyaring katalog | Menu selection dan form fill-in | Pengguna dapat memasukkan batas harga, memilih kelompok spesifikasi, dan meninjau kriteria aktif. |
| Menemukan ulasan | Exploring dan menu selection | Kartu memberi konteks kreator dan waktu, dengan filter dan status sumber. |
| Membuka spesifikasi | Exploring dan progressive disclosure | Kelompok rincian dapat dibuka sesuai kebutuhan, dengan empat ringkasan utama. |
| Membandingkan HP | Direct manipulation | Tambah dan hapus mengubah daftar kandidat serta memberi umpan balik batas tiga. |
| Mendapat rekomendasi | Guided interaction | Pengguna menentukan anggaran, kegunaan, dan prioritas, serta dapat kembali mengedit. |
| Menyimpan HP | Direct manipulation dan responding | Kontrol simpan menunjukkan status, dan pengguna dapat merespons penghapusan dengan Urungkan. |

## Bukti layar

Microsoft Edge, 1440 px desktop dan 390 px mobile, dengan kondisi `Not Configured` dan tautan kurasi.

| Halaman | Desktop | Mobile |
| --- | --- | --- |
| Beranda · gelap | [1440 px](../../screenshots/v2-high-fidelity/desktop-beranda.png) | [390 px](../../screenshots/v2-high-fidelity/mobile-beranda.png) |
| Beranda · terang | [1440 px](../../screenshots/v2-high-fidelity/desktop-beranda-terang.png) | [390 px](../../screenshots/v2-high-fidelity/mobile-beranda-terang.png) |
| Trending | [1440 px](../../screenshots/v2-high-fidelity/desktop-trending.png) | [390 px](../../screenshots/v2-high-fidelity/mobile-trending.png) |
| Explore | [1440 px](../../screenshots/v2-high-fidelity/desktop-explore.png) | [390 px](../../screenshots/v2-high-fidelity/mobile-explore.png) |
| Detail | [1440 px](../../screenshots/v2-high-fidelity/desktop-detail.png) | [390 px](../../screenshots/v2-high-fidelity/mobile-detail.png) |
| Compare | [1440 px](../../screenshots/v2-high-fidelity/desktop-compare.png) | [390 px](../../screenshots/v2-high-fidelity/mobile-compare.png) |
| Smart Finder | [1440 px](../../screenshots/v2-high-fidelity/desktop-finder.png) | [390 px](../../screenshots/v2-high-fidelity/mobile-finder.png) |
| Watchlist | [1440 px](../../screenshots/v2-high-fidelity/desktop-watchlist.png) | [390 px](../../screenshots/v2-high-fidelity/mobile-watchlist.png) |
| Menu mobile | — | [390 px](../../screenshots/v2-high-fidelity/mobile-menu.png) |

## Penyempurnaan dari pemeriksaan browser

| Temuan saat implementasi | Perubahan V2 | Bukti pemeriksaan ulang |
| --- | --- | --- |
| Pada 390 px, bingkai hero memotong perangkat dan kontrol periode nonaktif mendorong thumbnail pertama ke bawah. | Tinggi bingkai mobile dipadatkan, perangkat ditampilkan utuh, dan Beranda memakai baris status sederhana saat memakai kurasi. Kontrol periode dan urutan live tetap tersedia saat API terhubung. | [Beranda 390 px](../../screenshots/v2-high-fidelity/mobile-beranda.png) |
| Pada Compare mobile, label spesifikasi dan kolom pertama menyisakan bagian kecil dari HP kedua. | Kolom label tetap dan kolom perangkat dipersempit. Angka harga tetap utuh pada satu baris. Tabel masih bisa digeser untuk melihat kandidat ketiga. | [Compare 390 px](../../screenshots/v2-high-fidelity/mobile-compare.png) |
| Tes browser gagal menemukan label “Kreator” secara persis meski kontrol terlihat. | Label Kreator dan Urutkan dihubungkan dengan ID masing-masing kontrol. | [Skenario Trending](../../../tests/e2e/flows.spec.ts) |

Perubahan di atas berasal dari QA implementasi. Penilaian formal manusia dijadwalkan pada Fase 3. [Hasil pemeriksaan](../../../PROJECT_STATUS.md)

## V2.1 · Polesan dan SRV-01 sampai SRV-04

Dikerjakan 10 Desember 2026 WIB di branch `feat/v2.1-polish`, tanpa tag. V2.1 bukan Prototype V3. Item SRV berasal dari survei TA2 (SURVEY-SUPPORTED). Item P, I, dan D berasal dari audit tampilan tim pada V2 (TEAM-DECISION) dan bukan temuan heuristic evaluation atau usability testing. Semua perubahan belum divalidasi pengguna.

### Perubahan berbasis survei

| ID | Bukti survei | Perubahan |
| --- | --- | --- |
| SRV-01 | S6 budget dan spesifikasi 8/22 (36,36%). S3 budget 5/22 (22,73%). S4 harga 5/22 (22,73%). | Grid 3 × 2 pilihan budget di bawah pencarian hero yang membuka Explore terfilter. Di Explore, kedua kontrol budget berada di urutan 1–2 (D-01). |
| SRV-02 | S6 Smart Finder 4/22 (18,18%). S3 terlalu banyak pilihan 4/22 (18,18%). | Tombol lebar "Bingung? Coba Smart Finder" di bawah grid budget. |
| SRV-03 | S4 performa atau chipset 9/22 (40,91%). | Chipset di baris sendiri pada kartu HP, dengan warna teks utama dan lebih tebal. |
| SRV-04 | S3 kepercayaan 5/22 (22,73%). S4 harga 5/22 (22,73%). Survei tidak menanyakan sumber atau tanggal harga secara khusus. | "Harga per [tanggal]*" di kartu dan baris harga Compare, dengan catatan "*Harga dapat berubah sewaktu-waktu." sekali per daftar. |

Tombol utama hero dan posisi "Sedang Dibahas Kreator" sebagai bagian kedua Beranda tidak diubah (SRV-06 belum dikerjakan). Penjelasan istilah spesifikasi (SRV-05) juga belum dikerjakan.

### Perubahan keputusan tim

| ID | Kondisi V2 | Perubahan V2.1 |
| --- | --- | --- |
| P-01 | Toast menutupi tombol "Buka Compare" di tray. | Toast naik di atas tray selama tray tampil. |
| P-02 | Kolom Compare desktop tidak sama lebar. | Tabel memakai lebar kolom tetap sehingga kolom HP sama lebar. |
| P-03 | "Harga belum tersedia" ditulis setebal harga asli. | Teks harga kosong ditulis redup dan lebih kecil. |
| P-04 | Kontrol periode Trending tampak bisa dipakai saat YouTube belum terhubung. | Kontrol periode disembunyikan saat status fallback, dan alasannya ditulis di baris status sumber. |
| P-05 | Ikon panah serong dipakai juga untuk navigasi internal. | Navigasi internal memakai panah kanan. Panah serong hanya untuk tautan eksternal. |
| P-06 | Judul halaman alat lebih besar dari headline Beranda. | Skala judul halaman alat diperkecil. |
| P-07 | Progress bar Smart Finder memakai warna bawaan browser. | Bilah progres memakai token tema dan tetap terbaca sebagai progressbar. |
| P-08 | Pita samping pada ilustrasi hero mobile. | Latar bingkai hero mobile disamakan dengan ilustrasi. |
| P-09 | Tombol ghost yang berdiri sendiri menjorok dari tepi konten. | Teks tombol ghost sejajar dengan tepi konten. |
| P-10 | Heading Trending melompat dari h1 ke h3. | Ditambahkan h2 "Daftar ulasan" yang hanya terbaca pembaca layar. |
| I-01 | Tray Compare muncul tiba-tiba. | Tray masuk dan keluar dengan geser-pudar. Ikon tombol Compare dan Simpan berganti dengan animasi singkat. |
| I-02 | Hasil Explore berganti tanpa transisi. | Kartu masuk bertahap setelah filter berubah, dan chip filter aktif beranimasi. |
| I-03 | Pergantian langkah Smart Finder tanpa transisi. | Judul dan isi langkah masuk dengan geser-pudar sesuai arah, dan bilah progres beranimasi. |
| D-01 | "Rentang budget" di urutan kedua dan "Budget maksimal" di urutan keempat. | Keduanya di urutan 1–2, lalu Merek dan Kebutuhan. |
| Tema | Gelap sebagai default. | Terang sebagai default. Tema gelap tetap bisa dipilih dan disimpan. |
| Katalog | 30 HP dari 15 merek. | 75 HP dari 20 merek. Data HP tambahan hanya dari situs atau toko resmi. Nilai yang tidak tertulis di sumber resmi dibiarkan kosong. |
| Rekomendasi | Bagian Sorotan Tim. | Bagian Rekomendasi dari video GadgetIn "Rekomendasi HP TERBAIK buat OKTOBER 2026!", dikelompokkan ke dua belas kategori harga video. Harga yang tampil adalah harga resmi katalog. |
| Model 3D | Belum ada. | Halaman `/phones/apple-iphone-18-pro-max/3d` dengan model komunitas Sketchfab (Ranguel, CC BY 4.0) yang baru dimuat setelah tombol ditekan. |
| Foto produk | Ilustrasi netral di semua HP. | Foto GSMArena sementara untuk keperluan tugas, dimuat langsung dari server GSMArena dan tidak disimpan di repository. |

Motion mengikuti preferensi reduced motion. Animasi tidak diputar saat halaman pertama dimuat.

### Sebelum dan sesudah

V2 diambil dengan tema gelap sebagai default. V2.1 diambil dengan tema terang sebagai default, ditambah Beranda gelap. Semua screenshot memakai build produksi lokal tanpa API key, sehingga status sumber YouTube adalah `Not Configured`. Di screenshot V2.1, foto GSMArena diganti ilustrasi netral agar foto pihak ketiga tidak tersimpan di repository. Label "Foto: GSMArena" tetap terlihat seperti di antarmuka asli. Ukuran viewport V2.1 adalah 1440 × 900 dan 390 × 844, diambil satu halaman penuh.

| Halaman | V2 desktop | V2.1 desktop | V2 mobile | V2.1 mobile |
| --- | --- | --- | --- | --- |
| Beranda | [V2](../../screenshots/v2-high-fidelity/desktop-beranda.png) | [V2.1](../../screenshots/v2.1-polish/desktop-beranda.png) · [gelap](../../screenshots/v2.1-polish/desktop-beranda-gelap.png) | [V2](../../screenshots/v2-high-fidelity/mobile-beranda.png) | [V2.1](../../screenshots/v2.1-polish/mobile-beranda.png) · [gelap](../../screenshots/v2.1-polish/mobile-beranda-gelap.png) |
| Explore | [V2](../../screenshots/v2-high-fidelity/desktop-explore.png) | [V2.1](../../screenshots/v2.1-polish/desktop-explore.png) | [V2](../../screenshots/v2-high-fidelity/mobile-explore.png) | [V2.1](../../screenshots/v2.1-polish/mobile-explore.png) |
| Detail | [V2](../../screenshots/v2-high-fidelity/desktop-detail.png) | [V2.1](../../screenshots/v2.1-polish/desktop-detail.png) | [V2](../../screenshots/v2-high-fidelity/mobile-detail.png) | [V2.1](../../screenshots/v2.1-polish/mobile-detail.png) |
| Compare | [V2](../../screenshots/v2-high-fidelity/desktop-compare.png) | [V2.1](../../screenshots/v2.1-polish/desktop-compare.png) | [V2](../../screenshots/v2-high-fidelity/mobile-compare.png) | [V2.1](../../screenshots/v2.1-polish/mobile-compare.png) |

Validasi berikutnya: heuristic evaluation oleh E1–E3 pada production setelah merge ([kit evaluasi](../TA6-evaluation/heuristic-evaluation.md)), lalu cognitive walkthrough dan TA7.

## Prompt ilustrasi hero

> Use case: product-mockup. A premium high-technology editorial homepage hero image, rectangular wide 3:2 composition, no text, no icons, no logo, no visible real brand or identifiable model. Two original generic unbranded smartphones float diagonally together, one close front (electric indigo and ice-blue sculptural wave wallpaper, fine graphite bezel), one back facing above and right (matte dark titanium, understated paired circular lenses, distinct generic silhouette). Rotate both about 20 degrees so the phones form an elegant intersecting diagonal. Occupy most of the center-right of the frame, show full devices with comfortable room around every edge. Deep neutral black graphite continuous background (#0b0b11), a faint low violet orbital edge light and subtle studio spotlight, polished photographic realism, restrained indigo tones, strong separation from dark background, no marketing copy, no hands, no other objects, no recognizable real-world industrial design. Designed to crop inside an editorial hero panel.
