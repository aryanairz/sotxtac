import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import AgeGate from "@/components/AgeGate";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://southtexastactical.com"),
  title: {
    default: "South Texas Tactical | Firearms, Ammo & Tactical Gear in McAllen, TX",
    template: "%s | South Texas Tactical",
  },
  description:
    "McAllen's trusted destination for firearms, ammunition, FFL transfers, LTC classes, and gunsmithing. Family-owned and serving the Rio Grande Valley.",
  keywords: [
    "gun shop McAllen",
    "firearms Rio Grande Valley",
    "LTC class McAllen",
    "FFL transfer",
    "gunsmith McAllen",
    "South Texas Tactical",
  ],
  openGraph: {
    title: "South Texas Tactical",
    description:
      "McAllen's trusted destination for firearms, ammunition, and tactical gear.",
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-ink text-white antialiased">
        <AgeGate />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
