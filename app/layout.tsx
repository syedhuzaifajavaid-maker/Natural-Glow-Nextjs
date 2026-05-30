import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { TikTokPixel } from "@/components/tiktok-pixel";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Natural Glow Skin Polish | Instant Glow & Shine",
  description:
    "Natural Glow Skin Polish — 3-step peeling system with Vitamin C, E & Glutathione. Cash on delivery across Pakistan. Rs. 1199.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <TikTokPixel />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
