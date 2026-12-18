import { Text } from "@/components/layout/locale";
import { BrowseOptions } from "@/components/home/home";
import { OpenComparisonButton } from "@/components/phone/actions";
import { Suspense } from "react";
import { ExploreCatalog } from "@/components/phone/explore";
import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Katalog", "/explore");

export default function ExplorePage() {
  return <div className="wrap page">
    <PageIntro label={["Katalog smartphone", "Phone catalog"]} title={["Jelajahi smartphone", "Explore phones"]} description={["Saring pilihan berdasarkan budget dan spesifikasi yang penting buatmu.", "Explore phones by budget and the specifications that matter to you."]}><div className="actions mt-4"><OpenComparisonButton /></div></PageIntro>
    <Suspense fallback={<div className="skeleton" role="status"><Text copy={["Memuat katalog…", "Loading catalog…"]} /></div>}><ExploreCatalog /></Suspense>
    <BrowseOptions />
  </div>;
}
