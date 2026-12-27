"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { wajibAdmin } from "@/lib/wajib-admin";

export async function createKnowledge(formData: FormData) {
  await wajibAdmin();
  const topic = String(formData.get("topic") || "").trim();
  if (!topic) return;
  await db.aiKnowledge.create({
    data: { topic, content: String(formData.get("content") || "") },
  });
  revalidatePath("/admin/ai");
}

export async function deleteKnowledge(formData: FormData) {
  await wajibAdmin();
  await db.aiKnowledge.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/ai");
}
