import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { Kepala } from "@/components/Kepala";
import { getAdminNumbers, getBrands, getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Keranjang" };

export default async function KeranjangPage() {
  const [admins, settings, brands] = await Promise.all([getAdminNumbers(), getSettings(), getBrands({ activeOnly: true })]);
  const paket = brands.flatMap((b) => b.packages.map((p) => ({ id: p.id, nama: p.name, harga: p.price, garansi: p.warranty, brand: b.name, slug: b.slug, logo: b.logoUrl })));
  return <Kepala judul="Keranjang" ket="Cek paket dan jumlahnya sebelum dikirim ke admin."><CartView admins={admins} storeName={settings.storeName} paket={paket} /></Kepala>;
}
