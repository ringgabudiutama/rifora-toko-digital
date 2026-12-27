import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BrandCard } from "@/components/BrandCard";
import { LogoProduk } from "@/components/LogoProduk";
import { PilihPaket } from "@/components/PilihPaket";
import { getAdminNumbers, getBrandBySlug, getBrands, getSettings } from "@/lib/data";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return { title: (await getBrandBySlug((await params).slug))?.name ?? "Produk tidak ditemukan" };
}

export default async function ProdukDetailPage({ params }: P) {
  const brand = await getBrandBySlug((await params).slug);
  if (!brand || brand.status !== "aktif") notFound();
  const [admins, settings, semua] = await Promise.all([getAdminNumbers(), getSettings(), getBrands({ activeOnly: true })]);
  const lain = semua.filter((b) => b.id !== brand.id).sort((a, b) => Number(b.category === brand.category) - Number(a.category === brand.category)).slice(0, 4);

  return (
    <>
      <header className="relative isolate overflow-hidden bg-malam pb-28 pt-28 text-white lg:pt-36">
        <LogoProduk src={brand.logoUrl} nama={brand.name} ukuran={128} className="absolute inset-0 -z-20 h-full w-full scale-125 opacity-70 blur-3xl" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-malam via-[#140a48d9] to-[#140a4880]" />
        <div className="wadah">
          <Link href="/produk" className="mb-6 inline-flex items-center gap-2 font-semibold hover:underline"><ArrowLeft size={18} /> Semua produk</Link>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7"><LogoProduk src={brand.logoUrl} nama={brand.name} ukuran={128} utama className="h-24 w-24 rounded-[28px] shadow-soft sm:h-32 sm:w-32 sm:rounded-[34px]" /><div><h1 className="text-4xl font-extrabold sm:text-6xl">{brand.name}</h1><p className="mt-2 max-w-[56ch] leading-relaxed text-[#dcd8fb] sm:text-lg">{brand.description || brand.category}</p></div></div>
        </div>
      </header>
      <main className="wadah relative z-10 -mt-14 pb-20">
        <PilihPaket brand={brand} admins={admins} storeName={settings.storeName} />
        <h2 className="mb-6 mt-16 text-3xl font-extrabold">Aplikasi lain</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">{lain.map((b) => <BrandCard key={b.id} brand={b} />)}</div>
      </main>
    </>
  );
}
