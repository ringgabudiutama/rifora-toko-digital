# Rifora

Website toko produk digital dengan halaman admin. Pembeli memilih paket, memasukkannya ke keranjang, lalu memesan lewat WhatsApp.

| | |
| --- | --- |
| **Peran** | Full-stack |
| **Teknologi** | Next.js 15, TypeScript, Prisma, PostgreSQL, Tailwind CSS |
| **Tahun** | 2026 |

## Yang bisa dilakukan

- **Pembeli** melihat katalog, memilih paket, dan bertanya ke asisten AI.
- **Admin** mengatur produk, harga, banner, promo, tanya jawab, dan nomor WhatsApp.
- Bisa dipasang di HP seperti aplikasi biasa.

## Menjalankan di laptop

```bash
npm install
cp .env.example .env   # lalu isi DATABASE_URL, ADMIN_PASSWORD, dan ADMIN_SESSION_SECRET
npm run db:push
npm run db:seed
npm run dev
```

Cara membuat database dan memasangnya online ada di [docs/PANDUAN.md](docs/PANDUAN.md).

## Pembuat

Ringga Budi Utama, mahasiswa D-IV Teknik Informatika Politeknik Negeri Malang.
[Portofolio](https://ringgabudiutama.vercel.app) | [LinkedIn](https://www.linkedin.com/in/ringgabudiutama) | [Email](mailto:ringgabudiutama819@gmail.com)
