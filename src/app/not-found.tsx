import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/ui/sections";

export default function NotFound() {
  return <div className="wrap page">
    <PageIntro title="Halaman belum ditemukan" label="404" description="Periksa alamat atau cari model lain di katalog." />
    <Button asChild variant="primary"><Link href="/explore">Buka Explore</Link></Button>
  </div>;
}
