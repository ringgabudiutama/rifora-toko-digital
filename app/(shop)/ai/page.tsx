import type { Metadata } from "next";
import { ChatWidget } from "@/components/ChatWidget";
import { Kepala } from "@/components/Kepala";
import { getAiKnowledge, getBrands } from "@/lib/data";

export const metadata: Metadata = { title: "Tanya asisten" };

export default async function AiPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").trim().slice(0, 200);
  const [brands, knowledge] = await Promise.all([getBrands({ activeOnly: true }), getAiKnowledge()]);
  return <Kepala judul="Tanya asisten" ket="Jawabannya diambil dari daftar harga dan catatan toko, jadi angkanya selalu sama dengan halaman produk."><ChatWidget key={q} awal={q} brands={brands} knowledge={knowledge} /></Kepala>;
}
