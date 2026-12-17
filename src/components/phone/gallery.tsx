"use client";

import { getModel3d } from "@/lib/data/catalog";
import { useCopy } from "@/components/layout/locale";
import { ModelCredit, PhoneImage } from "./card";
import { Viewer3d } from "./viewer-3d";
import type { Phone } from "@/lib/data/schema";

export function Gallery({ phone }: { phone: Phone }) {
  const model = getModel3d(phone.slug);
  const t = useCopy();
  return <figure id="model-3d" className="gallery">
    {model ? <Viewer3d model={model}><PhoneImage phone={phone} /></Viewer3d> :
      <div className="gallery-art"><PhoneImage phone={phone} /></div>}
    <figcaption>
      {model ? <>
        <ModelCredit model={model} />
        <span className="block mt-1">{t("Model komunitas. Warna dan dimensi dapat berbeda dari produk.", "Community model. Color and dimensions may differ from the product.")}</span>
      </> : t("Ilustrasi netral · Model 3D belum tersedia", "Generic illustration · 3D model unavailable")}
    </figcaption>
  </figure>;
}
