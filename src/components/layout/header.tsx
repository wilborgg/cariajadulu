"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Menu, Moon, Search, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { PhoneSearch } from "@/components/phone/search";
import { Brand } from "./brand";
import { mainLinks } from "./navigation";
import { LanguageToggle, useCopy } from "./locale";

function subscribeTheme(change: () => void) {
  const observer = new MutationObserver(change);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const readTheme = () => document.documentElement.dataset.theme === "light";
const defaultTheme = () => false;

function ThemeToggle() {
  const t = useCopy();
  const light = useSyncExternalStore(subscribeTheme, readTheme, defaultTheme);
  return (
    <Button size="icon" variant="ghost" aria-label={light ? t("Aktifkan tema gelap", "Switch to dark theme") : t("Aktifkan tema terang", "Switch to light theme")} onClick={() => {
      const theme = light ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f7f6ff" : "#171329");
      try { window.localStorage.setItem("cari-aja-dulu:theme", theme); } catch { /* tema berlaku pada halaman aktif */ }
    }}>
      {light ? <Moon size={19} /> : <Sun size={19} />}
    </Button>
  );
}

export function Header() {
  const t = useCopy();
  const path = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const navigation = useRef<HTMLElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const links = mainLinks.map((item) => ({
    ...item,
    active: item.href === path || (item.href === "/explore" && path.startsWith("/phones/")),
  }));
  useLayoutEffect(() => {
    const nav = navigation.current;
    const pill = indicator.current;
    if (!nav || !pill) return;
    const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
    const position = () => {
      pill.style.width = (active?.offsetWidth ?? 0) + "px";
      pill.style.opacity = active ? "1" : "0";
      pill.style.transform = "translateX(" + (active?.offsetLeft ?? 0) + "px)";
    };
    position();
    const resize = new ResizeObserver(position);
    resize.observe(nav);
    nav.querySelectorAll("a").forEach((link) => resize.observe(link));
    return () => resize.disconnect();
  }, [path]);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (searchOpen || document.querySelector('[role="dialog"]')) return;
        returnFocus.current = document.activeElement as HTMLElement;
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [searchOpen]);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <nav ref={navigation} className="desktop-navigation" aria-label={t("Navigasi utama", "Main navigation")}>
          <span className="nav-indicator" ref={indicator} aria-hidden="true" />
          {links.map(({ href, label, active }) => (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
            <DialogTrigger asChild>
              <Button className="header-search" variant="ghost" aria-label={t("Buka pencarian global", "Open global search")} onClick={() => { returnFocus.current = null; }}>
                <Search size={19} aria-hidden="true" /><span>{t("Cari HP", "Search")}</span><kbd>Ctrl/⌘ K</kbd>
              </Button>
            </DialogTrigger>
            <DialogContent
              title={t("Cari smartphone", "Search phones")}
              description={t("Masukkan nama model atau pilih pencarian terakhir.", "Enter a model name or choose a recent search.")}
              onOpenAutoFocus={(event) => {
                event.preventDefault();
                document.querySelector<HTMLInputElement>("[data-dialog-search]")?.focus();
              }}
              onCloseAutoFocus={(event) => {
                if (!returnFocus.current?.isConnected) return;
                event.preventDefault();
                returnFocus.current.focus();
                returnFocus.current = null;
              }}
            >
              <PhoneSearch mode="dialog" onNavigate={() => setSearchOpen(false)} />
            </DialogContent>
          </Dialog>
          <ThemeToggle />
          <LanguageToggle />
          <div className="mobile-menu">
            <Dialog>
              <DialogTrigger asChild><Button variant="ghost" size="icon" aria-label={t("Buka menu", "Open menu")}><Menu size={21} /></Button></DialogTrigger>
              <DialogContent title="Menu" description={t("Pilih halaman yang ingin kamu buka.", "Choose a page to open.")} sheet>
                <nav className="mobile-navigation" aria-label={t("Navigasi mobile", "Mobile navigation")}>
                  {links.map(({ href, label, active }) => (
                    <DialogClose key={href} asChild>
                      <Link href={href} aria-current={active ? "page" : undefined}>{label}<ArrowRight size={17} aria-hidden="true" /></Link>
                    </DialogClose>
                  ))}
                </nav>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </header>
  );
}
