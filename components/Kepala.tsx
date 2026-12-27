/** Bagian atas halaman dalam: judul di atas latar ungu, isinya masuk ke children. */
export function Kepala({ judul, ket, children }: { judul: string; ket?: string; children: React.ReactNode }) {
  return (
    <>
      <header className="bg-[radial-gradient(700px_360px_at_88%_110%,#ff6b4ab3,transparent_70%),linear-gradient(100deg,#140a48,#3a22c9)] pb-24 pt-32 text-white lg:pt-40">
        <div className="wadah"><h1 className="text-[2.1rem] font-extrabold leading-[1.08] sm:text-5xl">{judul}</h1>{ket && <p className="mt-4 max-w-[54ch] leading-relaxed text-[#dcd8fb] sm:text-lg">{ket}</p>}</div>
      </header>
      <main className="wadah relative z-10 -mt-12 min-h-[42vh] pb-20">{children}</main>
    </>
  );
}
