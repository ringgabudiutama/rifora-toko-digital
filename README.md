# Rifora Premium

![Rifora Premium](docs/gambar/sampul.jpg)

Katalog langganan aplikasi premium. Pembeli membandingkan harga dan garansi tiap paket, lalu mengirim pesanan lengkap ke admin lewat WhatsApp.

**[Buka websitenya](https://aplikasi-jual-akun-premium-dyvv.vercel.app)**

| | |
| --- | --- |
| **Peran** | Full-stack dan UI/UX |
| **Teknologi** | Next.js 15, TypeScript, Prisma, PostgreSQL, Tailwind CSS |
| **Tahun** | 2026 |

## Yang bisa dilakukan

**Pembeli**
- Mencari aplikasi, menyaring kategori, dan mengurutkan dari harga terendah.
- Memilih paket dan jumlahnya. Total langsung terhitung.
- Mengirim pesanan berisi rincian, total, nama, dan catatan ke WhatsApp admin.
- Bertanya ke asisten yang menjawab dari daftar harga dan catatan toko.

**Admin**
- Mengatur produk, paket, harga, garansi, promo, dan tanya jawab.
- Mengatur nama toko, logo, dan nomor WhatsApp.

**Mau lihat halaman adminnya?** Tekan **Coba sebagai admin** di bagian bawah website. Tidak perlu password, dan perubahannya tidak tersimpan.

## Menjalankan di laptop

Butuh Node.js dan PostgreSQL.

```bash
npm install
cp .env.example .env   # lalu isi semua nilainya
npm run db:push
npm run db:seed
npm run dev
```

Cara memasangnya online ada di [docs/PANDUAN.md](docs/PANDUAN.md).

## Pembuat

Ringga Budi Utama, mahasiswa D-IV Teknik Informatika Politeknik Negeri Malang.
[Portofolio](https://ringgabudiutama.vercel.app) | [LinkedIn](https://www.linkedin.com/in/ringgabudiutama) | [Email](mailto:ringgabudiutama819@gmail.com)
