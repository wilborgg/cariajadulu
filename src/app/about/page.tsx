import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Tentang Kami", "/about");

export default function AboutPage() {
  return <article className="wrap page prose-page">
    <PageIntro title="Tentang Cari Aja Dulu" description="Sebelum Beli HP, Cari Aja Dulu." />
    <h2>Memilih smartphone sesuai kebutuhan</h2>
    <p>Telusuri spesifikasi, bandingkan beberapa perangkat, baca ulasan kreator, dan simpan kandidat untuk dipertimbangkan kembali.</p>
    <h2>Proyek mahasiswa</h2>
    <p>Cari Aja Dulu dikembangkan untuk mata kuliah COMP6800001 Human and Computer Interaction di BINUS University, tahun akademik 2026–2027 Semester 1.</p>
  </article>;
}
