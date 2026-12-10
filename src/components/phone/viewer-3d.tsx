"use client";

import { Box } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Model3d } from "@/lib/data/schema";

export function Viewer3d({ model }: { model: Model3d }) {
  const [loaded, setLoaded] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (loaded) frame.current?.focus();
  }, [loaded]);
  return (
    <div className="viewer-3d">
      {loaded ? <iframe ref={frame} title={"Model 3D " + model.title + " dari Sketchfab"}
        src={"https://sketchfab.com/models/" + model.uid + "/embed?autostart=1&dnt=1"}
        allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen /> : <div className="viewer-placeholder">
        <Box size={40} aria-hidden="true" />
        <p>Model dimuat dari Sketchfab, layanan pihak ketiga. Setelah dimuat, browser kamu terhubung ke server Sketchfab.</p>
        <Button variant="primary" onClick={() => setLoaded(true)}>Muat model 3D</Button>
      </div>}
    </div>
  );
}
