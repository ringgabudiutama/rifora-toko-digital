// Dijalankan setiap build. Mengganti berkas logo lama dengan yang baru.
// Hanya cocok dengan berkas lama yang disebut di bawah, jadi logo yang diunggah lewat halaman admin tidak ikut berubah.
import { PrismaClient } from "@prisma/client";

const PRODUK = {
  "97199826-c747-4533-9da0-be2cba0b5ed5.webp": "/logo-produk/gemini.webp",
  "535a6df8-49b6-4309-aa5c-da1873e95707.png": "/logo-produk/grok.webp",
  "a919067e-32c2-4dcf-b91f-4bfd4f3b36dd.jpg": "/logo-produk/capcut.webp",
};

const db = new PrismaClient();
try {
  let jumlah = (await db.settings.updateMany({ where: { logoUrl: { endsWith: "e9be08bd-9f3c-4635-9bec-366ef28671b0.jpeg" } }, data: { logoUrl: "" } })).count;
  for (const [lama, baru] of Object.entries(PRODUK)) jumlah += (await db.brand.updateMany({ where: { logoUrl: { endsWith: lama } }, data: { logoUrl: baru } })).count;
  console.log(`Logo diperbarui: ${jumlah}.`);
} catch {
  console.log("Logo tidak dicek, build dilanjutkan.");
} finally {
  await db.$disconnect();
}
