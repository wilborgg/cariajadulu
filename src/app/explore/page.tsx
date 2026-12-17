import { Text } from "@/components/layout/locale";
import { Suspense } from "react";
import { ExploreCatalog } from "@/components/phone/explore";
import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Phones", "/explore");

export default function ExplorePage() {
  return <div className="wrap page">
    <PageIntro label={["Katalog smartphone", "Phone catalog"]} title={["Jelajahi smartphone", "Explore phones"]} description={["Saring pilihan berdasarkan budget dan spesifikasi yang penting buatmu.", "Explore phones by budget and the specifications that matter to you."]} />
    <Suspense fallback={<div className="skeleton" role="status"><Text copy={["Memuat katalog…", "Loading catalog…"]} /></div>}><ExploreCatalog /></Suspense>
  </div>;
}
