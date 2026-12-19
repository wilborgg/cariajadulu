import { redirect } from "next/navigation";

// Smart Finder kini menjadi panel di Katalog. Alamat lama tetap dipakai di tautan lama dan hasil pencarian,
// jadi diarahkan ke Katalog dengan panel Smart Finder terbuka.
export default function SmartFinderPage() {
  redirect("/explore?finder=1");
}
