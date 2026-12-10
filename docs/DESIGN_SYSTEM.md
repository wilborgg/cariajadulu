# Design system Cari Aja Dulu

Prototype V2 memakai hierarki editorial untuk discovery dan komponen yang lebih padat untuk katalog, filter, dan tabel. Satu warna aksen menandai kontrol utama, tautan, dan keadaan terpilih. Label dan bentuk tetap memberi petunjuk saat warna sulit dibedakan.

**Perubahan V2.1 (10 Desember 2026).** Tema terang menjadi default dan tidak mengikuti tema sistem operasi. Tema gelap tetap tersedia lewat tombol di header dan tersimpan di browser. Rincian komponen baru dan yang berubah ada di tabel komponen di bawah.

## Identitas dan warna

| Token | Gelap | Terang · default sejak V2.1 | Penggunaan |
| --- | --- | --- | --- |
| Background | `#0b0b0f` | `#f7f7fb` | Kanvas halaman |
| Surface | `#131319` | `#ffffff` | Kartu, dialog, field |
| Raised | `#1b1b24` | `#eeedf8` | Header tabel, toast, tampilan hover |
| Border | `#2d2e3c` | `#d8d7e5` | Pembatas dan kelompok |
| Control edge | `#747487` | `#77758e` | Batas kontrol yang perlu terlihat |
| Primary text | `#f8f8fb` | `#171724` | Judul dan konten utama |
| Secondary text | `#b3b3c3` | `#535466` | Konteks, sumber, tanggal |
| Accent text | `#a9a9ff` | `#4837b2` | Tautan, fokus, status pilihan |
| Accent button | `#a5a4ff` | `#4837b2` | Aksi utama |

Mark menggabungkan outline smartphone dan lensa pencarian. Aset mencakup [logo utama gelap](../public/branding/primary-dark.svg), [logo utama terang](../public/branding/primary-light.svg), [compact dan favicon](../public/branding/compact.svg), dan [ikon Apple Touch](../public/branding/apple-icon.png). Logo dalam header memakai mark yang sama dengan wordmark yang mengambil warna tema dari teks.

## Tipografi, ruang, dan citra

- Geist Sans disajikan lokal lewat paket Geist. Heading memakai tracking rapat dan skala cair. Teks isi menggunakan 16 px, dan input menggunakan 16 px agar tetap mudah dibaca pada perangkat sentuh.
- Sejak V2.1, judul halaman alat (Explore, Compare, Smart Finder, dan lainnya) memakai skala `clamp(2.25rem, 4.2vw, 3.6rem)` sehingga tidak lebih besar dari headline Beranda.
- Ritme menggunakan interval 4–8 px untuk jarak kontrol, 12–16 px untuk isi kartu, dan jarak antarbagian yang menyesuaikan viewport. Lebar maksimum konten sekitar 1.408 px termasuk gutter. Fokus dan safe-area inset mengikuti konteks kontrol.
- Ilustrasi hero dipakai untuk membangun suasana editorial. Thumbnail ulasan berasal dari YouTube.
- Sejak V2.1, kartu, galeri Detail, dan Compare memakai foto produk dari GSMArena yang dimuat langsung dari server GSMArena di atas latar putih, dengan label "Foto: GSMArena". Foto ini dipakai sementara untuk keperluan tugas dan tidak disimpan di repository. HP tanpa foto tetap memakai ilustrasi netral berlabel "Ilustrasi", dan galeri ilustrasi tetap punya tombol tampak depan/belakang.
- Lucide memberi ikon pencarian, compare, simpan, filter, menu, dan kebutuhan. Kontrol ikon mendapat nama aksesibel, sementara ikon pendamping mengikuti label teks. Sejak V2.1, panah kanan menandai navigasi di dalam situs dan panah serong ke kanan atas hanya dipakai untuk tautan eksternal.

## Komponen dan interaction states

| Komponen | States dan perilaku | Bukti implementasi |
| --- | --- | --- |
| Button dan dialog shadcn/ui | Primary, secondary, ghost, hover, pressed, disabled, focus-visible. Radix Dialog mengelola fokus dan Escape untuk pencarian, menu, serta filter. | [Button](../src/components/ui/button.tsx), [Dialog](../src/components/ui/dialog.tsx) |
| Pencarian | Saran desktop/mobile, Arrow Up/Down dan Enter, pencarian terakhir, shortcut Ctrl/⌘ K dan filter kosong. | [PhoneSearch](../src/components/phone/search.tsx) |
| Kartu HP | Brand, harga referensi, status data, key specs, dan tombol Detail, Compare, Watchlist. V2.1: "Harga per [tanggal]*" atau "Harga Indonesia belum terverifikasi." di bawah harga, harga kosong ditulis redup, chipset di baris sendiri dengan teks utama tebal 620, dan ikon Compare/Simpan berganti dengan animasi singkat. | [PhoneCard](../src/components/phone/card.tsx), [PhoneActions](../src/components/phone/actions.tsx) |
| Pilihan budget dan Smart Finder di hero (V2.1) | Label "Atau mulai dari budget", grid 3 × 2 tautan budget dengan tinggi minimal 44 px, dan tombol lebar "Bingung? Coba Smart Finder" bertint aksen. Tombol utama hero tidak berubah. | [Hero](../src/components/home/home.tsx) |
| Rekomendasi (V2.1) | Menggantikan Sorotan Tim di posisi ketiga Beranda. Dua belas tombol kategori harga dengan `aria-pressed`, digeser horizontal di mobile. Pilihan utama tampil sebagai kartu HP, sedangkan alternatif dan HP yang disinggung tampil sebagai daftar ringkas berlabel peran. | [RecommendationShelf](../src/components/home/recommendations.tsx) |
| Model 3D (V2.1) | Kotak placeholder dengan tombol "Muat model 3D". Iframe Sketchfab baru dibuat setelah tombol ditekan, lalu menerima fokus. Kredit, lisensi, dan label model komunitas tampil di bawahnya. | [Viewer3d](../src/components/phone/viewer-3d.tsx), [halaman 3D](../src/app/phones/[slug]/3d/page.tsx) |
| Review | Featured, compact, status sumber, tanggal, filter, dan empty state. Data kurasi diberi label dan tanggal. | [ReviewShelf](../src/components/home/reviews.tsx) |
| Compare | Batas tiga, tabel scroll terisolasi, label baris tetap di tempat, sel perbedaan dan share. V2.1: kolom HP sama lebar di desktop dan catatan harga di bawah tabel. | [Compare](../src/components/compare/compare.tsx) |
| Finder | Progres, pilihan yang tetap ada ketika kembali, kontrol yang mendapat fokus setelah berpindah langkah, dan alasan rekomendasi. V2.1: bilah progres memakai token tema dengan `role="progressbar"`, lebarnya beranimasi, dan judul serta isi langkah masuk dengan geser-pudar sesuai arah. | [Finder](../src/components/finder/finder.tsx) |
| Feedback | Toast ada ketika pengguna mengambil keputusan, Undo untuk penghapusan Watchlist, dan pesan pemulihan di daftar kosong. V2.1: toast naik di atas tray Compare agar tidak menutupi "Buka Compare", dan tray masuk serta keluar dengan geser-pudar. | [Providers](../src/components/layout/providers.tsx), [Watchlist](../src/components/phone/watchlist.tsx) |
| Explore (V2.1) | Urutan filter: Rentang budget, Budget maksimal, Merek, Kebutuhan, lalu filter spesifikasi. Urutan default "Nama A–Z" menaruh HP tanpa harga di akhir. Setelah filter berubah, kartu masuk bertahap dan chip filter aktif muncul atau hilang dengan animasi. | [Explore](../src/components/phone/explore.tsx), [filter](../src/lib/data/filters.ts) |

Desktop memakai navigasi horizontal dan Explore sidebar. Pada lebar di bawah 848 px, menu memakai dialog dan filter memakai sheet. Pada lebar di bawah 624 px, hero dan halaman detail memakai satu kolom. Compare membatasi scroll horizontal pada tabel. Tautan dan tombol utama yang diperiksa memiliki sasaran minimal 44 px.

CSS hover memberi feedback ringan di perangkat pointer presisi. Motion dipakai untuk masuk dan keluar toast. Sheet memakai transisi singkat dan fokus dipindahkan sesuai konteks. Sejak V2.1, motion juga dipakai untuk tray Compare, ikon tombol Compare/Simpan, kartu hasil Explore, chip filter, langkah Smart Finder, dan pergantian kategori Rekomendasi. Durasinya 160–320 ms dengan kurva ease-out yang sama. Animasi tidak diputar saat halaman pertama dimuat, dan preferensi reduced motion meniadakan perpindahan dekoratif. [Token dan layout CSS](../src/app/globals.css)

Panduan rancangan memakai WCAG 2.2 AA. Bukti browser dan axe dilaporkan di status proyek. Pengujian manual dengan perangkat fisik dan screen reader tetap diperlukan untuk menilai hasil di lingkungan tersebut. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Dokumentasi shadcn/ui](https://ui.shadcn.com/docs)
