import Image from "next/image";
import { getSettings } from "@/lib/data";
import { masukCoba } from "./actions";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const settings = await getSettings();

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-6">
      <div className="w-full max-w-sm rounded-xl2 border border-line bg-card p-7 shadow-soft">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl2 ">
            <Image src={settings.logoUrl || "/logo.svg"} alt="Logo" fill sizes="56px" className="object-contain" unoptimized />
          </div>
          <h1 className="mt-3 font-display text-lg font-bold">Admin {settings.storeName}</h1>
          <p className="mt-1 text-xs text-muted">Masuk untuk mengelola toko</p>
        </div>
        <LoginForm />
        <div className="mt-6 border-t pt-5 text-center">
          <p className="mb-3 text-sm text-muted">Cuma mau lihat-lihat? Tidak perlu password.</p>
          <form action={masukCoba}><button className="btn-polos w-full">Coba sebagai admin</button></form>
        </div>
      </div>
    </div>
  );
}
