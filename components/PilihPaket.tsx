"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, MessageCircle, ShieldCheck, ShoppingBag } from "lucide-react";
import { Jumlah } from "@/components/Jumlah";
import { KirimWhatsApp } from "@/components/KirimWhatsApp";
import { useCart } from "@/lib/cart-context";
import { formatRupiah } from "@/lib/format";
import type { AdminNumber, Brand } from "@/lib/types";
import { pesanOrder } from "@/lib/whatsapp";

export function PilihPaket({ brand, admins, storeName }: { brand: Brand; admins: AdminNumber[]; storeName: string }) {
  const { addItem } = useCart();
  const [id, setId] = useState(brand.packages[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [masuk, setMasuk] = useState("");
  const [buka, setBuka] = useState(false);
  const paket = brand.packages.find((p) => p.id === id);

  if (!paket) return <div className="rounded-3xl bg-white p-8 shadow-soft"><h2 className="text-2xl font-extrabold">Paketnya belum tersedia</h2><p className="mt-1 text-muted">Aplikasi ini belum punya paket yang bisa dipesan.</p></div>;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <fieldset className="rounded-3xl bg-white p-5 shadow-soft sm:p-8">
        <legend className="sr-only">Pilih paket</legend>
        <h2 className="mb-5 text-2xl font-extrabold">Pilih paket</h2>
        <div className="grid gap-3">
          {brand.packages.map((p) => (
            <label key={p.id} className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition hover:border-[#b9b0fa] has-[:checked]:border-primary has-[:checked]:bg-[#f6f4ff] sm:p-5">
              <input type="radio" name="paket" checked={id === p.id} onChange={() => { setId(p.id); setMasuk(""); }} className="h-5 w-5 shrink-0 accent-primary" />
              <span className="min-w-0 flex-1"><b className="block leading-snug">{p.name}</b><span className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">{p.warranty && <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-mint" /> {/tanpa/i.test(p.warranty) ? p.warranty : `Garansi ${p.warranty.toLowerCase()}`}</span>}{p.note && <span>{p.note}</span>}</span></span>
              <b className="shrink-0 text-lg font-extrabold tracking-[-0.03em]">{formatRupiah(p.price)}</b>
            </label>
          ))}
        </div>
      </fieldset>
      <aside className="h-fit rounded-3xl bg-white p-6 shadow-soft lg:sticky lg:top-28">
        <p className="text-sm text-muted">Paket yang dipilih</p>
        <p className="mt-0.5 text-lg font-bold leading-snug">{paket.name}</p>
        <div className="my-5 flex items-center justify-between border-y py-4"><span className="font-semibold">Jumlah</span><Jumlah nilai={qty} ubah={setQty} nama={paket.name} /></div>
        <div className="mb-5 flex items-end justify-between"><span className="font-semibold">Total</span><b className="text-3xl font-extrabold tracking-[-0.04em]">{formatRupiah(paket.price * qty)}</b></div>
        <button type="button" onClick={() => { addItem({ packageId: paket.id, qty }); setMasuk(paket.id); }} className="btn-ungu w-full !py-3.5"><ShoppingBag size={18} /> Masukkan keranjang</button>
        <button type="button" onClick={() => setBuka(true)} className="btn-polos mt-2.5 w-full"><MessageCircle size={18} /> Pesan lewat WhatsApp</button>
        <div aria-live="polite">{masuk && <p className="mt-4 flex items-center gap-2 rounded-xl bg-[#e7f6ec] px-4 py-3 text-sm font-semibold text-[#0b5e32]"><Check size={17} /> Masuk keranjang. <Link href="/keranjang" className="ml-auto underline underline-offset-4">Buka</Link></p>}</div>
      </aside>
      <KirimWhatsApp buka={buka} tutup={() => setBuka(false)} admins={admins} pesan={pesanOrder({ storeName, baris: [{ brand: brand.name, paket: paket.name, harga: paket.price, qty }] })} />
    </div>
  );
}
