/** Gambar 3D untuk kartu kategori. Kategori baru yang belum dikenal memakai gambar ponsel. */
const POLA: [RegExp, string][] = [
  [/edit/i, "edit"],
  [/desain|design|foto/i, "desain"],
  [/\bai\b|asisten|assistant|chat/i, "ai"],
  [/musik|music|audio/i, "musik"],
  [/film|series|movie/i, "film"],
  [/video|stream/i, "video"],
];

export const gambarKategori = (k: string) => `/gambar/k-${POLA.find(([p]) => p.test(k))?.[1] ?? "lain"}.webp`;
