"use client";

import Link from "next/link";
import { Bookmark, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";
import { getPhone } from "@/lib/data/catalog";
import { PhoneCard, PriceNote } from "./card";
import { ComparisonTray, usePhoneActions } from "./actions";

export function Watchlist() {
  const { saved, removeSaved } = usePhoneActions();
  const phones = saved.flatMap((slug) => {
    const phone = getPhone(slug);
    return phone ? [phone] : [];
  });
  return phones.length ? <>
    <div className="section-header"><h2>{phones.length} HP tersimpan</h2>
      <Button variant="ghost" onClick={() => removeSaved(saved)}><Trash2 size={17} /> Kosongkan Watchlist</Button>
    </div>
    <PriceNote className="grid-note" />
    <div className="product-grid">{phones.map((phone) => <PhoneCard phone={phone} key={phone.slug} watchlist />)}</div>
    <ComparisonTray />
  </> : <Empty title="Watchlist masih kosong" icon={Bookmark}
    action={<Button asChild variant="primary"><Link href="/explore">Jelajahi smartphone</Link></Button>}>
    Simpan HP dari katalog atau halaman detail agar mudah ditemukan lagi di browser ini.
  </Empty>;
}
