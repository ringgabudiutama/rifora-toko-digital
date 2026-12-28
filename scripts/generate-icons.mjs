// Membuat ikon aplikasi dari public/logo.svg. Jalankan: node scripts/generate-icons.mjs
import { readFileSync } from "fs";
import sharp from "sharp";

const svg = readFileSync("public/logo.svg");
const latar = { r: 253, g: 236, b: 235, alpha: 1 };

for (const [file, ukuran] of [["public/icon-192.png", 192], ["public/icon-512.png", 512], ["public/apple-touch-icon.png", 180]]) {
  const isi = Math.round(ukuran * 0.72);
  const logo = await sharp(svg, { density: 900 }).resize(isi, isi, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: ukuran, height: ukuran, channels: 4, background: latar } }).composite([{ input: logo, gravity: "centre" }]).png().toFile(file);
}
console.log("Ikon selesai dibuat.");
