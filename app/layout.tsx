import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { defaultLocale, getDictionary } from "@/lib/i18n";

import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mono",
  display: "swap"
});

const metadataBase = new URL("https://orbital-os.example.com");

const m = getDictionary(defaultLocale).meta;

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: m.title,
    template: "%s — Orbital OS"
  },
  description: m.description,
  keywords: [
    "Orbital OS",
    "satellite constellation",
    "LEO",
    "MEO",
    "mission control",
    "space operations",
    "telemetry",
    "ground segment",
    "case study"
  ],
  openGraph: {
    siteName: "Orbital OS",
    title: m.ogTitle,
    description: m.ogDescription,
    locale: "en_US",
    type: "website",
    url: metadataBase,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: m.ogTitle
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: m.ogTitle,
    description: m.ogDescription,
    images: ["/og.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={defaultLocale} className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-space-950 bg-grid-radial font-sans text-slate-100 antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
