/** Bagian atas halaman dalam: judul di atas latar muda, isinya masuk ke children. */
export function Kepala({ judul, ket, children }: { judul: string; ket?: string; children: React.ReactNode }) {
  return (
    <>
      <header className="bg-bg pb-24 pt-10 lg:pt-16">
        <div className="wadah"><h1 className="text-[2rem] font-bold leading-[1.1] sm:text-5xl">{judul}</h1>{ket && <p className="mt-3 max-w-[56ch] leading-relaxed text-muted [text-wrap:pretty] sm:text-lg">{ket}</p>}</div>
      </header>
      <main className="wadah relative z-10 -mt-14 min-h-[42vh] pb-20">{children}</main>
    </>
  );
}
