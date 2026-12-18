"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Search } from "lucide-react";
import { useOpenCompare } from "@/components/compare/context";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { PhoneSearch } from "@/components/phone/search";
import { CompareIcon } from "@/components/ui/icons";
import { compareLimit } from "@/lib/storage/selections";
import { Brand } from "./brand";
import { mainLinks } from "./navigation";
import { useSelections } from "./providers";

const isActive = (href: string, path: string) =>
  href === "/" ? path === "/" : path === href || path.startsWith(href + "/") || (href === "/explore" && path.startsWith("/phones/"));

export function Header() {
  const path = usePathname();
  const openCompare = useOpenCompare();
  const { compared } = useSelections();
  const [searchOpen, setSearchOpen] = useState(false);
  const navigation = useRef<HTMLElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const links = mainLinks.map((item) => ({ ...item, active: isActive(item.href, path) }));
  const count = compared.length;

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
        <nav ref={navigation} className="desktop-navigation" aria-label="Navigasi utama">
          <span className="nav-indicator" ref={indicator} aria-hidden="true" />
          {links.map(({ href, label, active }) => (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
            <DialogTrigger asChild>
              <Button className="header-search" variant="secondary" aria-label="Cari HP, buka pencarian global"
                aria-keyshortcuts="Control+K Meta+K" onClick={() => { returnFocus.current = null; }}>
                <Search size={18} aria-hidden="true" /><span>Cari HP…</span><kbd aria-hidden="true">Ctrl K</kbd>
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
          <Button className="header-compare" variant="primary" onClick={openCompare}
            aria-label={"Bandingkan, " + count + " dari " + compareLimit + " HP dipilih"}>
            <CompareIcon size={18} />
            <span>Bandingkan</span>
            <span className="compare-count" data-empty={count === 0 || undefined} aria-hidden="true">{count}</span>
          </Button>
          <div className="mobile-menu">
            <Dialog>
              <DialogTrigger asChild><Button variant="ghost" size="icon" aria-label="Buka menu"><Menu size={22} /></Button></DialogTrigger>
              <DialogContent title="Menu" description="Pilih halaman yang ingin kamu buka." sheet>
                <nav className="mobile-navigation" aria-label="Navigasi mobile">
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
