import { expect, test } from "@playwright/test";
import { stubPhotos } from "./photos";

test.beforeEach(async ({ context }) => { await stubPhotos(context); });

test("Beranda menyaring katalog dari pilihan budget dan kebutuhan", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "HP viral belum tentu paling cocok.", level: 1 })).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Navigasi utama" });
  await expect(nav.getByRole("link")).toHaveText(["Beranda", "Trending", "Katalog"]);
  await expect(nav.getByRole("link", { name: "Beranda" })).toHaveAttribute("aria-current", "page");
  const budget = page.getByRole("group", { name: "Cari sesuai budget" });
  await budget.getByRole("button", { name: "Rp2–3 juta" }).click();
  await expect(budget.getByRole("button", { name: "Rp2–3 juta" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("group", { name: "Cari sesuai kebutuhan" }).getByRole("button", { name: "Gaming" }).click();
  await expect(page.locator(".summary-text")).toContainText("Rp2–3 juta · Gaming");
  await page.getByRole("link", { name: "Lihat HP yang cocok" }).click();
  await expect(page).toHaveURL(/budget=2-3/);
  await expect(page).toHaveURL(/need=gaming/);
  await expect(page.getByRole("heading", { name: "Katalog HP", level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "Hapus filter Gaming" })).toBeVisible();
});

test("Trending memuat tanpa key, pencarian global, autocomplete dan riwayat", async ({ page }) => {
  await page.goto("/trending");
  await expect(page.getByText("Belum terhubung", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "iPhone 16e Review: Who Are You? (buka di YouTube)" })).toHaveAttribute("href", /youtube\.com\/watch/);

  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Cari smartphone" });
  await expect(dialog).toBeVisible();
  const input = dialog.getByRole("combobox", { name: "Nama HP" });
  await expect(input).toBeFocused();
  await input.fill("S25U");
  await expect(dialog.getByRole("option", { name: "Samsung Galaxy S25 Ultra" })).toBeVisible();
  await expect(dialog.getByRole("status")).toContainText("Hasil untuk “S25U”");
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/phones\/samsung-galaxy-s25-ultra$/);
  await expect(page.getByRole("heading", { name: "Samsung Galaxy S25 Ultra", level: 1 })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Jejak halaman" }).getByRole("link", { name: "Samsung" })).toHaveAttribute("href", "/explore?brand=Samsung");
  await expect(page.locator("#model-3d").getByRole("img", { name: "Foto produk Samsung Galaxy S25 Ultra" })).toBeVisible();
  await expect(page.locator("#model-3d").getByRole("button", { name: "Buka viewer 3D" })).toBeVisible();
  await expect(page.locator("#model-3d").getByRole("link", { name: "hb animation" })).toHaveAttribute("href", "https://sketchfab.com/hb_animation");
  await expect(page.locator(".detail-copy").getByText(/^Harga per \d{1,2} \w+ 2026\*$/)).toBeVisible();
  await expect(page.locator(".detail-copy").getByText("*Harga dapat berubah sewaktu-waktu.")).toBeVisible();

  await page.getByRole("button", { name: "Buka pencarian global" }).click();
  await expect(page.getByRole("option", { name: "Samsung Galaxy S25 Ultra" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("filter Explore tersimpan di URL dan mendukung reset serta hasil kosong", async ({ page }) => {
  await page.goto("/explore");
  const filters = page.getByRole("complementary", { name: "Filter smartphone" });
  await filters.getByRole("group", { name: "Kebutuhan" }).getByRole("button", { name: "Gaming" }).click();
  await expect(filters.getByRole("group", { name: "Kebutuhan" }).getByRole("button", { name: "Gaming" })).toHaveAttribute("aria-pressed", "true");
  await filters.getByLabel("Budget maksimal (Rp)", { exact: true }).fill("3000000");
  await filters.getByRole("button", { name: "Terapkan filter" }).click();
  await expect(page).toHaveURL(/need=gaming/);
  await expect(page).toHaveURL(/maxPrice=3000000/);
  await expect(page.getByRole("heading", { name: "Tecno POVA 7" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "Hapus filter Gaming" })).toBeVisible();
  await page.getByRole("button", { name: "Reset semua" }).click();
  await expect(page).toHaveURL(/\/explore$/);
  const search = page.getByRole("combobox", { name: "Nama HP" });
  await search.fill("model tidak tersedia");
  await search.press("Enter");
  await expect(page.getByRole("heading", { name: "Nggak ada HP yang cocok" })).toBeVisible();
  // Tombol di hasil kosong membuka panel Smart Finder di halaman yang sama.
  await page.locator(".empty").getByRole("button", { name: "Coba Smart Finder" }).click();
  await expect(page).toHaveURL(/finder=1/);
  await expect(page.getByRole("heading", { name: "Smart Finder", level: 2 })).toBeFocused();
});

test("Compare menegakkan batas tiga, dapat dibagikan, dan membuang pilihan", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/explore");
  const opener = page.getByRole("button", { name: /^Bandingkan, \d dari 3 HP dipilih$/ });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Bandingkan HP" });
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/\/explore$/);
  for (const slug of ["poco-x7-pro-5g", "apple-iphone-16e", "samsung-galaxy-a26-5g"]) {
    await dialog.getByLabel("Tambah smartphone").selectOption(slug);
    await dialog.getByRole("button", { name: "Tambah", exact: true }).click();
  }
  await expect(dialog.getByText("3 dari 3 HP dipilih")).toBeVisible();
  await expect(dialog.getByLabel("Tambah smartphone")).toHaveCount(0);
  await expect(dialog.getByRole("row", { name: /Harga referensi/ })).toContainText("Termurah");
  await dialog.getByLabel("Tampilkan perbedaan saja").check();
  await expect(dialog.getByRole("table")).toBeVisible();
  await dialog.getByRole("button", { name: "Salin tautan" }).click();
  const shared = await page.evaluate(() => navigator.clipboard.readText());
  expect(shared).toContain("phones=poco-x7-pro-5g,apple-iphone-16e,samsung-galaxy-a26-5g");
  await dialog.getByRole("button", { name: "Kembali ke hasil" }).click();
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(page.locator(".compare-tray")).toContainText("3 dari 3 HP dipilih");
  await page.locator('.phone-actions button[aria-pressed="false"]').first().click();
  await expect(page.locator(".toast")).toContainText("Maksimal 3 HP. Hapus salah satu dulu untuk menambah yang lain.");
  const tab = await context.newPage();
  await tab.goto(shared);
  const sharedDialog = tab.getByRole("dialog", { name: "Bandingkan HP" });
  await expect(sharedDialog.getByText("3 dari 3 HP dipilih")).toBeVisible();
  await sharedDialog.getByRole("button", { name: "Hapus Apple iPhone 16e" }).click();
  await expect(sharedDialog.getByText("2 dari 3 HP dipilih")).toBeVisible();
  for (const name of ["Hapus POCO X7 Pro 5G", "Hapus Samsung Galaxy A26 5G"]) await sharedDialog.getByRole("button", { name }).click();
  await expect(sharedDialog.getByRole("heading", { name: "Belum ada HP yang dipilih" })).toBeVisible();
});

test("Smart Finder dapat dibalik, memberi alasan, lalu kandidat dapat dibandingkan", async ({ page }) => {
  // Alamat lama Smart Finder diarahkan ke panel Smart Finder di Katalog.
  await page.goto("/smart-finder");
  await expect(page).toHaveURL(/\/explore\?finder=1$/);
  await expect(page.getByRole("heading", { name: "Katalog HP", level: 1 })).toBeVisible();
  // Sidebar filter juga punya tombol Gaming, jadi langkah Smart Finder dicari di dalam panel.
  const panel = page.locator(".catalog-finder");
  await panel.getByRole("button", { name: "Rp3.000.000", exact: true }).click();
  await panel.getByRole("button", { name: "Lanjut" }).click();
  await panel.getByRole("button", { name: "Gaming", exact: true }).click();
  await panel.getByRole("button", { name: "Lanjut" }).click();
  await panel.getByRole("button", { name: "Kembali", exact: true }).click();
  await expect(panel.getByRole("button", { name: "Gaming", exact: true })).toHaveAttribute("aria-pressed", "true");
  await panel.getByRole("button", { name: "Lanjut" }).click();
  await panel.getByLabel("Merek pilihan").selectOption("POCO");
  await panel.getByRole("button", { name: "Lihat rekomendasi" }).click();
  // Jawaban menjadi filter Katalog biasa dan kartu menjelaskan kenapa HP cocok.
  await expect(page).toHaveURL(/maxPrice=3000000/);
  await expect(page).toHaveURL(/need=gaming/);
  await expect(page).toHaveURL(/brand=POCO/);
  await expect(page).toHaveURL(/finder=hasil/);
  await expect(page.getByRole("heading", { name: "Smart Finder", level: 2 })).toBeFocused();
  await expect(page.getByRole("button", { name: "Hapus filter POCO" })).toBeVisible();
  await expect(page.getByText("Sesuai merek pilihanmu").first()).toBeVisible();
  await page.getByRole("button", { name: "Bandingkan POCO M7 Pro 5G" }).click();
  await page.getByRole("button", { name: "Bandingkan 1 HP" }).click();
  await expect(page.getByRole("dialog")).toContainText("POCO M7 Pro 5G");
  await expect(page).toHaveURL(/\/explore\?/);
});

test("tema terang selalu dipakai, navigasi mobile dan filter sheet berfungsi pada mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("cari-aja-dulu:theme", "dark"));
  await page.goto("/explore");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: /tema/ })).toHaveCount(0);
  await page.getByRole("button", { name: "Buka menu" }).click();
  const nav = page.getByRole("navigation", { name: "Navigasi mobile" });
  await expect(nav).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav).not.toBeVisible();
  await page.getByRole("button", { name: "Buka menu" }).click();
  await nav.getByRole("link", { name: "Katalog" }).click();
  await expect(page).toHaveURL(/\/explore$/);
  await page.getByRole("button", { name: "Filter", exact: true }).click();
  const filter = page.getByRole("dialog", { name: "Filter smartphone" });
  await filter.getByLabel("Merek").selectOption("POCO");
  await filter.getByRole("button", { name: "Terapkan filter" }).click();
  await expect(filter).not.toBeVisible();
  await expect(page).toHaveURL(/brand=POCO/);
});

test("Trending memberikan filter kreator dan konteks ketika API belum disiapkan", async ({ page }) => {
  await page.goto("/trending");
  await expect(page.getByRole("heading", { name: "Lagi dibahas kreator", level: 1 })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Bagian Trending" }).getByRole("link", { name: "Video" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByText("Belum terhubung", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "30 hari" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "7 hari" })).toHaveCount(0);
  await expect(page.getByText("Urutan tayangan tersedia saat YouTube terhubung.")).toBeVisible();
  await page.getByLabel("Kreator", { exact: true }).selectOption("GadgetIn");
  await expect(page.getByRole("link", { name: /iPhone 16e Review: Who Are You\?/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "HP di katalog yang ikut dibahas" })).toBeVisible();
  await page.getByRole("group", { name: "Saring menurut merek" }).getByRole("button", { name: /^POCO/ }).click();
  await expect(page.getByText("1 video membahas POCO")).toBeVisible();
  await expect(page.getByRole("link", { name: /Review Samsung S25 ULTRA/ })).toHaveCount(0);
});

for (const width of [390, 1440]) {
  test("akses budget dan Smart Finder pada " + width + " px", async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/explore");
    if (width < 1024) await page.getByRole("button", { name: "Filter", exact: true }).click();
    const scope = width < 1024 ? page.getByRole("dialog", { name: "Filter smartphone" }) : page.getByRole("complementary", { name: "Filter smartphone" });
    await scope.getByRole("group", { name: "Rentang budget" }).getByRole("button", { name: "Rp3–5 juta" }).click();
    await scope.getByRole("button", { name: "Terapkan filter" }).click();
    await expect(page).toHaveURL(/budget=3-5/);
    await expect(page.getByRole("button", { name: "Hapus filter Rp3–5 juta" })).toBeVisible();
    await page.goto("/");
    await page.getByRole("link", { name: "Coba Smart Finder" }).click();
    await expect(page).toHaveURL(/\/explore\?finder=1$/);
    await expect(page.getByRole("heading", { name: "Berapa budget maksimalmu?" })).toBeVisible();
  });
}

test("SRV-03 dan SRV-04 · chipset di baris sendiri serta tanggal harga di kartu dan Compare", async ({ page }) => {
  await page.goto("/explore");
  await expect(page.getByRole("status").filter({ hasText: "smartphone" })).toContainText("*Harga dapat berubah sewaktu-waktu.");
  const card = page.locator(".phone-card").filter({ has: page.getByRole("heading", { name: "Apple iPhone 17", exact: true }) });
  await expect(card.locator(".card-chipset")).toHaveText("Apple A19");
  await expect(card.locator(".price-date")).toHaveText("Harga per 18 Desember 2026*");
  await page.goto("/compare?phones=poco-x7-pro-5g,google-pixel-9");
  const dialog = page.getByRole("dialog", { name: "Bandingkan HP" });
  const priceRow = dialog.getByRole("row", { name: /Harga referensi/ });
  await expect(priceRow).toContainText("Harga per 9 Desember 2026*");
  await expect(priceRow).toContainText("Harga resmi di Indonesia belum tersedia.");
  await expect(dialog.getByText("*Harga dapat berubah sewaktu-waktu.")).toBeVisible();
});

test("urutan default Explore menaruh HP tanpa harga di akhir", async ({ page }) => {
  await page.goto("/explore");
  await expect(page.locator(".product-grid .phone-card")).toHaveCount(9);
  const more = page.getByRole("button", { name: "Muat lebih banyak" });
  for (let shown = 9; await more.isVisible(); shown += 9) {
    await more.click();
    await expect(page.locator(".product-grid .phone-card")).toHaveCount(Math.min(shown + 9, 79));
  }
  const known = await page.locator(".product-grid .phone-price strong").evaluateAll((items) => items.map((item) => item.getAttribute("data-known")));
  expect(known.length).toBeGreaterThan(60);
  expect(known.indexOf("false")).toBeGreaterThan(0);
  expect(known.slice(known.indexOf("false")).every((value) => value === "false")).toBe(true);
});

test("Rekomendasi GadgetIn mengganti rentang harga, menyimpan rentang di URL, dan menautkan video sumber", async ({ page }) => {
  await page.goto("/trending/rekomendasi");
  await expect(page.getByRole("heading", { name: "Rekomendasi GadgetIn · Oktober 2026", level: 2 })).toBeVisible();
  await expect(page.getByRole("link", { name: /Rekomendasi HP TERBAIK buat OKTOBER 2026/ })).toHaveAttribute("href", "https://www.youtube.com/watch?v=QxUnueSg1Rs");
  await expect(page.getByRole("button", { name: "Rp2–2,5 juta" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Rp20 juta ke atas" }).click();
  await expect(page).toHaveURL(/#rentang-20-plus$/);
  await expect(page.getByRole("heading", { name: "Apple iPhone 18 Pro Max", level: 4 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Detail Apple iPhone 17 Pro" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "Rp20 juta ke atas" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Rp1–1,5 juta" }).click();
  await expect(page.getByText(/Tidak ada rekomendasi/)).toBeVisible();
});

test("galeri 3D memuat pemutar setelah diminta, mempertahankan URL, serta mencantumkan kredit", async ({ page }) => {
  await page.route("https://sketchfab.com/models/**", (route) => route.fulfill({ body: "<h1>Sketchfab</h1>", contentType: "text/html" }));
  await page.goto("/phones/apple-iphone-18-pro-max");
  const gallery = page.locator("#model-3d");
  await expect(gallery.getByRole("img", { name: "Foto produk Apple iPhone 18 Pro Max" })).toBeVisible();
  await expect(gallery.getByRole("link", { name: "Foto: GSMArena" })).toHaveAttribute("href", /gsmarena\.com/);
  await expect(gallery.getByRole("button", { name: /Tampak (depan|belakang)/ })).toHaveCount(0);
  await expect(gallery.locator("iframe")).toHaveCount(0);
  await expect(gallery.getByRole("link", { name: "Ranguel" })).toHaveAttribute("href", "https://sketchfab.com/Ranguel");
  await expect(gallery.getByRole("link", { name: "CC BY 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by/4.0/");
  await gallery.getByRole("button", { name: "Buka viewer 3D" }).click();
  await expect(gallery.locator("iframe")).toHaveAttribute("src", /sketchfab.com.*dnt=1/);
  await expect(page).toHaveURL(/iphone-18-pro-max$/);
  await gallery.getByRole("button", { name: "Tutup viewer 3D" }).click();
  await expect(gallery.locator("iframe")).toHaveCount(0);
  await page.goto("/phones/poco-x7-pro-5g");
  await expect(gallery.getByRole("img", { name: "Foto produk POCO X7 Pro 5G" })).toBeVisible();
  await expect(gallery.getByRole("button", { name: "Buka viewer 3D" })).toHaveCount(0);
  // HP Advan yang tidak ada di GSMArena memakai foto dari situs resmi Advan, dengan kredit yang sesuai.
  await page.goto("/phones/advan-x1");
  await expect(gallery.getByRole("img", { name: "Foto produk Advan X1" })).toBeVisible();
  await expect(gallery.getByRole("link", { name: "Foto: Advan" })).toHaveAttribute("href", /advandigital\.com/);
  // Jika foto gagal dimuat, gambar diganti ilustrasi netral.
  await page.route(/advandigital\.com/, (route) => route.abort());
  await page.goto("/phones/advan-macha-5g");
  await expect(gallery.getByRole("img", { name: "Ilustrasi netral" })).toBeVisible();
  await expect(gallery.locator("img[data-photo]")).toHaveCount(0);
  // Kartu HP ber-model 3D memakai foto GSMArena seperti HP lain, tetap dengan lencana 3D.
  await page.goto("/explore");
  const card = page.locator(".phone-card").filter({ has: page.getByRole("heading", { name: "Apple iPhone 16", exact: true }) });
  await expect(card.locator("img[data-photo]")).toHaveCount(1);
  await expect(card.locator(".art-badge")).toHaveText("3D");
  await expect(card).not.toContainText("Sketchfab");
});

test("Smart Finder di Katalog: lewati, jawab, ringkasan, ubah jawaban, dan urutan dekat budget", async ({ page }) => {
  await page.goto("/explore?finder=1");
  const panel = page.locator(".catalog-finder");
  // Lewati langsung menampilkan seluruh katalog dan memindahkan fokus ke tombol untuk membuka lagi.
  await panel.getByRole("button", { name: "Lewati, lihat semua HP" }).click();
  await expect(page).toHaveURL(/\/explore$/);
  await expect(page.locator(".results-count")).toContainText("79 smartphone");
  const open = page.getByRole("button", { name: "Coba Smart Finder" });
  await expect(open).toBeFocused();
  await open.click();
  await expect(page.getByRole("heading", { name: "Smart Finder", level: 2 })).toBeFocused();
  await panel.getByLabel("Atau ketik budget sendiri (Rp)").fill("30000000");
  await panel.getByRole("button", { name: "Lanjut" }).click();
  await panel.getByRole("button", { name: "Flagship", exact: true }).click();
  await panel.getByRole("button", { name: "Lanjut" }).click();
  await panel.getByRole("button", { name: "Lihat rekomendasi" }).click();
  await expect(page).toHaveURL(/finder=hasil/);
  await expect(panel).toContainText("Hasil diurutkan dari harga yang paling dekat dengan budget.");
  await expect(page.getByLabel("Urutkan")).toHaveValue("relevance");
  await expect(page.locator(".results-count")).toContainText("20 smartphone");
  // Keluhan awal: iPhone tidak pernah muncul untuk Flagship dengan budget 30 juta.
  const firstFive = page.locator(".product-grid .grid-cell").filter({ hasText: "Apple iPhone 18 Pro" });
  await expect(firstFive.first()).toBeVisible();
  await expect(page.locator(".product-grid .grid-cell").first()).toContainText("Masuk kurasi kebutuhan flagship");
  // Ubah jawaban membuka pertanyaan lagi dengan jawaban sebelumnya; Batal kembali ke ringkasan.
  await panel.getByRole("button", { name: "Ubah jawaban" }).click();
  await expect(panel.getByLabel("Atau ketik budget sendiri (Rp)")).toHaveValue("30000000");
  await panel.getByRole("button", { name: "Batal" }).click();
  await expect(page).toHaveURL(/finder=hasil/);
  // Tutup menyembunyikan panel dan alasan, tetapi filternya tetap.
  await panel.getByRole("button", { name: "Tutup" }).click();
  await expect(page).not.toHaveURL(/finder=/);
  await expect(page.getByRole("button", { name: "Hapus filter Flagship" })).toBeVisible();
  await expect(page.getByText("Masuk kurasi kebutuhan flagship")).toHaveCount(0);
});

test("Katalog memakai urutan Paling relevan saat filter kebutuhan aktif", async ({ page }) => {
  await page.goto("/explore");
  const sort = page.getByLabel("Urutkan");
  await expect(sort).toHaveValue("name");
  await expect(sort.locator('option[value="relevance"]')).toHaveCount(0);
  await page.goto("/explore?need=battery-life");
  await expect(sort).toHaveValue("relevance");
  await expect(sort.locator("option:checked")).toHaveText("Paling relevan");
  await sort.selectOption("name");
  await expect(page).toHaveURL(/sort=name/);
  await sort.selectOption("relevance");
  await expect(page).not.toHaveURL(/sort=/);
  await page.goto("/");
  await expect(page.getByRole("group", { name: "Periode unggahan" })).toHaveCount(0);
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("navigation", { name: "Jelajahi" }).getByRole("link")).toHaveCount(3);
  await expect(footer.getByRole("navigation", { name: "Info" }).getByRole("link")).toHaveCount(4);
});

test("navigasi utama tersedia dan Trending tetap aktif di tab Rekomendasi", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  const nav = page.getByRole("navigation", { name: "Navigasi utama" });
  await nav.getByRole("link", { name: "Trending" }).click();
  await expect(page).toHaveURL(/\/trending$/);
  await page.getByRole("navigation", { name: "Bagian Trending" }).getByRole("link", { name: "Rekomendasi" }).click();
  await expect(page).toHaveURL(/\/trending\/rekomendasi$/);
  await expect(nav.getByRole("link", { name: "Trending" })).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: "Katalog" }).click();
  await expect(page.getByRole("heading", { name: "Katalog HP", level: 1 })).toBeVisible();
  await expect(page.getByRole("group", { name: "Bahasa" })).toHaveCount(0);
});
