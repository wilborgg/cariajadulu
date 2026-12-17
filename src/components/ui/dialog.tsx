"use client";

import * as Base from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "./button";
import { useCopy } from "@/components/layout/locale";

export const Dialog = Base.Root;
export const DialogTrigger = Base.Trigger;
export const DialogClose = Base.Close;

export function DialogContent({ title, description, children, sheet, className, hideDescription = false, ...props }:
  Omit<ComponentProps<typeof Base.Content>, "title"> & { title: string; description: string; children: ReactNode; sheet?: boolean; hideDescription?: boolean }) {
  const t = useCopy();
  return (
    <Base.Portal>
      <Base.Overlay className="dialog-overlay" />
      <Base.Content {...props} className={["dialog-panel", sheet && "dialog-sheet", className].filter(Boolean).join(" ")}>
        <div className="dialog-heading">
          <Base.Title>{title}</Base.Title>
          <Base.Close asChild><Button type="button" size="icon" variant="ghost" aria-label={t("Tutup", "Close")}><X size={20} /></Button></Base.Close>
        </div>
        <Base.Description className={hideDescription ? "sr-only" : "dialog-description"}>{description}</Base.Description>
        {children}
      </Base.Content>
    </Base.Portal>
  );
}
