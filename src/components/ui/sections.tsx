import { CircleHelp, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Text } from "@/components/layout/locale";
import type { Copy } from "@/lib/i18n";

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
