import type { Metadata } from "next";
import { Figtree, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const jb = JetBrains_Mono({ variable: "--font-jb", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Biovelu | The health intelligence platform",
  description:
    "Upload bloods, DEXA, Garmin, Apple Health and more. Biovelu compiles every signal, shows where to improve, and builds your nutrition, sleep, training and supplement plans around your goal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${manrope.variable} ${jb.variable}`}>
      <body>{children}</body>
    </html>
  );
}
