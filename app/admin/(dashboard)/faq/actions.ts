"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { wajibAdmin } from "@/lib/wajib-admin";

export async function createFaq(formData: FormData) {
  await wajibAdmin();
  const question = String(formData.get("question") || "").trim();
  if (!question) return;
  const count = await db.faq.count();
  await db.faq.create({
    data: { question, answer: String(formData.get("answer") || ""), order: count },
  });
  revalidatePath("/admin/faq");
  revalidatePath("/");
}

export async function deleteFaq(formData: FormData) {
  await wajibAdmin();
  await db.faq.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/faq");
  revalidatePath("/");
}
