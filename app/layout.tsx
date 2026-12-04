import type { Metadata } from "next";
import "../styles/main.css";
import "../styles/nav-dropdown.css";
import "../styles/hero-slider.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Ilahia College of Arts & Science — Your Path to Success",
    template: "%s — Ilahia College of Arts & Science",
  },
  description:
    "Welcome to Ilahia College of Arts & Science, Muvattupuzha. NAAC accredited, MG University affiliated, AICTE approved. Explore UG & PG programs, campus life, and placements.",
  authors: [{ name: "Ilahia College" }],
  openGraph: { type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap"
        />
      </head>
      <body>
        <div className="flex min-h-screen flex-col">
          <TopBar />
          <Header />
          <Marquee />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
