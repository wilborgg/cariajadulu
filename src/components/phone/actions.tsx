"use client";

import Link from "next/link";
import { Bookmark, Check, GitCompareArrows, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useNotice, useSelections, updateSelections } from "@/components/layout/providers";
import { Button } from "@/components/ui/button";
import { getPhone } from "@/lib/data/catalog";
import { toggleCompared, toggleSaved, uniqueSlugs } from "@/lib/storage/selections";
import type { Phone } from "@/lib/data/schema";

export function usePhoneActions() {
  const notify = useNotice();
  const { compared, saved } = useSelections();

  function changeCompare(phone: Phone) {
    updateSelections((state) => {
      const result = toggleCompared(state.compared, phone.slug);
      const message = {
        added: phone.name + " ditambahkan ke Compare.",
        removed: phone.name + " dikeluarkan dari Compare.",
        limited: "Compare memuat maksimal tiga HP. Hapus satu pilihan untuk melanjutkan.",
      };
      notify({ text: message[result.status] });
      return { ...state, compared: result.selected };
    });
  }

  function removeSaved(slugs: string[]) {
    updateSelections((state) => ({ ...state, saved: state.saved.filter((slug) => !slugs.includes(slug)) }));
    notify({
      text: slugs.length === 1 ? (getPhone(slugs[0])?.name ?? "HP") + " dihapus dari Watchlist." : "Watchlist dikosongkan.",
      undo: () => updateSelections((state) => ({ ...state, saved: uniqueSlugs([...state.saved, ...slugs]) })),
    });
  }

  function changeSaved(phone: Phone) {
    if (saved.includes(phone.slug)) {
      removeSaved([phone.slug]);
      return;
    }
    const persisted = updateSelections((state) => ({ ...state, saved: toggleSaved(state.saved, phone.slug) }));
    notify({ text: persisted ? phone.name + " masuk Watchlist." : "Penyimpanan browser tidak tersedia. Pilihan berlaku untuk sesi ini." });
  }

  return { compared, saved, changeCompare, changeSaved, removeSaved };
}

const ease = [0.23, 1, 0.32, 1] as const;

function SwapIcon({ state, children }: { state: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.span key={state} className="swap-icon" initial={reduced ? false : { scale: 0.55, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0 } }} transition={{ duration: 0.2, ease }}>
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

export function PhoneActions({ phone, labeled = false, removeLabel = false }: { phone: Phone; labeled?: boolean; removeLabel?: boolean }) {
  const { compared, saved, changeCompare, changeSaved } = usePhoneActions();
  const isCompared = compared.includes(phone.slug);
  const isSaved = saved.includes(phone.slug);
  return (
    <div className="actions phone-actions">
      <Button size={labeled ? "default" : "icon"} aria-label={"Bandingkan " + phone.name} aria-pressed={isCompared} onClick={() => changeCompare(phone)}>
        <SwapIcon state={isCompared ? "on" : "off"}>{isCompared ? <Check size={18} /> : <GitCompareArrows size={18} />}</SwapIcon>
        {labeled && (isCompared ? "Dipilih" : "Bandingkan")}
      </Button>
      <Button size={labeled || removeLabel ? "default" : "icon"} aria-label={(removeLabel ? "Hapus " : "Simpan ") + phone.name}
        aria-pressed={removeLabel ? undefined : isSaved} onClick={() => changeSaved(phone)}>
        {removeLabel ? <X size={16} /> : <SwapIcon state={isSaved ? "on" : "off"}><Bookmark size={18} fill={isSaved ? "currentColor" : "none"} /></SwapIcon>}
        {removeLabel ? "Hapus" : labeled && (isSaved ? "Tersimpan" : "Simpan")}
      </Button>
    </div>
  );
}

export function ComparisonTray() {
  const { compared, changeCompare } = usePhoneActions();
  const reduced = useReducedMotion();
  const selected = compared.flatMap((slug) => {
    const phone = getPhone(slug);
    return phone ? [phone] : [];
  });
  return (
    <AnimatePresence initial={false}>
      {selected.length > 0 && <motion.aside key="tray" className="compare-tray" aria-label="Pilihan Compare"
        initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 24 }} transition={{ duration: 0.24, ease }}>
        <div className="tray-items">
          <strong>{selected.length}/3 HP dipilih</strong>
          <div className="tray-chips">
            <AnimatePresence initial={false} mode="popLayout">
              {selected.map((phone) => (
                <motion.span key={phone.slug} className="chip-motion" layout={reduced ? false : "position"}
                  initial={reduced ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.9 }} transition={{ duration: 0.18, ease }}>
                  <Button variant="ghost" className="tray-chip" aria-label={"Hapus " + phone.name + " dari Compare"} onClick={() => changeCompare(phone)}>
                    {phone.name}<X size={14} />
                  </Button>
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <Button asChild variant="primary"><Link href="/compare">Buka Compare <GitCompareArrows size={17} /></Link></Button>
      </motion.aside>}
    </AnimatePresence>
  );
}
