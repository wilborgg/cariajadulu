"use client";

import { useState } from "react";
import { PhoneImage } from "./card";
import { Button } from "@/components/ui/button";
import type { Phone } from "@/lib/data/schema";

export function Gallery({ phone }: { phone: Phone }) {
  const [back, setBack] = useState(false);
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
