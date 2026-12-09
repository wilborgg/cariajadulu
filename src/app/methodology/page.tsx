import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Tentang Data", "/methodology");

export default function MethodologyPage() {
  return <article className="wrap page prose-page">
    <PageIntro title="Tentang Data" description="Cara membaca harga, spesifikasi, dan ulasan di Cari Aja Dulu." />
    <h2>Katalog dan harga</h2>
    <p>Spesifikasi bersumber dari produsen. Harga merupakan referensi untuk varian yang dicantumkan, termasuk harga peluncuran dan harga katalog resmi. Cek tanggal, varian, dan sumber pada detail. Nilai yang belum terverifikasi ditampilkan sebagai data belum tersedia.</p>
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
