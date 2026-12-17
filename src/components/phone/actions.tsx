"use client";

import { Smartphone, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useOpenCompare } from "@/components/compare/context";
import { useNotice, useSelections, updateSelections } from "@/components/layout/providers";
import { useCopy } from "@/components/layout/locale";
import { Button } from "@/components/ui/button";
import { getPhone } from "@/lib/data/catalog";
import { toggleCompared } from "@/lib/storage/selections";
import type { Phone } from "@/lib/data/schema";

function usePhoneActions() {
  const t = useCopy();
  const notify = useNotice();
  const { compared } = useSelections();

  function changeCompare(phone: Phone) {
    updateSelections((state) => {
      const result = toggleCompared(state.compared, phone.slug);
      const messages = {
        added: t(phone.name + " ditambahkan ke Compare.", phone.name + " added to Compare."),
        removed: t(phone.name + " dikeluarkan dari Compare.", phone.name + " removed from Compare."),
        limited: t("Compare memuat maksimal tiga HP. Hapus satu pilihan untuk melanjutkan.", "You can compare up to three phones. Remove one to continue."),
      };
      notify({ text: messages[result.status] });
      return { ...state, compared: result.selected };
    });
  }
  return { compared, changeCompare };
}

export function PhoneActions({ phone, labeled = false }: { phone: Phone; labeled?: boolean }) {
  const t = useCopy();
  const { compared, changeCompare } = usePhoneActions();
  const selected = compared.includes(phone.slug);
  return <div className="actions phone-actions">
    <Button size={labeled ? "default" : "icon"} aria-label={t("Bandingkan ", "Compare ") + phone.name}
      aria-pressed={selected} onClick={() => changeCompare(phone)}>
      <Smartphone size={18} aria-hidden="true" />
      {labeled && (selected ? t("Dipilih", "Selected") : t("Bandingkan", "Compare"))}
    </Button>
  </div>;
}

export function OpenComparisonButton({ count }: { count?: number }) {
  const open = useOpenCompare();
  const t = useCopy();
  return <Button variant={count ? "primary" : "secondary"} onClick={open}>
    <Smartphone size={17} aria-hidden="true" />
    {count ? t("Buka Compare", "Open Compare") : t("Bandingkan HP", "Compare phones")}
  </Button>;
}

export function ComparisonTray() {
  const t = useCopy();
  const { compared, changeCompare } = usePhoneActions();
  const reduced = useReducedMotion();
  const selected = compared.flatMap((slug) => {
    const phone = getPhone(slug);
    return phone ? [phone] : [];
  });
  return <AnimatePresence initial={false}>
    {selected.length > 0 && <motion.aside className="compare-tray" aria-label={t("Pilihan Compare", "Selected phones")}
      initial={reduced ? false : { opacity: 0, transform: "translateY(12px)" }}
      animate={{ opacity: 1, transform: "translateY(0)" }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, transform: "translateY(12px)" }}
      transition={{ duration: reduced ? 0 : .18, ease: [0.23, 1, 0.32, 1] }}>
      <div className="tray-items">
        <strong>{selected.length}/3 {t("HP dipilih", "phones selected")}</strong>
        <div className="tray-chips">{selected.map((phone) =>
          <Button key={phone.slug} variant="ghost" className="tray-chip" aria-label={t("Hapus " + phone.name + " dari Compare", "Remove " + phone.name + " from Compare")}
            onClick={() => changeCompare(phone)}>{phone.name}<X size={14} aria-hidden="true" /></Button>)}
        </div>
      </div>
      <OpenComparisonButton count={selected.length} />
    </motion.aside>}
  </AnimatePresence>;
}
