"use client";

import { Box, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useCopy } from "@/components/layout/locale";
import { Button } from "@/components/ui/button";
import type { Model3d } from "@/lib/data/schema";

export function Viewer3d({ model, children }: { model: Model3d; children: ReactNode }) {
  const t = useCopy();
  const [loaded, setLoaded] = useState(false);
  const id = useId();
  const sourceId = useId();
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => { if (loaded) frame.current?.focus(); }, [loaded]);
  return <div className="inline-viewer">
    <div className="gallery-art" id={id}>
      {loaded ? <iframe ref={frame} title={t("Model 3D di Sketchfab: ", "3D model on Sketchfab: ") + model.title}
        src={"https://sketchfab.com/models/" + model.uid + "/embed?autostart=1&autospin=0&animation_autoplay=0&dnt=1"}
        allow="autoplay; fullscreen" allowFullScreen /> : children}
    </div>
    <div className="gallery-controls">
      <Button aria-expanded={loaded} aria-controls={id} aria-describedby={sourceId} onClick={() => setLoaded(!loaded)}>
        {loaded ? <X size={17} /> : <Box size={17} />}
        {loaded ? t("Tutup model 3D", "Close 3D model") : t("Lihat 3D", "View in 3D")}
      </Button>
      <p id={sourceId} className="muted">{t("Viewer Sketchfab dimuat saat kamu membukanya.", "The Sketchfab viewer loads when you open it.")}</p>
    </div>
  </div>;
}
