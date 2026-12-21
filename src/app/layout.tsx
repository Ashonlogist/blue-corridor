import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Serif_Display, Manrope } from "next/font/google";
import { KinukaLauncher } from "@/components/kinuka-launcher";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-dm-serif", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Ankobra Blue Corridor — Research before promises",
    template: "%s — Ankobra Blue Corridor",
  },
  description:
    "A research-first proposal to test whether a licensed, GPS-tracked cargo corridor on Ghana’s Ankobra River could support river protection, restoration and decent work.",
  keywords: ["Ankobra", "Blue Corridor", "galamsey", "Ghana", "river transport", "restoration", "cocoa"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GH" className={`${manrope.variable} ${dmSerif.variable}`}>
      <body className="font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        <KinukaLauncher />
      </body>
    </html>
  );
}
