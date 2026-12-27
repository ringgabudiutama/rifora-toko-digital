"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, signAdminToken, type Peran } from "@/lib/auth";

const sidik = (s: string) => createHash("sha256").update(s).digest();

async function masuk(peran: Peran) {
  (await cookies()).set(ADMIN_COOKIE, await signAdminToken(peran), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: peran === "coba" ? 60 * 60 * 2 : 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function login(_prev: { error: string } | undefined, formData: FormData) {
  const benar = process.env.ADMIN_PASSWORD;
  if (!benar) return { error: "ADMIN_PASSWORD belum diset di pengaturan server." };
  if (!timingSafeEqual(sidik(String(formData.get("password") ?? "")), sidik(benar))) return { error: "Password salah, coba lagi." };
  await masuk("admin");
}

/** Siapa pun boleh melihat halaman admin tanpa password, tapi tidak bisa menyimpan apa pun. */
export async function masukCoba() {
  await masuk("coba");
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

export async function selesaiCoba() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/");
}
