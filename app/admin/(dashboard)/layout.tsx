import { Suspense } from "react";
import { redirect } from "next/navigation";
import { selesaiCoba } from "@/app/admin/login/actions";
import { AdminSidebar } from "@/components/AdminSidebar";
import { DitolakCoba } from "@/components/admin/DitolakCoba";
import { getSettings } from "@/lib/data";
import { peranSekarang } from "@/lib/wajib-admin";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const [settings, peran] = await Promise.all([getSettings(), peranSekarang()]);
  if (!peran) redirect("/admin/login");
  return (
    <>
      {peran === "coba" && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#d93a20] to-[#e8551f] px-5 py-3 text-sm text-white">
          <p><b>Mode coba admin.</b> Silakan lihat-lihat. Perubahan apa pun tidak akan tersimpan.</p>
          <form action={selesaiCoba}><button className="rounded-lg bg-white px-4 py-2 font-bold text-[#a62a14]">Selesai mencoba</button></form>
        </div>
      )}
      <div className="min-h-screen bg-bg md:flex">
        <AdminSidebar logoUrl={settings.logoUrl} coba={peran === "coba"} />
        <main className="min-w-0 flex-1 px-5 pb-24 pt-8 md:px-8">
          <Suspense><DitolakCoba /></Suspense>
          {children}
        </main>
      </div>
    </>
  );
}
