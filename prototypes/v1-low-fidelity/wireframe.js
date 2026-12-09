const routes = [
  ["beranda", "Beranda"], ["trending", "Trending"], ["explore", "Explore"],
  ["compare", "Compare"], ["finder", "Smart Finder"], ["watchlist", "Watchlist"],
];
const phones = [
  { id: "a", name: "HP Contoh A", price: 2400000, maker: "Merek Contoh 1", need: "Harian", ram: "6 GB", battery: "5.000 mAh", screen: "60 Hz" },
  { id: "b", name: "HP Contoh B", price: 2900000, maker: "Merek Contoh 2", need: "Gaming", ram: "8 GB", battery: "5.000 mAh", screen: "120 Hz" },
  { id: "c", name: "HP Contoh C", price: 4200000, maker: "Merek Contoh 1", need: "Kamera", ram: "8 GB", battery: "4.800 mAh", screen: "90 Hz" },
  { id: "d", name: "HP Contoh D", price: 1900000, maker: "Merek Contoh 2", need: "Harian", ram: "4 GB", battery: "5.000 mAh", screen: "60 Hz" },
];
const videos = [
  { id: "b", title: "Mencoba HP Contoh B untuk game", creator: "Kreator Contoh 1", days: 3 },
  { id: "a", title: "Pengalaman harian dengan HP Contoh A", creator: "Kreator Contoh 2", days: 6 },
  { id: "c", title: "Menelusuri kamera HP Contoh C", creator: "Kreator Contoh 1", days: 12 },
];
const currency = new Intl.NumberFormat("id-ID");
const main = document.querySelector("main");
const feedback = document.querySelector("#feedback");
const menu = document.querySelector("#menu-mobile");
const menuToggle = document.querySelector(".menu-toggle");
const compared = new Set();
const saved = new Set();
const filters = { query: "", budget: "", need: "", maker: "" };
const trending = { period: "7", creator: "" };
const finder = { step: 0, budget: "3000000", need: "Gaming", maker: "", priority: "Layar" };
let previousWatchlist = [];
let differences = false;
let noticeTimer;

const phoneName = (id) => phones.find((phone) => phone.id === id).name;
const price = (value) => "Rp" + currency.format(value);
const link = (route, text, primary = false) =>
  `<a class="button ${primary ? "primary" : ""}" href="#${route}">${text}</a>`;
const action = (name, text, id = "", pressed) => {
  const state = pressed === undefined ? "" : `aria-pressed="${pressed}"`;
  return `<button class="button" type="button" data-action="${name}" data-id="${id}" ${state}>${text}</button>`;
};
const placeholder = (text) => `<div class="placeholder" aria-hidden="true">${text}</div>`;
const intro = (heading, copy) => `<div class="intro"><h1 tabindex="-1">${heading}</h1><p>${copy}</p></div>`;
const sectionHead = (title, extra = "") => `<div class="section-head"><h2>${title}</h2>${extra}</div>`;
const budgets = [["2000000", "Maks. Rp2 juta"], ["3000000", "Maks. Rp3 juta"], ["5000000", "Maks. Rp5 juta"], ["8000000", "Maks. Rp8 juta"]];
const needs = [["Gaming", "Gaming"], ["Harian", "Harian"], ["Kamera", "Kamera"]];
const makers = [["", "Semua merek"], ["Merek Contoh 1", "Merek Contoh 1"], ["Merek Contoh 2", "Merek Contoh 2"]];

function currentRoute() {
  const [name, id] = location.hash.slice(1).split("/");
  if (name === "detail" && phones.some((phone) => phone.id === id)) return { name, id };
  return { name: routes.some(([key]) => key === name) ? name : "beranda" };
}

function select(id, label, options, current) {
  const choices = options.map(([value, text]) =>
    `<option value="${value}" ${value === current ? "selected" : ""}>${text}</option>`,
  ).join("");
  return `<label>${label}<select id="${id}" name="${id}">${choices}</select></label>`;
}

function searchForm() {
  return `<form class="fields" data-form="search" role="search">
    <label>Cari nama HP<input name="query" list="saran-hp" placeholder="Mau cari HP apa hari ini?" enterkeyhint="search"></label>
    <button class="button primary" type="submit">Cari HP</button>
  </form>`;
}

function videoCards(entries) {
  if (!entries.length) return `<p class="panel">Belum ada video contoh untuk pilihan ini. Ubah periode atau kreator.</p>`;
  return `<div class="cards">${entries.map((video) => `<article class="card compact-mobile">
    ${placeholder("Thumbnail video")}
    <h3>${video.title}</h3>
    <p class="hint">${video.creator} · ${video.days} hari lalu · Simulasi</p>
    <div class="actions">
      ${link("detail/" + video.id, phoneName(video.id))}
      ${action("video", "Ulasan", video.id)}
    </div>
  </article>`).join("")}</div>`;
}

function phoneCards(entries, mode = "normal") {
  return `<div class="cards">${entries.map((phone) => `<article class="card compact-mobile">
    ${placeholder("Foto produk")}
    <h3>${phone.name}</h3>
    <p>${price(phone.price)} <span class="hint">· ${phone.need} · Contoh</span></p>
    ${mode === "finder" ? `<p class="hint">Di bawah batas ${price(Number(finder.budget))}.${phone.need === finder.need ? " Kategori menunjukkan kebutuhan yang dipilih." : ""}${finder.maker ? " Merek sesuai preferensi." : ""}</p>` : ""}
    <div class="actions split-mobile">
      ${link("detail/" + phone.id, "Detail " + phone.name.slice(-1), true)}
      ${compareButton(phone.id)}
      ${mode === "watchlist" ? action("save", "Hapus", phone.id) : saveButton(phone.id)}
    </div>
  </article>`).join("")}</div>`;
}

function compareButton(id) {
  return action("compare", compared.has(id) ? "Terpilih" : "Bandingkan", id, compared.has(id));
}

function saveButton(id) {
  return action("save", saved.has(id) ? "Tersimpan" : "Simpan", id, saved.has(id));
}

function comparisonTray() {
  if (!compared.size) return "";
  return `<aside class="tray" aria-label="Pilihan perbandingan">
    <p><strong>${compared.size} dari 3 HP dipilih</strong></p>
    <div class="actions">
      ${link("compare", "Buka Compare", true)}
      ${action("clear-compare", "Kosongkan")}
    </div>
  </aside>`;
}

function home() {
  return `<div class="hero">
    <div>
      ${intro("Sebelum Beli HP, Cari Aja Dulu.", "HP viral belum tentu paling cocok. Temukan yang sesuai kebutuhanmu.")}
      ${searchForm()}
      <div class="actions split-mobile section">
        ${link("trending", "Lihat yang Sedang Dibahas", true)}
        ${link("compare", "Bandingkan HP")}
      </div>
    </div>
    ${placeholder("Area ilustrasi smartphone")}
  </div>
  <section class="section">
    ${sectionHead("Sedang Dibahas Kreator", '<a href="#trending">Semua ulasan</a>')}
    ${videoCards(videos.slice(0, 2))}
  </section>
  <section class="section">
    ${sectionHead("Jelajahi dari budget")}
    <div class="actions">${budgets.map(([value, name]) => action("budget", name, value)).join("")}</div>
  </section>
  <section class="section">
    ${sectionHead("Jelajahi dari kebutuhan")}
    <div class="actions">${needs.map(([value, name]) => action("need", name, value)).join("")}
      ${link("finder", "Buka Smart Finder")}
    </div>
  </section>`;
}

function trendingPage() {
  const matches = videos.filter((video) =>
    video.days <= Number(trending.period) && (!trending.creator || trending.creator === video.creator),
  );
  return `${intro("Trending", "Lihat HP yang sedang dibahas kreator dalam periode yang kamu pilih.")}
    <form class="fields panel" data-form="trending">
      ${select("period", "Periode", [["7", "7 hari"], ["30", "30 hari"]], trending.period)}
      ${select("creator", "Kreator", [["", "Semua kreator"], ...videos.slice(0, 2).map(({ creator }) => [creator, creator])], trending.creator)}
      <button class="button primary" type="submit">Terapkan</button>
    </form>
    <section class="section">
      ${sectionHead("Ulasan kreator")}
      <p class="phase-note">Sumber video · Not Configured. Daftar contoh memperagakan alur filter.</p>
      ${videoCards(matches)}
    </section>`;
}

function explore() {
  const query = filters.query.toLowerCase();
  const matches = phones.filter((phone) =>
    (!query || phone.name.toLowerCase().includes(query)) &&
    (!filters.budget || phone.price <= Number(filters.budget)) &&
    (!filters.need || phone.need === filters.need) &&
    (!filters.maker || phone.maker === filters.maker),
  );
  const active = [
    budgets.find(([value]) => value === filters.budget)?.[1], filters.need, filters.maker,
  ].filter(Boolean);
  return `${intro("Explore", "Cari model atau persempit pilihan dengan budget dan kebutuhan.")}
    ${searchForm()}
    <div class="listing section">
      <form class="panel filter-form" data-form="filters">
        <h2>Filter HP</h2>
        ${select("budget", "Budget", [["", "Semua harga"], ...budgets], filters.budget)}
        ${select("need", "Kebutuhan", [["", "Semua kebutuhan"], ...needs], filters.need)}
        <details ${filters.maker ? "open" : ""}>
          <summary>Filter lanjutan</summary>
          ${select("maker", "Merek", makers, filters.maker)}
        </details>
        <div class="actions">
          <button class="button primary" type="submit">Terapkan filter</button>
          ${action("reset-filters", "Reset")}
        </div>
      </form>
      <section aria-label="Hasil pencarian">
        ${sectionHead(matches.length + " HP contoh")}
        <p class="phase-note" id="active-filters">Filter aktif · ${active.length ? active.join(" · ") : "Semua pilihan"}</p>
        ${matches.length ? phoneCards(matches) : `<p class="panel">HP belum ditemukan. Ubah kata kunci, budget, atau kebutuhan, lalu coba lagi.</p>`}
      </section>
    </div>
    ${comparisonTray()}`;
}

function detail(id) {
  const phone = phones.find((entry) => entry.id === id);
  return `<div class="detail-layout">
    ${placeholder("Foto HP dan area galeri")}
    <div class="panel">
      <h1 tabindex="-1">${phone.name}</h1>
      <p>${phone.maker} · ${phone.need}</p>
      <p><strong>${price(phone.price)}</strong> <span class="hint">· Harga simulasi</span></p>
      <p class="hint">Sumber dan tanggal harga menyusul ketika data katalog tersedia.</p>
      <div class="actions split-mobile">${compareButton(id)}${saveButton(id)}</div>
    </div>
  </div>
  <section class="section panel">
    <h2>Spesifikasi</h2>
    <details open><summary>Performa dan penyimpanan</summary><p>RAM ${phone.ram} · Nilai simulasi</p></details>
    <details><summary>Baterai</summary><p>${phone.battery} · Kapasitas simulasi</p></details>
    <details><summary>Layar</summary><p>${phone.screen} · Refresh rate simulasi</p></details>
  </section>
  <section class="section">${sectionHead("Review terkait")}${videoCards(videos.filter((video) => video.id === id))}</section>
  ${comparisonTray()}`;
}

function comparePage() {
  const selected = [...compared].map((id) => phones.find((phone) => phone.id === id));
  const rows = [
    ["Harga", (phone) => price(phone.price)], ["Kategori", (phone) => phone.need],
    ["RAM", (phone) => phone.ram], ["Baterai", (phone) => phone.battery], ["Layar", (phone) => phone.screen],
  ];
  const shown = differences
    ? rows.filter(([, read]) => new Set(selected.map(read)).size > 1)
    : rows;
  const table = selected.length < 2
    ? `<p class="panel">Pilih setidaknya dua HP untuk melihat spesifikasi berdampingan.</p>`
    : `<div class="table-wrap" tabindex="0" role="region" aria-label="Tabel perbandingan, dapat digeser">
        <table aria-label="Spesifikasi simulasi">
          <thead><tr><th scope="col">Spesifikasi</th>${selected.map((phone) => `<th scope="col">${link("detail/" + phone.id, phone.name)}</th>`).join("")}</tr></thead>
          <tbody>${shown.map(([name, read]) =>
            `<tr><th scope="row">${name}</th>${selected.map((phone) => `<td>${read(phone)}</td>`).join("")}</tr>`,
          ).join("")}</tbody>
        </table>
      </div>`;
  return `${intro("Compare", "Pilih dua atau tiga HP untuk memeriksa spesifikasi berdampingan.")}
    <form class="panel fields" data-form="compare">
      ${select("compare-phone", "Tambah HP", phones.map((phone) => [phone.id, phone.name]), phones.find((phone) => !compared.has(phone.id))?.id)}
      <button class="button primary" type="submit">Tambahkan</button>
    </form>
    <section class="section">
      ${sectionHead(compared.size + " dari 3 HP dipilih")}
      <div class="actions">
        ${selected.map((phone) => action("compare", "Hapus " + phone.name, phone.id)).join("")}
        ${selected.length ? action("clear-compare", "Kosongkan") : ""}
      </div>
      <label class="check"><input id="diff" type="checkbox" ${differences ? "checked" : ""}> Tampilkan perbedaan saja</label>
      ${selected.length >= 2 ? '<p class="phase-note">Nilai simulasi. Geser tabel bila kolom di layar belum terlihat.</p>' : ""}
      ${table}
    </section>`;
}

function finderPage() {
  const step = finder.step;
  const fields = [
    () => select("finder-budget", "Budget maksimal", budgets, finder.budget),
    () => select("finder-need", "Kebutuhan utama", needs, finder.need),
    () => `${select("finder-maker", "Preferensi merek", makers, finder.maker)}
      ${select("finder-priority", "Prioritas tambahan", [["Layar", "Layar"], ["Baterai", "Baterai"], ["Penyimpanan", "Penyimpanan"]], finder.priority)}`,
  ];
  if (step < fields.length) {
    return `${intro("Smart Finder", "Bingung pilih HP? Mulai dari budget dan kebutuhanmu.")}
      <section class="panel finder" aria-label="Langkah rekomendasi">
        <h2 id="finder-step" tabindex="-1">Langkah ${step + 1} dari ${fields.length}</h2>
        <progress aria-label="Progres Smart Finder" value="${step + 1}" max="${fields.length}"></progress>
        <form data-form="finder">
          ${fields[step]()}
          <div class="actions split-mobile">
            ${step ? action("finder-back", "Kembali") : ""}
            <button class="button primary" type="submit">${step === fields.length - 1 ? "Lihat rekomendasi" : "Lanjut"}</button>
            ${step ? action("finder-reset", "Reset") : ""}
          </div>
        </form>
      </section>`;
  }
  const matches = phones
    .filter((phone) => phone.price <= Number(finder.budget) && (!finder.maker || phone.maker === finder.maker))
    .sort((left, right) => Number(right.need === finder.need) - Number(left.need === finder.need));
  return `${intro("Hasil Smart Finder", "Rekomendasi simulasi untuk meninjau alur dan alasan pemilihan.")}
    <div class="actions">${action("finder-edit", "Ubah pilihan")}${action("finder-reset", "Reset")}</div>
    <section class="section">
      ${sectionHead(matches.length + " HP contoh")}
      <p class="phase-note">Preferensi ${finder.priority.toLowerCase()} dicatat untuk V2. Urutan contoh mengikuti kategori yang dipilih.</p>
      ${matches.length ? phoneCards(matches, "finder") : '<p class="panel">Tidak ada hasil untuk kombinasi ini. Ubah budget atau preferensi merek.</p>'}
    </section>
    ${comparisonTray()}`;
}

function watchlist() {
  const entries = phones.filter((phone) => saved.has(phone.id));
  return `${intro("Watchlist", "Tinjau HP yang kamu simpan. Pada wireframe, daftar berlaku sampai halaman dimuat ulang.")}
    <div class="actions">
      ${entries.length ? action("clear-watchlist", "Kosongkan daftar") : ""}
      ${previousWatchlist.length ? action("undo", "Urungkan") : ""}
    </div>
    <section class="section">
      ${sectionHead(entries.length + " HP tersimpan")}
      ${entries.length ? phoneCards(entries, "watchlist") : `<div class="panel"><p>Daftar masih kosong. Simpan HP dari Explore atau Detail.</p>${link("explore", "Jelajahi HP", true)}</div>`}
    </section>
    ${comparisonTray()}`;
}

const views = { beranda: home, trending: trendingPage, explore, detail, compare: comparePage, finder: finderPage, watchlist };

function render() {
  const route = currentRoute();
  const current = route.name === "detail" ? "explore" : route.name;
  for (const nav of document.querySelectorAll("[data-nav]")) {
    for (const tab of nav.querySelectorAll("a")) {
      if (tab.hash === "#" + current) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    }
  }
  main.innerHTML = `<p class="phase-note">Wireframe V1 · Data simulasi</p>${views[route.name](route.id)}`;
  const input = main.querySelector('[name="query"]');
  if (input && route.name === "explore") input.value = filters.query;
  document.title = "Cari Aja Dulu — " + main.querySelector("h1").textContent;
}

function announce(message) {
  clearTimeout(noticeTimer);
  feedback.textContent = message;
  noticeTimer = setTimeout(() => { feedback.textContent = ""; }, 3800);
}

function setMenu(open) {
  menu.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "Tutup menu" : "Menu";
}

function navigate(name) {
  if (location.hash !== "#" + name) {
    location.hash = name;
    return;
  }
  setMenu(false);
  render();
  main.querySelector("h1").focus();
}

function toggleCompare(id) {
  if (compared.delete(id)) return phoneName(id) + " dihapus dari Compare.";
  if (compared.size >= 3) return "Compare sudah berisi tiga HP. Hapus satu untuk menambah kandidat.";
  compared.add(id);
  return phoneName(id) + " ditambahkan ke Compare. " + compared.size + " dari 3 HP.";
}

function toggleSaved(id) {
  if (saved.has(id)) {
    previousWatchlist = [...saved];
    saved.delete(id);
    return phoneName(id) + " dihapus. Pilih Urungkan di Watchlist untuk memulihkan.";
  }
  saved.add(id);
  previousWatchlist = [];
  return phoneName(id) + " masuk Watchlist.";
}

function resetFinder() {
  Object.assign(finder, { step: 0, budget: "3000000", need: "Gaming", maker: "", priority: "Layar" });
}

function refreshAndFocus(selector) {
  render();
  (main.querySelector(selector) ?? main.querySelector("h1")).focus({ preventScroll: true });
}

for (const nav of document.querySelectorAll("[data-nav]")) {
  nav.innerHTML = routes.map(([name, label]) => `<a href="#${name}">${label}</a>`).join("");
  nav.addEventListener("click", (event) => {
    const tab = event.target.closest("a");
    if (nav === menu && tab?.hash === (location.hash || "#beranda")) {
      event.preventDefault();
      setMenu(false);
      main.querySelector("h1").focus();
    }
  });
}
menuToggle.addEventListener("click", () => setMenu(menu.hidden));
document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
});
window.addEventListener("hashchange", () => {
  setMenu(false);
  clearTimeout(noticeTimer);
  feedback.textContent = "";
  render();
  window.scrollTo(0, 0);
  main.querySelector("h1").focus({ preventScroll: true });
});
main.addEventListener("change", (event) => {
  if (event.target.id !== "diff") return;
  differences = event.target.checked;
  refreshAndFocus("#diff");
});
main.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  switch (form.dataset.form) {
    case "search":
      filters.query = String(data.get("query")).trim();
      navigate("explore");
      break;
    case "trending":
      trending.period = data.get("period");
      trending.creator = data.get("creator");
      refreshAndFocus('[data-form="trending"] button');
      announce("Pilihan video diperbarui.");
      break;
    case "filters":
      filters.budget = data.get("budget");
      filters.need = data.get("need");
      filters.maker = data.get("maker");
      refreshAndFocus('[data-form="filters"] button');
      announce("Daftar HP diperbarui.");
      break;
    case "compare":
      announce(toggleCompare(data.get("compare-phone")));
      refreshAndFocus("#compare-phone");
      break;
    case "finder":
      for (const key of ["budget", "need", "maker", "priority"]) {
        if (data.has("finder-" + key)) finder[key] = data.get("finder-" + key);
      }
      finder.step++;
      refreshAndFocus("#finder-step");
      break;
  }
});
main.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action: kind, id } = button.dataset;
  switch (kind) {
    case "budget":
    case "need":
      Object.assign(filters, { query: "", budget: "", need: "", maker: "", [kind]: id });
      navigate("explore");
      return;
    case "video":
      announce("Ulasan simulasi. Sumber video akan tersedia pada prototipe berikutnya.");
      return;
    case "compare":
      announce(toggleCompare(id));
      break;
    case "clear-compare":
      compared.clear();
      announce("Compare dikosongkan.");
      break;
    case "save":
      announce(toggleSaved(id));
      break;
    case "clear-watchlist":
      previousWatchlist = [...saved];
      saved.clear();
      announce("Watchlist dikosongkan. Pilih Urungkan untuk memulihkan.");
      break;
    case "undo":
      for (const savedId of previousWatchlist) saved.add(savedId);
      previousWatchlist = [];
      announce("Watchlist dipulihkan.");
      break;
    case "reset-filters":
      Object.assign(filters, { query: "", budget: "", need: "", maker: "" });
      announce("Pencarian dan filter direset.");
      break;
    case "finder-back":
      finder.step--;
      break;
    case "finder-edit":
      finder.step = 0;
      break;
    case "finder-reset":
      resetFinder();
      break;
  }
  const target = kind.startsWith("finder-")
    ? "#finder-step"
    : `[data-action="${kind}"][data-id="${id}"]`;
  refreshAndFocus(target);
});

render();
