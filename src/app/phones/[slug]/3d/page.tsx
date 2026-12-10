import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Viewer3d } from "@/components/phone/viewer-3d";
import { getModel3d, getPhone, models3d } from "@/lib/data/catalog";
import { formatDate } from "@/lib/data/labels";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return models3d.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const phone = getPhone((await params).slug);
  if (!phone) return { title: "Model 3D tidak ditemukan", robots: { index: false, follow: false } };
  return pageMetadata("Model 3D " + phone.name, "/phones/" + phone.slug + "/3d", "Model 3D komunitas " + phone.name + " dari Sketchfab.");
}

export default async function Model3dPage({ params }: Props) {
  const { slug } = await params;
  const phone = getPhone(slug);
  const model = getModel3d(slug);
  if (!phone || !model) notFound();
  return <div className="wrap page model-page">
    <Link className="back-link" href={"/phones/" + phone.slug}><ArrowLeft size={17} /> Kembali ke detail {phone.name}</Link>
    <div className="page-intro">
      <h1>{phone.name} dalam 3D</h1>
      <p className="muted">Putar dan perbesar model untuk melihat bentuk bodi dan tata letak kamera. Ini model buatan komunitas, bukan model resmi {phone.brand},
        jadi bentuk, warna, dan ukurannya bisa berbeda dari produk asli.</p>
    </div>
    <Viewer3d model={model} />
    <p className="attribution">
      Model 3D: <a className="text-link" href={model.modelUrl} target="_blank" rel="noopener noreferrer">&ldquo;{model.title}&rdquo;</a> oleh{" "}
      <a className="text-link" href={model.authorUrl} target="_blank" rel="noopener noreferrer">{model.author}</a>, lisensi{" "}
      <a className="text-link" href={model.licenseUrl} target="_blank" rel="noopener noreferrer">{model.license}</a>, via Sketchfab.
      Ditampilkan tanpa perubahan. Dicek {formatDate(model.checkedAt)}.
    </p>
  </div>;
}
