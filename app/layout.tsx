import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ratna Vidya — Vedic Gemstone Oracle",
  description: "Discover your sacred gemstones through Vedic astrology and personal intentions. AI-powered recommendations based on your zodiac, nakshatra, and ruling planet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
