# Cari Aja Dulu

**Sebelum Beli HP, Cari Aja Dulu.** Proyek kelompok BINUS University untuk COMP6800001 Human and Computer Interaction, 2026–2027 Semester 1. Tujuannya membantu pembeli HP di Indonesia menelusuri ulasan, memahami spesifikasi, dan mempersempit pilihan.

## Coba Cari Aja Dulu

- Production: https://cariajadulu.my.id
- URL Vercel: https://cariajadulu.vercel.app
- Repository: [github.com/wilborgg/cariajadulu](https://github.com/wilborgg/cariajadulu)

Beranda membuka jalan ke Katalog 79 HP, Trending, Smart Finder, dan Bandingkan. Pilih tombol Bandingkan pada kartu atau Detail untuk melihat hingga tiga HP berdampingan di atas halaman aktif. Filter katalog dan pilihan Bandingkan dapat dibagikan lewat URL. Saat filter kebutuhan atau spesifikasi aktif, Katalog otomatis memakai urutan **Paling relevan**. Smart Finder berupa panel di atas Katalog (`/explore?finder=1`; alamat lama `/smart-finder` dialihkan ke sana). Jawabannya menjadi filter Katalog biasa (budget maksimal, kebutuhan, merek, penyimpanan minimal), prioritas tambahan menentukan urutan **Paling relevan**, dan kartu menampilkan alasan kenapa HP cocok. Pengguna juga bisa melewatinya dan langsung melihat semua HP. Pencarian global tersedia lewat tombol cari di header atau Ctrl/⌘ K.

Foto produk di kartu, Detail, dan Bandingkan berasal dari GSMArena dan dimuat langsung dari server mereka. Advan X1 dan Advan Macha 5G tidak ada di GSMArena, jadi fotonya diambil dari situs resmi Advan. Jika foto gagal dimuat, gambar diganti ilustrasi netral. Tujuh HP juga punya model 3D komunitas berlisensi CC BY 4.0: kartunya diberi lencana 3D, dan di Detail tombol **Buka viewer 3D** membuka pemutar Sketchfab di galeri bersama kreditnya. [Sumber dan lisensi per model](src/data/models-3d.json) · [Dokumentasi desain](docs/DESIGN_SYSTEM.md)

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
