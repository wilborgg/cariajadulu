# Design system Cari Aja Dulu

## Penyesuaian setelah deploy · 19 Desember 2026 WIB

- Katalog kembali menampilkan 79 HP tanpa urutan khusus HP demo. Urutan bawaan Nama A–Z; saat filter kebutuhan (selain Fotografi dan Flagship), filter spesifikasi minimal, budget maksimal, atau prioritas Smart Finder aktif, Katalog otomatis memakai **Paling relevan** dan pilihan Urutkan menampilkan label yang sama. Aturannya ada di `src/lib/data/filters.ts`.
- Label Baterai besar mensyaratkan baterai minimal 5.000 mAh (`bigBatteryMah`).
- Foto produk berasal dari GSMArena, termasuk tujuh HP yang punya model 3D. Advan X1 dan Advan Macha 5G memakai foto dari situs resmi Advan karena tidak ada di GSMArena. Label kredit mengikuti asal foto (`photoSource` di `src/components/phone/card.tsx`): "Foto: GSMArena" atau "Foto: Advan". Jika foto gagal dimuat, `PhoneImage` menggantinya dengan ilustrasi netral. Render tampak depan dan belakang tidak lagi ditampilkan; HP ber-model 3D tetap punya lencana 3D di kartu dan tombol Buka viewer 3D di Detail. Kredit model hanya tampil di galeri Detail.
- Smart Finder digabung ke Katalog sebagai panel di atas daftar (`CatalogFinder` di `src/components/finder/finder.tsx`). Panel punya tiga tampilan yang tersimpan di URL: pertanyaan tiga langkah (`finder=1`, dengan tombol Lewati, lihat semua HP), ringkasan jawaban (`finder=hasil`, dengan Ubah jawaban dan Tutup), dan bar ringkas berisi tombol Coba Smart Finder. Jawaban menjadi filter Katalog biasa: `maxPrice`, `need`, `brand`, `storage` (kini minimal, bukan persis), dan `priority`. Urutan Paling relevan mendahulukan skor prioritas, lalu harga paling dekat ke budget maksimal (Hemat: termurah dulu), lalu spesifikasi yang paling sesuai kebutuhan. Saat ringkasan tampil, kartu menampilkan alasan kecocokan. Alamat lama `/smart-finder` dialihkan ke `/explore?finder=1`, dan menu utama kini Beranda, Trending, Katalog. Fokus keyboard pindah ke judul panel atau tombol Coba Smart Finder setiap kali tampilan panel berganti.
- Daftar video memakai unggahan 30 hari terakhir tanpa pilihan 7/30 hari (`periodDays` di `src/lib/youtube/filter.ts`).
- Footer memakai grid tiga kolom (merek, Jelajahi, Info) dengan garis pemisah atas, jarak lebih rapat, dan dua kolom tautan di bawah merek pada layar di bawah 48 rem.
- Pembersihan repository: Beranda Motion Nav (`reference-home.tsx`, `reference-home.css`, `motion-theme.css`), hero V2 (`home.tsx`), `interior-chrome.tsx`, `public/theme-init.js`, `public/images/phone-neutral-back.svg`, dan 13 render 3D di `public/images/models/` dihapus karena tidak lagi dipakai. Kolom `poster` dan `front` di `src/data/models-3d.json` ikut dihapus; pemutar Sketchfab tetap memakai `uid` model. Aturan CSS untuk 26 class yang tidak lagi muncul di kode juga dihapus. Tautan ke file-file itu di bagian historis dokumen ini dibiarkan sebagai catatan.

## Redesign V3 · Tahap 1 dan 2 · 18 Desember 2026 WIB

Redesign V3 mengikuti canvas Claude Design yang disetujui tim: struktur Nexbit, aksen ungu, dan judul tipis berjarak rapat ala Visuo. Situs hanya memakai tema terang. Tombol tema dihapus, dan `theme-init.js`, `motion-theme.css`, serta `reference-home.css` tidak lagi dimuat. Beranda Motion Nav diganti Beranda baru. Komponen `reference-home.tsx` masih disimpan sampai tim memutuskan nasib tampilan 3D. Tahap 1 mengganti token, tombol, header, dan footer di semua halaman. Tahap 2 membangun ulang Beranda dan Trending. Trending kini punya dua tab: Video (`/trending`) dan Rekomendasi (`/trending/rekomendasi`). Tab Video menyembunyikan video di luar topik HP dan menyediakan filter merek. Aturannya ada di `src/lib/youtube/topics.ts`. Bagian Rilis Beranda Motion Nav dan seterusnya kini bersifat historis.

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| Background | `#f6f5fa` | Kanvas halaman |
| Surface | `#ffffff` | Kartu, dialog, field |
| Raised | `#f1eefa` | Hover dan chip |
| Line | `#e6e3ef` | Pembatas dan tepi kartu |
| Control edge | `#8f8aa3` | Batas field dan select, kontras 3,3:1 |
| Ink, Ink 2, Ink 3 | `#16131f`, `#4a4658`, `#6b667a` | Teks utama, sekunder, dan meta |
| Accent text | `#4b32c7` | Tautan |
| Accent button | `#5b3fd9` | Aksi utama dan cincin fokus |
| Accent deep | `#2f1c8f` | Teks di atas tint |
| Tint | `#eeebff` | Keadaan terpilih |
| Hero | `#5a3ee0` | Panel hero dan CTA penutup |
| Status | `#dcfce7`/`#166534`, `#fef3c7`/`#92400e`, `#fee2e2`/`#991b1b` | Berhasil, perhatian, gagal |

Tahap 3 (18 Desember 2026 WIB) menerapkan desain ke Katalog, Detail HP, dan Bandingkan. Filter Katalog memakai chip untuk rentang budget, kebutuhan, RAM, penyimpanan, refresh rate, dan tahun rilis, sedangkan merek, chipset, dan baterai tetap memakai select. Tombol Bandingkan pindah ke pojok gambar kartu. Detail HP memakai breadcrumb, panel harga, dan kartu "Disebut GadgetIn" bila HP masuk rekomendasi kreator. Tabel Bandingkan dikelompokkan per bagian spesifikasi dan memberi label Termurah, Terbesar, Tertinggi, Tercepat, atau Teringan. Label itu hanya muncul bila minimal dua HP punya data dengan nilai berbeda.

Tahap 4 (18 Desember 2026 WIB) mengubah Smart Finder menjadi langkah bertingkat dengan tombol Ubah dan panel ringkasan "Pilihanmu". Alasan rekomendasi kini tampil di dalam kartu HP. Dialog pencarian menampilkan jumlah hasil, merek dan harga tiap saran, tautan ke semua hasil di katalog, serta pesan bila nama HP tidak ditemukan. Katalog memakai kerangka kartu saat memuat, dan pesan "Nggak ada HP yang cocok" menawarkan reset filter atau Smart Finder.

Tombol berbentuk pill. Kartu bersudut 24 px dengan bayangan lembut. Judul memakai Geist berat 500 dengan letter-spacing negatif. Target sentuh utama minimal 44 px. Ikon Bandingkan memakai dua HP berdampingan (`src/components/ui/icons.tsx`).

## Rilis Beranda Motion Nav · 17 Desember 2026 WIB

Beranda memakai referensi HTML Motion Nav yang diberikan tim sebagai sumber visual: logo, komposisi hero, latar diagonal, warna gelap `#171329` dan aksen `#a9a9ff`, studio model 3D, kartu koleksi, dan indikator navigasi bergerak. Gaya diterapkan lewat `reference-home.css` yang dibatasi pada Beranda. Halaman aplikasi lain menggunakan `motion-theme.css` di atas sistem komponen yang ada. Tema gelap menjadi default pada rilis ini; preferensi tersimpan di browser. Efek gerak menghormati reduced motion. Model 3D memakai tujuh model komunitas yang lisensinya tercatat di `src/data/models-3d.json`; pratinjau kartu dimuat ketika dipilih.

Bagian berikut mendokumentasikan V2 dan V2.2 secara historis.

Prototype V2 memakai hierarki editorial untuk discovery dan komponen yang lebih padat untuk katalog, filter, dan tabel. Satu warna aksen menandai kontrol utama, tautan, dan keadaan terpilih. Label dan bentuk tetap memberi petunjuk saat warna sulit dibedakan.

Tema terang menjadi default sejak V2.1. Pilihan tema disimpan di browser. V2.2 mengikuti mockup yang disetujui tim dengan opsi 3A, 4A, 5B, 8A, dan 9B. Pilihan bahasa dari 5B kemudian dihapus atas keputusan tim, sehingga situs hanya berbahasa Indonesia. Arah visual 9B mengambil bidang warna dan kartu bersudut besar dari Nexbit: latar halaman lavender, hero dibungkus kartu, dan panel Smart Finder bergradasi biru ke lavender. Airform menjadi referensi ruang yang lapang dan render produk yang bersih. [Airform](https://airform.space/) · [Nexbit](https://nexbit-temlis.webflow.io/)

## Identitas dan warna

| Token | Gelap | Terang · default sejak V2.1 | Penggunaan |
| --- | --- | --- | --- |
| Background (V2.2) | `#111020` | `#f1f0fe` | Kanvas halaman dan header |
| Surface (V2.2) | `#1a162d` | `#ffffff` | Kartu, dialog, field, kartu hero |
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
- Panel Smart Finder mengambil ruang yang sebelumnya diisi ilustrasi di hero. Panel bergradasi `#cedcff` ke `#efe6ff` pada tema terang dan `#382c6e` ke `#22223e` pada tema gelap. Hero dibungkus kartu Surface bersudut 1,5 rem. Thumbnail ulasan berasal dari YouTube.
- Kartu HP, galeri Detail, dan Compare menggunakan render model komunitas CC BY 4.0 untuk tujuh HP. Tim merender tampak depan dan belakang dari model Sketchfab dengan latar transparan, sehingga gambar menyatu dengan tema terang dan gelap. Kartu memakai tampak belakang, label "Pratinjau model 3D", dan lencana 3D. Galaxy S25 memakai satu render karena modelnya sudah menampilkan depan dan belakang. Kredit berisi judul, pembuat, sumber, dan lisensi.
- HP tanpa model 3D memakai foto produk dari GSMArena di atas latar putih dengan label "Foto: GSMArena". Foto dimuat langsung dari server GSMArena, dipakai sementara untuk keperluan tugas, dan tidak disimpan di repository. HP yang belum punya model 3D maupun foto memakai ilustrasi netral berlabel.
- Lucide memberi ikon pencarian, compare, filter, menu, dan kebutuhan. Kontrol ikon mendapat nama aksesibel, sementara ikon pendamping mengikuti label teks. Sejak V2.1, panah kanan menandai navigasi di dalam situs dan panah serong ke kanan atas hanya dipakai untuk tautan eksternal.

## Komponen dan interaction states

| Komponen | States dan perilaku | Bukti implementasi |
| --- | --- | --- |
| Button dan dialog shadcn/ui | Primary, secondary, ghost, hover, pressed, disabled, focus-visible. Radix Dialog mengelola fokus dan Escape untuk pencarian, menu, filter, dan Compare. | [Button](../src/components/ui/button.tsx), [Dialog](../src/components/ui/dialog.tsx) |
| Pencarian | Saran desktop/mobile, Arrow Up/Down dan Enter, pencarian terakhir, shortcut Ctrl/⌘ K dan filter kosong. | [PhoneSearch](../src/components/phone/search.tsx) |
| Kartu HP | Brand, harga referensi, key specs, tombol Detail, dan ikon HP untuk Compare. Ikon punya nama aksesibel serta status `aria-pressed`. Tanggal harga tampil di bawah harga, chipset punya baris sendiri. | [PhoneCard](../src/components/phone/card.tsx), [PhoneActions](../src/components/phone/actions.tsx) |
| Budget dan Smart Finder di hero | Grid 3 × 2 tautan budget tetap dekat pencarian. Panel Smart Finder berisi satu ajakan dengan judul, teks singkat, dan tombol. Panel menempati kolom kedua pada desktop dan tampil di bawah pencarian serta aksi pada mobile. | [Hero](../src/components/home/home.tsx) |
| Rekomendasi (V2.1) | Menggantikan Sorotan Tim di posisi ketiga Beranda. Dua belas tombol kategori harga dengan `aria-pressed`, digeser horizontal di mobile. Pilihan utama tampil sebagai kartu HP, sedangkan alternatif dan HP yang disinggung tampil sebagai daftar ringkas berlabel peran. | [RecommendationShelf](../src/components/home/recommendations.tsx) |
| Model 3D | Galeri menampilkan render tampak depan lebih dulu, dengan tombol Tampak depan dan Tampak belakang (`aria-pressed`). Pemutar Sketchfab baru dibuat setelah Buka viewer 3D ditekan, dan Tutup viewer 3D mengembalikan render. Kredit aset, lisensi, dan label model komunitas mengikuti galeri. | [Galeri](../src/components/phone/gallery.tsx), [Viewer 3D](../src/components/phone/viewer-3d.tsx), [Sumber model](../src/data/models-3d.json) |
| Review | Featured, compact, status sumber, tanggal, filter, dan empty state. Data kurasi diberi label dan tanggal. | [ReviewShelf](../src/components/home/reviews.tsx) |
| Compare | Dialog desktop dan sheet bawah pada mobile (3A). Baris atas berisi jumlah terpilih dan "Tampilkan perbedaan saja". Footer melekat berisi "Kembali ke hasil" dan "Salin tautan". Form "Tambah smartphone" hanya muncul selama pilihan belum tiga. Tiap kolom punya tombol hapus. Escape menutup dialog dan fokus kembali ke pemicu. Tray berisi "N dari 3 HP dipilih" dan tombol "Bandingkan N HP". | [Dialog Compare](../src/components/compare/overlay.tsx), [Tabel Compare](../src/components/compare/compare.tsx) |
| Finder | Progres, pilihan yang tetap ada ketika kembali, kontrol yang mendapat fokus setelah berpindah langkah, dan alasan rekomendasi. V2.1: bilah progres memakai token tema dengan `role="progressbar"`, lebarnya beranimasi, dan judul serta isi langkah masuk dengan geser-pudar sesuai arah. | [Finder](../src/components/finder/finder.tsx) |
| Feedback | Toast konfirmasi untuk perubahan pilihan kartu. Dialog Compare menampilkan pesan yang dapat dibaca pembaca layar di dalam dialog. Tray Compare masuk dan keluar dengan geser-pudar. | [Providers](../src/components/layout/providers.tsx), [Compare](../src/components/compare/compare.tsx) |
| Explore (V2.1) | Urutan filter: Rentang budget, Budget maksimal, Merek, Kebutuhan, lalu filter spesifikasi. Urutan default "Nama A–Z" menaruh HP tanpa harga di akhir. Setelah filter berubah, kartu masuk bertahap dan chip filter aktif muncul atau hilang dengan animasi. | [Explore](../src/components/phone/explore.tsx), [filter](../src/lib/data/filters.ts) |

Desktop memakai navigasi horizontal dan Explore sidebar. Pada lebar di bawah 848 px, menu memakai dialog dan filter memakai sheet. Pada lebar di bawah 624 px, hero dan halaman detail memakai satu kolom. Compare membatasi scroll horizontal pada tabel. Tautan dan tombol utama yang diperiksa memiliki sasaran minimal 44 px.

CSS hover memberi feedback ringan di perangkat pointer presisi. Motion dipakai untuk masuk dan keluar toast. Sheet memakai transisi singkat dan fokus dipindahkan sesuai konteks. Sejak V2.1, motion juga dipakai untuk tray Compare, kartu hasil Explore, chip filter, langkah Smart Finder, dan pergantian kategori Rekomendasi. Durasinya 160–320 ms dengan kurva ease-out yang sama. Animasi tidak diputar saat halaman pertama dimuat, dan preferensi reduced motion meniadakan perpindahan dekoratif. [Token dan layout CSS](../src/app/globals.css)

Panduan rancangan memakai WCAG 2.2 AA. Bukti browser dan axe dilaporkan di status proyek. Pengujian manual dengan perangkat fisik dan screen reader tetap diperlukan untuk menilai hasil di lingkungan tersebut. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Dokumentasi shadcn/ui](https://ui.shadcn.com/docs)
