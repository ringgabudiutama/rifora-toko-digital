"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { aiReply, type Jawaban } from "@/lib/ai-reply";
import type { AiKnowledge, Brand } from "@/lib/types";

type Msg = { who: "bot" | "user" } & Jawaban;

export function ChatWidget({ brands, knowledge, awal = "" }: { brands: Brand[]; knowledge: AiKnowledge[]; awal?: string }) {
  const [isi, setIsi] = useState<Msg[]>(() => [
    { who: "bot", teks: "Halo, mau cari aplikasi apa? Sebut namanya, nanti aku kasih daftar harganya." },
    ...(awal ? [{ who: "user" as const, teks: awal }, { who: "bot" as const, ...aiReply(awal, brands, knowledge) }] : []),
  ]);
  const [input, setInput] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const contoh = [brands[0] && `Harga ${brands[0].name}`, "Paket paling murah", "Cara pesan", "Garansinya bagaimana?"].filter(Boolean) as string[];

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" });
  }, [isi]);

  function kirim(teks: string) {
    const t = teks.trim();
    if (!t) return;
    setInput("");
    setIsi((m) => [...m, { who: "user", teks: t }, { who: "bot", ...aiReply(t, brands, knowledge) }]);
  }

  return (
    <div className="mx-auto flex h-[600px] max-h-[75vh] max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-soft">
      <div ref={ref} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-5 sm:p-7">
        {isi.map((m, i) => (
          <div key={i} className={`w-fit max-w-[85%] whitespace-pre-line rounded-2xl px-5 py-3.5 leading-relaxed ${m.who === "bot" ? "rounded-tl-md bg-bg" : "ml-auto rounded-tr-md bg-primary text-white"}`}>
            {m.teks}
            {m.brand && <Link href={`/produk/${m.brand.slug}`} className="mt-2 block font-bold text-primary underline underline-offset-4">Lihat paket {m.brand.nama}</Link>}
          </div>
        ))}
      </div>
      <div className="border-t p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap gap-2">{contoh.map((c) => <button key={c} type="button" onClick={() => kirim(c)} className="rounded-lg bg-primary-light px-3.5 py-2 text-sm font-semibold text-primary-dark transition hover:bg-primary hover:text-white">{c}</button>)}</div>
        <form onSubmit={(e) => { e.preventDefault(); kirim(input); }} className="flex gap-2.5"><input aria-label="Tulis pertanyaan" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Tulis pertanyaanmu" className="isian" /><button className="btn-ungu" aria-label="Kirim"><Send size={18} /></button></form>
      </div>
    </div>
  );
}
