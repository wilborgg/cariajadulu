import Link from "next/link";
import { ArrowRight, CircleHelp, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./button";

export function SectionHeader({ title, text, href, action, eyebrow }: {
  title: string; text?: string; href?: string; action?: string; eyebrow?: string;
}) {
  return (
    <div className="section-header">
      <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{text && <p className="muted">{text}</p>}</div>
      {href && <Button asChild variant="ghost"><Link href={href}>{action} <ArrowRight size={17} aria-hidden="true" /></Link></Button>}
    </div>
  );
}

export function PageIntro({ title, description, label, children }: { title: string; description: string; label?: string; children?: ReactNode }) {
  return (
    <header className="page-intro">
      {label && <p className="eyebrow">{label}</p>}
      <h1>{title}</h1><p className="muted">{description}</p>
      {children}
    </header>
  );
}

export function Empty({ title, children, icon: Icon = CircleHelp, action }: { title: string; children: ReactNode; icon?: LucideIcon; action?: ReactNode }) {
  return <div className="empty"><Icon size={27} aria-hidden="true" /><h2>{title}</h2><p className="muted">{children}</p>{action}</div>;
}
