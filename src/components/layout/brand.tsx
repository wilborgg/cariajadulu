import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand">
      <span className="brand-mark"><Image src="/branding/motion-mark.webp" alt="" width={44} height={44} unoptimized /></span>
      <span>Cari Aja Dulu<span className="brand-dot" aria-hidden="true">.</span></span>
    </Link>
  );
}
