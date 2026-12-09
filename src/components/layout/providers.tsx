"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, X } from "lucide-react";
import { emptySelections, parseSelections, storageSchema, type Selections } from "@/lib/storage/selections";
import { Button } from "@/components/ui/button";

const storageKey = "cari-aja-dulu:selections:v2";
let cache = emptySelections;
let cachedRaw: string | null = null;
const listeners = new Set<() => void>();
let sessionOnly = false;

function snapshot() {
  if (sessionOnly) return cache;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cache = parseSelections(raw);
    }
  } catch {
    sessionOnly = true;
  }
  return cache;
}

const serverSnapshot = () => emptySelections;
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function updateSelections(update: (current: Selections) => Selections) {
  cache = storageSchema.parse(update(snapshot()));
  cachedRaw = JSON.stringify(cache);
  try {
    if (!sessionOnly) window.localStorage.setItem(storageKey, cachedRaw);
  } catch {
    sessionOnly = true;
  }
  listeners.forEach((listener) => listener());
  return !sessionOnly;
}

export const useSelections = () => useSyncExternalStore(subscribe, snapshot, serverSnapshot);

type Notice = { text: string; undo?: () => void };
const Alerts = createContext<(notice: Notice) => void>(() => undefined);
export const useNotice = () => useContext(Alerts);

export function Providers({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<Notice>();
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!notice || notice.undo) return;
    const timer = window.setTimeout(() => setNotice(undefined), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);
  return (
    <Alerts.Provider value={setNotice}>
      {children}
      <div className="sr-only" role="status" aria-live="polite">{notice?.text}</div>
      <div className="toast-region">
        <AnimatePresence initial={false}>
          {notice && (
            <motion.div
              className="toast"
              initial={reduced ? { opacity: 1 } : { opacity: 0, transform: "translateY(8px)" }}
              animate={{ opacity: 1, transform: "translateY(0)" }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, transform: "translateY(8px)" }}
              transition={{ duration: reduced ? 0 : 0.18, ease: [0.23, 1, 0.32, 1] }}
            >
              <CheckCircle2 size={19} aria-hidden="true" />
              <span>{notice.text}</span>
              {notice.undo && <Button variant="ghost" onClick={() => { notice.undo?.(); setNotice({ text: "Watchlist dipulihkan." }); }}>Urungkan</Button>}
              <Button variant="ghost" size="icon" aria-label="Tutup pemberitahuan" onClick={() => setNotice(undefined)}><X size={17} /></Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Alerts.Provider>
  );
}
