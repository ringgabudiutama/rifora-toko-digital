"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageCircle, Trash2 } from "lucide-react";
import { Jumlah } from "@/components/Jumlah";
import { KirimWhatsApp } from "@/components/KirimWhatsApp";
import { LogoProduk } from "@/components/LogoProduk";
import { useCart } from "@/lib/cart-context";
import { formatRupiah } from "@/lib/format";
import type { AdminNumber } from "@/lib/types";
import { hitungTotal, pesanOrder } from "@/lib/whatsapp";

type Paket = { id: string; nama: string; harga: number; garansi: string; brand: string; slug: string; logo: string };

export function CartView({ admins, storeName, paket }: { admins: AdminNumber[]; storeName: string; paket: Paket[] }) {
  const { items, siap, setQty, removeItem, clear } = useCart();
  const [nama, setNama] = useState("");
  const [catatan, setCatatan] = useState("");
  const [buka, setBuka] = useState(false);
  const [sudah, setSudah] = useState(false);

  // Paket yang sudah dihapus dari toko tidak ikut ditampilkan.
  const isi = items.flatMap((i) => paket.filter((p) => p.id === i.packageId).map((p) => ({ ...p, qty: i.qty })));
  const baris = isi.map((i) => ({ brand: i.brand, paket: i.nama, harga: i.harga, qty: i.qty }));

  if (!siap) return <div className="h-64 animate-pulse rounded-3xl bg-white shadow-soft" />;
  if (!isi.length)
    return <div className="rounded-3xl bg-white p-10 text-center shadow-soft"><h2 className="text-2xl font-extrabold">Keranjangmu masih kosong</h2><p className="mb-6 mt-1 text-muted">Pilih aplikasi dulu, lalu masukkan paketnya ke sini.</p><Link href="/produk" className="btn-ungu">Lihat produk</Link></div>;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <section className="h-fit rounded-3xl bg-white px-5 py-2 shadow-soft sm:px-8">
        <ul className="divide-y">{isi.map((i) => (
          <li key={i.id} className="flex flex-wrap items-center gap-4 py-5">
            <LogoProduk src={i.logo} nama={i.brand} ukuran={64} className="h-16 w-16 rounded-[18px] ring-1 ring-line" />
            <div className="min-w-0 flex-1 basis-44"><Link href={`/produk/${i.slug}`} className="text-lg font-bold hover:text-primary">{i.brand}</Link><p className="text-sm leading-snug text-muted">{i.nama}</p><p className="mt-1 text-sm font-semibold">{formatRupiah(i.harga)}</p></div>
            <Jumlah nilai={i.qty} ubah={(n) => setQty(i.id, n)} nama={i.nama} />
            <b className="ml-auto min-w-24 text-right text-lg font-extrabold tracking-[-0.03em]">{formatRupiah(i.harga * i.qty)}</b>
            <button type="button" onClick={() => removeItem(i.id)} aria-label={`Hapus ${i.brand}, ${i.nama}`} className="grid h-10 w-10 place-items-center rounded-xl text-muted transition hover:bg-[#ffece7] hover:text-[#b9311a]"><Trash2 size={18} /></button>
          </li>
        ))}</ul>
      </section>
      <aside className="h-fit rounded-3xl bg-white p-6 shadow-soft lg:sticky lg:top-28">
        <h2 className="text-xl font-extrabold">Data pemesan</h2>
        <label className="mt-4 block text-sm font-semibold">Nama<input value={nama} onChange={(e) => setNama(e.target.value)} maxLength={60} autoComplete="name" className="isian mt-1.5 font-normal" /></label>
        <label className="mt-4 block text-sm font-semibold">Catatan (boleh dikosongkan)<textarea value={catatan} onChange={(e) => setCatatan(e.target.value)} maxLength={200} rows={2} className="isian mt-1.5 font-normal" /></label>
        <div className="my-5 flex items-end justify-between border-t pt-5"><span className="font-semibold">Total</span><b className="text-3xl font-extrabold tracking-[-0.04em]">{formatRupiah(hitungTotal(baris))}</b></div>
        <button type="button" onClick={() => setBuka(true)} className="btn-utama w-full !py-3.5"><MessageCircle size={18} /> Periksa dan kirim pesanan</button>
        <div aria-live="polite">{sudah && <div className="mt-4 rounded-xl bg-[#e7f6ec] p-4 text-sm leading-relaxed text-[#0b5e32]"><b className="block">WhatsApp sudah dibuka di tab baru.</b>Kalau pesannya sudah terkirim, keranjang ini bisa dikosongkan.<button type="button" onClick={() => { clear(); setSudah(false); }} className="mt-2 block font-bold underline underline-offset-4">Kosongkan keranjang</button></div>}</div>
      </aside>
      <KirimWhatsApp buka={buka} tutup={() => setBuka(false)} terkirim={() => setSudah(true)} admins={admins} pesan={pesanOrder({ storeName, baris, nama, catatan })} />
    </div>
  );
}
