import { LogoProduk } from "@/components/LogoProduk";

export function Logo({ nama, logoUrl, terang = false }: { nama: string; logoUrl?: string; terang?: boolean }) {
  const [depan, ...sisa] = nama.split(" ");
  return (
    <span className={`flex items-center gap-2.5 text-[1.3rem] font-extrabold tracking-[-0.04em] ${terang ? "text-white" : "text-ink"}`}>
      {logoUrl ? (
        <LogoProduk src={logoUrl} nama={nama} ukuran={36} utama className="h-9 w-9 rounded-[11px]" />
      ) : (
        <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br from-primary to-coral text-lg text-white">{depan[0]}</span>
      )}
      <span>{depan}<span className="hidden font-semibold opacity-70 sm:inline"> {sisa.join(" ")}</span></span>
    </span>
  );
}
