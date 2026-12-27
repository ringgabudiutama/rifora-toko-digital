import { Minus, Plus } from "lucide-react";

export function Jumlah({ nilai, ubah, nama }: { nilai: number; ubah: (n: number) => void; nama: string }) {
  const tombol = "grid h-10 w-10 place-items-center rounded-[10px] text-primary transition hover:bg-primary-light disabled:opacity-35";
  return (
    <div className="flex items-center rounded-xl border bg-white">
      <button type="button" onClick={() => ubah(nilai - 1)} disabled={nilai <= 1} aria-label={`Kurangi ${nama}`} className={tombol}><Minus size={16} /></button>
      <span aria-live="polite" className="w-7 text-center font-bold tabular-nums">{nilai}</span>
      <button type="button" onClick={() => ubah(nilai + 1)} disabled={nilai >= 20} aria-label={`Tambah ${nama}`} className={tombol}><Plus size={16} /></button>
    </div>
  );
}
