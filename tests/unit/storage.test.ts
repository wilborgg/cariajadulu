import { expect, it } from "vitest";
import { compareSlugs, parseSelections, rememberSearch, toggleCompared, toggleSaved } from "@/lib/storage/selections";

it("membatasi kandidat Compare, membuang duplikat/slug rusak dan mengizinkan hapus", () => {
  expect(compareSlugs(["abc", "abc", "../x", "def", "ghi", "jkl"])).toEqual(["abc", "def", "ghi"]);
  expect(toggleCompared(["a", "b", "c"], "d")).toEqual({ selected: ["a", "b", "c"], status: "limited" });
  expect(toggleCompared(["a", "b", "c"], "b")).toEqual({ selected: ["a", "c"], status: "removed" });
  expect(toggleCompared([], "a")).toEqual({ selected: ["a"], status: "added" });
});

it("memulihkan Watchlist yang rusak dan memperbarui riwayat dengan deduplikasi", () => {
  expect(parseSelections("invalid")).toEqual({ saved: [], compared: [], recent: [] });
  expect(parseSelections('{"saved":["a","a","b"],"compared":["a","b","c","d"],"recent":["S25"]}'))
    .toEqual({ saved: ["a", "b"], compared: ["a", "b", "c"], recent: ["S25"] });
  expect(toggleSaved(toggleSaved([], "a"), "a")).toEqual([]);
  expect(rememberSearch(["POCO", "Samsung"], " poco ")).toEqual(["poco", "Samsung"]);
});
