import { Kaki } from "@/components/Kaki";
import { Navigasi } from "@/components/Navigasi";
import { CartProvider } from "@/lib/cart-context";
import { getCategories, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const [s, kategori] = await Promise.all([getSettings(), getCategories()]);
  return (
    <CartProvider>
      <Navigasi nama={s.storeName} logoUrl={s.logoUrl} />
      {children}
      <Kaki nama={s.storeName} logoUrl={s.logoUrl} kategori={kategori} />
    </CartProvider>
  );
}
