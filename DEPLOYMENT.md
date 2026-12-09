# Menjalankan dan menyiapkan deployment

## Windows dan pengujian lokal

Gunakan Node.js 24 LTS dan npm. Jalankan dari root proyek.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Biarkan kunci kosong untuk mencoba mode kurasi. Setelah mengubah variabel lingkungan, jalankan ulang server.

```powershell
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
npm run start
```

Playwright menjalankan server tes dengan `YOUTUBE_API_KEY` kosong di port 3129. Windows memakai Microsoft Edge terpasang. Pada platform lain, instal Chromium dengan `npx playwright install chromium`. Set `PLAYWRIGHT_PRODUCTION=1` untuk menguji build yang sudah dibuat, dan `CAPTURE_SCREENSHOTS=1` untuk memperbarui bukti layar.

## Konfigurasi YouTube

1. Pilih atau buat proyek di Google Cloud Console, buka APIs & Services, lalu aktifkan YouTube Data API v3.
2. Buka Credentials dan buat API key khusus aplikasi. Pada **API restrictions**, pilih **Restrict key** dan pilih YouTube Data API v3.
3. Masukkan kunci ke `.env.local` untuk lokal dan Environment Variables Vercel untuk production. Simpan sebagai variabel server `YOUTUBE_API_KEY`.
4. Uji di lokal, lihat status feed di Trending, dan verifikasi kanal dengan handle atau ID yang dikembalikan API resmi. [Panduan mengelola API key](https://cloud.google.com/docs/authentication/api-keys) · [YouTube channels.list](https://developers.google.com/youtube/data/reference/rest/v3/channels/list)

| Variabel | Lokal | Vercel Production |
| --- | --- | --- |
| `YOUTUBE_API_KEY` | Opsional, simpan di `.env.local` | Opsional untuk fallback, isi pada environment Production untuk video live |
| `YOUTUBE_REVALIDATE_SECONDS` | Default 21600 detik | Default 21600 detik. Rentang 60–86400 detik |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | URL HTTPS production yang benar setelah domain diketahui |

Alur **Browser → Vercel CDN → Next.js server → YouTube Data API v3**. Satu refresh normal dengan tujuh kreator memerlukan maksimal 7 panggilan `channels.list`, 7 `playlistItems.list` dan 3 `videos.list` untuk maksimal 140 video unik. Tiap metode tersebut menggunakan 1 unit per panggilan, sehingga satu refresh penuh tanpa retry menggunakan maksimal 17 unit. Retry terbatas dapat menambah pemakaian. Cache Next.js berlaku enam jam secara default. [Kalkulator kuota Google](https://developers.google.com/youtube/data/determine_quota_cost) · [API developer policies](https://developers.google.com/youtube/terms/developer-policies) · [Revalidation Next.js](https://nextjs.org/docs/app/api-reference/functions/unstable_cache)

## GitHub dan Vercel Hobby

1. Setelah tim mengizinkan publikasi, buat repository GitHub public bernama `cari-aja-dulu`. Periksa staged files dan riwayat lokal untuk kredensial serta data responden. Tambahkan remote yang benar, lalu push `main` dan kedua tag prototipe.
2. Masuk ke Vercel, pilih proyek baru, dan impor repository GitHub. Gunakan preset Next.js, root repository, Node.js 24.x jika tersedia, dan build command bawaan. Gunakan paket Hobby untuk proyek non-komersial.
3. Isi variabel untuk Production. Preview bisa memakai kurasi tanpa kunci. Preview mendapat instruksi robots untuk menghindari pengindeksan.
4. Deploy dan verifikasi URL `*.vercel.app` yang diberikan. Jika `cari-aja-dulu.vercel.app` tersedia, pakai sebagai site URL. Set `NEXT_PUBLIC_SITE_URL` ke domain HTTPS yang benar, lalu redeploy bila baru diatur.
5. Buka URL publik di desktop dan HP. Cek navigasi, pencarian, filter, Compare, Smart Finder, Watchlist, tampilan dua tema, status data, robots/canonical, serta kode dan log publik untuk memastikan kunci tersimpan di server.

[Deploy Vercel dari GitHub](https://vercel.com/docs/git/vercel-for-github) · [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [Environment Variables](https://vercel.com/docs/environment-variables)

## Troubleshooting

| Gejala | Cek dan tindakan |
| --- | --- |
| Build gagal | Periksa versi Node, jalankan `npm ci`, lalu cek typecheck dan build logs. |
| Feed Not Configured | Periksa nama variabel `YOUTUBE_API_KEY` dan environment tujuan. Restart lokal atau redeploy setelah perubahan. |
| Feed Unavailable atau Stale | Periksa status API di Google Cloud, pembatasan key, kuota, dan handle. Uji setelah koneksi pulih. Kurasi tampil ketika belum ada data cache yang bisa digunakan. |
| Thumbnail tidak muncul | Coba buka video asli. Periksa koneksi ke domain thumbnail YouTube dan pembatasan jaringan. |
| Import atau deploy terblokir | Periksa akses GitHub App, public repository, pemilik proyek, dan batas paket Hobby yang berlaku. |

Build produksi tanpa kunci sudah diperiksa secara lokal. Status dan hasil verifikasi terbaru ada di [PROJECT_STATUS.md](PROJECT_STATUS.md).
