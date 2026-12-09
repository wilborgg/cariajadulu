# Ketertelusuran kebutuhan pengguna

Seluruh requirement **PROVISIONAL**. Kolom TA2 merujuk ke instrumen yang siap dipakai. ID temuan dan revisi berbasis peserta menunggu pengumpulan data.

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
