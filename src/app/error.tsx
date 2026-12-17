"use client";

import { Text } from "@/components/layout/locale";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="wrap page"><h1 className="sr-only"><Text copy={["Halaman bermasalah", "Page error"]} /></h1>
    <Empty title={["Ada kendala saat memuat halaman", "The page couldn’t load"]} action={<div className="actions">
      <Button variant="primary" onClick={reset}><Text copy={["Coba lagi", "Try again"]} /></Button>
      <Button asChild><Link href="/explore"><Text copy={["Buka Explore", "Browse phones"]} /></Link></Button>
    </div>}><Text copy={["Coba muat lagi atau lanjutkan pencarianmu lewat katalog.", "Try reloading or continue your search in the catalog."]} /></Empty>
  </div>;
}
