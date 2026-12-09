"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Menu, Moon, Search, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { PhoneSearch } from "@/components/phone/search";
import { Brand } from "./brand";
import { mainLinks } from "./navigation";

function subscribeTheme(change: () => void) {
  const observer = new MutationObserver(change);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const readTheme = () => document.documentElement.dataset.theme === "light";
const defaultTheme = () => false;

function ThemeToggle() {
  const light = useSyncExternalStore(subscribeTheme, readTheme, defaultTheme);
  return (
    <Button size="icon" variant="ghost" aria-label={light ? "Aktifkan tema gelap" : "Aktifkan tema terang"} onClick={() => {
      const theme = light ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f7f7fb" : "#0b0b0f");
      try { window.localStorage.setItem("cari-aja-dulu:theme", theme); } catch { /* tema berlaku pada halaman aktif */ }
    }}>
      {light ? <Moon size={19} /> : <Sun size={19} />}
    </Button>
  );
}

export function Header() {
  const path = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const links = mainLinks.map((item) => ({
    ...item,
    active: item.href === path || (item.href === "/explore" && path.startsWith("/phones/")),
  }));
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
        <nav className="desktop-navigation" aria-label="Navigasi utama">
          {links.map(({ href, label, active }) => (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
            <DialogTrigger asChild>
              <Button className="header-search" variant="ghost" aria-label="Buka pencarian global" onClick={() => { returnFocus.current = null; }}>
                <Search size={19} aria-hidden="true" /><span>Cari HP</span><kbd>Ctrl/⌘ K</kbd>
              </Button>
            </DialogTrigger>
            <DialogContent
              title="Cari smartphone"
              description="Masukkan nama model atau pilih pencarian terakhir."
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
          <div className="mobile-menu">
            <Dialog>
              <DialogTrigger asChild><Button variant="ghost" size="icon" aria-label="Buka menu"><Menu size={21} /></Button></DialogTrigger>
              <DialogContent title="Menu" description="Pilih halaman yang ingin kamu buka." sheet>
                <nav className="mobile-navigation" aria-label="Navigasi mobile">
                  {links.map(({ href, label, active }) => (
                    <DialogClose key={href} asChild>
                      <Link href={href} aria-current={active ? "page" : undefined}>{label}<ArrowUpRight size={17} aria-hidden="true" /></Link>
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
