"use client";

import { ArrowRight, Clock3, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState, type KeyboardEvent } from "react";
import { updateSelections, useSelections } from "@/components/layout/providers";
import { Button } from "@/components/ui/button";
import { searchPhones } from "@/lib/data/catalog";
import { rememberSearch } from "@/lib/storage/selections";

export function PhoneSearch({ mode = "inline", initial = "", onNavigate, onQuery }:
  { mode?: "inline" | "dialog" | "hero"; initial?: string; onNavigate?: () => void; onQuery?: (query: string) => void }) {
  const [query, setQuery] = useState(initial);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const { recent } = useSelections();
  const router = useRouter();
  const id = useId();
  const options = query.trim()
    ? searchPhones(query).slice(0, 5).map((phone) => ({ text: phone.name, slug: phone.slug }))
    : recent.slice(0, 5).map((text) => ({ text, slug: null }));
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
    <form className={"phone-search phone-search-" + mode} role="search" aria-label={mode === "hero" ? "Pencarian Beranda" : "Cari model smartphone"} onSubmit={(event) => {
      event.preventDefault();
      const option = expanded && active >= 0 ? options[active] : undefined;
      submit(option?.text ?? query, option?.slug);
    }}>
      <div className="search-box">
        <Search size={20} aria-hidden="true" />
        <label htmlFor={id} className="sr-only">Nama HP</label>
        <input id={id} role="combobox" aria-expanded={expanded} aria-controls={expanded ? id + "-options" : undefined}
          aria-autocomplete="list" aria-activedescendant={expanded && active >= 0 ? id + "-" + active : undefined}
          placeholder="Mau cari HP apa hari ini?" autoComplete="off" maxLength={100} enterKeyHint="search"
          data-dialog-search={mode === "dialog" || undefined} value={query}
          onChange={(event) => { setQuery(event.target.value); setFocused(true); setActive(-1); }}
          onFocus={() => setFocused(true)} onBlur={() => { setFocused(false); setActive(-1); }} onKeyDown={onKeys} />
        <Button size="icon" variant="primary" aria-label="Cari HP" type="submit"><ArrowRight size={19} /></Button>
      </div>
      {expanded && (
        <ul className="suggestions" id={id + "-options"} role="listbox" aria-label={query ? "Saran smartphone" : "Pencarian terakhir"}>
          {options.map((option, index) => (
            <li id={id + "-" + index} role="option" aria-selected={active === index} key={option.slug ?? option.text}
              onMouseDown={(event) => event.preventDefault()} onClick={() => submit(option.text, option.slug)}>
              {option.slug ? <Search size={16} /> : <Clock3 size={16} />}<span>{option.text}</span>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
