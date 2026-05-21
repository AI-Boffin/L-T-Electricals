import type { Metadata } from "next";
import { Chakra_Petch, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "L&T Electricals | Qualified Electrician in Darwen | Liam Crooks",
  description:
    "L&T Electricals by Liam Crooks is your certified & insured local electrician in Darwen, Blackburn, Preston & Lancashire. Specialist in rewires, EICR reports, consumer units, EV charging & fault finding.",
  keywords: [
    "electrician Darwen",
    "local electrician Blackburn",
    "electrician Lancashire",
    "house rewires Darwen",
    "EICR reports Blackburn",
    "consumer unit upgrade Darwen",
    "EV charger installer Lancashire",
    "commercial electrician Blackburn",
    "emergency electrician Darwen",
    "Liam Crooks",
    "L&T Electricals"
  ],
  metadataBase: new URL("https://lntelectricals.co.uk"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "L&T Electricals | Qualified Electrician in Darwen & Blackburn",
    description:
      "Liam Crooks runs L&T Electricals with over 18 years on the tools. Certified, insured, and award-winning electrical services across Lancashire.",
    url: "https://lntelectricals.co.uk",
    siteName: "L&T Electricals",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "L&T Electricals | Local Electrician in Darwen",
    description:
      "Liam Crooks runs L&T Electricals with over 18 years on the tools. Certified, insured, and award-winning electrical services across Lancashire.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      className={`${manrope.variable} ${chakraPetch.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
