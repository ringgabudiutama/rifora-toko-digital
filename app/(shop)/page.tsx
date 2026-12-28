import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, ListChecks, MessageCircle, MessagesSquare, Search, ShoppingCart } from "lucide-react";
import { BrandCard } from "@/components/BrandCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Sorotan } from "@/components/Sorotan";
import { getBrands, getFaqs, getPromos, getSettings } from "@/lib/data";
import { gambarKategori } from "@/lib/gambar-kategori";

const LANGKAH = [
  { ikon: ListChecks, judul: "Bandingkan paketnya", isi: "Harga dan garansi tertulis di setiap paket." },
  { ikon: ShoppingCart, judul: "Masukkan ke keranjang", isi: "Bisa beberapa aplikasi, totalnya langsung terhitung." },
  { ikon: MessageCircle, judul: "Kirim ke admin", isi: "Pesannya sudah jadi, tinggal kirim di WhatsApp." },
];

function Judul({ judul, ke, tautan }: { judul: string; ke?: string; tautan?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="judul">{judul}</h2>
      {ke && <Link href={ke} className="flex shrink-0 items-center gap-1.5 text-[15px] font-semibold hover:text-primary">{tautan} <ArrowRight size={17} /></Link>}
    </div>
  );
}

export default async function HomePage() {
  const [brands, promos, faqs, settings] = await Promise.all([getBrands({ activeOnly: true }), getPromos({ activeOnly: true }), getFaqs(), getSettings()]);
  const kategori = [...new Set(brands.map((b) => b.category))].filter(Boolean);
  const nilai = (b: (typeof brands)[number]) => (b.packages.length ? 2 : 0) + (b.badge ? 1 : 0);
  const pilihan = [...brands].sort((a, b) => nilai(b) - nilai(a)).slice(0, 8);

  return (
    <>
      <form action="/produk" className="wadah pb-4 lg:hidden"><div className="cari"><Search size={18} className="absolute left-4" /><input name="q" aria-label="Cari aplikasi" placeholder="Cari aplikasi" /></div></form>
      <Sorotan />

      {kategori.length > 0 && (
        <section className="wadah pt-12 lg:pt-16">
          <Judul judul="Pilih menurut kategori" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(170px,1fr))] lg:gap-4">
            {kategori.map((k) => (
              <Link key={k} href={`/produk?kategori=${encodeURIComponent(k)}`} className="group flex flex-col rounded-[20px] bg-bg p-3 transition hover:-translate-y-1 hover:shadow-soft">
                <Image src={gambarKategori(k)} alt="" width={512} height={416} sizes="(min-width: 1024px) 200px, 45vw" className="w-full transition duration-300 group-hover:scale-105" />
                <span className="mt-auto flex items-center justify-between gap-2 px-1.5 pb-1 pt-2 text-[15px] font-semibold leading-tight">{k}<span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-malam text-white transition group-hover:bg-primary"><ChevronRight size={17} /></span></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="wadah pt-12 lg:pt-16">
        <Judul judul="Yang sering dipilih" ke="/produk" tautan="Lihat semua" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">{pilihan.map((b) => <BrandCard key={b.id} brand={b} />)}</div>
      </section>

      {promos.length > 0 && (
        <section className="wadah space-y-4 pt-12 lg:pt-16">
          {promos.map((p) => (
            <div key={p.id} className="gelombang relative isolate overflow-hidden rounded-[24px] p-7 pb-52 sm:p-12 sm:pb-12">
              <Image src="/gambar/promo.webp" alt="" width={900} height={640} sizes="420px" className="absolute -bottom-2 right-1/2 -z-10 w-[290px] translate-x-1/2 sm:bottom-auto sm:right-[5%] sm:top-1/2 sm:w-[min(40%,400px)] sm:-translate-y-1/2 sm:translate-x-0" />
              <div className="sm:max-w-[50%]"><h2 className="text-3xl font-bold leading-tight sm:text-[2.6rem]">{p.title}</h2>{p.desc && <p className="mt-2 font-medium sm:text-lg">{p.desc}</p>}<Link href="/produk" className="btn-hitam mt-6">Lihat produk <ArrowRight size={18} /></Link></div>
            </div>
          ))}
        </section>
      )}

      <section id="cara-pesan" className="wadah pt-12 lg:pt-16">
        <Judul judul="Pesan dalam tiga langkah" />
        <ol className="grid gap-6 rounded-[24px] border p-6 md:grid-cols-3 md:gap-0 md:divide-x md:px-0 md:py-8">
          {LANGKAH.map(({ ikon: Ikon, judul, isi }) => <li key={judul} className="flex gap-4 md:px-7"><Ikon size={32} strokeWidth={1.8} className="mt-0.5 shrink-0 text-primary" /><div><b className="font-semibold">{judul}</b><p className="mt-0.5 text-[15px] leading-relaxed text-muted">{isi}</p></div></li>)}
        </ol>
      </section>

      {faqs.length > 0 && <section className="wadah pt-12 lg:pt-16"><Judul judul="Sering ditanyakan" /><FaqAccordion faqs={faqs} /></section>}

      <section className="wadah py-12 lg:py-16">
        <div className="flex flex-col gap-6 rounded-[24px] bg-malam p-7 text-white lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-9">
          <div className="flex items-center gap-5"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-primary"><MessagesSquare size={26} /></span><div><h2 className="text-xl font-bold sm:text-2xl">Bingung pilih yang mana?</h2><p className="mt-0.5 text-[#cfc7c8]">Tanya asisten {settings.storeName}, jawabannya dari daftar harga toko.</p></div></div>
          <form action="/ai" className="flex w-full rounded-full bg-white p-1.5 focus-within:ring-4 focus-within:ring-white/30 lg:max-w-[470px]"><input name="q" required maxLength={200} aria-label="Pertanyaan untuk asisten" placeholder="Misalnya: paket paling murah" className="min-w-0 flex-1 rounded-full bg-transparent px-5 text-[15px] text-ink placeholder:text-[#6e6566] focus:outline-none" /><button className="btn-utama">Tanya</button></form>
        </div>
      </section>
    </>
  );
}
