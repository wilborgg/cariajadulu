"use client";

import { useCopy } from "@/components/layout/locale";
import { ArrowRight, Clock3, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState, type KeyboardEvent } from "react";
import { updateSelections, useSelections } from "@/components/layout/providers";
import { Button } from "@/components/ui/button";
import { searchPhones } from "@/lib/data/catalog";
import { formatPrice } from "@/lib/data/labels";
import Link from "next/link";
import { rememberSearch } from "@/lib/storage/selections";

export function PhoneSearch({ mode = "inline", initial = "", onNavigate, onQuery }:
  { mode?: "inline" | "dialog" | "hero"; initial?: string; onNavigate?: () => void; onQuery?: (query: string) => void }) {
  const t = useCopy();
  const [query, setQuery] = useState(initial);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const { recent } = useSelections();
  const router = useRouter();
  const id = useId();
  const dialog = mode === "dialog";
  const trimmed = query.trim();
  const matches = trimmed ? searchPhones(query) : [];
  const options = trimmed
    ? matches.slice(0, dialog ? 8 : 5).map((phone) => ({ text: phone.name, slug: phone.slug, meta: phone.brand + " · " + formatPrice(phone.priceIdr) }))
    : recent.slice(0, 5).map((text) => ({ text, slug: null, meta: t("Pencarian terakhir", "Recent search") }));
  const expanded = focused && options.length > 0;

  function submit(text: string, slug?: string | null) {
    const trimmed = text.trim();
    updateSelections((state) => ({ ...state, recent: rememberSearch(state.recent, trimmed) }));
    setFocused(false);
    setActive(-1);
    onNavigate?.();
    if (slug) router.push("/phones/" + slug);
    else if (onQuery) onQuery(trimmed);
    else router.push(trimmed ? "/explore?" + new URLSearchParams({ q: trimmed }) : "/explore");
  }

  function onKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape" && expanded) {
      event.stopPropagation();
      setFocused(false);
      setActive(-1);
    } else if (options.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      setFocused(true);
      setActive((index) => event.key === "ArrowDown"
        ? (index + 1) % options.length
        : (index <= 0 ? options.length - 1 : index - 1));
    }
  }

  return (
    <form className={"phone-search phone-search-" + mode} role="search" aria-label={mode === "hero" ? t("Pencarian Beranda", "Homepage search") : t("Cari model smartphone", "Search for a phone")} onSubmit={(event) => {
      event.preventDefault();
      const option = expanded && active >= 0 ? options[active] : undefined;
      submit(option?.text ?? query, option?.slug);
    }}>
      <div className="search-box">
        <Search size={20} aria-hidden="true" />
        <label htmlFor={id} className="sr-only">{t("Nama HP", "Phone name")}</label>
        <input id={id} role="combobox" aria-expanded={expanded} aria-controls={expanded ? id + "-options" : undefined}
          aria-autocomplete="list" aria-activedescendant={expanded && active >= 0 ? id + "-" + active : undefined}
          placeholder={t("Mau cari HP apa hari ini?", "Search for a phone")} autoComplete="off" maxLength={100} enterKeyHint="search"
          data-dialog-search={mode === "dialog" || undefined} value={query}
          onChange={(event) => { setQuery(event.target.value); setFocused(true); setActive(-1); }}
          onFocus={() => setFocused(true)} onBlur={() => { setFocused(false); setActive(-1); }} onKeyDown={onKeys} />
        {mode === "hero"
          ? <Button variant="primary" aria-label="Cari HP" type="submit">Cari</Button>
          : <Button size="icon" variant="primary" aria-label={t("Cari HP", "Search phones")} type="submit"><ArrowRight size={19} /></Button>}
      </div>
      {dialog && trimmed && <div className="search-status" role="status">
        {matches.length ? <p>Hasil untuk “{trimmed}” · {matches.length} HP</p> : <div className="search-empty">
          <p><strong>Nggak ketemu HP bernama “{trimmed}”</strong></p>
          <p>Cek ejaannya, atau cari pakai merek seperti Samsung atau POCO.</p>
          <Link className="inline-link" href="/explore?finder=1" onClick={onNavigate}>Belum tahu namanya? Coba Smart Finder</Link>
        </div>}
      </div>}
      {expanded && (
        <ul className="suggestions" id={id + "-options"} role="listbox" aria-label={query ? t("Saran smartphone", "Phone suggestions") : t("Pencarian terakhir", "Recent searches")}>
          {options.map((option, index) => (
            <li id={id + "-" + index} role="option" aria-selected={active === index} key={option.slug ?? option.text}
              onMouseDown={(event) => event.preventDefault()} onClick={() => submit(option.text, option.slug)}>
              {option.slug ? <Search size={16} /> : <Clock3 size={16} />}
              <span className="option-text"><span>{option.text}</span>{dialog && <small>{option.meta}</small>}</span>
              {dialog && active === index && <kbd aria-hidden="true">Enter</kbd>}
            </li>
          ))}
        </ul>
      )}
      {dialog && matches.length > 0 && <button type="button" className="search-all" onMouseDown={(event) => event.preventDefault()}
        onClick={() => submit(trimmed)}>Lihat semua {matches.length} hasil di katalog <ArrowRight size={15} aria-hidden="true" /></button>}
      {dialog && <p className="search-hints" aria-hidden="true"><kbd>↑</kbd><kbd>↓</kbd> pilih <kbd>Enter</kbd> buka <kbd>Esc</kbd> tutup</p>}
    </form>
  );
}
