"use client";

import Link from "next/link";
import { Copy, Plus, Smartphone, Trash2, X } from "lucide-react";
import { useState, useSyncExternalStore, type CSSProperties } from "react";
import { updateSelections, useSelections } from "@/components/layout/providers";
import { useCopy, useLocale } from "@/components/layout/locale";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/sections";
import { imageLabel, ModelCredit, PhoneImage, PhonePrice, PriceNote } from "@/components/phone/card";
import { getModel3d, getPhone, phones } from "@/lib/data/catalog";
import { formatSpec, specGroupsFor } from "@/lib/data/labels";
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

export function CompareView({ shared, onClose }: { shared?: string[]; onClose: () => void }) {
  const t = useCopy();
  const locale = useLocale();
  const { compared } = useSelections();
  const [feedback, setFeedback] = useState("");
  const [choice, setChoice] = useState("");
  const [differentOnly, setDifferentOnly] = useState(false);
  const [edited, setEdited] = useState<string[]>();
  const origin = useSyncExternalStore(subscribeOrigin, readOrigin, serverOrigin);
  const slugs = (edited ?? shared ?? compared).filter((slug) => Boolean(getPhone(slug)));
  const selected = slugs.map((slug) => getPhone(slug)!);
  const fields = specGroupsFor(locale).flatMap((group) => group.fields).filter(([key]) =>
    compareFields.includes(key) && (!differentOnly || differs(selected.map((phone) => phone.specs[key]))));
  const pricesDiffer = differs(selected.map((phone) => phone.priceIdr));

  function save(selection: string[]) {
    updateSelections((state) => ({ ...state, compared: selection }));
    if (shared) setEdited(selection);
  }
  function toggle(slug: string) {
    const result = toggleCompared(slugs, slug);
    if (result.status === "limited") {
      setFeedback(t("Compare memuat maksimal tiga HP. Hapus satu pilihan untuk melanjutkan.", "You can compare up to three phones. Remove one to continue."));
      return;
    }
    save(result.selected);
    setFeedback(result.status === "added" ? t("HP ditambahkan ke Compare.", "Phone added to Compare.") : t("HP dikeluarkan dari Compare.", "Phone removed from Compare."));
    setChoice("");
  }
  const shareUrl = "/explore?compare=1&phones=" + compareSlugs(slugs).join(",");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(new URL(shareUrl, window.location.origin).href);
      setFeedback(t("Tautan perbandingan disalin.", "Comparison link copied."));
    } catch {
      setFeedback(t("Salin tautan dari kolom bagikan.", "Copy the link from the share field."));
      document.querySelector<HTMLInputElement>("#compare-link")?.select();
    }
  }

  return (
    <>
      <form className="compare-toolbar" onSubmit={(event) => { event.preventDefault(); if (choice) toggle(choice); }}>
        <label className="field">{t("Tambah smartphone", "Add a phone")}
          <select value={choice} onChange={(event) => setChoice(event.target.value)}>
            <option value="">{t("Pilih dari katalog", "Choose from the catalog")}</option>
            {phones.filter((phone) => !slugs.includes(phone.slug)).map((phone) => <option key={phone.slug} value={phone.slug}>{phone.name}</option>)}
          </select>
        </label>
        <Button variant="primary" disabled={!choice} type="submit"><Plus size={18} /> {t("Tambah", "Add")}</Button>
        {!!slugs.length && <Button type="button" variant="ghost" onClick={() => { save([]); setChoice(""); setFeedback(t("Compare dikosongkan.", "Comparison cleared.")); }}><Trash2 size={17} /> {t("Kosongkan", "Clear")}</Button>}
      </form>
      <p className="muted compare-feedback" role="status">{feedback}</p>
      {!slugs.length ? <Empty title={t("Belum ada HP yang dipilih", "No phones selected")} icon={Smartphone}
        action={<Button asChild variant="primary"><Link href="/explore" onClick={onClose}>{t("Cari smartphone", "Browse phones")}</Link></Button>}>
        {t("Tambahkan dua atau tiga smartphone untuk melihat spesifikasinya berdampingan.", "Add two or three phones to see their specifications side by side.")}
      </Empty> : (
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
              <thead><tr><th scope="col">{t("Spesifikasi", "Specs")}</th>{selected.map((phone) => { const model = getModel3d(phone.slug); return <th scope="col" key={phone.slug}>
                <div className="compare-product">
                  <Button size="icon" variant="ghost" className="compare-remove" aria-label={t("Hapus ", "Remove ") + phone.name} onClick={() => toggle(phone.slug)}><X size={17} /></Button>
                  <PhoneImage phone={phone} /><small className="muted">{imageLabel(phone, locale)}</small>
                  <Link className="text-link" href={"/phones/" + phone.slug} onClick={onClose}>{phone.name}</Link>
                  {model && <ModelCredit model={model} />}
                </div>
              </th>; })}</tr></thead>
              <tbody>
                {(!differentOnly || pricesDiffer) && <tr><th scope="row">{t("Harga referensi", "Reference price")}</th>
                  {selected.map((phone) => <td key={phone.slug} className={pricesDiffer && phone.priceIdr !== null ? "different" : undefined}><PhonePrice phone={phone} /></td>)}
                </tr>}
                {fields.map(([key, label, unit]) => {
                  const different = differs(selected.map((phone) => phone.specs[key]));
                  return <tr key={key}><th scope="row">{label}</th>{selected.map((phone) =>
                    <td key={phone.slug} className={different && phone.specs[key] !== null ? "different" : undefined}>{formatSpec(phone.specs[key], unit, locale)}</td>)}</tr>;
                })}
                {differentOnly && !pricesDiffer && fields.length === 0 && <tr><td colSpan={selected.length + 1}>{t("Belum ada perbedaan dari data yang tersedia.", "No differences in the available data.")}</td></tr>}
              </tbody>
            </table>
          </div>
          {(!differentOnly || pricesDiffer) && selected.some((phone) => phone.priceSource) && <PriceNote className="compare-note" />}
          <div className="compare-share">
            <label className="field" htmlFor="compare-link">{t("Tautan bagikan", "Share link")}<input id="compare-link" value={origin + shareUrl} readOnly /></label>
            <Button onClick={copyLink}><Copy size={17} /> {t("Salin tautan", "Copy link")}</Button>
          </div>
        </>
      )}
    </>
  );
}
