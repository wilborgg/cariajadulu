import { expect, it } from "vitest";
import { compareSlugs, parseSelections, rememberSearch, toggleCompared } from "@/lib/storage/selections";

it("membatasi kandidat Compare, membuang duplikat/slug rusak dan mengizinkan hapus", () => {
  expect(compareSlugs(["abc", "abc", "../x", "def", "ghi", "jkl"])).toEqual(["abc", "def", "ghi"]);
  expect(toggleCompared(["a", "b", "c"], "d")).toEqual({ selected: ["a", "b", "c"], status: "limited" });
  expect(toggleCompared(["a", "b", "c"], "b")).toEqual({ selected: ["a", "c"], status: "removed" });
  expect(toggleCompared([], "a")).toEqual({ selected: ["a"], status: "added" });
});

it("mempertahankan Compare dan riwayat dari penyimpanan lama", () => {
  expect(parseSelections("invalid")).toEqual({ compared: [], recent: [] });
  expect(parseSelections('{"saved":["a","a","b"],"compared":["a","b","c","d"],"recent":["S25"]}'))
    .toEqual({ compared: ["a", "b", "c"], recent: ["S25"] });
  expect(rememberSearch(["POCO", "Samsung"], " poco ")).toEqual(["poco", "Samsung"]);
});
