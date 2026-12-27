import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, bacaPeran } from "./auth";

export const peranSekarang = async () => bacaPeran((await cookies()).get(ADMIN_COOKIE)?.value);

/** Dipanggil di awal setiap aksi yang mengubah data, supaya tidak bisa dijalankan dari luar halaman admin. */
export async function wajibAdmin() {
  const peran = await peranSekarang();
  if (!peran) redirect("/admin/login");
  if (peran === "coba") {
    const asal = new URL((await headers()).get("referer") ?? "/admin", "http://x").pathname;
    redirect(`${asal.startsWith("/admin") ? asal : "/admin"}?coba=ditolak`);
  }
}
