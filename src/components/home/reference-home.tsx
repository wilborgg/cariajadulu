"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Moon, Search, Sun } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useCopy } from "@/components/layout/locale";
import { getPhone, models3d } from "@/lib/data/catalog";
import type { Model3d } from "@/lib/data/schema";

const items = models3d.flatMap((model) => {
  const phone = getPhone(model.slug);
  return phone ? [{ model, name: phone.name.replace(/^Apple /, ""), brand: phone.brand }] : [];
});
const brands = [...new Set(items.map((item) => item.brand))].sort();
const pageSize = 6;

function subscribeTheme(change: () => void) {
  const observer = new MutationObserver(change);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function Embed({ model, title }: { model: Model3d; title: string }) {
  return <iframe title={title} allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen
    referrerPolicy="strict-origin-when-cross-origin"
    src={"https://sketchfab.com/models/" + model.uid + "/embed?autostart=1&preload=1&animation_autoplay=0&autospin=0&ui_hint=0&dnt=1"} />;
}

export function ReferenceHome() {
  const t = useCopy();
  const light = useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme === "light", () => false);
  const [selected, setSelected] = useState(0);
  const [brand, setBrand] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [preview, setPreview] = useState<string>();
  const nav = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const studio = useRef<HTMLDivElement>(null);
  const item = items[selected];
  const matches = items.filter((entry) => (!brand || brand === entry.brand) &&
    (entry.name + " " + entry.brand).toLowerCase().includes(query.trim().toLowerCase()));
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));

  useEffect(() => {
    const links = nav.current;
    const catalog = section.current;
    if (!links || !catalog) return;
    const indicator = links.querySelector<HTMLElement>(".nav-indicator");
    const anchors = Array.from(links.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
    if (!indicator) return;
    const position = () => {
      const headerHeight = links.closest("header")?.offsetHeight ?? 0;
      const active = catalog.getBoundingClientRect().top <= headerHeight + 90 ? anchors[1] : anchors[0];
      for (const anchor of anchors) {
        if (anchor === active) anchor.setAttribute("aria-current", "location");
        else anchor.removeAttribute("aria-current");
      }
      indicator.style.width = active.offsetWidth + "px";
      indicator.style.height = active.offsetHeight + "px";
      indicator.style.transform = "translate(" + active.offsetLeft + "px," + active.offsetTop + "px)";
      links.dataset.ready = "true";
    };
    const observer = new ResizeObserver(position);
    observer.observe(links);
    anchors.forEach((anchor) => observer.observe(anchor));
    window.addEventListener("scroll", position, { passive: true });
    position();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", position);
    };
  }, []);

  function toggleTheme() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f7f6ff" : "#171329");
    try { localStorage.setItem("cari-aja-dulu:theme", theme); } catch { /* Tema berlaku untuk sesi ini. */ }
  }

  function changePage(next: number) {
    setPage(next);
    setPreview(undefined);
    section.current?.scrollIntoView();
  }

  return <div className="reference-home" id="home">
    <header role="banner">
      <nav className="wrap" aria-label={t("Navigasi utama", "Main navigation")}>
        <a className="brand" href="#home"><span className="logo"><Image src="/branding/motion-mark.webp" width={48} height={48} alt="" loading="eager" unoptimized /></span><span>Cari Aja Dulu.</span></a>
        <div className="links" ref={nav}>
          <span className="nav-indicator" aria-hidden="true" />
          <a href="#home" data-nav="home" aria-current="location">Home</a>
          <a href="#catalog" data-nav="catalog">Phones 3D</a>
          <Link className="nav-external" href="/explore">{t("Website utama", "Main website")}<span aria-hidden="true">↗</span></Link>
        </div>
        <div className="navend">
          <button className="iconbtn" type="button" onClick={toggleTheme} aria-label={light ? t("Aktifkan tema gelap", "Switch to dark theme") : t("Aktifkan tema terang", "Switch to light theme")}>{light ? <Moon /> : <Sun />}</button>
          <a className="btn primary" href="#catalog">Explore ↗</a>
        </div>
      </nav>
    </header>
    <div className="wrap">
      <section className="hero" aria-labelledby="reference-title">
        <div className="intro">
          <div className="label"><span className="dot" /> The smartphone experience / 01</div>
          <h1 id="reference-title">{t("Lebih dari layar.", "Beyond the screen.")}<br /><em>{t("Lihat lebih dekat.", "Take a closer look.")}</em></h1>
          <p>{t("Kenali desain HP sebelum memilih. Jelajahi model 3D dari setiap sudut, langsung di satu tempat.", "Get to know the design before you choose. Explore phones in 3D from every angle.")}</p>
          <div className="heroactions">
            <a href="#catalog" className="btn primary">{t("Jelajahi koleksi", "Explore the collection")} ↓</a>
            <Link className="btn" href="/smart-finder">{t("Cari HP yang cocok", "Find the right phone")} ↗</Link>
          </div>
        </div>
        <div className="showcase" ref={studio}>
          <div className="viewer-head">
            <div><div className="label">01 / Device studio</div>
              <h2 aria-live="polite">{item.name}</h2>
              <small>{item.brand} · {t("Model komunitas", "Community model")}</small>
              <p className="device-note">{t("Putar perangkat untuk mengenali bentuk, material, dan detail desainnya.", "Rotate the phone to see its shape, materials, and design details.")}</p>
            </div>
            <div className="switches">
              <button className="iconbtn" type="button" aria-label={t("Model sebelumnya", "Previous model")} onClick={() => setSelected((index) => (index + items.length - 1) % items.length)}><ArrowLeft /></button>
              <button className="iconbtn" type="button" aria-label={t("Model berikutnya", "Next model")} onClick={() => setSelected((index) => (index + 1) % items.length)}><ArrowRight /></button>
            </div>
          </div>
          <div className="stage">
            <div className="placeholder"><strong>{item.name}</strong><small>Sketchfab</small></div>
            <Embed key={item.model.uid} model={item.model} title={"3D · " + item.name} />
          </div>
          <div className="viewer-foot">
            <span>{t("Drag untuk memutar · scroll / pinch untuk zoom", "Drag to rotate · scroll or pinch to zoom")}</span>
            <a href={item.model.modelUrl} target="_blank" rel="noopener noreferrer">{t("Sumber & kredit ↗", "Source & credits ↗")}</a>
          </div>
        </div>
        <div className="ribbon" role="group" aria-label={t("Pilihan smartphone unggulan", "Featured phones")}>
          {items.map((entry, index) => <button key={entry.model.uid} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{entry.name}</button>)}
        </div>
        <div className="stats">
          <div><strong>{items.length}</strong><small>{t("Model dalam koleksi", "Models in the collection")}</small></div>
          <div><strong>{brands.length}</strong><small>{t("Merek smartphone", "Phone brands")}</small></div>
          <div><strong>360°</strong><small>{t("Eksplorasi interaktif", "Interactive viewing")}</small></div>
        </div>
      </section>
      <section className="collection" id="catalog" ref={section}>
        <div className="sectionhead">
          <div><div className="label">02 / The collection</div><h2>{t("Temukan perangkatmu.", "Find your device.")}</h2><p>{t("Beragam desain. Satu pengalaman interaktif.", "Different designs. One interactive experience.")}</p></div>
          <label className="search"><Search aria-hidden="true" /><span className="visually-hidden">{t("Cari model HP", "Search phone models")}</span>
            <input value={query} onChange={(event) => { setQuery(event.target.value); setPreview(undefined); setPage(0); }}
              placeholder={t("Cari nama HP atau merek…", "Search by name or brand…")} />
          </label>
        </div>
        <div className="filters" role="group" aria-label={t("Filter merek", "Brand filters")}>
          {["", ...brands].map((value) => <button type="button" key={value} aria-pressed={value === brand}
            onClick={() => { setBrand(value); setPreview(undefined); setPage(0); }}>{value || t("Semua merek", "All brands")}</button>)}
        </div>
        <p className="count" role="status">{matches.length} {t("model", "models")} · {brand || t("Semua merek", "All brands")}</p>
        <div className="cards">
          {matches.slice(page * pageSize, (page + 1) * pageSize).map((entry) => <article className="card" key={entry.model.uid}>
            <div className="mini-stage">
              {preview === entry.model.uid ? <Embed model={entry.model} title={"3D · " + entry.name} /> :
                <button className="model-preview" type="button" aria-label={t("Lihat 3D ", "View 3D ") + entry.name} onClick={() => setPreview(entry.model.uid)}>
                  <Image src={entry.model.poster} alt="" width={480} height={360} />
                </button>}
            </div>
            <div className="card-info"><div className="meta">{entry.brand} / Sketchfab</div><h3>{entry.name}</h3>
              <p className="by">{t("Oleh", "By")} {entry.model.author}</p>
              <div className="card-actions">
                <button className="btn primary" type="button" onClick={() => { setSelected(items.indexOf(entry)); studio.current?.scrollIntoView(); }}>{t("Lihat lebih besar ↗", "View larger ↗")}</button>
                <a href={entry.model.modelUrl} target="_blank" rel="noopener noreferrer">{t("Sumber ↗", "Source ↗")}</a>
              </div>
            </div>
          </article>)}
          {!matches.length && <p className="empty">{t("Tidak ada model yang cocok. Coba kata kunci atau merek lain.", "No models match. Try another name or brand.")}</p>}
        </div>
        <div className="pages">
          <button className="btn" type="button" disabled={page === 0} onClick={() => changePage(page - 1)}>← {t("Sebelumnya", "Previous")}</button>
          <span>{page + 1} / {pages}</span>
          <button className="btn" type="button" disabled={page + 1 >= pages} onClick={() => changePage(page + 1)}>{t("Berikutnya", "Next")} →</button>
        </div>
      </section>
      <section className="endcap">
        <div><div className="label">03 / Find your phone</div><h2>{t("Sudah menemukan desain yang kamu suka?", "Found a design you like?")}</h2>
          <p>{t("Lanjutkan pencarian di Cari Aja Dulu.", "Keep exploring on Cari Aja Dulu.")}</p></div>
        <Link className="btn primary" href="/explore">{t("Buka website utama ↗", "Open the main website ↗")}</Link>
      </section>
      <footer className="footer">
        <strong>Cari Aja Dulu.</strong>
        <p>{t("Koleksi model komunitas Sketchfab. Material dan bentuk model dapat berbeda dari perangkat produksi.", "A collection of Sketchfab community models. Model materials and shapes may differ from production phones.")}</p>
        <details><summary>{t("Kredit model dan tautan sumber", "Model credits and source links")}</summary>
          <div className="credits">{items.map(({ model, name }) => <a href={model.modelUrl} key={model.uid} target="_blank" rel="noopener noreferrer">{name} — {model.author} · {model.license}</a>)}</div>
        </details>
      </footer>
    </div>
  </div>;
}
