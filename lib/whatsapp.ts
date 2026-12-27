import { formatRupiah } from "./format";

/** Mengubah nomor Indonesia ("0822...", "+62822...") menjadi 62xxx untuk tautan wa.me. */
export function toWaNumber(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("62")) return digits;
  return "62" + digits.replace(/^0/, "");
}

export type Baris = { brand: string; paket: string; harga: number; qty: number };

export const hitungTotal = (baris: Baris[]) => baris.reduce((s, b) => s + b.harga * b.qty, 0);

export function pesanOrder(o: { storeName: string; baris: Baris[]; nama?: string; catatan?: string }) {
  return [
    `Halo Admin ${o.storeName}, saya mau pesan:`,
    "",
    ...o.baris.map((b, i) => `${i + 1}. *${b.brand}*, ${b.paket}\n   ${b.qty} x ${formatRupiah(b.harga)} = ${formatRupiah(b.harga * b.qty)}`),
    "",
    `*Total ${formatRupiah(hitungTotal(o.baris))}*`,
    ...(o.nama?.trim() ? [`Nama: ${o.nama.trim()}`] : []),
    ...(o.catatan?.trim() ? [`Catatan: ${o.catatan.trim()}`] : []),
    "",
    "Mohon info cara bayarnya. Terima kasih.",
  ].join("\n");
}

export const buildWaLink = (phone: string, message: string) => `https://wa.me/${toWaNumber(phone)}?text=${encodeURIComponent(message)}`;
