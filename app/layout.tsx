import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import PageLoader from "@/components/ui/PageLoader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// We are using Fontshare CDN for Cabinet Grotesk, so we just declare the variable here
// and it will be picked up by the CSS.
const cabinetVariable = "--font-cabinet";

export const metadata: Metadata = {
  title: "Unmatched — Web Design & Development Studio",
  description:
    "We build digital experiences that refuse to be ignored. Premium web design and development for ambitious brands.",
  keywords: [
    "web design",
    "web development",
    "UI/UX",
    "brand identity",
    "digital studio",
    "Chennai",
  ],
  authors: [{ name: "Unmatched Studio" }],
  openGraph: {
    title: "Unmatched — Web Design & Development Studio",
    description:
      "We build digital experiences that refuse to be ignored. Premium web design and development for ambitious brands.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unmatched — Web Design & Development Studio",
    description:
      "We build digital experiences that refuse to be ignored.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cabinetVariable}`}>
      <head>
        {/* Fallback font from Fontshare CDN — remove if using local Cabinet Grotesk */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@100,200,300,400,500,600,700,800,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#080809] text-zinc-100 font-body antialiased overflow-x-hidden">
        {/* Grain overlay for depth */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Page loader — animates out on mount */}
        <PageLoader />

        {/* Custom cursor */}
        <CustomCursor />

        {children}
      </body>
    </html>
  );
}
