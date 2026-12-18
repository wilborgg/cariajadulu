"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useOpenCompare } from "@/components/compare/context";
import { useNotice, useSelections, updateSelections } from "@/components/layout/providers";
import { useCopy } from "@/components/layout/locale";
import { Button } from "@/components/ui/button";
import { CompareIcon } from "@/components/ui/icons";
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
        added: t(phone.name + " ditambahkan ke Bandingkan.", phone.name + " added to Compare."),
        removed: t(phone.name + " dikeluarkan dari Bandingkan.", phone.name + " removed from Compare."),
        limited: t("Maksimal 3 HP. Hapus salah satu dulu untuk menambah yang lain.", "You can compare up to three phones. Remove one to continue."),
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
      <CompareIcon size={17} />
      {labeled && (selected ? t("Dipilih", "Selected") : t("Bandingkan", "Compare"))}
    </Button>
  </div>;
}

export function OpenComparisonButton({ count }: { count?: number }) {
  const open = useOpenCompare();
  const t = useCopy();
  return <Button variant={count ? "primary" : "secondary"} onClick={open}>
    <CompareIcon size={17} />
    {count ? t("Bandingkan " + count + " HP", "Compare " + count + (count === 1 ? " phone" : " phones")) : t("Bandingkan HP", "Compare phones")}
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
    {selected.length > 0 && <motion.aside className="compare-tray" aria-label={t("Pilihan Bandingkan", "Selected phones")}
      initial={reduced ? false : { opacity: 0, transform: "translateY(12px)" }}
      animate={{ opacity: 1, transform: "translateY(0)" }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, transform: "translateY(12px)" }}
      transition={{ duration: reduced ? 0 : .18, ease: [0.23, 1, 0.32, 1] }}>
      <strong>{selected.length} {t("dari", "of")} 3 {t("HP dipilih", "phones selected")}</strong>
      <ul className="tray-names" aria-label="HP yang dipilih">{selected.map((phone) => <li key={phone.slug}>
        <span>{phone.name}</span>
        <button type="button" className="tray-remove" aria-label={t("Hapus ", "Remove ") + phone.name + t(" dari Bandingkan", " from Compare")}
          onClick={() => changeCompare(phone)}><X size={14} aria-hidden="true" /></button>
      </li>)}</ul>
      {selected.length === 1 && <span className="tray-hint">Pilih 1 lagi untuk membandingkan</span>}
      <OpenComparisonButton count={selected.length} />
    </motion.aside>}
  </AnimatePresence>;
}
