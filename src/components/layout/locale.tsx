"use client";

import { localize, type Copy, type Locale } from "@/lib/i18n";

// Pilihan bahasa Inggris dihapus atas keputusan tim, jadi situs selalu memakai bahasa Indonesia.
// Pasangan teks [Indonesia, Inggris] di komponen tetap ada, tetapi hanya teks Indonesia yang ditampilkan.
export const useLocale = (): Locale => "id";

export function useCopy() {
  return (...copy: [indonesian: string, english: string]) => localize("id", copy);
}

export function Text({ copy }: { copy: Copy }) {
  return localize("id", copy);
}
