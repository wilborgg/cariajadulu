"use client";

import * as Base from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "./button";

export const Dialog = Base.Root;
export const DialogTrigger = Base.Trigger;
export const DialogClose = Base.Close;

export function DialogContent({ title, description, children, sheet, ...props }:
  Omit<ComponentProps<typeof Base.Content>, "title"> & { title: string; description: string; children: ReactNode; sheet?: boolean }) {
  return (
    <Base.Portal>
      <Base.Overlay className="dialog-overlay" />
      <Base.Content {...props} className={sheet ? "dialog-panel dialog-sheet" : "dialog-panel"}>
        <div className="dialog-heading">
          <Base.Title>{title}</Base.Title>
          <Base.Close asChild><Button type="button" size="icon" variant="ghost" aria-label="Tutup"><X size={20} /></Button></Base.Close>
        </div>
        <Base.Description className="dialog-description">{description}</Base.Description>
        {children}
      </Base.Content>
    </Base.Portal>
  );
}
