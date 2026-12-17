import { Finder } from "@/components/finder/finder";
import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Smart Finder", "/smart-finder");

export default function SmartFinderPage() {
  return <div className="wrap page">
    <PageIntro label="Smart Finder" title={["Bingung Pilih HP? Cari yang Cocok Buat Kamu.", "Need a new phone? Find your match."]}
      description={["Ikuti tiga langkah untuk menemukan opsi sesuai anggaran dan prioritasmu.", "Follow three steps to find options that meet your budget and priorities."]} />
    <Finder />
  </div>;
}
