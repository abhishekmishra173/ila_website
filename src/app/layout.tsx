// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";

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
    "skilled and unskilled labours in Gujrat"
  ],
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
        // Changed inter.variable to inter.className so the font actually applies!
        className={`${inter.className} antialiased bg-white text-slate-800 min-h-screen flex flex-col`}
      >
        {/* Persistent Top Navigation across B2B and B2C portals */}
        <Navbar />

        {/* Dynamic page content injects here */}
        <div className="flex-grow">{children}</div>

        {/* Global Structural Footer */}
        <Footer />
      </body>
    </html>
  );
}
