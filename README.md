# Cari Aja Dulu

**Sebelum Beli HP, Cari Aja Dulu.** Proyek kelompok BINUS University untuk COMP6800001 Human and Computer Interaction, 2026–2027 Semester 1. Tujuannya membantu pembeli HP di Indonesia menelusuri ulasan, memahami spesifikasi, dan mempersempit pilihan.

## Coba Cari Aja Dulu

- Production: https://cariajadulu.my.id
- URL Vercel: https://cariajadulu.vercel.app
- Repository: [github.com/wilborgg/cariajadulu](https://github.com/wilborgg/cariajadulu)

Beranda mengikuti referensi Motion Nav dengan studio Sketchfab dan koleksi tujuh model 3D. Buka **Website utama** untuk menjelajahi katalog 75 HP, Trending, Smart Finder, dan Compare. Pilih ikon HP pada kartu atau Detail, lalu buka Compare untuk melihat hingga tiga HP di atas halaman aktif. Filter katalog dan pilihan Compare dapat dibagikan lewat URL. Gunakan ikon tema di header untuk mengganti tampilan. Pencarian global tersedia dengan Ctrl/⌘ K pada halaman aplikasi selain Beranda.

Kartu, Detail, dan Compare menampilkan pratinjau 3D berlisensi dengan kredit. Tujuh dari 75 HP memiliki model 3D. HP lain memakai foto produk dari GSMArena yang dipakai sementara untuk keperluan tugas dan akan dihapus setelah penilaian. Empat HP tanpa foto memakai ilustrasi netral berlabel. Di Detail, galeri punya tombol **Tampak depan** dan **Tampak belakang**, dan **Buka viewer 3D** membuka pemutar Sketchfab di galeri. [Sumber dan lisensi per model](src/data/models-3d.json) · [Dokumentasi desain](docs/DESIGN_SYSTEM.md)

## Jalankan di Windows

Gunakan Node.js 24 LTS dan npm. Jalankan perintah dari root proyek.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Jika `YOUTUBE_API_KEY` kosong, ulasan memakai tautan kurasi dan status `Not Configured`. Isi kunci privat di `.env.local` bila ingin mencoba sumber live. [Konfigurasi, domain, deploy otomatis, dan troubleshooting](DEPLOYMENT.md)

```powershell
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

## Dokumen proyek

- [Status dan checkpoint](PROJECT_STATUS.md)
- [TA1 · Definisi proyek](docs/assessment/TA1-project-definition/README.md)
- [TA2 · Survei kebutuhan pengguna (kuesioner, 22 respons)](docs/assessment/TA2-data-gathering/README.md)
- [TA3 · Analisis pengguna dan tugas](docs/assessment/TA3-user-task-analysis/README.md)
- [TA4 · Arsitektur informasi dan wireframe](docs/assessment/TA4-low-fidelity/README.md)
- [Prototype V1 · Wireframe standalone](prototypes/v1-low-fidelity/README.md)
- [TA5 · High fidelity](docs/assessment/TA5-high-fidelity/README.md) dan [design system](docs/DESIGN_SYSTEM.md)
- [TA6 · Kit heuristic evaluation E1–E3](docs/assessment/TA6-evaluation/heuristic-evaluation.md), [cognitive walkthrough](docs/assessment/TA6-evaluation/cognitive-walkthrough.md), dan [backlog revisi V3 berbasis survei](docs/assessment/TA6-evaluation/backlog-revisi-v3.md)
- [Prinsip HCI](docs/HCI_PRINCIPLES.md), [rubrik](docs/RUBRIC_MAPPING.md), [ketertelusuran kebutuhan](docs/REQUIREMENTS_TRACEABILITY.md), dan [riwayat revisi](docs/REVISION_HISTORY.md)
