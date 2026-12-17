import { Text } from "@/components/layout/locale";
import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Privasi", "/privacy");

export default function PrivacyPage() {
  return <article className="wrap page prose-page">
    <PageIntro title={["Privasi", "Privacy"]} description={["Pilihan yang kamu simpan tetap berada di browser ini.", "Your saved choices stay in this browser."]} />
    <h2><Text copy={["Penyimpanan di browser", "Browser storage"]} /></h2>
    <p><Text copy={["Pilihan Compare, pencarian terakhir, tema, dan bahasa disimpan melalui localStorage. Kamu bisa menghapus data situs melalui pengaturan browser.",
      "Compare selections, recent searches, theme, and language are kept in localStorage. You can remove them by clearing site data in your browser settings."]} /></p>
    <h2><Text copy={["Data situs", "Site data"]} /></h2>
    <p><Text copy={["Cari Aja Dulu bisa digunakan tanpa akun. Pilihan dan aktivitasmu tidak disimpan di server. Tautan Compare berisi identitas model yang kamu bagikan.",
      "Use Cari Aja Dulu without an account. We keep your selections and activity off the server. A Compare link includes the model identifiers you share."]} /></p>
    <h2><Text copy={["YouTube dan tautan eksternal", "YouTube and external links"]} /></h2>
    <p><Text copy={["Thumbnail video menggunakan layanan YouTube. Saat membuka video atau sumber eksternal, pengaturan privasi penyedia tersebut berlaku.",
      "Video thumbnails use YouTube services. When you open a video or an external source, that provider’s privacy settings apply."]} /></p>
    <div className="actions mt-4">
      <a className="text-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"><Text copy={["Kebijakan Privasi Google", "Google Privacy Policy"]} /></a>
      <a className="text-link" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer"><Text copy={["Persyaratan Layanan YouTube", "YouTube Terms of Service"]} /></a>
    </div>
    <h2><Text copy={["Model 3D dari Sketchfab", "3D models from Sketchfab"]} /></h2>
    <p><Text copy={["Pratinjau model tersimpan di situs ini. Galeri utama di Beranda menghubungi Sketchfab saat dibuka. Pratinjau lain memuat pemutar setelah kamu memilih Lihat 3D. Kebijakan privasi Sketchfab berlaku saat pemutar dibuka.",
      "Model previews are hosted on this site. The featured viewer on Home connects to Sketchfab on page load. Other previews load the viewer when you select View in 3D. Sketchfab’s privacy policy applies while the viewer is open."]} /></p>
    <div className="actions mt-4">
      <a className="text-link" href="https://sketchfab.com/privacy" target="_blank" rel="noopener noreferrer"><Text copy={["Kebijakan Privasi Sketchfab", "Sketchfab Privacy Policy"]} /></a>
    </div>
  </article>;
}
