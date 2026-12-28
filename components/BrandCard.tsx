import Link from "next/link";
import { LogoProduk } from "@/components/LogoProduk";
import { formatRupiah } from "@/lib/format";
import type { Brand } from "@/lib/types";

const LABEL: Record<string, string> = { "BEST SELLER": "Paling laris", HOT: "Banyak dicari", NEW: "Baru" };

export function BrandCard({ brand }: { brand: Brand }) {
  const murah = brand.packages.length ? Math.min(...brand.packages.map((p) => p.price)) : null;
  return (
    <Link href={`/produk/${brand.slug}`} className="group flex flex-col overflow-hidden rounded-[20px] border bg-white transition hover:-translate-y-1 hover:shadow-soft">
      <div className="relative grid h-36 place-items-center bg-bg sm:h-48">
        {brand.badge && <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-white sm:text-xs">{LABEL[brand.badge] ?? brand.badge}</span>}
        <LogoProduk src={brand.logoUrl} nama={brand.name} ukuran={128} className="mt-5 h-20 w-20 rounded-[22px] shadow-[0_14px_26px_-12px_rgba(60,10,14,.45)] transition duration-300 group-hover:scale-105 sm:mt-3 sm:h-28 sm:w-28 sm:rounded-[30px]" />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-lg font-bold leading-tight">{brand.name}</h3>
        <p className="mt-0.5 text-sm text-muted">{brand.category}</p>
        <p className="mb-4 mt-2.5 text-sm text-muted">{murah === null ? "Paket belum tersedia" : <>{brand.packages.length > 1 && "Mulai "}<b className="text-lg font-bold tracking-[-0.02em] text-ink">{formatRupiah(murah)}</b></>}</p>
        <span className={`btn mt-auto !min-h-[42px] w-full !px-3 text-sm ${murah === null ? "border-[1.5px] border-line text-muted" : "bg-primary text-white group-hover:bg-primary-dark"}`}>{murah === null ? "Lihat detail" : "Pilih paket"}</span>
      </div>
    </Link>
  );
}
