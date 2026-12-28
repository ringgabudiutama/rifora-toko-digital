import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/poppins-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/poppins-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/poppins-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/poppins-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: { default: "Rifora Premium, langganan aplikasi premium", template: "%s | Rifora Premium" },
  description: "Pilih aplikasi, bandingkan harga dan garansi tiap paket, lalu kirim pesanan lengkap ke admin lewat WhatsApp.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Rifora" },
  icons: { icon: "/logo.svg", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={poppins.variable}>
      <body className="bg-white font-body text-ink antialiased">{children}</body>
    </html>
  );
}
