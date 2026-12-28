import Link from "next/link";
import { KeyRound } from "lucide-react";
import { masukCoba } from "@/app/admin/login/actions";
import { Logo } from "@/components/Logo";

export function Kaki({ nama, logoUrl, kategori }: { nama: string; logoUrl: string; kategori: string[] }) {
  return (
    <footer className="bg-malam pb-24 text-[15px] text-[#cfc7c8] md:pb-0">
      <div className="wadah grid gap-9 pb-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1.3fr]">
        <div><Logo nama={nama} logoUrl={logoUrl} terang /><p className="mt-4 max-w-[34ch] leading-relaxed">Bandingkan harga dan garansi tiap paket, lalu kirim pesanan lengkap ke admin.</p></div>
        <div><p className="mb-3 font-bold text-white">Halaman</p><ul>{[["/", "Beranda"], ["/produk", "Produk"], ["/keranjang", "Keranjang"], ["/ai", "Tanya asisten"]].map(([h, l]) => <li key={h}><Link href={h} className="block py-1.5 hover:text-white">{l}</Link></li>)}</ul></div>
        <div><p className="mb-3 font-bold text-white">Kategori</p><ul>{kategori.slice(0, 5).map((k) => <li key={k}><Link href={`/produk?kategori=${encodeURIComponent(k)}`} className="block py-1.5 hover:text-white">{k}</Link></li>)}</ul></div>
        <div><p className="mb-3 font-bold text-white">Lihat sisi pengelola</p><p className="mb-4 leading-relaxed">Buka halaman admin tanpa password. Perubahan tidak akan tersimpan.</p><form action={masukCoba}><button className="btn-utama"><KeyRound size={17} /> Coba sebagai admin</button></form></div>
      </div>
      <div className="border-t border-white/15"><div className="wadah flex flex-wrap justify-between gap-3 py-5 text-sm"><p>Dibuat oleh <a href="https://github.com/ringgabudiutama" target="_blank" rel="noreferrer" className="font-bold text-white underline underline-offset-4">Ringga Budi Utama</a>. Nama dan logo aplikasi milik pemiliknya masing-masing.</p><Link href="/admin/login" className="hover:text-white">Masuk admin</Link></div></div>
    </footer>
  );
}
