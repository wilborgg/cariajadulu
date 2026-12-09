import { Suspense } from "react";
import { CompareView } from "@/components/compare/compare";
import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Compare", "/compare");

export default function ComparePage() {
  return <div className="wrap page">
    <PageIntro label="Compare" title="Bandingkan HP" description="Lihat perbedaan harga referensi dan spesifikasi hingga tiga smartphone dalam satu tabel." />
    <Suspense fallback={<div className="skeleton" role="status">Memuat perbandingan…</div>}><CompareView /></Suspense>
  </div>;
}
