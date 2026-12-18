import { Finder } from "@/components/finder/finder";
import { PageIntro } from "@/components/ui/sections";
import { phones } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Smart Finder", "/smart-finder");

export default function SmartFinderPage() {
  return <div className="wrap page">
    <PageIntro title={["Bingung pilih HP? Cari yang cocok buat kamu.", "Need a new phone? Find your match."]}
      description={["Jawab tiga langkah singkat. Kami saring dari " + phones.length + " HP di katalog sesuai budget dan prioritasmu.", "Answer three short steps to filter the catalog by your budget and priorities."]} />
    <Finder />
  </div>;
}
