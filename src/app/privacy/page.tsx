import { Text } from "@/components/layout/locale";
import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Privasi", "/privacy");

export default function PrivacyPage() {
  return <article className="wrap page prose-page">
    <PageIntro title={["Privasi", "Privacy"]} description={["Pilihan yang kamu simpan tetap berada di browser ini.", "Your saved choices stay in this browser."]} />
    <h2><Text copy={["Penyimpanan di browser", "Browser storage"]} /></h2>
    <p><Text copy={["Pilihan Bandingkan dan pencarian terakhir disimpan di browser ini. Kamu bisa menghapus data situs melalui pengaturan browser.",
      "Compare selections and recent searches are stored in this browser. You can remove them by clearing site data in your browser settings."]} /></p>
    <h2><Text copy={["Data situs", "Site data"]} /></h2>
    <p><Text copy={["Cari Aja Dulu bisa digunakan tanpa akun. Pilihan dan aktivitasmu tidak disimpan di server. Tautan Bandingkan berisi identitas model yang kamu bagikan.",
      "Use Cari Aja Dulu without an account. We keep your selections and activity off the server. A Compare link includes the model identifiers you share."]} /></p>
    <h2><Text copy={["YouTube dan tautan eksternal", "YouTube and external links"]} /></h2>
    <p><Text copy={["Daftar video diambil lewat YouTube API Services, dan thumbnail video menggunakan layanan YouTube. Saat membuka video atau sumber eksternal, pengaturan privasi penyedia tersebut berlaku.",
      "Video lists are fetched through YouTube API Services, and video thumbnails use YouTube services. When you open a video or an external source, that provider’s privacy settings apply."]} /></p>
    <div className="actions mt-4">
      <a className="text-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"><Text copy={["Kebijakan Privasi Google", "Google Privacy Policy"]} /></a>
      <a className="text-link" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer"><Text copy={["Persyaratan Layanan YouTube", "YouTube Terms of Service"]} /></a>
    </div>
    <h2><Text copy={["Model 3D dari Sketchfab", "3D models from Sketchfab"]} /></h2>
    <p><Text copy={["Beberapa HP punya model 3D dari Sketchfab. Pemutarnya baru dimuat setelah kamu menekan Buka viewer 3D di halaman detail, dan kebijakan privasi Sketchfab berlaku selama pemutar terbuka.",
      "Some phones have 3D models from Sketchfab. The viewer only loads after you select Open 3D viewer on the detail page, and Sketchfab’s privacy policy applies while it is open."]} /></p>
    <div className="actions mt-4">
      <a className="text-link" href="https://sketchfab.com/privacy" target="_blank" rel="noopener noreferrer"><Text copy={["Kebijakan Privasi Sketchfab", "Sketchfab Privacy Policy"]} /></a>
    </div>
  </article>;
}
