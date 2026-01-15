import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aakiee Travels | Luxury Himalayan Journeys",
  description: "Experience the majestic Himalayas with our curated luxury travel experiences. Discover Kashmir, Ladakh, Manali, and Spiti Valley with Aakiee Travels.",
  keywords: "Himalayan travel, luxury tours, Kashmir, Ladakh, Manali, Spiti Valley, India travel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased pb-20 md:pb-0`}
      >
        {children}
      </body>
    </html>
  );
}
