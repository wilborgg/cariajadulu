import { describe, expect, it } from "vitest";
import type { Review } from "@/lib/youtube/adapter";
import { classifyVideo, countBrands, splitByTopic } from "@/lib/youtube/topics";

// Judul asli dari tujuh kanal yang dipantau, 15–18 Desember 2026.
const phoneVideos: [string, string | null][] = [
  ["Galaxy A18 5G Bakal Pakai Snapdragon", "Samsung"],
  ["3 Jutaan Rupiah dgn Desain Unik yg Keren, 5G, & Layar 120 Hz - Review TECNO Spark 50S", "Tecno"],
  ["Hape compact paling ngebut versi saya.. Tapi yaa gitu", null],
  ["Cari hape dengan kamera terbaik? Ga ada pilihan sebaik vivo x500 series. SUMVAAAH, ANAA ZUZUUURR", "Vivo"],
  ["Smartphone Awards 2026!", null],
  ["Motorola Signature 27 review", "Motorola"],
  ["Soal vivo V80...", "Vivo"],
  ["Hape yang punya kipas Internal itu udah pasti lebih adem, tapi apakah otomatis stabil?", null],
  ["Xiaomi 18 Rilis, Speknya Masih Mirip Versi Pro!", "Xiaomi"],
  ["Live Notification Samsung Bakal Mirip Dynamic Island!", "Samsung"],
];

const otherVideos = [
  "Unboxing Secretlab TITAN Evo x Pokémon",
  "Apple Mau Bikin Casing Pakai Jamur",
  "JAJAL XPENG LO3 di Bali, Sambil Lihat Terbang Perdana Aridge X3!",
  "Oppo Watch 5 itu... Menyenangkan!",
  "Wajib beli buat taun baruan! Speaker dan mic ajaib dari JBL",
  "WhatsApp Bisa Deteksi Chat Penipuan",
  "Power Bank AMAN dengan Semi-Solid Battery - Review ELECOM DE-A07",
  "Smart TV Mini LED 4K Harga Mulai Rp 4 Jutaan! - Review Samsung M70H",
];

const review = (title: string, phoneSlug: string | null = null): Review => ({
  id: title, title, creator: "Kreator", url: "https://www.youtube.com/watch?v=gqAuP7ffoOQ", thumbnail: null,
  views: 1, publishedAt: "2026-12-18T00:00:00Z", phoneSlug, curatedAt: null,
});

describe("topik video kreator", () => {
  it.each(phoneVideos)("menampilkan video HP: %s", (title, brand) => {
    expect(classifyVideo(title)).toEqual({ phone: true, brand });
  });

  it.each(otherVideos)("menyembunyikan video di luar topik HP: %s", (title) => {
    expect(classifyVideo(title).phone).toBe(false);
  });

  it("memakai merek katalog saat judul cocok dengan HP di katalog", () => {
    expect(classifyVideo("Santai pun tetep MENANG - Review Samsung S25 ULTRA", "samsung-galaxy-s25-ultra"))
      .toEqual({ phone: true, brand: "Samsung" });
    expect(classifyVideo("Review Laptop HP OmniBook").phone).toBe(false);
    expect(classifyVideo("Galaxy Watch 9 vs iPhone 18").phone).toBe(true);
  });

  it("memisahkan daftar dan menghitung merek seperti di halaman Trending", () => {
    const { shown, hidden } = splitByTopic([...phoneVideos.map(([title]) => review(title)), ...otherVideos.map((title) => review(title))]);
    expect(shown).toHaveLength(10);
    expect(hidden).toHaveLength(8);
    expect(countBrands(shown)).toEqual([
      { brand: "Samsung", count: 2 }, { brand: "Vivo", count: 2 },
      { brand: "Motorola", count: 1 }, { brand: "Tecno", count: 1 }, { brand: "Xiaomi", count: 1 },
    ]);
  });
});
