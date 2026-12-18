"use client";

import Link from "next/link";
import { Copy, Plus, Smartphone, X } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { updateSelections, useSelections } from "@/components/layout/providers";
import { useCopy, useLocale } from "@/components/layout/locale";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";
import { imageLabel, ModelCredit, PhoneImage, PhonePrice } from "@/components/phone/card";
import { getModel3d, getPhone, phones } from "@/lib/data/catalog";
import { formatPrice, formatSpec, specGroupsFor } from "@/lib/data/labels";
import type { Phone } from "@/lib/data/schema";
import { compareLimit, compareSlugs, toggleCompared } from "@/lib/storage/selections";

const compareFields: (keyof Phone["specs"])[] = [
  "chipset", "ramGb", "storageGb", "os", "display", "resolution", "refreshHz", "rearCamera",
  "frontCamera", "batteryMah", "chargingW", "weightG", "ipRating",
];

export function differs(values: (string | number | null)[]) {
  return new Set(values.filter((value) => value !== null)).size > 1;
}

// Label nilai terbaik hanya dihitung dari data yang tersedia, minimal dua HP dengan nilai berbeda.
const bestRules: Partial<Record<keyof Phone["specs"] | "price", { mode: "max" | "min"; label: string }>> = {
  price: { mode: "min", label: "Termurah" }, ramGb: { mode: "max", label: "Terbesar" },
  storageGb: { mode: "max", label: "Terbesar" }, refreshHz: { mode: "max", label: "Tertinggi" },
  batteryMah: { mode: "max", label: "Terbesar" }, chargingW: { mode: "max", label: "Tercepat" },
  weightG: { mode: "min", label: "Teringan" },
};
export function bestValue(values: (string | number | null)[], mode: "max" | "min") {
  const known = values.filter((value): value is number => typeof value === "number");
  if (known.length < 2 || new Set(known).size < 2) return null;
  return mode === "max" ? Math.max(...known) : Math.min(...known);
}
const BestBadge = ({ label }: { label: string }) => <span className="best-badge">{label}</span>;

export function CompareView({ shared, onClose }: { shared?: string[]; onClose: () => void }) {
  const t = useCopy();
  const locale = useLocale();
  const { compared } = useSelections();
  const [feedback, setFeedback] = useState("");
  const [choice, setChoice] = useState("");
  const [differentOnly, setDifferentOnly] = useState(false);
  const [edited, setEdited] = useState<string[]>();
  const slugs = (edited ?? shared ?? compared).filter((slug) => Boolean(getPhone(slug)));
  const selected = slugs.map((slug) => getPhone(slug)!);
  const groups = specGroupsFor(locale).map((group) => ({ title: group.title, fields: group.fields.filter(([key]) =>
    compareFields.includes(key) && (!differentOnly || differs(selected.map((phone) => phone.specs[key])))) }))
    .filter((group) => group.fields.length > 0);
  const fields = groups.flatMap((group) => group.fields);
  const pricesDiffer = differs(selected.map((phone) => phone.priceIdr));
  const cheapest = bestValue(selected.map((phone) => phone.priceIdr), "min");

  function save(selection: string[]) {
    updateSelections((state) => ({ ...state, compared: selection }));
    if (shared) setEdited(selection);
  }
  function toggle(slug: string) {
    const result = toggleCompared(slugs, slug);
    if (result.status === "limited") {
      setFeedback(t("Maksimal 3 HP. Hapus salah satu dulu untuk menambah yang lain.", "You can compare up to three phones. Remove one to continue."));
      return;
    }
    save(result.selected);
    setFeedback(result.status === "added" ? t("HP ditambahkan ke Bandingkan.", "Phone added to Compare.") : t("HP dikeluarkan dari Bandingkan.", "Phone removed from Compare."));
    setChoice("");
  }

  async function copyLink() {
    const link = new URL("/explore?compare=1&phones=" + compareSlugs(slugs).join(","), window.location.origin).href;
    try {
      await navigator.clipboard.writeText(link);
      setFeedback(t("Tautan perbandingan disalin.", "Comparison link copied."));
    } catch {
      setFeedback(t("Salin tautan ini secara manual: ", "Copy this link manually: ") + link);
    }
  }

  // Mockup 3A hanya menggambarkan keadaan tiga HP terpilih. Form tambah tetap ada selama kuota belum penuh.
  const addForm = slugs.length < compareLimit && <form className="compare-toolbar" onSubmit={(event) => { event.preventDefault(); if (choice) toggle(choice); }}>
    <label className="field">{t("Tambah smartphone", "Add a phone")}
      <select value={choice} onChange={(event) => setChoice(event.target.value)}>
        <option value="">{t("Pilih dari katalog", "Choose from the catalog")}</option>
        {phones.filter((phone) => !slugs.includes(phone.slug)).map((phone) => <option key={phone.slug} value={phone.slug}>{phone.name}</option>)}
      </select>
    </label>
    <Button disabled={!choice} type="submit"><Plus size={18} aria-hidden="true" /> {t("Tambah", "Add")}</Button>
  </form>;

  return (
    <>
      <p className="muted compare-feedback" role="status">{feedback}</p>
      {!slugs.length ? <>
        <Empty title={t("Belum ada HP yang dipilih", "No phones selected")} icon={Smartphone}
          action={<Button asChild variant="primary"><Link href="/explore" onClick={onClose}>{t("Cari smartphone", "Browse phones")}</Link></Button>}>
          {t("Tambahkan dua atau tiga smartphone untuk melihat spesifikasinya berdampingan.", "Add two or three phones to see their specifications side by side.")}
        </Empty>
        {addForm}
      </> : (
        <>
          <div className="compare-summary">
            <p><strong>{slugs.length} {t("dari", "of")} {compareLimit} {t("HP dipilih", "phones selected")}</strong></p>
            {slugs.length > 1 && <label className="check-label">
              <input type="checkbox" checked={differentOnly} onChange={(event) => setDifferentOnly(event.target.checked)} />
              {t("Tampilkan perbedaan saja", "Show differences only")}
            </label>}
          </div>
          <p className="muted compare-hint">{t("Geser tabel untuk melihat HP berikutnya. Warna menandai perbedaan yang terdata.", "Scroll the table to see more phones. Color highlights confirmed differences.")}</p>
          <div className="compare-scroll" tabIndex={0} role="region" aria-label={t("Tabel perbandingan yang dapat digeser", "Scrollable comparison table")}>
            <table className="compare-table" style={{ "--compare-columns": selected.length } as CSSProperties}>
              <thead><tr>
                <th scope="col"><span className="sr-only">{t("Spesifikasi", "Specs")}</span>
                  <span className="compare-legend" aria-hidden="true">Label seperti <b>Terbesar</b> cuma membandingkan data yang tersedia.</span></th>
                {selected.map((phone) => { const model = getModel3d(phone.slug); return <th scope="col" key={phone.slug}>
                  <div className="compare-product">
                    <div className="compare-thumb"><PhoneImage phone={phone} /></div>
                    <div className="compare-product-copy">
                      <span className="compare-brand">{phone.brand}</span>
                      <Link className="compare-name" href={"/phones/" + phone.slug} onClick={onClose}>{phone.name}</Link>
                      <span className="compare-price">{formatPrice(phone.priceIdr, locale)}</span>
                      <small>{model ? <ModelCredit model={model} /> : imageLabel(phone, locale)}</small>
                    </div>
                    <Button size="icon" variant="ghost" className="compare-remove" aria-label={t("Hapus ", "Remove ") + phone.name} onClick={() => toggle(phone.slug)}><X size={17} aria-hidden="true" /></Button>
                  </div>
                </th>; })}
              </tr></thead>
              {(!differentOnly || pricesDiffer) && <tbody>
                <tr className="group-row"><th scope="rowgroup" colSpan={selected.length + 1}>Harga</th></tr>
                <tr><th scope="row">{t("Harga referensi", "Reference price")}</th>
                  {selected.map((phone) => <td key={phone.slug} className={pricesDiffer && phone.priceIdr !== null ? "different" : undefined}>
                    <PhonePrice phone={phone} />{cheapest !== null && phone.priceIdr === cheapest && <BestBadge label={bestRules.price!.label} />}</td>)}
                </tr>
              </tbody>}
              {groups.map((group) => <tbody key={group.title}>
                <tr className="group-row"><th scope="rowgroup" colSpan={selected.length + 1}>{group.title}</th></tr>
                {group.fields.map(([key, label, unit]) => {
                  const values = selected.map((phone) => phone.specs[key]);
                  const different = differs(values);
                  const rule = bestRules[key];
                  const best = rule ? bestValue(values, rule.mode) : null;
                  return <tr key={key}><th scope="row">{label}</th>{selected.map((phone) => {
                    const value = phone.specs[key];
                    return <td key={phone.slug} className={different && value !== null ? "different" : undefined} data-missing={value === null || undefined}>
                      {formatSpec(value, unit, locale)}{best !== null && value === best && <BestBadge label={rule!.label} />}</td>;
                  })}</tr>;
                })}
              </tbody>)}
              {differentOnly && !pricesDiffer && fields.length === 0 && <tbody><tr><td colSpan={selected.length + 1}>{t("Belum ada perbedaan dari data yang tersedia.", "No differences in the available data.")}</td></tr></tbody>}
            </table>
          </div>
          <p className="price-note compare-note">*Harga dapat berubah sewaktu-waktu. Data belum tersedia berarti angkanya belum ada di data katalog kami.</p>
          {addForm}
          <div className="compare-footer">
            <Button variant="ghost" onClick={onClose}>{t("Kembali ke hasil", "Back to results")}</Button>
            <Button variant="primary" onClick={copyLink}><Copy size={17} aria-hidden="true" /> {t("Salin tautan", "Copy link")}</Button>
          </div>
        </>
      )}
    </>
  );
}
