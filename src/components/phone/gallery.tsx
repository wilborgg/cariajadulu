"use client";

import { ArrowUpRight } from "lucide-react";
import { getModel3d } from "@/lib/data/catalog";
import { useCopy } from "@/components/layout/locale";
import { isPhoto, ModelCredit, PhoneImage, photoSource } from "./card";
import { Viewer3d } from "./viewer-3d";
import type { Phone } from "@/lib/data/schema";

export function Gallery({ phone }: { phone: Phone }) {
  const model = getModel3d(phone.slug);
  const photo = isPhoto(phone);
  const t = useCopy();
  const credit = t("Foto: ", "Photo: ") + photoSource(phone);
  return <figure id="model-3d" className="gallery">
    {model ? <Viewer3d model={model} phone={phone} /> :
      <div className={"gallery-art" + (photo ? " gallery-photo" : "")}><PhoneImage phone={phone} /></div>}
    <figcaption>
      {photo
        ? phone.image.sourceUrl ? <a className="text-link" href={phone.image.sourceUrl} target="_blank" rel="noopener noreferrer">
          {credit} <ArrowUpRight size={13} aria-hidden="true" /></a> : credit
        : t("Ilustrasi netral", "Generic illustration")}
      {model && <>
        <span className="block mt-1">{t("Model 3D: ", "3D model: ")}<ModelCredit model={model} /></span>
        <span className="block mt-1">{t("Model komunitas. Warna dan dimensi dapat berbeda dari produk.", "Community model. Color and dimensions may differ from the product.")}</span>
      </>}
    </figcaption>
  </figure>;
}
