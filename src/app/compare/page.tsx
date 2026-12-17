import { redirect } from "next/navigation";
import { compareSlugs } from "@/lib/storage/selections";

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ phones?: string | string[] }> }) {
  const { phones } = await searchParams;
  const selected = typeof phones === "string" ? compareSlugs(phones.split(",")) : [];
  redirect("/explore?compare=1" + (selected.length ? "&phones=" + selected.join(",") : ""));
}
