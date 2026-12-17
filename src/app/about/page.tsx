import { Text } from "@/components/layout/locale";
import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Tentang Kami", "/about");

export default function AboutPage() {
  return <article className="wrap page prose-page">
    <PageIntro title={["Tentang Cari Aja Dulu", "About Cari Aja Dulu"]} description={["Sebelum Beli HP, Cari Aja Dulu.", "Before you buy, Cari Aja Dulu."]} />
    <h2><Text copy={["Memilih smartphone sesuai kebutuhan", "Choose a phone that fits your needs"]} /></h2>
    <p><Text copy={["Telusuri spesifikasi, bandingkan beberapa HP, dan tonton ulasan kreator.", "Browse specifications, compare phones side by side, and watch creator reviews."]} /></p>
    <h2><Text copy={["Proyek mahasiswa", "Student project"]} /></h2>
    <p><Text copy={["Cari Aja Dulu dikembangkan untuk mata kuliah COMP6800001 Human and Computer Interaction di BINUS University, tahun akademik 2026–2027 Semester 1.", "Cari Aja Dulu was built for the COMP6800001 Human and Computer Interaction course at BINUS University in the first semester of the 2026–2027 academic year."]} /></p>
  </article>;
}
