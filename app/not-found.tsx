import Link from "next/link";

export default function TidakAda() {
  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-malam via-[#3a22c9] to-coral p-6 text-white">
      <div className="max-w-lg"><h1 className="text-4xl font-extrabold sm:text-5xl">Halaman ini tidak ada</h1><p className="mb-7 mt-4 text-lg text-[#dcd8fb]">Alamatnya salah, atau produknya sudah tidak dijual.</p><Link href="/produk" className="btn-utama">Lihat semua produk</Link></div>
    </main>
  );
}
