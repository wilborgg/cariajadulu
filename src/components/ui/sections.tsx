import Link from "next/link";
import { ArrowRight, CircleHelp, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Text } from "@/components/layout/locale";
import type { Copy } from "@/lib/i18n";
import { Button } from "./button";

export function SectionHeader({ title, text, href, action, eyebrow }: {
  title: Copy; text?: Copy; href?: string; action?: Copy; eyebrow?: Copy;
}) {
  return (
    <div className="section-header">
      <div>{eyebrow && <p className="eyebrow"><Text copy={eyebrow} /></p>}<h2><Text copy={title} /></h2>{text && <p className="muted"><Text copy={text} /></p>}</div>
      {href && <Button asChild variant="ghost"><Link href={href}>{action && <Text copy={action} />} <ArrowRight size={17} aria-hidden="true" /></Link></Button>}
    </div>
  );
}

export function PageIntro({ title, description, label, children }: { title: Copy; description: Copy; label?: Copy; children?: ReactNode }) {
  return (
    <header className="page-intro">
      {label && <p className="eyebrow"><Text copy={label} /></p>}
      <h1><Text copy={title} /></h1><p className="muted"><Text copy={description} /></p>
      {children}
    </header>
  );
}

export function Empty({ title, children, icon: Icon = CircleHelp, action }: { title: Copy; children: ReactNode; icon?: LucideIcon; action?: ReactNode }) {
  return <div className="empty"><Icon size={27} aria-hidden="true" /><h2><Text copy={title} /></h2><p className="muted">{children}</p>{action}</div>;
}
