import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";

// PRD §2.2 Typography
// Fonts are bundled in ./fonts (latin subset, from Fontsource, OFL-1.1) rather than
// loaded with next/font/google, so the build never has to download them from Google.
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/playfair-display-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});
const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/dm-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/dm-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-dmsans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
const jetbrainsMono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
  fallback: ["monospace"],
});

export const metadata: Metadata = {
  title: "Vocation Movement Platform — Sponsor a Vocation. Change a Life.",
  description:
    "A platform of the Apostolate of the Most Precious Blood of Jesus Christ connecting religious students with sponsors — transparently, securely, and with dignity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-sans bg-cream text-navy antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
