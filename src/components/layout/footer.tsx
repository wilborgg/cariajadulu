import Link from "next/link";
import { Brand } from "./brand";
import { mainLinks } from "./navigation";

const infoLinks = [
  { href: "/about", label: "Tentang Kami" },
  { href: "/methodology", label: "Tentang Data" },
  { href: "/privacy", label: "Privasi" },
  { href: "/methodology#disclaimer", label: "Disclaimer" },
];

const columns = [
  { id: "footer-explore", label: "Jelajahi", links: mainLinks },
  { id: "footer-info", label: "Info", links: infoLinks },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p className="footer-summary">Tempat cek HP sebelum beli: spesifikasi, harga, dan ulasan kreator dalam satu tempat.</p>
          </div>
          {columns.map((column) => (
            <nav key={column.id} className="footer-nav" aria-labelledby={column.id}>
              <p className="footer-label" id={column.id}>{column.label}</p>
              <ul className="footer-links">
                {column.links.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom"><span>Cari Aja Dulu</span><span>Sumber video: YouTube</span></div>
      </div>
    </footer>
  );
}
