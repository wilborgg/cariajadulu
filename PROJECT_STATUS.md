# Status proyek Cari Aja Dulu

Pembaruan 9 Desember 2026 WIB. **Checkpoint 1 · Prototype V1.**

## Hasil Fase 1

| Pekerjaan | Status | Bukti |
| --- | --- | --- |
| Setup | IMPLEMENTED | Next.js 16.5.1 App Router, TypeScript strict, Tailwind CSS, ESLint, npm lockfile, dan Git lokal. [Cara menjalankan](README.md) |
| TA1 · Definisi proyek | IMPLEMENTED | Ruang lingkup, peran tim, kaitan bidang, dan observasi kompetitor. Identitas tim dan sebagian observasi kompetitor menunggu masukan. [TA1](docs/assessment/TA1-project-definition/README.md) |
| TA2 · Data gathering | PENDING HUMAN DATA COLLECTION | Kuesioner 15 pertanyaan, wawancara 9 pertanyaan, consent, header CSV, serta template analisis dan interpretasi. [TA2](docs/assessment/TA2-data-gathering/README.md) |
| TA3 · User dan task analysis | PROVISIONAL | Tiga persona, empathy maps, journey maps, enam HTA, prioritas MoSCoW, dan ketertelusuran. [TA3](docs/assessment/TA3-user-task-analysis/README.md) |
| TA4 · Desain aktivitas dan wireframe | IMPLEMENTED | Arsitektur informasi, sitemap, user flow, activity diagrams, tabel interaction styles, dan tujuh layar grayscale dengan keadaan navigasi mobile. [TA4](docs/assessment/TA4-low-fidelity/README.md), [screenshot](prototypes/v1-low-fidelity/README.md) |
| Prototype V1 | VERIFIED di browser | Simulasi HTML berjalan mandiri. Nama HP, harga, kreator, dan ulasan diberi label simulasi. Pilihan berlaku selama halaman aktif. Referensi Git lokal `prototype-v1`. |

## Pemeriksaan yang dijalankan

- `npm run lint`, `npm run typecheck`, dan `npm run build` lulus. Build produksi berhasil tanpa `YOUTUBE_API_KEY`. Halaman awal dari server produksi lokal mengembalikan HTTP 200 dan menampilkan judul Cari Aja Dulu di Edge.
- Playwright dan Microsoft Edge memeriksa pencarian dan hasil kosong, reset dan filter, Trending dan review, rincian spesifikasi, batas tiga kandidat Compare, rekomendasi Smart Finder, serta Watchlist dengan Urungkan pada 1440 px dan 390 px. Navigasi mobile diperiksa dengan Enter dan Escape.
- Tujuh layar diperiksa pada 360, 390, 768, 1024, 1440, dan 1920 px. Halaman tidak mengalami overflow horizontal dan kontrol utama yang diperiksa memenuhi tinggi 44 px. Tabel Compare memakai area gulir tersendiri.

## Kendala dan masukan tim

- TA1 mencatat kendala halaman hasil TikTok serta pemeriksaan keamanan Kimovil dan NanoReview. Lengkapi review visual bila tim dapat membuka UI tersebut. [Observasi kompetitor](docs/assessment/TA1-project-definition/observasi-kompetitor.md)
- Isi nama/NIM dan riwayat konsep jika tim pernah mengganti topik. Tentukan kontak penanggung jawab dan tanggal pengelolaan data pada lembar persetujuan.
- Pilot instrumen TA2, kumpulkan jawaban dan wawancara nyata, lalu serahkan ringkasan anonim serta ID temuan untuk memperbarui TA3. Usulan rekrutmen tim adalah 20 respons kuesioner dan 3–5 wawancara.
- Pengujian perangkat mobile fisik, screen reader, dan pengguna nyata masih pending. Pemeriksaan browser menggunakan emulasi dan ukuran viewport.

## Berikutnya

Fase 2 dimulai setelah ada arahan lanjut. Cakupannya TA5, sistem desain, dan aplikasi high fidelity. Jika hasil TA2 belum tersedia saat fase dilanjutkan, persona dan requirement tetap PROVISIONAL. GitHub dan deploy Vercel menunggu tahapan yang sesuai. Integrasi YouTube dan katalog perangkat terverifikasi termasuk pekerjaan implementasi Fase 2.
