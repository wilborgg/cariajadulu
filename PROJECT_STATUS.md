# Status proyek Cari Aja Dulu

Pembaruan 10 Desember 2026 WIB. **Checkpoint 2 · Prototype V2 Initial High Fidelity**, ditambah pembaruan dokumentasi TA2 dan TA3 berbasis survei sebagai persiapan Fase 3. Pembaruan ini hanya mengubah dokumentasi. Kode aplikasi, `public/`, `tests/`, dan konfigurasi build tidak berubah.

## Akses

| Item | Nilai |
| --- | --- |
| Production (domain kustom) | https://cariajadulu.my.id |
| URL Vercel (URL yang dikirim ke dosen) | https://cariajadulu.vercel.app |
| Repository | [github.com/wilborgg/cariajadulu](https://github.com/wilborgg/cariajadulu) (public) |
| Proyek Vercel | `cariajadulu` (Hobby). Push ke `main` memicu deploy production. |
| Sumber YouTube di production | **Not Configured**. Beranda dan Trending menampilkan tautan kurasi tim. Diperiksa 10 Desember 2026 pukul 01.22 WIB di kedua URL. |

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

1. **Heuristic evaluation tim pada V2 (TA6).** Setiap evaluator menilai secara individual dan mencatat temuan dengan ID `HE-`.
2. Gabungkan temuan HE dengan backlog SRV, lalu tim memutuskan cakupan Prototype V3.
3. Siapkan butir persetujuan eksplisit sebelum usability testing TA7. Lihat [catatan persetujuan](docs/assessment/TA2-data-gathering/persetujuan.md).
4. Siapkan API key YouTube terbatasi jika ingin menguji live. Kanal, kuota produksi, status Connected, dan perubahan data lintas revalidation belum diverifikasi dengan API live.
5. Tinjau kurasi awal, harga katalog yang berubah, tujuh harga kosong, dan kelengkapan spesifikasi. Observasi visual TA1 untuk Kimovil dan NanoReview masih tertahan oleh pemeriksaan keamanan.
6. Lanjutkan dengan cognitive walkthrough, uji screen reader, dan uji perangkat fisik di Fase 3.

## Riwayat

[Prototype V1](prototypes/v1-low-fidelity/README.md) dan bukti screenshot lama tetap tersedia. [Riwayat revisi](docs/REVISION_HISTORY.md)
