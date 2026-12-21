import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { KinukaLauncher } from "@/components/kinuka-launcher";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});
const dmSerif = localFont({
  src: "../../node_modules/@fontsource/dm-serif-display/files/dm-serif-display-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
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
