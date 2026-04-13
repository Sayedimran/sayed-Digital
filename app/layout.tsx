import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
});

export const metadata: Metadata = {
  title: "Abu Sayed | Digital Marketing & Shopify Expert",
  description:
    "Results-driven Digital Marketing Expert and Shopify Specialist from Bangladesh. Meta Ads, Google Ads, GTM, GA4, and high-converting ecommerce experiences.",
  keywords: [
    "Abu Sayed",
    "Digital Marketing Bangladesh",
    "Shopify Specialist",
    "Meta Ads",
    "Google Ads",
    "GTM",
    "GA4",
    "Pabna",
    "Rajshahi",
  ],
  authors: [{ name: "Md. Abu Sayed" }],
  openGraph: {
    title: "Abu Sayed | Digital Marketing & Shopify Expert",
    description:
      "High-converting ad campaigns, Shopify stores, and analytics setups for ambitious brands.",
    url: "https://abusayed.dev",
    siteName: "Abu Sayed Portfolio",
    locale: "en_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abu Sayed | Digital Marketing & Shopify Expert",
    description:
      "Digital Marketing Expert & Shopify Specialist — Meta Ads, Google Ads, GTM & GA4.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
