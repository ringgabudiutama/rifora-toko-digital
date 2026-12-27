import type { Metadata } from "next";
import { Kepala } from "@/components/Kepala";
import { ProdukBrowser } from "@/components/ProdukBrowser";
import { getBrands } from "@/lib/data";

export const metadata: Metadata = { title: "Produk" };

export default async function ProdukPage({ searchParams }: { searchParams: Promise<{ kategori?: string; q?: string }> }) {
  const { kategori = "", q = "" } = await searchParams;
  const brands = await getBrands({ activeOnly: true });
  return (
    <Kepala judul="Pilih aplikasinya" ket="Buka salah satu untuk melihat semua paket, harga, dan garansinya.">
      <ProdukBrowser key={`${kategori}|${q}`} brands={brands} awal={{ q, kategori }} />
    </Kepala>
  );
}
