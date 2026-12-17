# Status proyek Cari Aja Dulu

Pembaruan 17 Desember 2026 WIB. **Beranda bergaya Motion Nav dirilis dari branch `codex/reference-home-production` ke `main`.** Bagian V2.1, V2.2, dan Fase 2 di bawah mencatat bukti historis masing-masing versi.

## Beranda Motion Nav · rilis terbaru

- Beranda mengikuti referensi HTML yang diberikan tim: identitas visual, tema gelap, navigasi dengan indikator bergerak, hero, studio Sketchfab, koleksi 3D, dan tata letak responsif. Tujuh model berlisensi yang sudah tercatat digunakan; katalog utama tetap memuat 75 HP.
- Tautan **Website utama** membuka Explore. Trending, Smart Finder, Compare, pencarian global, serta halaman detail tetap tersedia dalam aplikasi Next.js. Perbaikan katalog dan galeri dari `main` sebelum rilis ikut digabung.
- Pemeriksaan pada 17 Desember 2026 WIB: lint, typecheck, 11 tes unit, dan build produksi tanpa kunci YouTube lulus. Playwright Edge: 24 skenario lulus dan satu skenario screenshot dilewati; mencakup enam lebar viewport, dua tema, aksesibilitas, dan alur utama.

## V2.2 · branch feat/v2.2-ui

Pembaruan 17 Desember 2026 WIB. Revisi dari `feat/v2.1-polish` (`f6c217f`) yang mengikuti mockup pilihan tim (3A, 4A, 5B, 8A, dan 9B), lalu dirapikan berdasarkan tinjauan tim. Branch ini belum di-merge dan tidak diberi tag. [Riwayat revisi](docs/REVISION_HISTORY.md) · [Desain V2.2](docs/DESIGN_SYSTEM.md) · [Screenshot V2.2](docs/screenshots/v2.2-ui/)

- Navbar berisi Home, Trending, Phones, dan Smart Finder. Pilihan bahasa Inggris dari mockup 5B sempat dibuat, lalu dihapus atas keputusan tim, sehingga situs hanya berbahasa Indonesia.
- Label status data "perlu verifikasi" disembunyikan sementara dari kartu dan Detail atas keputusan tim. Nilai `dataStatus` di katalog tetap tersimpan.
- Teks "Proyek Human and Computer Interaction · BINUS University" di footer dihapus atas keputusan tim. Konteks proyek tetap ada di halaman Tentang Kami.
- Beranda memakai arah visual 9B: latar lavender, hero dalam kartu, dan panel Smart Finder bergradasi biru ke lavender, termasuk versi tema gelap. Isi panel mengikuti 8A.
- Compare dibuka sebagai jendela di atas halaman aktif (3A). Footer berisi "Kembali ke hasil" dan "Salin tautan". Tray berisi "N dari 3 HP dipilih" dan tombol "Bandingkan N HP". Menu Compare dihapus dari navigasi.
- Tujuh HP punya render tampak depan dan belakang yang dibuat tim dari model Sketchfab CC BY 4.0 (4A). Kartu memakai tampak belakang dan lencana 3D. Galeri Detail punya tombol Tampak depan, Tampak belakang, dan Buka viewer 3D. Lisensi dan nama pembuat ketujuh model dicek pada 17 Desember 2026. [Sumber aset](src/data/models-3d.json)
- HP tanpa model 3D memakai foto produk GSMArena sementara (64 HP). Empat HP tanpa foto memakai ilustrasi netral. Foto GSMArena wajib dihapus setelah penilaian.
- Watchlist dan bagian Kenali Kreatornya dihapus.
- Validasi pengguna TA6 dan TA7 menunggu tim.

### Pemeriksaan V2.2

- Kode akhir V2.2 diperiksa pada 17 Desember 2026, setelah pilihan bahasa, label status, dan teks footer dihapus. Lint, typecheck, Vitest 11 tes, dan build produksi dengan kunci YouTube kosong lulus. Playwright di Microsoft Edge: 23 tes lulus dan 1 dilewati (tes screenshot, dijalankan terpisah). Pemeriksaan mencakup 360, 390, 768, 1.024, 1.440, dan 1.920 px, dua tema, Compare, galeri 3D, dan sasaran sentuh 44 px. Axe tidak melaporkan pelanggaran pada delapan halaman di kedua tema.
- SRV-02: tombol Coba Smart Finder terlihat penuh di layar pertama pada 390 × 844 (720–764 px) dan 1440 × 900 (531–575 px).
- Uji pemutar Sketchfab asli di Edge headless mengonfirmasi kanvas iPhone 18 Pro Max tampil dan merespons drag. Pengujian gerak untuk seluruh model masih terbuka.
- Screenshot tersimpan di [`docs/screenshots/v2.2-ui`](docs/screenshots/v2.2-ui/). Di screenshot, foto GSMArena diganti ilustrasi netral agar foto pihak ketiga tidak ikut tersimpan. Perbarui dengan `npm run test:e2e -- -g "dokumentasi screenshot V2.2"` dan `CAPTURE_SCREENSHOTS=1`.

## Akses

| Item | Nilai |
| --- | --- |
| Production (domain kustom) | https://cariajadulu.my.id |
| URL Vercel (URL yang dikirim ke dosen) | https://cariajadulu.vercel.app |
| Repository | [github.com/wilborgg/cariajadulu](https://github.com/wilborgg/cariajadulu) (public) |
| Proyek Vercel | `cariajadulu` (Hobby). Push ke `main` memicu deploy production. |
| Sumber YouTube di production | **Connected**. Diperiksa 10 Desember 2026 pukul 16.13 WIB di kedua URL. Sebelumnya berstatus Not Configured (diperiksa pukul 01.22 WIB). |

## V2.1 · branch `feat/v2.1-polish`

| Lingkup | Status | Bukti |
| --- | --- | --- |
| SRV-01 sampai SRV-04 | DIKERJAKAN DI V2.1 — menunggu validasi TA6/TA7 | Pilihan budget dan tombol Smart Finder di hero, chipset di baris sendiri, serta tanggal harga di kartu dan Compare. SRV-05 dan SRV-06 belum dikerjakan. [Status SRV](docs/assessment/TA6-evaluation/backlog-revisi-v3.md#status-v21) |
| Polesan tampilan dan interaksi | IMPLEMENTED · TEAM-DECISION | P-01 sampai P-10, I-01 sampai I-03, dan urutan filter D-01 dari audit tim. Tema terang menjadi default. [TA5 · V2.1](docs/assessment/TA5-high-fidelity/README.md#v21--polesan-dan-srv-01-sampai-srv-04) |
| Katalog | IMPLEMENTED | 75 HP dari 20 merek. 52 HP memiliki harga resmi bersumber dan 23 belum. Data 45 HP tambahan dicek 10 Desember 2026 hanya dari situs atau toko resmi. Nilai yang tidak tertulis di sumber resmi dibiarkan kosong. itel P80 tidak ditambahkan karena nama itu tidak ditemukan di situs resmi itel Indonesia. [Data JSON](src/data/phones.json) |
| Rekomendasi | IMPLEMENTED | Menggantikan Sorotan Tim di posisi ketiga Beranda. Rangkuman video GadgetIn "Rekomendasi HP TERBAIK buat OKTOBER 2026!" dalam dua belas kategori harga. [Data](src/data/recommendations.json) |
| Model 3D | IMPLEMENTED | `/phones/apple-iphone-18-pro-max/3d`. Model komunitas Sketchfab oleh Ranguel (CC BY 4.0), dimuat setelah tombol ditekan. |
| Foto produk | SEMENTARA | Foto GSMArena untuk 71 dari 75 HP, dimuat langsung dari server GSMArena dan tidak disimpan di repository. Dipakai untuk keperluan tugas dan dihapus setelah penilaian dengan mengembalikan `image.src` ke ilustrasi netral. |
| Kit heuristic evaluation | SIAP · BELUM DILAKUKAN | Panduan E1–E3, lima tugas inti, pertanyaan per heuristik, severity 0–4, prosedur penggabungan, dan lembar CSV kosong. [Kit HE](docs/assessment/TA6-evaluation/heuristic-evaluation.md) |

### Pemeriksaan V2.1 (10 Desember 2026)

- `npm run lint`: 0 error. Tujuh peringatan berasal dari skrip lokal di `research-private/` yang tidak masuk repository. Kode repository bebas peringatan.
- `npm run typecheck` lulus.
- `npm run test` lulus dengan 11 tes Vitest, termasuk skema Rekomendasi, model 3D, foto, dan urutan default.
- `npm run build` tanpa YouTube API key lulus dengan 89 halaman statis, termasuk 75 detail dan satu halaman 3D.
- `npm run test:e2e` pada build produksi lokal di Microsoft Edge tanpa API key: 22 lulus dan 1 dilewati (pengambilan screenshot). Cakupan mencakup alur V2, SRV-01 dan SRV-02 pada 390 dan 1440 px, SRV-03 dan SRV-04, urutan default Explore, Rekomendasi, halaman 3D, layout delapan halaman pada 360–1920 px, axe-core pada delapan halaman di kedua tema tanpa pelanggaran, serta tanpa error console pada motion normal dan reduced motion.
- Screenshot sesudah ada di [`docs/screenshots/v2.1-polish/`](docs/screenshots/v2.1-polish/).

## Hasil Fase 2

| Lingkup | Status | Bukti |
| --- | --- | --- |
| Seluruh halaman inti | IMPLEMENTED | Beranda, Trending, Explore, 30 Detail HP, Compare, Smart Finder, Watchlist, serta About, Tentang Data, Privasi, 404, loading, dan error boundary. [TA5](docs/assessment/TA5-high-fidelity/README.md) |
| Katalog lokal | IMPLEMENTED | 30 HP dari 15 merek, 23 harga referensi bersumber, dan tujuh harga kosong. Spesifikasi, rilis, dan harga yang belum dapat diverifikasi ditandai. [Data JSON](src/data/phones.json) |
| Ulasan kreator | IMPLEMENTED, LIVE PENDING | YouTube Data API hanya dari server, cache default enam jam, empat tautan kurasi terverifikasi, serta tujuh kanal yang dapat diselesaikan lewat handle. Production saat ini berstatus Not Configured. [Deployment](DEPLOYMENT.md) |
| Interaksi dan tema | VERIFIED di browser | Pencarian global, filter URL, Compare maksimal tiga, Smart Finder deterministik, Watchlist dengan Urungkan, dan preferensi tema gelap/terang. [Tests](tests/e2e/flows.spec.ts) |
| Arah visual | IMPLEMENTED | Deskripsi referensi A–D dipakai. Logo SVG dan ikon orisinal, hero editorial, serta ilustrasi model yang secara eksplisit diberi label netral. [Design system](docs/DESIGN_SYSTEM.md) |
| TA5 dan bukti visual | IMPLEMENTED | Screenshot desktop, mobile, dan Beranda terang. [Bukti dan penyempurnaan dari QA](docs/assessment/TA5-high-fidelity/README.md#bukti-layar) |
| Git dan hosting | LIVE | Repository public `wilborgg/cariajadulu`. V1 di tag `prototype-v1` (`99cff34`), V2 di tag `prototype-v2` (`f9818af`). Deploy production lewat Vercel dari `main`. [Deployment](DEPLOYMENT.md) |

## Persiapan Fase 3

| Lingkup | Status | Bukti |
| --- | --- | --- |
| TA2 · kuesioner online | COMPLETED — 22 RESPONS | Enam pertanyaan S1–S6, diisi 9 Desember 2026. Hanya data agregat yang masuk repo. [TA2](docs/assessment/TA2-data-gathering/README.md), [analisis](docs/assessment/TA2-data-gathering/analisis.md) |
| TA2 · wawancara | TIDAK DILAKUKAN (keputusan tim) | TA2 hanya memakai satu teknik. Konsekuensinya untuk LO3 dicatat di [pemetaan rubrik](docs/RUBRIC_MAPPING.md#catatan-lo3). |
| TA3 | DIPERBARUI | Kebutuhan, requirement, MoSCoW, HTA, proto-persona, dan journey map memakai label SURVEY-SUPPORTED, TEAM-DECISION, atau PROVISIONAL. Persona belum divalidasi. [TA3](docs/assessment/TA3-user-task-analysis/README.md) |
| Backlog revisi V3 | DIUSULKAN · BELUM DIIMPLEMENTASIKAN | SRV-01 sampai SRV-06, berasal dari survei, bukan dari heuristic evaluation atau usability testing. [Backlog](docs/assessment/TA6-evaluation/backlog-revisi-v3.md) |
| Persiapan TA6 | TEMPLATE SIAP | [Lembar evaluasi heuristik](docs/assessment/TA6-evaluation/heuristic-evaluation.md) dengan ID temuan `HE-`, dan [cognitive walkthrough](docs/assessment/TA6-evaluation/cognitive-walkthrough.md). |

## Pemeriksaan V2 (9 Desember 2026)

- `npm run lint` dan `npm run typecheck` lulus.
- `npm run test` lulus dengan 9 tes Vitest. Cakupan mencakup skema JSON, pencarian/alias, filter, Finder, Compare/Watchlist, dan adapter YouTube dengan mock sukses, retry, kuota, key kosong, serta status cache.
- `npm run build` lulus tanpa YouTube API key. Next.js membentuk 43 halaman statis termasuk 30 detail.
- `npm run test:e2e` lulus dengan 15 tes pada build produksi lokal di Microsoft Edge tanpa API key. Rincian mencakup alur pencarian, Trending, filter, detail, Compare, Finder, Watchlist, dan tema, enam viewport 360–1920 px, axe-core pada tujuh layar di kedua tema, serta 17 screenshot.
- QA implementasi memperbaiki presentasi hero mobile, kepadatan kolom Compare, dan asosiasi label kontrol Trending. [Catatan penyempurnaan](docs/assessment/TA5-high-fidelity/README.md#penyempurnaan-dari-pemeriksaan-browser)

## Langkah berikutnya

1. Tinjau preview deployment branch `feat/v2.1-polish`, lalu merge ke `main` bila tim setuju.
2. **Heuristic evaluation E1–E3 pada production V2.1 (TA6)** dengan [kit evaluasi](docs/assessment/TA6-evaluation/heuristic-evaluation.md). Setiap evaluator menilai secara individual dan mencatat temuan dengan ID `HE-`.
3. Gabungkan temuan HE dengan backlog SRV, lalu tim memutuskan cakupan Prototype V3, termasuk SRV-05 dan SRV-06.
4. Siapkan butir persetujuan eksplisit sebelum usability testing TA7. Lihat [catatan persetujuan](docs/assessment/TA2-data-gathering/persetujuan.md).
5. Lengkapi data: 23 HP tanpa harga resmi, spesifikasi yang masih kosong, konfirmasi nama itel P80, dan harga HP lama yang sudah berubah di sumber resmi beserta tanggal ceknya. Observasi visual TA1 untuk Kimovil dan NanoReview masih tertahan oleh pemeriksaan keamanan.
6. Hapus foto GSMArena setelah penilaian.
7. Lanjutkan dengan cognitive walkthrough, uji screen reader, dan uji perangkat fisik di Fase 3.

## Riwayat

[Prototype V1](prototypes/v1-low-fidelity/README.md) dan bukti screenshot lama tetap tersedia. [Riwayat revisi](docs/REVISION_HISTORY.md)
