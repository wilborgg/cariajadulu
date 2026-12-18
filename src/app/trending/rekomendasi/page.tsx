import { RecommendationBrowser } from "@/components/home/recommendations";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Rekomendasi Kreator", "/trending/rekomendasi",
  "Rekomendasi HP dari kreator teknologi per rentang harga, lengkap dengan harga katalog dan catatan kreator.");

export default function RecommendationPage() {
  return <RecommendationBrowser />;
}
