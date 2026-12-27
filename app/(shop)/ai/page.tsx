import type { Metadata } from "next";
import { ChatWidget } from "@/components/ChatWidget";
import { Kepala } from "@/components/Kepala";
import { getAiKnowledge, getBrands } from "@/lib/data";

export const metadata: Metadata = { title: "Tanya asisten" };

export default async function AiPage() {
  const [brands, knowledge] = await Promise.all([getBrands({ activeOnly: true }), getAiKnowledge()]);
  return <Kepala judul="Tanya asisten" ket="Jawabannya diambil dari daftar harga dan catatan toko, jadi angkanya selalu sama dengan halaman produk."><ChatWidget brands={brands} knowledge={knowledge} /></Kepala>;
}
