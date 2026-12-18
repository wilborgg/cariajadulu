import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Cari Aja Dulu, ke beranda">
      <span className="brand-mark"><Image src="/branding/motion-mark.webp" alt="" width={44} height={44} unoptimized /></span>
      <span aria-hidden="true">Cari Aja Dulu<span className="brand-dot">.</span></span>
    </Link>
  );
}
