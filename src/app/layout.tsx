// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";
import Script from "next/script";

// Configure the clean, professional Sans-Serif font
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "ILA Solutions | Premium Industrial Manpower & Contract Labour",
    template: "%s | ILA Solutions",
  },
  description:
    "100% statutory compliant workforce solutions, skilled labour supply, and facility management for manufacturing giants across Nashik, Sinnar, Chakan, and Pune.",
  keywords: [
    "industrial labour supply",
    "contract manpower Sinnar MIDC",
    "skilled operators nashik",
    "housekeeping services sinnar",
    "statutory compliant workforce Maharashtra",
    "skilled and unskilled labours in Gujrat",
  ],
  manifest: "/manifest.json",
  openGraph: {
    title: "ILA Solutions | Industrial Workforce Experts",
    description:
      "Tailored manpower solutions for manufacturing and heavy industry.",
    url: "https://www.ilasolutions.in", // Update this when you buy your domain
    siteName: "ILA Solutions",
    locale: "en_IN",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow pt-16 lg:pt-20">{children}</main>
        <Footer />

        {/* NEW: Service Worker Registration Script */}
        <Script id="register-sw" strategy="afterInteractive">
          {`
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js').then(function(registration) {
                  console.log('ServiceWorker registration successful');
                }, function(err) {
                  console.log('ServiceWorker registration failed: ', err);
                });
              });
            }
          `}
        </Script>
      </body>
    </html>
  );
}
