# Penerapan prinsip HCI

Pemetaan awal untuk Prototype V1. Rujukan layar menunjukkan keputusan yang bisa diperiksa di wireframe. Status evaluasi berubah ketika tersedia temuan penggunaan atau bukti otomatis yang spesifik. [Bukti Prototype V1](screenshots/v1-low-fidelity/)

| Prinsip, model, atau pedoman | Implementasi dan komponen | Alasan dan manfaat | Bukti V1 | Status evaluasi |
| --- | --- | --- | --- | --- |
| User-Centered Design | TA1–TA4 merumuskan tugas dan dugaan kebutuhan, lalu menghubungkannya ke instrumen TA2 dan rencana evaluasi. | Tim bisa melacak dasar perubahan ketika peserta memberi bukti yang mendukung atau bertentangan. | [TA2](assessment/TA2-data-gathering/README.md), [traceability](REQUIREMENTS_TRACEABILITY.md) | Menunggu riset manusia. |
| Conceptual model dan interface metaphor | Alur berpindah dari kandidat di Explore menuju Detail, satu tray Compare, dan satu daftar Watchlist. | Daftar dan tabel mewakili aktivitas menyusun pilihan yang sudah familier. | [Compare](screenshots/v1-low-fidelity/desktop-compare.png), [Watchlist](screenshots/v1-low-fidelity/desktop-watchlist.png) | Perlu uji pemahaman. |
| Visibility dan feedback · Norman dan Nielsen | Ringkasan filter, jumlah pilihan, status data, dan status tindakan live. | Perubahan bisa diperiksa tanpa menebak respons sistem, sehingga membantu menutup gulf of evaluation. | [Trending](screenshots/v1-low-fidelity/desktop-trending.png), [Explore](screenshots/v1-low-fidelity/desktop-explore.png) | Interaksi V1 diperiksa di browser. |
| Constraints dan error prevention | Batas tiga kandidat di Compare, dengan pesan tindakan ketika penuh. | Membantu pengguna memahami aturan dan menjaga ruang baca tabel. | [Compare](screenshots/v1-low-fidelity/desktop-compare.png) | Skenario batas diperiksa di browser. |
| Mapping, consistency, dan affordance | Nama menu konsisten, kontrol memakai label tindakan, dan tombol menuju layar yang disebutkan. | Mengurangi gulf of execution saat pengguna menentukan langkah. | [Navigasi](screenshots/v1-low-fidelity/mobile-menu.png) | Perlu uji pemahaman label. |
| Recognition dan memory | Saran nama HP, status filter aktif, dan merek sebagai opsi. | Pengguna dapat mengenali pilihan dari petunjuk yang terlihat. | [Explore](screenshots/v1-low-fidelity/desktop-explore.png) | Perlu uji pencarian dengan model nyata. |
| User control dan reversal · Nielsen dan Shneiderman | Reset filter, edit langkah Smart Finder, dan Urungkan untuk penghapusan Watchlist. | Mempermudah koreksi pilihan tanpa memulai semua tugas dari awal. | [Smart Finder](screenshots/v1-low-fidelity/desktop-finder.png), [Watchlist](screenshots/v1-low-fidelity/mobile-watchlist.png) | Alur dasar diperiksa di browser. |
| Fitts dan WCAG 2.2 | Sasaran interaksi utama minimal 44 px tinggi, fokus terlihat, label form, dan area tabel yang bisa difokuskan. | Memudahkan kontrol ditemukan dan dioperasikan dengan sentuh serta keyboard. | [CSS wireframe](../prototypes/v1-low-fidelity/wireframe.css), [Beranda mobile](screenshots/v1-low-fidelity/mobile-beranda.png) | Verifikasi browser terbatas. Perlu screen reader dan perangkat fisik. |
| Hick, Gestalt, dan progressive disclosure | Filter lanjutan berkelompok, beberapa opsi awal, dan spesifikasi dibuka per bagian. | Pengelompokan membantu perhatian tertuju pada pilihan yang relevan sebelum rincian lain. | [Explore](screenshots/v1-low-fidelity/mobile-explore.png), [Detail](screenshots/v1-low-fidelity/mobile-detail.png) | Dampak pada efisiensi perlu diuji. |
| Emotional interaction | Pesan kosong menawarkan langkah berikutnya, label data simulasi terlihat, dan halaman tidak memakai klaim ranking pasar. | Pengguna dapat melanjutkan tugas dan menilai relevansi sumber dengan tenang. | [Trending](screenshots/v1-low-fidelity/mobile-trending.png) | Perlu uji pemahaman dan kepercayaan. |

Smart Finder memodelkan **instructing** melalui pilihan formulir dan **conversing** melalui urutan pertanyaan tetap. Compare dan Watchlist mendukung **manipulating**. Beranda, Explore, dan Trending mendukung **exploring**. Saat pilihan berubah, feedback membantu pengguna **responding** terhadap status serta pesan pemulihan. Tujuan usability dan UX dipetakan ke tugas dalam [TA3](assessment/TA3-user-task-analysis/README.md).

## Referensi

- Rogers, Y., Sharp, H., dan Preece, J. (2023). *Interaction Design: Beyond Human-Computer Interaction*, edisi ke-6. [Wiley](https://www.wiley.com/en-us/interaction-design-beyond-human-computer-interaction-6th-edition-p-9781119901112)
- Nielsen, J. *10 Usability Heuristics for User Interface Design*. [Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/)
- Norman, D. (2013). *The Design of Everyday Things*, edisi revisi. [Don Norman](https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/)
- Shneiderman, B. *The Eight Golden Rules of Interface Design*. [University of Maryland](https://www.cs.umd.edu/users/ben/goldenrules.html)
- W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. [W3C Recommendation](https://www.w3.org/TR/WCAG22/)
