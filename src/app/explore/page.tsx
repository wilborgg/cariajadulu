import { Suspense } from "react";
import { ExploreCatalog } from "@/components/phone/explore";
import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Explore", "/explore");

export default function ExplorePage() {
  return <div className="wrap page">
    <PageIntro label="Katalog smartphone" title="Jelajahi smartphone" description="Saring pilihan berdasarkan budget dan spesifikasi yang penting buatmu." />
    <Suspense fallback={<div className="skeleton" role="status">Memuat katalog…</div>}><ExploreCatalog /></Suspense>
  </div>;
}
