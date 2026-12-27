"use client";

import Image from "next/image";
import { useState } from "react";
import { ikonHuruf } from "@/lib/format";

/** Logo produk dari penyimpanan foto dikecilkan otomatis. Kalau fotonya hilang, diganti huruf depan. */
export function LogoProduk({ src, nama, ukuran, className = "", utama = false }: { src: string; nama: string; ukuran: number; className?: string; utama?: boolean }) {
  const [rusak, setRusak] = useState(false);
  const alamat = rusak || !src ? ikonHuruf(nama) : src;
  return <Image src={alamat} alt="" width={ukuran} height={ukuran} priority={utama} unoptimized={!alamat.includes(".public.blob.vercel-storage.com")} onError={() => setRusak(true)} className={`bg-white object-cover ${className}`} />;
}
