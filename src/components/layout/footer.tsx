import { Text } from "./locale";
import Link from "next/link";
import { Brand } from "./brand";
import { mainLinks } from "./navigation";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div>
          <Brand />
          <p className="muted footer-summary"><Text copy={["HP viral belum tentu paling cocok. Temukan yang sesuai kebutuhanmu.", "Find a phone that fits your needs, even when another is making headlines."]} /></p>
        </div>
        <nav aria-labelledby="footer-explore">
          <p className="footer-label" id="footer-explore"><Text copy={["Jelajahi", "Explore"]} /></p>
          <div className="footer-links">{mainLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
        </nav>
        <nav aria-labelledby="footer-info">
          <p className="footer-label" id="footer-info"><Text copy={["Informasi", "Information"]} /></p>
          <div className="footer-links">
            <Link href="/about"><Text copy={["Tentang Kami", "About us"]} /></Link><Link href="/methodology"><Text copy={["Tentang Data", "About the data"]} /></Link>
            <Link href="/privacy"><Text copy={["Privasi", "Privacy"]} /></Link><Link href="/methodology#disclaimer">Disclaimer</Link>
          </div>
        </nav>
      </div>
      <div className="wrap footer-bottom"><span>Cari Aja Dulu</span><span><Text copy={["Proyek Human and Computer Interaction · BINUS University", "Human and Computer Interaction project · BINUS University"]} /></span></div>
    </footer>
  );
}
