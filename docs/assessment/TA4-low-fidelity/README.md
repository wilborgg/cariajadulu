# TA4 — Desain aktivitas dan prototipe low fidelity

**Prototype V1.** Wireframe grayscale menempatkan sumber informasi, navigasi, label, dan respons sistem agar tim bisa menguji pemahaman alur. Tujuh layar dan keadaan menu mobile dapat dicoba di [wireframe HTML](../../../prototypes/v1-low-fidelity/index.html). [Indeks screenshot dan panduan simulasi](../../../prototypes/v1-low-fidelity/README.md)

## Arsitektur informasi dan sitemap

Beranda menyediakan tiga titik masuk berdasarkan model, pembicaraan kreator, atau budget dan kebutuhan. Explore dan Trending menjadi jalur discovery. Detail menjadi simpul bersama untuk informasi HP, review, Compare, dan Watchlist. Smart Finder dan Watchlist dapat dibuka langsung dari menu. Sumber, harga, dan status data ditempatkan dekat informasi yang dijelaskan.

```mermaid
flowchart TD
    A["Beranda"] --> B["Trending: periode, kreator, video"]
    A --> C["Explore: pencarian, filter, hasil"]
    A --> D["Compare: pilihan dan tabel"]
    A --> E["Smart Finder: langkah dan hasil"]
    A --> F["Watchlist: daftar tersimpan"]
    B --> G["Detail HP: harga, spesifikasi, review"]
    C --> G
    E --> G
    F --> G
    G --> D
    G --> F
    B -. V2 .-> H["Tentang Data dan sumber video"]
```

## Struktur navigasi

```mermaid
flowchart LR
    A["Header"] --> B{"Lebar layar"}
    B -->|Desktop| C["Tautan terlihat"]
    B -->|Mobile| D["Tombol Menu"]
    D -->|Buka| E["Daftar menu dalam halaman"]
    E -->|Tutup dengan tombol atau Escape| D
    E -->|Pilih halaman| F["Beranda, Trending, Explore, Compare, Smart Finder, Watchlist"]
    C --> F
    F --> G["Tandai tautan aktif dan arahkan fokus ke judul"]
```

## User flow

```mermaid
flowchart TD
    Start["Mulai di Beranda"] --> Intent{"Apa yang sudah diketahui?"}
    Intent -->|Nama HP| Search["Masukkan nama, tinjau saran"]
    Intent -->|Budget atau kebutuhan| Filter["Explore: pilih filter"]
    Intent -->|Kreator atau review| Video["Trending: pilih periode dan kreator"]
    Intent -->|Butuh arahan| Finder["Smart Finder: budget, kebutuhan, preferensi"]
    Search --> Results{"Ada hasil?"}
    Filter --> Results
    Video --> Results
    Finder --> Results
    Results -->|Tidak| Adjust["Ubah pencarian, filter, atau preferensi"]
    Adjust --> Results
    Results -->|Ya| Phone["Detail: ulasan atau spesifikasi"]
    Phone --> Compare["Tambah kandidat dan buka Compare"]
    Phone --> Save["Simpan dan buka Watchlist"]
```

## Activity diagrams

```mermaid
flowchart TD
    Start((Mulai)) --> Choose["Pilih kandidat"]
    Choose --> Full{"Compare sudah terisi tiga?"}
    Full -->|Ya| Message["Tampilkan batas dan cara melanjutkan"]
    Message --> Remove["Hapus satu kandidat"]
    Remove --> Choose
    Full -->|Tidak| Add["Tambahkan dan tampilkan jumlah"]
    Add --> Enough{"Minimal dua kandidat?"}
    Enough -->|Belum| Choose
    Enough -->|Ya| Table["Tinjau tabel, opsional lihat perbedaan"]
    Table --> End((Selesai))
```

```mermaid
flowchart TD
    Start((Mulai)) --> Budget["Pilih budget"]
    Budget --> Need["Pilih kebutuhan"]
    Need --> Preference["Tinjau preferensi merek dan prioritas"]
    Preference --> Result{"Ada hasil dalam budget?"}
    Result -->|Ya| Review["Baca alasan dan buka detail"]
    Result -->|Tidak| Edit["Ubah pilihan"]
    Review -->|Perlu disesuaikan| Edit
    Edit --> Budget
    Review -->|Sesuai| End((Selesai))
```

```mermaid
flowchart TD
    Start((Mulai)) --> Save["Simpan HP dan tampilkan feedback"]
    Save --> List["Buka Watchlist"]
    List --> Action{"Langkah pengguna"}
    Action -->|Tetap simpan| End((Selesai))
    Action -->|Hapus| Removed["Perbarui daftar dan tawarkan Urungkan"]
    Removed -->|Urungkan| Restore["Pulihkan daftar"]
    Restore --> List
    Removed -->|Lanjut| End
    Action -->|Bandingkan| Compare["Tambahkan kandidat ke Compare"]
    Compare --> End
```

## Interaction style per tugas

| Task | Interaction style | Alasan |
| --- | --- | --- |
| Mencari HP | Search-based interaction dengan autocomplete | Pengguna bisa mulai dari nama yang dikenal dan mengenali saran yang cocok. |
| Menyaring katalog | Menu selection dan form fill-in | Batas harga dan kebutuhan dapat dipilih tanpa menulis sintaks. Tombol Terapkan memberi momen yang jelas saat kriteria digunakan. |
| Menemukan ulasan | Exploring dan menu selection | Kartu memuat kreator dan waktu agar pengguna bisa memilih jalur menurut sumber atau perangkat. |
| Membandingkan HP | Direct manipulation melalui tambah/hapus pada kandidat | Objek yang dimanipulasi terlihat dalam tray dan tabel. Jumlah yang dipilih memberi umpan balik. |
| Mendapat rekomendasi | Guided interaction melalui wizard | Satu keputusan utama per langkah membantu pengguna yang belum memiliki model pilihan. Opsi kembali memberi ruang koreksi. |
| Menyimpan HP | Direct manipulation melalui toggle Watchlist | Perubahan label memperlihatkan status baru. Penghapusan dapat diurungkan. |

## Design rationale

- Beranda memberi prioritas pada pencarian dan Sedang Dibahas. Pengguna yang belum menentukan model memperoleh alternatif berdasarkan budget atau kebutuhan.
- Explore memakai filter yang sama pada kedua layout. Pada layar sempit, filter berada sebelum hasil. Opsi merek dilipat dan tombol reset berada dekat tombol Terapkan agar pemulihan bisa ditemukan.
- Detail memperlihatkan harga, status data, dan tindakan utama sebelum rincian. Pengguna membuka kelompok spesifikasi yang relevan saat diperlukan.
- Compare menyediakan tabel yang dapat digeser dalam area tersendiri pada mobile dengan petunjuk tertulis. V2 perlu menguji apakah spesifikasi dan identitas kandidat tetap terbaca saat pengguna bergeser.
- Navigasi mobile memperlihatkan label yang sama dengan desktop setelah Menu dibuka. Tampilan aktif memakai bobot teks dan garis bawah, dan keputusan ini perlu diuji bersama pengguna untuk melihat apakah menu cukup mudah ditemukan.

[Penerapan prinsip dan status evaluasi](../../HCI_PRINCIPLES.md)
