import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LogoProduk } from "@/components/LogoProduk";
import { formatRupiah } from "@/lib/format";
import type { Brand } from "@/lib/types";

const LABEL: Record<string, string> = { "BEST SELLER": "Paling laris", HOT: "Banyak dicari", NEW: "Baru" };

export function BrandCard({ brand }: { brand: Brand }) {
  const murah = brand.packages.length ? Math.min(...brand.packages.map((p) => p.price)) : null;
  return (
    <Link href={`/produk/${brand.slug}`} className="group flex flex-col rounded-[20px] border bg-white p-4 shadow-card sm:p-5 transition hover:-translate-y-1 hover:border-primary hover:shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <LogoProduk src={brand.logoUrl} nama={brand.name} ukuran={64} className="h-16 w-16 rounded-[18px] ring-1 ring-line" />
        {brand.badge && <span className="hidden rounded-md bg-primary-light px-2.5 sm:block py-1 text-xs font-bold text-primary-dark">{LABEL[brand.badge] ?? brand.badge}</span>}
      </div>
      <h3 className="mt-4 text-lg font-bold leading-tight sm:text-xl">{brand.name}</h3>
      <p className="text-sm text-muted">{brand.category}</p>
      <div className="mt-5 flex items-end justify-between border-t pt-4">
        <p className="text-sm leading-tight text-muted">{murah === null ? "Paket belum tersedia" : <>{brand.packages.length > 1 ? "Mulai" : "Harga"}<b className="block text-lg font-extrabold tracking-[-0.03em] text-ink">{formatRupiah(murah)}</b></>}</p>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white"><ChevronRight size={19} /></span>
      </div>
    </Link>
  );
}
