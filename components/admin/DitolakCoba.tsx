"use client";

import { useSearchParams } from "next/navigation";

export function DitolakCoba() {
  if (useSearchParams().get("coba") !== "ditolak") return null;
  return <p role="status" className="mb-6 rounded-xl bg-[#fff1d6] px-5 py-3.5 font-semibold text-[#6b4300]">Ini mode coba, jadi perubahan tadi tidak disimpan.</p>;
}
