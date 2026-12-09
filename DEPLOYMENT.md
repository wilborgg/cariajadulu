# Menjalankan dan menyiapkan deployment

Pembaruan 10 Desember 2026 WIB. Production: https://cariajadulu.my.id · URL Vercel: https://cariajadulu.vercel.app · Repository: `wilborgg/cariajadulu`.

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
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | `https://cariajadulu.my.id`. Dipakai untuk canonical, Open Graph, robots, dan sitemap. |

Alur **Browser → Vercel CDN → Next.js server → YouTube Data API v3**. Satu refresh normal dengan tujuh kreator memerlukan maksimal 7 panggilan `channels.list`, 7 `playlistItems.list` dan 3 `videos.list` untuk maksimal 140 video unik. Tiap metode tersebut menggunakan 1 unit per panggilan, sehingga satu refresh penuh tanpa retry menggunakan maksimal 17 unit. Retry terbatas dapat menambah pemakaian. Cache Next.js berlaku enam jam secara default. [Kalkulator kuota Google](https://developers.google.com/youtube/data/determine_quota_cost) · [API developer policies](https://developers.google.com/youtube/terms/developer-policies) · [Revalidation Next.js](https://nextjs.org/docs/app/api-reference/functions/unstable_cache)

## GitHub dan Vercel Hobby

Repository GitHub public `wilborgg/cariajadulu` terhubung ke proyek Vercel `cariajadulu` pada paket Hobby. Nama paket npm di `package.json` tetap `cari-aja-dulu`. Perbedaan nama ini tidak memengaruhi deploy.

| URL | Peran |
| --- | --- |
| https://cariajadulu.my.id | Production dengan domain kustom |
| https://cariajadulu.vercel.app | URL Vercel. URL ini yang dikirim ke dosen. |
| https://www.cariajadulu.my.id | Dialihkan ke https://cariajadulu.my.id dengan status 308 |

### Deploy otomatis

- Push ke `main` memicu deploy production. Perubahan yang hanya berisi dokumentasi juga memicu deploy.
- Push ke branch lain menghasilkan preview deployment. Preview bisa memakai kurasi tanpa kunci dan mendapat instruksi robots agar tidak diindeks.
- Sebelum push, periksa staged files untuk kredensial dan data responden. Folder `research-private/` tidak boleh di-commit.

### Domain kustom

DNS dikelola di Rumahweb. Nilai berikut dicek dengan `nslookup` pada 10 Desember 2026.

| Tipe | Host | Nilai |
| --- | --- | --- |
| A | `@` | `216.198.79.1` |
| CNAME | `www` | `da509d0ba84d0f35.vercel-dns-017.com` |

Di Vercel, domain utama dan `www` terdaftar pada proyek `cariajadulu`, dengan `www` dialihkan ke domain utama. Variabel Production `NEXT_PUBLIC_SITE_URL` berisi `https://cariajadulu.my.id`, sehingga canonical dan sitemap memakai domain kustom, termasuk saat situs dibuka dari URL Vercel. Setelah variabel ini diubah, lakukan redeploy.

Status sumber YouTube di production saat ini Not Configured. Artinya `YOUTUBE_API_KEY` belum tersedia di environment Production, sehingga ulasan memakai tautan kurasi tim. Status ini diperiksa pada 10 Desember 2026 pukul 01.22 WIB.

### Menyiapkan ulang

Langkah ini hanya diperlukan bila proyek Vercel perlu dibuat ulang.

1. Impor repository GitHub ke Vercel. Gunakan preset Next.js, root repository, dan build command bawaan.
2. Isi variabel Production seperti tabel di atas. Preview bisa memakai kurasi tanpa kunci.
3. Tambahkan domain kustom di Vercel, lalu atur DNS seperti tabel domain. Redeploy bila `NEXT_PUBLIC_SITE_URL` baru diatur.
4. Buka URL publik di desktop dan HP. Cek navigasi, pencarian, filter, Compare, Smart Finder, Watchlist, tampilan dua tema, status data, robots/canonical, serta kode dan log publik untuk memastikan kunci tersimpan di server.

[Deploy Vercel dari GitHub](https://vercel.com/docs/git/vercel-for-github) · [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [Environment Variables](https://vercel.com/docs/environment-variables) · [Domain kustom Vercel](https://vercel.com/docs/domains)

## Troubleshooting

| Gejala | Cek dan tindakan |
| --- | --- |
| Build gagal | Periksa versi Node, jalankan `npm ci`, lalu cek typecheck dan build logs. |
| Feed Not Configured | Periksa nama variabel `YOUTUBE_API_KEY` dan environment tujuan. Restart lokal atau redeploy setelah perubahan. |
| Feed Unavailable atau Stale | Periksa status API di Google Cloud, pembatasan key, kuota, dan handle. Uji setelah koneksi pulih. Kurasi tampil ketika belum ada data cache yang bisa digunakan. |
| Thumbnail tidak muncul | Coba buka video asli. Periksa koneksi ke domain thumbnail YouTube dan pembatasan jaringan. |
| Import atau deploy terblokir | Periksa akses GitHub App, public repository, pemilik proyek, dan batas paket Hobby yang berlaku. |

Build produksi tanpa kunci sudah diperiksa secara lokal. Status dan hasil verifikasi terbaru ada di [PROJECT_STATUS.md](PROJECT_STATUS.md).
