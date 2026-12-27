"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, MessagesSquare, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart-context";

const MENU = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/produk", label: "Produk", icon: LayoutGrid },
  { href: "/ai", label: "Tanya asisten", icon: MessagesSquare },
];

export function Navigasi({ nama, logoUrl }: { nama: string; logoUrl: string }) {
  const path = usePathname();
  const { count } = useCart();
  const aktif = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <>
      <header className="sticky top-3 z-40 h-0 sm:top-5">
        <div className="mx-auto flex h-[60px] w-[min(1200px,100%-24px)] items-center justify-between rounded-2xl border border-white bg-white/90 pl-3 pr-2 shadow-soft backdrop-blur-lg sm:h-[68px] sm:w-[min(1200px,100%-48px)] sm:pl-5 sm:pr-3">
          <Link href="/" aria-label="Beranda"><Logo nama={nama} logoUrl={logoUrl} /></Link>
          <nav className="hidden gap-8 md:flex">
            {MENU.map((m) => <Link key={m.href} href={m.href} aria-current={aktif(m.href) ? "page" : undefined} className={`text-[15px] font-semibold transition hover:text-primary ${aktif(m.href) ? "text-primary" : ""}`}>{m.label}</Link>)}
            <Link href="/#cara-pesan" className="text-[15px] font-semibold transition hover:text-primary">Cara pesan</Link>
          </nav>
          <Link href="/keranjang" className="btn-ungu !px-4 !py-2.5" aria-label={`Keranjang, ${count} paket`}><ShoppingBag size={18} /><span className="hidden sm:inline">Keranjang</span>{count > 0 && <b className="grid h-6 min-w-6 place-items-center rounded-full bg-white px-1.5 text-xs text-primary">{count}</b>}</Link>
        </div>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        {MENU.map(({ href, label, icon: Icon }) => <Link key={href} href={href} aria-current={aktif(href) ? "page" : undefined} className={`flex flex-col items-center gap-1 py-2.5 text-xs font-semibold ${aktif(href) ? "text-primary" : "text-muted"}`}><Icon size={20} />{label}</Link>)}
      </nav>
    </>
  );
}
