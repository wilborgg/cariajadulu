"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { isPhoto, PhoneImage } from "./card";
import { Button } from "@/components/ui/button";
import type { Phone } from "@/lib/data/schema";

export function Gallery({ phone }: { phone: Phone }) {
  const [back, setBack] = useState(false);
  if (isPhoto(phone)) {
    return (
      <figure className="gallery">
        <div className="gallery-art gallery-photo"><PhoneImage phone={phone} /></div>
        <figcaption>
          {phone.image.sourceUrl ? <a className="text-link" href={phone.image.sourceUrl} target="_blank" rel="noopener noreferrer">
            {phone.image.credit} <ArrowUpRight size={13} aria-hidden="true" /></a> : phone.image.credit}
          <span className="block mt-1">Foto dipakai sementara untuk keperluan tugas kuliah.</span>
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="gallery">
      <div className="gallery-art"><PhoneImage phone={phone} back={back} /></div>
      <div className="gallery-controls" role="group" aria-label="Sudut ilustrasi smartphone">
        <Button aria-pressed={!back} onClick={() => setBack(false)}>Tampak depan</Button>
        <Button aria-pressed={back} onClick={() => setBack(true)}>Tampak belakang</Button>
      </div>
      <figcaption>Ilustrasi netral · {phone.image.credit}</figcaption>
    </figure>
  );
}
