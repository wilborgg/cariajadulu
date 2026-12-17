"use client";

import { Box, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useCopy } from "@/components/layout/locale";
import { Button } from "@/components/ui/button";
import type { Model3d, Phone } from "@/lib/data/schema";
import { PhoneImage } from "./card";

export function Viewer3d({ model, phone }: { model: Model3d; phone: Phone }) {
  const t = useCopy();
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState<"front" | "back">(model.front ? "front" : "back");
  const id = useId();
  const hint = useId();
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => { if (loaded) frame.current?.focus(); }, [loaded]);
  return <div className="inline-viewer">
    <div className="gallery-art" id={id}>
      {loaded ? <iframe ref={frame} title={t("Model 3D di Sketchfab: ", "3D model on Sketchfab: ") + model.title}
        src={"https://sketchfab.com/models/" + model.uid + "/embed?autostart=1&autospin=0&animation_autoplay=0&dnt=1"}
        allow="autoplay; fullscreen" allowFullScreen /> : <>
        <PhoneImage phone={phone} view={view} />
        <span className="art-label">{t("Pratinjau model 3D", "3D model preview")}</span>
      </>}
    </div>
    <div className="gallery-controls">
      {!loaded && model.front && <div className="gallery-views" role="group" aria-label={t("Sudut pratinjau", "Preview angle")}>
        <Button aria-pressed={view === "front"} onClick={() => setView("front")}>{t("Tampak depan", "Front view")}</Button>
        <Button aria-pressed={view === "back"} onClick={() => setView("back")}>{t("Tampak belakang", "Back view")}</Button>
      </div>}
      <Button aria-expanded={loaded} aria-controls={id} aria-describedby={hint} onClick={() => setLoaded(!loaded)}>
        {loaded ? <X size={17} aria-hidden="true" /> : <Box size={17} aria-hidden="true" />}
        {loaded ? t("Tutup viewer 3D", "Close 3D viewer") : t("Buka viewer 3D", "Open 3D viewer")}
      </Button>
      <p id={hint} className="muted">{t("Viewer Sketchfab dimuat saat kamu membukanya.", "The Sketchfab viewer loads when you open it.")}</p>
    </div>
  </div>;
}
