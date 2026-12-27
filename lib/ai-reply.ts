import { formatRupiah } from "./format";
import type { AiKnowledge, Brand } from "./types";

export type Jawaban = { teks: string; brand?: { nama: string; slug: string } };

/** Menjawab dari daftar harga dan catatan toko. Tidak menebak kalau jawabannya tidak ada. */
export function aiReply(question: string, brands: Brand[], knowledge: AiKnowledge[]): Jawaban {
  const q = question.toLowerCase();
  const catatan = (kata: string) => knowledge.find((k) => k.topic.toLowerCase().includes(kata))?.content;
  const ada = (...kata: string[]) => kata.some((k) => q.includes(k));

  const brand = brands.find((b) => q.includes(b.name.toLowerCase()) || q.includes(b.name.toLowerCase().split(" ")[0]));
  if (brand?.packages.length) {
    const murah = [...brand.packages].sort((a, b) => a.price - b.price);
    return {
      teks: `${brand.name} punya ${brand.packages.length} paket:\n${murah.slice(0, 5).map((p) => `${p.name}, ${formatRupiah(p.price)}`).join("\n")}`,
      brand: { nama: brand.name, slug: brand.slug },
    };
  }
  if (ada("murah", "hemat")) {
    const [p] = brands.flatMap((b) => b.packages.map((x) => ({ ...x, brand: b }))).sort((a, b) => a.price - b.price);
    if (p) return { teks: `Yang paling hemat ${p.brand.name}, ${p.name}, harganya ${formatRupiah(p.price)}.`, brand: { nama: p.brand.name, slug: p.brand.slug } };
  }
  if (ada("cara", "order", "beli", "pesan")) return { teks: catatan("cara order") ?? "Pilih aplikasi, pilih paketnya, lalu tekan Pesan lewat WhatsApp. Rincian dan totalnya sudah terisi." };
  if (ada("garansi")) return { teks: catatan("garansi") ?? "Lama garansi tertulis di setiap paket." };
  if (ada("jam", "operasional", "buka")) return { teks: catatan("jam") ?? "Jam layanan bisa kamu tanyakan langsung ke admin." };
  if (ada("harga", "berapa", "produk", "aplikasi", "apa saja")) return { teks: `Aplikasi yang tersedia: ${brands.map((b) => b.name).join(", ")}. Sebut salah satu untuk melihat harganya.` };

  const lain = knowledge.find((k) => q.includes(k.topic.toLowerCase()));
  return { teks: lain?.content ?? "Aku belum punya jawabannya. Coba sebut nama aplikasinya, atau tanya langsung ke admin." };
}
