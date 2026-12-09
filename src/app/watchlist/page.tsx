import { Watchlist } from "@/components/phone/watchlist";
import { PageIntro } from "@/components/ui/sections";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Watchlist", "/watchlist");

export default function WatchlistPage() {
  return <div className="wrap page">
    <PageIntro label="Watchlist" title="HP yang kamu simpan" description="Daftar ini tersimpan di browser yang sedang kamu gunakan." />
    <Watchlist />
  </div>;
}
