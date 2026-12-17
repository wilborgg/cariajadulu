# Ketertelusuran kebutuhan pengguna

Pembaruan 10 Desember 2026 WIB. Alur ketertelusuran: **Bukti survei → User need → Requirement → Komponen UI → Prinsip HCI → Evaluasi yang diusulkan**.

- Bukti survei memakai ID S1–S6 dari [kuesioner aktual TA2](assessment/TA2-data-gathering/kuesioner.md) (N = 22). Angka lengkap ada di [analisis survei](assessment/TA2-data-gathering/analisis.md).
- Requirement yang tidak diukur survei ditulis "tidak diukur survei".
- Label SURVEY-SUPPORTED, TEAM-DECISION, dan PROVISIONAL mengikuti definisi di [TA3](assessment/TA3-user-task-analysis/README.md#label-bukti).
- Survei diisi pada 9 Desember 2026, bersamaan dengan penyelesaian V2. Survei memvalidasi sebagian requirement V2 dan menjadi masukan V3, tetapi bukan dasar desain V1 atau V2.
- Kode Q01–Q15 dan W01–W09 adalah **instrumen rencana** yang tidak disebar. Kode tersebut hanya muncul di tabel riwayat V1.
- Komponen yang berubah di V2.1 (10 Desember 2026) ditandai "V2.1:". Perubahan tersebut belum divalidasi lewat TA6 atau TA7.

## Alur berbasis survei

| Bukti survei | User need | Requirement | Komponen UI (V2) | Prinsip HCI | Evaluasi yang diusulkan |
| --- | --- | --- | --- | --- | --- |
| S6 budget dan spesifikasi 8/22 (36,36%). S3 budget 5/22 (22,73%). S4 harga 5/22 (22,73%). | N02 | R02 · SURVEY-SUPPORTED | Form filter Explore, chip filter aktif, bagian "Cari sesuai budget" di Beranda. V2.1: pilihan budget di bawah pencarian hero dan filter budget di urutan 1–2 Explore (SRV-01). | Visibility, user control, Hick | CW C2, TA7 skenario 2, HE H6 dan H7. Backlog [SRV-01](assessment/TA6-evaluation/backlog-revisi-v3.md#backlog-srv). |
| S2 YouTube 17/22 (77,27%). S5 skor 4–5 15/22 (68,18%). | N03 | R03 · SURVEY-SUPPORTED | ReviewShelf, kartu video, bagian "Review terkait" di Detail | Visibility, match with real world, trust | CW C4, TA7 skenario 4 |
| S4 performa atau chipset 9/22 (40,91%). S4 harga 5/22 (22,73%). | N04 | R04 dan UG3 · SURVEY-SUPPORTED | Kartu HP, sorotan Detail, harga referensi, baris Compare. V2.1: chipset di baris sendiri pada kartu (SRV-03). | Progressive disclosure, visual hierarchy | HE H1, H2, dan H8, TA7 skenario 2 dan 3. Backlog [SRV-03](assessment/TA6-evaluation/backlog-revisi-v3.md#backlog-srv). |
| S6 Compare 5/22 (22,73%). S3 membandingkan spesifikasi 6/22 (27,27%). | N05 | R05 · SURVEY-SUPPORTED | Halaman Compare, tray Compare, tombol Bandingkan | Constraints, feedback | CW C3, TA7 skenario 3 |
| S6 Smart Finder 4/22 (18,18%). S3 terlalu banyak pilihan 4/22 (18,18%). | N06 | R06 · SURVEY-SUPPORTED | Smart Finder tiga langkah dan alasan hasil. V2.1: tombol "Bingung? Coba Smart Finder" di hero Beranda (SRV-02). | Guided interaction, mapping, user control | CW C5, TA7 skenario 5. Backlog [SRV-02](assessment/TA6-evaluation/backlog-revisi-v3.md#backlog-srv). |
| S6 dibahas kreator 2/22 (9,09%). | N11 | R11 · PROVISIONAL | Bagian Sedang Dibahas Kreator dan halaman Trending | Visibility, aesthetic and minimalist design | CW C1, TA7 skenario 1. Backlog [SRV-06](assessment/TA6-evaluation/backlog-revisi-v3.md#backlog-srv). |
| S3 kepercayaan review 5/22 (22,73%). | N12 | R12 dan UX1 · SURVEY-SUPPORTED (sebagian) | Harga dengan tanggal dan sumber di Detail, sumber spesifikasi, status sumber video. V2.1: "Harga per [tanggal]*" di kartu dan baris harga Compare (SRV-04). Survei tidak menanyakan sumber atau tanggal harga secara khusus. | Visibility of system status, help and documentation, trust | HE H1 dan H10, TA7 pertanyaan pasca-tugas. Backlog [SRV-04](assessment/TA6-evaluation/backlog-revisi-v3.md#backlog-srv). |
| S6 bahasa sederhana 3/22 (13,64%). S3 istilah teknis 2/22 (9,09%). | N13 | R13 · PROVISIONAL | Label spesifikasi di Detail dan Compare. Penjelasan istilah belum ada. | Match between system and real world | HE H2 dan H10, TA7 pertanyaan pemahaman istilah. Backlog [SRV-05](assessment/TA6-evaluation/backlog-revisi-v3.md#backlog-srv). |
| S1 hanya ketika ingin membeli 20/22 (90,91%). | N14 | R14 dan UG1 · SURVEY-SUPPORTED | Pencarian hero, navigasi utama, CTA Beranda | Recognition rather than recall, learnability | CW C1–C5, TA7 keberhasilan percobaan pertama. Backlog SRV-01 dan SRV-02. |
| S2 dua sumber atau lebih 21/22 (95,45%). | N03, N04 | UG2 · SURVEY-SUPPORTED | Detail yang menyatukan spesifikasi, harga, dan review | Efficiency | TA7 skenario 2–4 |

### Requirement yang tidak diukur survei

| Bukti survei | User need | Requirement | Komponen UI (V2) | Prinsip HCI | Evaluasi yang diusulkan |
| --- | --- | --- | --- | --- | --- |
| Tidak diukur survei. Konteks: S2 Google 13/22 (59,09%). | N01 | R01 · TEAM-DECISION | PhoneSearch di hero dan header (Ctrl/⌘ K) | Recognition, feedback | HE H6 dan H7 |
| Tidak diukur survei | N07 | R07 · TEAM-DECISION · dihapus di V2.2 | Watchlist dan localStorage (V2 dan V2.1). Di V2.2, pilihan Compare (maksimal tiga HP) tetap tersimpan di browser. | Reversal | Tidak dievaluasi di V2.2 karena fiturnya dihapus. |
| Tidak diukur survei. Arahan dosen: berjalan di PC dan HP. | N08 | R08 · TEAM-DECISION | Menu mobile, sheet filter, layout responsif | Fitts, WCAG 2.2 | TA6 evaluasi responsive dan aksesibilitas, TA7 di HP dan PC |
| Tidak diukur survei | N09 | R09 dan R09-NF · TEAM-DECISION | Katalog JSON lokal, cache YouTube, status fallback | Error recovery | Tes otomatis, HE H9 |
| Tidak diukur survei | N10 | R10 · TEAM-DECISION | URL Explore dan Compare, tombol Salin tautan | Efficiency | HE H7 |
| Tidak diukur survei | — | R15 · TEAM-DECISION (scope lock) | Tidak ada akun, database, atau analytics | — | Pemeriksaan scope |
| Tidak diukur survei | — | R16 · TEAM-DECISION | Bahasa Indonesia, Rupiah, WIB | Consistency | HE H4 |

Environment requirement (E1–E3), usability goals (UG1–UG6), dan UX goals (UX1–UX4) beserta labelnya ada di [TA3](assessment/TA3-user-task-analysis/README.md).

## Bukti implementasi Prototype V2

Tabel ini mencatat pemeriksaan implementasi V2 oleh tim, bukan hasil usability testing.

| Need → requirement | Komponen dan prinsip | Skenario pemeriksaan | Bukti V2 dan perubahan |
| --- | --- | --- | --- |
| N01 → R01 | PhoneSearch · visibility, recognition | Cari S25U lewat Ctrl/⌘ K, pilih saran dengan panah dan Enter. | [Beranda](screenshots/v2-high-fidelity/desktop-beranda.png). Ditambah autocomplete dan riwayat. |
| N02 → R02 | Explore · Hick, user control | Pilih Gaming dan isi maksimal Rp3 juta, buka ulang URL, lalu reset. | [Explore](screenshots/v2-high-fidelity/mobile-explore.png). Filter sheet dan chip URL menggantikan kontrol sesi V1. |
| N03 → R03 | ReviewShelf · visibility, kepercayaan sumber | Cek status tanpa key, saring GadgetIn, dan buka HP terkait. Periode dan tayangan diperiksa lewat logika serta mock. | [Trending](screenshots/v2-high-fidelity/desktop-trending.png). Kartu video beratribusi menggantikan data contoh. |
| N04 → R04 | Detail dan Gallery · progressive disclosure | Cek harga dan sumber, buka kelompok spesifikasi, ganti sudut ilustrasi. | [Detail](screenshots/v2-high-fidelity/desktop-detail.png). Rincian dilengkapi status per data. |
| N05 → R05 | CompareView dan tray · constraints, feedback | Tambah empat kandidat, periksa batas, hapus satu, dan lihat hanya perbedaan. | [Compare](screenshots/v2-high-fidelity/mobile-compare.png). Label tabel tetap terlihat saat digeser. |
| N06 → R06 | Finder · guided interaction, mapping | Pilih budget dan kebutuhan, kembali, baca alasan, lalu simpan satu kandidat. | [Smart Finder](screenshots/v2-high-fidelity/desktop-finder.png). Scoring deterministik menggantikan simulasi. |
| N07 → R07 | Watchlist dan localStorage · reversal | Tambah, muat ulang browser, hapus, dan urungkan. | [Watchlist](screenshots/v2-high-fidelity/mobile-watchlist.png). Pilihan bertahan dalam browser. Fitur dihapus di V2.2 atas keputusan tim. |
| N08 → R08 | Menu mobile dan CSS · Fitts, WCAG | Buka menu dan filter dengan fokus keyboard. Periksa layout pada enam viewport. | [Menu](screenshots/v2-high-fidelity/mobile-menu.png). Sasaran sentuh utama tetap terlihat. |
| N09 → R09 | Cache YouTube dan status fallback · error recovery | Bangun tanpa key dan uji feed unavailable lewat mock; lanjut Explore. | [Beranda](screenshots/v2-high-fidelity/mobile-beranda.png). Status dan kurasi menggantikan simulasi. |
| N10 → R10 | URL Explore dan Compare · efficiency | Muat ulang filter Explore dan buka tautan clipboard Compare di tab baru. | [Compare](screenshots/v2-high-fidelity/desktop-compare.png). Pilihan menjadi dapat dibagikan. |

Lihat [hasil uji implementasi](../PROJECT_STATUS.md), [skenario evaluasi manusia berikutnya](assessment/TA6-evaluation/cognitive-walkthrough.md), dan [evaluasi implikasi survei terhadap V2](assessment/TA6-evaluation/backlog-revisi-v3.md).

## Pemetaan awal Prototype V1 (riwayat)

Tabel ini disimpan sebagai riwayat. Kolom ketiga merujuk ke **instrumen rencana** (Q01–Q15 dan W01–W09) yang tidak pernah disebar, sehingga tidak berisi bukti. Kolom Revisi mencatat status saat V1 dibuat. Bukti survei aktual ada di bagian [Alur berbasis survei](#alur-berbasis-survei).

| User need | Requirement | Instrumen rencana TA2 (tidak disebar) | UI component | Prinsip HCI | Skenario uji | Bukti desain V1 | Revisi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| N01 · Cari dengan nama | R01 · Saran dan status hasil | Q05/Q07, W02/W03 | Pencarian beranda dan Explore | Recognition, feedback | Cari nama contoh, lalu cari istilah yang tidak cocok. | [Beranda](screenshots/v1-low-fidelity/desktop-beranda.png) | Menunggu TA2 |
| N02 · Saring sesuai budget | R02 · Filter dan reset | Q08/Q09, W04 | Filter Explore | Visibility, user control | Pilih budget dan Gaming, cek ringkasan, lalu reset. | [Explore](screenshots/v1-low-fidelity/mobile-explore.png) | Menunggu TA2 |
| N03 · Temukan HP dan kreator | R03 · Filter dan sumber | Q10–Q12, W05/W06 | Trending dan kartu video | Visibility, match with real world | Ubah periode dan kreator, buka HP terkait. | [Trending](screenshots/v1-low-fidelity/desktop-trending.png) | Menunggu TA2 |
| N04 · Pahami varian dan fakta | R04 · Sumber harga dan spesifikasi | Q07/Q08/Q13, W04/W07 | Bagian harga dan rincian spesifikasi | Progressive disclosure | Temukan info harga dan buka rincian baterai. | [Detail](screenshots/v1-low-fidelity/desktop-detail.png) | Menunggu TA2 |
| N05 · Bandingkan kandidat | R05 · Pilihan maksimal tiga | Q13/Q14, W07 | Tray, status, tabel | Constraints, feedback | Pilih empat kandidat, tinjau feedback, hapus satu dan cek baris perbedaan. | [Compare](screenshots/v1-low-fidelity/desktop-compare.png) | Menunggu TA2 |
| N06 · Dapat panduan | R06 · Wizard yang dapat direvisi | Q14/Q15, W09 | Smart Finder dan hasil | Mapping, user control | Pilih budget dan kebutuhan, baca alasan, lalu ubah pilihan. | [Smart Finder](screenshots/v1-low-fidelity/mobile-finder.png) | Menunggu TA2 |
| N07 · Kembali ke kandidat | R07 · Watchlist dan undo | Q14, W08 | Simpan dan daftar tersimpan | Feedback, reversal | Simpan, buka daftar, hapus, lalu urungkan. | [Watchlist](screenshots/v1-low-fidelity/mobile-watchlist.png) | Menunggu TA2 |
| N08 · Gunakan dari PC dan HP | R08 · Reflow, sentuh, dan keyboard | Q04/Q15, W02/W03 | Navigasi dan kontrol | Fitts, WCAG 2.2 | Buka semua layar dari menu dan ulangi dengan keyboard. | [Navigasi](screenshots/v1-low-fidelity/mobile-menu.png) | Menunggu uji perangkat |
| N09 · Akses saat video gagal | R09 · Katalog tetap dapat diakses | Q05/Q11, W02/W05 | Status sumber dan tautan Explore | Error recovery | V2, matikan API lalu cek status dan akses katalog lokal. | [Status simulasi](screenshots/v1-low-fidelity/mobile-trending.png) | Menunggu implementasi dan TA2 |
| N10 · Bagikan pilihan | R10 · URL Explore dan Compare | Q14/Q15, W07/W08 | URL query dan kontrol bagikan | User control, efficiency | V2, buka URL di tab baru dan verifikasi pilihan. | Rancangan alur di [TA4](assessment/TA4-low-fidelity/README.md) | Menunggu implementasi dan TA2 |
