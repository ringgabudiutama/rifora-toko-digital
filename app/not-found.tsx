import Link from "next/link";

export default function TidakAda() {
  return (
    <main className="grid min-h-screen place-items-center bg-bg p-6">
      <div className="max-w-lg"><h1 className="text-4xl font-bold sm:text-5xl">Halaman ini tidak ada</h1><p className="mb-7 mt-4 text-lg text-muted">Alamatnya salah, atau produknya sudah tidak dijual.</p><Link href="/produk" className="btn-utama">Lihat semua produk</Link></div>
    </main>
  );
}
