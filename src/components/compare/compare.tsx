"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Copy, GitCompareArrows, Plus, Trash2, X } from "lucide-react";
import { useState, useSyncExternalStore, type CSSProperties } from "react";
import { updateSelections, useNotice, useSelections } from "@/components/layout/providers";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";
import { imageLabel, PhoneImage, PhonePrice, PriceNote } from "@/components/phone/card";
import { getPhone, phones } from "@/lib/data/catalog";
import { formatSpec, specGroups } from "@/lib/data/labels";
import type { Phone } from "@/lib/data/schema";
import { compareLimit, compareSlugs, toggleCompared } from "@/lib/storage/selections";

const compareFields: (keyof Phone["specs"])[] = [
  "chipset", "ramGb", "storageGb", "os", "display", "resolution", "refreshHz", "rearCamera",
  "frontCamera", "batteryMah", "chargingW", "weightG", "ipRating",
];
const subscribeOrigin = () => () => undefined;
const readOrigin = () => window.location.origin;
const serverOrigin = () => "";

export function differs(values: (string | number | null)[]) {
  return new Set(values.filter((value) => value !== null)).size > 1;
}

export function CompareView() {
  const params = useSearchParams();
  const { compared } = useSelections();
  const notice = useNotice();
  const [choice, setChoice] = useState("");
  const [differentOnly, setDifferentOnly] = useState(false);
  const origin = useSyncExternalStore(subscribeOrigin, readOrigin, serverOrigin);
  const shared = params.get("phones");
  const slugs = (shared === null ? compared : compareSlugs(shared.split(","))).filter((slug) => Boolean(getPhone(slug)));
  const selected = slugs.map((slug) => getPhone(slug)!);
  const fields = specGroups.flatMap((group) => group.fields).filter(([key]) =>
    compareFields.includes(key) && (!differentOnly || differs(selected.map((phone) => phone.specs[key]))));
  const pricesDiffer = differs(selected.map((phone) => phone.priceIdr));

  function save(selection: string[]) {
    updateSelections((state) => ({ ...state, compared: selection }));
    if (shared !== null) {
      window.history.replaceState(null, "", selection.length ? "/compare?phones=" + selection.join(",") : "/compare");
    }
  }
  function toggle(slug: string) {
    const result = toggleCompared(slugs, slug);
    if (result.status === "limited") {
      notice({ text: "Compare memuat maksimal tiga HP. Hapus satu pilihan untuk melanjutkan." });
      return;
    }
    save(result.selected);
    notice({ text: result.status === "added" ? "HP ditambahkan ke Compare." : "HP dikeluarkan dari Compare." });
    setChoice("");
  }
  const shareUrl = slugs.length ? "/compare?phones=" + slugs.join(",") : "/compare";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(new URL(shareUrl, window.location.origin).href);
      notice({ text: "Tautan perbandingan disalin." });
    } catch {
      notice({ text: "Salin tautan dari kolom bagikan." });
      document.querySelector<HTMLInputElement>("#compare-link")?.select();
    }
  }

  return (
    <>
      <form className="compare-toolbar" onSubmit={(event) => { event.preventDefault(); if (choice) toggle(choice); }}>
        <label className="field">Tambah smartphone
          <select value={choice} onChange={(event) => setChoice(event.target.value)}>
            <option value="">Pilih dari katalog</option>
            {phones.filter((phone) => !slugs.includes(phone.slug)).map((phone) => <option key={phone.slug} value={phone.slug}>{phone.name}</option>)}
          </select>
        </label>
        <Button variant="primary" disabled={!choice} type="submit"><Plus size={18} /> Tambah</Button>
        {!!slugs.length && <Button type="button" variant="ghost" onClick={() => { save([]); setChoice(""); notice({ text: "Compare dikosongkan." }); }}><Trash2 size={17} /> Kosongkan</Button>}
      </form>
      {!slugs.length ? <Empty title="Belum ada HP yang dipilih" icon={GitCompareArrows}
        action={<Button asChild variant="primary"><Link href="/explore">Cari smartphone</Link></Button>}>
        Tambahkan dua atau tiga smartphone untuk melihat spesifikasinya berdampingan.
      </Empty> : (
        <>
          <div className="compare-summary">
            <p><strong>{slugs.length} dari {compareLimit} HP dipilih</strong></p>
            {slugs.length > 1 && <label className="check-label">
              <input type="checkbox" checked={differentOnly} onChange={(event) => setDifferentOnly(event.target.checked)} />
              Tampilkan perbedaan saja
            </label>}
          </div>
          <p className="muted compare-hint">Geser tabel bila kolom belum terlihat. Warna menandai perbedaan data yang tersedia.</p>
          <div className="compare-scroll" tabIndex={0} role="region" aria-label="Tabel perbandingan yang dapat digeser">
            <table className="compare-table" style={{ "--compare-columns": selected.length } as CSSProperties}>
              <thead><tr><th scope="col">Spesifikasi</th>{selected.map((phone) => <th scope="col" key={phone.slug}>
                <div className="compare-product">
                  <Button size="icon" variant="ghost" className="compare-remove" aria-label={"Hapus " + phone.name} onClick={() => toggle(phone.slug)}><X size={17} /></Button>
                  <PhoneImage phone={phone} /><small className="muted">{imageLabel(phone)}</small>
                  <Link className="text-link" href={"/phones/" + phone.slug}>{phone.name}</Link>
                </div>
              </th>)}</tr></thead>
              <tbody>
                {(!differentOnly || pricesDiffer) && <tr><th scope="row">Harga referensi</th>
                  {selected.map((phone) => <td key={phone.slug} className={pricesDiffer && phone.priceIdr !== null ? "different" : undefined}><PhonePrice phone={phone} /></td>)}
                </tr>}
                {fields.map(([key, label, unit]) => {
                  const different = differs(selected.map((phone) => phone.specs[key]));
                  return <tr key={key}><th scope="row">{label}</th>{selected.map((phone) =>
                    <td key={phone.slug} className={different && phone.specs[key] !== null ? "different" : undefined}>{formatSpec(phone.specs[key], unit)}</td>)}</tr>;
                })}
                {differentOnly && !pricesDiffer && fields.length === 0 && <tr><td colSpan={selected.length + 1}>Belum ada perbedaan dari data yang tersedia.</td></tr>}
              </tbody>
            </table>
          </div>
          {(!differentOnly || pricesDiffer) && selected.some((phone) => phone.priceSource) && <PriceNote className="compare-note" />}
          <div className="compare-share">
            <label className="field" htmlFor="compare-link">Tautan bagikan<input id="compare-link" value={origin + shareUrl} readOnly /></label>
            <Button onClick={copyLink}><Copy size={17} /> Salin tautan</Button>
          </div>
        </>
      )}
    </>
  );
}
