import { mkdir } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const comparePath = "/compare?phones=poco-x7-pro-5g,samsung-galaxy-s25-ultra,apple-iphone-16e";
const routes = [
  ["beranda", "/"], ["trending", "/trending"], ["explore", "/explore"],
  ["detail", "/phones/poco-x7-pro-5g"], ["compare", comparePath],
  ["finder", "/smart-finder"], ["watchlist", "/watchlist"],
] as const;

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test("layout tujuh halaman pada " + width + " px", async ({ page }) => {
    await page.setViewportSize({ width, height: width < 800 ? 844 : 1000 });
    for (const [name, path] of routes) {
      await page.goto(path);
      await expect(page.locator("main h1")).toBeVisible();
      const geometry = await page.evaluate(() => ({
        width: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
        allTargets: [...document.querySelectorAll(".header-actions button, .hero-actions .button, .phone-actions button")]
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
    await page.addInitScript((mode) => localStorage.setItem("cari-aja-dulu:theme", mode), theme);
    for (const [name, path] of routes) {
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), name).toEqual([]);
    }
  });
}

test("dokumentasi screenshot Prototype V2", async ({ browser }) => {
  test.skip(process.env.CAPTURE_SCREENSHOTS !== "1", "Set CAPTURE_SCREENSHOTS=1 untuk memperbarui screenshot.");
  const directory = "docs/screenshots/v2-high-fidelity";
  await mkdir(directory, { recursive: true });
  for (const [prefix, width, height] of [["desktop", 1440, 1000], ["mobile", 390, 844]] as const) {
    const page = await browser.newPage({ baseURL: "http://127.0.0.1:3129", viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    await page.addInitScript(() => {
      if (!localStorage.getItem("cari-aja-dulu:selections:v2")) localStorage.setItem("cari-aja-dulu:selections:v2", JSON.stringify({
        compared: [], saved: ["poco-x7-pro-5g", "tecno-pova-7"], recent: [],
      }));
    });
    for (const [name, path] of routes) {
      await page.goto(path);
      await expect(page.locator("main h1")).toBeVisible();
      if (name === "watchlist") await expect(page.getByRole("heading", { name: "2 HP tersimpan" })).toBeVisible();
      if (name === "compare") await expect(page.getByText("3 dari 3 HP dipilih")).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: directory + "/" + prefix + "-" + name + ".png", fullPage: true, animations: "disabled" });
    }
    await page.goto("/");
    if (prefix === "mobile") {
      await page.getByRole("button", { name: "Buka menu" }).click();
      await page.screenshot({ path: directory + "/mobile-menu.png", animations: "disabled" });
      await page.keyboard.press("Escape");
    }
    await page.getByRole("button", { name: "Aktifkan tema terang" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.screenshot({ path: directory + "/" + prefix + "-beranda-terang.png", fullPage: true, animations: "disabled" });
    await page.close();
  }
});
