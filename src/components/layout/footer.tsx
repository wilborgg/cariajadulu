import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { mainLinks } from "./navigation";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div>
          <Brand />
          <p className="muted footer-summary">HP viral belum tentu paling cocok. Temukan yang sesuai kebutuhanmu.</p>
        </div>
        <nav aria-label="Jelajahi dari footer">
          <p className="footer-label">Jelajahi</p>
          <div className="footer-links">{mainLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
        </nav>
        <nav aria-label="Informasi situs">
          <p className="footer-label">Informasi</p>
          <div className="footer-links">
            <Link href="/about">Tentang Kami</Link><Link href="/methodology">Tentang Data</Link>
            <Link href="/privacy">Privasi</Link><Link href="/methodology#disclaimer">Disclaimer <ArrowUpRight size={13} aria-hidden="true" /></Link>
          </div>
        </nav>
      </div>
      <div className="wrap footer-bottom"><span>Cari Aja Dulu</span><span>Proyek Human and Computer Interaction · BINUS University</span></div>
    </footer>
  );
}
