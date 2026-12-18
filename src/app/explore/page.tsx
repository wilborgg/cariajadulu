import { Text } from "@/components/layout/locale";
import { Suspense } from "react";
import { ExploreCatalog } from "@/components/phone/explore";
import { PageIntro } from "@/components/ui/sections";
import { phones } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Katalog", "/explore");

export default function ExplorePage() {
  return <div className="wrap page">
    <PageIntro title={["Katalog HP", "Phone catalog"]}
      description={["Saring " + phones.length + " HP berdasarkan budget, kebutuhan, dan spesifikasi yang penting buatmu.", "Filter " + phones.length + " phones by budget, use case, and the specifications that matter to you."]} />
    <Suspense fallback={<div className="skeleton" role="status"><Text copy={["Memuat katalog…", "Loading catalog…"]} /></div>}><ExploreCatalog /></Suspense>
  </div>;
}
