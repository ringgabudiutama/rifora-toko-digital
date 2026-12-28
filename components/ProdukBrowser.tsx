"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { BrandCard } from "@/components/BrandCard";
import type { Brand } from "@/lib/types";

const murah = (b: Brand) => Math.min(...b.packages.map((p) => p.price), Infinity);

export function ProdukBrowser({ brands, awal }: { brands: Brand[]; awal: { q: string; kategori: string } }) {
  const kategori = [...new Set(brands.map((b) => b.category))].filter(Boolean);
  const [q, setQ] = useState(awal.q);
  const [pilih, setPilih] = useState(kategori.includes(awal.kategori) ? awal.kategori : "");
  const [urut, setUrut] = useState("");

  const kata = q.trim().toLowerCase();
  const hasil = brands
    .filter((b) => (!pilih || b.category === pilih) && (!kata || `${b.name} ${b.category} ${b.description} ${b.packages.map((p) => p.name).join(" ")}`.toLowerCase().includes(kata)))
    .sort((a, b) => (urut === "murah" ? murah(a) - murah(b) : urut === "nama" ? a.name.localeCompare(b.name) : 0));

  return (
    <>
      <div className="rounded-[22px] bg-white p-4 shadow-soft sm:p-5">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <label className="relative flex-1"><span className="sr-only">Cari aplikasi</span><Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari aplikasi atau paket" className="isian !pl-12" /></label>
          <select aria-label="Urutkan" value={urut} onChange={(e) => setUrut(e.target.value)} className="isian sm:w-52"><option value="">Urutan toko</option><option value="murah">Harga terendah</option><option value="nama">Nama A sampai Z</option></select>
        </div>
        <div className="mt-3.5 flex flex-wrap gap-2">{["", ...kategori].map((k) => <button key={k} type="button" aria-pressed={pilih === k} onClick={() => setPilih(k)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${pilih === k ? "bg-primary text-white" : "bg-bg hover:bg-primary-light"}`}>{k || "Semua"}</button>)}</div>
      </div>
      <p className="mb-5 mt-8 text-muted" aria-live="polite">{hasil.length} aplikasi</p>
      {hasil.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5 2xl:grid-cols-5">{hasil.map((b) => <BrandCard key={b.id} brand={b} />)}</div>
      ) : (
        <div className="rounded-[20px] border bg-white p-10 text-center"><p className="text-xl font-bold">Aplikasinya belum ada</p><p className="mb-5 mt-1 text-muted">Coba kata lain, atau lihat semua aplikasi.</p><button type="button" onClick={() => { setQ(""); setPilih(""); }} className="btn-ungu">Lihat semua</button></div>
      )}
    </>
  );
}
