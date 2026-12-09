# Design system Cari Aja Dulu

Prototype V2 memakai hierarki editorial untuk discovery dan komponen yang lebih padat untuk katalog, filter, dan tabel. Satu warna aksen menandai kontrol utama, tautan, dan keadaan terpilih. Label dan bentuk tetap memberi petunjuk saat warna sulit dibedakan.

## Identitas dan warna

| Token | Gelap · default | Terang | Penggunaan |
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
- Ritme menggunakan interval 4–8 px untuk jarak kontrol, 12–16 px untuk isi kartu, dan jarak antarbagian yang menyesuaikan viewport. Lebar maksimum konten sekitar 1.408 px termasuk gutter. Fokus dan safe-area inset mengikuti konteks kontrol.
- Ilustrasi hero dipakai untuk membangun suasana editorial. Katalog dan galeri menandai ilustrasi netral, jadi atribut visual itu tidak menjadi bukti desain fisik model. Thumbnail ulasan berasal dari YouTube.
- Lucide memberi ikon pencarian, compare, simpan, filter, menu, dan kebutuhan. Kontrol ikon mendapat nama aksesibel, sementara ikon pendamping mengikuti label teks.

## Komponen dan interaction states

| Komponen | States dan perilaku | Bukti implementasi |
| --- | --- | --- |
| Button dan dialog shadcn/ui | Primary, secondary, ghost, hover, pressed, disabled, focus-visible. Radix Dialog mengelola fokus dan Escape untuk pencarian, menu, serta filter. | [Button](../src/components/ui/button.tsx), [Dialog](../src/components/ui/dialog.tsx) |
| Pencarian | Saran desktop/mobile, Arrow Up/Down dan Enter, pencarian terakhir, shortcut Ctrl/⌘ K dan filter kosong. | [PhoneSearch](../src/components/phone/search.tsx) |
| Kartu HP | Brand, harga referensi, status data, key specs, dan tombol Detail, Compare, Watchlist. | [PhoneCard](../src/components/phone/card.tsx) |
| Review | Featured, compact, status sumber, tanggal, filter, dan empty state. Data kurasi diberi label dan tanggal. | [ReviewShelf](../src/components/home/reviews.tsx) |
| Compare | Batas tiga, tabel scroll terisolasi, label baris tetap di tempat, sel perbedaan dan share. | [Compare](../src/components/compare/compare.tsx) |
| Finder | Progres, pilihan yang tetap ada ketika kembali, kontrol yang mendapat fokus setelah berpindah langkah, dan alasan rekomendasi. | [Finder](../src/components/finder/finder.tsx) |
| Feedback | Toast ada ketika pengguna mengambil keputusan, Undo untuk penghapusan Watchlist, dan pesan pemulihan di daftar kosong. | [Providers](../src/components/layout/providers.tsx), [Watchlist](../src/components/phone/watchlist.tsx) |

Desktop memakai navigasi horizontal dan Explore sidebar. Pada lebar di bawah 848 px, menu memakai dialog dan filter memakai sheet. Pada lebar di bawah 624 px, hero dan halaman detail memakai satu kolom. Compare membatasi scroll horizontal pada tabel. Tautan dan tombol utama yang diperiksa memiliki sasaran minimal 44 px.

CSS hover memberi feedback ringan di perangkat pointer presisi. Motion dipakai untuk masuk dan keluar toast. Sheet memakai transisi singkat dan fokus dipindahkan sesuai konteks. Preferensi reduced motion meniadakan perpindahan dekoratif. [Token dan layout CSS](../src/app/globals.css)

Panduan rancangan memakai WCAG 2.2 AA. Bukti browser dan axe dilaporkan di status proyek. Pengujian manual dengan perangkat fisik dan screen reader tetap diperlukan untuk menilai hasil di lingkungan tersebut. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Dokumentasi shadcn/ui](https://ui.shadcn.com/docs)
