# Status proyek Cari Aja Dulu

Pembaruan 9 Desember 2026 WIB. **Checkpoint 2 · Prototype V2 Initial High Fidelity.**

## Hasil Fase 2

| Lingkup | Status | Bukti |
| --- | --- | --- |
| Seluruh halaman inti | IMPLEMENTED | Beranda, Trending, Explore, 30 Detail HP, Compare, Smart Finder, Watchlist, serta About, Tentang Data, Privasi, 404, loading, dan error boundary. [TA5](docs/assessment/TA5-high-fidelity/README.md) |
| Katalog lokal | IMPLEMENTED | 30 HP dari 15 merek, 23 harga referensi bersumber, dan tujuh harga kosong. Spesifikasi, rilis, dan harga yang belum dapat diverifikasi ditandai. [Data JSON](src/data/phones.json) |
| Ulasan kreator | IMPLEMENTED, LIVE PENDING | YouTube Data API hanya dari server, cache default enam jam, empat tautan kurasi terverifikasi, serta tujuh kanal yang dapat diselesaikan lewat handle. [Deployment](DEPLOYMENT.md) |
| Interaksi dan tema | VERIFIED di browser | Pencarian global, filter URL, Compare maksimal tiga, Smart Finder deterministik, Watchlist dengan Urungkan, dan preferensi tema gelap/terang. [Tests](tests/e2e/flows.spec.ts) |
| Arah visual | IMPLEMENTED | Deskripsi referensi A–D dipakai. Logo SVG dan ikon orisinal, hero editorial, serta ilustrasi model yang secara eksplisit diberi label netral. [Design system](docs/DESIGN_SYSTEM.md) |
| TA5 dan bukti visual | IMPLEMENTED | Screenshot desktop, mobile, dan Beranda terang. [Bukti dan penyempurnaan dari QA](docs/assessment/TA5-high-fidelity/README.md#bukti-layar) |
| TA2 dan TA3 | PENDING HUMAN DATA COLLECTION · PROVISIONAL | Lampiran yang diterima berlabel simulasi. Persona, kebutuhan, dan requirement menunggu bukti pengguna nyata. [TA2](docs/assessment/TA2-data-gathering/README.md) |
| Persiapan TA6 | TEMPLATE SIAP | [Lembar evaluasi heuristik](docs/assessment/TA6-evaluation/heuristic-evaluation.md) dan [cognitive walkthrough](docs/assessment/TA6-evaluation/cognitive-walkthrough.md). |
| Git dan hosting | LOKAL · SIAP IMPOR | V1 tetap di tag `prototype-v1` pada `99cff34`. V2 disimpan di `prototype-v2`. Publikasi GitHub dan deployment ke Vercel Hobby menunggu izin. |

## Pemeriksaan yang dijalankan

- `npm run lint` dan `npm run typecheck` lulus.
- `npm run test` lulus dengan 9 tes Vitest. Cakupan mencakup skema JSON, pencarian/alias, filter, Finder, Compare/Watchlist, dan adapter YouTube dengan mock sukses, retry, kuota, key kosong, serta status cache.
- `npm run build` lulus tanpa YouTube API key. Next.js membentuk 43 halaman statis termasuk 30 detail.
- `npm run test:e2e` lulus dengan 15 tes pada build produksi lokal di Microsoft Edge tanpa API key. Rincian mencakup alur pencarian, Trending, filter, detail, Compare, Finder, Watchlist, dan tema, enam viewport 360–1920 px, axe-core pada tujuh layar di kedua tema, serta 17 screenshot.
- QA implementasi memperbaiki presentasi hero mobile, kepadatan kolom Compare, dan asosiasi label kontrol Trending. [Catatan penyempurnaan](docs/assessment/TA5-high-fidelity/README.md#penyempurnaan-dari-pemeriksaan-browser)

## Menunggu tindakan tim

- Pilot instrumen TA2 dan simpan jawaban atau catatan wawancara di ruang privat. Bagikan ringkasan anonim agar kebutuhan dapat ditinjau.
- Siapkan API key YouTube terbatasi jika ingin menguji live. Kanal, kuota produksi, status Connected, dan perubahan data lintas revalidation belum diverifikasi dengan API live.
- Tinjau kurasi awal, harga katalog yang berubah, tujuh harga kosong, dan kelengkapan spesifikasi. Observasi visual TA1 untuk Kimovil dan NanoReview masih tertahan oleh pemeriksaan keamanan.
- Setelah ada izin, publikasikan repository GitHub dan impor ke Vercel. Lanjutkan dengan evaluasi heuristik individual, walkthrough, dan uji screen reader serta perangkat fisik ketika Fase 3 disetujui.

## Riwayat

[Prototype V1](prototypes/v1-low-fidelity/README.md) dan bukti screenshot lama tetap tersedia. [Riwayat revisi](docs/REVISION_HISTORY.md)
