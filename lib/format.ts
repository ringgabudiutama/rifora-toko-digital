export function formatRupiah(n: number) {
  return "Rp" + Number(n || 0).toLocaleString("id-ID");
}

export function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Ikon sementara dari huruf depan, dipakai kalau produk belum punya gambar. */
export function ikonHuruf(nama: string) {
  const huruf = (nama.match(/[a-z0-9]/i)?.[0] ?? "R").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4b3af0"/><stop offset="1" stop-color="#ff6b4a"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><text x="50" y="65" font-family="sans-serif" font-size="44" font-weight="700" text-anchor="middle" fill="#fff">${huruf}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
