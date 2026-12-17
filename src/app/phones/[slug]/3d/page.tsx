import { notFound, redirect } from "next/navigation";
import { getPhone, models3d } from "@/lib/data/catalog";

export function generateStaticParams() {
  return models3d.map(({ slug }) => ({ slug }));
}

export default async function Model3dPage({ params }: { params: Promise<{ slug: string }> }) {
  const phone = getPhone((await params).slug);
  if (!phone) notFound();
  redirect("/phones/" + phone.slug + "#model-3d");
}
