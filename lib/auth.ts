import { SignJWT, jwtVerify } from "jose";

export const ADMIN_COOKIE = "rifora_admin_session";
/** "coba" hanya boleh melihat, tidak boleh menyimpan. */
export type Peran = "admin" | "coba";

function secretKey() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET belum diset. Tambahkan di .env atau Vercel Environment Variables.");
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(role: Peran = "admin") {
  return new SignJWT({ role }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(role === "coba" ? "2h" : "7d").sign(secretKey());
}

export async function bacaPeran(token: string | undefined | null): Promise<Peran | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return payload.role === "admin" || payload.role === "coba" ? payload.role : null;
  } catch {
    return null;
  }
}
