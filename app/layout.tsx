import type { Metadata } from "next";
import { Figtree, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const jb = JetBrains_Mono({ variable: "--font-jb", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Biovelu | The health intelligence platform",
  description:
    "Bring your bloods, DEXA, Garmin and Apple Health into one place. Understand what each result measures, and get nutrition, training and sleep plans built around your goals.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${manrope.variable} ${jb.variable}`}>
      <body>{children}</body>
    </html>
  );
}
