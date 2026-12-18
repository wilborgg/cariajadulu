import Link from "next/link";
import { Brand } from "./brand";
import { mainLinks } from "./navigation";

const infoLinks = [
  { href: "/about", label: "Tentang Kami" },
  { href: "/methodology", label: "Tentang Data" },
  { href: "/privacy", label: "Privasi" },
  { href: "/methodology#disclaimer", label: "Disclaimer" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Brand />
          <p className="footer-summary">Tempat cek HP sebelum beli: spesifikasi, harga, dan ulasan kreator dalam satu tempat.</p>
        </div>
        <div className="footer-columns">
          <nav aria-labelledby="footer-explore">
            <p className="footer-label" id="footer-explore">Jelajahi</p>
            <div className="footer-links">{mainLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
          </nav>
          <nav aria-labelledby="footer-info">
            <p className="footer-label" id="footer-info">Info</p>
            <div className="footer-links">{infoLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
          </nav>
        </div>
      </div>
      <div className="wrap"><div className="footer-bottom"><span>Cari Aja Dulu</span><span>Sumber video: YouTube</span></div></div>
    </footer>
  );
}
