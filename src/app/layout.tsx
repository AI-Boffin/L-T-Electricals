import type { Metadata } from "next";
import { Chakra_Petch, Manrope } from "next/font/google";
import { business, homeTitle as title, homeDescription as description } from "@/lib/business";
import { SiteStructuredData } from "@/components/site-structured-data";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const chakraPetch = Chakra_Petch({ variable: "--font-chakra-petch", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  title, description,
  metadataBase: new URL(business.url),
  openGraph: { title, description, siteName: business.name, locale: "en_GB", type: "website" },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB" className={`${manrope.variable} ${chakraPetch.variable} h-full scroll-smooth antialiased`}><body className="min-h-full flex flex-col"><SiteStructuredData />{children}</body></html>;
}
