"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="wrap page"><h1 className="sr-only">Halaman bermasalah</h1>
    <Empty title="Ada kendala saat memuat halaman" action={<div className="actions">
      <Button variant="primary" onClick={reset}>Coba lagi</Button>
      <Button asChild><Link href="/explore">Buka Explore</Link></Button>
    </div>}>Coba muat lagi atau lanjutkan pencarianmu lewat katalog.</Empty>
  </div>;
}
