import { Text } from "@/components/layout/locale";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/ui/sections";

export default function NotFound() {
  return <div className="wrap page">
    <PageIntro title={["Halaman belum ditemukan", "Page not found"]} label="404" description={["Periksa alamat atau cari model lain di katalog.", "Check the address or look for a model in the catalog."]} />
    <Button asChild variant="primary"><Link href="/explore"><Text copy={["Buka Explore", "Browse phones"]} /></Link></Button>
  </div>;
}
