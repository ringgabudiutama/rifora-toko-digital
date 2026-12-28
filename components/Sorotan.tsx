"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const GAMBAR = ["/gambar/s1.webp", "/gambar/s2.webp", "/gambar/s3.webp"];
const NAMA = ["Semua aplikasi", "Film dan musik", "Desain, editing, dan AI"];

/** Banner pembuka. Gambarnya berganti sendiri, dan berhenti kalau pengunjung memilih salah satu. */
export function Sorotan() {
  const [aktif, setAktif] = useState(0);
  const [jalan, setJalan] = useState(false);
  useEffect(() => setJalan(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!jalan) return;
    const t = setTimeout(() => setAktif((aktif + 1) % GAMBAR.length), 5000);
    return () => clearTimeout(t);
  }, [aktif, jalan]);

  return (
    <section className="wadah lg:!max-w-none lg:!px-0">
      <div className="gelombang tinggi relative isolate overflow-hidden rounded-[24px] px-6 pb-[300px] pt-9 sm:px-10 sm:pb-[420px] lg:flex lg:min-h-[clamp(500px,calc(100svh-121px),900px)] lg:items-center lg:rounded-none lg:px-0 lg:py-12">
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[300px] sm:h-[440px] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[54%]">
          {GAMBAR.map((g, i) => <Image key={g} src={g} alt="" fill priority={i === 0} quality={90} sizes="(min-width: 1024px) 54vw, 100vw" className={`object-contain object-bottom lg:object-center transition-opacity duration-700 ${i === aktif ? "opacity-100" : "opacity-0"}`} />)}
        </div>
        <div className="lg:mx-auto lg:w-full lg:max-w-[1840px] lg:px-10 xl:px-14 2xl:px-20"><div className="lg:w-[47%]">
          <h1 className="text-[2.2rem] font-bold leading-[1.1] tracking-[-0.035em] sm:text-5xl xl:text-[3.6rem] 2xl:text-[4.4rem]">Aplikasi premium, <span className="block text-primary">tinggal pilih paketnya</span></h1>
          <p className="mt-4 max-w-[30rem] font-medium leading-relaxed sm:text-lg 2xl:max-w-[36rem] 2xl:text-xl">Desain, AI, musik, dan film dalam satu tempat. Harga dan garansinya tertulis sebelum kamu pesan.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/produk" className="btn-utama">Lihat produk <ArrowRight size={18} /></Link><Link href="/ai" className="btn-polos">Tanya asisten</Link></div>
          <div className="mt-6 flex gap-1 lg:mt-9">
            {GAMBAR.map((g, i) => (
              <button key={g} type="button" onClick={() => { setAktif(i); setJalan(false); }} aria-label={`Gambar ${i + 1}: ${NAMA[i]}`} aria-current={i === aktif} className="grid h-8 place-items-center px-1"><span className={`block h-2.5 rounded-full transition-all ${i === aktif ? "w-8 bg-primary" : "w-2.5 bg-[#c9b3b1]"}`} /></button>
            ))}
          </div>
        </div></div>
      </div>
    </section>
  );
}
