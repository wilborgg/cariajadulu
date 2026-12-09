# Ketertelusuran kebutuhan pengguna

Seluruh requirement **PROVISIONAL**. Kolom TA2 merujuk ke instrumen yang siap dipakai. ID temuan dan revisi berbasis peserta menunggu pengumpulan data.

## Bukti Prototype V2

| Need → requirement | Komponen dan prinsip | Skenario pemeriksaan | Bukti V2 dan perubahan |
| --- | --- | --- | --- |
| N01 → R01 | PhoneSearch · visibility, recognition | Cari S25U lewat Ctrl/⌘ K, pilih saran dengan panah dan Enter. | [Beranda](screenshots/v2-high-fidelity/desktop-beranda.png). Ditambah autocomplete dan riwayat. |
| N02 → R02 | Explore · Hick, user control | Pilih Gaming dan isi maksimal Rp3 juta, buka ulang URL, lalu reset. | [Explore](screenshots/v2-high-fidelity/mobile-explore.png). Filter sheet dan chip URL menggantikan kontrol sesi V1. |
| N03 → R03 | ReviewShelf · visibility, kepercayaan sumber | Cek status tanpa key, saring GadgetIn, dan buka HP terkait. Periode dan tayangan diperiksa lewat logika serta mock. | [Trending](screenshots/v2-high-fidelity/desktop-trending.png). Kartu video beratribusi menggantikan data contoh. |
| N04 → R04 | Detail dan Gallery · progressive disclosure | Cek harga dan sumber, buka kelompok spesifikasi, ganti sudut ilustrasi. | [Detail](screenshots/v2-high-fidelity/desktop-detail.png). Rincian dilengkapi status per data. |
| N05 → R05 | CompareView dan tray · constraints, feedback | Tambah empat kandidat, periksa batas, hapus satu, dan lihat hanya perbedaan. | [Compare](screenshots/v2-high-fidelity/mobile-compare.png). Label tabel tetap terlihat saat digeser. |
| N06 → R06 | Finder · guided interaction, mapping | Pilih budget dan kebutuhan, kembali, baca alasan, lalu simpan satu kandidat. | [Smart Finder](screenshots/v2-high-fidelity/desktop-finder.png). Scoring deterministik menggantikan simulasi. |
| N07 → R07 | Watchlist dan localStorage · reversal | Tambah, muat ulang browser, hapus, dan urungkan. | [Watchlist](screenshots/v2-high-fidelity/mobile-watchlist.png). Pilihan bertahan dalam browser. |
| N08 → R08 | Menu mobile dan CSS · Fitts, WCAG | Buka menu dan filter dengan fokus keyboard. Periksa layout pada enam viewport. | [Menu](screenshots/v2-high-fidelity/mobile-menu.png). Sasaran sentuh utama tetap terlihat. |
| N09 → R09 | Cache YouTube dan status fallback · error recovery | Bangun tanpa key dan uji feed unavailable lewat mock; lanjut Explore. | [Beranda](screenshots/v2-high-fidelity/mobile-beranda.png). Status dan kurasi menggantikan simulasi. |
| N10 → R10 | URL Explore dan Compare · efficiency | Muat ulang filter Explore dan buka tautan clipboard Compare di tab baru. | [Compare](screenshots/v2-high-fidelity/desktop-compare.png). Pilihan menjadi dapat dibagikan. |

Lihat [hasil uji implementasi](../PROJECT_STATUS.md) dan [skenario evaluasi manusia berikutnya](assessment/TA6-evaluation/cognitive-walkthrough.md).

## Pemetaan awal Prototype V1

| User need | Requirement | Indikator TA2 yang akan diperiksa | UI component | Prinsip HCI | Skenario uji | Bukti desain V1 | Revisi |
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
