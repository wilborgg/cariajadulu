"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, Play } from "lucide-react";

const tabs = [
  { href: "/trending", label: "Video", icon: Play },
  { href: "/trending/rekomendasi", label: "Rekomendasi", icon: Award },
];

export function TrendingTabs() {
  const path = usePathname();
  return (
    <nav className="trending-tabs" aria-label="Bagian Trending">
      {tabs.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} scroll={false} aria-current={path === href ? "page" : undefined}>
          <Icon size={16} aria-hidden="true" />{label}
        </Link>
      ))}
    </nav>
  );
}
