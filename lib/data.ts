import { db } from "./db";

export async function getBrands(opts: { activeOnly?: boolean } = {}) {
  const brands = await db.brand.findMany({
    where: opts.activeOnly ? { status: "aktif" } : undefined,
    include: { packages: { orderBy: { order: "asc" } } },
    orderBy: [{ order: "asc" }, { name: "asc" }],
  });
  // Di toko, produk yang belum punya paket ditaruh paling belakang.
  return opts.activeOnly ? brands.sort((a, b) => Number(b.packages.length > 0) - Number(a.packages.length > 0)) : brands;
}

export async function getBrandBySlug(slug: string) {
  return db.brand.findUnique({
    where: { slug },
    include: { packages: { orderBy: { order: "asc" } } },
  });
}

export async function getCategories() {
  const brands = await db.brand.findMany({
    where: { status: "aktif" },
    select: { category: true },
    distinct: ["category"],
  });
  return brands.map((b) => b.category).filter(Boolean);
}

export async function getPromos(opts: { activeOnly?: boolean } = {}) {
  return db.promo.findMany({
    where: opts.activeOnly ? { active: true } : undefined,
    orderBy: { order: "asc" },
  });
}

export async function getFaqs() {
  return db.faq.findMany({ orderBy: { order: "asc" } });
}

export async function getAdminNumbers() {
  return db.adminNumber.findMany({ orderBy: { order: "asc" } });
}

export async function getAiKnowledge() {
  return db.aiKnowledge.findMany({ orderBy: { topic: "asc" } });
}

/** Settings is a singleton row; create it with defaults on first read. */
export async function getSettings() {
  return db.settings.upsert({
    where: { id: "settings" },
    update: {},
    create: { id: "settings" },
  });
}

export async function getStats() {
  const [brandCount, packageCount] = await Promise.all([
    db.brand.count({ where: { status: "aktif" } }),
    db.package.count(),
  ]);
  return { brandCount, packageCount };
}
