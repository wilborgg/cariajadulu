"use client";

import { useSyncExternalStore } from "react";
import { localize, type Copy, type Locale } from "@/lib/i18n";

const key = "cari-aja-dulu:locale";
const serverLocale = (): Locale => "id";

function readLocale(): Locale {
  return document.documentElement.lang === "en" ? "en" : "id";
}

const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

function syncLocale(event: StorageEvent) {
  if (event.key === key || event.key === null) {
    document.documentElement.lang = event.key === key && event.newValue === "en" ? "en" : "id";
  }
}

function subscribe(change: () => void) {
  listeners.add(change);
  if (!observer) {
    observer = new MutationObserver(() => listeners.forEach((listen) => listen()));
    observer.observe(document.documentElement, { attributeFilter: ["lang"] });
    window.addEventListener("storage", syncLocale);
  }
  return () => {
    listeners.delete(change);
    if (listeners.size) return;
    observer?.disconnect();
    observer = null;
    window.removeEventListener("storage", syncLocale);
  };
}

export const useLocale = () => useSyncExternalStore(subscribe, readLocale, serverLocale);
export function useCopy() {
  const locale = useLocale();
  return (indonesian: string, english: string) => localize(locale, [indonesian, english]);
}

export function Text({ copy }: { copy: Copy }) {
  return localize(useLocale(), copy);
}

export function LanguageToggle({ className = "", labelledBy }: { className?: string; labelledBy?: string }) {
  const locale = useLocale();
  function choose(next: Locale) {
    document.documentElement.lang = next;
    try { localStorage.setItem(key, next); } catch { /* Preferensi sesi tetap berlaku. */ }
  }
  return <div className={("language-toggle " + className).trim()} role="group"
    aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : localize(locale, ["Bahasa", "Language"])}>
    {/* Nama aksesibel diawali teks yang terlihat (WCAG 2.5.3) agar perintah suara "ID" atau "EN" tetap mengenai tombolnya. */}
    <button type="button" lang="id" aria-label="ID, Bahasa Indonesia" aria-pressed={locale === "id"} onClick={() => choose("id")}>ID</button>
    <button type="button" lang="en" aria-label="EN, English" aria-pressed={locale === "en"} onClick={() => choose("en")}>EN</button>
  </div>;
}
