import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Privasi", "/privacy");

export default function PrivacyPage() {
  return <article className="wrap page prose-page">
    <PageIntro title="Privasi" description="Pilihan yang kamu simpan tetap berada di browser ini." />
    <h2>Penyimpanan di browser</h2>
    <p>Watchlist, pilihan Compare, pencarian terakhir, dan tema disimpan melalui localStorage. Kamu bisa menghapus pilihan dari halaman terkait atau menghapus data situs melalui pengaturan browser.</p>
    <h2>Data situs</h2>
    <p>Cari Aja Dulu tidak memerlukan akun dan tidak menyimpan aktivitas pengunjung di server. Tautan Compare berisi identitas model yang kamu pilih untuk dibagikan.</p>
    <h2>YouTube dan tautan eksternal</h2>
    <p>Thumbnail video menggunakan layanan YouTube. Saat membuka video atau sumber eksternal, pengaturan privasi penyedia tersebut berlaku. Website menautkan ke video asli tanpa menyematkan pemutar.</p>
    <div className="actions mt-4">
      <a className="text-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Kebijakan Privasi Google</a>
      <a className="text-link" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">Persyaratan Layanan YouTube</a>
    </div>
  </article>;
}
