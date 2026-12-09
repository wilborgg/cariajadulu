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
  await page.getByRole("button", { name: "Tampak belakang" }).click();
  await expect(page.getByRole("img", { name: "Ilustrasi netral punggung smartphone" })).toBeVisible();
  await expect(page.getByText(/Harga per .* dapat berubah/)).toBeVisible();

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
  await page.goto("/compare");
  const add = page.getByRole("button", { name: "Tambah", exact: true });
  for (const slug of ["poco-x7-pro-5g", "apple-iphone-16e", "samsung-galaxy-a26-5g", "tecno-pova-7"]) {
    await page.getByLabel("Tambah smartphone").selectOption(slug);
    await add.click();
  }
  await expect(page.getByRole("status")).toContainText("maksimal tiga HP");
  await expect(page.getByText("3 dari 3 HP dipilih")).toBeVisible();
  await page.getByLabel("Tampilkan perbedaan saja").check();
  await expect(page.getByRole("table")).toBeVisible();
  await page.getByRole("button", { name: "Salin tautan" }).click();
  const shared = await page.evaluate(() => navigator.clipboard.readText());
  expect(shared).toContain("phones=poco-x7-pro-5g,apple-iphone-16e,samsung-galaxy-a26-5g");
  const tab = await context.newPage();
  await tab.goto(shared);
  await expect(tab.getByText("3 dari 3 HP dipilih")).toBeVisible();
  await tab.getByRole("button", { name: "Hapus Apple iPhone 16e" }).click();
  await expect(tab.getByText("2 dari 3 HP dipilih")).toBeVisible();
  await tab.getByRole("button", { name: "Kosongkan", exact: true }).click();
  await expect(tab.getByRole("heading", { name: "Belum ada HP yang dipilih" })).toBeVisible();
});

test("Smart Finder dapat dibalik, memberi alasan, lalu kandidat dapat disimpan dan dipulihkan", async ({ page }) => {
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
  await page.getByRole("button", { name: "Simpan POCO M7 Pro 5G" }).click();
  await page.getByRole("navigation", { name: "Navigasi utama" }).getByRole("link", { name: "Watchlist" }).click();
  await page.reload();
  await expect(page.getByRole("heading", { name: "1 HP tersimpan" })).toBeVisible();
  await page.getByRole("button", { name: "Hapus POCO M7 Pro 5G" }).click();
  await expect(page.getByRole("heading", { name: "Watchlist masih kosong" })).toBeVisible();
  await page.getByRole("button", { name: "Urungkan" }).click();
  await expect(page.getByRole("heading", { name: "1 HP tersimpan" })).toBeVisible();
});

test("tema tersimpan dan navigasi serta filter sheet berfungsi pada mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Aktifkan tema terang" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Buka menu" }).click();
  const nav = page.getByRole("navigation", { name: "Navigasi mobile" });
  await expect(nav).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav).not.toBeVisible();
  await page.getByRole("button", { name: "Buka menu" }).click();
  await nav.getByRole("link", { name: "Explore" }).click();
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
  await expect(page.getByRole("button", { name: "30 hari" })).toBeDisabled();
  await page.getByLabel("Kreator", { exact: true }).selectOption("GadgetIn");
  await expect(page.getByRole("link", { name: "Tonton iPhone 16e Review: Who Are You? di YouTube" })).not.toBeVisible();
  await expect(page.getByRole("heading", { name: "HP dalam ulasan ini" })).toBeVisible();
});
