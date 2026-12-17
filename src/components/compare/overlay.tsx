"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useCopy } from "@/components/layout/locale";
import { compareSlugs } from "@/lib/storage/selections";
import { CompareView } from "./compare";
import { CompareAction } from "./context";

function CompareLink({ open }: { open: (selection?: string[]) => void }) {
  const params = useSearchParams();
  const requested = params.get("compare") === "1";
  const models = params.get("phones");
  useEffect(() => {
    if (requested) open(models === null ? undefined : compareSlugs(models.split(",")));
  }, [models, open, requested]);
  return null;
}

export function CompareOverlay({ children }: { children: ReactNode }) {
  const t = useCopy();
  const [session, setSession] = useState<{ shared?: string[] } | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((shared?: string[]) => {
    returnFocus.current = document.activeElement instanceof HTMLElement && document.activeElement !== document.body
      ? document.activeElement : null;
    setSession({ shared });
  }, []);
  const openFromButton = useCallback(() => open(), [open]);

  function close() {
    setSession(null);
    const url = new URL(window.location.href);
    if (url.searchParams.get("compare") !== "1") return;
    url.searchParams.delete("compare");
    url.searchParams.delete("phones");
    window.history.replaceState(null, "", url);
  }

  return <CompareAction.Provider value={openFromButton}>
    <Suspense><CompareLink open={open} /></Suspense>
    <div inert={session !== null}>{children}</div>
    <Dialog open={session !== null} onOpenChange={(visible) => { if (!visible) close(); }}>
      <DialogContent
        className="compare-dialog"
        hideDescription
        title={t("Bandingkan HP", "Compare phones")}
        description={t("Bandingkan spesifikasi hingga tiga HP.", "Compare specifications for up to three phones.")}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          (returnFocus.current?.isConnected ? returnFocus.current : document.querySelector<HTMLElement>("main"))?.focus();
        }}
      >
        <CompareView shared={session?.shared} onClose={close} />
      </DialogContent>
    </Dialog>
  </CompareAction.Provider>;
}
