import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ListChecks, MessageCircle, Search, ShoppingBag, Tag } from "lucide-react";
import { BrandCard } from "@/components/BrandCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LogoProduk } from "@/components/LogoProduk";
import { getBrands, getFaqs, getPromos, getSettings } from "@/lib/data";

const LANGKAH = [
  { ikon: ListChecks, judul: "Bandingkan paketnya", isi: "Harga, masa aktif, dan garansi tertulis jelas di setiap paket." },
  { ikon: ShoppingBag, judul: "Masukkan ke keranjang", isi: "Bisa beberapa aplikasi sekaligus. Totalnya langsung terhitung." },
  { ikon: MessageCircle, judul: "Kirim ke admin", isi: "Rincian pesanan sudah tertulis di WhatsApp, kamu tinggal menekan kirim." },
];

export default async function HomePage() {
  const [brands, promos, faqs, settings] = await Promise.all([getBrands({ activeOnly: true }), getPromos({ activeOnly: true }), getFaqs(), getSettings()]);
  const kategori = [...new Set(brands.map((b) => b.category))].filter(Boolean);
  const nilai = (b: (typeof brands)[number]) => (b.packages.length ? 2 : 0) + (b.badge ? 1 : 0);
  const pilihan = [...brands].sort((a, b) => nilai(b) - nilai(a)).slice(0, 8);
  const dinding = brands.length ? Array.from({ length: 40 }, (_, i) => brands[(i * 3 + Math.floor(i / 8)) % brands.length]) : [];

  return (
    <>
      <section className="relative isolate h-[730px] overflow-clip bg-malam text-white lg:h-[780px]">
        <div aria-hidden className="dinding absolute -right-24 -top-24 -z-20 grid w-[900px] grid-cols-8 gap-5 opacity-85 lg:-right-10 lg:-top-20 lg:w-[1080px]">
          {dinding.map((b, i) => <LogoProduk key={i} src={b.logoUrl} nama={b.name} ukuran={128} className={`aspect-square w-full rounded-[26%] ${i % 16 > 7 ? "translate-x-8" : ""}`} />)}
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(176deg,#140a48_0_40%,#2a17a0e6_54%,#4b3af080_72%,#ff6b4a99)] lg:bg-[radial-gradient(440px_520px_at_77%_62%,#ff6b4a8c,transparent_74%),linear-gradient(98deg,#140a48_0_32%,#24138ff2_44%,#4b3af0a6_62%,#c23fb58c_82%,#ff6b4a99)]" />
        <div className="wadah relative h-full">
          <h1 className="max-w-[640px] lg:max-w-[500px] xl:max-w-[640px] pt-28 text-[2.4rem] font-extrabold leading-[1.05] sm:text-[3.2rem] lg:pt-40 lg:text-[3.1rem] xl:text-[4rem]">Aplikasi premium, tinggal pilih paketnya</h1>
          <p className="mt-4 max-w-[29rem] leading-relaxed text-[#dcd8fb] lg:mt-6 lg:text-lg">Desain, AI, musik, dan film dalam satu tempat. Harga dan garansinya tertulis sebelum kamu pesan.</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8"><Link href="/produk" className="btn-utama !px-6 !py-3.5">Lihat produk</Link><Link href="/ai" className="btn-garis !px-6">Tanya asisten</Link></div>
          <Image src="/foto/orang.webp" alt="Dua orang memilih paket aplikasi lewat ponsel dan tablet" width={1278} height={1620} quality={90} sizes="(min-width: 1024px) 550px, 330px" priority className="absolute -bottom-3 right-1/2 h-[322px] w-auto max-w-none translate-x-1/2 drop-shadow-[0_0_44px_#ff9a6a66] lg:-bottom-6 lg:right-0 lg:h-[560px] xl:h-[670px] lg:translate-x-0" />
        </div>
      </section>

      <section className="wadah relative z-10 -mt-12 lg:-mt-14">
        <div className="rounded-[22px] bg-white p-4 shadow-soft sm:p-5">
          <form action="/produk" className="flex gap-2.5">
            <label className="relative flex-1"><span className="sr-only">Cari aplikasi</span><Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input name="q" placeholder="Cari aplikasi, misalnya Canva" className="isian !py-3.5 !pl-12" /></label>
            <button className="btn-ungu !px-5 sm:!px-8">Cari</button>
          </form>
          <div className="mt-3.5 flex flex-wrap gap-2">{kategori.map((k) => <Link key={k} href={`/produk?kategori=${encodeURIComponent(k)}`} className="rounded-lg bg-bg px-4 py-2 text-sm font-semibold transition hover:bg-primary hover:text-white">{k}</Link>)}</div>
        </div>
      </section>

      <section className="wadah pt-16 lg:pt-24">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><h2 className="judul max-w-[15ch]">Yang sering dipilih</h2><Link href="/produk" className="flex items-center gap-1.5 font-bold text-primary hover:underline">Lihat semua produk <ChevronRight size={18} /></Link></div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">{pilihan.map((b) => <BrandCard key={b.id} brand={b} />)}</div>
      </section>

      {promos.length > 0 && (
        <section className="wadah pt-14"><div className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">{promos.map((p) => (
          <div key={p.id} className="flex items-center gap-5 rounded-3xl bg-gradient-to-r from-[#d93a20] to-[#ff7a3d] p-7 text-white sm:p-9"><Tag size={38} className="shrink-0" /><div><h2 className="text-2xl font-extrabold sm:text-3xl">{p.title}</h2><p className="mt-1 text-lg">{p.desc}</p></div></div>
        ))}</div></section>
      )}

      <section id="cara-pesan" className="wadah pt-16 lg:pt-24">
        <div className="grid overflow-hidden rounded-[28px] bg-[#25157f] text-white lg:min-h-[440px] lg:grid-cols-[.9fr_1fr]">
          <div className="relative isolate h-64 overflow-hidden bg-malam lg:h-auto"><div aria-hidden className="dinding absolute -left-16 -top-10 grid w-[620px] grid-cols-5 gap-5">{dinding.slice(0, 25).map((b, i) => <LogoProduk key={i} src={b.logoUrl} nama={b.name} ukuran={128} className="aspect-square w-full rounded-[26%] object-cover" />)}</div><div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#ff6b4a66]" /></div>
          <div className="lengkung relative z-[1] self-center p-7 sm:p-10 lg:py-14 lg:pl-8 lg:pr-12">
            <h2 className="text-[1.75rem] font-extrabold leading-tight sm:text-4xl">Pesan dalam tiga langkah</h2>
            <ol className="mt-7 space-y-6">{LANGKAH.map(({ ikon: Ikon, judul, isi }) => <li key={judul} className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-coral to-[#e8452a]"><Ikon size={22} /></span><div><b className="text-lg">{judul}</b><p className="mt-0.5 leading-relaxed text-[#cfc9f7]">{isi}</p></div></li>)}</ol>
          </div>
        </div>
      </section>

      {faqs.length > 0 && <section className="wadah grid gap-8 py-16 lg:grid-cols-[1fr_1.7fr] lg:py-24"><div><h2 className="judul">Sering ditanyakan</h2><p className="mt-4 max-w-[34ch] leading-relaxed text-muted">Belum ketemu jawabannya? Tanya asisten {settings.storeName}.</p><Link href="/ai" className="btn-polos mt-5">Tanya asisten</Link></div><FaqAccordion faqs={faqs} /></section>}
    </>
  );
}
