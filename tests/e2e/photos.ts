import type { BrowserContext, Page } from "@playwright/test";

// Foto produk dimuat dari GSMArena dan situs resmi Advan. Tes memakai gambar pengganti 1 × 1 px
// supaya hasilnya tidak bergantung pada jaringan atau situs pihak ketiga.
const placeholder = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4//8/AAX+Av4N70a4AAAAAElFTkSuQmCC", "base64");
export const photoHosts = /^https:\/\/(fdn2\.gsmarena\.com|advandigital\.com)\//;

export async function stubPhotos(target: Page | BrowserContext) {
  await target.route(photoHosts, (route) => route.fulfill({ status: 200, contentType: "image/png", body: placeholder }));
}
