import { mkdir } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const comparePath = "/explore?compare=1&phones=poco-x7-pro-5g,samsung-galaxy-s25-ultra,apple-iphone-16e";
const routes = [
  ["beranda", "/"], ["trending", "/trending"], ["explore", "/explore"],
  ["detail", "/phones/poco-x7-pro-5g"], ["compare", comparePath],
  ["finder", "/smart-finder"], ["privacy", "/privacy"], ["model-3d", "/phones/apple-iphone-18-pro-max"],
] as const;

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test("layout delapan halaman pada " + width + " px", async ({ page }) => {
    await page.setViewportSize({ width, height: width < 800 ? 844 : 1000 });
    for (const [name, path] of routes) {
      await page.goto(path);
      await expect(page.locator("main h1")).toBeVisible();
      if (name === "compare") await expect(page.getByRole("dialog")).toBeVisible();
      const geometry = await page.evaluate(() => ({
        width: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
        allTargets: [...document.querySelectorAll(".header-actions button, .hero-actions .button, .hero-start .button, .recommendation-tabs .button, .phone-actions button")]
          .map((element) => element.getBoundingClientRect()).filter((rect) => rect.width),
      }));
      expect(geometry.content, name + " overflow").toBe(geometry.width);
      expect(geometry.allTargets.every((rect) => rect.width >= 44 && rect.height >= 44), name + " target size").toBe(true);
      if (name === "compare" && width < 624) {
        await expect(page.locator('.compare-table strong[data-known="true"]').first()).toHaveCSS("white-space", "nowrap");
      }
    }
  });
}

for (const theme of ["dark", "light"]) {
  test("axe-core pada halaman utama · " + theme, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route("https://sketchfab.com/models/**", (route) => route.fulfill({
      contentType: "text/html",
      body: "<title>Sketchfab viewer</title>",
    }));
    await page.addInitScript((mode) => localStorage.setItem("cari-aja-dulu:theme", mode), theme);
    for (const [name, path] of routes) {
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      if (name === "compare") await expect(page.getByRole("dialog")).toBeVisible();
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), name).toEqual([]);
    }
  });
}

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test("tanpa error console dan fokus Smart Finder tetap terjaga · motion " + reducedMotion, async ({ browser }) => {
    const page = await browser.newPage({ baseURL: "http://127.0.0.1:3129", reducedMotion });
    await page.route("https://sketchfab.com/models/**", (route) => route.fulfill({
      contentType: "text/html",
      body: "<title>Sketchfab viewer</title>",
    }));
    const errors: string[] = [];
    page.on("console", (message) => { if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) errors.push(message.text()); });
    page.on("pageerror", (error) => errors.push(error.message));
    for (const [, path] of routes) {
      await page.goto(path);
      await expect(page.locator("main h1")).toBeVisible();
    }
    await page.goto("/smart-finder");
    await page.getByRole("button", { name: "Lanjut" }).click();
    await expect(page.getByRole("heading", { name: "Apa kebutuhan utamamu?" })).toBeFocused();
    await expect(page.getByRole("progressbar", { name: "Progres Smart Finder" })).toHaveAttribute("aria-valuenow", "2");
    await page.goto("/explore");
    await page.getByRole("complementary", { name: "Filter smartphone" }).getByLabel("Merek").selectOption("Samsung");
    await page.getByRole("complementary", { name: "Filter smartphone" }).getByRole("button", { name: "Terapkan filter" }).click();
    await page.getByRole("button", { name: "Hapus filter Samsung" }).click();
    await expect(page.getByRole("button", { name: "Hapus filter Samsung" })).toHaveCount(0);
    expect(errors).toEqual([]);
    await page.close();
  });
}

async function loadAllImages() {
  await document.fonts.ready;
  document.querySelectorAll("img").forEach((image) => { image.loading = "eager"; });
  await Promise.all([...document.images].map((image) => image.complete ? null
    : new Promise((resolve) => { image.addEventListener("load", resolve, { once: true }); image.addEventListener("error", resolve, { once: true }); })));
}

test("dokumentasi screenshot Referensi", async ({ browser }) => {
  test.skip(process.env.CAPTURE_SCREENSHOTS !== "1", "Set CAPTURE_SCREENSHOTS=1 untuk memperbarui screenshot.");
  const directory = "research-private/reference-qa";
  await mkdir(directory, { recursive: true });
  const shots = routes;
  for (const [prefix, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]] as const) {
    const page = await browser.newPage({ baseURL: "http://127.0.0.1:3129", viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    for (const [name, path] of shots) {
      await page.goto(path, { waitUntil: "networkidle" });
      await expect(page.locator("main h1")).toBeVisible();
      if (name === "compare") await expect(page.getByText("3 dari 3 HP dipilih")).toBeVisible();
      await page.evaluate(loadAllImages);
      if (name === "model-3d" && width < 800) await page.locator("#model-3d").scrollIntoViewIfNeeded();
      await page.screenshot({ path: directory + "/" + prefix + "-" + name + ".png", fullPage: false, animations: "disabled" });
    }
    await page.goto("/", { waitUntil: "networkidle" });
    const studio = page.locator(".showcase");
    await studio.scrollIntoViewIfNeeded();
    await studio.screenshot({ path: directory + "/" + prefix + "-studio.png", animations: "disabled" });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole("button", { name: "Aktifkan tema terang" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.evaluate(loadAllImages);
    await page.screenshot({ path: directory + "/" + prefix + "-beranda-terang.png", fullPage: false, animations: "disabled" });
    await page.close();
  }
});
