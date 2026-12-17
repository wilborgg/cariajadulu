# Backlog revisi V3 berbasis survei

Dibuat 10 Desember 2026 WIB. Dokumen ini menilai implikasi desain dari survei TA2 terhadap Prototype V2 (commit `f9818af`), lalu menyusun usulan revisi untuk V3.

> **Catatan wajib**
>
> - Backlog ini **berasal dari survei** (S1–S6, N = 22), bukan dari heuristic evaluation atau usability testing. Jenis bukti setiap item adalah SURVEY-DERIVED.
> - Temuan heuristic evaluation tim akan dicatat terpisah dengan prefix `HE-` di [lembar evaluasi heuristik](heuristic-evaluation.md), lalu digabungkan dengan backlog ini saat menentukan prioritas V3.
> - SRV-01 sampai SRV-04 **dikerjakan di V2.1** (10 Desember 2026) dan menunggu validasi TA6/TA7. SRV-05 dan SRV-06 belum dikerjakan. Lihat [status V2.1](#status-v21).

Sumber angka: [analisis survei TA2](../TA2-data-gathering/analisis.md). Kebutuhan dan requirement: [TA3](../TA3-user-task-analysis/README.md).

## Definisi status

| Status | Arti |
| --- | --- |
| TERPENUHI | V2 sudah menyediakan dukungan yang diminta implikasi, dibuktikan dari kode, screenshot, atau production. |
| SEBAGIAN | Dukungan ada di sebagian halaman atau kondisi, tetapi belum di titik yang disarankan survei. |
| BELUM | Dukungan belum ada di V2. |
| PERLU DIUJI | Keberadaan fitur bisa diperiksa, tetapi apakah pengguna memahaminya hanya bisa dijawab lewat evaluasi TA6 atau TA7. |

Status di bawah menilai keberadaan dan posisi fitur, bukan keberhasilan pengguna. Tidak ada temuan usability yang diklaim di dokumen ini.

## Evaluasi implikasi survei terhadap V2

| ID | Implikasi | Status | Bukti V2 | Aspek yang perlu diuji |
| --- | --- | --- | --- | --- |
| I1 | Search dan filter budget mudah ditemukan | SEBAGIAN | Pencarian ada di hero (`src/components/home/home.tsx:25`) dan header dengan Ctrl/⌘ K (`src/components/layout/header.tsx:45`, `:66–88`), keduanya terlihat di layar pertama. Jalan masuk budget di Beranda ("Cari sesuai budget", `home.tsx:75–77`) baru muncul setelah sekitar 2,41 tinggi layar di desktop dan 3,78 di mobile. Di Explore, "Rentang budget" berada di urutan kedua setelah Merek dan "Budget maksimal (Rp)" di urutan keempat (`src/components/phone/explore.tsx:19–20`, `:45`). Di mobile, form filter berada di balik tombol "Filter" (`explore.tsx:111–113`). | Jalur yang dipilih pengguna dari Beranda untuk tugas budget |
| I2 | Compare mudah diakses | TERPENUHI | Menu Compare (`src/components/layout/navigation.ts:5`), CTA hero "Bandingkan HP" (`home.tsx:28`), tombol Bandingkan di kartu dan Detail (`src/components/phone/actions.tsx:54`), tray "Buka Compare" dengan jumlah terpilih (`actions.tsx:75–84`), dan "Tambah smartphone" di halaman Compare (`src/components/compare/compare.tsx:73–79`). | Tombol Bandingkan di kartu hanya berupa ikon dengan `aria-label`. Pengenalannya diuji di HE (H6) dan CW C3. Ini bukan item SRV karena tidak berasal dari survei. |
| I3 | Smart Finder mudah ditemukan | SEBAGIAN | Smart Finder hanya ada di daftar navigasi (`navigation.ts:6`) yang dipakai header, menu mobile (`header.tsx:91–101`), dan footer (`src/components/layout/footer.tsx:16`). Di production, tautan terlihat di header desktop, tetapi di mobile hanya ada di dalam menu. Konten Beranda tidak memiliki tautan ke Smart Finder (`src/app/page.tsx:12–20`). | Apakah pengguna yang belum punya kandidat menemukan Smart Finder |
| I4 | Chipset dan harga terlihat jelas | SEBAGIAN | Di kartu, harga ditulis tebal (`src/components/phone/card.tsx:18`; 16 px, ketebalan 690). Chipset menjadi butir pertama ringkasan spesifikasi (`card.tsx:41`), tetapi tampil 12,48 px dengan ketebalan 400, sama dengan baterai dan penyimpanan (`card.tsx:40–44`). Di Detail, Chipset menjadi sorotan pertama (`src/app/phones/[slug]/page.tsx:36–37`). Di Compare, baris pertama adalah harga referensi, lalu chipset (`compare.tsx:16–17`, `:105–106`). | Apakah chipset terbaca saat memindai daftar kartu |
| I5 | Informasi sumber dan tanggal harga mudah dipahami | SEBAGIAN | Detail menampilkan "Harga per [tanggal], dapat berubah" beserta tautan sumber, atau "Harga Indonesia belum terverifikasi." bila sumber belum ada (`card.tsx:19–24`, dipanggil dengan `source` di `[slug]/page.tsx:52`). Kartu (`card.tsx:39`) dan baris harga Compare (`compare.tsx:105–106`) tidak menampilkan tanggal maupun sumber. | Apakah pengguna memahami arti tanggal dan sumber harga (PERLU DIUJI) |
| I6 | Review memiliki atribusi kreator dan sumber | TERPENUHI | Kartu video menampilkan kreator, tanggal unggah, jumlah tayangan bila ada, tautan ke YouTube, dan "Kurasi tim · [tanggal]" untuk tautan kurasi (`src/components/home/reviews.tsx:30–34`). Status sumber dan keterangan atribusi tampil di atas dan di bawah daftar (`reviews.tsx:57–59`, `:82–83`). Di production, status saat diperiksa adalah Not Configured, sehingga yang tampil adalah tautan pilihan tim. | Apakah pengguna membedakan daftar kurasi dan data YouTube langsung (CW C4) |
| I7 | Spesifikasi memakai bahasa yang mudah dipahami | BELUM | Label spesifikasi berbahasa Indonesia, misalnya "RAM fisik" dan "Refresh rate (maks.)" (`src/lib/data/labels.ts:36–48`), tetapi istilah seperti chipset, refresh rate, dan IP rating tidak dijelaskan. Pencarian di `src/` tidak menemukan tooltip, glosarium, atau teks penjelasan istilah. Halaman Tentang Data menjelaskan sumber data, bukan istilah. | Istilah mana yang benar-benar menghambat pengguna |

### Pengukuran production

Diperiksa di https://cariajadulu.vercel.app/ pada 10 Desember 2026 WIB memakai browser otomatis (Playwright, kanal Edge) secara read-only. Posisi adalah jarak dari atas halaman dalam px CSS.

| Ukuran | Desktop 1440 × 900 | Mobile 390 × 844 |
| --- | --- | --- |
| Tinggi halaman Beranda | 3170 | 4933 |
| Pencarian di hero | 441 | 279 |
| Bagian Sedang Dibahas Kreator | 660 | 630 |
| Bagian Sorotan Tim | 1428 | 1809 |
| Bagian Cari sesuai budget | 2169 | 3194 |
| Bagian Cari sesuai kebutuhan | 2169 | 3517 |
| Tautan Smart Finder di header | Terlihat | Hanya di dalam menu |
| Tautan Smart Finder di konten Beranda | 0 | 0 |

Status sumber YouTube saat diperiksa: "Not Configured — Koneksi YouTube belum dikonfigurasi. Menampilkan pilihan tim."

Screenshot V2 pendukung: [Beranda desktop](../../screenshots/v2-high-fidelity/desktop-beranda.png), [Beranda mobile](../../screenshots/v2-high-fidelity/mobile-beranda.png), [menu mobile](../../screenshots/v2-high-fidelity/mobile-menu.png), [Explore mobile](../../screenshots/v2-high-fidelity/mobile-explore.png), [Detail](../../screenshots/v2-high-fidelity/desktop-detail.png), [Compare](../../screenshots/v2-high-fidelity/desktop-compare.png), [Smart Finder](../../screenshots/v2-high-fidelity/desktop-finder.png), dan [Trending](../../screenshots/v2-high-fidelity/desktop-trending.png).

## Kandidat yang diperiksa

Setiap kandidat revisi dicocokkan dengan V2 sebelum masuk backlog. Kandidat yang sudah terpenuhi tidak dijadikan item.

| Kandidat | Kondisi V2 | Keputusan |
| --- | --- | --- |
| Search sebagai interaksi utama Beranda | Pencarian sudah menjadi elemen hero dan tersedia di header dengan Ctrl/⌘ K. | Tidak menjadi item. Urutan CTA hero dibahas di SRV-06. |
| Shortcut jelas ke Compare | CTA hero, menu, tombol di kartu, tray, dan Detail sudah tersedia. | Tidak menjadi item (I2 TERPENUHI). |
| Shortcut jelas ke Smart Finder | Hanya menu dan footer. Tidak ada di konten Beranda. | SRV-02 |
| Filter budget mudah diakses | Explore lengkap, tetapi jalan masuk budget di Beranda jauh di bawah. | SRV-01 |
| Chipset lebih menonjol di kartu | Chipset ada, tetapi bobot visualnya sama dengan baterai dan penyimpanan. | SRV-03 |
| Transparansi sumber dan tanggal harga | Lengkap di Detail, tidak ada di kartu dan Compare. | SRV-04 |
| Penjelasan spesifikasi dengan bahasa sederhana | Belum ada. | SRV-05 |
| Posisi Sedang Dibahas Kreator | Bagian kedua Beranda dan CTA utama hero, padahal paling jarang dipilih di S6. | SRV-06, divalidasi sebelum diubah |

## Backlog SRV

Prioritas adalah usulan berdasarkan kekuatan bukti survei dan jarak V2 dari implikasinya. Keputusan akhir diambil tim setelah hasil heuristic evaluation tersedia.

| ID | Bukti survei | Requirement terkait | Komponen UI | Usulan perbaikan | Prinsip HCI | Prioritas dan alasan | Metode validasi | Jenis bukti |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SRV-01 | S6 budget dan spesifikasi 8/22 (36,36%). S3 budget 5/22 (22,73%). S4 harga 5/22 (22,73%). S1 20/22 (90,91%) mencari hanya ketika ingin membeli. | N02, R02, R14, UG1 | Beranda: hero dan bagian "Cari sesuai budget". Explore: urutan form filter. | Tampilkan pilihan rentang budget di dekat pencarian hero. Pertimbangkan menaruh "Rentang budget" sebagai field pertama di Explore. | Recognition rather than recall (H6), flexibility and efficiency (H7), visibility | **Tinggi.** Bukti terkuat di S6, dan jalan masuknya berada 2,41 layar (desktop) dan 3,78 layar (mobile) dari atas. | HE (H6, H7), CW C2, TA7 skenario 2 | SURVEY-DERIVED |
| SRV-02 | S6 Smart Finder 4/22 (18,18%). S3 terlalu banyak pilihan 4/22 (18,18%). | N06, R06, R14 | Beranda: hero atau bagian setelahnya. Header mobile. | Tambahkan jalan masuk Smart Finder di konten Beranda, misalnya ajakan singkat untuk pengguna yang belum punya kandidat. | Visibility, recognition rather than recall (H6), Hick's law | **Sedang.** Bukti sedang, dan responden tidak melihat wujud fiturnya. Di mobile, Smart Finder hanya ada di dalam menu. | HE (H6, H7), CW C5, TA7 skenario 5 | SURVEY-DERIVED |
| SRV-03 | S4 performa atau chipset 9/22 (40,91%), prioritas terbanyak. | N04, R04, UG3 | Kartu HP (`PhoneCard`) | Beri chipset bobot visual lebih tinggi daripada baterai dan penyimpanan, tanpa menghapus butir lain. | Visual hierarchy (Gestalt), aesthetic and minimalist design (H8) | **Sedang.** Bukti kuat, tetapi chipset sudah ada di kartu. Perubahannya hanya penekanan. Detail dan Compare sudah mendahulukan chipset. | HE (H8), CW C3, TA7 skenario 2 dan 3 | SURVEY-DERIVED |
| SRV-04 | S3 kepercayaan review 5/22 (22,73%). S4 harga 5/22 (22,73%). Survei tidak menanyakan sumber harga secara khusus. | N12, R12, R04, UX1 | Kartu HP dan baris "Harga referensi" di Compare | Tampilkan tanggal harga secara ringkas di kartu dan Compare, dengan tautan ke sumber di Detail. | Visibility of system status (H1), help and documentation (H10), trust | **Sedang.** Detail sudah lengkap. Kekurangannya ada di titik perbandingan, tempat keputusan biasanya dibuat. | HE (H1, H10), CW C3, TA7 skenario 3 dengan pertanyaan pasca-tugas | SURVEY-DERIVED |
| SRV-05 | S6 bahasa sederhana 3/22 (13,64%). S3 istilah teknis 2/22 (9,09%), dan keduanya tidak memilih fitur ini di S6. | N13, R13 | Detail (grup spesifikasi) dan Compare | Tambahkan penjelasan singkat untuk beberapa istilah utama, misalnya chipset dan refresh rate, tanpa menyembunyikan nilai teknisnya. | Match between system and real world (H2), help and documentation (H10), progressive disclosure | **Rendah.** Bukti lemah. Cakupan diperluas hanya jika TA6 atau TA7 menemukan istilah yang menghambat. | HE (H2, H10), TA7 pertanyaan pemahaman istilah | SURVEY-DERIVED |
| SRV-06 | S6 dibahas kreator 2/22 (9,09%), opsi paling jarang dipilih. Dari 15 responden dengan skor S5 4–5, hanya 1 yang memilihnya. | N11, R11, R14 | Beranda: CTA utama hero dan urutan bagian | Evaluasi apakah CTA utama hero dan bagian kedua Beranda sebaiknya mengarah ke tugas yang lebih sering dipilih, seperti budget atau Compare. Fitur Sedang Dibahas Kreator tidak dihapus dan prioritas Should tetap. | Aesthetic and minimalist design (H8), Hick's law, user-centered design | **Sedang, validasi dulu.** Survei mengukur fitur paling dibutuhkan, bukan daya tarik bagian ini. Perubahan dilakukan hanya bila HE atau TA7 menunjukkan bagian ini menghambat tugas lain. | HE (H8), CW C1, TA7 skenario 1 dan 2 | SURVEY-DERIVED |

## Status V2.1

Diperbarui 10 Desember 2026 WIB. Pengukuran production dan evaluasi implikasi di atas tetap menggambarkan V2. Status di bawah hanya menyatakan bahwa perubahan sudah dibuat. Belum ada bukti bahwa perubahan ini membantu pengguna.

| ID | Status | Perubahan di V2.1 | File |
| --- | --- | --- | --- |
| SRV-01 | **DIKERJAKAN DI V2.1 — menunggu validasi TA6/TA7** | Label "Atau mulai dari budget" dan grid 3 × 2 berisi enam pilihan budget ringkas ("< Rp2 juta" sampai "> Rp12 juta") di bawah pencarian hero. Setiap pilihan membuka `/explore?budget=<key>`. Di Explore, "Rentang budget" dan "Budget maksimal (Rp)" kini berada di urutan 1–2, lalu Merek dan Kebutuhan (keputusan D-01). | `src/components/home/home.tsx`, `src/lib/data/labels.ts`, `src/components/phone/explore.tsx`, `src/app/globals.css` |
| SRV-02 | **DIKERJAKAN DI V2.1 — menunggu validasi TA6/TA7** | Tombol lebar "Bingung? Coba Smart Finder" di bawah grid budget. Terlihat di layar pertama pada 390 × 844 dan 1440 × 900. | `src/components/home/home.tsx`, `src/app/globals.css` |
| SRV-03 | **DIKERJAKAN DI V2.1 — menunggu validasi TA6/TA7** | Chipset di kartu HP berada di baris sendiri dengan warna teks utama dan ketebalan 620. Baterai dan penyimpanan tetap di baris redup di bawahnya. | `src/components/phone/card.tsx`, `src/app/globals.css` |
| SRV-04 | **DIKERJAKAN DI V2.1 — menunggu validasi TA6/TA7** | Kartu HP dan baris harga Compare menampilkan "Harga per [tanggal]*". Catatan "*Harga dapat berubah sewaktu-waktu." muncul sekali per daftar. HP tanpa sumber harga menampilkan "Harga Indonesia belum terverifikasi." Detail tetap menautkan sumber harga. | `src/components/phone/card.tsx`, `src/components/compare/compare.tsx`, `src/components/phone/explore.tsx`, `src/components/phone/watchlist.tsx`, `src/components/finder/finder.tsx`, `src/components/home/recommendations.tsx` |
| SRV-05 | BELUM | Tidak dikerjakan di V2.1. | — |
| SRV-06 | BELUM · validasi dulu | Tombol utama hero dan posisi "Sedang Dibahas Kreator" sebagai bagian kedua Beranda sengaja tidak diubah. | — |

Tes otomatis untuk SRV-01, SRV-02, dan SRV-04 ada di [`tests/e2e/flows.spec.ts`](../../../tests/e2e/flows.spec.ts). Tes ini memeriksa bahwa fitur bekerja, bukan bahwa pengguna terbantu.

## Status V2.2

Pembaruan 17 Desember 2026 WIB. Revisi ini berasal dari arahan tim dan persetujuan mockup. Status SRV-01 sampai SRV-04 tetap menunggu pengujian dengan peserta. SRV-02 kini memakai panel Coba Smart Finder pada hero, dan tombolnya tetap terlihat penuh di layar pertama pada 390 × 844 (775–819 px) dan 1440 × 900. Alur Compare untuk SRV-04 kini dibuka sebagai jendela dari ikon HP, tray "Bandingkan N HP", atau tombol "Bandingkan HP" di Beranda. Menu Compare dihapus dari navigasi. Tanggal harga dan catatan harga tetap tampil di tabel Compare. SRV-05 dan SRV-06 masih menunggu evaluasi.

[Kit heuristic evaluation](heuristic-evaluation.md) sudah disesuaikan untuk V2.2: objek evaluasi adalah `feat/v2.2-ui` setelah di-merge, tugas Compare memakai dialog, dan pertanyaan tentang Watchlist diganti pertanyaan tentang dialog Compare, pemutar 3D, dan bahasa ID/EN. Jangan gunakan catatan pengujian otomatis sebagai temuan evaluator.

## Langkah berikutnya

1. Setelah `feat/v2.2-ui` (berisi V2.1 dan V2.2) di-merge ke `main`, evaluator E1–E3 menjalankan heuristic evaluation pada production dengan [kit evaluasi](heuristic-evaluation.md) dan mencatat temuan dengan ID `HE-`.
2. Temuan HE dan item SRV digabungkan, lalu diprioritaskan ulang oleh tim.
3. Implementasi V3 dimulai setelah keputusan tim. Hasilnya divalidasi dengan [cognitive walkthrough](cognitive-walkthrough.md) dan task usability testing TA7.
