import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand">
      <Image src="/branding/compact.svg" alt="" width={38} height={38} />
      <span>Cari Aja Dulu<span className="brand-dot" aria-hidden="true">.</span></span>
    </Link>
  );
}
