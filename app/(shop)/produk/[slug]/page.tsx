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
      <header className="bg-bg pb-24 pt-8 lg:pt-10">
        <div className="wadah">
          <Link href="/produk" className="mb-6 inline-flex items-center gap-2 text-[15px] font-semibold hover:text-primary"><ArrowLeft size={18} /> Semua produk</Link>
          <div className="flex items-center gap-5 sm:gap-7"><LogoProduk src={brand.logoUrl} nama={brand.name} ukuran={128} utama className="h-20 w-20 shrink-0 rounded-[22px] shadow-[0_18px_34px_-16px_rgba(60,10,14,.5)] sm:h-32 sm:w-32 sm:rounded-[34px]" /><div><h1 className="text-3xl font-bold sm:text-5xl">{brand.name}</h1><p className="mt-1.5 max-w-[56ch] leading-relaxed text-muted sm:text-lg">{brand.description || brand.category}</p></div></div>
        </div>
      </header>
      <main className="wadah relative z-10 -mt-14 pb-20">
        <PilihPaket brand={brand} admins={admins} storeName={settings.storeName} />
        <h2 className="mb-6 mt-16 text-[1.55rem] font-bold sm:text-[1.9rem]">Aplikasi lain</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">{lain.map((b) => <BrandCard key={b.id} brand={b} />)}</div>
      </main>
    </>
  );
}
