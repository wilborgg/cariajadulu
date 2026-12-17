# Design system Cari Aja Dulu

Prototype V2 memakai hierarki editorial untuk discovery dan komponen yang lebih padat untuk katalog, filter, dan tabel. Satu warna aksen menandai kontrol utama, tautan, dan keadaan terpilih. Label dan bentuk tetap memberi petunjuk saat warna sulit dibedakan.

Tema terang menjadi default sejak V2.1. Pilihan tema dan bahasa disimpan di browser. V2.2 memakai panel Smart Finder bernuansa biru-lavender, navigasi ringkas, dan dialog Compare. Airform menjadi referensi ruang dan komposisi bersih. Panel fitur Nexbit menjadi referensi aksen lembut dan tombol utama. Mockup disetujui dengan opsi 3A, 4A, 5B, 8A, dan 9B. [Airform](https://airform.space/) · [Nexbit](https://nexbit-temlis.webflow.io/)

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
- Sejak V2.1, judul halaman alat (Explore, Smart Finder, dan lainnya) memakai skala `clamp(2.25rem, 4.2vw, 3.6rem)` sehingga tidak lebih besar dari headline Beranda.
- Ritme menggunakan interval 4–8 px untuk jarak kontrol, 12–16 px untuk isi kartu, dan jarak antarbagian yang menyesuaikan viewport. Lebar maksimum konten sekitar 1.408 px termasuk gutter. Fokus dan safe-area inset mengikuti konteks kontrol.
- Panel Smart Finder mengambil ruang yang sebelumnya diisi ilustrasi di hero. Latar panel `#e9eaff` pada tema terang dan `#1c1c38` pada tema gelap. Thumbnail ulasan berasal dari YouTube.
- Kartu HP, galeri Detail, dan Compare menggunakan pratinjau model komunitas CC BY 4.0 untuk tujuh HP. Kredit berisi judul, pembuat, sumber dan lisensi. Pratinjau dikonversi ke WebP. Pratinjau Galaxy S25 FE dan S25 Ultra dirender ulang oleh tim dari model yang sama, dengan sudut belakang agar kamera terlihat. Model diputar di galeri Detail setelah pengguna memilih Lihat 3D.
- HP tanpa model 3D memakai foto produk dari GSMArena di atas latar putih dengan label "Foto: GSMArena". Foto dimuat langsung dari server GSMArena, dipakai sementara untuk keperluan tugas, dan tidak disimpan di repository. HP yang belum punya model 3D maupun foto memakai ilustrasi netral berlabel.
- Lucide memberi ikon pencarian, compare, filter, menu, dan kebutuhan. Kontrol ikon mendapat nama aksesibel, sementara ikon pendamping mengikuti label teks. Sejak V2.1, panah kanan menandai navigasi di dalam situs dan panah serong ke kanan atas hanya dipakai untuk tautan eksternal.

## Komponen dan interaction states

| Komponen | States dan perilaku | Bukti implementasi |
| --- | --- | --- |
| Button dan dialog shadcn/ui | Primary, secondary, ghost, hover, pressed, disabled, focus-visible. Radix Dialog mengelola fokus dan Escape untuk pencarian, menu, filter, dan Compare. | [Button](../src/components/ui/button.tsx), [Dialog](../src/components/ui/dialog.tsx) |
| Pencarian | Saran desktop/mobile, Arrow Up/Down dan Enter, pencarian terakhir, shortcut Ctrl/⌘ K dan filter kosong. | [PhoneSearch](../src/components/phone/search.tsx) |
| Kartu HP | Brand, harga referensi, status data, key specs, tombol Detail, dan ikon HP untuk Compare. Ikon punya nama aksesibel serta status `aria-pressed`. Tanggal harga tampil di bawah harga, chipset punya baris sendiri. | [PhoneCard](../src/components/phone/card.tsx), [PhoneActions](../src/components/phone/actions.tsx) |
| Budget dan Smart Finder di hero | Grid 3 × 2 tautan budget tetap dekat pencarian. Panel Smart Finder berisi satu ajakan dengan judul, teks singkat, dan tombol. Panel menempati kolom kedua pada desktop dan tampil di bawah pencarian serta aksi pada mobile. | [Hero](../src/components/home/home.tsx) |
| Bahasa | Pilihan ID/EN selalu tersedia di header. Nama aksesibel tombol diawali teks yang terlihat ("ID, Bahasa Indonesia" dan "EN, English"). Saat dipilih, bahasa tampilan dan atribut `lang` berubah. Pilihan bertahan setelah muat ulang. Sumber eksternal dan istilah teknis dari produsen mempertahankan teks sumber. | [Pemilih bahasa](../src/components/layout/locale.tsx) |
| Rekomendasi (V2.1) | Menggantikan Sorotan Tim di posisi ketiga Beranda. Dua belas tombol kategori harga dengan `aria-pressed`, digeser horizontal di mobile. Pilihan utama tampil sebagai kartu HP, sedangkan alternatif dan HP yang disinggung tampil sebagai daftar ringkas berlabel peran. | [RecommendationShelf](../src/components/home/recommendations.tsx) |
| Model 3D | Pemutar Sketchfab dibuat setelah tombol Lihat 3D ditekan. Tombol tutup mengembalikan pratinjau. Kredit aset, lisensi, dan label model komunitas mengikuti galeri. | [Galeri](../src/components/phone/gallery.tsx), [Viewer 3D](../src/components/phone/viewer-3d.tsx), [Sumber model](../src/data/models-3d.json) |
| Review | Featured, compact, status sumber, tanggal, filter, dan empty state. Data kurasi diberi label dan tanggal. | [ReviewShelf](../src/components/home/reviews.tsx) |
| Compare | Dialog desktop dan sheet bawah pada mobile. Batas tiga HP. Tabel punya scroll horizontal terisolasi dan label baris melekat. Escape menutup dialog dan fokus kembali ke pemicu. Tautan membuka pilihan yang dibagikan di atas katalog. | [Dialog Compare](../src/components/compare/overlay.tsx), [Tabel Compare](../src/components/compare/compare.tsx) |
| Finder | Progres, pilihan yang tetap ada ketika kembali, kontrol yang mendapat fokus setelah berpindah langkah, dan alasan rekomendasi. V2.1: bilah progres memakai token tema dengan `role="progressbar"`, lebarnya beranimasi, dan judul serta isi langkah masuk dengan geser-pudar sesuai arah. | [Finder](../src/components/finder/finder.tsx) |
| Feedback | Toast konfirmasi untuk perubahan pilihan kartu. Dialog Compare menampilkan pesan yang dapat dibaca pembaca layar di dalam dialog. Tray Compare masuk dan keluar dengan geser-pudar. | [Providers](../src/components/layout/providers.tsx), [Compare](../src/components/compare/compare.tsx) |
| Explore (V2.1) | Urutan filter: Rentang budget, Budget maksimal, Merek, Kebutuhan, lalu filter spesifikasi. Urutan default "Nama A–Z" menaruh HP tanpa harga di akhir. Setelah filter berubah, kartu masuk bertahap dan chip filter aktif muncul atau hilang dengan animasi. | [Explore](../src/components/phone/explore.tsx), [filter](../src/lib/data/filters.ts) |

Desktop memakai navigasi horizontal dan Explore sidebar. Pada lebar di bawah 848 px, menu memakai dialog dan filter memakai sheet. Pada lebar di bawah 624 px, hero dan halaman detail memakai satu kolom. Compare membatasi scroll horizontal pada tabel. Tautan dan tombol utama yang diperiksa memiliki sasaran minimal 44 px.

CSS hover memberi feedback ringan di perangkat pointer presisi. Motion dipakai untuk masuk dan keluar toast. Sheet memakai transisi singkat dan fokus dipindahkan sesuai konteks. Sejak V2.1, motion juga dipakai untuk tray Compare, kartu hasil Explore, chip filter, langkah Smart Finder, dan pergantian kategori Rekomendasi. Durasinya 160–320 ms dengan kurva ease-out yang sama. Animasi tidak diputar saat halaman pertama dimuat, dan preferensi reduced motion meniadakan perpindahan dekoratif. [Token dan layout CSS](../src/app/globals.css)

Panduan rancangan memakai WCAG 2.2 AA. Bukti browser dan axe dilaporkan di status proyek. Pengujian manual dengan perangkat fisik dan screen reader tetap diperlukan untuk menilai hasil di lingkungan tersebut. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Dokumentasi shadcn/ui](https://ui.shadcn.com/docs)
