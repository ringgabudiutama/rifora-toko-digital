import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jakarta = localFont({
  src: [
    { path: "./fonts/jakarta-400.woff2", weight: "400" },
    { path: "./fonts/jakarta-500.woff2", weight: "500" },
    { path: "./fonts/jakarta-600.woff2", weight: "600" },
    { path: "./fonts/jakarta-700.woff2", weight: "700" },
    { path: "./fonts/jakarta-800.woff2", weight: "800" },
  ],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: { default: "Rifora Premium, langganan aplikasi premium", template: "%s | Rifora Premium" },
  description: "Pilih aplikasi, bandingkan harga dan garansi tiap paket, lalu kirim pesanan lengkap ke admin lewat WhatsApp.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Rifora" },
  icons: { icon: "/icon-192.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#1a0f5c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={jakarta.variable}>
      <body className="bg-white font-body text-ink antialiased">{children}</body>
    </html>
  );
}
