import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cari Aja Dulu — Temukan HP yang Cocok Buat Kamu",
  description:
    "Temukan HP yang sedang dibahas, bandingkan spesifikasi smartphone, dan cari HP sesuai budget serta kebutuhanmu.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
