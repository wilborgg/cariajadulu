import { Text } from "@/components/layout/locale";
export default function Loading() {
  return <div className="wrap page"><div className="skeleton page-skeleton" role="status"><Text copy={["Memuat halaman…", "Loading page…"]} /></div></div>;
}
