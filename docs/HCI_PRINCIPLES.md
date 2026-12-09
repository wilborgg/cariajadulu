# Penerapan prinsip HCI

## Penerapan Prototype V2

| Prinsip atau model | Implementasi dan manfaat pengguna | Bukti dan evaluasi |
| --- | --- | --- |
| User-Centered Design | V2 mengambil alur V1 sebagai titik awal dan mencatat setiap perubahan terhadap kebutuhan sementara. Survei TA2 (22 respons) memvalidasi sebagian kebutuhan itu dan menghasilkan usulan revisi V3. | [TA5](assessment/TA5-high-fidelity/README.md), [traceability](REQUIREMENTS_TRACEABILITY.md), [backlog revisi V3](assessment/TA6-evaluation/backlog-revisi-v3.md). Validasi lanjutan lewat TA6 dan TA7. |
| Conceptual model dan interface metaphor | Katalog menyajikan kandidat, Explore mempersempit, Detail memperjelas fakta, Compare menyandingkan, dan Watchlist mempertahankan pilihan. | [Detail](screenshots/v2-high-fidelity/desktop-detail.png), [Compare](screenshots/v2-high-fidelity/desktop-compare.png). Pemahaman pengguna menunggu walkthrough. |
| Visibility, feedback, dan gulf of evaluation | Jumlah kandidat, progres wizard, filter aktif, status sumber, pesan kosong, dan toast memperlihatkan akibat aksi. | [Trending](screenshots/v2-high-fidelity/desktop-trending.png), [Finder](screenshots/v2-high-fidelity/mobile-finder.png). Berfungsi pada pemeriksaan browser. |
| Constraints, error prevention, dan safety | Compare memiliki batas tiga, Finder meminta angka anggaran valid, dan label harga muncul bila rujukan ada. | [Compare](screenshots/v2-high-fidelity/mobile-compare.png), [tes Playwright](../tests/e2e/flows.spec.ts). Batas diuji. |
| Mapping, affordance, dan consistency | Tombol telusuri, tambah, hapus, dan simpan dekat dengan objek terkait. Kontrol bersama mengikuti pola fokus dan pressed yang konsisten. | [Design system](DESIGN_SYSTEM.md), [Explore](screenshots/v2-high-fidelity/desktop-explore.png). Perlu penilaian pemahaman. |
| Recognition, memory, dan gulf of execution | Dialog saran memakai nama model dan riwayat, sehingga pengguna dapat mengenali pilihan dan menemukan cara melanjutkan. | [Pencarian](../src/components/phone/search.tsx), [tes Playwright](../tests/e2e/flows.spec.ts). Keyboard dan riwayat diuji. |
| Control, reversibility, dan Shneiderman | Reset filter, tombol Kembali, dan Urungkan menjaga pilihan dapat dikoreksi. | [Watchlist](screenshots/v2-high-fidelity/desktop-watchlist.png), [Finder](screenshots/v2-high-fidelity/desktop-finder.png). Alur pemulihan diuji di browser. |
| Gestalt, Hick, dan progressive disclosure | Review dikelompokkan sebagai unggulan dan daftar, filter dibagi ke kebutuhan serta spesifikasi, dan rincian detail dapat dibuka sesuai tugas. | [Beranda](screenshots/v2-high-fidelity/desktop-beranda.png), [Detail](screenshots/v2-high-fidelity/mobile-detail.png). Dampak waktu dan perhatian menunggu uji. |
| Fitts dan WCAG 2.2 AA | Sasaran tindakan utama 44 px, fokus terlihat, kontrol berlabel, dan sheet mendukung Escape. | [Design system](DESIGN_SYSTEM.md), [pemeriksaan browser](../PROJECT_STATUS.md). Screen reader dan HP fisik masih perlu uji. |
| Emotional interaction dan trust | Bahasa pemulihan yang ramah, label ilustrasi, dan status data memberi pengguna cara melanjutkan tanpa menebak sumber. | [Tentang Data](../src/app/methodology/page.tsx), [Trending](screenshots/v2-high-fidelity/mobile-trending.png). Kepercayaan pengguna menunggu evaluasi. |

Effectiveness dan utility dinilai dari penyelesaian tugas serta kecukupan informasi. Efficiency ditinjau melalui waktu dan langkah. Safety diuji lewat batas Compare dan Undo. Learnability dan memorability memerlukan pengamatan penggunaan pertama dan pemakaian kembali. Sasaran UX mencakup helpful, reassuring, dan rasa kendali saat mengubah pilihan. Instructing tampak pada filter dan pencarian, conversing pada langkah Finder, manipulating pada Compare/Watchlist, exploring pada discovery, serta responding pada feedback dan pemulihan. [Interaction styles per tugas](assessment/TA5-high-fidelity/README.md#interaction-styles-per-tugas)

## Pemetaan awal Prototype V1

Rujukan layar menunjukkan keputusan yang bisa diperiksa di wireframe. [Bukti Prototype V1](screenshots/v1-low-fidelity/)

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
