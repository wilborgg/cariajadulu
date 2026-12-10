import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Tentang Data", "/methodology");

export default function MethodologyPage() {
  return <article className="wrap page prose-page">
    <PageIntro title="Tentang Data" description="Cara membaca harga, spesifikasi, dan ulasan di Cari Aja Dulu." />
    <h2>Katalog dan harga</h2>
    <p>Spesifikasi bersumber dari situs resmi produsen, diutamakan situs Indonesia. Harga hanya diambil dari situs atau toko resmi produsen di Indonesia, termasuk harga peluncuran dari rilis resmi. Yang dicatat adalah harga normal, bukan harga promo. Cek tanggal, varian, dan sumber pada detail. Nilai yang tidak tertulis di sumber resmi ditampilkan sebagai data belum tersedia.</p>
    <p>&ldquo;Harga per [tanggal]*&rdquo; menunjukkan tanggal tim mengecek harga tersebut. Tanda bintang merujuk ke catatan &ldquo;Harga dapat berubah sewaktu-waktu.&rdquo;</p>
    <h2>Rekomendasi GadgetIn</h2>
    <p>Bagian Rekomendasi di Beranda dirangkum tim dari video <a className="text-link" href="https://www.youtube.com/watch?v=QxUnueSg1Rs" target="_blank" rel="noopener noreferrer">&ldquo;Rekomendasi HP TERBAIK buat OKTOBER 2026!&rdquo;</a> dari kanal GadgetIn. Pembagian kategori harga mengikuti video. Harga di kartu adalah harga resmi dari katalog, bukan angka yang disebut di video, sehingga sebuah HP bisa tampil dengan harga di luar kategorinya. HP yang namanya tidak ditemukan di situs resmi produsen tidak dimasukkan ke katalog.</p>
    <h2>Label kebutuhan</h2>
    <p>Label kebutuhan untuk HP yang ditambahkan pada Desember 2026 diberikan dengan aturan tim berikut. Flagship: chipset Snapdragon 8 Elite, Dimensity 9000-an, Apple A19 atau A20, atau HP lipat. Gaming: chipset Snapdragon 8 atau Dimensity 8000/9000-an, atau layar minimal 144 Hz. Baterai awet: minimal 6.000 mAh. Fotografi: ada kamera telefoto atau periskop. Konten kreator: kamera depan minimal 32 MP. Ringkas: layar maksimal 6,4 inci. Paling worth it: pilihan utama video pada kategori sampai Rp6 juta. Harian: selain flagship dan harga resmi di bawah Rp10 juta atau belum tersedia.</p>
    <h2>Foto produk</h2>
    <p>Foto produk berasal dari GSMArena dan dimuat langsung dari server GSMArena, tidak disimpan di repository. Foto dipakai sementara untuk keperluan tugas mata kuliah dan akan dihapus setelah penilaian. Hak cipta foto tetap milik pemiliknya. HP tanpa foto memakai ilustrasi netral.</p>
    <h2>Model 3D</h2>
    <p>Model 3D iPhone 18 Pro Max adalah model komunitas karya Ranguel di Sketchfab dengan lisensi CC BY 4.0, bukan model resmi Apple. Model baru dimuat setelah kamu menekan tombol pada halaman 3D.</p>
    <h2>Ulasan dan kurasi</h2>
    <p>Video diambil dari YouTube Data API untuk kanal yang dikonfigurasi. Periode mengikuti tanggal unggah. Tayangan berasal dari YouTube. Jika sumber belum terhubung atau mengalami gangguan, tersedia tautan video pilihan tim dengan tanggal kurasi.</p>
    <p>Nama model diidentifikasi dari judul video. Jika judul membahas beberapa perangkat atau nama varian ambigu, kartu video tidak ditautkan ke satu HP.</p>
    <h2>Rekomendasi Smart Finder</h2>
    <p>Harga referensi menjadi batas awal. Aturan berbobot mempertimbangkan kategori penggunaan, merek, dan prioritas yang kamu pilih. Kolom spesifikasi yang kosong tidak dihitung.</p>
    <h2 id="disclaimer">Disclaimer</h2>
    <p>Cari Aja Dulu membantu riset sebelum membeli. Transaksi, pembayaran, dan pengiriman berlangsung di luar website ini. Daftar video menunjukkan aktivitas kanal yang dicakup. Aktivitas kanal tidak mewakili popularitas pasar smartphone.</p>
    <a className="text-link" href="https://developers.google.com/youtube/terms/developer-policies" target="_blank" rel="noopener noreferrer">Kebijakan Developer YouTube</a>
  </article>;
}
