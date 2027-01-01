import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layouts/SiteHeader";
import { SiteFooter } from "@/components/layouts/SiteFooter";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Analytics } from "@/components/common/Analytics";
import { JsonLd, buildLocalBusinessSchema } from "@/components/common/JsonLd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://alphamaxevents.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Alphamax | Dance & Event Management in Kanchipuram",
    template: "%s | Alphamax",
  },
  description:
    "Alphamax (@alphamax_company) — A-to-Z wedding & corporate event management, dance choreography, grand entries, DJ, and candid photography in Kanchipuram and across Tamil Nadu.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Alphamax | Dance & Event Management in Kanchipuram",
    description:
      "A-to-Z wedding & corporate event management, dance choreography, grand entries, elite DJ systems, and candid photography across Tamil Nadu.",
    url: SITE_URL,
    siteName: "Alphamax",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alphamax | Dance & Event Management in Kanchipuram",
    description:
      "A-to-Z wedding & corporate event management, dance choreography, grand entries, DJ, and candid photography across Tamil Nadu.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-black antialiased">
        <JsonLd data={buildLocalBusinessSchema(SITE_URL)} />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
