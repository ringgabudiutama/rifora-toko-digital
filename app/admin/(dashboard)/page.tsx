import Link from "next/link";
import { CircleHelp, Gift, Package, Tag } from "lucide-react";
import { getBrands, getFaqs, getPromos, getStats } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [brands, faqs, promos, stats] = await Promise.all([
    getBrands(),
    getFaqs(),
    getPromos(),
    getStats(),
  ]);

  const cards = [
    { label: "Produk aktif", value: stats.brandCount, icon: Tag, color: "bg-primary-light text-primary" },
    { label: "Paket", value: stats.packageCount, icon: Package, color: "bg-mint/15 text-mint" },
    { label: "Tanya jawab", value: faqs.length, icon: CircleHelp, color: "bg-amber/20 text-[#8a5a00]" },
    { label: "Promo", value: promos.length, icon: Gift, color: "bg-coral/15 text-[#b9311a]" },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-extrabold">Ringkasan</h1>
      <p className="mt-1 text-sm text-muted">Isi toko saat ini</p>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-xl2 border border-line bg-card p-4 shadow-card">
            <span className={`flex h-9 w-9 items-center justify-center rounded-full ${color}`}>
              <Icon size={17} />
            </span>
            <div className="mt-3 font-display text-2xl font-extrabold">{value}</div>
            <div className="text-xs text-muted">{label}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-xl2 border border-line bg-card shadow-card">
        <div className="flex items-center justify-between border-b border-line p-4">
          <h2 className="font-display text-sm font-bold">Daftar produk</h2>
          <Link href="/admin/brands" className="text-xs font-bold text-primary">
            Kelola semua
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs text-muted">
                <th className="p-3 font-semibold">Produk</th>
                <th className="p-3 font-semibold">Kategori</th>
                <th className="p-3 font-semibold">Paket</th>
                <th className="p-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {brands.map((b) => (
                <tr key={b.id} className="border-b border-line last:border-0">
                  <td className="p-3 font-semibold">{b.name}</td>
                  <td className="p-3 text-muted">{b.category}</td>
                  <td className="p-3 text-muted">{b.packages.length} paket</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        b.status === "aktif" ? "bg-mint/15 text-mint" : "bg-muted/15 text-muted"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
