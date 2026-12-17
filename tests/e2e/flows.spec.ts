import { expect, test } from "@playwright/test";

test("beranda memuat tanpa key, pencarian global, autocomplete dan riwayat", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Sebelum Beli HP, Cari Aja Dulu." })).toBeVisible();
  await expect(page.getByText("Not Configured", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Tonton iPhone 16e Review: Who Are You? di YouTube" })).toHaveAttribute("href", /youtube\.com\/watch/);

  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Cari smartphone" });
  await expect(dialog).toBeVisible();
  const input = dialog.getByRole("combobox", { name: "Nama HP" });
  await expect(input).toBeFocused();
  await input.fill("S25U");
  await expect(dialog.getByRole("option", { name: "Samsung Galaxy S25 Ultra" })).toBeVisible();
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/phones\/samsung-galaxy-s25-ultra$/);
  await expect(page.getByRole("heading", { name: "Samsung Galaxy S25 Ultra", level: 1 })).toBeVisible();
  await expect(page.getByRole("img", { name: "Pratinjau model 3D · Samsung Galaxy S25 Ultra" })).toBeVisible();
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
  await filters.getByLabel("Kebutuhan").selectOption("gaming");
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
  await expect(page.getByRole("heading", { name: "Belum ada smartphone yang cocok" })).toBeVisible();
});

test("Compare menegakkan batas tiga, dapat dibagikan, dan membuang pilihan", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Bandingkan HP", exact: true });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Bandingkan HP" });
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
  for (const slug of ["poco-x7-pro-5g", "apple-iphone-16e", "samsung-galaxy-a26-5g"]) {
    await dialog.getByLabel("Tambah smartphone").selectOption(slug);
    await dialog.getByRole("button", { name: "Tambah", exact: true }).click();
  }
  await expect(dialog.getByText("3 dari 3 HP dipilih")).toBeVisible();
  await expect(dialog.getByLabel("Tambah smartphone")).toHaveCount(0);
  await dialog.getByLabel("Tampilkan perbedaan saja").check();
  await expect(dialog.getByRole("table")).toBeVisible();
  await dialog.getByRole("button", { name: "Salin tautan" }).click();
  const shared = await page.evaluate(() => navigator.clipboard.readText());
  expect(shared).toContain("phones=poco-x7-pro-5g,apple-iphone-16e,samsung-galaxy-a26-5g");
  await dialog.getByRole("button", { name: "Kembali ke hasil" }).click();
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(page.locator(".compare-tray")).toContainText("3 dari 3 HP dipilih");
  await expect(page.locator(".compare-tray").getByRole("button", { name: "Bandingkan 3 HP" })).toBeVisible();
  await page.locator('.phone-actions button[aria-pressed="false"]').first().click();
  await expect(page.locator(".toast")).toContainText("Compare memuat maksimal tiga HP. Hapus satu pilihan untuk melanjutkan.");
  const tab = await context.newPage();
  await tab.goto(shared);
  const sharedDialog = tab.getByRole("dialog", { name: "Bandingkan HP" });
  await expect(sharedDialog.getByText("3 dari 3 HP dipilih")).toBeVisible();
  await sharedDialog.getByRole("button", { name: "Hapus Apple iPhone 16e" }).click();
  await expect(sharedDialog.getByText("2 dari 3 HP dipilih")).toBeVisible();
  await expect(sharedDialog.getByLabel("Tambah smartphone")).toBeVisible();
  for (const name of ["Hapus POCO X7 Pro 5G", "Hapus Samsung Galaxy A26 5G"]) await sharedDialog.getByRole("button", { name }).click();
  await expect(sharedDialog.getByRole("heading", { name: "Belum ada HP yang dipilih" })).toBeVisible();
});

test("Smart Finder dapat dibalik, memberi alasan, lalu kandidat dapat dibandingkan", async ({ page }) => {
  await page.goto("/smart-finder");
  await page.getByRole("button", { name: "Rp3.000.000", exact: true }).click();
  await page.getByRole("button", { name: "Lanjut" }).click();
  await page.getByRole("button", { name: "Gaming", exact: true }).click();
  await page.getByRole("button", { name: "Lanjut" }).click();
  await page.getByRole("button", { name: "Kembali", exact: true }).click();
  await expect(page.getByRole("button", { name: "Gaming", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Lanjut" }).click();
  await page.getByLabel("Merek pilihan").selectOption("POCO");
  await page.getByRole("button", { name: "Lihat rekomendasi" }).click();
  await expect(page.getByRole("heading", { name: "Rekomendasi untukmu" })).toBeVisible();
  await expect(page.getByText("Sesuai merek pilihanmu").first()).toBeVisible();
  await page.getByRole("button", { name: "Bandingkan POCO M7 Pro 5G" }).click();
  await page.getByRole("button", { name: "Bandingkan 1 HP" }).click();
  await expect(page.getByRole("dialog")).toContainText("POCO M7 Pro 5G");
  await expect(page).toHaveURL(/smart-finder$/);
});

test("tema terang menjadi default, tema gelap tersimpan, dan navigasi serta filter sheet berfungsi pada mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Aktifkan tema gelap" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Buka menu" }).click();
  const nav = page.getByRole("navigation", { name: "Navigasi mobile" });
  await expect(nav).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav).not.toBeVisible();
  await page.getByRole("button", { name: "Buka menu" }).click();
  await nav.getByRole("link", { name: "Phones" }).click();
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
  await expect(page.getByRole("heading", { name: "Sedang Dibahas Kreator", level: 1 })).toBeVisible();
  await expect(page.getByText("Not Configured", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "30 hari" })).toHaveCount(0);
  await expect(page.getByText("Periode dan urutan tayangan tersedia saat YouTube terhubung.")).toBeVisible();
  await page.getByLabel("Kreator", { exact: true }).selectOption("GadgetIn");
  await expect(page.getByRole("link", { name: "Tonton iPhone 16e Review: Who Are You? di YouTube" })).not.toBeVisible();
  await expect(page.getByRole("heading", { name: "HP dalam ulasan ini" })).toBeVisible();
});

for (const width of [390, 1440]) {
  test("SRV-01 dan SRV-02 · pilihan budget dan Smart Finder di Beranda pada " + width + " px", async ({ page }) => {
    await page.setViewportSize({ width, height: width < 800 ? 844 : 900 });
    await page.goto("/");
    const budgets = page.getByRole("group", { name: "Atau mulai dari budget" });
    await expect(budgets.getByRole("link")).toHaveCount(6);
    await expect(budgets.getByRole("link", { name: "Rp3–5 juta" })).toBeInViewport();
    const finder = page.getByRole("link", { name: "Coba Smart Finder" });
    await expect(finder).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("link", { name: "Lihat yang Sedang Dibahas" })).toBeVisible();
    await budgets.getByRole("link", { name: "Rp3–5 juta" }).click();
    await expect(page).toHaveURL(/\/explore\?budget=3-5$/);
    await expect(page.getByRole("button", { name: "Hapus filter Rp3–5 juta" })).toBeVisible();
    await expect(page.getByRole("status").filter({ hasText: "smartphone" })).toContainText(/^\d+ smartphone/);
    await expect(page.locator(".product-grid .phone-price strong").first()).toHaveAttribute("data-known", "true");
    await page.goBack();
    await page.getByRole("link", { name: "Coba Smart Finder" }).click();
    await expect(page).toHaveURL(/\/smart-finder$/);
  });
}

test("SRV-03 dan SRV-04 · chipset di baris sendiri serta tanggal harga di kartu dan Compare", async ({ page }) => {
  await page.goto("/explore");
  await expect(page.getByRole("status").filter({ hasText: "smartphone" })).toContainText("*Harga dapat berubah sewaktu-waktu.");
  const card = page.locator(".phone-card").filter({ has: page.getByRole("heading", { name: "Infinix HOT 70" }) });
  await expect(card.locator(".card-chipset")).toHaveText("Helio G100 Ultimate");
  await expect(card.locator(".price-date")).toHaveText("Harga per 10 Desember 2026*");
  await page.goto("/compare?phones=poco-x7-pro-5g,apple-iphone-16e");
  const dialog = page.getByRole("dialog", { name: "Bandingkan HP" });
  const priceRow = dialog.getByRole("row", { name: /Harga referensi/ });
  await expect(priceRow).toContainText("Harga per 9 Desember 2026*");
  await expect(priceRow).toContainText("Harga Indonesia belum terverifikasi.");
  await expect(dialog.getByText("*Harga dapat berubah sewaktu-waktu.")).toBeVisible();
});

test("urutan default Explore menaruh HP tanpa harga di akhir", async ({ page }) => {
  await page.goto("/explore");
  await expect(page.locator(".product-grid .phone-card")).toHaveCount(9);
  const more = page.getByRole("button", { name: "Muat lebih banyak" });
  for (let shown = 9; await more.isVisible(); shown += 9) {
    await more.click();
    await expect(page.locator(".product-grid .phone-card")).toHaveCount(Math.min(shown + 9, 75));
  }
  const known = await page.locator(".product-grid .phone-price strong").evaluateAll((items) => items.map((item) => item.getAttribute("data-known")));
  expect(known.length).toBeGreaterThan(60);
  expect(known.indexOf("false")).toBeGreaterThan(0);
  expect(known.slice(known.indexOf("false")).every((value) => value === "false")).toBe(true);
});

test("Rekomendasi GadgetIn mengganti kategori harga dan menautkan video sumber", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Rekomendasi" }).first();
  await expect(page.getByRole("heading", { name: "Rekomendasi", level: 2 })).toBeVisible();
  await expect(page.getByText("Rekomendasi GadgetIn · Oktober 2026")).toBeVisible();
  await expect(section.getByRole("link", { name: /Rekomendasi HP TERBAIK buat OKTOBER 2026/ })).toHaveAttribute("href", "https://www.youtube.com/watch?v=QxUnueSg1Rs");
  await expect(page.getByRole("button", { name: "Rp2–2,5 juta" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Rp20 juta ke atas" }).click();
  await expect(page.getByRole("heading", { name: "Apple iPhone 18 Pro Max", level: 3 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Apple iPhone 17 Pro" })).toBeVisible();
  await page.getByRole("button", { name: "Rp1–1,5 juta" }).click();
  await expect(page.getByText(/Tidak ada rekomendasi/)).toBeVisible();
});

test("galeri 3D memuat pemutar setelah diminta, mempertahankan URL, serta mencantumkan kredit", async ({ page }) => {
  await page.route("https://sketchfab.com/models/**", (route) => route.fulfill({ body: "<h1>Sketchfab</h1>", contentType: "text/html" }));
  await page.goto("/phones/apple-iphone-18-pro-max");
  const gallery = page.locator("#model-3d");
  await expect(gallery.getByRole("img")).toBeVisible();
  await expect(gallery.locator("iframe")).toHaveCount(0);
  await expect(gallery.getByRole("link", { name: "Ranguel" })).toHaveAttribute("href", "https://sketchfab.com/Ranguel");
  await expect(gallery.getByRole("link", { name: "CC BY 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by/4.0/");
  await expect(gallery.getByRole("img", { name: /tampak depan/ })).toBeVisible();
  await gallery.getByRole("button", { name: "Tampak belakang" }).click();
  await expect(gallery.getByRole("img", { name: /tampak belakang/ })).toBeVisible();
  await gallery.getByRole("button", { name: "Buka viewer 3D" }).click();
  await expect(gallery.locator("iframe")).toHaveAttribute("src", /sketchfab.com.*dnt=1/);
  await expect(page).toHaveURL(/iphone-18-pro-max$/);
  await gallery.getByRole("button", { name: "Tutup viewer 3D" }).click();
  await expect(gallery.locator("iframe")).toHaveCount(0);
  await page.goto("/phones/poco-x7-pro-5g");
  await expect(gallery.getByRole("img", { name: "Foto produk POCO X7 Pro 5G" })).toBeVisible();
  await expect(gallery.getByRole("link", { name: /Foto: GSMArena/ })).toHaveAttribute("href", /gsmarena\.com\/xiaomi_poco_x7_pro-13582\.php$/);
  await expect(gallery.getByRole("button", { name: "Buka viewer 3D" })).toHaveCount(0);
  await page.goto("/phones/samsung-galaxy-z-fold8");
  await expect(gallery).toContainText("Ilustrasi netral");
});

test("ID dan EN tersimpan lintas halaman sementara navigasi dan beranda mengikuti revisi", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Navigasi utama" });
  await expect(navigation.getByRole("link")).toHaveText(["Home", "Trending", "Phones", "Smart Finder"]);
  await expect(page.getByRole("heading", { name: "Kenali Kreatornya" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Watchlist" })).toHaveCount(0);
  await page.getByRole("button", { name: "EN, English", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("link", { name: "Try Smart Finder" })).toBeVisible();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Phones" }).click();
  await expect(page.getByRole("heading", { name: "Explore phones" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Explore phones" })).toBeVisible();
  await page.getByRole("button", { name: "ID, Bahasa Indonesia", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Jelajahi smartphone" })).toBeVisible();
});
