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

## Prompt ilustrasi hero

> Use case: product-mockup. A premium high-technology editorial homepage hero image, rectangular wide 3:2 composition, no text, no icons, no logo, no visible real brand or identifiable model. Two original generic unbranded smartphones float diagonally together, one close front (electric indigo and ice-blue sculptural wave wallpaper, fine graphite bezel), one back facing above and right (matte dark titanium, understated paired circular lenses, distinct generic silhouette). Rotate both about 20 degrees so the phones form an elegant intersecting diagonal. Occupy most of the center-right of the frame, show full devices with comfortable room around every edge. Deep neutral black graphite continuous background (#0b0b11), a faint low violet orbital edge light and subtle studio spotlight, polished photographic realism, restrained indigo tones, strong separation from dark background, no marketing copy, no hands, no other objects, no recognizable real-world industrial design. Designed to crop inside an editorial hero panel.
