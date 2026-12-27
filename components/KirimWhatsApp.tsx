"use client";

import { useEffect, useRef } from "react";
import { MessageCircle, X } from "lucide-react";
import type { AdminNumber } from "@/lib/types";
import { buildWaLink } from "@/lib/whatsapp";

/** Menampilkan isi pesan sebelum dibuka di WhatsApp, supaya pembeli tahu persis apa yang dikirim. */
export function KirimWhatsApp({ buka, tutup, admins, pesan, terkirim }: { buka: boolean; tutup: () => void; admins: AdminNumber[]; pesan: string; terkirim?: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (buka && !d?.open) d?.showModal();
    if (!buka && d?.open) d.close();
  }, [buka]);

  return (
    <dialog ref={ref} onClose={tutup} onClick={(e) => e.target === ref.current && tutup()} className="m-auto w-[min(520px,100%-32px)] rounded-3xl p-0 text-ink shadow-soft backdrop:bg-malam/70 backdrop:backdrop-blur-sm">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4"><h2 className="text-2xl font-extrabold">Kirim pesanan</h2><button type="button" onClick={tutup} aria-label="Tutup" className="-mr-2 -mt-1 grid h-10 w-10 place-items-center rounded-xl hover:bg-bg"><X size={20} /></button></div>
        <p className="mt-1 text-muted">Ini pesan yang akan kamu kirim. Pilih admin untuk membukanya di WhatsApp.</p>
        <pre className="my-5 max-h-60 overflow-auto whitespace-pre-wrap rounded-2xl bg-[#e7f6ec] p-4 font-body text-[15px] leading-relaxed">{pesan.replaceAll("*", "")}</pre>
        {admins.length === 0 && <p className="rounded-xl bg-bg p-4">Nomor admin belum diatur. Coba lagi nanti.</p>}
        <div className="grid gap-2.5">{admins.map((a) => <a key={a.id} href={buildWaLink(a.phone, pesan)} target="_blank" rel="noopener noreferrer" onClick={() => { tutup(); terkirim?.(); }} className="btn bg-[#0f7a3d] text-white hover:bg-[#0b6331]"><MessageCircle size={18} /> Kirim ke {a.name}</a>)}</div>
      </div>
    </dialog>
  );
}
