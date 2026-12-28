"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, MessagesSquare, Search, ShieldCheck, ShoppingCart, MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart-context";

const MENU = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/produk", label: "Produk", icon: LayoutGrid },
  { href: "/ai", label: "Tanya asisten", icon: MessagesSquare },
];
const INFO = [
  { ikon: ShieldCheck, isi: "Garansi tertulis di tiap paket" },
  { ikon: MessageCircle, isi: "Pesanan dikirim lewat WhatsApp" },
  { ikon: MessagesSquare, isi: "Asisten bisa ditanya kapan saja" },
];

export function Navigasi({ nama, logoUrl }: { nama: string; logoUrl: string }) {
  const path = usePathname();
  const { count } = useCart();
  const aktif = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <>
      <div className="hidden bg-malam text-sm font-medium text-white lg:block">
        <ul className="wadah flex justify-around py-2.5">{INFO.map(({ ikon: Ikon, isi }) => <li key={isi} className="flex items-center gap-2.5"><Ikon size={17} className="text-[#ff8a86]" /> {isi}</li>)}</ul>
      </div>
      <header className="z-40 bg-white md:sticky md:top-0 md:shadow-[0_1px_0_#ebe4e3]">
        <div className="wadah flex h-[72px] items-center gap-6 lg:h-20 xl:gap-10">
          <Link href="/" aria-label="Beranda" className="mr-auto shrink-0 lg:mr-0"><Logo nama={nama} logoUrl={logoUrl} /></Link>
          <nav className="hidden flex-1 justify-center gap-6 whitespace-nowrap md:flex xl:gap-9">
            {[...MENU, { href: "/#cara-pesan", label: "Cara pesan" }].map((m) => {
              const a = !m.href.includes("#") && aktif(m.href);
              return <Link key={m.href} href={m.href} aria-current={a ? "page" : undefined} className={`border-b-2 py-1.5 text-[15px] font-semibold transition hover:text-primary ${a ? "!border-primary text-primary" : "!border-transparent"}`}>{m.label}</Link>;
            })}
          </nav>
          <form action="/produk" className="cari hidden w-[190px] lg:flex xl:w-[280px]"><Search size={18} className="absolute left-4" /><input name="q" aria-label="Cari aplikasi" placeholder="Cari aplikasi" /></form>
          <Link href="/keranjang" aria-label={`Keranjang, ${count} paket`} className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full transition hover:bg-bg"><ShoppingCart size={24} /><b className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] text-white">{count}</b></Link>
        </div>
      </header>
      <nav aria-label="Menu bawah" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t bg-white pb-[max(6px,env(safe-area-inset-bottom))] pt-1.5 md:hidden">
        {MENU.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-current={aktif(href) ? "page" : undefined} className={`flex flex-col items-center gap-0.5 py-1 text-xs ${aktif(href) ? "font-bold text-primary" : "font-medium text-muted"}`}>
            <span className={`grid h-8 w-14 place-items-center rounded-full ${aktif(href) ? "bg-primary-light" : ""}`}><Icon size={20} /></span>{label}
          </Link>
        ))}
      </nav>
    </>
  );
}
