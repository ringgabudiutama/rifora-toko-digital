/* eslint-disable @next/next/no-img-element */
import { LogoProduk } from "@/components/LogoProduk";

export function Logo({ nama, logoUrl, terang = false }: { nama: string; logoUrl?: string; terang?: boolean }) {
  const [depan, ...sisa] = nama.split(" ");
  return (
    <span className={`flex items-center gap-2.5 text-[1.3rem] font-bold tracking-[-0.03em] ${terang ? "text-white" : "text-ink"}`}>
      {logoUrl ? <LogoProduk src={logoUrl} nama={nama} ukuran={40} utama className="h-10 w-10 rounded-[11px]" /> : <img src="/logo.svg" alt="" width={42} height={42} className="h-[42px] w-[42px]" />}
      <span>{depan}<span className={terang ? "text-[#ff8a86]" : "text-primary"}> {sisa.join(" ")}</span></span>
    </span>
  );
}
